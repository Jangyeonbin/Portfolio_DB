const bcrypt = require('bcrypt');

// 1. 해시할 원본 비밀번호
const passwordToHash = 'masteruser1234'; 
const saltRounds = 10;

console.log(`'${passwordToHash}'의 해시값 생성 중...`);

bcrypt.hash(passwordToHash, saltRounds, (err, hash) => {
    if (err) {
        console.error("해시 생성 오류:", err);
        return;
    }
    console.log("\n=======================================================");
    console.log("✅ 해시 생성 완료! 이 값을 복사해서 DB에 붙여넣으세요.");
    console.log(hash);
    console.log("=======================================================\n");
});