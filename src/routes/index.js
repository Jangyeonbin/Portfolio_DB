const express = require('express');
const router = express.Router();
const db = require('../config/db');
const bcrypt = require('bcrypt'); // bcrypt (로그인 시 필요)

// GET / : '로그인 선택' 페이지 (수정 없음)
router.get('/', (req, res) => {
    res.render('login_select'); 
});

router.get('/login/admin', (req, res) => {
    res.render('admin_login'); 
});

router.post('/login', async (req, res, next) => { 
    const { username, password } = req.body;
    const query = 'SELECT * FROM admin WHERE username = ?'; // admin 테이블 조회
    
    db.query(query, [username], async (err, results) => {
        if (err) return next(err); 

        try {
            if (results.length === 0) {
                return res.render('admin_login', { error: 'Invalid username or password' });
            }

            const user = results[0];
            const isValid = await bcrypt.compare(password, user.password);

            if (isValid) {
                req.session.user = user; // 세션에 MasterUser 정보 저장

                // [❗️수정됨❗️]
                // MasterUser든 일반 사용자든 모두 /todos로 보냅니다.
                // (이 프로젝트는 MasterUser만 로그인하므로 사실상 /todos로만 갑니다)
                res.redirect('/todos');
            } else {
                return res.render('admin_login', { error: 'Invalid username or password' });
            }
        } catch (bcryptErr) {
            return next(bcryptErr);
        }
    });
});

router.get('/logout', (req, res, next) => { 
    req.session.destroy(err => {
        if (err) return next(err); 
        
        res.clearCookie('connect.sid');
        res.redirect('/'); 
    });
});

module.exports = router;