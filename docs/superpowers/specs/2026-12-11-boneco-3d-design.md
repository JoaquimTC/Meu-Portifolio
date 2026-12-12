# Boneco 3D do Joaquim — design

Data: 2026-12-11

## Por quê
O campo de colunas 3D ficou bonito, mas parece "jogado": é uma demo técnica sem ninguém nela. Um mini Joaquim estilizado dá presença à cena e liga o 3D à pessoa do portfólio. O público são recrutadores, então ele precisa ser charmoso sem parecer brinquedo nem atrapalhar a leitura.

## Objetivos
- Um boneco estilizado (não um retrato fiel) que lembre o Joaquim.
- Ele interage com o conteúdo de cada seção (abordagem **B**, escolhida pelo usuário).
- Ele se move junto com a rolagem e nunca fica congelado.

## Fora do escopo / o que seria fracasso
- Cobrir texto ou botões, ou bloquear cliques.
- Logo ou nome de empresa real no boneco (no lugar do logo da TechX entra só um "X" azul genérico).
- Derrubar o desempenho: hoje a página roda a 60fps no Intel UHD 620 e precisa continuar assim.
- Modelo externo, arquivo .glb ou dependência nova. O boneco é feito em código com three.js, que já está no projeto.

## Aparência (referência: foto1_fundo_escuro.jpg)
- Proporção chibi: cabeça grande e corpo curto, com formas arredondadas.
- Cabelo cacheado curto, mais volumoso em cima, feito de um aglomerado de esferas escuras.
- Pele em tom quente. Rosto mínimo: dois olhos escuros e sobrancelhas retas, com expressão séria e tranquila.
- Camiseta preta larga com um "X" azul (#6FA8E8) no peito. Calça escura e tênis.
- Relógio prateado e metálico no pulso esquerdo.
- Cordão branco no pescoço com crachá azul.
- O azul é o único ponto de cor da cena.
- Pose de descanso: **braços cruzados**, igual à foto.

## Comportamento por seção (abordagem B)
| Seção | Onde ele está | O que faz |
|---|---|---|
| Início | em cima das colunas, à direita (no campo 3D) | acena ao carregar e depois cruza os braços |
| Trajetória | em cima dos três cards | caminha da esquerda para a direita conforme a rolagem avança na seção |
| Projeto | sentado na borda de cima do card do projeto | pernas balançando, olha para o mouse |
| Habilidades | ao lado do accordion | aponta para o item aberto |
| Sobre | encostado na borda da foto | braços cruzados |
| Contato | ao lado do botão de e-mail | aponta para o botão |

Entre seções, ele vai de um ponto ao outro com um pulo em arco (rápido, uns 0,6s). Parado, ele respira levemente e a cabeça segue o mouse.

## Decisões técnicas (minhas, para o usuário conferir)
- **Canvas próprio por cima da página** (`position: fixed`, `pointer-events: none`, z-index acima do conteúdo). O canvas das colunas fica atrás da página, então não daria para ele sentar *em cima* de um card. O canvas novo é transparente e só desenha o boneco.
- **Câmera ortográfica em pixels de tela**: o boneco é posicionado pelo `getBoundingClientRect()` de âncoras no HTML (`data-boneco="sentar"` etc.), então acompanha os cards em qualquer tamanho de tela. No Início, a âncora é calculada projetando o topo de uma coluna do campo 3D na tela.
- Arquivo novo `src/boneco3d.js`, carregado com import dinâmico (igual ao `cena3d.js`). Poses e animações feitas por código, girando as juntas (sem esqueleto importado).
- Materiais com o mesmo acabamento da cena (`MeshPhysicalMaterial` com clearcoat), iluminação própria e simples, sem sombras.
- **Celular**: o boneco fica com cerca de 60% do tamanho. Se a âncora não couber (card estreito), ele fica em pé em cima do título da seção.
- **Reduzir movimento**: sem pulos nem caminhada. Ele aparece já na pose da seção, de braços cruzados, e troca de posição sem animação.
- Some quando a aba fica oculta, igual à cena atual.

## Abordagens consideradas
- **A**: andar nas colunas na faixa de baixo da tela. Simples, mas deixa o boneco como figurante.
- **B** (escolhida): interagir com os cards. Tem mais personalidade e exige o canvas por cima e o sistema de âncoras.
- **C**: companheiro de canto. Discreto demais para resolver o "vazio".

## Fica a critério de quem constrói
- Proporções exatas, cores finais dentro dessa direção e o tempo das animações.
- O ponto exato de cada âncora em cada card.

## Antes de mexer
Cópia temporária fora do projeto (scratchpad); apagar quando a mudança estiver funcionando. Nada de pastas de backup dentro de portfolio-projetos.
