// ============================================================
// CONFIGURAÇÕES PRINCIPAIS DA AGÊNCIA LUMNO
// ============================================================
const LUMNO_CONFIG = {
  whatsappNumber: '5521975996032',
  instagramHandle: 'agencialumno',
  // Cole aqui a URL JSON gratuita gerada pelo Behold.so para atualizar os 6 últimos posts automaticamente:
  // Exemplo: 'https://feeds.behold.so/SEU_ID_AQUI'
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
// 2. GALERIA HORIZONTAL DO INSTAGRAM (6 ÚLTIMOS POSTS)
// ============================================================
const fallbackPosts = [
  {
    mediaUrl: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=600&q=80',
    caption: 'Inteligência Artificial aplicada ao atendimento comercial 24/7 com a arquitetura ISA.',
    permalink: 'https://instagram.com/agencialumno',
    tag: 'IA & Automação'
  },
  {
    mediaUrl: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=600&q=80',
    caption: 'Estratégia de tráfego pago e funis de conversão para escalar vendas com previsibilidade.',
    permalink: 'https://instagram.com/agencialumno',
    tag: 'Tráfego Pago'
  },
  {
    mediaUrl: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=600&q=80',
    caption: 'Desenvolvimento de sistemas web, automações fiscais e soluções sob medida para empresas.',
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

  gallery.innerHTML = posts
    .slice(0, 6)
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
}

document.getElementById('instaPrev')?.addEventListener('click', () => {
  document.getElementById('instaGallery')?.scrollBy({ left: -320, behavior: 'smooth' });
});

document.getElementById('instaNext')?.addEventListener('click', () => {
  document.getElementById('instaGallery')?.scrollBy({ left: 320, behavior: 'smooth' });
});

// ============================================================
// 3. FORMULÁRIO DE DIAGNÓSTICO -> WHATSAPP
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
// 4. ATENDENTE VIRTUAL INTELIGENTE (CUSTO ZERO / HÍBRIDO)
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
      'Olá! Sou o assistente virtual da Agência Lumno. Como posso impulsionar sua empresa hoje?',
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
document.getElementById('openAiFromHero')?.addEventListener('click', openChat);
document.getElementById('openAiFromIsa')?.addEventListener('click', openChat);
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

  // Se houver endpoint externo de IA configurado (Cloudflare Worker / Gemini), consulta ele primeiro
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
      // Continua para o fluxo local caso offline
    }
  }

  // Motor local de qualificação e respostas instantâneas (Custo R$ 0)
  const lower = text.toLowerCase();

  if (lower.includes('whatsapp') || lower.includes('consultor')) {
    const resumo = `Olá! Vim pelo Assistente IA do site da Lumno.\n*Área:* ${chatState.area || 'Geral'}\n*Segmento:* ${chatState.segmento || 'Não informado'}\n*Nome:* ${chatState.nome || 'Visitante'}`;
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
    botReply('Anotado! Já atendemos operações parecidas com resultados sólidos. Qual é o seu nome e o nome da sua empresa?');
    return;
  }

  if (chatState.step === 'nome') {
    chatState.nome = text;
    chatState.step = 'concluido';
    botReply(
      `Prazer, ${text}! Já estruturei seu briefing sobre ${chatState.area} para o setor de ${chatState.segmento}. Quer enviar agora para o WhatsApp do Victor e da equipe Lumno?`,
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