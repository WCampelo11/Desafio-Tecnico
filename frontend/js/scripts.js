// --- SELEÇÃO DOS ELEMENTOS ---

// Telas (seções)
const loginView = document.getElementById('login-view');
const registerView = document.getElementById('register-view');
const profileView = document.getElementById('profile-view'); // Nova tela de perfil

// Links que trocam as telas
const showRegisterLink = document.getElementById('show-register-link');
const showLoginLink = document.getElementById('show-login-link');

// Formulários
const loginForm = document.getElementById('login-form');
const registerForm = document.getElementById('register-form');

// Elementos da página de perfil
const profileName = document.getElementById('profile-name');
const profilePoints = document.getElementById('profile-points');
const profileLink = document.getElementById('profile-link');
const copyLinkBtn = document.getElementById('copy-link-btn');


// --- LÓGICA PARA TROCAR DE TELA ---

showRegisterLink.addEventListener('click', function(event) {
    event.preventDefault();
    loginView.classList.add('hidden');
    registerView.classList.remove('hidden');
});

showLoginLink.addEventListener('click', function(event) {
    event.preventDefault();
    registerView.classList.add('hidden');
    loginView.classList.remove('hidden');
});


// --- LÓGICA DO FORMULÁRIO DE CADASTRO ---

registerForm.addEventListener('submit', function(event) {
    event.preventDefault();

    const name = document.getElementById('name').value;
    const email = document.getElementById('register-email').value;
    const password = document.getElementById('register-password').value;

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        alert('Por favor, insira um e-mail válido.');
        return;
    }
    const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/;
    if (!passwordRegex.test(password)) {
        alert('A senha precisa ter no mínimo 8 caracteres, com pelo menos uma letra e um número.');
        return;
    }

    const urlParams = new URLSearchParams(window.location.search);
    const referrerCode = urlParams.get('ref');

    const userData = {
        name: name,
        email: email,
        password: password,
        referrerCode: referrerCode
    };

    fetch('http://localhost:3000/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(userData),
    })
    .then(response => response.json())
    .then(data => {
        if (data.error) {
            alert("Erro: " + data.error);
        } else {
            // SUCESSO! HORA DE MOSTRAR O PERFIL
            alert(data.message); // Mantemos o alerta de sucesso
            
            // 1. Preenchemos os dados na página de perfil
            profileName.textContent = `Olá, ${name}!`;
            profilePoints.textContent = '0 Pontos'; // Todo usuário novo começa com 0 pontos
            const fullReferralLink = `${window.location.origin}${window.location.pathname}?ref=${data.data.referral_code}`;
            profileLink.value = fullReferralLink;

            // 2. Trocamos as telas
            registerView.classList.add('hidden');
            profileView.classList.remove('hidden');
        }
    })
    .catch((error) => {
        console.error('Erro ao enviar dados:', error);
        alert('Não foi possível se conectar ao servidor. Verifique se ele está rodando.');
    });
});


// --- LÓGICA DO BOTÃO COPIAR ---

copyLinkBtn.addEventListener('click', () => {
    // A API de Clipboard é a forma moderna e segura de copiar texto
    navigator.clipboard.writeText(profileLink.value).then(() => {
        // Feedback visual para o usuário
        copyLinkBtn.textContent = 'Copiado!';
        // Volta ao texto original depois de 2 segundos
        setTimeout(() => {
            copyLinkBtn.textContent = 'Copiar';
        }, 2000);
    }).catch(err => {
        console.error('Falha ao copiar o link: ', err);
        alert('Não foi possível copiar o link.');
    });
});