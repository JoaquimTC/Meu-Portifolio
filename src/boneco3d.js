import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { ancoraAtiva, escolherPonto, pulo, controlePulo } from "./boneco-logica.js";

/* Mini Joaquim estilizado. Unidades: ~2 de altura, pés em y=0, de frente para +z (a câmera).
   O lado esquerdo dele fica em +x (direita da tela). */

const AZUL = 0x6fa8e8;
const PX_POR_UNIDADE = 62; // ~124px de altura no desktop

const lerp = (a, b, t) => a + (b - a) * t;

function materiais() {
  const fis = (cor, extra = {}) => new THREE.MeshPhysicalMaterial({ color: cor, roughness: 0.55, clearcoat: 0.6, clearcoatRoughness: 0.3, ...extra });
  return {
    pele: fis(0xc68a62, { roughness: 0.6, clearcoat: 0.3 }),
    cabelo: fis(0x17110d, { roughness: 0.75, clearcoat: 0.15 }),
    camisa: fis(0x141416, { roughness: 0.8, clearcoat: 0.25 }),
    calca: fis(0x1d1d22, { roughness: 0.7, clearcoat: 0.3 }),
    tenis: fis(0xe9e9e9, { roughness: 0.4 }),
    azul: fis(AZUL, { roughness: 0.35, emissive: AZUL, emissiveIntensity: 0.25 }),
    branco: fis(0xf4f4f4, { roughness: 0.5 }),
    prata: new THREE.MeshStandardMaterial({ color: 0xd8dade, metalness: 1, roughness: 0.25 }),
    olho: new THREE.MeshStandardMaterial({ color: 0x0a0a0a, roughness: 0.2 }),
  };
}

