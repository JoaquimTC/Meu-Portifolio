import { useEffect, useRef, useState } from "react";
import "./App.css";
import { iniciarApresentacao } from "./rolagem.js";
import { ICONES } from "./icones.js";

const BASE = import.meta.env.BASE_URL;
const FOTO = `${BASE}foto-joaquim-bracos.webp`;
const EMAIL = "antoniojoaquimdefreitaslopes@gmail.com";
const LINKS = {
  github: "https://github.com/JoaquimTC",
  linkedin: "https://www.linkedin.com/in/antonio-joaquim-de-freitas-lopes-685945332/",
  email: `mailto:${EMAIL}`,
};
const SECOES = [["inicio", "Início"], ["trajetoria", "Trajetória"], ["projeto", "Projeto"], ["habilidades", "Habilidades"], ["sobre", "Sobre"], ["contato", "Contato"]];
const TRAJETORIA = [
  { selo: "Em andamento", titulo: "Engenharia da Computação", local: "Universidade Ceuma", desc: "Graduação com foco em programação, sistemas e análise de dados.", tags: ["Python", "JavaScript", "Git"] },
  { selo: "Membro", titulo: "Liga de Inteligência Artificial", local: "LIA · Ceuma", desc: "Estudos e projetos em inteligência artificial aplicada a problemas reais.", tags: ["IA", "Dados", "Pesquisa"] },
  { selo: "Base", titulo: "Ciências Sociais", local: "Trajetória anterior", desc: "Tive uma trajetória curta, mas aprendi muita coisa. A habilidade que levo comigo até hoje é o olhar sociológico, que ajuda bastante na aplicação de projetos.", tags: ["Ciência Política", "Filosofia", "Economia", "Antropologia"] },
];
const PROJETO = {
  nome: "Gestão Hut",
  status: "Concluído",
  contexto: "Projeto acadêmico de business intelligence sobre a operação da Pizza Hut",
  desc: "Uma interface de gestão que reúne os dados das unidades para acompanhar o desempenho operacional. Desenvolvi uma branch do projeto e atuei nas funcionalidades de inteligência artificial.",
  recursos: [
    "Indicadores e comparação entre unidades",
    "Metas e visualização de desempenho",
    "Análise de vendas por produto e sabor, com integração via API prevista",
    "Inteligência gerencial para apoiar a tomada de decisões",
  ],
  stack: ["Power BI", "Business Intelligence", "Análise de dados", "IA", "APIs", "Git"],
  nota: "Tela do protótipo com dados fictícios. Dados internos, valores de vendas e informações confidenciais da empresa não são divulgados.",
};
const HABILIDADES = [
  { pasta: "front-end", grupo: "Desenvolvimento front-end", desc: "Interfaces web com componentes reutilizáveis", itens: ["React", "JavaScript", "Vite", "HTML e CSS"] },
  { pasta: "dados-e-bi", grupo: "Dados e BI", desc: "Painéis e análises para apoiar decisões", itens: ["Power BI", "Business Intelligence", "Análise de dados", "Python"] },
  { pasta: "ia", grupo: "Inteligência artificial", desc: "Estudos na LIA e integração de IA em produtos", itens: ["IA aplicada", "React com IA", "Apoio à decisão", "Pesquisa"] },
  { pasta: "ferramentas", grupo: "Ferramentas", desc: "Ambiente de trabalho do dia a dia", itens: ["Git e GitHub", "Linux (Pop!_OS)", "VS Code", "Figma", "Tkinter"] },
];
const FATOS = [["Curso", "Engenharia da Computação"], ["Universidade", "Ceuma"], ["Liga acadêmica", "Liga de IA (LIA)"], ["Cidade", "São Luís, MA"]];

