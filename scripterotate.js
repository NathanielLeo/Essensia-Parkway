console.log('scripterotate.js loaded');

const rotateContent = document.getElementById('rotate-content');
const pano = document.getElementById('pano');
const mainContainer = document.querySelector('.main-container');
const sabanBtn = document.getElementById('saban-btn');

console.log('rotateContent:', rotateContent);
console.log('pano:', pano);
console.log('mainContainer:', mainContainer);
console.log('sabanBtn:', sabanBtn);

let rotateLoaded = false;

if (sabanBtn) {
  sabanBtn.addEventListener('click', function() {
    console.log('Sa bàn button clicked');
    if (pano) pano.style.display = 'none';
    if (mainContainer) mainContainer.style.display = 'none';
    rotateContent.style.display = 'block';

    if (!rotateLoaded) {
      fetch('rotate-es/rotate.html')
        .then(res => res.text())
        .then(html => {
          console.log('rotate.html loaded');
          const body = html.match(/<body[^>]*>([\s\S]*)<\/body>/i);
          rotateContent.innerHTML = body ? body[1] : html;
          // Đợi DOM render xong rồi mới nạp script
          setTimeout(() => {
            [
              'rotate-es/loading.js',
              'rotate-es/script.js',
              'assets/menu.js'
            ].forEach(src => {
              const s = document.createElement('script');
              s.src = src;
              document.body.appendChild(s);
            });
          }, 0);
        });
      rotateLoaded = true;
    }
  });
} else {
  console.log('Không tìm thấy nút Sa bàn!');
}