# Viver Livre – Comunidade Terapêutica

Site estático simples para apresentação institucional da Comunidade Terapêutica **Viver Livre**: missão, pilares de abordagem, atividades recentes e formulário de contato.

## Estrutura
```
SiteMadu/
  index.html        # Página principal (estrutura semântica e seções)
  css/styles.css    # Estilos globais + paleta baseada na logo
  js/main.js        # Menu mobile, validação de formulário, atividades dinâmicas, galeria/lightbox, copiar PIX
  assets/           # Logo e imagens (adicione aqui)
```

## Como editar conteúdo
1. Abra `index.html` e ajuste textos nas seções: Hero, Quem Somos, Nossa Abordagem, Atividades e Contato.
2. Para atualizar a lista de atividades recentes edite o array `atividades` em `js/main.js` (cada item tem: `titulo`, `descricao`, `data` (YYYY-MM-DD) e `tipo`).
3. Adicione imagens (fotos de eventos, antes/depois, horta etc.) em `assets/` e insira com `<img src="assets/minha-imagem.jpg" alt="Descrição da imagem" />`.
4. Para novos pilares, duplique um bloco `.pilar` dentro da grade em `index.html`.
5. Para a galeria, substitua os arquivos `exemplo*.jpg` pelos reais ou ajuste os paths. Mantenha `alt` descritivo e o atributo `data-legenda`.
6. Para alterar a chave PIX edite o conteúdo de `<span class="pix-chave" id="pix-chave" data-chave="..."></span>` na seção Doações.

### Galeria / Lightbox
Cada imagem está dentro de `<figure class="galeria-item">`. O script JS:
- Torna cada item focável (teclado) e abre o lightbox ao clicar ou pressionar Enter/Espaço.
- Permite navegação com setas e fechar com `Esc` ou clique fora.
Para adicionar uma nova imagem basta incluir nova `figure` semelhante:
```
<figure class="galeria-item"><img src="assets/nova.jpg" alt="Descrição" data-legenda="Legenda opcional" /></figure>
```

### Seção de Doações
- Três blocos: PIX, Itens Necessários e Voluntariado.
- Botão "Copiar" usa `navigator.clipboard` (pode não funcionar em contextos inseguros sem HTTPS em alguns navegadores antigos).
- Para listar novos itens adicione `<li>` em `.lista-itens`.

## Personalização rápida
- Paleta: variáveis em `:root` (`--verde-medio`, `--dourado`, etc.).
- Layout: alterar `--largura-max`.
- Botões: classes `.btn.primario` e `.btn.secundario`.
- Gradiente do hero: variável `--gradient-hero`.

## Publicar gratuitamente
- GitHub Pages: suba o repositório e ative Pages (branch main / root).
- Netlify / Vercel: arraste a pasta ou conecte repositório (build: estático).
- Alternativa simples local: abra diretamente `index.html` no navegador.

## Próximos passos sugeridos
- Favicon (`<link rel="icon" href="assets/favicon.png" />`).
- Logo em melhor qualidade (SVG recomendado) – substituir referência quando disponível.
- Meta tags sociais (Open Graph / Twitter) com foto de capa.
- Backend simples para formulário (Formspree, Getform, Netlify Forms, serverless).
- Otimizar imagens (compressão WebP/AVIF) antes de subir.
- Minificar CSS/JS para produção (esbuild / vite) se o projeto crescer.
- Adicionar página "Doações" com instruções (PIX, itens, voluntariado).

## Acessibilidade
- Landmarks semânticos: `header`, `main`, `footer`.
- Pilares e atividades com roles e `aria-live` para atualizações.
- Contraste de botões e links pensado para legibilidade.
- Sempre fornecer `alt` descritivo em imagens futuras.

## Licença
Uso livre para fins institucionais e educativos da comunidade.