function Icon({ type }) {
  if (type === "github") return <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .8a11.2 11.2 0 0 0-3.54 21.83c.56.1.77-.24.77-.54v-2.1c-3.13.68-3.79-1.34-3.79-1.34-.51-1.3-1.25-1.64-1.25-1.64-1.02-.7.08-.69.08-.69 1.13.08 1.72 1.16 1.72 1.16 1 .1.76 1.9 3.27 1.15.1-.73.39-1.23.71-1.51-2.5-.28-5.13-1.25-5.13-5.57 0-1.23.44-2.23 1.16-3.02-.12-.28-.5-1.43.11-2.98 0 0 .95-.3 3.08 1.15a10.8 10.8 0 0 1 5.61 0c2.14-1.45 3.08-1.15 3.08-1.15.61 1.55.23 2.7.11 2.98.72.79 1.16 1.79 1.16 3.02 0 4.33-2.64 5.15-5.15 5.57.4.35.77 1.03.77 2.08v2.89c0 .3.2.65.77.54A11.2 11.2 0 0 0 12 .8Z"/></svg>;
  if (type === "linkedin") return <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.5 2h-17A1.5 1.5 0 0 0 2 3.5v17A1.5 1.5 0 0 0 3.5 22h17a1.5 1.5 0 0 0 1.5-1.5v-17A1.5 1.5 0 0 0 20.5 2ZM8 19H5V9h3ZM6.5 7.7a1.74 1.74 0 1 1 0-3.48 1.74 1.74 0 0 1 0 3.48ZM19 19h-3v-5.4c0-1.29-.46-2.17-1.61-2.17-1.25 0-1.89.84-1.89 2.17V19h-3V9h3v1.3a3.55 3.55 0 0 1 3.02-1.56c2.06 0 3.48 1.26 3.48 3.97Z"/></svg>;
  if (type === "sol") return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6"/></svg>;
  if (type === "lua") return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" aria-hidden="true"><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z"/></svg>;
  if (type === "copiar") return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><rect x="8" y="8" width="12" height="12" rx="2.5"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/></svg>;
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m5 12 5 5 9-10"/></svg>;
}

function Dashboard({ animado = false }) {
  const barras = [38, 56, 47, 72, 64, 88, 79];
  const rotulo = animado ? { "aria-hidden": true } : { role: "img", "aria-labelledby": "dash-t" };
  return <svg className={`dash${animado ? " animado" : ""}`} viewBox="0 0 400 260" {...rotulo}>
    {!animado && <title id="dash-t">Ilustração de um painel com indicadores e gráfico de barras</title>}
    <rect className="d-fundo" x=".5" y=".5" width="399" height="259" rx="10"/>
    <line className="d-linha" x1="72" x2="72" y1="0" y2="260"/>
    {[28, 48, 68, 88, 108].map((y, i) => <rect key={y} className={i === 1 ? "d-acento" : "d-item"} x="16" y={y} width={i === 1 ? 40 : 34} height="6" rx="3"/>)}
    {[0, 1, 2].map(i => <g key={i} transform={`translate(${88 + i * 102} 20)`}>
      <rect className="d-card" width="92" height="50" rx="6"/><rect className="d-item" x="12" y="12" width="38" height="5" rx="2.5"/>
      <rect className="d-forte" x="12" y="26" width={[52, 44, 58][i]} height="11" rx="3"/>
    </g>)}
    <rect className="d-card" x="88" y="84" width="296" height="160" rx="6"/>
    {[116, 152, 188, 224].map(y => <line key={y} className="d-grade" x1="104" x2="368" y1={y} y2={y}/>)}
    {barras.map((h, i) => <rect key={i} className={`d-barra${i === 5 ? " d-destaque" : ""}`} style={{ "--i": i }} x={112 + i * 37} y={228 - h * 1.3} width="22" height={h * 1.3} rx="2"/>)}
  </svg>;
}

