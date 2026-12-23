# { ADS } — Sistema de Ensino (versão de estudo)

Sistema pessoal de estudo de **Análise e Desenvolvimento de Sistemas**: matérias, aulas riscáveis, fila de revisão, busca, tema claro/escuro e progresso salvo no navegador.

> **Transparência:** esta é uma **versão de estudo standalone** (um arquivo HTML só, sem servidor), feita para subir no GitHub e estudar o código. Não é o código exato do sistema hospedado completo (aquele tem servidor e banco de dados). O progresso aqui fica salvo no `localStorage` do navegador/aparelho onde você abrir.

## O que tem aqui

| Arquivo | O que é |
|---|---|
| `index.html` | A página inteira: estrutura (HTML), visual (CSS) e comportamento (JavaScript), tudo comentado por seções |
| `exercicios/aula-01.js` | Aula 1: o que é um programa, variável e `console.log`, com exercícios e gabarito comentado |
| `exercicios/aula-02.js` | Aula 2: tipos, operadores e decisão com `if/else`, com exercícios e gabarito comentado |
| `LEIA-ME.txt` | Passo a passo curto de upload |
| `.gitignore` | Arquivos que o Git deve ignorar |

Na página: splash `{ ADS }` limpa com porcentagem (~1,4s, pulável no toque), relógio no topo, tema claro/escuro salvo, 12 matérias com aulas riscáveis, progresso geral salvo, busca e fila de revisão. Responsivo, pensado para o celular.

## Como subir no GitHub (passo a passo para leigo)

1. Entre em [github.com](https://github.com) e faça login.
2. Clique no **+** no canto superior direito → **New repository**.
3. Em **Repository name**, escreva algo como `sistema-ensino-ads`.
4. Deixe **Public** (ou Private, se preferir; o GitHub Pages gratuito funciona em repositório público).
5. **Não** marque "Add a README file" (você já tem um aqui).
6. Clique em **Create repository**.
7. Na página do repositório vazio, clique em **uploading an existing file** (ou **Add file → Upload files**).
8. Arraste os arquivos desta pasta: `index.html`, `README.md`, `LEIA-ME.txt`, `.gitignore` e a pasta `exercicios`.
9. Em **Commit changes**, clique no botão verde **Commit changes**.
10. Pronto: seu código está no GitHub. 🎉

## Como ativar o GitHub Pages (site no ar, grátis)

1. No repositório, clique em **Settings** (engrenagem).
2. No menu da esquerda, clique em **Pages**.
3. Em **Branch**, escolha `main` e a pasta `/ (root)`. Clique em **Save**.
4. Espere 1–2 minutos e atualize a página: vai aparecer o link do seu site, algo como `https://seu-usuario.github.io/sistema-ensino-ads/`.
5. Abra o link no celular e salve na tela inicial, se quiser.

## Como estudar o código nas férias (ordem sugerida)

Não tente ler tudo de uma vez. Um bloco por dia, mexendo e rodando:

1. **Aula 01** (`exercicios/aula-01.js`) — rode, complete os exercícios, só depois olhe o gabarito.
2. **Aula 02** (`exercicios/aula-02.js`) — idem. Teste todos os caminhos do `if`.
3. **HTML do `index.html`** — a estrutura: splash, topo, painéis, matérias.
4. **CSS do `index.html`** — variáveis de tema claro/escuro, grade blueprint, responsivo sem rolagem lateral.
5. **JavaScript do `index.html`**, nesta ordem:
   - A) tema salvo no `localStorage`
   - B) splash com porcentagem
   - C) relógio
   - D) dados das matérias (lista de objetos)
   - E) progresso salvo (`Set`, `JSON.stringify/parse`)
   - F) montar a tela, busca e revisão
6. **Desafios depois de ler** (um por vez, commitando cada um):
   - Fazer a busca ignorar acentos (dica: `normalize('NFD')`).
   - Adicionar uma matéria nova na lista `MATERIAS`.
   - Mudar a cor de destaque (`--accent`) nos dois temas.
   - Mostrar a data junto do relógio.
   - Botão "zerar progresso" com confirmação.

Regra de estudo: **80% código, 20% leitura**. Leu um trecho? Muda um valor, roda, vê o que quebra, conserta. É assim que fixa.

## Rodar os exercícios

- Com Node.js instalado: `node exercicios/aula-01.js`
- Sem instalar nada: abra o `index.html` no navegador, aperte **F12 → Console** e cole o código do exercício.

## Meta

Júnior forte e empregável em 2027, juntando **UX + IA + ADS**: desenhar a experiência, usar IA com critério e construir o sistema. Sem promessa mágica: constância e projeto real.
