import { test } from "node:test";
import assert from "node:assert/strict";
import { ancoraAtiva, escolherPonto, pulo, controlePulo } from "./boneco-logica.js";

const R = (left, top, width, height) => ({ left, top, width, height });
const anc = (pose, secaoTop, extra = {}) => ({ pose, rect: R(100, 300, 400, 200), secaoTop, secaoAltura: 800, ...extra });

test("ancoraAtiva escolhe a seção que passou de 40%", () => {
  const lista = [anc("acenar", -500), anc("andar", 200), anc("sentar", 900)];
  assert.equal(ancoraAtiva(lista, 1000), lista[1]);
});

test("ancoraAtiva usa a primeira antes de qualquer seção", () => {
  const lista = [anc("acenar", 600), anc("andar", 1200)];
  assert.equal(ancoraAtiva(lista, 1000), lista[0]);
});

test("apontar sem alvo vira cruzar", () => {
  const a = ancoraAtiva([anc("apontar", 0, { apontarPara: null })], 1000);
  assert.equal(a.pose, "cruzar");
});

test("sentar fica na borda de cima", () => {
  const p = escolherPonto(anc("sentar", 0), false, 1000);
  assert.equal(p.y, 300);
  assert.ok(p.x >= 100 && p.x <= 500);
});

test("andar segue o progresso da seção", () => {
  const inicio = escolherPonto(anc("andar", 0), false, 1000);
  const fim = escolherPonto(anc("andar", -800), false, 1000);
  assert.ok(Math.abs(inicio.x - 140) < 1);
  assert.ok(Math.abs(fim.x - 460) < 1);
});

test("card estreito usa o título", () => {
  const a = anc("sentar", 0, { rect: R(10, 300, 200, 200), tituloRect: R(10, 120, 200, 60) });
  assert.equal(escolherPonto(a, true, 800).y, 120);
});

test("escala no celular", () => {
  assert.equal(escolherPonto(anc("sentar", 0), true, 800).escala, 0.6);
  assert.equal(escolherPonto(anc("sentar", 0), false, 800).escala, 1);
});

test("pulo começa e termina nos pontos", () => {
  const de = { x: 0, y: 500 }, para = { x: 300, y: 400 };
  assert.deepEqual({ x: pulo(de, para, 0, 800).x, y: pulo(de, para, 0, 800).y }, de);
  assert.deepEqual({ x: pulo(de, para, 1, 800).x, y: pulo(de, para, 1, 800).y }, para);
  assert.ok(pulo(de, para, 0.5, 800).y < 400);
});

test("pulo longo some no meio", () => {
  const de = { x: 0, y: 3000 }, para = { x: 0, y: 0 };
  assert.equal(pulo(de, para, 0.5, 800).visivel, false);
  assert.equal(pulo(de, para, 0.1, 800).visivel, true);
});

test("sem espaço do lado fica em cima do bloco, à direita", () => {
  const a = anc("encostar", 0, { rect: R(16, 300, 340, 400), tituloRect: R(16, 120, 340, 60) });
  const p = escolherPonto(a, true, 800, 375);
  assert.equal(p.y, 300);
  assert.ok(p.x > 300 && p.x < 356);
});

test("apontar fica à esquerda do alvo", () => {
  const a = anc("apontar", 0, { rect: R(230, 300, 600, 300), apontarPara: R(230, 320, 600, 60) });
  assert.ok(escolherPonto(a, false, 800, 1280).x < 230);
});

test("apontar com alvo à direita fica à direita do bloco", () => {
  const a = anc("apontar", 0, { rect: R(300, 380, 660, 120), apontarPara: R(780, 420, 150, 44) });
  const p = escolherPonto(a, false, 800, 1280);
  assert.ok(p.x > 960);
  assert.equal(p.olharX, -1);
});

test("sem espaço à direita fica em cima do bloco", () => {
  const a = anc("apontar", 0, { rect: R(16, 380, 343, 200), apontarPara: R(200, 520, 150, 44), tituloRect: R(16, 120, 343, 60) });
  assert.equal(escolherPonto(a, true, 800, 375).y, 380);
});

test("sentar no celular fica do lado direito do card", () => {
  const p = escolherPonto(anc("sentar", 0, { rect: R(16, 300, 343, 400) }), true, 800, 375);
  assert.ok(p.x > 280);
});

test("troca simples de seção faz um pulo", () => {
  const c = controlePulo(0.6);
  c.trocar(0, 0); c.trocar(1, 5);
  const e = c.estado(5.3);
  assert.equal(e.anterior, 0); assert.ok(e.k > 0.4 && e.k < 0.6); assert.equal(e.escondido, false);
});

test("trocar de seção no meio do pulo esconde até a rolagem parar", () => {
  const c = controlePulo(0.6);
  c.trocar(0, 0); c.trocar(1, 5); c.trocar(2, 5.2); c.trocar(3, 5.4);
  assert.equal(c.estado(5.5).escondido, true);
  const e = c.estado(5.8);
  assert.equal(e.escondido, false); assert.equal(e.anterior, -1);
});

test("primeira âncora aparece sem pulo", () => {
  const c = controlePulo(0.6);
  c.trocar(2, 1);
  assert.equal(c.estado(1.1).anterior, -1);
});
