// 游戏配置
const DURATION_SECONDS = 10; // 前奏播放时长
let currentSong = null;
let score = 0;
let totalRounds = 0;

// 获取 DOM 元素
const statusEl = document.getElementById('status');
const inputEl = document.getElementById('input');
const submitBtn = document.getElementById('submit');
const playBtn = document.getElementById('play');
const scoreEl = document.getElementById('score');

// 1. 模拟歌曲列表 (由于网页无法直接读取文件夹，我们需要手动在这里添加歌名和文件名)
// 请确保 music/ 文件夹里有这些文件
const songs = [
    { path: "music/怯.mp3", name: "怯" },
    { path: "music/恋人未满.mp3", name: "恋人未满" },
    { path: "music/我杯茶.mp3", name: "我杯茶" },
    { path: "music/16号爱人.mp3", name: "16号爱人" },
    // ... 添加更多容祖儿的歌曲
];



if (songs.length === 0) {
    statusEl.innerHTML = "⚠️ 请先在 JS 代码中添加歌曲信息！";
}

// 2. 播放前奏函数
function playIntro() {
    if (songs.length === 0) return;

    // 随机选择一首歌
    currentSong = songs[Math.floor(Math.random() * songs.length)];
    const audio = new Audio(currentSong.path);
    
    statusEl.innerHTML = `🎵 播放中... ${DURATION_SECONDS} 秒倒计时开始`;
    playBtn.disabled = true;

    audio.play();
    inputEl.disabled = false; // 允许输入
    submitBtn.disabled = false; // 允许提交

    // 设置定时器：播放指定时间后停止
    setTimeout(() => {
        audio.pause();
        statusEl.innerHTML = "⏸️ 前奏结束！请输入歌名。";
        playBtn.disabled = false;
        inputEl.focus(); // 聚焦输入框
    }, DURATION_SECONDS * 1000);

    // 简单的清理：如果用户再次点击，停止之前的播放
    // (这里为了简化，每次播放都是新实例)
}

// 3. 检查答案
function checkGuess() {
    if (!currentSong) {
        statusEl.innerHTML = "请先播放音乐！";
        return;
    }

    const guess = inputEl.value.trim();
    totalRounds++;
    
    if (guess.toLowerCase() === currentSong.name.toLowerCase()) {
        score++;
        statusEl.innerHTML = `🎉 答对了！就是《${currentSong.name}》`;
    } else {
        statusEl.innerHTML = `❌ 没猜对，正确答案是：《${currentSong.name}》`;
    }

    // 更新记分牌
    scoreEl.textContent = `得分: ${score} / ${totalRounds}`;
    
    // 重置，准备下一题
    inputEl.value = '';
    currentSong = null;
}

// 4. 绑定按钮事件
playBtn.addEventListener('click', playIntro);
submitBtn.addEventListener('click', checkGuess);
inputEl.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') checkGuess();
});