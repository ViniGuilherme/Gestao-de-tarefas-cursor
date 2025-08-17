// Ecorobust - JavaScript Principal

// Aguarda o carregamento completo da página
document.addEventListener('DOMContentLoaded', function() {
    console.log('Ecorobust Flask App carregado com sucesso!');
    
    // Inicializa funcionalidades
    initAnimations();
    initTooltips();
    initFormValidation();
    initScrollEffects();
});

// Função para inicializar animações
function initAnimations() {
    // Adiciona classe de animação aos elementos quando entram na viewport
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in-up');
            }
        });
    }, observerOptions);
    
    // Observa todos os cards
    document.querySelectorAll('.card').forEach(card => {
        observer.observe(card);
    });
}

// Função para inicializar tooltips do Bootstrap
function initTooltips() {
    // Inicializa tooltips se o Bootstrap estiver disponível
    if (typeof bootstrap !== 'undefined') {
        const tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
        tooltipTriggerList.map(function (tooltipTriggerEl) {
            return new bootstrap.Tooltip(tooltipTriggerEl);
        });
    }
}

// Função para inicializar validação de formulários
function initFormValidation() {
    // Adiciona validação personalizada aos formulários
    const forms = document.querySelectorAll('.needs-validation');
    
    forms.forEach(form => {
        form.addEventListener('submit', function(event) {
            if (!form.checkValidity()) {
                event.preventDefault();
                event.stopPropagation();
            }
            
            form.classList.add('was-validated');
        });
    });
}

// Função para inicializar efeitos de scroll
function initScrollEffects() {
    // Adiciona efeito de parallax sutil ao navbar
    window.addEventListener('scroll', function() {
        const navbar = document.querySelector('.navbar');
        if (navbar) {
            if (window.scrollY > 50) {
                navbar.classList.add('navbar-scrolled');
            } else {
                navbar.classList.remove('navbar-scrolled');
            }
        }
    });
}

// Função para verificar status da API (já implementada no template)
function checkStatus() {
    const button = event.target;
    const originalText = button.innerHTML;
    
    // Mostra loading
    button.innerHTML = '<span class="loading me-2"></span>Verificando...';
    button.disabled = true;
    
    fetch('/api/status')
        .then(response => response.json())
        .then(data => {
            const resultDiv = document.getElementById('status-result');
            resultDiv.innerHTML = `
                <div class="alert alert-success alert-dismissible fade show" role="alert">
                    <i class="fas fa-check-circle me-2"></i>
                    <strong>Status:</strong> ${data.status}<br>
                    <strong>Mensagem:</strong> ${data.message}<br>
                    <strong>Versão:</strong> ${data.version}
                    <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
                </div>
            `;
            
            // Adiciona animação de entrada
            resultDiv.querySelector('.alert').classList.add('fade-in-up');
        })
        .catch(error => {
            const resultDiv = document.getElementById('status-result');
            resultDiv.innerHTML = `
                <div class="alert alert-danger alert-dismissible fade show" role="alert">
                    <i class="fas fa-exclamation-triangle me-2"></i>
                    <strong>Erro:</strong> Não foi possível conectar com a API
                    <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
                </div>
            `;
            
            // Adiciona animação de entrada
            resultDiv.querySelector('.alert').classList.add('fade-in-up');
        })
        .finally(() => {
            // Restaura o botão
            button.innerHTML = originalText;
            button.disabled = false;
        });
}

// Função para mostrar notificações toast
function showToast(message, type = 'info') {
    // Cria elemento toast
    const toast = document.createElement('div');
    toast.className = `toast align-items-center text-white bg-${type} border-0`;
    toast.setAttribute('role', 'alert');
    toast.setAttribute('aria-live', 'assertive');
    toast.setAttribute('aria-atomic', 'true');
    
    toast.innerHTML = `
        <div class="d-flex">
            <div class="toast-body">
                ${message}
            </div>
            <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast" aria-label="Close"></button>
        </div>
    `;
    
    // Adiciona ao container de toasts (cria se não existir)
    let toastContainer = document.getElementById('toast-container');
    if (!toastContainer) {
        toastContainer = document.createElement('div');
        toastContainer.id = 'toast-container';
        toastContainer.className = 'toast-container position-fixed top-0 end-0 p-3';
        toastContainer.style.zIndex = '1055';
        document.body.appendChild(toastContainer);
    }
    
    toastContainer.appendChild(toast);
    
    // Inicializa e mostra o toast
    if (typeof bootstrap !== 'undefined') {
        const bsToast = new bootstrap.Toast(toast);
        bsToast.show();
        
        // Remove o toast do DOM após ser escondido
        toast.addEventListener('hidden.bs.toast', function() {
            toast.remove();
        });
    }
}

// Função para copiar texto para clipboard
function copyToClipboard(text) {
    if (navigator.clipboard) {
        navigator.clipboard.writeText(text).then(() => {
            showToast('Texto copiado para a área de transferência!', 'success');
        }).catch(() => {
            showToast('Erro ao copiar texto', 'danger');
        });
    } else {
        // Fallback para navegadores mais antigos
        const textArea = document.createElement('textarea');
        textArea.value = text;
        document.body.appendChild(textArea);
        textArea.select();
        try {
            document.execCommand('copy');
            showToast('Texto copiado para a área de transferência!', 'success');
        } catch (err) {
            showToast('Erro ao copiar texto', 'danger');
        }
        document.body.removeChild(textArea);
    }
}

// Função para debounce (útil para otimizar eventos)
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Função para throttle (útil para otimizar eventos de scroll)
function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// Função para detectar dispositivo móvel
function isMobile() {
    return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
}

// Função para ajustar layout baseado no dispositivo
function adjustLayoutForDevice() {
    if (isMobile()) {
        document.body.classList.add('mobile-device');
    } else {
        document.body.classList.add('desktop-device');
    }
}

// Função para salvar preferências do usuário
function saveUserPreference(key, value) {
    try {
        localStorage.setItem(`ecorobust_${key}`, JSON.stringify(value));
    } catch (e) {
        console.warn('Não foi possível salvar preferência:', e);
    }
}

// Função para carregar preferências do usuário
function loadUserPreference(key, defaultValue = null) {
    try {
        const item = localStorage.getItem(`ecorobust_${key}`);
        return item ? JSON.parse(item) : defaultValue;
    } catch (e) {
        console.warn('Não foi possível carregar preferência:', e);
        return defaultValue;
    }
}

// Função para alternar tema escuro/claro
function toggleTheme() {
    const currentTheme = loadUserPreference('theme', 'light');
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    
    document.body.setAttribute('data-theme', newTheme);
    saveUserPreference('theme', newTheme);
    
    showToast(`Tema alterado para ${newTheme === 'light' ? 'claro' : 'escuro'}`, 'info');
}

// Inicializa ajustes de layout
adjustLayoutForDevice();

// Carrega tema salvo
const savedTheme = loadUserPreference('theme', 'light');
document.body.setAttribute('data-theme', savedTheme);

// Exporta funções para uso global (se necessário)
window.Ecorobust = {
    showToast,
    copyToClipboard,
    checkStatus,
    toggleTheme,
    isMobile
};
