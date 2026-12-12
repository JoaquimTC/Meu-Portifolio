import { test } from "node:test";
import assert from "node:assert/strict";
import { alvoDaRolagem } from "./rolagem.js";

// Três partes: 0–736, 736–1472 e uma alta de 1472 até 3072 (1600px). Tela de 800, topo fixo de 64.
const S = [{ top: 0, altura: 736 }, { top: 736, altura: 736 }, { top: 1472, altura: 1600 }];

test("desce para a próxima parte", () => {
  assert.equal(alvoDaRolagem(S, 0, 800, 1), 736 - 64);
});

test("sobe para a anterior", () => {
  assert.equal(alvoDaRolagem(S, 736 - 64, 800, -1), 0);
});

test("parte alta rola por dentro", () => {
  assert.equal(alvoDaRolagem(S, 1472 - 64, 800, 1), null);
});

test("no fim da parte alta, para baixo devolve à rolagem nativa (é a última)", () => {
  assert.equal(alvoDaRolagem(S, 3072 - 800, 800, 1), null);
});

test("no meio da parte alta, para cima rola por dentro", () => {
  assert.equal(alvoDaRolagem(S, 2000, 800, -1), null);
});

test("no topo da parte alta, para cima vai para a anterior", () => {
  assert.equal(alvoDaRolagem(S, 1472 - 64, 800, -1), 736 - 64);
});

test("primeira parte para cima devolve null", () => {
  assert.equal(alvoDaRolagem(S, 0, 800, -1), null);
});

test("última parte para baixo devolve null", () => {
  const S2 = [{ top: 0, altura: 736 }, { top: 736, altura: 736 }];
  assert.equal(alvoDaRolagem(S2, 736 - 64, 800, 1), null);
});

test("no fim de uma parte alta que não é a última, desce para a próxima", () => {
  const S3 = [{ top: 0, altura: 1600 }, { top: 1600, altura: 736 }];
  assert.equal(alvoDaRolagem(S3, 1600 - 800, 800, 1), 1600 - 64);
});
