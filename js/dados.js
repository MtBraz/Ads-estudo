/* ============================================================
   dados.js — TODO o conteúdo do sistema fica aqui.
   Matérias, aulas, grade, desafios, simulados e glossário.
   Estudar este arquivo = entender como dado vira tela.
   ============================================================ */
const DADOS = {
 "materias": [
  {
   "id": "logica-js",
   "nome": "Lógica e JavaScript",
   "icone": "{ }",
   "cor": "#ffb020",
   "descricao": "A base de tudo: pensar como programa e escrever teu primeiro código.",
   "extra": false,
   "unidades": [
    {
     "titulo": "Unidade 1",
     "aulas": [
      {
       "id": "logica-js-01",
       "titulo": "O que é um programa e variável",
       "completa": true,
       "conceito": "Programa é receita: instruções em ordem que o computador executa sem discutir. Variável é caixinha com nome que guarda valor. `let` cria a caixinha, `console.log` mostra o que tem dentro.",
       "codigo": "let nome = \"Matheus\";\nlet meta = \"vaga em 2027\";\nconsole.log(nome + \" quer \" + meta);",
       "exercicio": "Cria variáveis com teu nome, cidade e meta. Mostra as três numa frase só.",
       "dica": "Usa + para juntar textos e variáveis.",
       "resposta": "let nome=\"Matheus\", cidade=\"Brasília\", meta=\"vaga em 2027\";\nconsole.log(nome+\" de \"+cidade+\" quer \"+meta);",
       "pergunta": "O que o console.log faz?"
      },
      {
       "id": "logica-js-02",
       "titulo": "Tipos de dados: texto, número e booleano",
       "completa": true,
       "conceito": "Texto (string) vai entre aspas. Número não. Booleano é sim/não: true ou false. Misturar tipo sem querer é fonte de bug clássico.",
       "codigo": "let preco = 149.90;      // número\nlet produto = \"Curso\";   // texto\nlet ativo = true;        // booleano",
       "exercicio": "Cria um produto com nome, preço e se está ativo. Mostra tudo.",
       "dica": "Três variáveis, três tipos.",
       "resposta": "let nome=\"Site\", preco=1497, ativo=true;\nconsole.log(nome, preco, ativo);",
       "pergunta": "Qual a diferença entre 10 e \"10\"?"
      },
      {
       "id": "logica-js-03",
       "titulo": "Operadores e contas no código",
       "completa": true,
       "conceito": "Operadores fazem conta (+ - * / %) e comparação (=== !== > <). Atenção: = guarda valor, === compara.",
       "codigo": "let total = 3 * 1497;\nconsole.log(total);        // 4491\nconsole.log(total > 4000); // true",
       "exercicio": "Calcula 3 parcelas de um site de R$ 1.497 e diz se passa de R$ 4.000.",
       "dica": "Multiplica e compara com >.",
       "resposta": "let total=3*1497;\nconsole.log(total, total>4000);",
       "pergunta": "Para que serve o ===?"
      },
      {
       "id": "logica-js-04",
       "titulo": "Decisão com if e else",
       "completa": true,
       "conceito": "if decide: se a condição for verdadeira, executa um bloco; senão, o else. É assim que programa escolhe caminho.",
       "codigo": "let nota = 8;\nif (nota >= 7) console.log(\"Aprovado\");\nelse console.log(\"Revisar\");",
       "exercicio": "Dado um orçamento, diz se é projeto grande (acima de 5000) ou pequeno.",
       "dica": "if (valor > 5000) ... else ...",
       "resposta": "let v=6000;\nconsole.log(v>5000?\"grande\":\"pequeno\");",
       "pergunta": "O que acontece se a condição for false?"
      }
     ]
    },
    {
     "titulo": "Unidade 2",
     "aulas": [
      {
       "id": "logica-js-05",
       "titulo": "Repetição com for e while",
       "completa": true,
       "conceito": "for repete contando; while repete enquanto a condição valer. Repetição é onde o computador ganha do humano.",
       "codigo": "for (let i = 1; i <= 5; i++) {\n  console.log(\"Aula \" + i);\n}",
       "exercicio": "Mostra a tabuada do 7, do 1 ao 10.",
       "dica": "for de 1 até 10 multiplicando.",
       "resposta": "for(let i=1;i<=10;i++) console.log(7*i);",
       "pergunta": "Quando usar while em vez de for?"
      },
      {
       "id": "logica-js-06",
       "titulo": "Funções: reutilizar código",
       "completa": true,
       "conceito": "Função é bloco reutilizável com nome: entra dado, sai resultado. Escreve uma vez, usa mil.",
       "codigo": "function dobro(n) { return n * 2; }\nconsole.log(dobro(21)); // 42",
       "exercicio": "Cria função que calcula desconto de 10% num preço.",
       "dica": "return preco * 0.9",
       "resposta": "const desconto=p=>p*0.9;\nconsole.log(desconto(1000));",
       "pergunta": "Para que serve o return?"
      },
      {
       "id": "logica-js-07",
       "titulo": "Arrays: listas de valores",
       "completa": true,
       "conceito": "Array é lista ordenada: [\"a\",\"b\",\"c\"]. Índice começa em 0. length diz quantos itens tem.",
       "codigo": "let aulas = [\"lógica\",\"html\",\"react\"];\nconsole.log(aulas[0], aulas.length);",
       "exercicio": "Lista 4 matérias e mostra a primeira e a quantidade.",
       "dica": "aulas[0] e aulas.length",
       "resposta": "let m=[\"JS\",\"HTML\",\"React\",\"Node\"];\nconsole.log(m[0],m.length);",
       "pergunta": "Qual o índice do último item?"
      },
      {
       "id": "logica-js-08",
       "titulo": "Objetos: dados com nome",
       "completa": true,
       "conceito": "Objeto agrupa dados com nome: cliente.nome, cliente.cidade. É como uma ficha completa numa variável só.",
       "codigo": "let cliente = { nome:\"Ana\", cidade:\"Goiânia\" };\nconsole.log(cliente.nome);",
       "exercicio": "Cria objeto de um projeto: nome, valor, entregue (true/false).",
       "dica": "Chaves com dois-pontos.",
       "resposta": "let p={nome:\"Site\",valor:1497,entregue:false};\nconsole.log(p);",
       "pergunta": "Como acessar uma propriedade?"
      }
     ]
    },
    {
     "titulo": "Unidade 3",
     "aulas": [
      {
       "id": "logica-js-09",
       "titulo": "Métodos de array: map, filter, find",
       "completa": true,
       "conceito": "map transforma cada item, filter escolhe os que passam, find acha o primeiro. Trio que tu vai usar todo dia.",
       "codigo": "let precos=[100,200,300];\nlet dobros=precos.map(p=>p*2);",
       "exercicio": "De uma lista de notas, filtra só as aprovadas (>=7).",
       "dica": "notas.filter(n=>n>=7)",
       "resposta": "console.log([5,8,9,6].filter(n=>n>=7));",
       "pergunta": "map muda a lista original?"
      },
      {
       "id": "logica-js-10",
       "titulo": "Erros e depuração sem pânico",
       "completa": true,
       "conceito": "Erro não é fracasso, é pista. Lê a mensagem, acha a linha, isola o problema e testa hipótese pequena.",
       "codigo": "// console.log é teu raio-x:\nconsole.log(\"chegou aqui?\", variavel);",
       "exercicio": "Pega um código quebrado teu e acha o erro só lendo a mensagem.",
       "dica": "A mensagem diz arquivo e linha.",
       "resposta": "Ler, isolar, testar, corrigir — nessa ordem.",
       "pergunta": "Qual o primeiro passo ao ver um erro?"
      },
      {
       "id": "logica-js-11",
       "titulo": "Mini-projeto: calculadora de orçamento",
       "completa": true,
       "conceito": "Mini-projeto junta tudo: variáveis, decisão, repetição e função num programa que resolve algo real.",
       "codigo": "function orcamento(horas, valorHora){\n  return horas * valorHora;\n}",
       "exercicio": "Calculadora: horas x valor/hora, com desconto se passar de 40h.",
       "dica": "Função + if.",
       "resposta": "const calc=(h,v)=>h*v*(h>40?0.9:1);",
       "pergunta": "O que teu programa recebe e devolve?"
      },
      {
       "id": "logica-js-12",
       "titulo": "Revisão da matéria e desafio final",
       "completa": true,
       "conceito": "Revisar é onde aprende de verdade: refaz exercícios sem olhar e explica em voz alta como se ensinasse.",
       "codigo": "// Teste de fogo: explicar variável,\n// função e array sem consultar nada.",
       "exercicio": "Refaz 3 exercícios antigos de cabeça e marca o que travou.",
       "dica": "Travou = fila de revisão.",
       "resposta": "O que travou volta em 1, 7 e 30 dias.",
       "pergunta": "O que tu ainda não sabe explicar?"
      }
     ]
    }
   ]
  },
  {
   "id": "html-css",
   "nome": "HTML e CSS",
   "icone": "</>",
   "cor": "#38e1c6",
   "descricao": "Estrutura e visual de páginas que funcionam no celular.",
   "extra": false,
   "unidades": [
    {
     "titulo": "Unidade 1",
     "aulas": [
      {
       "id": "html-css-01",
       "titulo": "HTML: estrutura e tags essenciais",
       "completa": true,
       "conceito": "HTML é o esqueleto da página: títulos, textos, botões. CSS é a roupa: cor, espaço e layout.",
       "codigo": "<h1>Meu primeiro site</h1>\n<p>Feito por mim, no código.</p>",
       "exercicio": "Nas tuas palavras: o que é HTML e CSS e onde tu usaria isso num projeto real? Escreve 3 linhas na anotação da aula.",
       "dica": "Pensa num cliente ou produto que tu já conhece.",
       "resposta": "Resposta boa liga o conceito a um exemplo concreto teu, sem copiar a definição.",
       "pergunta": "Qual a ideia central de HTML e CSS?"
      },
      {
       "id": "html-css-02",
       "titulo": "Links, imagens e listas",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “Links, imagens e listas” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “Links, imagens e listas”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “Links, imagens e listas”?"
      },
      {
       "id": "html-css-03",
       "titulo": "Formulários que o usuário entende",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “Formulários que o usuário entende” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “Formulários que o usuário entende”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “Formulários que o usuário entende”?"
      },
      {
       "id": "html-css-04",
       "titulo": "CSS: seletores e cascata",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “CSS: seletores e cascata” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “CSS: seletores e cascata”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “CSS: seletores e cascata”?"
      }
     ]
    },
    {
     "titulo": "Unidade 2",
     "aulas": [
      {
       "id": "html-css-05",
       "titulo": "Box model: margem, borda e respiro",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “Box model: margem, borda e respiro” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “Box model: margem, borda e respiro”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “Box model: margem, borda e respiro”?"
      },
      {
       "id": "html-css-06",
       "titulo": "Flexbox sem sofrimento",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “Flexbox sem sofrimento” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “Flexbox sem sofrimento”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “Flexbox sem sofrimento”?"
      },
      {
       "id": "html-css-07",
       "titulo": "Grid para layouts de verdade",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “Grid para layouts de verdade” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “Grid para layouts de verdade”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “Grid para layouts de verdade”?"
      },
      {
       "id": "html-css-08",
       "titulo": "Responsivo: celular primeiro",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “Responsivo: celular primeiro” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “Responsivo: celular primeiro”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “Responsivo: celular primeiro”?"
      }
     ]
    },
    {
     "titulo": "Unidade 3",
     "aulas": [
      {
       "id": "html-css-09",
       "titulo": "Tipografia e hierarquia visual",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “Tipografia e hierarquia visual” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “Tipografia e hierarquia visual”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “Tipografia e hierarquia visual”?"
      },
      {
       "id": "html-css-10",
       "titulo": "Acessibilidade no HTML/CSS",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “Acessibilidade no HTML/CSS” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “Acessibilidade no HTML/CSS”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “Acessibilidade no HTML/CSS”?"
      }
     ]
    }
   ]
  },
  {
   "id": "typescript",
   "nome": "TypeScript",
   "icone": "TS",
   "cor": "#5aa2ff",
   "descricao": "JavaScript com tipos: erro aparece antes de ir pro ar.",
   "extra": false,
   "unidades": [
    {
     "titulo": "Unidade 1",
     "aulas": [
      {
       "id": "typescript-01",
       "titulo": "Por que tipar o código",
       "completa": true,
       "conceito": "Tipo é um contrato: esta variável guarda número, e só número. O TypeScript confere o contrato enquanto tu escreve.",
       "codigo": "let idade: number = 25;\n// idade = \"vinte\"; // erro na hora",
       "exercicio": "Nas tuas palavras: o que é TypeScript e onde tu usaria isso num projeto real? Escreve 3 linhas na anotação da aula.",
       "dica": "Pensa num cliente ou produto que tu já conhece.",
       "resposta": "Resposta boa liga o conceito a um exemplo concreto teu, sem copiar a definição.",
       "pergunta": "Qual a ideia central de TypeScript?"
      },
      {
       "id": "typescript-02",
       "titulo": "Tipos básicos e inferência",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “Tipos básicos e inferência” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “Tipos básicos e inferência”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “Tipos básicos e inferência”?"
      },
      {
       "id": "typescript-03",
       "titulo": "Interfaces e tipos de objeto",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “Interfaces e tipos de objeto” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “Interfaces e tipos de objeto”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “Interfaces e tipos de objeto”?"
      },
      {
       "id": "typescript-04",
       "titulo": "Uniões e tipos opcionais",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “Uniões e tipos opcionais” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “Uniões e tipos opcionais”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “Uniões e tipos opcionais”?"
      }
     ]
    },
    {
     "titulo": "Unidade 2",
     "aulas": [
      {
       "id": "typescript-05",
       "titulo": "Funções tipadas",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “Funções tipadas” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “Funções tipadas”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “Funções tipadas”?"
      },
      {
       "id": "typescript-06",
       "titulo": "Genéricos sem mistério",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “Genéricos sem mistério” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “Genéricos sem mistério”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “Genéricos sem mistério”?"
      },
      {
       "id": "typescript-07",
       "titulo": "TypeScript no React",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “TypeScript no React” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “TypeScript no React”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “TypeScript no React”?"
      },
      {
       "id": "typescript-08",
       "titulo": "Erros comuns e como ler",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “Erros comuns e como ler” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “Erros comuns e como ler”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “Erros comuns e como ler”?"
      }
     ]
    }
   ]
  },
  {
   "id": "react",
   "nome": "React",
   "icone": "⚛",
   "cor": "#7dd3fc",
   "descricao": "Interfaces por componentes, do jeito que o mercado pede.",
   "extra": false,
   "unidades": [
    {
     "titulo": "Unidade 1",
     "aulas": [
      {
       "id": "react-01",
       "titulo": "Componentes e JSX",
       "completa": true,
       "conceito": "Componente é uma peça de interface reutilizável: um botão, um card, uma tela. React monta a tela juntando peças.",
       "codigo": "function Saudacao() {\n  return <h1>Bora codar</h1>;\n}",
       "exercicio": "Nas tuas palavras: o que é React e onde tu usaria isso num projeto real? Escreve 3 linhas na anotação da aula.",
       "dica": "Pensa num cliente ou produto que tu já conhece.",
       "resposta": "Resposta boa liga o conceito a um exemplo concreto teu, sem copiar a definição.",
       "pergunta": "Qual a ideia central de React?"
      },
      {
       "id": "react-02",
       "titulo": "Props: dados que entram",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “Props: dados que entram” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “Props: dados que entram”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “Props: dados que entram”?"
      },
      {
       "id": "react-03",
       "titulo": "Estado com useState",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “Estado com useState” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “Estado com useState”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “Estado com useState”?"
      },
      {
       "id": "react-04",
       "titulo": "Listas e chaves",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “Listas e chaves” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “Listas e chaves”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “Listas e chaves”?"
      }
     ]
    },
    {
     "titulo": "Unidade 2",
     "aulas": [
      {
       "id": "react-05",
       "titulo": "Formulários controlados",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “Formulários controlados” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “Formulários controlados”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “Formulários controlados”?"
      },
      {
       "id": "react-06",
       "titulo": "Efeitos com useEffect",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “Efeitos com useEffect” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “Efeitos com useEffect”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “Efeitos com useEffect”?"
      },
      {
       "id": "react-07",
       "titulo": "Buscando dados de API",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “Buscando dados de API” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “Buscando dados de API”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “Buscando dados de API”?"
      },
      {
       "id": "react-08",
       "titulo": "Rotas e navegação",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “Rotas e navegação” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “Rotas e navegação”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “Rotas e navegação”?"
      }
     ]
    },
    {
     "titulo": "Unidade 3",
     "aulas": [
      {
       "id": "react-09",
       "titulo": "Componentes bem desenhados",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “Componentes bem desenhados” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “Componentes bem desenhados”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “Componentes bem desenhados”?"
      },
      {
       "id": "react-10",
       "titulo": "Mini-projeto: app de tarefas",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “Mini-projeto: app de tarefas” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “Mini-projeto: app de tarefas”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “Mini-projeto: app de tarefas”?"
      }
     ]
    }
   ]
  },
  {
   "id": "node-apis",
   "nome": "Node.js e APIs",
   "icone": "⬢",
   "cor": "#8be04e",
   "descricao": "O servidor: onde o sistema guarda e entrega dados.",
   "extra": false,
   "unidades": [
    {
     "titulo": "Unidade 1",
     "aulas": [
      {
       "id": "node-apis-01",
       "titulo": "Node: JavaScript no servidor",
       "completa": true,
       "conceito": "API é o garçom do sistema: recebe o pedido, busca na cozinha (banco) e traz a resposta.",
       "codigo": "app.get(\"/usuarios\", (req, res) => {\n  res.json({ ok: true });\n});",
       "exercicio": "Nas tuas palavras: o que é Node.js e APIs e onde tu usaria isso num projeto real? Escreve 3 linhas na anotação da aula.",
       "dica": "Pensa num cliente ou produto que tu já conhece.",
       "resposta": "Resposta boa liga o conceito a um exemplo concreto teu, sem copiar a definição.",
       "pergunta": "Qual a ideia central de Node.js e APIs?"
      },
      {
       "id": "node-apis-02",
       "titulo": "HTTP na prática: métodos e status",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “HTTP na prática: métodos e status” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “HTTP na prática: métodos e status”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “HTTP na prática: métodos e status”?"
      },
      {
       "id": "node-apis-03",
       "titulo": "Rotas e parâmetros",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “Rotas e parâmetros” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “Rotas e parâmetros”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “Rotas e parâmetros”?"
      },
      {
       "id": "node-apis-04",
       "titulo": "JSON: a língua das APIs",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “JSON: a língua das APIs” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “JSON: a língua das APIs”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “JSON: a língua das APIs”?"
      }
     ]
    },
    {
     "titulo": "Unidade 2",
     "aulas": [
      {
       "id": "node-apis-05",
       "titulo": "Validação de entrada",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “Validação de entrada” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “Validação de entrada”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “Validação de entrada”?"
      },
      {
       "id": "node-apis-06",
       "titulo": "Autenticação e senha com hash",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “Autenticação e senha com hash” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “Autenticação e senha com hash”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “Autenticação e senha com hash”?"
      },
      {
       "id": "node-apis-07",
       "titulo": "Erros tratados com classe",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “Erros tratados com classe” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “Erros tratados com classe”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “Erros tratados com classe”?"
      },
      {
       "id": "node-apis-08",
       "titulo": "Upload e arquivos",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “Upload e arquivos” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “Upload e arquivos”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “Upload e arquivos”?"
      }
     ]
    },
    {
     "titulo": "Unidade 3",
     "aulas": [
      {
       "id": "node-apis-09",
       "titulo": "Logs e monitoramento básico",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “Logs e monitoramento básico” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “Logs e monitoramento básico”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “Logs e monitoramento básico”?"
      },
      {
       "id": "node-apis-10",
       "titulo": "Mini-projeto: API de clientes",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “Mini-projeto: API de clientes” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “Mini-projeto: API de clientes”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “Mini-projeto: API de clientes”?"
      }
     ]
    }
   ]
  },
  {
   "id": "banco",
   "nome": "PostgreSQL e Banco de Dados",
   "icone": "🗄",
   "cor": "#c084fc",
   "descricao": "Guardar dados sem perder nada e consultar rápido.",
   "extra": false,
   "unidades": [
    {
     "titulo": "Unidade 1",
     "aulas": [
      {
       "id": "banco-01",
       "titulo": "Tabelas, linhas e colunas",
       "completa": true,
       "conceito": "Banco relacional organiza dados em tabelas que se relacionam: cliente tem pedidos, pedido tem itens.",
       "codigo": "SELECT nome FROM clientes\nWHERE cidade = 'Brasília';",
       "exercicio": "Nas tuas palavras: o que é PostgreSQL e Banco de Dados e onde tu usaria isso num projeto real? Escreve 3 linhas na anotação da aula.",
       "dica": "Pensa num cliente ou produto que tu já conhece.",
       "resposta": "Resposta boa liga o conceito a um exemplo concreto teu, sem copiar a definição.",
       "pergunta": "Qual a ideia central de PostgreSQL e Banco de Dados?"
      },
      {
       "id": "banco-02",
       "titulo": "Chave primária e estrangeira",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “Chave primária e estrangeira” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “Chave primária e estrangeira”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “Chave primária e estrangeira”?"
      },
      {
       "id": "banco-03",
       "titulo": "SELECT e filtros",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “SELECT e filtros” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “SELECT e filtros”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “SELECT e filtros”?"
      },
      {
       "id": "banco-04",
       "titulo": "INSERT, UPDATE e DELETE",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “INSERT, UPDATE e DELETE” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “INSERT, UPDATE e DELETE”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “INSERT, UPDATE e DELETE”?"
      }
     ]
    },
    {
     "titulo": "Unidade 2",
     "aulas": [
      {
       "id": "banco-05",
       "titulo": "JOIN: juntando tabelas",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “JOIN: juntando tabelas” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “JOIN: juntando tabelas”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “JOIN: juntando tabelas”?"
      },
      {
       "id": "banco-06",
       "titulo": "Modelagem: desenhar antes de criar",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “Modelagem: desenhar antes de criar” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “Modelagem: desenhar antes de criar”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “Modelagem: desenhar antes de criar”?"
      },
      {
       "id": "banco-07",
       "titulo": "Índices e performance",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “Índices e performance” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “Índices e performance”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “Índices e performance”?"
      },
      {
       "id": "banco-08",
       "titulo": "Transações: tudo ou nada",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “Transações: tudo ou nada” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “Transações: tudo ou nada”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “Transações: tudo ou nada”?"
      }
     ]
    },
    {
     "titulo": "Unidade 3",
     "aulas": [
      {
       "id": "banco-09",
       "titulo": "Backup e segurança dos dados",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “Backup e segurança dos dados” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “Backup e segurança dos dados”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “Backup e segurança dos dados”?"
      },
      {
       "id": "banco-10",
       "titulo": "Mini-projeto: banco de uma loja",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “Mini-projeto: banco de uma loja” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “Mini-projeto: banco de uma loja”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “Mini-projeto: banco de uma loja”?"
      }
     ]
    }
   ]
  },
  {
   "id": "algoritmos",
   "nome": "Algoritmos e Estruturas de Dados",
   "icone": "∑",
   "cor": "#f472b6",
   "descricao": "Resolver problema com eficiência e passar em entrevista.",
   "extra": false,
   "unidades": [
    {
     "titulo": "Unidade 1",
     "aulas": [
      {
       "id": "algoritmos-01",
       "titulo": "Pensar em passos: pseudocódigo",
       "completa": true,
       "conceito": "Algoritmo é o passo a passo da solução. Estrutura de dados é como tu organiza os dados pra acessar rápido.",
       "codigo": "// Busca binária: corta o problema pela metade\n// a cada passo. 1 milhão vira 20 passos.",
       "exercicio": "Nas tuas palavras: o que é Algoritmos e Estruturas de Dados e onde tu usaria isso num projeto real? Escreve 3 linhas na anotação da aula.",
       "dica": "Pensa num cliente ou produto que tu já conhece.",
       "resposta": "Resposta boa liga o conceito a um exemplo concreto teu, sem copiar a definição.",
       "pergunta": "Qual a ideia central de Algoritmos e Estruturas de Dados?"
      },
      {
       "id": "algoritmos-02",
       "titulo": "Complexidade sem matemática pesada",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “Complexidade sem matemática pesada” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “Complexidade sem matemática pesada”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “Complexidade sem matemática pesada”?"
      },
      {
       "id": "algoritmos-03",
       "titulo": "Arrays e listas ligadas",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “Arrays e listas ligadas” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “Arrays e listas ligadas”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “Arrays e listas ligadas”?"
      },
      {
       "id": "algoritmos-04",
       "titulo": "Pilhas e filas",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “Pilhas e filas” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “Pilhas e filas”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “Pilhas e filas”?"
      }
     ]
    },
    {
     "titulo": "Unidade 2",
     "aulas": [
      {
       "id": "algoritmos-05",
       "titulo": "Mapas e conjuntos (hash)",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “Mapas e conjuntos (hash)” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “Mapas e conjuntos (hash)”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “Mapas e conjuntos (hash)”?"
      },
      {
       "id": "algoritmos-06",
       "titulo": "Árvores e busca binária",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “Árvores e busca binária” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “Árvores e busca binária”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “Árvores e busca binária”?"
      },
      {
       "id": "algoritmos-07",
       "titulo": "Ordenação: bolha, seleção e merge",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “Ordenação: bolha, seleção e merge” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “Ordenação: bolha, seleção e merge”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “Ordenação: bolha, seleção e merge”?"
      },
      {
       "id": "algoritmos-08",
       "titulo": "Recursão com cuidado",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “Recursão com cuidado” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “Recursão com cuidado”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “Recursão com cuidado”?"
      }
     ]
    },
    {
     "titulo": "Unidade 3",
     "aulas": [
      {
       "id": "algoritmos-09",
       "titulo": "Grafos no mundo real",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “Grafos no mundo real” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “Grafos no mundo real”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “Grafos no mundo real”?"
      },
      {
       "id": "algoritmos-10",
       "titulo": "Desafios de entrevista guiados",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “Desafios de entrevista guiados” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “Desafios de entrevista guiados”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “Desafios de entrevista guiados”?"
      }
     ]
    }
   ]
  },
  {
   "id": "poo",
   "nome": "Programação Orientada a Objetos",
   "icone": "⬣",
   "cor": "#fbbf24",
   "descricao": "Modelar o mundo real em classes e objetos.",
   "extra": false,
   "unidades": [
    {
     "titulo": "Unidade 1",
     "aulas": [
      {
       "id": "poo-01",
       "titulo": "Classes e objetos",
       "completa": true,
       "conceito": "Classe é o molde, objeto é a peça pronta. Um molde de Cliente gera mil clientes, cada um com seus dados.",
       "codigo": "class Cliente {\n  constructor(nome) { this.nome = nome; }\n}",
       "exercicio": "Nas tuas palavras: o que é Programação Orientada a Objetos e onde tu usaria isso num projeto real? Escreve 3 linhas na anotação da aula.",
       "dica": "Pensa num cliente ou produto que tu já conhece.",
       "resposta": "Resposta boa liga o conceito a um exemplo concreto teu, sem copiar a definição.",
       "pergunta": "Qual a ideia central de Programação Orientada a Objetos?"
      },
      {
       "id": "poo-02",
       "titulo": "Atributos e métodos",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “Atributos e métodos” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “Atributos e métodos”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “Atributos e métodos”?"
      },
      {
       "id": "poo-03",
       "titulo": "Encapsulamento",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “Encapsulamento” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “Encapsulamento”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “Encapsulamento”?"
      },
      {
       "id": "poo-04",
       "titulo": "Herança sem abuso",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “Herança sem abuso” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “Herança sem abuso”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “Herança sem abuso”?"
      }
     ]
    },
    {
     "titulo": "Unidade 2",
     "aulas": [
      {
       "id": "poo-05",
       "titulo": "Polimorfismo na prática",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “Polimorfismo na prática” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “Polimorfismo na prática”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “Polimorfismo na prática”?"
      },
      {
       "id": "poo-06",
       "titulo": "Interfaces e contratos",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “Interfaces e contratos” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “Interfaces e contratos”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “Interfaces e contratos”?"
      },
      {
       "id": "poo-07",
       "titulo": "SOLID em linguagem simples",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “SOLID em linguagem simples” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “SOLID em linguagem simples”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “SOLID em linguagem simples”?"
      },
      {
       "id": "poo-08",
       "titulo": "Quando NÃO usar POO",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “Quando NÃO usar POO” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “Quando NÃO usar POO”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “Quando NÃO usar POO”?"
      }
     ]
    }
   ]
  },
  {
   "id": "analise-oo",
   "nome": "Análise Orientada a Objetos",
   "icone": "◇",
   "cor": "#a78bfa",
   "descricao": "Entender o problema antes de escrever a solução.",
   "extra": false,
   "unidades": [
    {
     "titulo": "Unidade 1",
     "aulas": [
      {
       "id": "analise-oo-01",
       "titulo": "Requisitos: o que o cliente quer de verdade",
       "completa": true,
       "conceito": "Análise é descobrir o que o sistema precisa fazer, com quem fala e quais regras não podem quebrar.",
       "codigo": "// Caso de uso: cliente agenda horário\n// Ator: cliente | Regra: sem choque de agenda",
       "exercicio": "Nas tuas palavras: o que é Análise Orientada a Objetos e onde tu usaria isso num projeto real? Escreve 3 linhas na anotação da aula.",
       "dica": "Pensa num cliente ou produto que tu já conhece.",
       "resposta": "Resposta boa liga o conceito a um exemplo concreto teu, sem copiar a definição.",
       "pergunta": "Qual a ideia central de Análise Orientada a Objetos?"
      },
      {
       "id": "analise-oo-02",
       "titulo": "Casos de uso",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “Casos de uso” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “Casos de uso”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “Casos de uso”?"
      },
      {
       "id": "analise-oo-03",
       "titulo": "Diagramas de classe (UML leve)",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “Diagramas de classe (UML leve)” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “Diagramas de classe (UML leve)”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “Diagramas de classe (UML leve)”?"
      },
      {
       "id": "analise-oo-04",
       "titulo": "Diagramas de sequência",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “Diagramas de sequência” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “Diagramas de sequência”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “Diagramas de sequência”?"
      }
     ]
    },
    {
     "titulo": "Unidade 2",
     "aulas": [
      {
       "id": "analise-oo-05",
       "titulo": "Regras de negócio",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “Regras de negócio” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “Regras de negócio”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “Regras de negócio”?"
      },
      {
       "id": "analise-oo-06",
       "titulo": "Protótipo antes do código",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “Protótipo antes do código” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “Protótipo antes do código”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “Protótipo antes do código”?"
      },
      {
       "id": "analise-oo-07",
       "titulo": "Validação com o cliente",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “Validação com o cliente” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “Validação com o cliente”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “Validação com o cliente”?"
      }
     ]
    }
   ]
  },
  {
   "id": "arquitetura",
   "nome": "Arquitetura de Computadores",
   "icone": "▦",
   "cor": "#94a3b8",
   "descricao": "Como a máquina pensa: CPU, memória e bits.",
   "extra": false,
   "unidades": [
    {
     "titulo": "Unidade 1",
     "aulas": [
      {
       "id": "arquitetura-01",
       "titulo": "Bits, bytes e binário",
       "completa": true,
       "conceito": "Tudo no computador vira número binário. A CPU executa instruções, a RAM guarda o que está em uso.",
       "codigo": "// 1 byte = 8 bits\n// 255 em binário: 11111111",
       "exercicio": "Nas tuas palavras: o que é Arquitetura de Computadores e onde tu usaria isso num projeto real? Escreve 3 linhas na anotação da aula.",
       "dica": "Pensa num cliente ou produto que tu já conhece.",
       "resposta": "Resposta boa liga o conceito a um exemplo concreto teu, sem copiar a definição.",
       "pergunta": "Qual a ideia central de Arquitetura de Computadores?"
      },
      {
       "id": "arquitetura-02",
       "titulo": "CPU: o cérebro que executa",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “CPU: o cérebro que executa” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “CPU: o cérebro que executa”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “CPU: o cérebro que executa”?"
      },
      {
       "id": "arquitetura-03",
       "titulo": "RAM, cache e armazenamento",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “RAM, cache e armazenamento” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “RAM, cache e armazenamento”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “RAM, cache e armazenamento”?"
      },
      {
       "id": "arquitetura-04",
       "titulo": "Como um programa roda",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “Como um programa roda” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “Como um programa roda”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “Como um programa roda”?"
      }
     ]
    },
    {
     "titulo": "Unidade 2",
     "aulas": [
      {
       "id": "arquitetura-05",
       "titulo": "Sistema de arquivos",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “Sistema de arquivos” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “Sistema de arquivos”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “Sistema de arquivos”?"
      },
      {
       "id": "arquitetura-06",
       "titulo": "Periféricos e barramentos",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “Periféricos e barramentos” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “Periféricos e barramentos”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “Periféricos e barramentos”?"
      },
      {
       "id": "arquitetura-07",
       "titulo": "Por que código rápido importa",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “Por que código rápido importa” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “Por que código rápido importa”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “Por que código rápido importa”?"
      },
      {
       "id": "arquitetura-08",
       "titulo": "Montando um PC para programar",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “Montando um PC para programar” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “Montando um PC para programar”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “Montando um PC para programar”?"
      }
     ]
    }
   ]
  },
  {
   "id": "redes",
   "nome": "Redes e HTTP",
   "icone": "⇄",
   "cor": "#34d399",
   "descricao": "Como dados viajam da tua tela até o servidor.",
   "extra": false,
   "unidades": [
    {
     "titulo": "Unidade 1",
     "aulas": [
      {
       "id": "redes-01",
       "titulo": "Como a internet funciona",
       "completa": true,
       "conceito": "Quando tu abre um site, teu aparelho pede (request) e o servidor responde (response). Isso é HTTP.",
       "codigo": "GET /produtos HTTP/1.1\nHost: minha-loja.com.br",
       "exercicio": "Nas tuas palavras: o que é Redes e HTTP e onde tu usaria isso num projeto real? Escreve 3 linhas na anotação da aula.",
       "dica": "Pensa num cliente ou produto que tu já conhece.",
       "resposta": "Resposta boa liga o conceito a um exemplo concreto teu, sem copiar a definição.",
       "pergunta": "Qual a ideia central de Redes e HTTP?"
      },
      {
       "id": "redes-02",
       "titulo": "IP, DNS e domínio",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “IP, DNS e domínio” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “IP, DNS e domínio”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “IP, DNS e domínio”?"
      },
      {
       "id": "redes-03",
       "titulo": "HTTP: pedido e resposta",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “HTTP: pedido e resposta” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “HTTP: pedido e resposta”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “HTTP: pedido e resposta”?"
      },
      {
       "id": "redes-04",
       "titulo": "HTTPS e certificados",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “HTTPS e certificados” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “HTTPS e certificados”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “HTTPS e certificados”?"
      }
     ]
    },
    {
     "titulo": "Unidade 2",
     "aulas": [
      {
       "id": "redes-05",
       "titulo": "Cookies e sessões",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “Cookies e sessões” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “Cookies e sessões”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “Cookies e sessões”?"
      },
      {
       "id": "redes-06",
       "titulo": "WebSocket: conversa em tempo real",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “WebSocket: conversa em tempo real” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “WebSocket: conversa em tempo real”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “WebSocket: conversa em tempo real”?"
      },
      {
       "id": "redes-07",
       "titulo": "Cache: não pedir duas vezes",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “Cache: não pedir duas vezes” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “Cache: não pedir duas vezes”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “Cache: não pedir duas vezes”?"
      },
      {
       "id": "redes-08",
       "titulo": "Diagnosticando rede lenta",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “Diagnosticando rede lenta” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “Diagnosticando rede lenta”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “Diagnosticando rede lenta”?"
      }
     ]
    },
    {
     "titulo": "Unidade 3",
     "aulas": [
      {
       "id": "redes-09",
       "titulo": "Segurança básica de rede",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “Segurança básica de rede” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “Segurança básica de rede”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “Segurança básica de rede”?"
      }
     ]
    }
   ]
  },
  {
   "id": "so-linux",
   "nome": "Sistemas Operacionais e Linux",
   "icone": "$_",
   "cor": "#e2e8f0",
   "descricao": "O sistema que manda na máquina e o terminal sem medo.",
   "extra": false,
   "unidades": [
    {
     "titulo": "Unidade 1",
     "aulas": [
      {
       "id": "so-linux-01",
       "titulo": "O que o SO faz por ti",
       "completa": true,
       "conceito": "Sistema operacional gerencia memória, arquivos e programas. Linux é o SO dos servidores do mundo.",
       "codigo": "$ ls -la        # lista arquivos\n$ cd projetos   # entra na pasta",
       "exercicio": "Nas tuas palavras: o que é Sistemas Operacionais e Linux e onde tu usaria isso num projeto real? Escreve 3 linhas na anotação da aula.",
       "dica": "Pensa num cliente ou produto que tu já conhece.",
       "resposta": "Resposta boa liga o conceito a um exemplo concreto teu, sem copiar a definição.",
       "pergunta": "Qual a ideia central de Sistemas Operacionais e Linux?"
      },
      {
       "id": "so-linux-02",
       "titulo": "Processos e memória",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “Processos e memória” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “Processos e memória”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “Processos e memória”?"
      },
      {
       "id": "so-linux-03",
       "titulo": "Terminal: primeiros comandos",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “Terminal: primeiros comandos” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “Terminal: primeiros comandos”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “Terminal: primeiros comandos”?"
      },
      {
       "id": "so-linux-04",
       "titulo": "Arquivos e permissões",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “Arquivos e permissões” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “Arquivos e permissões”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “Arquivos e permissões”?"
      }
     ]
    },
    {
     "titulo": "Unidade 2",
     "aulas": [
      {
       "id": "so-linux-05",
       "titulo": "Usuários e sudo",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “Usuários e sudo” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “Usuários e sudo”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “Usuários e sudo”?"
      },
      {
       "id": "so-linux-06",
       "titulo": "Instalar e atualizar pacotes",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “Instalar e atualizar pacotes” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “Instalar e atualizar pacotes”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “Instalar e atualizar pacotes”?"
      },
      {
       "id": "so-linux-07",
       "titulo": "Scripts de automação",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “Scripts de automação” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “Scripts de automação”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “Scripts de automação”?"
      },
      {
       "id": "so-linux-08",
       "titulo": "Linux no servidor (deploy)",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “Linux no servidor (deploy)” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “Linux no servidor (deploy)”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “Linux no servidor (deploy)”?"
      }
     ]
    }
   ]
  },
  {
   "id": "engenharia",
   "nome": "Engenharia e Projeto de Software",
   "icone": "⚙",
   "cor": "#f59e0b",
   "descricao": "Construir sistema grande sem virar bagunça.",
   "extra": false,
   "unidades": [
    {
     "titulo": "Unidade 1",
     "aulas": [
      {
       "id": "engenharia-01",
       "titulo": "Ciclo de vida de um sistema",
       "completa": true,
       "conceito": "Engenharia de software é o método: planejar, dividir, testar e entregar em pedaços que funcionam.",
       "codigo": "// Entrega boa = pedaço pequeno funcionando\n// toda semana, não promessa pra daqui a 6 meses",
       "exercicio": "Nas tuas palavras: o que é Engenharia e Projeto de Software e onde tu usaria isso num projeto real? Escreve 3 linhas na anotação da aula.",
       "dica": "Pensa num cliente ou produto que tu já conhece.",
       "resposta": "Resposta boa liga o conceito a um exemplo concreto teu, sem copiar a definição.",
       "pergunta": "Qual a ideia central de Engenharia e Projeto de Software?"
      },
      {
       "id": "engenharia-02",
       "titulo": "Levantamento de requisitos",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “Levantamento de requisitos” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “Levantamento de requisitos”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “Levantamento de requisitos”?"
      },
      {
       "id": "engenharia-03",
       "titulo": "Arquitetura: camadas e módulos",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “Arquitetura: camadas e módulos” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “Arquitetura: camadas e módulos”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “Arquitetura: camadas e módulos”?"
      },
      {
       "id": "engenharia-04",
       "titulo": "Padrões que valem a pena",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “Padrões que valem a pena” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “Padrões que valem a pena”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “Padrões que valem a pena”?"
      }
     ]
    },
    {
     "titulo": "Unidade 2",
     "aulas": [
      {
       "id": "engenharia-05",
       "titulo": "Qualidade e dívida técnica",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “Qualidade e dívida técnica” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “Qualidade e dívida técnica”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “Qualidade e dívida técnica”?"
      },
      {
       "id": "engenharia-06",
       "titulo": "Documentação que ajuda",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “Documentação que ajuda” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “Documentação que ajuda”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “Documentação que ajuda”?"
      },
      {
       "id": "engenharia-07",
       "titulo": "Estimativa sem chute",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “Estimativa sem chute” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “Estimativa sem chute”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “Estimativa sem chute”?"
      },
      {
       "id": "engenharia-08",
       "titulo": "Manutenção e evolução",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “Manutenção e evolução” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “Manutenção e evolução”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “Manutenção e evolução”?"
      }
     ]
    },
    {
     "titulo": "Unidade 3",
     "aulas": [
      {
       "id": "engenharia-09",
       "titulo": "Projeto integrador guiado",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “Projeto integrador guiado” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “Projeto integrador guiado”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “Projeto integrador guiado”?"
      }
     ]
    }
   ]
  },
  {
   "id": "seguranca",
   "nome": "Segurança da Informação",
   "icone": "🛡",
   "cor": "#f87171",
   "descricao": "Proteger dados, contas e o sistema inteiro.",
   "extra": false,
   "unidades": [
    {
     "titulo": "Unidade 1",
     "aulas": [
      {
       "id": "seguranca-01",
       "titulo": "Ameaças mais comuns (OWASP)",
       "completa": true,
       "conceito": "Segurança é pensar como atacante: onde dá pra entrar, o que dá pra roubar, como fechar a porta.",
       "codigo": "// Senha nunca em texto puro:\n// guardar só o hash (bcrypt)",
       "exercicio": "Nas tuas palavras: o que é Segurança da Informação e onde tu usaria isso num projeto real? Escreve 3 linhas na anotação da aula.",
       "dica": "Pensa num cliente ou produto que tu já conhece.",
       "resposta": "Resposta boa liga o conceito a um exemplo concreto teu, sem copiar a definição.",
       "pergunta": "Qual a ideia central de Segurança da Informação?"
      },
      {
       "id": "seguranca-02",
       "titulo": "Senhas e autenticação forte",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “Senhas e autenticação forte” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “Senhas e autenticação forte”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “Senhas e autenticação forte”?"
      },
      {
       "id": "seguranca-03",
       "titulo": "SQL injection e XSS",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “SQL injection e XSS” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “SQL injection e XSS”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “SQL injection e XSS”?"
      },
      {
       "id": "seguranca-04",
       "titulo": "HTTPS e dados em trânsito",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “HTTPS e dados em trânsito” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “HTTPS e dados em trânsito”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “HTTPS e dados em trânsito”?"
      }
     ]
    },
    {
     "titulo": "Unidade 2",
     "aulas": [
      {
       "id": "seguranca-05",
       "titulo": "Permissões: quem pode o quê",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “Permissões: quem pode o quê” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “Permissões: quem pode o quê”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “Permissões: quem pode o quê”?"
      },
      {
       "id": "seguranca-06",
       "titulo": "Backup e recuperação",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “Backup e recuperação” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “Backup e recuperação”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “Backup e recuperação”?"
      },
      {
       "id": "seguranca-07",
       "titulo": "Segurança no dia a dia do dev",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “Segurança no dia a dia do dev” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “Segurança no dia a dia do dev”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “Segurança no dia a dia do dev”?"
      },
      {
       "id": "seguranca-08",
       "titulo": "Checklist antes de publicar",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “Checklist antes de publicar” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “Checklist antes de publicar”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “Checklist antes de publicar”?"
      }
     ]
    },
    {
     "titulo": "Unidade 3",
     "aulas": [
      {
       "id": "seguranca-09",
       "titulo": "Incidente: e agora?",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “Incidente: e agora?” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “Incidente: e agora?”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “Incidente: e agora?”?"
      }
     ]
    }
   ]
  },
  {
   "id": "distribuidos",
   "nome": "Sistemas Distribuídos",
   "icone": "◉",
   "cor": "#60a5fa",
   "descricao": "Quando um servidor só não dá conta.",
   "extra": false,
   "unidades": [
    {
     "titulo": "Unidade 1",
     "aulas": [
      {
       "id": "distribuidos-01",
       "titulo": "Por que distribuir",
       "completa": true,
       "conceito": "Sistema distribuído espalha o trabalho em várias máquinas que conversam — e precisam concordar.",
       "codigo": "// 3 servidores, 1 verdade:\n// o desafio é manter todos iguais",
       "exercicio": "Nas tuas palavras: o que é Sistemas Distribuídos e onde tu usaria isso num projeto real? Escreve 3 linhas na anotação da aula.",
       "dica": "Pensa num cliente ou produto que tu já conhece.",
       "resposta": "Resposta boa liga o conceito a um exemplo concreto teu, sem copiar a definição.",
       "pergunta": "Qual a ideia central de Sistemas Distribuídos?"
      },
      {
       "id": "distribuidos-02",
       "titulo": "Cliente-servidor e microsserviços",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “Cliente-servidor e microsserviços” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “Cliente-servidor e microsserviços”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “Cliente-servidor e microsserviços”?"
      },
      {
       "id": "distribuidos-03",
       "titulo": "Filas e mensageria",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “Filas e mensageria” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “Filas e mensageria”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “Filas e mensageria”?"
      },
      {
       "id": "distribuidos-04",
       "titulo": "Cache distribuído",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “Cache distribuído” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “Cache distribuído”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “Cache distribuído”?"
      }
     ]
    },
    {
     "titulo": "Unidade 2",
     "aulas": [
      {
       "id": "distribuidos-05",
       "titulo": "Consistência e disponibilidade",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “Consistência e disponibilidade” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “Consistência e disponibilidade”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “Consistência e disponibilidade”?"
      },
      {
       "id": "distribuidos-06",
       "titulo": "Falhas: a rede sempre cai",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “Falhas: a rede sempre cai” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “Falhas: a rede sempre cai”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “Falhas: a rede sempre cai”?"
      },
      {
       "id": "distribuidos-07",
       "titulo": "Escalar sem quebrar",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “Escalar sem quebrar” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “Escalar sem quebrar”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “Escalar sem quebrar”?"
      },
      {
       "id": "distribuidos-08",
       "titulo": "Quando NÃO distribuir",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “Quando NÃO distribuir” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “Quando NÃO distribuir”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “Quando NÃO distribuir”?"
      }
     ]
    }
   ]
  },
  {
   "id": "ia",
   "nome": "Inteligência Artificial",
   "icone": "✦",
   "cor": "#e879f9",
   "descricao": "IA aplicada a produto, com critério e sem hype.",
   "extra": false,
   "unidades": [
    {
     "titulo": "Unidade 1",
     "aulas": [
      {
       "id": "ia-01",
       "titulo": "O que IA faz e o que não faz",
       "completa": true,
       "conceito": "Modelo de IA aprende padrão a partir de exemplos. Tu usa via API, com prompt bem pensado e revisão humana.",
       "codigo": "const resposta = await ia.gerar({\n  prompt: \"Resuma este texto em 3 linhas\"\n});",
       "exercicio": "Nas tuas palavras: o que é Inteligência Artificial e onde tu usaria isso num projeto real? Escreve 3 linhas na anotação da aula.",
       "dica": "Pensa num cliente ou produto que tu já conhece.",
       "resposta": "Resposta boa liga o conceito a um exemplo concreto teu, sem copiar a definição.",
       "pergunta": "Qual a ideia central de Inteligência Artificial?"
      },
      {
       "id": "ia-02",
       "titulo": "Modelos de linguagem (LLM)",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “Modelos de linguagem (LLM)” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “Modelos de linguagem (LLM)”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “Modelos de linguagem (LLM)”?"
      },
      {
       "id": "ia-03",
       "titulo": "Prompt engineering na prática",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “Prompt engineering na prática” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “Prompt engineering na prática”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “Prompt engineering na prática”?"
      },
      {
       "id": "ia-04",
       "titulo": "APIs de IA no teu sistema",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “APIs de IA no teu sistema” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “APIs de IA no teu sistema”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “APIs de IA no teu sistema”?"
      }
     ]
    },
    {
     "titulo": "Unidade 2",
     "aulas": [
      {
       "id": "ia-05",
       "titulo": "RAG: IA com teus dados",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “RAG: IA com teus dados” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “RAG: IA com teus dados”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “RAG: IA com teus dados”?"
      },
      {
       "id": "ia-06",
       "titulo": "Agentes e automação",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “Agentes e automação” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “Agentes e automação”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “Agentes e automação”?"
      },
      {
       "id": "ia-07",
       "titulo": "Custos, limites e qualidade",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “Custos, limites e qualidade” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “Custos, limites e qualidade”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “Custos, limites e qualidade”?"
      },
      {
       "id": "ia-08",
       "titulo": "IA no portfólio",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “IA no portfólio” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “IA no portfólio”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “IA no portfólio”?"
      }
     ]
    },
    {
     "titulo": "Unidade 3",
     "aulas": [
      {
       "id": "ia-09",
       "titulo": "Projeto: assistente com IA",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “Projeto: assistente com IA” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “Projeto: assistente com IA”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “Projeto: assistente com IA”?"
      }
     ]
    }
   ]
  },
  {
   "id": "mobile",
   "nome": "Programação para Dispositivos Móveis",
   "icone": "▯",
   "cor": "#2dd4bf",
   "descricao": "Apps no bolso do usuário, com tua base web.",
   "extra": false,
   "unidades": [
    {
     "titulo": "Unidade 1",
     "aulas": [
      {
       "id": "mobile-01",
       "titulo": "Mobile web x app nativo",
       "completa": true,
       "conceito": "App mobile vive de toque, tela pequena e internet instável. Desenhar pro polegar é regra, não luxo.",
       "codigo": "// Regra de ouro mobile:\n// ação principal onde o polegar alcança",
       "exercicio": "Nas tuas palavras: o que é Programação para Dispositivos Móveis e onde tu usaria isso num projeto real? Escreve 3 linhas na anotação da aula.",
       "dica": "Pensa num cliente ou produto que tu já conhece.",
       "resposta": "Resposta boa liga o conceito a um exemplo concreto teu, sem copiar a definição.",
       "pergunta": "Qual a ideia central de Programação para Dispositivos Móveis?"
      },
      {
       "id": "mobile-02",
       "titulo": "React Native: tua base React no app",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “React Native: tua base React no app” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “React Native: tua base React no app”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “React Native: tua base React no app”?"
      },
      {
       "id": "mobile-03",
       "titulo": "Navegação e telas",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “Navegação e telas” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “Navegação e telas”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “Navegação e telas”?"
      },
      {
       "id": "mobile-04",
       "titulo": "Dados offline",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “Dados offline” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “Dados offline”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “Dados offline”?"
      }
     ]
    },
    {
     "titulo": "Unidade 2",
     "aulas": [
      {
       "id": "mobile-05",
       "titulo": "Notificações",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “Notificações” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “Notificações”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “Notificações”?"
      },
      {
       "id": "mobile-06",
       "titulo": "Publicar nas lojas",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “Publicar nas lojas” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “Publicar nas lojas”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “Publicar nas lojas”?"
      },
      {
       "id": "mobile-07",
       "titulo": "Performance no aparelho real",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “Performance no aparelho real” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “Performance no aparelho real”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “Performance no aparelho real”?"
      },
      {
       "id": "mobile-08",
       "titulo": "Projeto: app simples completo",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “Projeto: app simples completo” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “Projeto: app simples completo”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “Projeto: app simples completo”?"
      }
     ]
    }
   ]
  },
  {
   "id": "web-avancado",
   "nome": "Programação Web Avançada",
   "icone": "◎",
   "cor": "#38bdf8",
   "descricao": "Web profissional: performance, SEO e escala.",
   "extra": false,
   "unidades": [
    {
     "titulo": "Unidade 1",
     "aulas": [
      {
       "id": "web-avancado-01",
       "titulo": "Renderização: cliente, servidor e híbrida",
       "completa": true,
       "conceito": "Site profissional carrega rápido, aparece no Google e não quebra quando muita gente entra.",
       "codigo": "// Performance é recurso:\n// cada segundo a mais perde usuário",
       "exercicio": "Nas tuas palavras: o que é Programação Web Avançada e onde tu usaria isso num projeto real? Escreve 3 linhas na anotação da aula.",
       "dica": "Pensa num cliente ou produto que tu já conhece.",
       "resposta": "Resposta boa liga o conceito a um exemplo concreto teu, sem copiar a definição.",
       "pergunta": "Qual a ideia central de Programação Web Avançada?"
      },
      {
       "id": "web-avancado-02",
       "titulo": "Performance e Core Web Vitals",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “Performance e Core Web Vitals” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “Performance e Core Web Vitals”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “Performance e Core Web Vitals”?"
      },
      {
       "id": "web-avancado-03",
       "titulo": "SEO técnico essencial",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “SEO técnico essencial” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “SEO técnico essencial”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “SEO técnico essencial”?"
      },
      {
       "id": "web-avancado-04",
       "titulo": "PWA: site com cara de app",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “PWA: site com cara de app” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “PWA: site com cara de app”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “PWA: site com cara de app”?"
      }
     ]
    },
    {
     "titulo": "Unidade 2",
     "aulas": [
      {
       "id": "web-avancado-05",
       "titulo": "Acessibilidade avançada",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “Acessibilidade avançada” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “Acessibilidade avançada”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “Acessibilidade avançada”?"
      },
      {
       "id": "web-avancado-06",
       "titulo": "Testes end-to-end",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “Testes end-to-end” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “Testes end-to-end”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “Testes end-to-end”?"
      },
      {
       "id": "web-avancado-07",
       "titulo": "Observabilidade e erros",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “Observabilidade e erros” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “Observabilidade e erros”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “Observabilidade e erros”?"
      },
      {
       "id": "web-avancado-08",
       "titulo": "Deploy contínuo",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “Deploy contínuo” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “Deploy contínuo”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “Deploy contínuo”?"
      }
     ]
    },
    {
     "titulo": "Unidade 3",
     "aulas": [
      {
       "id": "web-avancado-09",
       "titulo": "Projeto: web app completo",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “Projeto: web app completo” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “Projeto: web app completo”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “Projeto: web app completo”?"
      }
     ]
    }
   ]
  },
  {
   "id": "gerencia",
   "nome": "Gerência de Projetos",
   "icone": "▤",
   "cor": "#facc15",
   "descricao": "Entregar no prazo sem surtar a equipe nem o cliente.",
   "extra": false,
   "unidades": [
    {
     "titulo": "Unidade 1",
     "aulas": [
      {
       "id": "gerencia-01",
       "titulo": "Escopo, prazo e custo",
       "completa": true,
       "conceito": "Projeto bem gerido tem escopo claro, prazo honesto e comunicação frequente. O resto é apagar incêndio.",
       "codigo": "// Escopo + prazo + custo:\n// mexeu num, os outros sentem",
       "exercicio": "Nas tuas palavras: o que é Gerência de Projetos e onde tu usaria isso num projeto real? Escreve 3 linhas na anotação da aula.",
       "dica": "Pensa num cliente ou produto que tu já conhece.",
       "resposta": "Resposta boa liga o conceito a um exemplo concreto teu, sem copiar a definição.",
       "pergunta": "Qual a ideia central de Gerência de Projetos?"
      },
      {
       "id": "gerencia-02",
       "titulo": "Scrum na prática",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “Scrum na prática” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “Scrum na prática”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “Scrum na prática”?"
      },
      {
       "id": "gerencia-03",
       "titulo": "Kanban e fluxo visual",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “Kanban e fluxo visual” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “Kanban e fluxo visual”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “Kanban e fluxo visual”?"
      },
      {
       "id": "gerencia-04",
       "titulo": "Estimativas e prioridades",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “Estimativas e prioridades” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “Estimativas e prioridades”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “Estimativas e prioridades”?"
      }
     ]
    },
    {
     "titulo": "Unidade 2",
     "aulas": [
      {
       "id": "gerencia-05",
       "titulo": "Comunicação com cliente",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “Comunicação com cliente” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “Comunicação com cliente”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “Comunicação com cliente”?"
      },
      {
       "id": "gerencia-06",
       "titulo": "Riscos e plano B",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “Riscos e plano B” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “Riscos e plano B”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “Riscos e plano B”?"
      },
      {
       "id": "gerencia-07",
       "titulo": "Entrega e retrospectiva",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “Entrega e retrospectiva” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “Entrega e retrospectiva”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “Entrega e retrospectiva”?"
      }
     ]
    }
   ]
  },
  {
   "id": "ihc-ux",
   "nome": "Interação Humano-Computador e UX",
   "icone": "◐",
   "cor": "#fb7185",
   "descricao": "Tua vantagem: desenhar o que o usuário entende.",
   "extra": false,
   "unidades": [
    {
     "titulo": "Unidade 1",
     "aulas": [
      {
       "id": "ihc-ux-01",
       "titulo": "Como o usuário pensa",
       "completa": true,
       "conceito": "IHC estuda como pessoas usam sistemas. Teu olho de UX vira diferencial quando tu também constrói.",
       "codigo": "// Se o usuário precisa de manual,\n// a interface falhou — não ele.",
       "exercicio": "Nas tuas palavras: o que é Interação Humano-Computador e UX e onde tu usaria isso num projeto real? Escreve 3 linhas na anotação da aula.",
       "dica": "Pensa num cliente ou produto que tu já conhece.",
       "resposta": "Resposta boa liga o conceito a um exemplo concreto teu, sem copiar a definição.",
       "pergunta": "Qual a ideia central de Interação Humano-Computador e UX?"
      },
      {
       "id": "ihc-ux-02",
       "titulo": "Usabilidade e heurísticas",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “Usabilidade e heurísticas” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “Usabilidade e heurísticas”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “Usabilidade e heurísticas”?"
      },
      {
       "id": "ihc-ux-03",
       "titulo": "Pesquisa com usuário",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “Pesquisa com usuário” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “Pesquisa com usuário”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “Pesquisa com usuário”?"
      },
      {
       "id": "ihc-ux-04",
       "titulo": "Wireframe e protótipo",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “Wireframe e protótipo” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “Wireframe e protótipo”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “Wireframe e protótipo”?"
      }
     ]
    },
    {
     "titulo": "Unidade 2",
     "aulas": [
      {
       "id": "ihc-ux-05",
       "titulo": "Design system",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “Design system” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “Design system”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “Design system”?"
      },
      {
       "id": "ihc-ux-06",
       "titulo": "Testes de usabilidade",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “Testes de usabilidade” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “Testes de usabilidade”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “Testes de usabilidade”?"
      },
      {
       "id": "ihc-ux-07",
       "titulo": "UX que vende: conversão",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “UX que vende: conversão” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “UX que vende: conversão”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “UX que vende: conversão”?"
      },
      {
       "id": "ihc-ux-08",
       "titulo": "Portfólio UX + código",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “Portfólio UX + código” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “Portfólio UX + código”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “Portfólio UX + código”?"
      }
     ]
    }
   ]
  },
  {
   "id": "ferramentas",
   "nome": "Ferramentas de Trabalho Real",
   "icone": "⌘",
   "cor": "#a3e635",
   "descricao": "O dia a dia da vaga: Git, testes, deploy e equipe.",
   "extra": false,
   "unidades": [
    {
     "titulo": "Unidade 1",
     "aulas": [
      {
       "id": "ferramentas-01",
       "titulo": "Git: commits com sentido",
       "completa": true,
       "conceito": "Dev profissional não só codifica: versiona, testa, revisa código alheio e coloca no ar com segurança.",
       "codigo": "$ git checkout -b minha-feature\n$ git commit -m \"feat: tela de login\"",
       "exercicio": "Nas tuas palavras: o que é Ferramentas de Trabalho Real e onde tu usaria isso num projeto real? Escreve 3 linhas na anotação da aula.",
       "dica": "Pensa num cliente ou produto que tu já conhece.",
       "resposta": "Resposta boa liga o conceito a um exemplo concreto teu, sem copiar a definição.",
       "pergunta": "Qual a ideia central de Ferramentas de Trabalho Real?"
      },
      {
       "id": "ferramentas-02",
       "titulo": "Branches e pull requests",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “Branches e pull requests” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “Branches e pull requests”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “Branches e pull requests”?"
      },
      {
       "id": "ferramentas-03",
       "titulo": "Code review: dar e receber",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “Code review: dar e receber” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “Code review: dar e receber”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “Code review: dar e receber”?"
      },
      {
       "id": "ferramentas-04",
       "titulo": "Terminal no dia a dia",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “Terminal no dia a dia” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “Terminal no dia a dia”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “Terminal no dia a dia”?"
      }
     ]
    },
    {
     "titulo": "Unidade 2",
     "aulas": [
      {
       "id": "ferramentas-05",
       "titulo": "Testes automatizados",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “Testes automatizados” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “Testes automatizados”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “Testes automatizados”?"
      },
      {
       "id": "ferramentas-06",
       "titulo": "Docker sem mistério",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “Docker sem mistério” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “Docker sem mistério”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “Docker sem mistério”?"
      },
      {
       "id": "ferramentas-07",
       "titulo": "Deploy e cloud básico",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “Deploy e cloud básico” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “Deploy e cloud básico”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “Deploy e cloud básico”?"
      },
      {
       "id": "ferramentas-08",
       "titulo": "CI/CD: robô que confere tudo",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “CI/CD: robô que confere tudo” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “CI/CD: robô que confere tudo”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “CI/CD: robô que confere tudo”?"
      }
     ]
    },
    {
     "titulo": "Unidade 3",
     "aulas": [
      {
       "id": "ferramentas-09",
       "titulo": "Metodologias ágeis na equipe",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “Metodologias ágeis na equipe” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “Metodologias ágeis na equipe”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “Metodologias ágeis na equipe”?"
      },
      {
       "id": "ferramentas-10",
       "titulo": "Comunicação assíncrona",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “Comunicação assíncrona” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “Comunicação assíncrona”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “Comunicação assíncrona”?"
      },
      {
       "id": "ferramentas-11",
       "titulo": "Documentar o que fez",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “Documentar o que fez” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “Documentar o que fez”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “Documentar o que fez”?"
      },
      {
       "id": "ferramentas-12",
       "titulo": "Checklist de dev profissional",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “Checklist de dev profissional” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “Checklist de dev profissional”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “Checklist de dev profissional”?"
      }
     ]
    }
   ]
  },
  {
   "id": "matematica",
   "nome": "Matemática Discreta e Estatística",
   "icone": "π",
   "cor": "#93c5fd",
   "descricao": "A matemática que programador realmente usa.",
   "extra": false,
   "unidades": [
    {
     "titulo": "Unidade 1",
     "aulas": [
      {
       "id": "matematica-01",
       "titulo": "Lógica proposicional",
       "completa": true,
       "conceito": "Lógica proposicional é o if/else da matemática. Estatística é ler número sem ser enganado por ele.",
       "codigo": "// E, OU, NÃO: a base de toda decisão\n// no código e na lógica",
       "exercicio": "Nas tuas palavras: o que é Matemática Discreta e Estatística e onde tu usaria isso num projeto real? Escreve 3 linhas na anotação da aula.",
       "dica": "Pensa num cliente ou produto que tu já conhece.",
       "resposta": "Resposta boa liga o conceito a um exemplo concreto teu, sem copiar a definição.",
       "pergunta": "Qual a ideia central de Matemática Discreta e Estatística?"
      },
      {
       "id": "matematica-02",
       "titulo": "Conjuntos e relações",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “Conjuntos e relações” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “Conjuntos e relações”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “Conjuntos e relações”?"
      },
      {
       "id": "matematica-03",
       "titulo": "Combinatória simples",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “Combinatória simples” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “Combinatória simples”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “Combinatória simples”?"
      },
      {
       "id": "matematica-04",
       "titulo": "Probabilidade sem dor",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “Probabilidade sem dor” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “Probabilidade sem dor”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “Probabilidade sem dor”?"
      }
     ]
    },
    {
     "titulo": "Unidade 2",
     "aulas": [
      {
       "id": "matematica-05",
       "titulo": "Média, mediana e desvio",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “Média, mediana e desvio” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “Média, mediana e desvio”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “Média, mediana e desvio”?"
      },
      {
       "id": "matematica-06",
       "titulo": "Gráficos que não mentem",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “Gráficos que não mentem” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “Gráficos que não mentem”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “Gráficos que não mentem”?"
      },
      {
       "id": "matematica-07",
       "titulo": "Estatística para IA e produto",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “Estatística para IA e produto” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “Estatística para IA e produto”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “Estatística para IA e produto”?"
      },
      {
       "id": "matematica-08",
       "titulo": "Matemática em entrevista",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “Matemática em entrevista” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “Matemática em entrevista”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “Matemática em entrevista”?"
      }
     ]
    },
    {
     "titulo": "Unidade 3",
     "aulas": [
      {
       "id": "matematica-09",
       "titulo": "Revisão com exercícios",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “Revisão com exercícios” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “Revisão com exercícios”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “Revisão com exercícios”?"
      }
     ]
    }
   ]
  },
  {
   "id": "lgpd-etica",
   "nome": "LGPD, Ética em IA e Acessibilidade",
   "icone": "⚖",
   "cor": "#fda4af",
   "descricao": "Responsabilidade com dado, gente e inclusão.",
   "extra": false,
   "unidades": [
    {
     "titulo": "Unidade 1",
     "aulas": [
      {
       "id": "lgpd-etica-01",
       "titulo": "LGPD para devs",
       "completa": true,
       "conceito": "LGPD diz: dado pessoal tem dono, e não és tu. Coletar o mínimo, proteger e deixar excluir.",
       "codigo": "// Coleta mínima + finalidade clara\n// + direito de excluir = LGPD na prática",
       "exercicio": "Nas tuas palavras: o que é LGPD, Ética em IA e Acessibilidade e onde tu usaria isso num projeto real? Escreve 3 linhas na anotação da aula.",
       "dica": "Pensa num cliente ou produto que tu já conhece.",
       "resposta": "Resposta boa liga o conceito a um exemplo concreto teu, sem copiar a definição.",
       "pergunta": "Qual a ideia central de LGPD, Ética em IA e Acessibilidade?"
      },
      {
       "id": "lgpd-etica-02",
       "titulo": "Consentimento e privacidade",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “Consentimento e privacidade” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “Consentimento e privacidade”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “Consentimento e privacidade”?"
      },
      {
       "id": "lgpd-etica-03",
       "titulo": "Ética no uso de IA",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “Ética no uso de IA” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “Ética no uso de IA”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “Ética no uso de IA”?"
      },
      {
       "id": "lgpd-etica-04",
       "titulo": "Viés e justiça em algoritmos",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “Viés e justiça em algoritmos” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “Viés e justiça em algoritmos”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “Viés e justiça em algoritmos”?"
      }
     ]
    },
    {
     "titulo": "Unidade 2",
     "aulas": [
      {
       "id": "lgpd-etica-05",
       "titulo": "Acessibilidade WCAG na prática",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “Acessibilidade WCAG na prática” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “Acessibilidade WCAG na prática”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “Acessibilidade WCAG na prática”?"
      },
      {
       "id": "lgpd-etica-06",
       "titulo": "Leitor de tela e teclado",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “Leitor de tela e teclado” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “Leitor de tela e teclado”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “Leitor de tela e teclado”?"
      },
      {
       "id": "lgpd-etica-07",
       "titulo": "Contraste e texto legível",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “Contraste e texto legível” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “Contraste e texto legível”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “Contraste e texto legível”?"
      },
      {
       "id": "lgpd-etica-08",
       "titulo": "Checklist de lançamento responsável",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “Checklist de lançamento responsável” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “Checklist de lançamento responsável”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “Checklist de lançamento responsável”?"
      }
     ]
    }
   ]
  },
  {
   "id": "ia-empreendedorismo",
   "nome": "IA e Empreendedorismo Criativo",
   "icone": "✧",
   "cor": "#f0abfc",
   "descricao": "Transformar skill em produto que vende.",
   "extra": false,
   "unidades": [
    {
     "titulo": "Unidade 1",
     "aulas": [
      {
       "id": "ia-empreendedorismo-01",
       "titulo": "Ideia x oportunidade",
       "completa": true,
       "conceito": "Produto bom resolve dor real de gente real. IA acelera a construção, mas quem valida é o cliente pagando.",
       "codigo": "// Validar antes de construir:\n// conversa > landing > código",
       "exercicio": "Nas tuas palavras: o que é IA e Empreendedorismo Criativo e onde tu usaria isso num projeto real? Escreve 3 linhas na anotação da aula.",
       "dica": "Pensa num cliente ou produto que tu já conhece.",
       "resposta": "Resposta boa liga o conceito a um exemplo concreto teu, sem copiar a definição.",
       "pergunta": "Qual a ideia central de IA e Empreendedorismo Criativo?"
      },
      {
       "id": "ia-empreendedorismo-02",
       "titulo": "Validar sem gastar",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “Validar sem gastar” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “Validar sem gastar”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “Validar sem gastar”?"
      },
      {
       "id": "ia-empreendedorismo-03",
       "titulo": "MVP enxuto",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “MVP enxuto” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “MVP enxuto”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “MVP enxuto”?"
      },
      {
       "id": "ia-empreendedorismo-04",
       "titulo": "Precificação sem medo",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “Precificação sem medo” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “Precificação sem medo”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “Precificação sem medo”?"
      }
     ]
    },
    {
     "titulo": "Unidade 2",
     "aulas": [
      {
       "id": "ia-empreendedorismo-05",
       "titulo": "IA como alavanca do negócio",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “IA como alavanca do negócio” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “IA como alavanca do negócio”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “IA como alavanca do negócio”?"
      },
      {
       "id": "ia-empreendedorismo-06",
       "titulo": "Primeiros clientes",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “Primeiros clientes” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “Primeiros clientes”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “Primeiros clientes”?"
      },
      {
       "id": "ia-empreendedorismo-07",
       "titulo": "Métricas que importam",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “Métricas que importam” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “Métricas que importam”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “Métricas que importam”?"
      }
     ]
    }
   ]
  },
  {
   "id": "curriculo",
   "nome": "Currículo e Portfólio",
   "icone": "▣",
   "cor": "#fde68a",
   "descricao": "Mostrar prova, não lista de ferramenta.",
   "extra": false,
   "unidades": [
    {
     "titulo": "Unidade 1",
     "aulas": [
      {
       "id": "curriculo-01",
       "titulo": "Currículo de 1 página",
       "completa": true,
       "conceito": "Currículo de júnior forte: 1 página, projetos clicáveis, resultado e o que tu aprendeu construindo.",
       "codigo": "// Recrutador lê em 10 segundos:\n// cargo, stack e prova logo no topo",
       "exercicio": "Nas tuas palavras: o que é Currículo e Portfólio e onde tu usaria isso num projeto real? Escreve 3 linhas na anotação da aula.",
       "dica": "Pensa num cliente ou produto que tu já conhece.",
       "resposta": "Resposta boa liga o conceito a um exemplo concreto teu, sem copiar a definição.",
       "pergunta": "Qual a ideia central de Currículo e Portfólio?"
      },
      {
       "id": "curriculo-02",
       "titulo": "Projetos que impressionam",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “Projetos que impressionam” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “Projetos que impressionam”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “Projetos que impressionam”?"
      },
      {
       "id": "curriculo-03",
       "titulo": "Case: problema, decisão, resultado",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “Case: problema, decisão, resultado” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “Case: problema, decisão, resultado”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “Case: problema, decisão, resultado”?"
      },
      {
       "id": "curriculo-04",
       "titulo": "GitHub como vitrine",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “GitHub como vitrine” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “GitHub como vitrine”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “GitHub como vitrine”?"
      }
     ]
    },
    {
     "titulo": "Unidade 2",
     "aulas": [
      {
       "id": "curriculo-05",
       "titulo": "README que vende o projeto",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “README que vende o projeto” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “README que vende o projeto”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “README que vende o projeto”?"
      },
      {
       "id": "curriculo-06",
       "titulo": "Portfólio clicável",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “Portfólio clicável” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “Portfólio clicável”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “Portfólio clicável”?"
      },
      {
       "id": "curriculo-07",
       "titulo": "O que tirar do currículo",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “O que tirar do currículo” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “O que tirar do currículo”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “O que tirar do currículo”?"
      },
      {
       "id": "curriculo-08",
       "titulo": "Revisão final do kit",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “Revisão final do kit” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “Revisão final do kit”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “Revisão final do kit”?"
      }
     ]
    }
   ]
  },
  {
   "id": "posicionamento",
   "nome": "Posicionamento UX + IA + ADS",
   "icone": "◆",
   "cor": "#67e8f9",
   "descricao": "Teu diferencial: desenha, usa IA e constrói.",
   "extra": false,
   "unidades": [
    {
     "titulo": "Unidade 1",
     "aulas": [
      {
       "id": "posicionamento-01",
       "titulo": "Tua história em uma frase",
       "completa": true,
       "conceito": "Design engineer é quem une experiência e código. Tua história de UX vira vantagem, não passado.",
       "codigo": "// \"Eu desenho a experiência,\n// uso IA com critério e construo o sistema.\"",
       "exercicio": "Nas tuas palavras: o que é Posicionamento UX + IA + ADS e onde tu usaria isso num projeto real? Escreve 3 linhas na anotação da aula.",
       "dica": "Pensa num cliente ou produto que tu já conhece.",
       "resposta": "Resposta boa liga o conceito a um exemplo concreto teu, sem copiar a definição.",
       "pergunta": "Qual a ideia central de Posicionamento UX + IA + ADS?"
      },
      {
       "id": "posicionamento-02",
       "titulo": "Design engineer: o cargo-ponte",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “Design engineer: o cargo-ponte” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “Design engineer: o cargo-ponte”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “Design engineer: o cargo-ponte”?"
      },
      {
       "id": "posicionamento-03",
       "titulo": "Prova nos projetos",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “Prova nos projetos” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “Prova nos projetos”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “Prova nos projetos”?"
      },
      {
       "id": "posicionamento-04",
       "titulo": "Conteúdo que gera autoridade",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “Conteúdo que gera autoridade” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “Conteúdo que gera autoridade”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “Conteúdo que gera autoridade”?"
      }
     ]
    },
    {
     "titulo": "Unidade 2",
     "aulas": [
      {
       "id": "posicionamento-05",
       "titulo": "Precificar o diferencial",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “Precificar o diferencial” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “Precificar o diferencial”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “Precificar o diferencial”?"
      },
      {
       "id": "posicionamento-06",
       "titulo": "Nicho e foco",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “Nicho e foco” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “Nicho e foco”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “Nicho e foco”?"
      },
      {
       "id": "posicionamento-07",
       "titulo": "Plano de posicionamento 90 dias",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “Plano de posicionamento 90 dias” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “Plano de posicionamento 90 dias”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “Plano de posicionamento 90 dias”?"
      }
     ]
    }
   ]
  },
  {
   "id": "carreira",
   "nome": "Carreira, LinkedIn e Entrevistas",
   "icone": "⬟",
   "cor": "#86efac",
   "descricao": "Entrar no mercado: perfil, recrutador e entrevista.",
   "extra": false,
   "unidades": [
    {
     "titulo": "Unidade 1",
     "aulas": [
      {
       "id": "carreira-01",
       "titulo": "LinkedIn que recrutador lê",
       "completa": true,
       "conceito": "Recrutador lê foto, nome e começo da headline. Se passar dali, teu perfil inteiro precisa provar.",
       "codigo": "// Headline: cargo + stack + prova\n// \"Dev Front-end Jr | React/TS | 4 projetos no ar\"",
       "exercicio": "Nas tuas palavras: o que é Carreira, LinkedIn e Entrevistas e onde tu usaria isso num projeto real? Escreve 3 linhas na anotação da aula.",
       "dica": "Pensa num cliente ou produto que tu já conhece.",
       "resposta": "Resposta boa liga o conceito a um exemplo concreto teu, sem copiar a definição.",
       "pergunta": "Qual a ideia central de Carreira, LinkedIn e Entrevistas?"
      },
      {
       "id": "carreira-02",
       "titulo": "Headline e Sobre que vendem",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “Headline e Sobre que vendem” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “Headline e Sobre que vendem”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “Headline e Sobre que vendem”?"
      },
      {
       "id": "carreira-03",
       "titulo": "Palavras-chave das vagas",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “Palavras-chave das vagas” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “Palavras-chave das vagas”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “Palavras-chave das vagas”?"
      },
      {
       "id": "carreira-04",
       "titulo": "Mensagem para recrutador",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “Mensagem para recrutador” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “Mensagem para recrutador”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “Mensagem para recrutador”?"
      }
     ]
    },
    {
     "titulo": "Unidade 2",
     "aulas": [
      {
       "id": "carreira-05",
       "titulo": "Entrevista comportamental (STAR)",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “Entrevista comportamental (STAR)” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “Entrevista comportamental (STAR)”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “Entrevista comportamental (STAR)”?"
      },
      {
       "id": "carreira-06",
       "titulo": "Entrevista técnica sem travar",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “Entrevista técnica sem travar” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “Entrevista técnica sem travar”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “Entrevista técnica sem travar”?"
      },
      {
       "id": "carreira-07",
       "titulo": "Apresentar teu projeto",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “Apresentar teu projeto” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “Apresentar teu projeto”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “Apresentar teu projeto”?"
      },
      {
       "id": "carreira-08",
       "titulo": "Negociar proposta",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “Negociar proposta” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “Negociar proposta”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “Negociar proposta”?"
      }
     ]
    },
    {
     "titulo": "Unidade 3",
     "aulas": [
      {
       "id": "carreira-09",
       "titulo": "Primeiros 90 dias na vaga",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “Primeiros 90 dias na vaga” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “Primeiros 90 dias na vaga”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “Primeiros 90 dias na vaga”?"
      },
      {
       "id": "carreira-10",
       "titulo": "Plano de candidaturas",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “Plano de candidaturas” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “Plano de candidaturas”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “Plano de candidaturas”?"
      }
     ]
    }
   ]
  },
  {
   "id": "carreira-pratica",
   "nome": "Carreira na Prática",
   "icone": "⬢",
   "cor": "#fca5a5",
   "descricao": "Candidatura, inglês, contrato e dinheiro.",
   "extra": false,
   "unidades": [
    {
     "titulo": "Unidade 1",
     "aulas": [
      {
       "id": "carreira-pratica-01",
       "titulo": "Controle de candidaturas",
       "completa": true,
       "conceito": "CLT tem proteção e previsibilidade. PJ paga mais e exige disciplina. Freela é negócio, não bico.",
       "codigo": "// Comparar proposta pelo líquido anual,\n// nunca só pelo salário do mês",
       "exercicio": "Nas tuas palavras: o que é Carreira na Prática e onde tu usaria isso num projeto real? Escreve 3 linhas na anotação da aula.",
       "dica": "Pensa num cliente ou produto que tu já conhece.",
       "resposta": "Resposta boa liga o conceito a um exemplo concreto teu, sem copiar a definição.",
       "pergunta": "Qual a ideia central de Carreira na Prática?"
      },
      {
       "id": "carreira-pratica-02",
       "titulo": "Inglês para entrevista",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “Inglês para entrevista” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “Inglês para entrevista”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “Inglês para entrevista”?"
      },
      {
       "id": "carreira-pratica-03",
       "titulo": "Apresentação pessoal em inglês",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “Apresentação pessoal em inglês” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “Apresentação pessoal em inglês”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “Apresentação pessoal em inglês”?"
      },
      {
       "id": "carreira-pratica-04",
       "titulo": "CLT x PJ x freela",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “CLT x PJ x freela” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “CLT x PJ x freela”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “CLT x PJ x freela”?"
      }
     ]
    },
    {
     "titulo": "Unidade 2",
     "aulas": [
      {
       "id": "carreira-pratica-05",
       "titulo": "Precificar freela",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “Precificar freela” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “Precificar freela”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “Precificar freela”?"
      },
      {
       "id": "carreira-pratica-06",
       "titulo": "Contrato e nota fiscal",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “Contrato e nota fiscal” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “Contrato e nota fiscal”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “Contrato e nota fiscal”?"
      },
      {
       "id": "carreira-pratica-07",
       "titulo": "Impostos: noção geral",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “Impostos: noção geral” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “Impostos: noção geral”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “Impostos: noção geral”?"
      },
      {
       "id": "carreira-pratica-08",
       "titulo": "Negociação na prática",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “Negociação na prática” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “Negociação na prática”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “Negociação na prática”?"
      }
     ]
    },
    {
     "titulo": "Unidade 3",
     "aulas": [
      {
       "id": "carreira-pratica-09",
       "titulo": "Reserva e organização financeira",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “Reserva e organização financeira” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “Reserva e organização financeira”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “Reserva e organização financeira”?"
      }
     ]
    }
   ]
  },
  {
   "id": "imersao",
   "nome": "Imersão Profissional e Projetos",
   "icone": "⬣",
   "cor": "#c4b5fd",
   "descricao": "Projetos de semestre, do problema à entrega.",
   "extra": false,
   "unidades": [
    {
     "titulo": "Unidade 1",
     "aulas": [
      {
       "id": "imersao-01",
       "titulo": "Projeto 1: site pessoal profissional",
       "completa": true,
       "conceito": "Imersão é aprender construindo coisa real, com prazo e apresentação — igual ao trabalho de verdade.",
       "codigo": "// Projeto bom tem: problema real,\n// usuário real e entrega no prazo",
       "exercicio": "Nas tuas palavras: o que é Imersão Profissional e Projetos e onde tu usaria isso num projeto real? Escreve 3 linhas na anotação da aula.",
       "dica": "Pensa num cliente ou produto que tu já conhece.",
       "resposta": "Resposta boa liga o conceito a um exemplo concreto teu, sem copiar a definição.",
       "pergunta": "Qual a ideia central de Imersão Profissional e Projetos?"
      },
      {
       "id": "imersao-02",
       "titulo": "Projeto 2: sistema de cadastro",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “Projeto 2: sistema de cadastro” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “Projeto 2: sistema de cadastro”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “Projeto 2: sistema de cadastro”?"
      },
      {
       "id": "imersao-03",
       "titulo": "Projeto 3: banco de dados aplicado",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “Projeto 3: banco de dados aplicado” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “Projeto 3: banco de dados aplicado”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “Projeto 3: banco de dados aplicado”?"
      },
      {
       "id": "imersao-04",
       "titulo": "Projeto 4: aplicação com IA",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “Projeto 4: aplicação com IA” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “Projeto 4: aplicação com IA”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “Projeto 4: aplicação com IA”?"
      }
     ]
    },
    {
     "titulo": "Unidade 2",
     "aulas": [
      {
       "id": "imersao-05",
       "titulo": "Projeto 5: aplicação completa",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “Projeto 5: aplicação completa” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “Projeto 5: aplicação completa”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “Projeto 5: aplicação completa”?"
      },
      {
       "id": "imersao-06",
       "titulo": "Apresentação e defesa",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “Apresentação e defesa” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “Apresentação e defesa”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “Apresentação e defesa”?"
      },
      {
       "id": "imersao-07",
       "titulo": "Retrospectiva e próximos passos",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “Retrospectiva e próximos passos” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “Retrospectiva e próximos passos”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “Retrospectiva e próximos passos”?"
      },
      {
       "id": "imersao-08",
       "titulo": "Carreira e sucesso: plano pessoal",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “Carreira e sucesso: plano pessoal” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “Carreira e sucesso: plano pessoal”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “Carreira e sucesso: plano pessoal”?"
      }
     ]
    }
   ]
  },
  {
   "id": "ingles",
   "nome": "Inglês para Devs",
   "icone": "EN",
   "cor": "#7dd3fc",
   "descricao": "Optativa estratégica: abre vaga remota e gringa.",
   "extra": true,
   "unidades": [
    {
     "titulo": "Unidade 1",
     "aulas": [
      {
       "id": "ingles-01",
       "titulo": "Vocabulário técnico essencial",
       "completa": true,
       "conceito": "Inglês de dev é vocabulário técnico + conversa de entrevista. Pouco por dia vence curso caro parado.",
       "codigo": "// \"I build web applications with React\n// and I'm looking for my first dev role.\"",
       "exercicio": "Nas tuas palavras: o que é Inglês para Devs e onde tu usaria isso num projeto real? Escreve 3 linhas na anotação da aula.",
       "dica": "Pensa num cliente ou produto que tu já conhece.",
       "resposta": "Resposta boa liga o conceito a um exemplo concreto teu, sem copiar a definição.",
       "pergunta": "Qual a ideia central de Inglês para Devs?"
      },
      {
       "id": "ingles-02",
       "titulo": "Ler documentação em inglês",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “Ler documentação em inglês” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “Ler documentação em inglês”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “Ler documentação em inglês”?"
      },
      {
       "id": "ingles-03",
       "titulo": "Entrevista em inglês",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “Entrevista em inglês” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “Entrevista em inglês”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “Entrevista em inglês”?"
      },
      {
       "id": "ingles-04",
       "titulo": "Conversação para trabalho remoto",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “Conversação para trabalho remoto” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “Conversação para trabalho remoto”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “Conversação para trabalho remoto”?"
      }
     ]
    }
   ]
  },
  {
   "id": "espanhol",
   "nome": "Espanhol",
   "icone": "ES",
   "cor": "#fbbf24",
   "descricao": "Optativa: mercado latino e clientes vizinhos.",
   "extra": true,
   "unidades": [
    {
     "titulo": "Unidade 1",
     "aulas": [
      {
       "id": "espanhol-01",
       "titulo": "Base e pronúncia",
       "completa": true,
       "conceito": "Espanhol é perto do português e abre mercado. Foco em conversa de trabalho, não gramática perfeita.",
       "codigo": "// \"Desarrollo aplicaciones web\n// y busco mi primera oportunidad.\"",
       "exercicio": "Nas tuas palavras: o que é Espanhol e onde tu usaria isso num projeto real? Escreve 3 linhas na anotação da aula.",
       "dica": "Pensa num cliente ou produto que tu já conhece.",
       "resposta": "Resposta boa liga o conceito a um exemplo concreto teu, sem copiar a definição.",
       "pergunta": "Qual a ideia central de Espanhol?"
      },
      {
       "id": "espanhol-02",
       "titulo": "Vocabulário de trabalho",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “Vocabulário de trabalho” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “Vocabulário de trabalho”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “Vocabulário de trabalho”?"
      },
      {
       "id": "espanhol-03",
       "titulo": "Conversa com cliente",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “Conversa com cliente” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “Conversa com cliente”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “Conversa com cliente”?"
      },
      {
       "id": "espanhol-04",
       "titulo": "Apresentação profissional",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “Apresentação profissional” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “Apresentação profissional”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “Apresentação profissional”?"
      }
     ]
    }
   ]
  },
  {
   "id": "libras",
   "nome": "Libras",
   "icone": "🤟",
   "cor": "#6ee7b7",
   "descricao": "Optativa: inclusão de verdade no produto e na vida.",
   "extra": true,
   "unidades": [
    {
     "titulo": "Unidade 1",
     "aulas": [
      {
       "id": "libras-01",
       "titulo": "Alfabeto manual e cumprimentos",
       "completa": true,
       "conceito": "Libras é língua completa, com gramática própria. Aprender o básico já muda como tu desenha produto.",
       "codigo": "// Acessibilidade começa em enxergar\n// quem usa teu sistema de verdade.",
       "exercicio": "Nas tuas palavras: o que é Libras e onde tu usaria isso num projeto real? Escreve 3 linhas na anotação da aula.",
       "dica": "Pensa num cliente ou produto que tu já conhece.",
       "resposta": "Resposta boa liga o conceito a um exemplo concreto teu, sem copiar a definição.",
       "pergunta": "Qual a ideia central de Libras?"
      },
      {
       "id": "libras-02",
       "titulo": "Vocabulário do dia a dia",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “Vocabulário do dia a dia” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “Vocabulário do dia a dia”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “Vocabulário do dia a dia”?"
      },
      {
       "id": "libras-03",
       "titulo": "Cultura surda e respeito",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “Cultura surda e respeito” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “Cultura surda e respeito”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “Cultura surda e respeito”?"
      },
      {
       "id": "libras-04",
       "titulo": "Acessibilidade em produto digital",
       "completa": false,
       "conceito": "Roteiro honesto: esta aula entra completa quando tu chegar nela. Objetivo: dominar “Acessibilidade em produto digital” com exemplo, exercício e correção com o zezinho.",
       "codigo": "// Aula em construção guiada:\n// conceito → exemplo → teu exercício → correção",
       "exercicio": "Antes da aula: anota o que tu já sabe ou imagina sobre “Acessibilidade em produto digital”.",
       "dica": "Sem vergonha de errar: é o ponto de partida.",
       "resposta": "A resposta nasce na aula, com teu código corrigido.",
       "pergunta": "O que tu quer conseguir fazer com “Acessibilidade em produto digital”?"
      }
     ]
    }
   ]
  }
 ],
 "grade": [
  {
   "semestre": "1º semestre",
   "disciplinas": [
    {
     "nome": "Imersão Profissional: Carreira e Sucesso",
     "alvo": "imersao",
     "prioridade": "importante"
    },
    {
     "nome": "Inteligência Artificial e Empreendedorismo Criativo",
     "alvo": "ia-empreendedorismo",
     "prioridade": "importante"
    },
    {
     "nome": "Arquitetura de Computadores",
     "alvo": "arquitetura",
     "prioridade": "essencial"
    },
    {
     "nome": "Lógica e Técnicas de Programação",
     "alvo": "logica-js",
     "prioridade": "essencial"
    },
    {
     "nome": "Segurança em Tecnologia da Informação",
     "alvo": "seguranca",
     "prioridade": "essencial"
    }
   ]
  },
  {
   "semestre": "2º semestre",
   "disciplinas": [
    {
     "nome": "Imersão Profissional: Desafios Contemporâneos",
     "alvo": "imersao",
     "prioridade": "formacao"
    },
    {
     "nome": "Produção do Conhecimento Científico e Tecnologias Emergentes",
     "alvo": "extra-cientifico",
     "prioridade": "formacao"
    },
    {
     "nome": "Engenharia e Projeto de Software",
     "alvo": "engenharia",
     "prioridade": "essencial"
    },
    {
     "nome": "Fundamentos de Redes de Computadores",
     "alvo": "redes",
     "prioridade": "essencial"
    },
    {
     "nome": "Introdução ao Desenvolvimento de Sistemas Web",
     "alvo": "html-css",
     "prioridade": "essencial"
    }
   ]
  },
  {
   "semestre": "3º semestre",
   "disciplinas": [
    {
     "nome": "Imersão Profissional: Projeto de Banco de Dados",
     "alvo": "banco",
     "prioridade": "importante"
    },
    {
     "nome": "Cidadania e Protagonismo Social",
     "alvo": "extra-cidadania",
     "prioridade": "formacao"
    },
    {
     "nome": "Banco de Dados",
     "alvo": "banco",
     "prioridade": "essencial"
    },
    {
     "nome": "Linguagens de Programação",
     "alvo": "typescript",
     "prioridade": "essencial"
    },
    {
     "nome": "Estruturas de Dados",
     "alvo": "algoritmos",
     "prioridade": "essencial"
    }
   ]
  },
  {
   "semestre": "4º semestre",
   "disciplinas": [
    {
     "nome": "Imersão Profissional: Inteligência Artificial",
     "alvo": "ia",
     "prioridade": "importante"
    },
    {
     "nome": "Análise Orientada a Objetos",
     "alvo": "analise-oo",
     "prioridade": "essencial"
    },
    {
     "nome": "Programação Orientada a Objetos",
     "alvo": "poo",
     "prioridade": "essencial"
    },
    {
     "nome": "Sistemas e Aplicações Distribuídas",
     "alvo": "distribuidos",
     "prioridade": "importante"
    },
    {
     "nome": "Inteligência Artificial",
     "alvo": "ia",
     "prioridade": "essencial"
    }
   ]
  },
  {
   "semestre": "5º semestre",
   "disciplinas": [
    {
     "nome": "Imersão Profissional: Implementação de uma Aplicação",
     "alvo": "projeto-final",
     "prioridade": "essencial"
    },
    {
     "nome": "Programação para Dispositivos Móveis",
     "alvo": "mobile",
     "prioridade": "importante"
    },
    {
     "nome": "Programação para Web",
     "alvo": "web-avancado",
     "prioridade": "essencial"
    },
    {
     "nome": "Gerência de Projetos",
     "alvo": "gerencia",
     "prioridade": "importante"
    },
    {
     "nome": "Interação Humano-Computador",
     "alvo": "ihc-ux",
     "prioridade": "essencial"
    }
   ]
  },
  {
   "semestre": "Optativas",
   "disciplinas": [
    {
     "nome": "Espanhol",
     "alvo": "espanhol",
     "prioridade": "formacao"
    },
    {
     "nome": "Inglês",
     "alvo": "ingles",
     "prioridade": "importante"
    },
    {
     "nome": "Língua Brasileira de Sinais — Libras",
     "alvo": "libras",
     "prioridade": "formacao"
    }
   ]
  }
 ],
 "desafios": [
  {
   "id": "desafio-01",
   "titulo": "Valor da parcela",
   "nivel": "Iniciante",
   "enunciado": "Um site custa R$ 1.497 em 3x. Calcula a parcela e mostra formatada.",
   "dica": "Divide e usa toFixed(2).",
   "solucao": "console.log((1497/3).toFixed(2)); // 499.00"
  },
  {
   "id": "desafio-02",
   "titulo": "Maior de três",
   "nivel": "Iniciante",
   "enunciado": "Dados 3 números, mostra o maior sem usar Math.max.",
   "dica": "Compara dois, guarda o maior, compara com o terceiro.",
   "solucao": "let m=a; if(b>m)m=b; if(c>m)m=c;"
  },
  {
   "id": "desafio-03",
   "titulo": "Contar vogais",
   "nivel": "Iniciante",
   "enunciado": "Conta quantas vogais tem uma palavra.",
   "dica": "Percorre letras e testa inclusão em 'aeiou'.",
   "solucao": "[...palavra].filter(l=>'aeiou'.includes(l)).length"
  },
  {
   "id": "desafio-04",
   "titulo": "FizzBuzz",
   "nivel": "Iniciante",
   "enunciado": "De 1 a 30: múltiplo de 3 vira Fizz, de 5 Buzz, dos dois FizzBuzz.",
   "dica": "Testa o caso dos dois primeiro.",
   "solucao": "if(i%15===0) ... else if(i%3===0) ..."
  },
  {
   "id": "desafio-05",
   "titulo": "Inverter texto",
   "nivel": "Intermediário",
   "enunciado": "Inverte uma string sem usar reverse().",
   "dica": "Percorre de trás pra frente montando outra string.",
   "solucao": "let r=''; for(let i=s.length-1;i>=0;i--) r+=s[i];"
  },
  {
   "id": "desafio-06",
   "titulo": "Soma dos pares",
   "nivel": "Intermediário",
   "enunciado": "Soma só os números pares de uma lista.",
   "dica": "filter + reduce.",
   "solucao": "lista.filter(n=>n%2===0).reduce((a,n)=>a+n,0)"
  },
  {
   "id": "desafio-07",
   "titulo": "Palíndromo",
   "nivel": "Intermediário",
   "enunciado": "Diz se uma palavra lê igual de trás pra frente.",
   "dica": "Compara com a invertida.",
   "solucao": "s === [...s].reverse().join('')"
  },
  {
   "id": "desafio-08",
   "titulo": "Agrupar por cidade",
   "nivel": "Intermediário",
   "enunciado": "De uma lista de clientes, agrupa nomes por cidade.",
   "dica": "Objeto acumulador com reduce.",
   "solucao": "clientes.reduce((acc,c)=>{(acc[c.cidade]??=[]).push(c.nome);return acc;},{})"
  },
  {
   "id": "desafio-09",
   "titulo": "Busca binária",
   "nivel": "Avançado",
   "enunciado": "Acha um número numa lista ordenada cortando pela metade.",
   "dica": "Dois ponteiros: início e fim.",
   "solucao": "while(inicio<=fim){ meio=... }"
  },
  {
   "id": "desafio-10",
   "titulo": "Dois números, uma soma",
   "nivel": "Avançado",
   "enunciado": "Acha dois números da lista que somam o alvo.",
   "dica": "Guarda vistos num Set: O(n).",
   "solucao": "if(vistos.has(alvo-n)) achou"
  },
  {
   "id": "desafio-11",
   "titulo": "Validar parênteses",
   "nivel": "Avançado",
   "enunciado": "Diz se (), [] e {} estão balanceados.",
   "dica": "Pilha: abre empilha, fecha desempilha.",
   "solucao": "stack.pop() precisa casar com o fechamento"
  },
  {
   "id": "desafio-12",
   "titulo": "Cache simples",
   "nivel": "Avançado",
   "enunciado": "Implementa cache com limite de itens (LRU básico).",
   "dica": "Map guarda ordem de uso.",
   "solucao": "map.delete+set renova; estourou, apaga o primeiro"
  },
  {
   "id": "desafio-13",
   "titulo": "Debounce",
   "nivel": "Avançado",
   "enunciado": "Cria função que só roda depois de parar de chamar (busca).",
   "dica": "setTimeout + clearTimeout.",
   "solucao": "let t; return (...a)=>{clearTimeout(t);t=setTimeout(()=>fn(...a),300)}"
  }
 ],
 "simulados": [
  {
   "id": "simulado-1",
   "titulo": "Simulado Lógica e JavaScript",
   "materia": "logica-js",
   "questoes": [
    {
     "pergunta": "O que console.log faz?",
     "opcoes": [
      "Guarda variável",
      "Mostra valor no console",
      "Cria função",
      "Apaga erro"
     ],
     "certa": 1,
     "comentario": "console.log imprime para depurar e conferir."
    },
    {
     "pergunta": "Qual compara valor e tipo?",
     "opcoes": [
      "=",
      "==",
      "===",
      "=>"
     ],
     "certa": 2,
     "comentario": "=== compara sem converter tipo."
    },
    {
     "pergunta": "Índice do primeiro item do array?",
     "opcoes": [
      "1",
      "0",
      "-1",
      "length"
     ],
     "certa": 1,
     "comentario": "Array começa em 0."
    },
    {
     "pergunta": "filter serve para?",
     "opcoes": [
      "Transformar tudo",
      "Escolher itens que passam",
      "Ordenar",
      "Somar"
     ],
     "certa": 1,
     "comentario": "filter mantém quem retorna true."
    },
    {
     "pergunta": "Função sem return devolve?",
     "opcoes": [
      "0",
      "null",
      "undefined",
      "erro"
     ],
     "certa": 2,
     "comentario": "Sem return, retorna undefined."
    }
   ],
   "abertas": [
    {
     "pergunta": "Explica variável com um exemplo teu.",
     "gabarito": "Caixinha com nome guardando valor, com exemplo concreto."
    },
    {
     "pergunta": "Quando usar for e quando usar while?",
     "gabarito": "for quando sabe quantas vezes; while enquanto condição valer."
    }
   ]
  },
  {
   "id": "simulado-2",
   "titulo": "Simulado Web e Banco",
   "materia": "banco",
   "questoes": [
    {
     "pergunta": "HTML define o quê?",
     "opcoes": [
      "Estilo",
      "Estrutura",
      "Banco",
      "Servidor"
     ],
     "certa": 1,
     "comentario": "HTML é estrutura; CSS é visual."
    },
    {
     "pergunta": "JOIN serve para?",
     "opcoes": [
      "Apagar tabela",
      "Juntar tabelas relacionadas",
      "Criar índice",
      "Fazer backup"
     ],
     "certa": 1,
     "comentario": "JOIN combina linhas relacionadas."
    },
    {
     "pergunta": "Chave primária é?",
     "opcoes": [
      "Senha do banco",
      "Identificador único da linha",
      "Índice opcional",
      "Nome da tabela"
     ],
     "certa": 1,
     "comentario": "PK identifica cada linha sem repetir."
    },
    {
     "pergunta": "Responsivo mobile-first significa?",
     "opcoes": [
      "Só celular",
      "Desenhar do celular pra tela maior",
      "App nativo",
      "Sem CSS"
     ],
     "certa": 1,
     "comentario": "Começa pequeno e cresce."
    },
    {
     "pergunta": "Status HTTP 404 é?",
     "opcoes": [
      "Sucesso",
      "Não encontrado",
      "Erro do servidor",
      "Redirecionamento"
     ],
     "certa": 1,
     "comentario": "404 = recurso não encontrado."
    }
   ],
   "abertas": [
    {
     "pergunta": "Por que modelar o banco antes de criar tabelas?",
     "gabarito": "Evita retrabalho: relações e regras claras antes do código."
    },
    {
     "pergunta": "O que é uma API na tua explicação?",
     "gabarito": "Garçom entre tela e banco: pedido e resposta em JSON."
    }
   ]
  },
  {
   "id": "simulado-3",
   "titulo": "Simulado Carreira e Fundamentos",
   "materia": "carreira",
   "questoes": [
    {
     "pergunta": "Headline forte de LinkedIn tem?",
     "opcoes": [
      "Só cargo",
      "Cargo + stack + prova",
      "Frase motivacional",
      "Lista de cursos"
     ],
     "certa": 1,
     "comentario": "Recrutador decide em segundos."
    },
    {
     "pergunta": "STAR é estrutura de?",
     "opcoes": [
      "Currículo",
      "Resposta comportamental",
      "Commit",
      "Banco"
     ],
     "certa": 1,
     "comentario": "Situação, Tarefa, Ação, Resultado."
    },
    {
     "pergunta": "Git branch serve para?",
     "opcoes": [
      "Apagar código",
      "Trabalhar isolado sem quebrar a main",
      "Publicar site",
      "Guardar senha"
     ],
     "certa": 1,
     "comentario": "Branch isola a mudança até revisar."
    },
    {
     "pergunta": "Senha no banco guarda-se como?",
     "opcoes": [
      "Texto puro",
      "Hash",
      "Base64",
      "Criptografada reversível"
     ],
     "certa": 1,
     "comentario": "Só hash forte, ex. bcrypt."
    },
    {
     "pergunta": "Portfólio júnior forte mostra?",
     "opcoes": [
      "20 clones",
      "Poucos projetos clicáveis com case",
      "Só certificado",
      "Lista de ferramentas"
     ],
     "certa": 1,
     "comentario": "Prova > lista."
    }
   ],
   "abertas": [
    {
     "pergunta": "Conta um projeto teu em formato STAR.",
     "gabarito": "Situação, tarefa, ação e resultado em ~2 minutos."
    },
    {
     "pergunta": "Por que UX + IA + ADS é teu diferencial?",
     "gabarito": "Desenha experiência, usa IA com critério e constrói o sistema."
    }
   ]
  }
 ],
 "glossario": [
  {
   "termo": "API",
   "definicao": "Ponte entre sistemas: pedido e resposta, geralmente JSON."
  },
  {
   "termo": "Backend",
   "definicao": "Parte do servidor: regras, banco e segurança."
  },
  {
   "termo": "Branch",
   "definicao": "Linha isolada de trabalho no Git."
  },
  {
   "termo": "Cache",
   "definicao": "Cópia rápida para não buscar de novo."
  },
  {
   "termo": "Commit",
   "definicao": "Foto salva do código com mensagem."
  },
  {
   "termo": "Deploy",
   "definicao": "Colocar o sistema no ar."
  },
  {
   "termo": "Frontend",
   "definicao": "Parte que o usuário vê e toca."
  },
  {
   "termo": "Framework",
   "definicao": "Base pronta que acelera construir."
  },
  {
   "termo": "Git",
   "definicao": "Controle de versão do código."
  },
  {
   "termo": "Hash",
   "definicao": "Impressão digital irreversível de um dado."
  },
  {
   "termo": "HTTP",
   "definicao": "Protocolo de pedido e resposta da web."
  },
  {
   "termo": "JSON",
   "definicao": "Formato de dados { chave: valor }."
  },
  {
   "termo": "JWT",
   "definicao": "Token assinado de autenticação."
  },
  {
   "termo": "Merge",
   "definicao": "Juntar branches no Git."
  },
  {
   "termo": "MVP",
   "definicao": "Menor versão que já entrega valor."
  },
  {
   "termo": "Pull Request",
   "definicao": "Pedido de revisão antes de juntar código."
  },
  {
   "termo": "Query",
   "definicao": "Consulta ao banco de dados."
  },
  {
   "termo": "Refatorar",
   "definicao": "Melhorar código sem mudar comportamento."
  },
  {
   "termo": "Responsivo",
   "definicao": "Layout que se adapta à tela."
  },
  {
   "termo": "SQL",
   "definicao": "Linguagem de consulta a bancos relacionais."
  }
 ],
 "extra": [
  {
   "titulo": "Produção do Conhecimento Científico",
   "texto": "Pesquisar com método: pergunta, fonte confiável, evidência e conclusão honesta. Tecnologia emergente se avalia por problema resolvido, não por hype."
  },
  {
   "titulo": "Cidadania e Protagonismo Social",
   "texto": "Tecnologia muda a vida de gente real: acessibilidade, inclusão digital e responsabilidade com dados são parte do trabalho, não enfeite."
  },
  {
   "titulo": "Como estudar código de outro dev",
   "texto": "Lê de fora pra dentro: README, estrutura de pastas, entrada principal, depois funções. Anota dúvidas e roda o projeto antes de julgar."
  },
  {
   "titulo": "Inglês técnico sem sofrimento",
   "texto": "10 minutos por dia lendo documentação e falando tua apresentação. Constância vence imersão de fim de semana."
  }
 ],
 "projetos": [
  {
   "id": "projeto-1",
   "titulo": "Portfólio pessoal profissional",
   "tarefas": [
    "Página inicial com tua história",
    "Projetos clicáveis com case",
    "Contato direto",
    "Responsivo no iPhone",
    "Publicado com link próprio"
   ]
  },
  {
   "id": "projeto-2",
   "titulo": "Sistema de cadastro de clientes",
   "tarefas": [
    "CRUD completo",
    "Busca e filtro",
    "Validação de formulário",
    "Banco PostgreSQL",
    "Login seguro"
   ]
  },
  {
   "id": "projeto-3",
   "titulo": "App com IA aplicada",
   "tarefas": [
    "Problema real definido",
    "API de IA integrada",
    "Revisão humana do resultado",
    "Custo controlado",
    "Case no portfólio"
   ]
  },
  {
   "id": "projeto-4",
   "titulo": "Projeto Final Integrador (TCC)",
   "tarefas": [
    "Problema e usuário definidos",
    "Requisitos e regras de negócio",
    "Modelagem do banco",
    "Protótipo UX testado",
    "Front-end responsivo",
    "Back-end com API e autenticação",
    "Testes principais",
    "Deploy no ar",
    "Apresentação e case de portfólio"
   ]
  }
 ],
 "kitPadrao": {
  "headline": "Dev Front-end Júnior | React + TypeScript | UX/UI + IA aplicada — projetos clicáveis no portfólio",
  "resumo": "Designer de UX/UI e branding migrando para desenvolvimento: desenho a experiência, uso IA com critério e construo o sistema. Buscando primeira vaga júnior em 2027.",
  "case": "Problema: ... Decisão: ... Resultado: ... O que aprendi: ...",
  "linkedin": "Sou Matheus Braz, profissional de produto (UX/UI e branding) em transição para desenvolvimento de sistemas. Construo projetos web com JavaScript, React e Node, unindo experiência do usuário, IA aplicada e código limpo.",
  "mensagem": "Olá! Vi a vaga e me identifiquei: venho de UX/UI, estou construindo projetos em React/TypeScript e busco minha primeira oportunidade júnior. Posso te mandar meu portfólio?"
 },
 "carreiraExtra": {
  "ingles": [
   [
    "Apresentação",
    "I build web applications with React and TypeScript, and I'm looking for my first junior developer role."
   ],
   [
    "Teu diferencial",
    "My background is UX/UI design, so I care about how the product feels, not only how it works."
   ],
   [
    "Pergunta provável",
    "Tell me about a project you built. — Responde com problema, decisão e resultado."
   ]
  ],
  "contratos": [
   [
    "CLT",
    "Proteção, FGTS, férias e previsibilidade. Comparar pelo pacote anual."
   ],
   [
    "PJ",
    "Valor maior, sem proteção: disciplina com imposto, reserva e nota. Confirmar números com contador."
   ],
   [
    "Freela",
    "Negócio: contrato, entrada, escopo fechado e preço por valor, não por hora solta."
   ],
   [
    "Negociação",
    "Nunca aceita na hora: agradece, pede a proposta por escrito e compara o líquido anual."
   ]
  ]
 }
};
