const express = require('express');
const router = express.Router();
const db = require('../config/db');

// [중요] isAdmin 미들웨어: 이 파일의 모든 라우트를 보호합니다.
// (admin.js에 있던 것을 그대로 가져와서 이 파일의 접근을 막습니다)
const isAdmin = (req, res, next) => {
    if (req.session.user && req.session.user.username === 'MasterUser') {
        return next(); // 관리자 통과
    }
    res.redirect('/todos'); // 관리자 아니면 튕겨내기
};

// 이 파일(/project)의 "모든" 라우트에 대해 isAdmin 미들웨어를 먼저 실행
router.use(isAdmin);

// --- 1. [CREATE] 새 프로젝트 "추가 폼" 보여주기 ---
// GET /project/add
router.get('/add', (req, res) => {
    res.render('project_form', {
        title: '새 프로젝트 추가',
        user: req.session.user,
        project: {}, // 빈 객체를 전달 (폼 재사용을 위해)
        formAction: '/project/add' // 폼이 POST할 경로
    });
});

// --- 2. [CREATE] 새 프로젝트 "추가" 처리하기 ---
// POST /project/add
router.post('/add', (req, res, next) => {
    const { title, description, start_date, end_date, imate_url, github_repo, display_order } = req.body;
    
    const query = `
        INSERT INTO Projects (title, description, start_date, end_date, imate_url, github_repo, display_order) 
        VALUES (?, ?, ?, ?, ?, ?, ?)`;
    // 참고: 스키마의 'imate_url' 오타를 사용 중입니다. 'image_url'로 고쳤다면 쿼리도 수정하세요.
        
    const params = [title, description, start_date, end_date, imate_url, github_repo, display_order];
    
    db.query(query, params, (err, results) => {
        if (err) return next(err);
        res.redirect('/todos#projects'); // 추가 후 포트폴리오의 프로젝트 섹션으로 이동
    });
});

// --- 3. [UPDATE] 기존 프로젝트 "수정 폼" 보여주기 ---
// GET /project/edit/:id
router.get('/edit/:id', (req, res, next) => {
    const projectId = req.params.id;
    const query = "SELECT * FROM Projects WHERE id = ?";
    
    db.query(query, [projectId], (err, results) => {
        if (err) return next(err);
        if (results.length === 0) {
            return next(new Error('Project not found.'));
        }
        
        res.render('project_form', {
            title: '프로젝트 수정',
            user: req.session.user,
            project: results[0], // DB에서 가져온 현재 데이터
            formAction: `/project/edit/${projectId}` // 폼이 POST할 경로
        });
    });
});

// --- 4. [UPDATE] 기존 프로젝트 "수정" 처리하기 ---
// POST /project/edit/:id
router.post('/edit/:id', (req, res, next) => {
    const projectId = req.params.id;
    const { title, description, start_date, end_date, imate_url, github_repo, display_order } = req.body;
    
    const query = `
        UPDATE Projects SET 
        title = ?, description = ?, start_date = ?, end_date = ?, 
        imate_url = ?, github_repo = ?, display_order = ? 
        WHERE id = ?`;
        
    const params = [title, description, start_date, end_date, imate_url, github_repo, display_order, projectId];
    
    db.query(query, params, (err, results) => {
        if (err) return next(err);
        res.redirect('/todos#projects'); // 수정 후 포트폴리오의 프로젝트 섹션으로 이동
    });
});

// --- 5. [DELETE] 기존 프로젝트 "삭제" 처리하기 ---
// GET /project/delete/:id (todos.ejs에서 GET 방식 링크를 사용했으므로)
router.get('/delete/:id', (req, res, next) => {
    const projectId = req.params.id;
    
    // [중요] ProjectSkills (자식) 테이블의 데이터를 먼저 삭제해야 합니다. (Foreign Key)
    const deleteSkillsQuery = "DELETE FROM ProjectSkills WHERE Projects_id = ?";
    
    db.query(deleteSkillsQuery, [projectId], (err, results) => {
        if (err) return next(err);
        
        // 자식 레코드 삭제 후, Projects (부모) 테이블의 데이터를 삭제합니다.
        const deleteProjectQuery = "DELETE FROM Projects WHERE id = ?";
        db.query(deleteProjectQuery, [projectId], (err, results) => {
            if (err) return next(err);
            res.redirect('/todos#projects'); // 삭제 후 포트폴리오로 이동
        });
    });
});

module.exports = router;