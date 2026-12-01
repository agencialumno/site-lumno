// ============================================================
// CONFIGURAÇÕES PRINCIPAIS DA AGÊNCIA LUMNO
// ============================================================
const LUMNO_CONFIG = {
  whatsappNumber: '5521975996032',
  instagramHandle: 'agencialumno',
  // Quando criar a conta e vincular o Behold.so, cole a URL JSON abaixo:
  instagramFeedUrl: '',
  // Opcional: Endpoint gratuito (Cloudflare Worker / seu_atendente_ai) para respostas livres com Gemini API
  aiApiEndpoint: ''
};

// ============================================================
// 1. MENU MOBILE & COOKIES
// ============================================================
const menuToggle = document.getElementById('menuToggle');
const navMenu = document.getElementById('navMenu');

menuToggle?.addEventListener('click', () => {
  navMenu.classList.toggle('open');
});

navMenu?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => navMenu.classList.remove('open'));
});

const cookieBar = document.getElementById('cookieBar');
if (!localStorage.getItem('lumno_cookie_choice')) {
  cookieBar.hidden = false;
}
document.getElementById('acceptCookies')?.addEventListener('click', () => {
  localStorage.setItem('lumno_cookie_choice', 'accepted');
  cookieBar.hidden = true;
});
document.getElementById('declineCookies')?.addEventListener('click', () => {
  localStorage.setItem('lumno_cookie_choice', 'declined');
  cookieBar.hidden = true;
});

// ============================================================
// 2. ESCRITÓRIO INTERATIVO ESTILO HABBO (ECOSSISTEMA LUMNO)
// ============================================================
const OFFICE_SECTORS = {
  trafego: {
    tag: 'ADS',
    speaker: 'Especialista em Tráfego Pago',
    speech: 'Estou otimizando campanhas no Meta Ads e Google Ads para atrair leads prontos para comprar e maximizar o ROI!',
    division: 'DIVISÃO GROWTH & CRIATIVIDADE',
    title: 'Gestão de Tráfego Pago',
    desc: 'Planejamento, segmentação e otimização diária de anúncios focados em geração de oportunidades qualificadas e retorno mensurável.',
    chips: ['Meta Ads & Google Ads', 'Funis de Conversão', 'Otimização de ROI']
  },
  social: {
    tag: 'SM',
    speaker: 'Estrategista de Social Media',
    speech: 'Estou roteirizando Reels e estruturando o calendário editorial para transformar seguidores em autoridade de marca!',
    division: 'DIVISÃO GROWTH & CRIATIVIDADE',
    title: 'Gestão de Redes Sociais',
    desc: 'Posicionamento estratégico, roteirização de vídeos curtos e construção de presença digital consistente para sua empresa.',
    chips: ['Roteiros de Reels', 'Calendário Editorial', 'Autoridade Digital']
  },
  audiovisual: {
    tag: 'AV',
    speaker: 'Diretor de Audiovisual & Motion',
    speech: 'Estou finalizando a edição e o motion design de um vídeo comercial para prender a atenção nos primeiros 3 segundos!',
    division: 'DIVISÃO GROWTH & CRIATIVIDADE',
    title: 'Produção Audiovisual & Motion',
    desc: 'Captação profissional, vídeos institucionais, comerciais dinâmicos e animações que elevam o valor percebido da marca.',
    chips: ['Vídeos Comerciais', 'Motion Graphics', 'Eventos & Transmissão']
  },
  design: {
    tag: 'UI',
    speaker: 'Designer & Brand Strategist',
    speech: 'Estou refinando a identidade visual e os criativos de alta conversão para que sua marca seja lembrada de imediato!',
    division: 'DIVISÃO GROWTH & CRIATIVIDADE',
    title: 'Design Gráfico & Branding',
    desc: 'Criação de identidades visuais memoráveis, enxovais de campanha e interfaces modernas alinhadas ao posicionamento do negócio.',
    chips: ['Identidade Visual', 'Criativos de Performance', 'Design de Interface']
  },
  sistemas: {
    tag: 'DEV',
    speaker: 'Engenheiro de Software',
    speech: 'Estou integrando APIs e construindo um sistema web sob medida para eliminar planilhas manuais e acelerar a operação!',
    division: 'DIVISÃO SISTEMAS & IA',
    title: 'Desenvolvimento de Sistemas & Automação',
    desc: 'Aplicações web, apps mobile, portais administrativos, sites ultrarrápidos e integrações automatizadas entre ferramentas.',
    chips: ['Sistemas Web & Apps', 'Integrações de API', 'Sites de Alta Conversão']
  },
  ia: {
    tag: 'IA',
    speaker: 'Arquiteto de Agentes de IA',
    speech: 'Estou treinando um assistente virtual 24/7 para responder clientes em segundos e qualificar leads automaticamente!',
    division: 'DIVISÃO SISTEMAS & IA',
    title: 'Assistentes Virtuais com IA',
    desc: 'Desenvolvemos agentes inteligentes para atendimento automático 24/7 no WhatsApp, site ou operações físicas, treinados com as regras do seu negócio.',
    chips: ['Atendimento 24/7', 'Qualificação de Leads', 'Baixo Custo Operacional']
  }
};

