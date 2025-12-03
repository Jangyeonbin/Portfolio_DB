const express = require('express');
const router = express.Router();
const db = require('../config/db');

// [중요] isAdmin 미들웨어: 이 파일의 모든 라우트를 보호합니다.
const isAdmin = (req, res, next) => {
    // 세션에 user가 있고, username이 'MasterUser'인지 확인
    if (req.session.user && req.session.user.username === 'MasterUser') {
        return next(); // 통과
    }
    // 관리자가 아니면 메인 페이지(방문자 페이지)로 보냅니다.
    res.redirect('/todos');
};

// 이 파일(/admin)의 "모든" 라우트에 대해 isAdmin 미들웨어를 먼저 실행
router.use(isAdmin);

// --- 1. '소개' 수정 폼을 "보여주는" 라우트 ---
// GET /admin/edit-about
router.get('/edit-about', (req, res, next) => {
    // DB에서 현재 'Admin' 정보를 가져옵니다. (MasterUser의 id가 1이라고 가정)
    const query = "SELECT * FROM Admin WHERE id = 1";
    
    db.query(query, (err, results) => {
        if (err) return next(err);
        
        if (results.length === 0) {
            return next(new Error('Admin user (id=1) not found.'));
        }
        
        // 'edit_about.ejs' 템플릿에 현재 DB 데이터를 전달하며 렌더링
        res.render('edit_about', {
            title: '소개 편집',
            user: req.session.user, // nav.ejs를 위한 세션 정보
            adminInfo: results[0]   // 폼에 채워넣을 현재 정보
        });
    });
});

// --- 2. '소개' 수정 폼을 "처리하는" 라우트 ---
// POST /admin/edit-about
router.post('/edit-about', (req, res, next) => {
    // 폼(edit_about.ejs)에서 전송된 데이터
    const { name, job_title, about_me, email, github_url } = req.body;
    
    // DB 업데이트 쿼리
    const query = `
        UPDATE Admin SET 
        name = ?, 
        job_title = ?, 
        about_me = ?, 
        email = ?, 
        github_url = ? 
        WHERE id = 1`; // MasterUser의 id가 1이라고 가정
    
    const params = [name, job_title, about_me, email, github_url];
    
    db.query(query, params, (err, results) => {
        if (err) return next(err);
        
        // 수정 완료 후, 메인 포트폴리오 페이지(/todos)로 다시 이동
        res.redirect('/todos');
    });
});

module.exports = router;