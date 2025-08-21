
document.addEventListener('DOMContentLoaded', () => {
    // Obtiene los productos del carrito desde el almacenamiento local (localStorage) o crea un array vacío si no existe
    let carrito = JSON.parse(localStorage.getItem('carrito')) || [];
    // Obtiene la referencia al elemento HTML donde se mostrarán los productos del carrito.
    const contenedor = document.getElementById('carrito-contenido');

    // Defino una función para guardar el carrito en el almacenamiento local
    function guardarCarrito() {
        localStorage.setItem('carrito', JSON.stringify(carrito));
    }

    // Función para calcular y mostrar el total del carrito
    function actualizarTotal() {
        const totalElement = document.getElementById('total-carrito');
        if (!totalElement) return; // Si no existe el elemento total, no hacer nada

        const total = carrito.reduce((sum, producto) => {
            // Extrae el número del precio (remueve símbolos como $ y comas)
            const precio = parseFloat(producto.precio.toString().replace(/[^0-9.]/g, '')) || 0;
            return sum + (precio * producto.cantidad);
        }, 0);

        // Actualiza el contenido del elemento total
        totalElement.textContent = `Total: ${total.toLocaleString()}`;
    }

    // Defino una función para mostrar los productos del carrito en la página
    function renderCarrito() {
        contenedor.innerHTML = ''; // Limpiar contenido
        //Si el carrito está vacío, muestra un mensaje y termina la función
        if (carrito.length === 0) {
            contenedor.innerHTML = '<p class="carrito_vacio_mensaje">Tu carrito está vacío !!</p>';
            actualizarTotal();
            return;
        }

        // Recorre cada producto en el carrito
        carrito.forEach(p => {
            // Crea un elemento div para cada producto
            const item = document.createElement('div');
            // Asigna la clase 'producto' al div
            item.className = 'producto';
            // Define el contenido HTML para cada producto, mostrando imagen, nombre, cantidad y botón de eliminar
            item.innerHTML = `
                <img src="${p.imagen}" alt="${p.nombre}" />
                <div class="contenido">
                    <h3>${p.nombre}</h3>
                    <p>${p.descripcion || 'Descripción del producto'}</p>
                    <p class="subtotal">$${(parseFloat(p.precio) * p.cantidad).toLocaleString()}</p>
                    <div class="controles-cantidad">
                        <button class="btn-cantidad" data-action="disminuir" data-id="${p.id}">-</button>
                        <span class="cantidad-display">${p.cantidad}</span>
                        <button class="btn-cantidad" data-action="aumentar" data-id="${p.id}">+</button>
                    </div>
                    <button class="eliminar-producto" data-id="${p.id}">Eliminar del carrito</button>
                </div>
            `;
            //Agrega el elemento del producto al contenedor del carrito
            contenedor.appendChild(item);
        });

        // Selecciona todos los botones de eliminar y recorre cada uno
        document.querySelectorAll('.btn-cantidad').forEach(btn => {
            // Agrega un evento de clic a cada botón
            btn.addEventListener('click', e => {
                // Obtiene el ID del producto desde el atributo data-id del botón
                const id = e.target.dataset.id;
                const action = e.target.dataset.action;
                // Busca el índice del producto en el array del carrito
                const index = carrito.findIndex(p => p.id === id);
                //Si el producto existe en el carrito
                if (index !== -1) {

                    if (action === 'aumentar') {
                        carrito[index].cantidad++;
                    } else if (action === 'disminuir') {
                        carrito[index].cantidad--;

                        // Si cantidad llega a 0, eliminar el producto
                        if (carrito[index].cantidad <= 0) {
                            carrito.splice(index, 1);
                        }
                    }

                    //Guarda los cambios y actualiza la vista del carrito
                    guardarCarrito();
                    renderCarrito();
                }
            });
        });

        // Selecciona todos los botones de eliminar y recorre cada uno
        document.querySelectorAll('.eliminar-producto').forEach(btn => {
            // Agrega un evento de clic a cada botón
            btn.addEventListener('click', e => {
                // Obtiene el ID del producto desde el atributo data-id del botón
                const id = e.target.dataset.id;
                // Busca el índice del producto en el array del carrito
                const index = carrito.findIndex(p => p.id === id);
                //Si el producto existe en el carrito
                if (index !== -1) {
                    // Eliminar completamente el producto del carrito
                    carrito.splice(index, 1);

                    //Guarda los cambios y actualiza la vista del carrito
                    guardarCarrito();
                    renderCarrito();
                }
            });
        });

        actualizarTotal();
    }

    // Llama a la función para mostrar los productos al cargar la página
    renderCarrito();

    // Agrega un evento de clic al botón de vaciar carrito
    document.getElementById('vaciar-carrito').addEventListener('click', () => {
        // Elimina el carrito del almacenamiento local, vacía el array, actualiza la vista y muestra un mensaje
        if (carrito.length === 0) {
            alert('El carrito está vacío');
            return;
        } else {
            localStorage.removeItem('carrito');
            carrito = [];
            renderCarrito();
            alert('Carrito vaciado correctamente');
        }

    });

    // Evento para botón de pagar
    document.getElementById('pagar-carrito').addEventListener('click', () => {
        if (carrito.length === 0) {
            alert('El carrito está vacío');
            return;
        }

        const total = carrito.reduce((sum, producto) => {
            const precio = parseFloat(producto.precio.toString().replace(/[^0-9.]/g, '')) || 0;
            return sum + (precio * producto.cantidad);
        }, 0);

        alert(`Preparando pago por $${total.toLocaleString()}`);

        // Vaciar el carrito después de "pagar"
        localStorage.removeItem('carrito');
        carrito = [];
        renderCarrito();
        alert('¡Gracias por tu compra!');
    });


});