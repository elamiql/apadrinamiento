const dogs = [
    {
        name: "Brad Pitt",
        traits: ["jugueton", "desparasitado"],
        age: "4 años",
        imageUrl: "img/bradpitt.png",
        badge: "GANADOR"
    },
    {
        name: "Chocolatina",
        traits: ["vacunas al día", "muy juguetona"],
        age: "2 años",
        imageUrl: "img/chocolatina.png",
        badge: "NUEVO"
    },
    {
        name: "Kanté",
        traits: ["jugueton", "ideal conejos"],
        age: "6 años",
        imageUrl: "img/kante.png",
        badge: null
    },
    {
        name: "Oreo",
        traits: ["jugueton", "cariñoso"],
        age: "3 años",
        imageUrl: "img/oreo.png",
        badge: "URGENTE"
    },
    {
        name: "Chinchirria",
        traits: ["vacunas al día", "le gusta la ropa"],
        age: "2 años",
        imageUrl: "img/presspucio.png",
        badge: null
    },
    {
        name: "Rascabuche",
        traits: ["leal", "buen guardián"],
        age: "5 años",
        imageUrl: "img/rascabuche.png",
        badge: null
    },
    {
        name: "Ribéry",
        traits: ["desparasitado", "bastante jugueton"],
        age: "1 año",
        imageUrl: "img/ribery.png",
        badge: "NUEVO"
    },
    {
        name: "Wilson",
        traits: ["preñador", "muy peludo"],
        age: "3 años",
        imageUrl: "img/wilson.png",
        badge: null
    }
];

function renderDogs() {
    const grid = document.getElementById('dogs-grid');

    grid.innerHTML = '';

    for (const dog of dogs) {
        const traitsHtml = dog.traits.join('<br>');

        const badgeHtml = dog.badge ? `<span class="badge">${dog.badge}</span>` : '';

        const cardHtml = `
            <div class="card">
                ${badgeHtml}
                <div class="card-img-wrap">
                    <img src="${dog.imageUrl}" alt="${dog.name}" class="card-img">
                    <h2 class="card-title">${dog.name}</h2>
                </div>
                <div class="card-content">
                    <div class="card-details">
                        ${traitsHtml}<br>
                        <strong>${dog.age}</strong>
                    </div>
                    <button class="btn">Apadrinar</button>
                </div>
            </div>
        `;
        grid.innerHTML += cardHtml;
    }
}

renderDogs();