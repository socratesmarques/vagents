# Vagents

Sorteador de agentes de Valorant desenvolvido com HTML, CSS e JavaScript puro.

## Funcionalidades

- Sorteio aleatório por função ou entre todos os agentes cadastrados.
- Evita repetição imediata quando há mais de uma opção.
- Histórico dos últimos dez sorteios armazenados localmente no navegador, com opção de limpar. Quando o armazenamento está indisponível, o histórico funciona apenas durante a sessão.
- Interface responsiva e acessível por teclado.

## Como executar

Clone o repositório e abra o arquivo `index.html` no navegador. Não é necessário instalar dependências.

## Estrutura

- `index.html`: interface.
- `style.css`: identidade visual.
- `script.js`: cadastro de agentes e lógica de sorteio.

A lista de agentes é local e pode ser atualizada no objeto `groups` em `script.js`. Não há sincronização automática com o jogo.

Projeto de fãs independente, sem vínculo com a Riot Games.
