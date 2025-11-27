# Jogo da Velha — Factory Functions & Module Pattern

Um projeto de **Jogo da Velha (Tic-Tac-Toe)** desenvolvido em **HTML, CSS e JavaScript**, aplicando os conceitos de **Funções de Fábrica** e **Padrão de Módulos (IIFE)** para organizar a lógica e minimizar o uso de código global.

---

## Introdução
Este projeto foi criado como parte de um estudo prático de **JavaScript modular**.  
O objetivo é construir um jogo totalmente funcional no navegador, com separação clara de responsabilidades entre **tabuleiro, jogadores, controle de jogo e interface**.

---

## Funcionalidades
- Tabuleiro renderizado dinamicamente no navegador.
- Jogadores com nomes personalizados e marcas (`X` e `O`).
- Alternância automática de turnos.
- Lógica de vitória (3 em linha) e empate.
- Bloqueio de jogadas em células já ocupadas.
- Botões para iniciar e reiniciar o jogo.
- Exibição de mensagens de status (vez do jogador, vitória ou empate).

---

## Tecnologias utilizadas
- **HTML5** → Estrutura da aplicação.  
- **CSS3** → Estilização e layout responsivo.  
- **JavaScript (ES6+)** → Lógica do jogo com Factory Functions e Module Pattern.  

---

## Estrutura do projeto
tic-tac-toe/ 
│── index.html # Estrutura principal do jogo 
│── style.css # Estilos e layout 
│── script.js # Lógica modular (factories e IIFE) 
│── README.md # Documentação do projeto