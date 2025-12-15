/*
Creare un array di oggetti:
Ogni oggetto descriverà una bici da corsa con le seguenti proprietà: nome e peso.
Stampare a schermo la bici con peso minore.
*/

const biciclette = [ //creo un array di oggetti che contengono le prop nome e peso
    { nome: 'Trek Emonda', peso: 6800 },
    { nome: 'Bianchi Oltre', peso: 7100 },
    { nome: 'Cervelo R5', peso: 6900 },
    { nome: 'Giant TCR', peso: 7000 },
    { nome: 'Scott Addict', peso: 6700 }, // bici piu leggera
    { nome: 'Pinarello F12', peso: 7400 },
    { nome: 'Specialized Tarmac SL7', peso: 7200 },
    { nome: 'Trek Madone', peso: 8000 },
    { nome: 'Cannondale SuperSix EVO', peso: 6850 },
    { nome: 'Wilier Filante', peso: 7600 }
];

let biciclettaPiuLeggera = biciclette[0]; //inizializzo la variabile partendo dal primo elemento dell'array perché allinizio del ciclo é la bici piu leggera

for (let i = 0; i < biciclette.length; i++) { //ciclo for per ciclare tutte le bici presenti
    if (biciclette[i].peso < biciclettaPiuLeggera.peso) { //confronto tra la bici attualmente piu leggera e qualla che sto considerando
        biciclettaPiuLeggera = biciclette[i]; //se la bici che sto considerando é piu leggera ri-assegno la variabile
    }
}

const risultatoBicicletta = document.getElementById('messaggio'); //seleziono lelemeto html

risultatoBicicletta.innerHTML = `La bicicletta più leggera è <b>${biciclettaPiuLeggera.nome}</b> con un peso di ${biciclettaPiuLeggera.peso} grammi.`; //stampo a schermo il risultato usanto innerhtml e templte literal

console.log("La bicicletta più leggera è " + biciclettaPiuLeggera.nome + " con un peso di " + biciclettaPiuLeggera.peso + " grammi.");