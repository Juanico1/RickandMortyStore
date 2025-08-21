document.addEventListener('DOMContentLoaded', () => {
    const token = localStorage.getItem('token');
    if (token) {
        window.location.href = 'index.html'; // Ya está logueado
    }
});

document.getElementById('form').addEventListener('submit', async (e) => {
    e.preventDefault();

    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value.trim();
    const mensajeError = document.getElementById('mensaje-error');
    // Limpiar mensaje de error previo
    mensajeError.style.display = 'none';
    mensajeError.textContent = '';

    // Validación básica
    if (!email || !password) {
        mensajeError.textContent = 'Por favor, completa todos los campos.';
        mensajeError.style.display = 'block';
        return;
    }

    // Mostrar loading
    const submitButton = document.querySelector('.submit');
    const originalText = submitButton.textContent;
    submitButton.textContent = 'Iniciando sesión...';
    submitButton.disabled = true;

    try {
        console.log('Enviando petición a ReqRes...');
        console.log('Email:', email);
        console.log('Password:', password);

        const res = await fetch('https://reqres.in/api/login', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'x-api-key': 'reqres-free-v1'
            },
            body: JSON.stringify({
                email,
                password
            })
        });

        console.log('Respuesta recibida:', res.status);

        if (!res.ok) {
            const error = await res.json();
            console.error('Error de la API:', error);
            mensajeError.textContent = error.error || 'Error de autenticación';
            mensajeError.style.display = 'block';
            return;
        }

        const data = await res.json();
        localStorage.setItem('token', data.token); // Guardar el token en localStorage


        // Mostrar mensaje de éxito
        mensajeError.style.display = 'block';
        mensajeError.style.color = '#4caf50';
        mensajeError.style.background = '#e8f5e8';
        mensajeError.textContent = '¡Login exitoso! Redirigiendo...';
        location.href = 'index.html'; // Redirigir al home o tienda

    } catch (err) {
        mensajeError.textContent = 'Error de red. Intenta nuevamente.';
        console.error(err);
    } finally {
        // Restaurar botón
        submitButton.textContent = originalText;
        submitButton.disabled = false;
    }
});
