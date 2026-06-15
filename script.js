const dogs = [
    {
        name: "pedro",
        traits: ["esterilizado", "desparasitado"],
        age: "4 años",
        imageUrl: "https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&w=400&q=80",
        badge: "GANADOR"
    },
    {
        name: "cachupin",
        traits: ["vacunas al día", "muy juguetón"],
        age: "2 años",
        imageUrl: "https://images.unsplash.com/photo-1537151608828-ea2b11777ee8?auto=format&fit=crop&w=400&q=80",
        badge: "NUEVO"
    },
    {
        name: "luna",
        traits: ["tranquila", "ideal departamento"],
        age: "6 años",
        imageUrl: "https://images.unsplash.com/photo-1517849845537-4d257902454a?auto=format&fit=crop&w=400&q=80",
        badge: null
    },
    {
        name: "rocky",
        traits: ["esterilizado", "protector"],
        age: "3 años",
        imageUrl: "https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&w=400&q=80",
        badge: "URGENTE"
    }
];

function renderDogs() {
    const grid = document.getElementById('dogs-grid');
    
    grid.innerHTML = '';

    dogs.forEach(dog => {
        const traitsHtml = dog.traits.join('<br>');
        
        const badgeHtml = dog.badge ? `<span class="badge">${dog.badge}</span>` : '';

        const cardHtml = `
            <div class="card">
                ${badgeHtml}
                <img src="${dog.imageUrl}" alt="${dog.name}" class="card-img">
                <div class="card-content">
                    <h2 class="card-title">${dog.name}</h2>
                    <div class="card-details">
                        ${traitsHtml}<br>
                        <strong>${dog.age}</strong>
                    </div>
                    <button class="btn">Apadrinar</button>
                </div>
            </div>
        `;
        grid.innerHTML += cardHtml;
    });
}

renderDogs();