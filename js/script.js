// Datos de ejemplo de juegos
const juegos = [
    {
        titulo: "Football Legends",
        descripcion: "¡Juega al fútbol!",
        imagen: "https://via.placeholder.com/250x200?text=Football+Legends"
    }
];

// Función para renderizar los juegos
function renderizarJuegos() {
    const container = document.getElementById('juegos-container');
    container.innerHTML = '';
    
    juegos.forEach(juego => {
        const card = document.createElement('div');
        card.className = 'juego-card';
        card.innerHTML = `
            <img src="${juego.imagen}" alt="${juego.titulo}">
            <div class="juego-info">
                <h3>${juego.titulo}</h3>
                <p>${juego.descripcion}</p>
            </div>
        `;
        container.appendChild(card);
    });
}

// Cargar juegos cuando el DOM está listo
document.addEventListener('DOMContentLoaded', renderizarJuegos);