/* O boneco fica num canvas por cima da página e se prende aos elementos com data-boneco. */
function lerAncoras() {
  return [...document.querySelectorAll("[data-boneco]")].map(el => {
    const secao = el.closest("section");
    if (!secao) return null;
    const sr = secao.getBoundingClientRect();
    const alvoSel = el.dataset.bonecoAlvo;
    const alvo = alvoSel ? el.querySelector(alvoSel) : null;
    return {
      pose: el.dataset.boneco,
      rect: el.getBoundingClientRect(),
      secaoTop: sr.top,
      secaoAltura: sr.height,
      tituloRect: secao.querySelector(".titulo")?.getBoundingClientRect(),
      apontarPara: alvoSel ? (alvo ? alvo.getBoundingClientRect() : null) : undefined,
    };
  }).filter(Boolean);
}

function Boneco() {
  const ref = useRef(null);
  const [pronto, setPronto] = useState(false);
  useEffect(() => {
    let parar = () => {}, cancelado = false;
    const reduzido = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const movel = matchMedia("(max-width: 760px)").matches;
    import("./boneco3d.js").then(({ iniciarBoneco }) => {
      if (cancelado || !ref.current) return;
      try { parar = iniciarBoneco(ref.current, { lerAncoras, reduzido, movel }); setPronto(true); }
      catch { /* sem WebGL: a página segue sem o boneco */ }
    });
    return () => { cancelado = true; parar(); };
  }, []);
  return <canvas ref={ref} className={`boneco${pronto ? " pronto" : ""}`} aria-hidden="true"/>;
}

function Titulo({ id, fino, forte, sub }) {
  return <div className="titulo reveal">
    {sub && <p className="titulo-sub">{sub}</p>}
    <h2 id={id}><span>{fino}</span> {forte}</h2>
  </div>;
}

/* Habilidades como uma sessão de terminal. O texto é real (leitores de tela leem tudo); a digitação é só CSS. */
function Terminal() {
  const PROMPT = "joaquim@portfolio:~$";
  let d = 0.3;
  const cmd = texto => { const atraso = d; d += 0.35 + texto.length * 0.045; return { texto, atraso }; };
  const saida = (passo = 0.12) => { const atraso = d; d += passo; return atraso; };
  const c1 = cmd("tree habilidades/");
  const raiz = saida(0.1);
  const grupos = HABILIDADES.map(() => saida(0.14));
  d += 0.35;
  const c2 = cmd("stack --icones");
  const icones = ICONES.map(() => saida(0.06));
  const fim = d + 0.2;
  const Cmd = ({ c }) => <p className="term-linha"><span className="term-prompt">{PROMPT}</span> <span className="term-cmd" style={{ "--n": c.texto.length, "--d": `${c.atraso}s` }}>{c.texto}</span></p>;
  return <div className="terminal reveal" data-boneco="apontar" data-boneco-alvo=".term-icones">
    <div className="term-barra" aria-hidden="true"><i/><i/><i/><span>joaquim@portfolio: ~</span></div>
    <div className="term-corpo">
      <Cmd c={c1}/>
      <p className="term-saida" style={{ "--d": `${raiz}s` }}>habilidades/</p>
      <ul className="term-arvore">{HABILIDADES.map((h, i) => <li key={h.pasta} className="term-saida" style={{ "--d": `${grupos[i]}s` }}>
        <span className="term-ramo" aria-hidden="true">{i === HABILIDADES.length - 1 ? "└──" : "├──"}</span>
        <span className="term-pasta">{h.pasta}/</span>
        <span className="term-itens">{h.itens.join(", ")}</span>
      </li>)}</ul>
      <Cmd c={c2}/>
      <ul className="term-icones">{ICONES.map((ic, i) => <li key={ic.id} className="term-saida" style={{ "--d": `${icones[i]}s`, "--cor": ic.cor }}>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d={ic.path}/></svg><span>{ic.titulo}</span>
      </li>)}</ul>
      <p className="term-linha term-saida" style={{ "--d": `${fim}s` }} aria-hidden="true"><span className="term-prompt">{PROMPT}</span> <span className="term-cursor"/></p>
    </div>
  </div>;
}

