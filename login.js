import { auth, googleProvider } from './firebase-config.js';
import { signInWithEmailAndPassword, signInWithRedirect, getRedirectResult } from "https://www.gstatic.com/firebasejs/10.8.1/firebase-auth.js";

// Login com E-mail e Senha
document.getElementById('formLogin').addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('emailLogin').value;
    const senha = document.getElementById('senhaLogin').value;

    signInWithEmailAndPassword(auth, email, senha)
        .then(() => window.location.href = "index.html")
        .catch(error => alert("Erro ao fazer login: " + error.message));
});

// Login com o Google (Redirecionamento para evitar bloqueio de pop-up)
document.getElementById('btnGoogle').addEventListener('click', () => {
    signInWithRedirect(auth, googleProvider);
});

// Captura o usuário ao voltar do Google
getRedirectResult(auth)
    .then((result) => {
        if (result) {
            window.location.href = "index.html";
        }
    }).catch((error) => {
        alert("Erro com o Google: " + error.message);
    });