// game.js - 控制互動與初始化
document.addEventListener('DOMContentLoaded', () => {
    const photo = document.getElementById('photo');
  
    // 嘗試載入 photo.jpg
    const img = new Image();
    img.onload = () => {
      photo.style.background = `url("assets/images/photo.jpg") center/cover`;
      photo.textContent = '';
    };
    img.onerror = () => {
      console.log("找不到 assets/images/photo.jpg，顯示預設背景即可");
    };
    img.src = 'assets/images/photo.jpg';
  
    console.log("game.js 已載入完成");
  });
  