# { ADS } — Sistema de Ensino Completo

Sistema pessoal de estudo de **Análise e Desenvolvimento de Sistemas**, reconstruído
em código aberto a partir do sistema do chat. Sem build, sem dependência:
abre o `index.html` e funciona.

> **Aviso honesto:** esta é a reconstrução completa e funcional do sistema em
> código teu. O progresso fica salvo no **localStorage do navegador** onde tu
> abrir — não sincroniza com o sistema do chat. Limpar dados do navegador apaga
> o progresso daqui.

## O que tem dentro

- **32 matérias e 267 aulas riscáveis** (255 na trilha principal + 12 optativas),
  matérias → unidades → aulas, busca, filtros e anotações por aula
- **Grade da faculdade**: 1º ao 5º semestre + optativas (28 disciplinas),
  ligadas às matérias equivalentes, um progresso só
- **Revisão automática** em 1, 7 e 30 dias + fila "preciso revisar"
- **Prática**: 13 desafios com tentativa salva, dica, solução e autoavaliação
- **3 simulados** com gabarito comentado, nota e histórico salvos
- **Projetos de portfólio** com checklist + Projeto Final Integrador (TCC)
- **Carreira**: controle de candidaturas por etapa, kit editável
  (headline, resumo, case, LinkedIn, mensagem), inglês de entrevista,
  CLT x PJ x freela e negociação
- **Conhecimento extra** com mini-lições e glossário pesquisável
- Splash `{ ADS }`, tema claro/escuro salvo, relógio, cronômetro de estudo,
  ritmo diário (1h/2h/3h+) e sequência de dias

Meta honesta: **júnior forte e empregável em 2027**, juntando UX/UI + IA + ADS.
Sem promessa de vaga garantida — constância e prova.

## Como abrir

- **No computador:** baixa/clona o repositório e abre `index.html` no navegador.
- **No celular:** abre o arquivo pelo navegador (ou publica via GitHub Pages
  se um dia o repositório virar público).

## Estrutura (ordem para estudar o código nas férias)

| Arquivo | O que é |
|---|---|
| `index.html` | Estrutura da página: splash, topo, navegação |
| `css/estilo.css` | Identidade blueprint/código, temas, responsivo |
| `js/dados.js` | Todo o conteúdo: matérias, aulas, grade, desafios… |
| `js/app.js` | Comportamento: estado, telas, revisão, simulados… |
| `exercicios/aula-01.js` | Aula 1 comentada com exercícios |
| `exercicios/aula-02.js` | Aula 2 comentada com exercícios |

Roteiro de leitura: `index.html` → `css/estilo.css` → `js/dados.js` (só o começo)
→ `js/app.js` seção por seção, mexendo e quebrando sem medo: o Git guarda tudo.

## Regras do jogo

- 20% aula, 80% código. IA é dica e revisão, nunca copiar sem refazer.
- Aula "roteiro" entra completa quando tu chegar nela, com o zezinho.
- Correção profunda de exercício/desafio: pede no chat.