export default function App() {
  const [ativa, setAtiva] = useState("inicio");
  useEffect(() => {
    const alvos = SECOES.map(([id]) => document.getElementById(id)).filter(Boolean);
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) setAtiva(e.target.id); });
    }, { rootMargin: "-45% 0px -50% 0px" });
    alvos.forEach(a => io.observe(a));
    const fim = () => { if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4) setAtiva("contato"); };
    window.addEventListener("scroll", fim, { passive: true });
    return () => { io.disconnect(); window.removeEventListener("scroll", fim); };
  }, []);

  useEffect(() => {
    document.documentElement.classList.add("js");
    const itens = document.querySelectorAll(".reveal");
    const io = new IntersectionObserver(entries => entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add("visivel"); io.unobserve(e.target); }
    }), { rootMargin: "0px 0px -12% 0px" });
    itens.forEach(i => io.observe(i));
    return () => io.disconnect();
  }, []);

  useEffect(() => iniciarApresentacao({ seletor: "main > section" }), []);

  const [copiado, setCopiado] = useState(false);
  const timer = useRef(0);
  const copiarEmail = async () => {
    try { await navigator.clipboard.writeText(EMAIL); setCopiado(true); }
    catch { window.location.href = LINKS.email; return; }
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopiado(false), 2200);
  };
  useEffect(() => () => clearTimeout(timer.current), []);
  const [usuario, dominio] = EMAIL.split("@");

  return <div className="pagina">
    <div className="grade" aria-hidden="true"/>
    {/* Boneco 3D desligado em 2026-12-14. Para religar, troque esta linha por <Boneco/> */}
    <a className="skip-link" href="#projeto">Pular para o projeto</a>
    <header className="topo"><div className="topo-inner">
      <a className="marca" href="#inicio">Joaquim<span>.dev</span></a>
      <nav aria-label="Navegação principal">{SECOES.map(([id, nome]) => <a key={id} href={`#${id}`} aria-current={ativa === id ? "true" : undefined}>{nome}</a>)}</nav>
      <a className="topo-link" href={LINKS.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Icon type="linkedin"/></a>
    </div></header>

    <nav className="trilho" aria-label="Partes da página">{SECOES.map(([id, nome]) => <a key={id} href={`#${id}`} aria-current={ativa === id ? "true" : undefined}><span>{nome}</span><i aria-hidden="true"/></a>)}</nav>

    <main>
      <section id="inicio" className="hero">
        <div className="hero-texto">
          <p className="hero-sub">Engenharia da Computação</p>
          <h1><span>Olá, eu sou o</span> Joaquim</h1>
          <p className="hero-desc">Estudante em São Luís, focado em dados, BI e inteligência artificial. Gosto de transformar ideias em projetos que funcionam.</p>
          <div className="acoes">
            <a className="btn btn-claro" href="#contato">Fale comigo</a>
            <a className="btn" href="#projeto">Ver projeto</a>
          </div>
        </div>
        <div className="hero-visual"><div className="hero-painel" data-boneco="acenar"><Dashboard animado/></div></div>
      </section>

      <section className="secao" id="trajetoria" aria-labelledby="trajetoria-t">
        <Titulo id="trajetoria-t" sub="Formação e experiências" fino="Minha" forte="trajetória"/>
        <div className="cards" data-boneco="andar">{TRAJETORIA.map((t, i) => <article className="card reveal" style={{ "--i": i }} key={t.titulo}>
          <div className="card-topo"><span className="card-local">{t.local}</span><span className="selo">{t.selo}</span></div>
          <h3>{t.titulo}</h3>
          <p>{t.desc}</p>
          <ul className="mini-tags">{t.tags.map(x => <li key={x}>{x}</li>)}</ul>
        </article>)}</div>
      </section>

      <section className="secao" id="projeto" aria-labelledby="projeto-t">
        <Titulo id="projeto-t" sub="Em destaque" fino="Meu" forte="projeto"/>
        <article className="projeto reveal" data-boneco="sentar">
          <div className="projeto-figura"><img className="projeto-capa" src={`${import.meta.env.BASE_URL}gestao-hut-login.webp`} alt="Tela de entrada do Gestão Hut" loading="lazy" width="1680" height="1065"/></div>
          <div className="projeto-info">
            <div className="card-topo"><span className="card-local">{PROJETO.contexto}</span><span className="selo">{PROJETO.status}</span></div>
            <h3>{PROJETO.nome}</h3>
            <p className="projeto-desc">{PROJETO.desc}</p>
            <ul className="recursos">{PROJETO.recursos.map(r => <li key={r}>{r}</li>)}</ul>
            <ul className="mini-tags" aria-label="Tecnologias e temas">{PROJETO.stack.map(s => <li key={s}>{s}</li>)}</ul>
            <p className="nota">{PROJETO.nota}</p>
          </div>
        </article>
      </section>

      <section className="secao media" id="habilidades" aria-labelledby="habilidades-t">
        <Titulo id="habilidades-t" sub="O que eu uso" fino="Habilidades e" forte="tecnologias"/>
        <Terminal/>
      </section>

      <section className="secao sobre" id="sobre" aria-labelledby="sobre-t">
        <div className="sobre-grade">
          <div className="sobre-foto reveal"><img src={FOTO} alt="Joaquim de braços cruzados, com camiseta preta e crachá" width="900" height="1291" loading="lazy"/></div>
          <div className="sobre-texto reveal" style={{ "--i": 1 }} data-boneco="sentar">
            <div className="titulo titulo-esq"><p className="titulo-sub">Quem sou eu</p><h2 id="sobre-t"><span>Sobre</span> minha jornada</h2></div>
            <p>Sou <strong>Antônio Joaquim Freitas Lopes</strong>, mas pode me chamar de Joaquim. Sou estudante de <strong>Engenharia da Computação</strong> na Universidade Ceuma e membro da <strong>Liga Acadêmica de Inteligência Artificial (LIA)</strong>.</p>
            <p>Comecei em Ciências Sociais e vim para a computação pelas oportunidades do <strong>Oxygeni Hub</strong>, onde tenho contato direto com empresas e projetos reais.</p>
            <p>Hoje uso <strong>React</strong> e <strong>Python</strong> para trabalhar com <strong>dados, BI e inteligência artificial</strong>.</p>
          </div>
        </div>
        <dl className="fatos reveal">{FATOS.map(([t, d]) => <div key={t}><dd>{d}</dd><dt>{t}</dt></div>)}</dl>
      </section>

      <section className="secao" id="contato" aria-labelledby="contato-t">
        <Titulo id="contato-t" sub="Aberto a estágios e projetos" fino="Vamos" forte="conversar"/>
        <div className="contato reveal" data-boneco="apontar" data-boneco-alvo=".btn">
          <div className="contato-email">
            <span className="card-local">E-mail</span>
            <a className="email" href={LINKS.email}>{usuario}<wbr/>@{dominio}</a>
          </div>
          <button type="button" className="btn btn-claro" onClick={copiarEmail}><Icon type={copiado ? "ok" : "copiar"}/>{copiado ? "Copiado" : "Copiar e-mail"}</button>
          <span className="sr-only" aria-live="polite">{copiado ? "E-mail copiado para a área de transferência" : ""}</span>
        </div>
        <ul className="redes reveal" style={{ "--i": 1 }}>
          <li><a href={LINKS.linkedin} target="_blank" rel="noreferrer"><Icon type="linkedin"/><span>LinkedIn</span><small>Antonio Joaquim de Freitas Lopes</small></a></li>
          <li><a href={LINKS.github} target="_blank" rel="noreferrer"><Icon type="github"/><span>GitHub</span><small>JoaquimTC</small></a></li>
        </ul>
      </section>
    </main>

    <footer className="rodape"><div className="rodape-inner">
      <span>© {new Date().getFullYear()} Antonio Joaquim de Freitas Lopes</span>
      <span>São Luís, Maranhão</span>
    </div></footer>
  </div>;
}
