import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  monitorWidget,
  replenish,
  stock,
  waitForTick,
} from '../src/merchant.ts';
import {
  count,
  products,
  quote,
  valid,
  verifiedTotal,
} from '../src/stock.ts';

const rule = { name: 'Frasco Real', min: 1000, target: 10000 };

test('Aba oculta e painel recolhido: envia um pedido e confirma o estoque antes de fechar', async (t) => {
  const account = 'Conectado como Teste.';
  let owned = 998;
  const events: string[] = [];
  const visible = { getClientRects: () => [{}] };
  const input = new (class extends EventTarget {
    value = '1';
    validity = { valid: true };
    getClientRects = visible.getClientRects;
    scrollIntoView() {}
    get valueAsNumber() {
      return Number(this.value);
    }
  })();
  const total = {
    ...visible,
    firstChild: { textContent: '฿ 1.500' },
    querySelector: () => ({ textContent: '2 × ฿ 750 un.' }),
  };
  const row = {
    querySelector: (s: string) => {
      if (s === '.f1 b') return { textContent: rule.name };
      if (s === '.f1 .dim2') return { textContent: 'tem ' + owned };
      if (s.startsWith('input')) return input;
      if (s.startsWith('[data-ltot')) return total;
    },
  };
  const buy = {
    ...visible,
    textContent: 'Comprar',
    closest: () => row,
    click() {
      events.push('comprar ' + input.value);
      owned += Number(input.value);
    },
  };
  const shop = {
    ...visible,
    querySelector: (s: string) =>
      s === '.jan-t'
        ? { textContent: 'Mercador · Bartolo' }
        : {
            ...visible,
            querySelector: (key: string) => (key === 'b' ? { textContent: '50.000' } : {}),
          },
    querySelectorAll: (s: string) =>
      s.startsWith('button[data-comprar')
        ? [buy]
        : s.includes('data-fechar')
          ? [{ ...visible, click: () => events.push('fechar') }]
          : [],
  };
  const page = Object.assign(new EventTarget(), {
    hidden: true,
    querySelector: (s: string) =>
      s === '#server' ? { ...visible, title: account } : s === '#modal #modal-caixa' ? shop : null,
    querySelectorAll: (s: string) => {
      if (s.startsWith('#widget button.au-slot'))
        return [{ querySelector: () => ({ textContent: String(owned) }) }];
      if (s.includes('data-tb')) return [{ ...visible, click: () => events.push('porto') }];
      if (s.includes('data-sm')) return [{ ...visible, click: () => events.push('mercador') }];
      return [];
    },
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
  const signal = new AbortController().signal;
  const small = { ...rule, target: 1000 };
  assert.deepEqual(await replenish(small, signal, account, () => {}), { quantity: 2, cost: 1500 });
  assert.equal(await replenish(small, signal, account, () => {}), undefined);
  assert.deepEqual(events, ['porto', 'mercador', 'comprar 2', 'fechar']);
});

test('Automações recolhido mantém os contadores e restaura o controle nativo ao pausar', (t) => {
  const style = {
    isConnected: false,
    remove() {
      this.isConnected = false;
    },
  };
  const toggle = {
    textContent: '▸',
    getClientRects: () => [{}],
    click() {
      this.textContent = this.textContent === '▸' ? '▾' : '▸';
    },
  };
  const slot = { querySelector: () => ({ textContent: '999' }), getClientRects: () => [] };
  const page = Object.assign(new EventTarget(), {
    hidden: true,
    head: {
      append() {
        style.isConnected = true;
      },
    },
    createElement: () => style,
    querySelectorAll: (selector: string) =>
      selector === '#widget #au-min' ? [toggle] : toggle.textContent === '▾' ? [slot] : [],
  });
  Object.assign(globalThis, {
    document: page,
    getComputedStyle: () => ({ visibility: 'visible' }),
  });
  t.after(() => {
    Reflect.deleteProperty(globalThis, 'document');
    Reflect.deleteProperty(globalThis, 'getComputedStyle');
  });
  const controller = new AbortController();
  const read = monitorWidget(controller.signal);
  const product = products.find((p) => p.name === rule.name)!;
  assert.equal(stock(product), undefined);
  read();
  read();
  assert.ok(style.isConnected);
  assert.equal(stock(product), 999);
  controller.abort();
  assert.ok(!style.isConnected);
  assert.equal(toggle.textContent, '▸');
  assert.equal(stock(product), undefined);
});

test('Atualização de estoque acorda uma verificação atrasada sem antecipar o prazo', async (t) => {
  const page = Object.assign(new EventTarget(), { hidden: true, querySelectorAll: () => [] });
  let wake = () => {};
  let disconnected = 0;
  class Observer {
    constructor(callback: () => void) {
      wake = callback;
    }
    disconnect() {
      disconnected++;
    }
  }
  Object.assign(globalThis, { document: page, MutationObserver: Observer });
  t.after(() => {
    Reflect.deleteProperty(globalThis, 'document');
    Reflect.deleteProperty(globalThis, 'MutationObserver');
  });
  let now = 0;
  t.mock.method(Date, 'now', () => now);
  const controller = new AbortController();
  const pending = waitForTick(5000, controller.signal);
  now = 4000;
  wake();
  assert.equal(disconnected, 0);
  now = 5100;
  wake();
  assert.equal(disconnected, 1);
  await pending;
  const second = waitForTick(5000, controller.signal);
  controller.abort();
  await second;
  assert.equal(disconnected, 2);
});
test('Bartolo: lê o estoque brasileiro e recusa números abreviados ou ambíguos', () => {
  assert.equal(count(' 9.310 '), 9310);
  assert.equal(count('113.682.699'), 113682699);
  assert.equal(count('0'), 0);
  for (const text of ['9.3k', '1,5', '-1', '1.00', '', null, '9007199254740992'])
    assert.equal(count(text), undefined);
});
test('Compra só abaixo do mínimo e desconta do alvo as unidades atuais', () => {
  assert.deepEqual(quote(rule, 999), { quantity: 9001, cost: 6750750 });
  assert.deepEqual(quote(rule, 0), { quantity: 10000, cost: 7500000 });
  for (const n of [undefined, NaN, 0.5, -1, 1000, 12000]) assert.equal(quote(rule, n), undefined);
  assert.deepEqual(quote({ name: 'Remédio do Chopper', min: 10, target: 10 }, 6), {
    quantity: 4,
    cost: 2400,
  });
});
test('Restringe a 12 itens em berries e recusa configurações inválidas', () => {
  assert.equal(new Set(products.map((p) => p.name)).size, 12);
  for (const changes of [
    { name: 'Frasco de Poneglyph' },
    { name: 'Lock Pick' },
    { min: 0 },
    { min: 2.5 },
    { target: 999 },
    { target: Number.MAX_SAFE_INTEGER },
  ]) {
    assert.equal(valid({ ...rule, ...changes }), false);
  }
  for (const p of products)
    assert.deepEqual(quote({ ...rule, name: p.name }, 0), {
      quantity: 10000,
      cost: p.price * 10000,
    });
});
test('Confere moeda, preço unitário, quantidade e total antes da compra', () => {
  assert.ok(verifiedTotal('฿ 9.000', '12 × ฿ 750 un.', 750, 12));
  assert.ok(verifiedTotal('฿ 750', '฿ 750 un.', 750, 1));
  assert.ok(!verifiedTotal('฿ 9.000', '11 × ฿ 750 un.', 750, 12));
  assert.ok(!verifiedTotal('฿ 9.000', '12 × ฿ 600 un.', 750, 12));
  assert.ok(!verifiedTotal('฿ 750', '12 × ฿ 750 un.', 750, 12));
  assert.ok(!verifiedTotal('💎 750', '฿ 750 un.', 750, 1));
});
