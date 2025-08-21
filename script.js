const token = localStorage.getItem('token');
if (!token) {
  alert('Debes iniciar sesión para acceder a esta página.');
  location.href = 'login.html';
}
// Constante que almacena la URL base de la API para obtener los datos
const baseURL = 'https://rickandmortyapi.com/api/character';

//Precios para cada personaje
const preciosFijos = {
  1: 50000,  // Rick Sanchez
  2: 45000,  // Morty Smith
  3: 30000,  // Summer Smith
  4: 25000,  // Beth Smith
  5: 25000,  // Jerry Smith
  6: 35000,  // Abadango Cluster Princess
  7: 40000,  // Abradolf Lincler
  8: 37000,  // Adjudicator Rick
  9: 32000,  // Agency Director
  10: 29000, // Alan Rails
  11: 20000, // Albert Einstein
  12: 35000, // Alexander
  13: 28000, // Alien Googah
  14: 16000, // Alien Morty
  15: 18000, // Alien Rick
  16: 32000, // Amish Cyborg
  17: 26000, // Annie
  18: 20000, // Antenna Morty
  19: 34000, // Antenna Rick
  20: 26000 // Ants in my Eyes Johnson
};

// Obtiene una referencia al elemento HTML con el ID "productos"
const container = document.getElementById('productos');
const btnAnterior = document.getElementById('anterior');
const btnSiguiente = document.getElementById('siguiente');
const paginaActual = document.getElementById('pagina-actual');
if (container) {
  let personajes = [];
  let pagina = 1;
  const porPagina = 6;

  fetch(baseURL)
    .then(res => {
      if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
      return res.json();
    })
    .then(({ results }) => {
      personajes = results.filter(p => preciosFijos[p.id]); // solo los que tienen precio
      mostrarPagina();
    })
    .catch(err => {
      console.error('Error al cargar personajes:', err);
      container.innerHTML = '<p>Ocurrió un error al cargar los datos.</p>';
    });

  // Renderiza productos por página
  function mostrarPagina() {
    container.innerHTML = '';
    const inicio = (pagina - 1) * porPagina;
    const fin = inicio + porPagina;
    const personajesPagina = personajes.slice(inicio, fin);

    personajesPagina.forEach(char => {
      const precio = preciosFijos[char.id];
      const card = document.createElement('div');
      card.className = 'producto';

      // Crear contenido de la tarjeta
      card.innerHTML = `
      <img src="${char.image}" alt="${char.name}" />
      <div class="contenido">
        <h3>${char.name}</h3>
        <p>${char.species} — ${char.gender}</p>
        <p class="precio">$${precio.toLocaleString()}</p>
      </div>
    `;

      const button = document.createElement('button');
      button.className = 'anadir_carrito';
      button.dataset.id = char.id;
      button.dataset.nombre = char.name;
      button.dataset.imagen = char.image;
      button.dataset.precio = precio;
      button.textContent = 'Añadir al Carrito';

      button.addEventListener('click', e => {
        e.stopPropagation(); // Para que no se active también el evento de abrir modal
        const id = e.target.dataset.id;
        const nombre = e.target.dataset.nombre;
        const imagen = e.target.dataset.imagen;
        const precio = parseInt(e.target.dataset.precio);
        const producto = { id, nombre, imagen, precio, cantidad: 1 };

        let carrito = JSON.parse(localStorage.getItem('carrito')) || [];
        const yaExiste = carrito.some(p => p.id === id);

        if (yaExiste) {
          alert(`⚠️ ${nombre} ya está en el carrito.`);
          return;
        }

        carrito.push(producto);
        localStorage.setItem('carrito', JSON.stringify(carrito));
        alert(`✅ ${nombre} fue añadido al carrito por $${precio.toLocaleString()}`);
      });

      card.querySelector('.contenido').appendChild(button);

      // Evento para abrir el modal
      card.addEventListener('click', () => {
        document.getElementById('modal-imagen').src = char.image;
        document.getElementById('modal-nombre').textContent = char.name;
        document.getElementById('modal-descripcion').textContent = `${char.species} — ${char.gender}`;
        document.getElementById('modal-origen').textContent = `Origen: ${char.origin.name}`;
        document.getElementById('modal-ubicacion').textContent = `Ubicación: ${char.location.name}`;
        document.getElementById('modal-precio').textContent = `Precio: $${precio.toLocaleString()}`;
        document.getElementById('modal').classList.remove('oculto');

        if (modal && modalImagen && modalNombre && modalDescripcion && modalOrigen && modalUbicacion && modalPrecio) {
          modalImagen.src = char.image;
          modalNombre.textContent = char.name;
          modalDescripcion.textContent = `${char.species} — ${char.gender}`;
          modalOrigen.textContent = `Origen: ${char.origin.name}`;
          modalUbicacion.textContent = `Ubicación: ${char.location.name}`;
          modalPrecio.textContent = `Precio: $${precio.toLocaleString()}`;
          modal.classList.remove('oculto');
        }
      });

      container.appendChild(card);
    });

    if (paginaActual) {
      paginaActual.textContent = pagina;
    }
    if (btnAnterior) {
      btnAnterior.disabled = pagina === 1;
    }
    if (btnSiguiente) {
      btnSiguiente.disabled = pagina * porPagina >= personajes.length;
    }
  }

  // Eventos de paginación
  if (btnAnterior) {
    btnAnterior.addEventListener('click', () => {
      if (pagina > 1) {
        pagina--;
        mostrarPagina();
      }
    });
  }
  if (btnSiguiente) {
    btnSiguiente.addEventListener('click', () => {
      if (pagina * porPagina < personajes.length) {
        pagina++;
        mostrarPagina();
      }
    });
  }
}

// Eventos del modal - verificar que existen
const cerrarModal = document.getElementById('cerrar-modal');
const modal = document.getElementById('modal');



if (cerrarModal && modal) {
  cerrarModal.addEventListener('click', () => {
    modal.classList.add('oculto');
  });

  window.addEventListener('click', (e) => {
    if (e.target.id === 'modal') {
      modal.classList.add('oculto');
    }
  });
}