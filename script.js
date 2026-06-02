console.log("Sprint Review - Application DevMatch connectée"); [cite: 159]

const devForm = document.getElementById('dev-form');
const profilesGrid = document.getElementById('profiles-grid');

// Quelques profils de démonstration initiale
const initialProfiles = [
    { name: "Amina", specialty: "Front-End", lang: "JavaScript", bio: "Passionnée de React et de CSS responsive. Cherche un binôme pour créer un SaaS." },
    { name: "Marc", specialty: "Back-End", lang: "Python", bio: "Expert Django et Data Science. Je peux t'aider sur tes API si tu m'aides sur le design." }
];

// Fonction pour afficher un profil
function createProfileCard(dev) {
    const card = document.createElement('div');
    card.classList.add('card');
    card.innerHTML = `
        <button class="delete-btn" onclick="this.parentElement.remove()">X</button>
        <h3>${dev.name}</h3>
        <p><strong>Spécialité :</strong> ${dev.specialty}</p>
        <p><span class="badge">${dev.lang}</span></p>
        <p><em>"${dev.bio}"</em></p>
        <button style="margin-top:10px; width:100%; background-color:#22c55e; color:white;" onclick="alert('Match réussi ! Ouvrez le terminal pour commencer à coder ensemble.')">Proposer un Match</button>
    `;
    profilesGrid.appendChild(card);
}

// Charger les profils initiaux au démarrage
initialProfiles.forEach(profile => createProfileCard(profile));

// Gestion de la soumission du formulaire
devForm.addEventListener('submit', (e) => {
    e.preventDefault(); // Empêche le rechargement de la page

    // Récupération des valeurs
    const newDev = {
        name: document.getElementById('dev-name').value,
        specialty: document.getElementById('dev-specialty').value,
        lang: document.getElementById('dev-lang').value,
        bio: document.getElementById('dev-bio').value
    };

    // Ajout de la nouvelle carte de profil
    createProfileCard(newDev);

    // Réinitialisation du formulaire
    devForm.reset();
});