// server.js  Node.js后端核心文件
const express = require('express');
const fs = require('fs'); 
const path = require('path'); 
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000; 

// -------------------------- 基础配置 --------------------------
// 解析前端提交的JSON格式数据
app.use(express.json());
// 解析前端表单提交的数据
app.use(express.urlencoded({ extended: true }));
// 托管public目录下的前端静态资源，前端页面可通过 http://localhost:${PORT} 直接访问
app.use(express.static(path.join(__dirname, 'public')));

// 定义JSON数据库文件路径
const dbPath = path.join(__dirname, 'db.json');

// 初始化JSON数据库：如果文件不存在，创建并写入空数组
if (!fs.existsSync(dbPath)) {
  fs.writeFileSync(dbPath, JSON.stringify([], null, 2), 'utf8');
}

// -------------------------- 核心接口 --------------------------
/**
 * 接口1：扔瓶子  POST请求  /api/throw
 * 接收参数：nickname(昵称), content(瓶子内容)
 */
app.post('/api/throw', (req, res) => {
  try {
    // 获取前端传过来的参数
    const { nickname, content } = req.body;
    // 简单校验：昵称和内容不能为空
    if (!nickname || !content) {
      return res.json({ code: 0, msg: '昵称和内容不能为空哦～' });
    }
    // 读取JSON文件中的所有瓶子数据
    const bottles = JSON.parse(fs.readFileSync(dbPath, 'utf8'));
    // 组装新瓶子数据，添加唯一id和创建时间
    const newBottle = {
      id: Date.now(), // 用时间戳做唯一ID，简单高效
      nickname: nickname,
      content: content,
      createTime: new Date().toLocaleString() // 本地时间格式
    };
    // 把新瓶子加入数组，写入JSON文件
    bottles.push(newBottle);
    fs.writeFileSync(dbPath, JSON.stringify(bottles, null, 2), 'utf8');
    // 返回成功响应给前端
    res.json({ code: 1, msg: '瓶子扔出去啦～ 有缘人会捡到的✨' });
  } catch (err) {
    res.json({ code: 0, msg: '扔瓶子失败了😭，再试一次吧' });
  }
});

/**
 * 接口2：捡瓶子  GET请求  /api/pick
 * 无参数，随机返回一条瓶子数据
 */
app.get('/api/pick', (req, res) => {
  try {
    const bottles = JSON.parse(fs.readFileSync(dbPath, 'utf8'));
    const totalBottles = bottles.length;
    if (totalBottles === 0) {
      return res.json({ code: 0, msg: '大海空空如也，暂时捡不到瓶子哦～🌊', remaining: 0 });
    }
    const randomIndex = Math.floor(Math.random() * bottles.length);
    const randomBottle = bottles[randomIndex];
    bottles.splice(randomIndex, 1);
    fs.writeFileSync(dbPath, JSON.stringify(bottles, null, 2), 'utf8');
    res.json({ code: 1, msg: '捡到瓶子啦～', data: randomBottle, remaining: totalBottles - 1 });
  } catch (err) {
    res.json({ code: 0, msg: '捡瓶子失败了😭，再试一次吧', remaining: 0 });
  }
});

// -------------------------- 启动服务 --------------------------
app.listen(PORT, () => {
  console.log(`✅ 后端服务启动成功！访问地址：http://localhost:${PORT}`);
  console.log(`✅ 接口测试地址：扔瓶子->POST http://localhost:${PORT}/api/throw | 捡瓶子->GET http://localhost:${PORT}/api/pick`);
});