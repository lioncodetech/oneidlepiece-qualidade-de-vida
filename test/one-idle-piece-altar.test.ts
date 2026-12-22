import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  altarMax,
  fillAltar,
  matchesBatch,
  parsePreview,
  planBatch,
} from '../src/altar.ts';

const cards = (...points: number[]) => points.map((points, i) => ({ id: 'pirata-' + i, points }));
const empty = '0 selecionado(s) · +0 pontos';

for (const stop of [false, true]) {
  test(
    stop
      ? 'Parar na prévia do altar impede o envio'
      : 'Altar espera a seleção atrasada e não repete um envio sem resposta',
    async (t) => {
      t.mock.timers.enable({ apis: ['Date', 'setTimeout'] });
      const controller = new AbortController();
      const visible = { getClientRects: () => [{}] };
      const account = 'Conectado como Teste';
      let selected = false,
        clicks = 0,
        sends = 0;
      const card = {
        ...visible,
        dataset: { altp: 'p1' },
        classList: { contains: () => selected },
        querySelector: () => ({ textContent: '+1' }),
        click: () => {
          clicks++;
          setTimeout(() => {
            selected = true;
          }, 250);
        },
      };
      const submit = { ...visible, textContent: 'Sacrificar 1', click: () => sends++ };
      const box = {
        ...visible,
        querySelector: (selector: string) => {
          if (selector === '.jan-t') return { textContent: 'Altar do Moria' };
          if (selector === '.alt-total')
            return { textContent: '0 / 40.000 pontos' + (selected ? ' +1 → 1' : '') };
          if (selector === '.jan-rod .alt-rod')
            return { textContent: selected ? '1 selecionado(s) · +1 pontos' : empty };
        },
        querySelectorAll: (selector: string) =>
          selector === 'button.alt-p[data-altp]'
            ? [card]
            : selector === '.jan-rod button[data-altar="sacrificar"]'
              ? [submit]
              : [],
      };
      const page = Object.assign(new EventTarget(), {
        querySelector: (selector: string) =>
          selector === '#modal #modal-caixa'
            ? box
            : selector === '#server'
              ? { ...visible, title: account }
              : null,
        querySelectorAll: () => [],
      });
      Object.assign(globalThis, {
        document: page,
        getComputedStyle: () => ({ visibility: 'visible' }),
        MutationObserver: class {
          disconnect() {}
        },
      });
      t.after(() => {
        for (const key of ['document', 'getComputedStyle', 'MutationObserver'])
          Reflect.deleteProperty(globalThis, key);
      });
      const result = assert.rejects(
        fillAltar(4, account, controller.signal, (message) => {
          if (stop && message.includes('Envio em')) controller.abort();
        }),
        stop ? /interrompida/ : /não confirmou/,
      );
      for (let i = 0; i < 40; i++) {
        t.mock.timers.tick(1000);
        await new Promise<void>((resolve) => setImmediate(resolve));
      }
      await result;
      assert.equal(clicks, 1);
      assert.equal(sends, stop ? 0 : 1);
    },
  );
}

test('Altar reconhece a barra real e rejeita leituras truncadas ou inconsistentes', () => {
  assert.deepEqual(parsePreview('0 / 40.000 pontos', empty), {
    current: 0,
    points: 0,
    projected: 0,
    selected: 0,
  });
  assert.equal(parsePreview('40.000 / 40.000 pontos', empty)?.current, altarMax);
  assert.equal(parsePreview('0 / 50.000 pontos', empty), undefined);
  assert.equal(parsePreview('40k / 40.000 pontos', empty), undefined);
  assert.equal(
    parsePreview('39.999 / 40.000 pontos +5 → 40.000', '1 selecionado(s) · +5 pontos'),
    undefined,
  );
  assert.equal(
    parsePreview('0 / 40.000 pontos +60 → 60', '1 selecionado(s) · +1 pontos'),
    undefined,
  );
  assert.equal(
    parsePreview('0 / 40.000 pontos +51 → 51', '51 selecionado(s) · +51 pontos'),
    undefined,
  );
});

test('Altar só usa 1 a 4 estrelas, com limite menor opcional e sem exceção para 5 a 7', () => {
  const pile = cards(250, 60, 1000, 20, 5, 20000, 1);
  for (const stars of [1, 2, 3, 4]) {
    assert.deepEqual(
      planBatch(pile, 0, stars).map((c) => c.points),
      [1, 5, 20, 60].slice(0, stars).reverse(),
    );
  }
  for (const stars of [0, 5, 7, NaN]) assert.deepEqual(planBatch(pile, 0, stars), []);
  assert.throws(() => planBatch([pile[0], pile[0]], 0, 4));
  assert.throws(() => planBatch(cards(10), 0, 4));
});

test('Altar encerra em 40.000 com um lote de 50 raros e outro parcial', () => {
  const pile = cards(...Array(50).fill(60), 250, 1000, 20000, 20, 5, 1, 1);
  const first = planBatch(pile, 36974, 4);
  assert.equal(first.length, 50);
  const preview = parsePreview(
    '36.974 / 40.000 pontos +3.000 → 39.974',
    '50 selecionado(s) · +3.000 pontos',
  )!;
  assert.ok(matchesBatch(preview, first, first, 36974, 4));
  const last = planBatch(pile.slice(50), preview.projected, 4);
  assert.deepEqual(
    last.map((c) => c.points),
    [20, 5, 1],
  );
  assert.ok(
    matchesBatch(
      parsePreview('39.974 / 40.000 pontos +26 → 40.000', '3 selecionado(s) · +26 pontos')!,
      last,
      last,
      39974,
      4,
    ),
  );
  assert.deepEqual(planBatch(pile, altarMax, 4), []);
  assert.deepEqual(planBatch(cards(60, 5), 39999, 4), []);
  assert.deepEqual(
    planBatch(cards(1, 1, 5, 20), 39975, 4).map((c) => c.points),
    [20, 5],
  );
});

test('Altar bloqueia troca de pirata, repetição, seleção oculta, estrela proibida e mudança na barra', () => {
  const planned = cards(60, 60);
  const p = parsePreview('0 / 40.000 pontos +120 → 120', '2 selecionado(s) · +120 pontos')!;
  assert.ok(matchesBatch(p, planned, planned, 0, 4));
  assert.ok(!matchesBatch(p, planned, planned, 0, 3));
  assert.ok(!matchesBatch(p, planned, planned, 1, 4));
  assert.ok(!matchesBatch(p, [planned[0], planned[0]], planned, 0, 4));
  assert.ok(!matchesBatch(p, [planned[0], { id: 'novo', points: 60 }], planned, 0, 4));
  assert.ok(!matchesBatch(p, planned.slice(1), planned, 0, 4));
  assert.ok(!matchesBatch({ ...p, selected: 3 }, planned, planned, 0, 4));
  assert.ok(!matchesBatch({ ...p, points: 180 }, planned, planned, 0, 4));
});
