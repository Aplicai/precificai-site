/* ========================================
   PRECIFICAI — Landing Page Scripts
   A atribuição (UTM e fbclid → cookie do domínio raiz) e o aviso de cookies
   ficam em pcf-tracking.js; aqui é só comportamento da página.
   ======================================== */

document.addEventListener('DOMContentLoaded', () => {

  // ========== SOMBRA NO MENU AO ROLAR ==========
  const nav = document.getElementById('nav');
  if (nav) {
    const handleScroll = () => {
      nav.classList.toggle('scrolled', window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
  }

  // ========== CTA FIXO (aparece depois que o topo sai da tela) ==========
  const floatingCta = document.getElementById('floatingCta');
  const heroSection = document.querySelector('.hero');

  if (floatingCta && heroSection) {
    const handleFloatingCta = () => {
      floatingCta.classList.toggle('visible', heroSection.getBoundingClientRect().bottom < 0);
    };
    window.addEventListener('scroll', handleFloatingCta, { passive: true });
    handleFloatingCta();
  }

  // ========== VÍDEO TUTORIAL (carrega o player só no clique) ==========
  document.querySelectorAll('.video-facade').forEach((facade) => {
    facade.addEventListener('click', () => {
      const id = facade.getAttribute('data-video-id');
      const wrap = document.createElement('div');
      wrap.className = 'video-frame';
      const iframe = document.createElement('iframe');
      iframe.src = 'https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1&rel=0&modestbranding=1&playsinline=1';
      iframe.title = 'Precificaí: do primeiro acesso ao preço certo do seu produto';
      iframe.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
      iframe.allowFullscreen = true;
      wrap.appendChild(iframe);
      facade.replaceWith(wrap);
      if (window.pcf && typeof window.pcf.track === 'function') {
        try { window.pcf.track('AssistiuTutorial'); } catch (e) { /* medição é melhor esforço */ }
      }
    });
  });

});
