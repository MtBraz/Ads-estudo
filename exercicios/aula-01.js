// ============================================================
// AULA 01 — O que é um programa, variável e console.log
// ============================================================
// Como rodar este arquivo:
// - No computador:  node exercicios/aula-01.js
// - Ou cola o código no console do navegador (F12 > Console)
//
// Regra de ouro: lê, roda, muda um valor e roda de novo.
// Aprender programação é 80% mexer, 20% ler.
// ============================================================

// ------------------------------------------------------------
// 1) O QUE É UM PROGRAMA?
// ------------------------------------------------------------
// Programa é uma lista de instruções que o computador executa
// em ordem, de cima para baixo, sem pular linha (por enquanto).
// Cada instrução termina com ponto e vírgula (;).

// console.log = "mostra isso na tela para mim".
// É a sua janela para enxergar o que o programa está fazendo.
console.log('Olá, mundo! Meu primeiro programa de ADS.');
console.log('Linha 2: o computador executa em ordem.');

// ------------------------------------------------------------
// 2) VARIÁVEL: UMA CAIXINHA COM NOME
// ------------------------------------------------------------
// Variável guarda um valor para usar depois.
//   const  -> o valor não muda (use quase sempre)
//   let    -> o valor pode mudar depois
// Evite "var" (jeito antigo, só confunde).

const nome = 'Matheus';        // texto vai entre aspas
const objetivo = 'vaga em 2027';
let horasDeEstudoHoje = 0;     // número vai sem aspas

console.log(nome);
console.log(objetivo);
console.log(horasDeEstudoHoje);

// let pode mudar: reatribuir é trocar o conteúdo da caixinha.
horasDeEstudoHoje = 2;
console.log('Horas hoje depois da mudança:', horasDeEstudoHoje);

// Juntar texto + variável: use crase (`) e ${ } — chama
// template string. É o jeito mais legível de montar frase.
console.log(`Eu sou ${nome} e meu objetivo é: ${objetivo}.`);

// ------------------------------------------------------------
// 3) NOMES BONS DE VARIÁVEL
// ------------------------------------------------------------
// Bom nome diz o que a caixinha guarda, sem precisar de legenda.
// Convenção em JavaScript: camelCase (primeira palavra minúscula,
// seguintes com maiúscula), sem acento e sem espaço.

const precoDoSite = 1497;      // bom: dá pra entender
const x = 1497;                // ruim: x do quê?
console.log(precoDoSite, x);

// ============================================================
// EXERCÍCIOS — complete você mesmo antes de olhar o gabarito
// ============================================================
// Troque os valores abaixo e rode o arquivo de novo.

// Exercício 1: crie uma const com o seu nome e mostre no console.
const meuNome = 'ESCREVA SEU NOME AQUI';
console.log(meuNome);

// Exercício 2: crie uma let com quantas horas você vai estudar
// por dia nas férias. Depois mude o valor e mostre os dois.
let horasPorDia = 0; // <-- troque o 0 pelo seu ritmo (1, 2 ou 3)
console.log('Ritmo inicial:', horasPorDia);
horasPorDia = horasPorDia + 1; // somando 1 na caixinha
console.log('Ritmo + 1:', horasPorDia);

// Exercício 3: monte uma frase com template string usando
// meuNome e horasPorDia. Exemplo de saída:
// "Matheus vai estudar 2h por dia nas férias."
// Escreva seu console.log na linha abaixo:



// Exercício 4 (pensar): o que acontece se você tentar mudar
// uma const? Descomente a linha abaixo, rode e leia o erro.
// Depois comente de novo. Ler erro faz parte do trabalho.
// nome = 'Outro nome';

// ============================================================
// GABARITO COMENTADO (só olha depois de tentar!)
// ============================================================
// Exercício 3 — uma solução possível:
//   console.log(`${meuNome} vai estudar ${horasPorDia}h por dia nas férias.`);
//
// Exercício 4 — dá erro "Assignment to constant variable":
// const é caixinha lacrada. Se precisa mudar, use let.
//
// Resumo da aula:
// - Programa executa instruções em ordem, de cima para baixo.
// - console.log mostra valores (seu raio-x do programa).
// - const guarda valor fixo; let guarda valor que muda.
// - Template string com crase monta frase com variável dentro.
// ============================================================
