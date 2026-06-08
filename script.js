/* ============================================
   SCRIPT.JS - Agrinho Landing Page (COMPLETO)
   ============================================ */

// ========== 1. AGUARDAR DOM CARREGADO ==========
document.addEventListener('DOMContentLoaded', () => {
    console.log('🚀 Agrinho: Site inicializado com sucesso!');

    initAOS();
    initMenuMobile();
    initAccessibility();
    initSmoothScroll();
    loadDynamicContent();
    initTabs();
    initAccordion();
    initCarousel();
    initDepoimentos();
    initFormSubmit();
    initStatsCounter();
});

// ========== 2. ANIMAÇÃO DE SCROLL ==========
function initAOS() {
    AOS.init({
        duration: 800,
        once: true,
        offset: 100,
        disable: window.innerWidth < 768 ? false : undefined
    });
}

// ========== 3. MENU MOBILE ==========
function initMenuMobile() {
    const menuToggle = document.getElementById('menuToggle');
    const navMenu = document.getElementById('navMenu');
    
    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', () => {
            const expanded = menuToggle.getAttribute('aria-expanded') === 'true' ? false : true;
            navMenu.classList.toggle('active');
            menuToggle.setAttribute('aria-expanded', expanded);
            menuToggle.innerHTML = expanded ? '<i class="fas fa-times"></i>' : '<i class="fas fa-bars"></i>';
        });
        
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                menuToggle.setAttribute('aria-expanded', 'false');
                menuToggle.innerHTML = '<i class="fas fa-bars"></i>';
            });
        });
    }
}

// ========== 4. ACESSIBILIDADE ==========
function initAccessibility() {
    const contrastBtn = document.getElementById('high-contrast-btn');
    if (contrastBtn) {
        contrastBtn.addEventListener('click', () => {
            document.body.classList.toggle('high-contrast');
            localStorage.setItem('highContrast', document.body.classList.contains('high-contrast'));
        });
        
        if (localStorage.getItem('highContrast') === 'true') {
            document.body.classList.add('high-contrast');
        }
    }
    
    const increaseBtn = document.getElementById('increase-font-btn');
    const decreaseBtn = document.getElementById('decrease-font-btn');
    const resetBtn = document.getElementById('reset-font-btn');
    let currentFontSize = parseInt(localStorage.getItem('fontSize') || '16');
    
    function setFontSize(size) {
        document.documentElement.style.fontSize = size + 'px';
        localStorage.setItem('fontSize', size);
        currentFontSize = size;
    }
    
    if (increaseBtn) {
        increaseBtn.addEventListener('click', () => {
            if (currentFontSize < 22) setFontSize(currentFontSize + 2);
        });
    }
    if (decreaseBtn) {
        decreaseBtn.addEventListener('click', () => {
            if (currentFontSize > 12) setFontSize(currentFontSize - 2);
        });
    }
    if (resetBtn) {
        resetBtn.addEventListener('click', () => setFontSize(16));
    }
    
    setFontSize(currentFontSize);
}

// ========== 5. SCROLL SUAVE ==========
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            const target = document.querySelector(targetId);
            if (target) {
                e.preventDefault();
                const headerOffset = 80;
                const elementPosition = target.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
                window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
            }
        });
    });
}

// ========== 6. CONTEÚDO DINÂMICO ==========
const problemasData = [
    { icone: 'fas fa-tree', titulo: 'Desmatamento Acelerado', descricao: 'A expansão agropecuária é responsável por 80% do desmatamento na Amazônia, ameaçando biomas essenciais.' },
    { icone: 'fas fa-flask', titulo: 'Uso Excessivo de Agrotóxicos', descricao: 'Brasil lidera consumo mundial, contaminando solos, água e alimentos, além de causar problemas de saúde.' },
    { icone: 'fas fa-tint', titulo: 'Escassez Hídrica', descricao: 'Irrigação ineficiente e desperdício pressionam aquíferos; 47% da água usada no agro é perdida.' },
    { icone: 'fas fa-seedling', titulo: 'Degradação do Solo', descricao: 'Erosão e perda de nutrientes afetam 20% do território nacional, reduzindo produtividade futura.' }
];

