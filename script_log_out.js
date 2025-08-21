window.addEventListener('DOMContentLoaded', () => {
    const token = localStorage.getItem('token');
    const loginLink = document.querySelector('a[href="login.html"]');

    if (token && loginLink) {
        // Reemplazar el ícono de login por un botón de cerrar sesión
        const logoutButton = document.createElement('button');
        logoutButton.textContent = 'Cerrar sesión';
        logoutButton.className = 'logout-btn';

        logoutButton.addEventListener('click', () => {
            localStorage.removeItem('token');
            alert('Has cerrado sesión');
            window.location.href = 'login.html'; // Redirigir a la página de login
        });

        loginLink.replaceWith(logoutButton);
    }
});