function selectOfficeSector(sectorKey) {
  const data = OFFICE_SECTORS[sectorKey];
  if (!data) return;

  // Atualiza avatares no SVG
  document.querySelectorAll('.habbo-avatar-node').forEach((node) => {
    node.classList.toggle('active', node.dataset.sector === sectorKey);
  });

  // Atualiza botões de atalho
  document.querySelectorAll('.sector-pill').forEach((pill) => {
    pill.classList.toggle('active', pill.dataset.sector === sectorKey);
  });

  // Atualiza balão de fala estilo Habbo com animação
  const bubble = document.getElementById('habboBubble');
  if (bubble) {
    bubble.style.animation = 'none';
    void bubble.offsetWidth;
    bubble.style.animation = 'bubblePop 0.25s ease';
  }

  document.getElementById('bubbleTag').textContent = data.tag;
  document.getElementById('bubbleSpeaker').textContent = data.speaker;
  document.getElementById('bubbleSpeech').textContent = data.speech;

  // Atualiza inspetor lateral
  document.getElementById('inspectorDivision').textContent = data.division;
  document.getElementById('inspectorTitle').textContent = data.title;
  document.getElementById('inspectorDesc').textContent = data.desc;

  const chipsEl = document.getElementById('inspectorChips');
  if (chipsEl) {
    chipsEl.innerHTML = data.chips.map((c) => `<span>${c}</span>`).join('');
  }
}

document.querySelectorAll('.habbo-avatar-node').forEach((node) => {
  node.addEventListener('click', () => selectOfficeSector(node.dataset.sector));
  node.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      selectOfficeSector(node.dataset.sector);
    }
  });
});

document.querySelectorAll('.sector-pill').forEach((pill) => {
  pill.addEventListener('click', () => selectOfficeSector(pill.dataset.sector));
});

// ============================================================
// 3. GALERIA HORIZONTAL DO INSTAGRAM COM ROLAGEM AUTOMÁTICA
// ============================================================
const fallbackPosts = [
  {
    mediaUrl: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=600&q=80',
    caption: 'Inteligência Artificial aplicada ao atendimento comercial 24/7 para escalar sua operação.',
    permalink: 'https://instagram.com/agencialumno',
    tag: 'IA & Automação'
  },
  {
    mediaUrl: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=600&q=80',
    caption: 'Estratégia de tráfego pago e funis de conversão para gerar demanda com previsibilidade.',
    permalink: 'https://instagram.com/agencialumno',
    tag: 'Tráfego Pago'
  },
  {
    mediaUrl: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=600&q=80',
    caption: 'Desenvolvimento de sistemas web, automações e soluções sob medida para empresas.',
    permalink: 'https://instagram.com/agencialumno',
    tag: 'Sistemas'
  },
  {
    mediaUrl: 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=600&q=80',
    caption: 'Produção audiovisual de alto impacto para construtoras, condomínios e marcas de tecnologia.',
    permalink: 'https://instagram.com/agencialumno',
    tag: 'Audiovisual'
  },
  {
    mediaUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=600&q=80',
    caption: 'Dashboards e métricas reais: cada campanha acompanhada de perto pelo time Lumno.',
    permalink: 'https://instagram.com/agencialumno',
    tag: 'Performance'
  },
  {
    mediaUrl: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=600&q=80',
    caption: 'Bastidores da Lumno: criatividade, design e engenharia trabalhando juntos.',
    permalink: 'https://instagram.com/agencialumno',
    tag: 'Bastidores'
  }
];

let instaAutoScrollTimer = null;
let isInstaPaused = false;

