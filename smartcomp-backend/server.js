// 轻量代理服务器 - 前端静态文件 + 后端API代理
const express = require('express');
const { createProxyMiddleware } = require('http-proxy-middleware');
const path = require('path');
const app = express();

// 代理 /admin-api 到后端
app.use('/admin-api', createProxyMiddleware({
  target: 'http://127.0.0.1:48080',
  changeOrigin: true,
}));

// 静态文件服务
app.use(express.static(path.join(__dirname, 'frontend-dist')));

// SPA fallback
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'frontend-dist', 'index.html'));
});

app.listen(5173, () => {
  console.log('Server running on port 5173');
});
