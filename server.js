const express = require('express');
const cors = require('cors');
const app = express();
const port = 8080; // 和 Playwright 巡检网站端口一致

app.use(cors());
app.use(express.static('public')); // 托管前端静态文件

app.get('/api/simulated-network-error', (req, res) => {
    console.log('收到模拟网络错误请求，返回 500');
    res.status(500).send('Simulated Internal Server Error');
});

app.listen(port, () => {
    console.log(`Test Website & API Server running at http://localhost:${port}`);
});
