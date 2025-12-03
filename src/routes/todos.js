const express = require('express');
const router = express.Router();
const db = require('../config/db');

// GET / (포트폴리오 메인 페이지)
router.get('/', (req, res, next) => {
    
    // 3개의 테이블에서 데이터를 가져와야 합니다.
    const queryAdmin = "SELECT * FROM Admin WHERE id = 1"; // MasterUser(id=1)의 정보
    const queryProjects = "SELECT * FROM Projects ORDER BY display_order ASC"; // 프로젝트
    const querySkills = "SELECT * FROM Skills"; // 스킬

    // 3개의 쿼리를 순차적으로 실행 (콜백)
    db.query(queryAdmin, (err, adminResults) => {
        if (err) return next(err);
        
        db.query(queryProjects, (err, projectResults) => {
            if (err) return next(err);
            
            db.query(querySkills, (err, skillResults) => {
                if (err) return next(err);

                // 모든 데이터를 템플릿에 전달
                res.render('todos', {
                    title: 'My Portfolio',
                    user: req.session.user,      // 로그인 정보 (중요)
                    adminInfo: adminResults[0],  // Admin 테이블 데이터
                    projects: projectResults,    // Projects 테이블 데이터
                    skills: skillResults       // Skills 테이블 데이터
                });
            });
        });
    });
});

module.exports = router;