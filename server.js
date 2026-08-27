const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

let commandQueue = [];

app.use(express.json());

// 1. 웹 브라우저 등에서 명령어를 등록하는 API
// 사용 예시: https://내서버주소.onrender.com/send?msg=!안녕
app.get('/send', (req, res) => {
    const msg = req.query.msg;
    if (msg) {
        commandQueue.push(msg);
        return res.send(`명령어 전송 완료: ${msg}`);
    }
    res.status(400).send("msg 파라미터가 필요합니다.");
});

// 2. 메신저봇R이 3초마다 체크하며 명령어를 가져가는 API
app.get('/get-command', (req, res) => {
    if (commandQueue.length > 0) {
        const nextMsg = commandQueue.shift();
        return res.json({ hasCommand: true, message: nextMsg });
    }
    res.json({ hasCommand: false });
});

// 기본 루트 접속 확인용
app.get('/', (req, res) => {
    res.send("파이내플 봇 클라우드 서버 정상 동작 중-!");
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
