/*
BONUS 
 
Crea 10 oggetti che rappresentano una zucchina.,
Dividi in due array separati le zucchine che misurano meno o più di 15cm.,
Infine stampa separatamente quanto pesano i due gruppi di zucchine.
*/

const zucchine = [ // array di oggetti

    { //ogni oggetto rappresenta una variea di zucchina con peso e lunghezza
        'varieta': 'scura',
        'peso': 221, //gr
        'lunghezza': 12 //cm
    },

    {
        'varieta': 'tonda',
        'peso': 213, //gr
        'lunghezza': 11 //cm
    },

    {
        'varieta': 'nera',
        'peso': 299, //gr
        'lunghezza': 23 //cm
    },

    {
        'varieta': 'autunno',
        'peso': 371, //gr
        'lunghezza': 61 //cm
    },

    {
        'varieta': 'veneta',
        'peso': 213, //gr
        'lunghezza': 11 //cm
    },

    {
        'varieta': 'napoletana',
        'peso': 251, //gr
        'lunghezza': 14 //cm
    },

    {
        'varieta': 'amara',
        'peso': 221, //gr
        'lunghezza': 12 //cm
    },

    {
        'varieta': 'dolce',
        'peso': 213, //gr
        'lunghezza': 11 //cm
    },

    {
        'varieta': 'genovese',
        'peso': 245, //gr
        'lunghezza': 21 //cm
    },

    {
        'varieta': 'gialla',
        'peso': 231, //gr
        'lunghezza': 17 //cm
    },

]

const zucchineCorte = [] //creo due array vuoti che conterrrano zucchine <15 cm...
const zucchineLunghe = [] //>=15cm

for (let i = 0; i < zucchine.length; i++) { //cilco che scorra tutee le zucchjine
if (zucchine[i]['lunghezza'] < 15) { //se piu corte di 15cm pusho nell array delle corte
    zucchineCorte.push(zucchine[i])
} else { //se piu lunghe di 15 cm pusho nell array delle lunghe
    zucchineLunghe.push(zucchine[i])
}
}

const pesoSommaZucchineCorte = sommaPropObj(zucchineCorte); //calcolo il peso delle zucchine corte usando la funzione

const pesoSommaZucchineLunghe = sommaPropObj(zucchineLunghe); //calcolo il peso delle zucchine lunghe usando la funzione

console.log('il peso totale delle zucchine corte é di gr. ' + pesoSommaZucchineCorte);

console.log('il peso totale delle zucchine lunghe é di gr. ' +pesoSommaZucchineLunghe);


//funzione somma peso array
function sommaPropObj (arrayZucchine) {
    
    let pesoSomma = 0; 
    
    for (let i = 0; i <arrayZucchine.length; i++) {

        pesoSomma = pesoSomma + arrayZucchine[i]['peso']

    }
    
    return pesoSomma
}