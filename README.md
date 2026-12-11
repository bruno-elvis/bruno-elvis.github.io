# Portfólio, Bruno Elvis Pereira Silva

Portfólio profissional estático construído apenas com **HTML5, CSS3 e JavaScript
moderno (ES6+)**, sem frameworks, bibliotecas ou etapa de build. Pronto para
publicação direta no **GitHub Pages**.

Disponível em **português** (`index.html`) e **inglês** (`en.html`), com seletor
de idioma na barra de navegação e links `hreflang` entre as versões.

## Estrutura

```text
portfolio-site/
├── index.html              # Versão em português (pt-BR, HTML semântico)
├── en.html                 # Versão em inglês (EN)
├── styles.css              # Design system em tokens CSS + componentes
├── script.js               # Aprimoramento progressivo (menu, scrollspy, animações)
├── README.md
└── assets/
    └── img/
        ├── foto-perfil.jpg     # Versão otimizada da fotografia de perfil
        ├── foto_perfil.gif     # Fotografia original (preservada)
        └── favicon.png
```

## Como executar localmente

Basta abrir `index.html` no navegador, ou servir a pasta com qualquer servidor
estático:

```bash
python3 -m http.server 8080
# http://localhost:8080
```

## Publicação no GitHub Pages

1. Crie um repositório (por exemplo `bruno-elvis.github.io` ou
   `portfolio`) e faça upload do **conteúdo desta pasta** para a raiz do
   repositório (o `index.html` deve ficar na raiz).
2. Em **Settings → Pages**, selecione a branch (ex.: `main`) e a pasta `/ (root)`.
3. Salve e aguarde: o site ficará disponível em
   `https://<usuario>.github.io/<repositorio>/`.

Todos os caminhos são relativos, portanto o site funciona tanto em domínio
raiz quanto em subdiretório do `github.io`.

## Características

- Design responsivo mobile-first (breakpoints em ~820px).
- Paleta vermelho + grafite sobre fundo claro, centralizada em variáveis CSS.
- Acessibilidade: HTML semântico, skip link, foco visível, `aria-current` na
  navegação, alt texts, contraste AA e respeito a `prefers-reduced-motion`.
- SEO e compartilhamento social: title, meta description, Open Graph e
  Twitter Card.
- Sem dependências externas: fontes de sistema, ícones SVG inline, sem CDN.