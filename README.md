# Vitrine Interativa de Carros Esportivos (Vanilla JS)

Componente visual em formato de carrossel fullscreen desenvolvido com **HTML5, CSS3 moderno e JavaScript puro (sem frameworks)**, destacando cinco superesportivos com identidade de cor própria e transição automática reiniciável.

## Principais Recursos

- Slider interativo com **5 veículos** (BMW M3 Competition, Ferrari SF90 Spider, Lamborghini Aventador, Maserati GranTurismo e Porsche 718 Roadster)
- Troca automática de slides a cada 3 segundos (`setInterval`) com reinício inteligente do temporizador ao clicar nos botões de navegação
- Estilização moderna com variáveis CSS (`--background`), tipografia fluida com `clamp()` e ícones Font Awesome
- Zero dependências de build ou frameworks JavaScript

## Tecnologias Utilizadas

- HTML5
- CSS3 (`clamp()`, Custom Properties, posicionamento absoluto)
- JavaScript puro (ES6+, manipulação de DOM)
- Font Awesome e Google Fonts (`Lobster Two`)

## Como Executar

1. Clone o repositório:
   ```bash
   git clone https://github.com/gabrielkayatt/vitrine-carros-esportivos-js.git
   ```
2. Abra o arquivo `index.html` diretamente no navegador (ou utilize o *Live Server* do VS Code).

## Estrutura do Projeto

```text
banner-carro/
├── css/
│   └── style.css    # Layout fullscreen, cores dinâmicas e tipografia fluida
├── img/             # Imagens e logotipos dos veículos
├── js/
│   └── script.js    # Controle de navegação e temporizador automático
└── index.html       # Estrutura HTML da vitrine
```

## Licença

Projeto desenvolvido para fins de estudo e portfólio.
