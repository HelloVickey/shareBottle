// 获取页面元素
const throwBtn = document.getElementById('throwBtn');
const pickBtn = document.getElementById('pickBtn');
const resultBox = document.getElementById('resultBox');
const nickname = document.getElementById('nickname');
const content = document.getElementById('content');

// 封装提示消息函数，统一展示
function showMsg(text, isSuccess = true) {
  resultBox.innerHTML = text;
  resultBox.style.color = isSuccess ? '#1e90ff' : '#ff4444';
}

// 1. 扔瓶子按钮点击事件
throwBtn.addEventListener('click', async () => {
  const nick = nickname.value.trim(); // trim去除前后空格
  const cont = content.value.trim();
  // 二次校验
  if (!nick || !cont) {
    return showMsg('⚠️ 昵称和内容不能为空哦～', false);
  }
  try {
    // 发送POST请求到后端扔瓶子接口
    const res = await fetch('/api/throw', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ nickname: nick, content: cont })
    });
    const data = await res.json();
    showMsg(data.msg, data.code === 1);// 展示响应消息
    // 清空输入框
    if (data.code === 1) {
      nickname.value = '';
      content.value = '';
    }
  } catch (err) {
    showMsg('❌ 网络错误，扔瓶子失败', false);
  }
});

// 2. 捡瓶子按钮点击事件
pickBtn.addEventListener('click', async () => {
  showMsg('🌊 正在大海里寻找瓶子...');
  try {
    const res = await fetch('/api/pick');
    const data = await res.json();
    if (data.code === 1) {
      const bottle = data.data;
      showMsg(`
        ✨ 捡到啦！<br>
        海中还剩余 ${data.remaining} 个漂流瓶<br>
        昵称：${bottle.nickname}<br>
        内容：${bottle.content}<br>
        投放时间：${bottle.createTime}
      `);
    } else {
      showMsg(data.msg, false);
    }
  } catch (err) {
    showMsg('❌ 网络错误，捡瓶子失败', false);
  }
});