export function criarBoneco() {
  const M = materiais();
  const geos = [];
  const g = geo => (geos.push(geo), geo);
  const malha = (geo, mat, x = 0, y = 0, z = 0) => { const m = new THREE.Mesh(g(geo), mat); m.position.set(x, y, z); return m; };
  const junta = (pai, x, y, z, ordem = "XYZ") => { const j = new THREE.Group(); j.position.set(x, y, z); j.rotation.order = ordem; pai.add(j); return j; };

  const grupo = new THREE.Group();   // posição na tela + virar o corpo
  const corpo = new THREE.Group();   // desce ao sentar
  grupo.add(corpo);

  // Pernas (pivô no quadril)
  const pernas = [];
  for (const lado of [1, -1]) {
    const p = junta(corpo, lado * 0.15, 0.58, 0);
    p.add(malha(new THREE.CapsuleGeometry(0.13, 0.3, 4, 10), M.calca, 0, -0.24, 0));
    p.add(malha(new RoundedBoxGeometry(0.24, 0.14, 0.36, 2, 0.06), M.tenis, 0, -0.52, 0.05));
    pernas.push(p);
  }
  const [pernaE, pernaD] = pernas;

  // Tronco (pivô na cintura)
  const tronco = junta(corpo, 0, 0.56, 0);
  tronco.add(malha(new RoundedBoxGeometry(0.72, 0.66, 0.42, 3, 0.14), M.camisa, 0, 0.32, 0));
  // X azul no peito (só a forma, sem marca)
  for (const s of [1, -1]) {
    const barra = malha(new RoundedBoxGeometry(0.05, 0.22, 0.02, 1, 0.01), M.azul, -0.1, 0.44, 0.215);
    barra.rotation.z = s * 0.62;
    tronco.add(barra);
  }
  // Cordão em V e crachá
  const cordao = new THREE.CatmullRomCurve3([new THREE.Vector3(-0.17, 0.66, 0.05), new THREE.Vector3(-0.12, 0.5, 0.22), new THREE.Vector3(0.03, 0.2, 0.23), new THREE.Vector3(0.12, 0.5, 0.22), new THREE.Vector3(0.17, 0.66, 0.05)]);
  tronco.add(malha(new THREE.TubeGeometry(cordao, 24, 0.016, 5, false), M.branco));
  tronco.add(malha(new RoundedBoxGeometry(0.13, 0.17, 0.025, 1, 0.015), M.azul, 0.03, 0.1, 0.235));

  // Braços (pivô no ombro) e antebraços (pivô no cotovelo, ordem YXZ: dobra e depois gira)
  const bracos = {}, antebracos = {};
  for (const [nome, lado] of [["E", 1], ["D", -1]]) {
    const b = junta(tronco, lado * 0.4, 0.56, 0, "YXZ");
    b.add(malha(new THREE.SphereGeometry(0.15, 14, 10), M.camisa, 0, -0.04, 0));
    b.add(malha(new THREE.CylinderGeometry(0.135, 0.125, 0.16, 12), M.camisa, 0, -0.12, 0));
    b.add(malha(new THREE.CapsuleGeometry(0.085, 0.14, 4, 10), M.pele, 0, -0.24, 0));
    const a = junta(b, 0, -0.33, 0, "YXZ");
    a.add(malha(new THREE.CapsuleGeometry(0.08, 0.2, 4, 10), M.pele, 0, -0.14, 0));
    a.add(malha(new THREE.SphereGeometry(0.095, 12, 10), M.pele, 0, -0.3, 0));
    if (nome === "E") { const relogio = malha(new THREE.TorusGeometry(0.088, 0.032, 8, 18), M.prata, 0, -0.2, 0); relogio.rotation.x = Math.PI / 2; a.add(relogio); }
    bracos[nome] = b; antebracos[nome] = a;
  }

  // Cabeça (pivô no pescoço)
  const cabeca = junta(tronco, 0, 0.66, 0, "YXZ");
  cabeca.add(malha(new THREE.CylinderGeometry(0.1, 0.11, 0.12, 10), M.pele, 0, 0.02, 0));
  cabeca.add(malha(new THREE.SphereGeometry(0.44, 28, 20), M.pele, 0, 0.42, 0));
  for (const lado of [1, -1]) {
    cabeca.add(malha(new THREE.SphereGeometry(0.045, 12, 10), M.olho, lado * 0.15, 0.42, 0.405));
    const sob = malha(new RoundedBoxGeometry(0.15, 0.035, 0.03, 1, 0.012), M.cabelo, lado * 0.15, 0.53, 0.4);
    sob.rotation.x = -0.35;
    cabeca.add(sob);
    cabeca.add(malha(new THREE.SphereGeometry(0.07, 10, 8), M.pele, lado * 0.44, 0.4, 0)); // orelha
  }
  // Cabelo cacheado: cachos densos no topo e laterais, mais volume em cima
  const cacho = g(new THREE.IcosahedronGeometry(0.13, 1));
  const cabelo = new THREE.InstancedMesh(cacho, M.cabelo, 34);
  const mm = new THREE.Matrix4(), q = new THREE.Quaternion(), v = new THREE.Vector3(), s = new THREE.Vector3();
  let n = 0, semente = 7;
  const rnd = () => (semente = (semente * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < 34; i++) {
    const phi = Math.acos(lerp(1, 0.05, Math.pow(i / 33, 0.85)));  // do topo até a linha da testa
    const theta = i * 2.399 + rnd() * 0.5;
    const frente = Math.cos(theta) > 0.55 && phi > 0.95;           // deixa a testa livre
    if (frente) continue;
    const r = 0.44 + (phi < 0.8 ? 0.06 : 0.02);
    v.set(Math.sin(phi) * Math.sin(theta) * r, 0.42 + Math.cos(phi) * r + 0.03, Math.sin(phi) * Math.cos(theta) * r);
    const k = 0.85 + rnd() * 0.45;
    s.set(k, k, k);
    cabelo.setMatrixAt(n++, mm.compose(v, q.setFromEuler(new THREE.Euler(rnd() * 3, rnd() * 3, 0)), s));
  }
  cabelo.count = n;
  cabeca.add(cabelo);

  grupo.traverse(o => { if (o.isMesh) o.castShadow = false; });

  /* Poses: ângulos alvo de cada junta. Valores em radianos. */
  const J = { pernaE, pernaD, tronco, cabeca, bracoE: bracos.E, bracoD: bracos.D, antebracoE: antebracos.E, antebracoD: antebracos.D };
  const CRUZAR = {
    bracoE: [-0.75, 0, -0.05], antebracoE: [-1.2, -1.45, 0],
    bracoD: [-0.65, 0, 0.05], antebracoD: [-1.3, 1.45, 0],
  };
  function alvoDaPose(pose, t) {
    const sw = Math.sin(t * 7), alvo = { corpoY: 0, troncoInc: 0 };
    switch (pose) {
      case "acenar":
        return { ...alvo, bracoE: [0.05, 0, 0.12], antebracoE: [-0.15, 0, 0], bracoD: [0, 0, -2.55], antebracoD: [0, 0, -0.35 + 0.4 * Math.sin(t * 8)] };
      case "andar":
        return { ...alvo, corpoY: Math.abs(sw) * 0.06, pernaE: [sw * 0.6, 0, 0], pernaD: [-sw * 0.6, 0, 0], bracoE: [-sw * 0.5, 0, 0.12], antebracoE: [-0.4, 0, 0], bracoD: [sw * 0.5, 0, -0.12], antebracoD: [-0.4, 0, 0] };
      case "sentar":
        return { ...alvo, corpoY: -0.56, troncoInc: 0.08, pernaE: [-0.35 + 0.28 * Math.sin(t * 2.2), 0, 0.05], pernaD: [-0.35 + 0.28 * Math.sin(t * 2.2 + 2), 0, -0.05], bracoE: [0.15, 0, 0.45], antebracoE: [-0.2, 0, 0], bracoD: [0.15, 0, -0.45], antebracoD: [-0.2, 0, 0] };
      case "apontarEsq":
        return { ...alvo, bracoD: [0, 0, -1.45], antebracoD: [0, 0, -0.05], bracoE: [0.05, 0, 0.12], antebracoE: [-0.15, 0, 0] };
      case "apontar":
        return { ...alvo, bracoE: [0, 0, 1.45], antebracoE: [0, 0, 0.05], bracoD: [0.05, 0, -0.12], antebracoD: [-0.15, 0, 0] };
      case "encostar":
        return { ...alvo, ...CRUZAR, troncoZ: -0.12, pernaE: [0, 0, 0.1], pernaD: [0, 0, 0.18] };
      default: // cruzar
        return { ...alvo, ...CRUZAR };
    }
  }

  const ultimoT = { v: null };
  function aplicarPose(pose, t, olhar = { x: 0, y: 0 }, instantaneo = false) {
    const dt = ultimoT.v === null ? 1 : Math.max(0, Math.min(0.1, t - ultimoT.v));
    ultimoT.v = t;
    const f = instantaneo ? 1 : 1 - Math.pow(0.0001, dt);
    const a = alvoDaPose(pose, t);
    for (const nome of ["pernaE", "pernaD", "bracoE", "bracoD", "antebracoE", "antebracoD"]) {
      const [x, y, z] = a[nome] || [0, 0, 0];
      const r = J[nome].rotation;
      r.x += (x - r.x) * f; r.y += (y - r.y) * f; r.z += (z - r.z) * f;
    }
    corpo.position.y += (a.corpoY - corpo.position.y) * f;
    tronco.rotation.x += (a.troncoInc - tronco.rotation.x) * f;
    tronco.rotation.z += ((a.troncoZ || 0) - tronco.rotation.z) * f;
    tronco.scale.y = 1 + 0.015 * Math.sin(t * 2);   // respiração
    const cx = Math.max(-0.4, Math.min(0.4, olhar.x * 0.5)), cy = Math.max(-0.3, Math.min(0.3, olhar.y * 0.3));
    cabeca.rotation.y += (cx - cabeca.rotation.y) * f;
    cabeca.rotation.x += (cy - cabeca.rotation.x) * f;
  }

  function dispose() {
    geos.forEach(x => x.dispose());
    Object.values(M).forEach(m => m.dispose());
  }

  return { grupo, aplicarPose, dispose };
}

/* Canvas transparente por cima da página. Câmera ortográfica em px de tela: (x, -y) = ponto da tela. */
export function iniciarBoneco(canvas, { lerAncoras, pontoCena, reduzido, movel }) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;

  const cena = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  const ambiente = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  cena.environment = ambiente;
  cena.environmentIntensity = 0.7;
  const luz = new THREE.DirectionalLight(0xffffff, 2.2);
  luz.position.set(2, 4, 5);
  cena.add(luz, new THREE.HemisphereLight(0xffffff, 0x222222, 0.6));

  const camera = new THREE.OrthographicCamera(0, 1, 0, -1, -2000, 2000);
  const boneco = criarBoneco();
  cena.add(boneco.grupo);

  const mouse = { x: 0, y: 0 };
  let largura = 0, altura = 0, t = 0, ultimo = performance.now(), quadro = 0, vivo = true;
  let indice = -1, inicioAceno = 0, espera = 0;
  const DURACAO_ACENO = 2.6;
  const trocas = controlePulo(0.6);

  function medir() {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    if (w === largura && h === altura) return;
    largura = w; altura = h;
    renderer.setSize(w, h, false);
    camera.right = w; camera.bottom = -h;
    camera.updateProjectionMatrix();
  }

  function pontoDe(a) {
    if (a.pose === "acenar" && pontoCena) {
      const p = pontoCena();
      return p ? { x: p.x, y: p.y, escala: movel ? 0.6 : 1, olharX: 0 } : null;
    }
    return escolherPonto(a, movel, altura, largura);
  }

  function atualizar(instantaneo) {
    const ancoras = lerAncoras();
    if (!ancoras.length) { boneco.grupo.visible = false; return; }
    const ativa = ancoraAtiva(ancoras, altura);
    const i = ancoras.findIndex(a => a.rect === ativa.rect);
    if (i !== indice) {
      indice = i;
      if (!reduzido) trocas.trocar(i, t);
      if (ativa.pose === "acenar") inicioAceno = t;
    }
    const { anterior, k, escondido } = reduzido ? { anterior: -1, k: 1, escondido: false } : trocas.estado(t);
    const para = pontoDe(ativa);
    if (!para) { boneco.grupo.visible = false; return; }

    let pos = para, pose = ativa.pose, visivel = true;
    if (pose === "acenar" && (reduzido || t - inicioAceno > DURACAO_ACENO)) pose = "cruzar";
    if (para.noTitulo && pose !== "andar") pose = "cruzar";
    if (pose === "apontar" && para.olharX < 0) pose = "apontarEsq";
    if (reduzido && pose !== "cruzar" && pose !== "sentar") pose = "cruzar";
    if (escondido) visivel = false;
    else if (k < 1 && anterior >= 0) {
      const de = pontoDe(ancoras[anterior]) || para;
      const p = pulo(de, para, k, altura);
      pos = { ...para, x: p.x, y: p.y, escala: lerp(de.escala, para.escala, k) };
      visivel = p.visivel;
      pose = "andar";
    }

    const g = boneco.grupo;
    g.visible = visivel;
    g.position.set(pos.x, -pos.y, 0);
    g.scale.setScalar(PX_POR_UNIDADE * pos.escala);
    const giro = pose === "andar" ? 0.35 + 0.6 * (pos.olharX || 0) : pose === "apontarEsq" ? -0.35 : 0.35;
    g.rotation.y += (giro - g.rotation.y) * (instantaneo ? 1 : 0.12);
    boneco.aplicarPose(pose, t, reduzido ? { x: 0, y: 0 } : mouse, instantaneo);
  }

  function loop(agora) {
    if (!vivo) return;
    quadro = requestAnimationFrame(loop);
    t += Math.min(0.05, (agora - ultimo) / 1000);
    ultimo = agora;
    medir();
    atualizar(false);
    renderer.render(cena, camera);
  }

  function redesenharEstatico() {
    medir();
    atualizar(true);
    renderer.render(cena, camera);
  }

  const aoMover = e => { mouse.x = (e.clientX / innerWidth) * 2 - 1; mouse.y = (e.clientY / innerHeight) * 2 - 1; };
  const aoVisibilidade = () => {
    cancelAnimationFrame(quadro);
    if (!document.hidden && vivo) { ultimo = performance.now(); quadro = requestAnimationFrame(loop); }
  };

  if (reduzido) {
    redesenharEstatico();
    // a cena pode ainda não ter o ponto da coluna no primeiro quadro
    espera = setTimeout(redesenharEstatico, 400);
    window.addEventListener("scroll", redesenharEstatico, { passive: true });
    window.addEventListener("resize", redesenharEstatico);
  } else {
    window.addEventListener("pointermove", aoMover, { passive: true });
    document.addEventListener("visibilitychange", aoVisibilidade);
    quadro = requestAnimationFrame(loop);
  }

  return () => {
    vivo = false;
    cancelAnimationFrame(quadro);
    clearTimeout(espera);
    window.removeEventListener("pointermove", aoMover);
    window.removeEventListener("scroll", redesenharEstatico);
    window.removeEventListener("resize", redesenharEstatico);
    document.removeEventListener("visibilitychange", aoVisibilidade);
    boneco.dispose(); ambiente.dispose(); pmrem.dispose(); renderer.dispose();
  };
}
