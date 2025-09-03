/* Algoritmo parola palindroma
1 - Chiedi in input la parola
2 - Crea una funzione che prende come parametro la parola
  - La trasforma in lower case
  - La tratta come un array, inverte gli elementi e la unisce
3 - Confronta l'input e la parola trasformata*/


let parola = prompt("Inserisci una parola:");

if (isPalindroma(parola)) {
  console.log("La parola è palindroma!");
} else {
  console.log("La parola non è palindroma.");
}


function isPalindroma(str) {
  
  str = str.toLowerCase();
  str = str.split(" ").join("");
  let invertita = str.split('').reverse().join('');
  return str === invertita;
}

