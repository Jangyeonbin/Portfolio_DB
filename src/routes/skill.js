const express = require('express');
const router = express.Router();
const db = require('../config/db');

// [중요] isAdmin 미들웨어: 이 파일의 모든 라우트를 보호합니다.
const isAdmin = (req, res, next) => {
    if (req.session.user && req.session.user.username === 'MasterUser') {
        return next(); // 관리자 통과
    }
    res.redirect('/todos'); // 관리자 아니면 튕겨내기
};

// 이 파일(/skill)의 "모든" 라우트에 대해 isAdmin 미들웨어를 먼저 실행
router.use(isAdmin);

// --- 1. [CREATE] 새 스킬 "추가 폼" 보여주기 ---
// GET /skill/add
router.get('/add', (req, res) => {
    res.render('skill_form', {
        title: '새 스킬 추가',
        user: req.session.user
    });
});

// --- 2. [CREATE] 새 스킬 "추가" 처리하기 ---
// POST /skill/add
router.post('/add', (req, res, next) => {
    // 폼에서 'name'과 'category' 값을 받음
    const { name, category } = req.body;
    
    const query = "INSERT INTO Skills (name, category) VALUES (?, ?)";
    
    db.query(query, [name, category], (err, results) => {
        if (err) return next(err);
        res.redirect('/todos#skills'); // 추가 후 포트폴리오의 스킬 섹션으로 이동
    });
});

// --- 3. [DELETE] 기존 스킬 "삭제" 처리하기 ---
// GET /skill/delete/:id
router.get('/delete/:id', (req, res, next) => {
    const skillId = req.params.id;
    
    // [중요] Foreign Key 제약조건 때문에 ProjectSkills (자식) 테이블의 데이터를 먼저 삭제해야 합니다.
    const deleteJunctionQuery = "DELETE FROM ProjectSkills WHERE Skills_id = ?";
    
    db.query(deleteJunctionQuery, [skillId], (err, results) => {
        if (err) return next(err);
        
        // 자식 레코드 삭제 후, Skills (부모) 테이블의 데이터를 삭제합니다.
        const deleteSkillQuery = "DELETE FROM Skills WHERE id = ?";
        db.query(deleteSkillQuery, [skillId], (err, results) => {
            if (err) return next(err);
            res.redirect('/todos#skills'); // 삭제 후 포트폴리오로 이동
        });
    });
});

module.exports = router;