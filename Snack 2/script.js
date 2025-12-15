/*
Creare un array di oggetti di squadre di calcio.
Ogni squadra avrà diverse proprietà: nome, punti fatti, falli subiti.
Nome sarà l’unica proprietà da compilare, le altre saranno tutte settate a 0.
Generare numeri random al posto degli 0 nelle proprietà “punti” fatti e “falli subiti”.
Infine, creiamo un nuovo array i cui elementi contengono solo nomi e falli subiti e stampiamo tutto in console.
*/

const squadre = [ //creo un array di oggetti che contengono le prop nome punti, e falli
    { nome: 'Juventus', punti: 0, 'falli subiti': 0 },
    { nome: 'Milan', punti: 0, 'falli subiti': 0 },
    { nome: 'Napoli', punti: 0, 'falli subiti': 0 },
    { nome: 'Fiorentina', punti: 0, 'falli subiti': 0 },
    { nome: 'Sassuolo', punti: 0, 'falli subiti': 0 },
    { nome: 'Chievo', punti: 0, 'falli subiti': 0 },
    { nome: 'Inter', punti: 0, 'falli subiti': 0 },
    { nome: 'Roma', punti: 0, 'falli subiti': 0 },
    { nome: 'Lazio', punti: 0, 'falli subiti': 0 },
    { nome: 'Udinese', punti: 0, 'falli subiti': 0 },
];

for (let i = 0; i < squadre.length; i++) { //scorro tutti gli elementi dell'array

    squadre[i].punti = generaNumeroCasuale(0, 100); //assegno un num casuale tra 0 e 100 per i punti

    squadre[i]['falli subiti'] = generaNumeroCasuale(60, 180) //assegno un num casuale per i falli USO LE BRAKETS PERCHE HO UNO SPAZIO

}

const squadreFiltrate = []; //array che conterra solo oggetti che hanno come prop nome e falli

for (let i = 0; i < squadre.length; i++) { //ciclo tutte le squadre
    const nuovaSquadra = { //inizializzo una nuova variabile
        nome: squadre[i].nome, //in cui creo un nuovo oggetto che abbia solo le prop nome e falli
        'falli subiti': squadre[i]['falli subiti']
    };
    squadreFiltrate.push(nuovaSquadra); //pusho i nuovi oggetti nel nuvo array
}

console.log(squadreFiltrate); //stampo il nuovo array in console

//funzione per generare un numero intero casuale

function generaNumeroCasuale(min, max) {
    return Math.floor(Math.random() * (max - min + 1) + min);
}










