# Print do Gestão Hut no card do projeto (design curto)

**Intenção:** o card do projeto mostra hoje uma ilustração genérica em SVG. O usuário quer uma imagem real do Gestão Hut para quem visita (e a banca) ver o projeto.

**Objetivos:** print da tela principal (indicadores + gráfico) no lugar da ilustração `<Dashboard/>` dentro de `.projeto-figura`; mesma moldura escura e cantos arredondados; arquivo webp leve em `public/`; o boneco continua sentado no card (`data-boneco="sentar"`).

**Não-objetivos:** nenhum link nem demo do Gestão Hut (decisão anterior por causa de direitos da Pizza Hut). O SVG animado do hero não muda. Sem texto alternativo descritivo (o usuário dispensou); a imagem fica decorativa (`alt=""`).

**Anti-objetivo:** logo ou nome "Pizza Hut" visível no print.

**Abordagens:**
1. Print do projeto local (`/home/jojoca/Pizza hut /`, servido localmente e capturado com Playwright), com a marca recortada ou coberta. **Escolhida:** imagem real, mas controlada.
2. Imagem fornecida pelo usuário. Descartada: ele preferiu que eu fizesse.
3. Melhorar a ilustração SVG. Descartada: não é o que ele pediu (quer o projeto de verdade).

**Fica com quem constrói:** resolução e recorte exatos, como esconder a marca (recorte ou tarja no próprio estilo da tela), ajuste de CSS para a imagem ocupar a figura.