async function loadInstagramFeed() {
  const gallery = document.getElementById('instaGallery');
  if (!gallery) return;

  let posts = fallbackPosts;

  if (LUMNO_CONFIG.instagramFeedUrl) {
    try {
      const response = await fetch(LUMNO_CONFIG.instagramFeedUrl);
      if (response.ok) {
        const data = await response.json();
        const items = Array.isArray(data) ? data : data.posts || [];
        if (items.length > 0) {
          posts = items.slice(0, 6).map((item) => ({
            mediaUrl: item.mediaType === 'VIDEO' ? item.thumbnailUrl || item.mediaUrl : item.mediaUrl,
            caption: item.caption || 'Confira esta publicação no perfil @agencialumno',
            permalink: item.permalink || 'https://instagram.com/agencialumno',
            tag: item.mediaType === 'VIDEO' ? 'Reels' : 'Post'
          }));
        }
      }
    } catch (err) {
      console.warn('Usando feed fallback do Instagram:', err);
    }
  }

  // Duplica os itens para garantir rolagem automática contínua e fluida
  const renderList = [...posts.slice(0, 6), ...posts.slice(0, 6)];

  gallery.innerHTML = renderList
    .map(
      (post) => `
      <a href="${post.permalink}" target="_blank" rel="noopener" class="insta-post">
        <img src="${post.mediaUrl}" alt="Publicação Instagram Agência Lumno" loading="lazy" />
        <div class="insta-overlay">
          <span class="insta-badge">${post.tag}</span>
          <p class="insta-caption">${escapeHtml(post.caption)}</p>
        </div>
      </a>
    `
    )
    .join('');

  startInstaAutoScroll(gallery);
}

function startInstaAutoScroll(gallery) {
  if (instaAutoScrollTimer) clearInterval(instaAutoScrollTimer);

  gallery.addEventListener('mouseenter', () => { isInstaPaused = true; });
  gallery.addEventListener('mouseleave', () => { isInstaPaused = false; });
  gallery.addEventListener('touchstart', () => { isInstaPaused = true; }, { passive: true });
  gallery.addEventListener('touchend', () => { isInstaPaused = false; });

  instaAutoScrollTimer = setInterval(() => {
    if (isInstaPaused) return;
    const halfScroll = gallery.scrollWidth / 2;
    if (gallery.scrollLeft >= halfScroll - 10) {
      gallery.scrollTo({ left: 0, behavior: 'auto' });
    } else {
      gallery.scrollBy({ left: 260, behavior: 'smooth' });
    }
  }, 2800);
}

document.getElementById('instaPrev')?.addEventListener('click', () => {
  document.getElementById('instaGallery')?.scrollBy({ left: -280, behavior: 'smooth' });
});

document.getElementById('instaNext')?.addEventListener('click', () => {
  document.getElementById('instaGallery')?.scrollBy({ left: 280, behavior: 'smooth' });
});

// ============================================================
// 4. FORMULÁRIO DE DIAGNÓSTICO -> WHATSAPP
// ============================================================
document.getElementById('contactForm')?.addEventListener('submit', (e) => {
  e.preventDefault();
  const formData = new FormData(e.target);
  const nome = formData.get('nome');
  const empresa = formData.get('empresa');
  const servico = formData.get('servico');
  const mensagem = formData.get('mensagem');

  const texto = [
    `Olá, equipe Lumno! Vim pelo site.`,
    `*Nome:* ${nome}`,
    `*Empresa/Segmento:* ${empresa}`,
    `*Interesse:* ${servico}`,
    mensagem ? `*Objetivo:* ${mensagem}` : ''
  ]
    .filter(Boolean)
    .join('\n');

  window.open(`https://wa.me/${LUMNO_CONFIG.whatsappNumber}?text=${encodeURIComponent(texto)}`, '_blank', 'noopener');
});

// ============================================================
// 5. ATENDENTE VIRTUAL DA AGÊNCIA LUMNO
// ============================================================
const aiLauncher = document.getElementById('aiLauncher');
const aiWindow = document.getElementById('aiWindow');
const aiClose = document.getElementById('aiClose');
const aiMessages = document.getElementById('aiMessages');
const aiQuickReplies = document.getElementById('aiQuickReplies');
const aiForm = document.getElementById('aiForm');
const aiInput = document.getElementById('aiInput');

const chatState = {
  step: 'inicio',
  area: '',
  segmento: '',
  nome: ''
};

function openChat() {
  aiWindow.hidden = false;
  aiLauncher.style.display = 'none';
  if (aiMessages.children.length === 0) {
    botReply(
      'Olá! Bem-vindo à Agência Lumno. Como podemos impulsionar sua empresa hoje?',
      ['Marketing & Tráfego', 'Assistente Virtual IA', 'Sistemas & Automação', 'Falar com Consultor']
    );
  }
  aiInput.focus();
}

