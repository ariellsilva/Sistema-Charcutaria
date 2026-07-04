# 🥓 Charcutaria Mantovani - Painel de Controle e Gestão de Estoque

Uma aplicação web de alta performance desenvolvida para a gestão integrada e monitoramento em tempo real da **Charcutaria Mantovani**. O sistema centraliza o controle de estoque de embutidos, cura de carnes, fluxo de pedidos de clientes e um módulo inteligente de atendimento via Chatbot.

Construído sob uma arquitetura SPA (Single Page Application) modular utilizando **Vite** para empacotamento ultrarrápido.

---

## ✨ Funcionalidades Principais

* **Painel de Controle Avançado (Dashboard)**: Métricas rápidas de faturamento, itens em maturação/cura e alertas automáticos de estoque crítico ou sem giro.
* **Catálogo e Gestão de Produtos**: Controle granular de estoque com separação de visões (Painel Geral de Usuário e Controle Total do Administrador).
* **Módulo de Pedidos & Clientes**: Fluxo de triagem de vendas, gerenciamento de dados de compradores e histórico de requisições.
* **Chatbot Integrado**: Canal de comunicação automatizado interno para suporte ou consulta rápida de diretrizes do sistema.
* **Arquitetura de Modal Global**: Overlay dinâmico (`modal-overlay`) estruturado nativamente no escopo global para renderização assíncrona de formulários, cadastros e visualizações de dados sem quebra de fluxo.

---

## 🛠️ Tecnologias Utilizadas

* **HTML5 Semântico**: Estruturação limpa utilizando tags estruturais (`<aside>`, `<nav>`, `<header>`, `<main>`).
* **CSS3 Moderno**: Layout baseado em **CSS Grid** e **Flexbox** para o alinhamento responsivo da barra lateral (`sidebar`) e topo adaptável (`topbar`).
* **JavaScript (ES6+ Modules)**: Lógica reativa baseada em módulos injetados assincronamente através de um ponto de entrada único.
* **Vite 8**: Ferramenta de build de última geração para desenvolvimento ágil com Hot Module Replacement (HMR).

---

## 📁 Estrutura do Projeto

```text
├── src/
│   ├── main.js          # Ponto de entrada JavaScript (Gerencia rotas e injeção de páginas)
│   └── style.css        # Estilização global, variáveis de cor, sidebar e modal
├── index.html           # Layout base da aplicação (Sidebar, Topbar e Containers globais)
├── package.json         # Gerenciamento de scripts do ecossistema Vite
└── README.md            # Documentação do sistema