const solucoesPorCategoria = {
    tecnologia: [
        { icone: 'fas fa-microchip', titulo: 'Agricultura de Precisão', descricao: 'Drones, sensores e IoT reduzem desperdícios e aumentam produtividade em até 30%.' },
        { icone: 'fas fa-satellite', titulo: 'Monitoramento por Satélite', descricao: 'Identificação de desmatamento em tempo real e gestão eficiente de lavouras.' }
    ],
    agroecologica: [
        { icone: 'fas fa-bug', titulo: 'Controle Biológico', descricao: 'Substituição de agrotóxicos por inimigos naturais, reduzindo impacto ambiental em 60%.' },
        { icone: 'fas fa-hand-holding-heart', titulo: 'Sistemas Agroflorestais', descricao: 'Integração de árvores, cultivos e animais, sequestrando carbono e restaurando ecossistemas.' }
    ],
    politicas: [
        { icone: 'fas fa-handshake', titulo: 'Crédito Rural Verde', descricao: 'Linhas de financiamento para práticas sustentáveis e recuperação de pastagens degradadas.' },
        { icone: 'fas fa-chalkboard-user', titulo: 'Educação no Campo', descricao: 'Programas de extensão rural e assistência técnica para pequenos agricultores.' }
    ]
};

const dadosCuriosidades = [
    { numero: '20%', label: 'do solo brasileiro está degradado', curiosidade: 'Mas técnicas como plantio direto podem reverter em 5 anos.' },
    { numero: '530 mil', label: 'toneladas de agrotóxicos/ano', curiosidade: 'Redução de 40% com controle biológico é possível.' },
    { numero: '15 mi', label: 'hectares recuperáveis', curiosidade: 'Com integração lavoura-pecuária, área equivalente à Inglaterra.' },
    { numero: '+80%', label: 'da alimentação mundial', curiosidade: 'Vem da agricultura familiar, que ocupa apenas 25% da terra arável.' }
];

// IMAGENS COMPLETAS PARA A GALERIA
const galeriaImagens = [
    {
        url: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=800&auto=format',
        alt: 'Agricultor utilizando drone para monitoramento de plantação - tecnologia no campo'
    },
    {
        url: 'https://images.unsplash.com/photo-1592417817098-8fd3f9db5514?w=800&auto=format',
        alt: 'Feira orgânica conectando produtores rurais e consumidores urbanos'
    },
    {
        url: 'https://images.unsplash.com/photo-1500937386664-56d1dfef3854?w=800&auto=format',
        alt: 'Plantação sustentável com técnicas de conservação do solo'
    },
    {
        url: 'https://images.unsplash.com/photo-1592982537447-6f2a6a0b7b4c?w=800&auto=format',
        alt: 'Crianças aprendendo sobre agricultura sustentável em projeto educativo'
    },
    {
        url: 'https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=800&auto=format',
        alt: 'Campo fértil com plantação diversificada e árvores nativas'
    },
    {
        url: 'https://images.unsplash.com/photo-1574943320219-553eb213f72d?w=800&auto=format',
        alt: 'Família rural colhendo alimentos orgânicos'
    }
];

const depoimentosLista = [
    {
        nome: 'Maria Aparecida',
        cargo: 'Agricultora familiar, MG',
        texto: 'Com as técnicas do Agrinho, minha produção cresceu 40% sem usar veneno. Hoje vendo direto para a cidade e ganho 3x mais!',
        avatar: 'https://randomuser.me/api/portraits/women/68.jpg'
    },
    {
        nome: 'João Carlos',
        cargo: 'Engenheiro Agrônomo',
        texto: 'A conexão campo-cidade é a única saída para um agro justo. Projetos como esse salvam vidas e o planeta.',
        avatar: 'https://randomuser.me/api/portraits/men/32.jpg'
    },
    {
        nome: 'Carla Mendes',
        cargo: 'Consumidora consciente, SP',
        texto: 'Passei a comprar direto de feiras orgânicas indicadas pelo projeto. Minha saúde e consciência agradecem!',
        avatar: 'https://randomuser.me/api/portraits/women/45.jpg'
    },
    {
        nome: 'Seu Manoel',
        cargo: 'Líder comunitário, BA',
        texto: 'O Agrinho trouxe esperança pra nossa comunidade. Hoje temos água limpa e comida saudável na mesa.',
        avatar: 'https://randomuser.me/api/portraits/men/75.jpg'
    }
];

