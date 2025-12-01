/* ===== SCRIPT.JS UNIFICADO ===== */
// Script para funcionalidades interativas do site

document.addEventListener('DOMContentLoaded', function() {
    // O botão "Conheça" agora é um link direto no HTML
    
    // Adicionar efeito de destaque nos cards de preços ao passar o mouse
    const pricingCards = document.querySelectorAll('.pricing-card');
    pricingCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.boxShadow = '0 8px 15px rgba(0,0,0,0.15)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.boxShadow = '0 4px 6px rgba(0,0,0,0.1)';
        });
    });
    
    // Adicionar animação suave ao rolar a página
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = 1;
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observar elementos para animação
    const elementsToAnimate = document.querySelectorAll('.pricing-card, .info-section, .stats-section');
    elementsToAnimate.forEach(el => {
        el.style.opacity = 0;
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        observer.observe(el);
    });
});

// Elementos dos modais
const loginModal = document.getElementById('loginModal');
const contactModal = document.getElementById('contactModal');
const closeButtons = document.querySelectorAll('.close-modal');
const loginBtn = document.getElementById('loginBtn');
const contactBtn = document.getElementById('contactBtn');
const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
const navLinks = document.querySelector('.nav-links');

// Mobile Menu Toggle
if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener('click', function() {
        navLinks.classList.toggle('active');
        this.classList.toggle('active');
    });
}

// Abrir modal de Login
if (loginBtn) {
    loginBtn.addEventListener('click', function(e) {
        e.preventDefault();
        loginModal.style.display = 'block';
        document.body.style.overflow = 'hidden';
    });
}

// Abrir modal de Contato
if (contactBtn) {
    contactBtn.addEventListener('click', function(e) {
        e.preventDefault();
        contactModal.style.display = 'block';
        document.body.style.overflow = 'hidden';
    });
}

// Botão CTA NÃO PRECISA MAIS DE EVENTO - AGORA É UM LINK DIRETO NO HTML
// Botão "Conheça" NÃO PRECISA MAIS DE EVENTO - AGORA É UM LINK DIRETO NO HTML

// Fechar modais
closeButtons.forEach(button => {
    button.addEventListener('click', function() {
        loginModal.style.display = 'none';
        contactModal.style.display = 'none';
        document.body.style.overflow = 'auto';
    });
});

// Fechar modal clicando fora
window.addEventListener('click', function(e) {
    if (e.target === loginModal) {
        loginModal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
    if (e.target === contactModal) {
        contactModal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
});

// Efeito de digitação no título principal
const heroTitle = document.querySelector('.hero-title');
if (heroTitle) {
    const originalText = heroTitle.textContent;
    
    // Reset para animação
    heroTitle.textContent = '';
    heroTitle.style.borderRight = '2px solid var(--primary)';
    
    let charIndex = 0;
    const typeWriter = () => {
        if (charIndex < originalText.length) {
            heroTitle.textContent += originalText.charAt(charIndex);
            charIndex++;
            setTimeout(typeWriter, 50);
        } else {
            setTimeout(() => {
                heroTitle.style.borderRight = 'none';
            }, 1000);
        }
    };
    
    // Iniciar efeito de digitação
    setTimeout(typeWriter, 800);
}

// REMOVA ou COMENTE o evento de clique no feature-item (já é um link agora)
// const featureItems = document.querySelectorAll('.feature-item');
// featureItems.forEach(item => {
//     item.addEventListener('click', function() {
//         // ... código antigo ...
//     });
// });

// Formulários dos modais
const loginForm = document.querySelector('#loginModal .modal-form');
const contactForm = document.querySelector('#contactModal .modal-form');

if (loginForm) {
    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Simular loading
        const submitBtn = this.querySelector('.modal-submit-btn');
        const originalText = submitBtn.textContent;
        submitBtn.textContent = 'Entrando...';
        submitBtn.disabled = true;
        
        setTimeout(() => {
            alert('Login realizado com sucesso!');
            loginModal.style.display = 'none';
            document.body.style.overflow = 'auto';
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
        }, 1500);
    });
}

if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Simular loading
        const submitBtn = this.querySelector('.modal-submit-btn');
        const originalText = submitBtn.textContent;
        submitBtn.textContent = 'Enviando...';
        submitBtn.disabled = true;
        
        setTimeout(() => {
            alert('Mensagem enviada com sucesso! Entraremos em contato em breve.');
            contactModal.style.display = 'none';
            document.body.style.overflow = 'auto';
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
        }, 1500);
    });
}

// Scroll animations
const observerOptions2 = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer2 = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions2);