function closeChat() {
  aiWindow.hidden = true;
  aiLauncher.style.display = 'flex';
}

aiLauncher?.addEventListener('click', openChat);
aiClose?.addEventListener('click', closeChat);

function appendMessage(text, sender = 'bot') {
  const div = document.createElement('div');
  div.className = `msg ${sender}`;
  div.textContent = text;
  aiMessages.appendChild(div);
  aiMessages.scrollTop = aiMessages.scrollHeight;
}

function setQuickReplies(options = []) {
  aiQuickReplies.innerHTML = '';
  options.forEach((opt) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'quick-chip';
    btn.textContent = opt;
    btn.addEventListener('click', () => handleUserMessage(opt));
    aiQuickReplies.appendChild(btn);
  });
}

function botReply(text, chips = []) {
  appendMessage(text, 'bot');
  setQuickReplies(chips);
}

async function handleUserMessage(rawText) {
  const text = rawText.trim();
  if (!text) return;

  appendMessage(text, 'user');
  setQuickReplies([]);

  if (LUMNO_CONFIG.aiApiEndpoint) {
    try {
      const res = await fetch(LUMNO_CONFIG.aiApiEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: text, state: chatState })
      });
      if (res.ok) {
        const data = await res.json();
        if (data.reply) {
          botReply(data.reply, data.chips || ['Enviar resumo no WhatsApp']);
          return;
        }
      }
    } catch (e) {
      // Fallback local
    }
  }

  const lower = text.toLowerCase();

  if (lower.includes('whatsapp') || lower.includes('consultor')) {
    const resumo = `Olá! Vim pelo atendimento do site da Lumno.\n*Área:* ${chatState.area || 'Geral'}\n*Segmento:* ${chatState.segmento || 'Não informado'}\n*Nome:* ${chatState.nome || 'Visitante'}`;
    botReply('Perfeito! Clique abaixo para abrir o WhatsApp com os dados já preenchidos para nossa equipe:', []);
    const linkBtn = document.createElement('a');
    linkBtn.href = `https://wa.me/${LUMNO_CONFIG.whatsappNumber}?text=${encodeURIComponent(resumo)}`;
    linkBtn.target = '_blank';
    linkBtn.rel = 'noopener';
    linkBtn.className = 'btn btn-gold btn-sm';
    linkBtn.style.marginTop = '6px';
    linkBtn.textContent = 'Continuar no WhatsApp →';
    aiMessages.appendChild(linkBtn);
    aiMessages.scrollTop = aiMessages.scrollHeight;
    return;
  }

  if (chatState.step === 'inicio') {
    chatState.area = text;
    chatState.step = 'segmento';
    botReply(
      `Excelente escolha (${text}). Qual é o segmento da sua empresa?`,
      ['Condomínio / Administradora', 'Construtora / Imobiliário', 'Tecnologia / Telecom', 'Outro Segmento']
    );
    return;
  }

  if (chatState.step === 'segmento') {
    chatState.segmento = text;
    chatState.step = 'nome';
    botReply('Anotado! Qual é o seu nome e o nome da sua empresa?');
    return;
  }

  if (chatState.step === 'nome') {
    chatState.nome = text;
    chatState.step = 'concluido';
    botReply(
      `Prazer, ${text}! Já estruturei seu briefing sobre ${chatState.area} para o setor de ${chatState.segmento}. Quer enviar agora para o WhatsApp da equipe Lumno?`,
      ['Enviar resumo no WhatsApp', 'Reiniciar atendimento']
    );
    return;
  }

  if (lower.includes('reiniciar')) {
    chatState.step = 'inicio';
    chatState.area = '';
    chatState.segmento = '';
    chatState.nome = '';
    botReply('Atendimento reiniciado! Como posso ajudar?', [
      'Marketing & Tráfego',
      'Assistente Virtual IA',
      'Sistemas & Automação'
    ]);
    return;
  }

  botReply(
    'Posso te conectar agora mesmo com um especialista da Lumno no WhatsApp para detalhar esse projeto.',
    ['Enviar resumo no WhatsApp', 'Reiniciar atendimento']
  );
}

aiForm?.addEventListener('submit', (e) => {
  e.preventDefault();
  const val = aiInput.value;
  aiInput.value = '';
  handleUserMessage(val);
});

function escapeHtml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

loadInstagramFeed();