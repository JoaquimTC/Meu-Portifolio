/* Lógica pura do boneco (sem three.js): qual âncora vale agora, onde ficam os pés e o arco do pulo.
   Todas as medidas estão em px de tela (as de getBoundingClientRect). */

const lerp = (a, b, t) => a + (b - a) * t;
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

/* A seção "chega" quando o topo dela passa de 40% da tela, a mesma regra do lerProgresso da cena. */
export function ancoraAtiva(ancoras, alturaTela) {
  let atual = ancoras[0];
  for (const a of ancoras) if (a.secaoTop <= alturaTela * 0.4) atual = a;
  if (atual && atual.pose === "apontar" && !atual.apontarPara) return { ...atual, pose: "cruzar" };
  return atual;
}

/* Ponto dos pés do boneco. olharX: +1 virado para a direita da tela, -1 para a esquerda, 0 de frente. */
export function escolherPonto(a, movel, alturaTela, larguraTela = Infinity) {
  const escala = movel ? 0.6 : 1;
  const p = pontoNaAncora(a, escala);
  if (p.x >= 40 * escala && p.x <= larguraTela - 40 * escala && a.rect.width >= 220) return p;
  // Sem espaço do lado (celular): em pé em cima do bloco, no canto direito.
  if (a.rect.width >= 220) return { x: a.rect.left + a.rect.width - 40 * escala, y: a.rect.top, escala, olharX: 0, noTitulo: true };
  // Bloco estreito demais: em cima do título da seção.
  if (a.tituloRect) {
    const t = a.tituloRect;
    return { x: t.left + t.width - 40 * escala, y: t.top, escala, olharX: 0, noTitulo: true };
  }
  return p;
}

function pontoNaAncora(a, escala) {
  const r = a.rect;
  switch (a.pose) {
    case "andar": {
      const k = clamp(-a.secaoTop / Math.max(1, a.secaoAltura), 0, 1);
      return { x: lerp(r.left + 40, r.left + r.width - 40, k), y: r.top, escala, olharX: 1 };
    }
    case "encostar":
      return { x: r.left - 34 * escala, y: r.top + r.height, escala, olharX: 1 };
    case "apontar": {
      const alvo = a.apontarPara || r;
      const y = alvo.top + Math.min(alvo.height, 64) + 40 * escala;
      // Alvo na metade direita do bloco: fica do lado de fora, à direita, apontando para a esquerda.
      if (alvo.left + alvo.width / 2 > r.left + r.width / 2) return { x: r.left + r.width + 70 * escala, y, escala, olharX: -1 };
      return { x: alvo.left - 70 * escala, y: alvo.top + Math.min(alvo.height, 64) + 40 * escala, escala, olharX: 1 };
    }
    case "sentar":
      // desktop: em cima da ilustração (lado esquerdo); celular: no canto direito, longe do título centralizado
      return { x: escala < 1 ? r.left + r.width - 60 * escala : r.left + 110 * escala, y: r.top, escala, olharX: 0 };
    default: // acenar, cruzar
      return { x: r.left + r.width * 0.75, y: r.top, escala, olharX: 0 };
  }
}

/* Arco parabólico de "de" até "para". Distâncias longas (pulo pelo menu) somem no meio em vez de voar pela tela. */
export function pulo(de, para, k, alturaTela) {
  k = clamp(k, 0, 1);
  const dist = Math.hypot(para.x - de.x, para.y - de.y);
  const altura = Math.min(120, dist * 0.4);
  const longe = dist > 1.5 * alturaTela;
  return {
    x: lerp(de.x, para.x, k),
    y: lerp(de.y, para.y, k) - altura * 4 * k * (1 - k),
    visivel: !(longe && k > 0.2 && k < 0.8),
  };
}

/* Controla as trocas de âncora. Uma troca normal vira um pulo. Se outra troca chega no meio do pulo
   (rolagem suave do menu passando por várias seções), ele some até a rolagem parar e reaparece no destino. */
export function controlePulo(duracao, calma = 0.3) {
  let indice = -1, anterior = -1, inicio = -Infinity, escondido = false, ultimaTroca = -Infinity;
  return {
    trocar(i, t) {
      if (i === indice) return;
      if (indice === -1) { indice = i; anterior = -1; return; }
      if (escondido || t - inicio < duracao) { escondido = true; anterior = -1; }
      else { anterior = indice; inicio = t; }
      indice = i; ultimaTroca = t;
    },
    estado(t) {
      if (escondido && t - ultimaTroca > calma) escondido = false;
      return { indice, anterior: escondido ? -1 : anterior, k: anterior === -1 ? 1 : (t - inicio) / duracao, escondido };
    },
  };
}
