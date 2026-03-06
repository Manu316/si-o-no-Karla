const siBtn = document.getElementById('siBtn');
const noBtn = document.getElementById('noBtn');
const mainContainer = document.getElementById('mainContainer');
const celebration = document.getElementById('celebration');
const audioCelebracion = new Audio('assets/celebracion.m4a');

const frases = [
    "¿Segura?",
    "¡Piénsalo bien!",
    "Yo se que quieres decir que sí",
    "No te hagas la difícil",
    "¡Mira el botón verde!",
    "¿Estás totalmente segura?",
    "No te mientas a ti misma",
];

let indiceFrase = 0;
let fontSize = 20;

noBtn.addEventListener('click', () => {

    noBtn.innerText = frases[indiceFrase];

    indiceFrase = (indiceFrase + 1) % frases.length;

    fontSize += 30;
    siBtn.style.fontSize = `${fontSize}px`;
    siBtn.style.padding = `${12 + (fontSize/4)}px ${25 + (fontSize/2)}px`;
});

siBtn.addEventListener('click', () => {
    mainContainer.style.display = 'none';
    
    celebration.style.display = 'flex';
    
    audioCelebracion.play().catch(error => {
        console.log("El navegador bloqueó la reproducción automática hasta que el usuario interactúe.");
    });
});