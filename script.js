/**
 * 웹 명함 - 인터랙션
 */

(function () {
  const card = document.querySelector('.business-card');
  const character = document.querySelector('.character');

  if (!card) return;

  // 마우스 따라가기 효과 (부드러운 3D 틸트)
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = (y - centerY) / 15;
    const rotateY = (centerX - x) / 15;

    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px)`;
  });

  card.addEventListener('mouseleave', () => {
    card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0) scale(1)';
  });

  // 캐릭터 눈 깜빡임
  if (character) {
    const eyes = character.querySelectorAll('ellipse.eye');
    let blinkTimeout;

    function scheduleBlink() {
      blinkTimeout = setTimeout(() => {
        eyes.forEach((eye, i) => {
          const ry = eye.getAttribute('ry');
          eye.setAttribute('ry', '2');
          setTimeout(() => {
            eye.setAttribute('ry', ry);
          }, 120);
        });
        scheduleBlink();
      }, 2500 + Math.random() * 2000);
    }

    scheduleBlink();
  }
})();
