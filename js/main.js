// Script principal do Site Madu
(function() {
  const anoSpan = document.getElementById('ano');
  if (anoSpan) anoSpan.textContent = new Date().getFullYear();

  // Menu mobile
  const navToggle = document.querySelector('.nav-toggle');
  const menu = document.getElementById('menu');
  if (navToggle && menu) {
    navToggle.addEventListener('click', () => {
      const aberto = menu.classList.toggle('aberto');
      navToggle.setAttribute('aria-expanded', aberto ? 'true' : 'false');
    });

    // Fechar ao clicar em link
    menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
      if (menu.classList.contains('aberto')) {
        menu.classList.remove('aberto');
        navToggle.setAttribute('aria-expanded', 'false');
      }
    }));
  }

  // Renderização dinâmica de atividades (mock local)
  const atividadesContainer = document.getElementById('atividades-container');
  if (atividadesContainer) {
    const atividades = [
      { titulo: 'Mutirão de Horta', descricao: 'Plantio coletivo de hortaliças para consumo interno e aprendizado.', data: '2025-09-18', tipo: 'Laborterapia' },
      { titulo: 'Roda de Conversa com Psicólogo', descricao: 'Encontro sobre prevenção de recaídas e autoconhecimento.', data: '2025-09-25', tipo: 'Terapêutico' },
      { titulo: 'Oficina de Panificação', descricao: 'Produção de pães integrais — disciplina, foco e trabalho em equipe.', data: '2025-10-01', tipo: 'Oficina' },
      { titulo: 'Culto / Momento Espiritual', descricao: 'Atividade de fortalecimento espiritual e reflexão.', data: '2025-09-29', tipo: 'Espiritualidade' }
    ];

    const formatData = iso => new Date(iso + 'T00:00:00').toLocaleDateString('pt-BR', { day:'2-digit', month:'2-digit', year:'numeric' });
    atividades
      .sort((a,b)=> b.data.localeCompare(a.data))
      .forEach(a => {
        const card = document.createElement('article');
        card.className = 'atividade';
        card.innerHTML = `
          <span class="data">${formatData(a.data)}</span>
          <h3>${a.titulo}</h3>
          <p>${a.descricao}</p>
          <span class="badge" aria-label="Tipo de atividade">${a.tipo}</span>
        `;
        atividadesContainer.appendChild(card);
      });
  }

  // Validação de formulário simples

  // Galeria / Lightbox
  const galeriaGrid = document.getElementById('galeria-grid');
  const lightbox = document.getElementById('lightbox');
  const lbImg = document.getElementById('lightbox-img');
  const lbLegenda = document.getElementById('lightbox-legenda');
  const btnFechar = document.getElementById('lightbox-fechar');
  const btnPrev = document.getElementById('lightbox-prev');
  const btnNext = document.getElementById('lightbox-next');
  let imagensGaleria = [];
  let indiceAtual = 0;

  function abrirLightbox(i) {
    indiceAtual = i;
    const fig = imagensGaleria[indiceAtual];
    if (!fig) return;
    const img = fig.querySelector('img');
    lbImg.src = img.src;
    lbImg.alt = img.alt || '';
    lbLegenda.textContent = img.dataset.legenda || img.alt || '';
    lightbox.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
    btnFechar.focus();
  }
  function fecharLightbox() {
    lightbox.classList.add('hidden');
    document.body.style.overflow = '';
  }
  function navegar(delta) {
    indiceAtual = (indiceAtual + delta + imagensGaleria.length) % imagensGaleria.length;
    abrirLightbox(indiceAtual);
  }

  if (galeriaGrid && lightbox && lbImg && lbLegenda) {
    imagensGaleria = Array.from(galeriaGrid.querySelectorAll('.galeria-item'));
    imagensGaleria.forEach((fig, i) => {
      fig.addEventListener('click', () => abrirLightbox(i));
      fig.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); abrirLightbox(i); } });
      fig.tabIndex = 0; // Tornar focável
      fig.setAttribute('role','button');
      fig.setAttribute('aria-label','Abrir imagem ampliada');
    });

    btnFechar?.addEventListener('click', fecharLightbox);
    btnPrev?.addEventListener('click', () => navegar(-1));
    btnNext?.addEventListener('click', () => navegar(1));

    document.addEventListener('keydown', (e) => {
      if (lightbox.classList.contains('hidden')) return;
      if (e.key === 'Escape') fecharLightbox();
      if (e.key === 'ArrowLeft') navegar(-1);
      if (e.key === 'ArrowRight') navegar(1);
    });
    lightbox.addEventListener('click', (e) => { if (e.target === lightbox) fecharLightbox(); });
  }

  // Copiar PIX
  document.querySelectorAll('.btn-copiar').forEach(btn => {
    btn.addEventListener('click', () => {
      const alvoId = btn.getAttribute('data-copy-target');
      const span = document.getElementById(alvoId);
      if (span) {
        const chave = span.getAttribute('data-chave') || span.textContent;
        navigator.clipboard.writeText(chave).then(() => {
          const original = btn.textContent;
            btn.textContent = 'Copiado!';
            setTimeout(()=> btn.textContent = original, 1500);
        });
      }
    });
  });
  const form = document.getElementById('form-contato');
  const feedback = document.getElementById('feedback');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      let valido = true;

      const campos = [
        { id: 'nome', nome: 'Nome', valida: v => v.trim().length >= 2 || 'Informe ao menos 2 caracteres.' },
        { id: 'email', nome: 'Email', valida: v => /.+@.+\..+/.test(v) || 'Email inválido.' },
        { id: 'mensagem', nome: 'Mensagem', valida: v => v.trim().length >= 5 || 'Mensagem muito curta.' }
      ];

      campos.forEach(({ id, valida }) => {
        const input = document.getElementById(id);
        const erroSpan = input?.parentElement?.querySelector('.erro');
        if (input && erroSpan) {
          const valor = input.value;
          const resultado = valida(valor);
          if (resultado !== true) {
            erroSpan.textContent = resultado;
            valido = false;
            input.setAttribute('aria-invalid', 'true');
          } else {
            erroSpan.textContent = '';
            input.removeAttribute('aria-invalid');
          }
        }
      });

      if (valido) {
        // Simulação de envio
        setTimeout(() => {
          if (feedback) {
            feedback.textContent = 'Mensagem enviada com sucesso!';
            feedback.style.color = 'green';
          }
          form.reset();
        }, 400);
      } else {
        if (feedback) {
          feedback.textContent = 'Por favor, corrija os campos destacados.';
          feedback.style.color = '#b00020';
        }
      }
    });
  }
})();
