/* Algoritmo pari e dispari

1 - Chiedo all'utente di scegliere "pari" o "dispari" e un numero da 1 a 5
2 - Il computer genera un numero random 
3 - Sommo i due numeri
4 - Verifico se la somma è pari o dispari
5 - Confronta la scelta del giocatore con il risultato effettivo*/

function numeroRandom() {
  return Math.floor(Math.random() * 5) + 1;
}

// Funzione per stabilire se un numero è pari o dispari
function pariODispari(numero) {
  if (numero % 2 === 0) {
    return "pari";
  } else {
    return "dispari";
  }
}

let sceltaUtente = prompt("Scegli: 'pari' o 'dispari'").toLowerCase();
let numeroUtente = parseInt(prompt("Inserisci un numero da 1 a 5"));

let numeroComputer = numeroRandom();
console.log("Numero del computer:", numeroComputer);

let somma = numeroUtente + numeroComputer;
console.log("Somma:", somma);

let risultato = pariODispari(somma);
console.log("La somma è:", risultato);

if (risultato === sceltaUtente) {
    console.log("Hai vinto!");
} else {
    console.log("Ha vinto il computer");
}