// Observar elementos para animação
const animatedElements = document.querySelectorAll('.feature-item, .section-title, .management-text, .organization-text, .stats-title, .cta-button');
animatedElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer2.observe(el);
});

// Adicionar classe de scroll no header
window.addEventListener('scroll', function() {
    const header = document.querySelector('.header');
    if (header && window.scrollY > 100) {
        header.style.background = 'rgba(255, 255, 255, 0.95)';
        header.style.boxShadow = 'var(--shadow)';
    } else if (header) {
        header.style.background = 'rgba(255, 255, 255, 0.8)';
        header.style.boxShadow = 'none';
    }
});

// Animações para as ferramentas
const toolCards = document.querySelectorAll('.tool-card');
toolCards.forEach((card, index) => {
    // Adicionar animação de entrada
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    
    // Observar elementos para animação
    const observer3 = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, index * 200);
                observer3.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });
    
    observer3.observe(card);

    // Efeitos interativos
    card.addEventListener('click', function() {
        const toolName = this.querySelector('.tool-name').textContent;
        
        // Feedback visual
        this.style.transform = 'scale(0.98)';
        setTimeout(() => {
            this.style.transform = 'scale(1)';
        }, 150);
        
        console.log(`Ferramenta clicada: ${toolName}`);
    });
});

// Validação do formulário de cadastro
const signupForm = document.getElementById('signup-form');
if (signupForm) {
    const passwordInput = document.getElementById('password');
    const confirmPasswordInput = document.getElementById('confirm-password');
    
    signupForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Validação básica de senha
        if (passwordInput.value !== confirmPasswordInput.value) {
            alert('As senhas não coincidem. Por favor, verifique e tente novamente.');
            passwordInput.focus();
            return;
        }
        
        // Validação de força da senha
        if (passwordInput.value.length < 6) {
            alert('A senha deve ter pelo menos 6 caracteres.');
            passwordInput.focus();
            return;
        }
        
        // Simulação de envio do formulário
        alert('Conta criada com sucesso! Redirecionando...');
    });
    
    // Validação em tempo real da confirmação de senha
    confirmPasswordInput.addEventListener('input', function() {
        if (passwordInput.value !== confirmPasswordInput.value) {
            confirmPasswordInput.style.borderColor = '#e74c3c';
        } else {
            confirmPasswordInput.style.borderColor = '#2ecc71';
        }
    });
}

// Validação do formulário de contato
const contactPageForm = document.getElementById('contact-form');
if (contactPageForm) {
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const messageInput = document.getElementById('message');
    
    contactPageForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Validação básica dos campos
        let isValid = true;
        const errors = [];
        
        // Validar nome
        if (nameInput.value.trim().length < 2) {
            isValid = false;
            errors.push('Nome deve ter pelo menos 2 caracteres');
            nameInput.style.borderColor = '#e74c3c';
        } else {
            nameInput.style.borderColor = '#2ecc71';
        }
        
        // Validar email
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(emailInput.value)) {
            isValid = false;
            errors.push('Email inválido');
            emailInput.style.borderColor = '#e74c3c';
        } else {
            emailInput.style.borderColor = '#2ecc71';
        }
        
        // Validar mensagem
        if (messageInput.value.trim().length < 10) {
            isValid = false;
            errors.push('Mensagem deve ter pelo menos 10 caracteres');
            messageInput.style.borderColor = '#e74c3c';
        } else {
            messageInput.style.borderColor = '#2ecc71';
        }
        
        if (!isValid) {
            alert('Por favor, corrija os seguintes erros:\n• ' + errors.join('\n• '));
            return;
        }
        
        // Simulação de envio do formulário
        const submitBtn = contactPageForm.querySelector('.submit-btn');
        const originalText = submitBtn.textContent;
        
        submitBtn.textContent = 'Enviando...';
        submitBtn.disabled = true;
        
        // Simular delay de envio
        setTimeout(() => {
            alert('Mensagem enviada com sucesso! Entraremos em contato em breve.');
            
            // Resetar formulário
            contactPageForm.reset();
            
            // Restaurar botão
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
            
            // Resetar cores das bordas
            nameInput.style.borderColor = '#ddd';
            emailInput.style.borderColor = '#ddd';
            messageInput.style.borderColor = '#ddd';
        }, 2000);
    });
}

// Função para fazer a logo ser clicável
function makeLogoClickable() {
    const navBrands = document.querySelectorAll('.nav-brand, .pricing-nav-brand');
    
    navBrands.forEach(brand => {
        brand.style.cursor = 'pointer';
        brand.addEventListener('click', function() {
            window.location.href = 'index.html';
        });
    });
}

// Chamar a função quando o DOM estiver carregado
document.addEventListener('DOMContentLoaded', function() {
    makeLogoClickable();
});