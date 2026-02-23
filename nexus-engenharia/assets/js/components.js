/* =====================================================
   NEXUS ENGENHARIA - Shared Components
   Nav + Footer + WhatsApp Float
   ===================================================== */

const WA_LINK = "https://wa.me/5587999745127?text=Ol%C3%A1!%20Gostaria%20de%20solicitar%20um%20or%C3%A7amento%20pela%20Nexus%20Engenharia.";
const WA_SVG = `<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>`;

function injectNav() {
  const placeholder = document.getElementById('nav-placeholder');
  if (!placeholder) return;
  placeholder.outerHTML = `
  <nav class="navbar" id="navbar">
    <div class="container">
      <div class="nav-inner">
        <a href="index.html" class="nav-logo">
          <div class="nav-logo-icon">NX</div>
          <div class="nav-logo-text">Nexus Engenharia<span>Engenharia Civil</span></div>
        </a>
        <ul class="nav-links" id="navLinks">
          <li><a href="index.html">Home</a></li>
          <li><a href="sobre.html">Sobre</a></li>
          <li><a href="servicos.html">Serviços</a></li>
          <li><a href="portfolio.html">Portfólio</a></li>
          <li><a href="blog.html">Blog</a></li>
          <li><a href="contato.html">Contato</a></li>
        </ul>
        <div class="nav-cta" id="navCta">
          <a href="${WA_LINK}" target="_blank" class="btn btn-whatsapp" style="padding:0.55rem 1.1rem;font-size:0.82rem;">WhatsApp</a>
          <a href="contato.html" class="btn btn-primary" style="padding:0.55rem 1.1rem;font-size:0.82rem;">Solicitar Orçamento</a>
        </div>
        <div class="nav-hamburger" id="hamburger"><span></span><span></span><span></span></div>
      </div>
    </div>
  </nav>`;
}

function injectFooter() {
  const placeholder = document.getElementById('footer-placeholder');
  if (!placeholder) return;
  placeholder.outerHTML = `
  <footer class="footer">
    <div class="container">
      <div class="footer-grid">
        <div class="footer-brand">
          <a href="index.html" class="nav-logo" style="margin-bottom:1rem;display:inline-flex;">
            <div class="nav-logo-icon">NX</div>
            <div class="nav-logo-text">Nexus Engenharia<span>Engenharia Civil</span></div>
          </a>
          <p>Projetos técnicos de engenharia civil com precisão, tecnologia BIM e comprometimento com as normas brasileiras. Atendendo Triunfo - PE e região.</p>
        </div>
        <div class="footer-col">
          <h5>Navegação</h5>
          <ul>
            <li><a href="index.html">Home</a></li>
            <li><a href="sobre.html">Sobre a Empresa</a></li>
            <li><a href="servicos.html">Serviços</a></li>
            <li><a href="portfolio.html">Portfólio</a></li>
            <li><a href="blog.html">Blog Técnico</a></li>
            <li><a href="contato.html">Contato</a></li>
          </ul>
        </div>
        <div class="footer-col">
          <h5>Serviços</h5>
          <ul>
            <li><a href="servico-arquitetonico.html">Projetos Arquitetônicos</a></li>
            <li><a href="servico-eletrico.html">Projetos Elétricos</a></li>
            <li><a href="servico-hidrossanitario.html">Projetos Hidrossanitários</a></li>
            <li><a href="servico-bim.html">Compatibilização BIM</a></li>
            <li><a href="servico-consultoria.html">Consultoria Técnica</a></li>
            <li><a href="servico-acompanhamento.html">Acompanhamento de Obras</a></li>
          </ul>
        </div>
        <div class="footer-col">
          <h5>Contato</h5>
          <div class="footer-contact-item"><span style="color:var(--whatsapp);font-size:1.1rem;">&#128241;</span><div class="footer-contact-text"><a href="https://wa.me/5587999745127" target="_blank">+55 87 99974-5127</a></div></div>
          <div class="footer-contact-item"><span style="color:var(--blue-light);font-size:1.1rem;">&#9993;</span><div class="footer-contact-text"><a href="mailto:nexusengenharia01@gmail.com">nexusengenharia01@gmail.com</a></div></div>
          <div class="footer-contact-item"><span style="color:var(--accent);font-size:1.1rem;">&#128205;</span><div class="footer-contact-text">Triunfo - PE, Brasil</div></div>
        </div>
      </div>
      <div class="footer-bottom">
        <p>&copy; 2025 Nexus Engenharia. Todos os direitos reservados.</p>
        <p>CREA/CAU · Triunfo - PE</p>
      </div>
    </div>
  </footer>`;
}

function injectWhatsApp() {
  const div = document.createElement('div');
  div.className = 'whatsapp-float';
  div.innerHTML = `<div class="whatsapp-tooltip">Fale conosco agora!</div>
    <a href="${WA_LINK}" target="_blank" class="whatsapp-btn" aria-label="Falar no WhatsApp">${WA_SVG}</a>`;
  document.body.appendChild(div);
}

document.addEventListener('DOMContentLoaded', () => {
  injectNav();
  injectFooter();
  injectWhatsApp();
  // Re-run main after injection
  if (typeof initMain === 'function') initMain();
});