function loadDynamicContent() {
    // Problemas
    const problemasContainer = document.getElementById('problemas-container');
    if (problemasContainer) {
        problemasContainer.innerHTML = problemasData.map(problema => `
            <div class="card" data-aos="fade-up">
                <div class="card-icon"><i class="${problema.icone}"></i></div>
                <h3>${problema.titulo}</h3>
                <p>${problema.descricao}</p>
            </div>
        `).join('');
    }
    
    // Soluções - Tecnologia
    const solucoesTech = document.getElementById('solucoes-tech-container');
    if (solucoesTech) {
        solucoesTech.innerHTML = solucoesPorCategoria.tecnologia.map(sol => `
            <div class="card">
                <div class="card-icon"><i class="${sol.icone}"></i></div>
                <h3>${sol.titulo}</h3>
                <p>${sol.descricao}</p>
            </div>
        `).join('');
    }
    
    // Soluções - Agroecológicas
    const solucoesEco = document.getElementById('solucoes-eco-container');
    if (solucoesEco) {
        solucoesEco.innerHTML = solucoesPorCategoria.agroecologica.map(sol => `
            <div class="card">
                <div class="card-icon"><i class="${sol.icone}"></i></div>
                <h3>${sol.titulo}</h3>
                <p>${sol.descricao}</p>
            </div>
        `).join('');
    }
    
    // Soluções - Políticas
    const solucoesPoliticas = document.getElementById('solucoes-politicas-container');
    if (solucoesPoliticas) {
        solucoesPoliticas.innerHTML = solucoesPorCategoria.politicas.map(sol => `
            <div class="card">
                <div class="card-icon"><i class="${sol.icone}"></i></div>
                <h3>${sol.titulo}</h3>
                <p>${sol.descricao}</p>
            </div>
        `).join('');
    }
    
    // Dados e Curiosidades
    const dadosContainer = document.getElementById('dados-container');
    if (dadosContainer) {
        dadosContainer.innerHTML = dadosCuriosidades.map(dado => `
            <div class="dado-card">
                <div class="dado-numero">${dado.numero}</div>
                <p>${dado.label}</p>
                <small>✨ ${dado.curiosidade}</small>
            </div>
        `).join('');
    }
}

// ========== 7. SISTEMA DE ABAS ==========
function initTabs() {
    const tabBtns = document.querySelectorAll('.tab-btn');
    const panes = document.querySelectorAll('.tab-pane');
    
    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const tabId = btn.getAttribute('data-tab');
            
            tabBtns.forEach(b => b.classList.remove('active'));
            panes.forEach(p => p.classList.remove('active'));
            
            btn.classList.add('active');
            const activePane = document.getElementById(tabId);
            if (activePane) activePane.classList.add('active');
            
            tabBtns.forEach(b => b.setAttribute('aria-selected', 'false'));
            btn.setAttribute('aria-selected', 'true');
        });
    });
}

// ========== 8. ACORDEÃO ==========
function initAccordion() {
    const accordionHeaders = document.querySelectorAll('.accordion-header');
    
    accordionHeaders.forEach(header => {
        header.addEventListener('click', () => {
            const expanded = header.getAttribute('aria-expanded') === 'true' ? false : true;
            const body = header.nextElementSibling;
            
            header.setAttribute('aria-expanded', expanded);
            
            if (expanded) {
                body.style.maxHeight = body.scrollHeight + 'px';
            } else {
                body.style.maxHeight = null;
            }
        });
    });
}

// ========== 9. CARROSSEL ==========
let currentSlide = 0;
let carouselInterval;

function initCarousel() {
    const track = document.getElementById('carouselTrack');
    const dotsContainer = document.getElementById('carouselDots');
    
    if (!track) return;
    
    // Limpa e preenche carrossel
    track.innerHTML = '';
    galeriaImagens.forEach((img, index) => {
        const imgElement = document.createElement('img');
        imgElement.src = img.url;
        imgElement.alt = img.alt;
        imgElement.classList.add('carousel-item');
        imgElement.loading = 'lazy';
        track.appendChild(imgElement);
    });
    
    // Cria dots
    if (dotsContainer) {
        dotsContainer.innerHTML = '';
        galeriaImagens.forEach((_, i) => {
            const dot = document.createElement('div');
            dot.classList.add('dot');
            if (i === 0) dot.classList.add('active');
            dot.addEventListener('click', () => goToSlide(i));
            dotsContainer.appendChild(dot);
        });
    }
    
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');
    
    if (prevBtn) prevBtn.addEventListener('click', () => changeSlide(-1));
    if (nextBtn) nextBtn.addEventListener('click', () => changeSlide(1));
    
    function changeSlide(direction) {
        currentSlide = (currentSlide + direction + galeriaImagens.length) % galeriaImagens.length;
        updateCarousel();
        resetAutoSlide();
    }
    
    function goToSlide(index) {
        currentSlide = index;
        updateCarousel();
        resetAutoSlide();
    }
    
    function updateCarousel() {
        track.style.transform = `translateX(-${currentSlide * 100}%)`;
        const dots = document.querySelectorAll('.dot');
        dots.forEach((dot, i) => {
            dot.classList.toggle('active', i === currentSlide);
        });
    }
    
    function resetAutoSlide() {
        if (carouselInterval) clearInterval(carouselInterval);
        carouselInterval = setInterval(() => changeSlide(1), 5000);
    }
    
    // Ajusta ao redimensionar
    window.addEventListener('resize', () => updateCarousel());
    resetAutoSlide();
}

