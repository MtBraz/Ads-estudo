// ============================================================
// AULA 02 — Tipos, operadores e decisão com if / else
// ============================================================
// Como rodar:  node exercicios/aula-02.js
// Pré-requisito: Aula 01 (variável e console.log).
// ============================================================

// ------------------------------------------------------------
// 1) TIPOS DE DADOS: O QUE CABE NA CAIXINHA
// ------------------------------------------------------------
// Cada valor tem um tipo. Os três que você mais vai usar agora:
//   string  -> texto, entre aspas        'Matheus'
//   number  -> número, sem aspas         42   3.14
//   boolean -> verdadeiro ou falso       true / false
// typeof pergunta o tipo de um valor.

console.log(typeof 'Matheus'); // string
console.log(typeof 42);        // number
console.log(typeof true);      // boolean

// Cuidado: '42' entre aspas é TEXTO, não número.
// Somar texto com número junta os dois como texto:
console.log('42' + 1); // '421' (pegadinha clássica!)
console.log(42 + 1);   // 43

// ------------------------------------------------------------
// 2) OPERADORES: CONTAS E COMPARAÇÕES
// ------------------------------------------------------------
// Contas:      +  -  *  /  % (resto da divisão)
// Comparações (resposta sempre true ou false):
//   >   maior que        <   menor que
//   >=  maior ou igual   <=  menor ou igual
//   === igual de verdade (valor E tipo)  <- use este
//   !== diferente de verdade
// Evite == (igual "mais ou menos"): ele compara '42' == 42
// como true e isso já quebrou muito sistema por aí.

const preco = 1497;
const desconto = 200;
console.log('Preço final:', preco - desconto);
console.log('Metade do preço:', preco / 2);
console.log('Resto de 10 dividido por 3:', 10 % 3); // 1

console.log(10 > 5);        // true
console.log(10 === '10');   // false (número x texto)
console.log(10 !== '10');   // true

// ------------------------------------------------------------
// 3) DECISÃO COM if / else: O PROGRAMA ESCOLHE O CAMINHO
// ------------------------------------------------------------
// if (condição) { ... } else { ... }
// Se a condição for true, roda o primeiro bloco.
// Se for false, roda o else. Nunca os dois.

const horasEstudadas = 2;

if (horasEstudadas >= 2) {
  console.log('Meta do dia batida. Bora descansar sem culpa.');
} else {
  console.log('Ainda falta um pouco. Só mais um bloco curto.');
}

// Dá pra encadear com else if (vários caminhos):
const nota = 8;

if (nota >= 9) {
  console.log('Excelente!');
} else if (nota >= 7) {
  console.log('Aprovado, bom trabalho.');
} else if (nota >= 5) {
  console.log('Quase lá: revisa e tenta de novo.');
} else {
  console.log('Reprovado por enquanto. Revisão e prática.');
}

// Combinando condições:
//   &&  significa E  (as duas precisam ser true)
//   ||  significa OU (basta uma ser true)
//   !   inverte      (!true vira false)

const fezExercicio = true;
const riscouAula = true;

if (fezExercicio && riscouAula) {
  console.log('Dia completo: exercício feito e aula riscada.');
}

// ============================================================
// EXERCÍCIOS — complete você mesmo antes do gabarito
// ============================================================

// Exercício 1: crie const idade com a sua idade e mostre
// se é maior de idade (>= 18) usando if/else.
const idade = 0; // <-- troque pelo valor real
// Escreva seu if/else aqui:



// Exercício 2: um site custa 1497. O cliente paga em 3x.
// Mostre o valor da parcela (preço / 3) com template string.
const precoSite = 1497;
// Seu console.log aqui:



// Exercício 3: crie const horas = seu ritmo de estudo.
// Se for 3 ou mais: "Modo Super Sayajin".
// Se for 2: "Ritmo forte e sustentável".
// Se for 1: "Constância vence intensidade".
// Senão: "Escolhe um ritmo pra começar".
const horas = 2; // <-- troque e teste todos os caminhos
// Seu if / else if / else aqui:



// Exercício 4 (pensar): sem rodar, o que cada linha mostra?
// Depois roda e confere. Errar a previsão é onde se aprende.
//   console.log(5 === 5);
//   console.log('5' === 5);
//   console.log(5 > 3 && 2 > 4);
//   console.log(5 > 3 || 2 > 4);

// ============================================================
// GABARITO COMENTADO (só depois de tentar!)
// ============================================================
// Exercício 1:
//   if (idade >= 18) {
//     console.log('Maior de idade');
//   } else {
//     console.log('Menor de idade');
//   }
//
// Exercício 2:
//   console.log(`Parcela: R$ ${precoSite / 3}`); // R$ 499
//
// Exercício 3:
//   if (horas >= 3) {
//     console.log('Modo Super Sayajin');
//   } else if (horas === 2) {
//     console.log('Ritmo forte e sustentável');
//   } else if (horas === 1) {
//     console.log('Constância vence intensidade');
//   } else {
//     console.log('Escolhe um ritmo pra começar');
//   }
//
// Exercício 4: true, false, false, true.
// - && exige os dois lados true; 2 > 4 é false, então dá false.
// - || basta um lado true; 5 > 3 é true, então dá true.
//
// Resumo da aula:
// - Tipos: string (texto), number (número), boolean (true/false).
// - === compara valor e tipo. Use sempre === e !==.
// - if/else escolhe caminho; else if encadeia vários.
// - && é E, || é OU, ! inverte.
// ============================================================
