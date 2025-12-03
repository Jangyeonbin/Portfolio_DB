const express = require('express');
const bodyParser = require('body-parser');
const path = require('path');
const session = require('express-session');
const db = require('./config/db'); 

// [수정됨] index.js와 todos.js만 필요합니다.
const indexRouter = require('./routes/index');
const todosRouter = require('./routes/todos');
const adminRouter = require('./routes/admin');
const projectRouter = require('./routes/project');
const skillRouter = require('./routes/skill');

// [제거됨] const adminRouter = require('./routes/admin'); 

const app = express();
const port = 3000;

app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

app.use(bodyParser.urlencoded({ extended: false }));
app.use(session({
    secret: 'your_secret_key',
    resave: false,
    saveUninitialized: true
}));

const staticPath = path.join(__dirname, '..', 'public');
console.log(`[Static Middleware] Serving static files from: ${staticPath}`);
app.use(express.static(staticPath));

// [수정됨] 존재하는 라우터만 등록합니다.
app.use('/', indexRouter);
app.use('/todos', todosRouter);
app.use('/admin', adminRouter);
app.use('/project', projectRouter);
app.use('/skill', skillRouter);

// 404 핸들러 (수정 없음)
app.use((req, res, next) => {
    console.log(`[404 Handler] Path not found: ${req.path}`);
    const error = new Error('Not Found');
    error.status = 404;
    next(error);
});

// 글로벌 에러 핸들러 (수정 없음)
app.use((err, req, res, next) => {
    console.error("!!!!!!!!!! GLOBAL ERROR HANDLER CAUGHT AN ERROR !!!!!!!!!!");
    console.error(err.stack); 

    res.status(err.status || 500);
    res.json({
        error: {
            message: err.message,
            status: err.status
        }
    });
});

// 서버 실행 (수정 없음)
app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});
