/* Rolagem tipo apresentação: cada gesto leva à parte seguinte com uma animação suave.
   Partes mais altas que a tela rolam normalmente por dentro antes de passar. */

/* Devolve o scrollY de destino, ou null para deixar a rolagem nativa agir. */
export function alvoDaRolagem(secoes, scrollY, alturaTela, direcao, topo = 64) {
  let i = 0;
  for (let n = 0; n < secoes.length; n++) if (secoes[n].top - topo <= scrollY + 2) i = n;
  const atual = secoes[i];
  if (direcao > 0) {
    if (atual.top + atual.altura > scrollY + alturaTela + 2) return null; // ainda tem conteúdo desta parte abaixo
    return i + 1 < secoes.length ? secoes[i + 1].top - topo : null;
  }
  if (scrollY > atual.top - topo + 2) return null; // ainda tem conteúdo desta parte acima
  return i > 0 ? Math.max(0, secoes[i - 1].top - topo) : null;
}

const suave = t => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

export function iniciarApresentacao({ seletor, topo = 64, duracao = 900 }) {
  const desktop = matchMedia("(min-width: 761px)");
  const reduzido = matchMedia("(prefers-reduced-motion: reduce)");
  let animando = false, quadro = 0, ultimaRoda = 0, travadoAte = 0;

  const ler = () => [...document.querySelectorAll(seletor)].map(el => {
    const r = el.getBoundingClientRect();
    return { top: r.top + scrollY, altura: r.height };
  });

  function irPara(y) {
    cancelAnimationFrame(quadro);
    const de = scrollY, max = document.documentElement.scrollHeight - innerHeight;
    const para = Math.max(0, Math.min(max, y));
    if (reduzido.matches || Math.abs(para - de) < 2) { scrollTo({ top: para, behavior: "instant" }); return; }
    animando = true;
    const t0 = performance.now();
    const passo = agora => {
      const k = Math.min(1, (agora - t0) / duracao);
      scrollTo({ top: de + (para - de) * suave(k), behavior: "instant" });
      if (k < 1) quadro = requestAnimationFrame(passo);
      else { animando = false; travadoAte = performance.now() + 250; }
    };
    quadro = requestAnimationFrame(passo);
  }

  const ativo = () => desktop.matches && !reduzido.matches;

  function mover(direcao, e) {
    const alvo = alvoDaRolagem(ler(), scrollY, innerHeight, direcao, topo);
    if (alvo === null) return false;
    e.preventDefault();
    irPara(alvo);
    return true;
  }

  function aoRolar(e) {
    if (!ativo() || e.ctrlKey || Math.abs(e.deltaY) < Math.abs(e.deltaX)) return;
    const agora = performance.now(), seguido = agora - ultimaRoda < 200;
    ultimaRoda = agora;
    // Durante a animação, e enquanto a inércia do trackpad continuar, um gesto não vira dois.
    if (animando || (seguido && agora < travadoAte + 200)) { e.preventDefault(); if (!animando) travadoAte = agora; return; }
    mover(e.deltaY > 0 ? 1 : -1, e);
  }

  const TECLAS = { ArrowDown: 1, PageDown: 1, " ": 1, ArrowUp: -1, PageUp: -1 };
  function aoTeclar(e) {
    if (!ativo() || e.altKey || e.ctrlKey || e.metaKey) return;
    const alvo = e.target;
    if (alvo.closest && alvo.closest("input, textarea, select, button, [contenteditable]")) return;
    let d = TECLAS[e.key];
    if (e.key === " " && e.shiftKey) d = -1;
    if (!d) return;
    if (animando) { e.preventDefault(); return; }
    mover(d, e);
  }

  function aoClicar(e) {
    const a = e.target.closest && e.target.closest('a[href^="#"]');
    if (!a || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey) return;
    const id = a.getAttribute("href").slice(1);
    const el = id && document.getElementById(id);
    if (!el) return;
    e.preventDefault();
    const offset = desktop.matches ? topo : 120;
    irPara(id === "inicio" ? 0 : el.getBoundingClientRect().top + scrollY - offset);
    history.replaceState(null, "", "#" + id);
    el.setAttribute("tabindex", "-1");
    el.focus({ preventScroll: true });
  }

  window.addEventListener("wheel", aoRolar, { passive: false });
  window.addEventListener("keydown", aoTeclar);
  document.addEventListener("click", aoClicar);
  return () => {
    cancelAnimationFrame(quadro);
    window.removeEventListener("wheel", aoRolar);
    window.removeEventListener("keydown", aoTeclar);
    document.removeEventListener("click", aoClicar);
  };
}
