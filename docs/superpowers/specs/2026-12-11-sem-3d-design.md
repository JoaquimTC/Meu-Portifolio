# Portfólio sem o fundo 3D: design

Data: 2026-12-11

## Por quê
O campo de colunas 3D atrás do conteúdo parece um "adesivo no vidro do carro", com movimento solto por trás dos cards, e incomoda o usuário. Ele quer o portfólio apresentando ele, parte por parte, com mais destaque para o projeto e para quem ele é.

## O que sai
- O fundo 3D de colunas (`src/cena3d.js` e o componente `Cena`). Ele fica **guardado** em `/home/jojoca/arquivo-portfolio/fundo-3d-colunas/` (o arquivo, mais um README de como religar), fora do projeto.
- O indicador "Role para baixo" do Início.

## O que fica
- O boneco 3D, do jeito que está (aparência e poses).
- O fundo de grade.
- O conteúdo da Trajetória, o projeto Gestão Hut e a faixa Curso/Universidade/Liga/Cidade.

## O que muda
1. **Início**: no lado direito entra o painel do Gestão Hut, grande e animado. É o mesmo desenho da ilustração atual, só que maior. As barras sobem ao carregar e a 6ª barra acende em branco. O boneco fica em pé em cima do painel, acena e cruza os braços. Decisão minha, porque o usuário deixou em aberto.
2. **Rolagem tipo apresentação (desktop)**: um gesto de roda do mouse, as setas, PageUp/PageDown ou espaço levam para a parte seguinte ou anterior, com animação suave (~0,9s, ease). Não há parada no meio de uma parte. Uma parte mais alta que a tela rola normal por dentro e só passa para a próxima ao chegar no fim dela. No **celular** a rolagem segue normal. Com "reduzir movimento", a troca é instantânea. Menu e trilho lateral usam a mesma animação.
3. **Fonte maior**: títulos, textos e cards cerca de 15–20% maiores. Cada parte ocupa uma tela.
4. **Habilidades em terminal Linux**: uma janela de terminal (barra com 3 bolinhas e título `joaquim@portfolio: ~`). Comandos digitados como `ls habilidades/`, cada grupo listado, e uma linha de ícones das tecnologias (React, Python, JavaScript, HTML, CSS, mais as que já estão na lista). Ícones em SVG inline, monocromáticos (cinza claro), sem pacote novo. O texto aparece digitado quando a parte entra na tela, e é instantâneo com "reduzir movimento". O conteúdo continua legível como texto, por acessibilidade.
5. **Sobre**: a foto nova de braços cruzados (`foto1_fundo_escuro.jpg`) entra grande, ao lado do texto. O fundo azul-escuro da foto se dissolve no preto da página com máscara em gradiente, como se ele estivesse no ambiente. Vai convertida para webp, com no máximo ~200 KB. O boneco continua encostado nela.

## Fora do escopo / o que seria fracasso
- Rolagem travada no celular.
- Pular conteúdo: em parte alta, o visitante precisa conseguir ler tudo antes de passar.
- Números ou porcentagens inventados nas habilidades.
- Pacote novo no package.json.

## Abordagens da rolagem
- (a) Tipo apresentação: **escolhida pelo usuário**.
- (b) Rolagem livre, com animação só nos botões e no menu.
