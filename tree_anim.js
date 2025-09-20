
// Fixed "Boas Festas" tree — bottom-right (size locked; balanced sway)
(function(){
  function ready(fn){ 
    if (document.readyState !== 'loading') fn();
    else document.addEventListener('DOMContentLoaded', fn);
  }
  ready(function(){
    // avoid duplicates
    if (document.getElementById('tree-greetings')) return;

    const css = `
      @keyframes tree-slide-in {
        0%   { transform: translateY(12px); opacity: 0; }
        60%  { transform: translateY(-2px); opacity: 1; }
        100% { transform: translateY(0); opacity: 1; }
      }
      @keyframes tree-float {
        0%   { transform: translateX(0) translateY(0) rotate(0deg); }
        25%  { transform: translateX(-2px) translateY(-3px) rotate(-0.6deg); }
        50%  { transform: translateX(0) translateY(-6px) rotate(0deg); }
        75%  { transform: translateX(2px) translateY(-3px) rotate(0.6deg); }
        100% { transform: translateX(0) translateY(0) rotate(0deg); }
      }
      .tree-greetings {
        position: fixed !important;
        right: 1.5px !important;
        bottom: 20px !important;
        z-index: 2147483646 !important;
        pointer-events: none !important;
        width: 200px !important;
        max-width: 200px !important;
        filter: drop-shadow(0 10px 22px rgba(0,0,0,.35));
        animation: tree-slide-in .8s ease-out both;
      }
      .tree-greetings img {
        display: block !important;
        user-select: none !important;
        pointer-events: none !important;
        width: 100% !important;
        max-width: 100% !important;
        height: auto !important;
        max-height: 100% !important;
        transform-origin: 50% 100% !important;
        animation: tree-float 6s ease-in-out infinite !important;
      }
    `;

    const style = document.createElement('style');
    style.textContent = css;
    document.head.appendChild(style);

    const wrap = document.createElement('div');
    wrap.className = 'tree-greetings';
    wrap.id = 'tree-greetings';

    const img = document.createElement('img');
    img.src = 'arvore.png';
    img.alt = 'Boas Festas - Conquista';
    img.decoding = 'async';
    img.loading = 'eager';

    wrap.appendChild(img);
    document.body.appendChild(wrap);
  });
})();