// ========== 10. DEPOIMENTOS ==========
let currentDepo = 0;

function initDepoimentos() {
    const prevBtn = document.getElementById('prev-depo');
    const nextBtn = document.getElementById('next-depo');
    
    function updateDepoimento(index) {
        const depo = depoimentosLista[index];
        if (!depo) return;
        
        const textEl = document.getElementById('depoimento-text');
        const nomeEl = document.getElementById('depoimento-nome');
        const cargoEl = document.getElementById('depoimento-cargo');
        const avatarEl = document.getElementById('depoimento-avatar');
        
        if (textEl) textEl.textContent = `"${depo.texto}"`;
        if (nomeEl) nomeEl.textContent = depo.nome;
        if (cargoEl) cargoEl.textContent = depo.cargo;
        if (avatarEl) avatarEl.src = depo.avatar;
    }
    
    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            currentDepo = (currentDepo - 1 + depoimentosLista.length) % depoimentosLista.length;
            updateDepoimento(currentDepo);
        });
    }
    
    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            currentDepo = (currentDepo + 1) % depoimentosLista.length;
            updateDepoimento(currentDepo);
        });
    }
    
    updateDepoimento(0);
}

// ========== 11. FORMULÁRIO CTA ==========
function initFormSubmit() {
    const form = document.getElementById('cta-form');
    const feedback = document.getElementById('form-feedback');
    
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = document.getElementById('cta-email').value;
            
            if (!email || !email.includes('@')) {
                showFeedback('Por favor, insira um e-mail válido.', 'error');
                return;
            }
            
            showFeedback('✅ Obrigado! Em breve entraremos em contato. Juntos, transformamos o agro!', 'success');
            form.reset();
            
            setTimeout(() => {
                if (feedback) feedback.innerHTML = '';
            }, 4000);
        });
    }
    
    function showFeedback(msg, type) {
        if (feedback) {
            feedback.innerHTML = msg;
            feedback.style.color = type === 'success' ? '#d4edda' : '#ffcccc';
            feedback.style.background = type === 'success' ? 'rgba(0,0,0,0.3)' : 'rgba(255,0,0,0.2)';
            feedback.style.padding = '0.8rem';
            feedback.style.borderRadius = '50px';
            feedback.style.marginTop = '1rem';
        }
    }
}

// ========== 12. CONTADOR DE ESTATÍSTICAS ==========
function initStatsCounter() {
    const counters = [
        { element: document.getElementById('stat1'), target: 12500, suffix: '+' },
        { element: document.getElementById('stat2'), target: 3450, suffix: '+' },
        { element: document.getElementById('stat3'), target: 189, suffix: '' }
    ];
    
    const observerOptions = { threshold: 0.5 };
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                counters.forEach(counter => {
                    if (counter.element && !counter.element.dataset.animated) {
                        animateNumber(counter.element, 0, counter.target, 2000);
                        counter.element.dataset.animated = 'true';
                    }
                });
                observer.disconnect();
            }
        });
    }, observerOptions);
    
    const heroStats = document.querySelector('.hero-stats');
    if (heroStats) observer.observe(heroStats);
    
    function animateNumber(element, start, end, duration) {
        let startTimestamp = null;
        const step = (timestamp) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);
            const value = Math.floor(progress * (end - start) + start);
            element.textContent = value.toLocaleString() + (end === 12500 ? '+' : end === 3450 ? '+' : '');
            if (progress < 1) {
                window.requestAnimationFrame(step);
            }
        };
        window.requestAnimationFrame(step);
    }
}

// ========== 13. MICROINTERAÇÕES ==========
document.addEventListener('click', (e) => {
    const btn = e.target.closest('.btn, .tab-btn, .accordion-header, .depo-nav, .carousel-btn, .access-btn');
    if (btn) {
        btn.style.transform = 'scale(0.95)';
        setTimeout(() => {
            btn.style.transform = '';
        }, 150);
    }
});

// ========== 14. LOADING ==========
window.addEventListener('load', () => {
    document.body.classList.add('loaded');
    console.log('✅ Agrinho: Todos os sistemas carregados!');
});