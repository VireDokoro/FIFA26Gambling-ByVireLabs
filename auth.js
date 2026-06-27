// VIRELABS × FIFA26 PREDICTOR — LOGIC AUTHENTICATION (FASE 2)
document.addEventListener('DOMContentLoaded', () => {
    const loginBox = document.getElementById('login-box');
    const registerBox = document.getElementById('register-box');
    const goToRegister = document.getElementById('go-to-register');
    const goToLogin = document.getElementById('go-to-login');
    const toast = document.getElementById('auth-toast');
    const avatarInput = document.getElementById('reg-avatar');
    const avatarFilename = document.getElementById('avatar-filename');

    let base64Avatar = "";

    if (goToRegister && goToLogin) {
        goToRegister.addEventListener('click', (e) => {
            e.preventDefault();
            hideToast();
            loginBox.classList.add('hidden');
            registerBox.classList.remove('hidden');
        });

        goToLogin.addEventListener('click', (e) => {
            e.preventDefault();
            hideToast();
            registerBox.classList.add('hidden');
            loginBox.classList.remove('hidden');
        });
    }

    if (avatarInput) {
        avatarInput.addEventListener('change', (e) => {
            const file = e.target.files[0];
            if (file) {
                avatarFilename.textContent = file.name;
                const reader = new FileReader();
                reader.onload = function(event) {
                    base64Avatar = event.target.result;
                };
                reader.readAsDataURL(file);
            } else {
                avatarFilename.textContent = "Ninguna seleccionada";
                base64Avatar = "";
            }
        });
    }

    const registerForm = document.getElementById('register-form');
    if (registerForm) {
        registerForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('reg-name').value.trim();
            const username = document.getElementById('reg-username').value.trim().toLowerCase();
            const email = document.getElementById('reg-email').value.trim().toLowerCase();
            const password = document.getElementById('reg-password').value;
            const confirmPassword = document.getElementById('reg-confirm').value;
            const country = document.getElementById('reg-country').value;

            if (password.length < 8) {
                showToast("La contraseña debe tener un mínimo de 8 caracteres.");
                return;
            }
            if (password !== confirmPassword) {
                showToast("Las contraseñas no coinciden.");
                return;
            }

            let users = JSON.parse(localStorage.getItem('virelabs_users')) || [];
            if (users.some(u => u.username === username)) {
                showToast("El nombre de usuario ya está registrado.");
                return;
            }
            if (users.some(u => u.email === email)) {
                showToast("El correo electrónico ya está registrado.");
                return;
            }

            users.push({ name, username, email, password, country, avatar: base64Avatar });
            localStorage.setItem('virelabs_users', JSON.stringify(users));

            showToast("¡Cuenta creada con éxito! Redirigiendo...", "success");
            setTimeout(() => {
                registerForm.reset();
                goToLogin.click();
            }, 1500);
        });
    }

    const loginForm = document.getElementById('login-form');
    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const identifier = document.getElementById('login-identifier').value.trim().toLowerCase();
            const password = document.getElementById('login-password').value;

            let users = JSON.parse(localStorage.getItem('virelabs_users')) || [];
            const matchedUser = users.find(u => u.email === identifier || u.username === identifier);

            if (!matchedUser || matchedUser.password !== password) {
                showToast("Credenciales incorrectas.");
                return;
            }

            localStorage.setItem('virelabs_active_user', JSON.stringify(matchedUser));
            showToast("Acceso concedido...", "success");
            setTimeout(() => {
                window.location.href = 'coming-soon.html';
            }, 1200);
        });
    }

    function showToast(message, type = "error") {
        toast.textContent = message;
        toast.classList.remove('hidden', 'success');
        if (type === "success") toast.classList.add('success');
    }

    function hideToast() {
        toast.classList.add('hidden');
    }
});
