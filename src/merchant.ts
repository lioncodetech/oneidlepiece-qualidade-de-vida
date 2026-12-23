import { count, products, quote, verifiedTotal, type Product, type Rule } from './stock.ts';

export function visible<T extends HTMLElement>(el: T | null): el is T {
  return !!el && el.getClientRects().length > 0 && getComputedStyle(el).visibility === 'visible';
}

export function button(selector: string, root: ParentNode = document) {
  const elements = root.querySelectorAll<HTMLButtonElement>(selector);
  if (elements.length === 1 && visible(elements[0]) && !elements[0].disabled) return elements[0];
}

export function session() {
  const server = document.querySelector<HTMLElement>('#server');
  if (visible(server) && server.title.startsWith('Conectado como ')) return server.title;
}

export function stock(product: Product) {
  // Compact mode keeps the actual counters mounted even when the controls are hidden.
  const slots = document.querySelectorAll(
    `#widget button.au-slot[data-chip="${product.chip}"][data-n="${product.name}"]`,
  );
  if (slots.length === 1) return count(slots[0].querySelector('em')?.textContent);
}

export function busy() {
  return (
    visible(document.querySelector<HTMLElement>('#rec-ov')) ||
    visible(document.querySelector<HTMLElement>('#modal')) ||
    visible(document.querySelector<HTMLElement>('#submenu')) ||
    document.activeElement?.matches('input,textarea,[contenteditable=true]')
  );
}

// The game's native collapse removes every counter. While monitoring, fold only
// the controls and keep the header and status line in their original positions.
export function monitorWidget(signal: AbortSignal) {
  const style = document.createElement('style');
  style.textContent = `
    #widget > .au-corpo, #widget > .au-rod {display:none!important}
    #widget #au-min {transform:rotate(-90deg)}
  `;
  const onToggle = (event: MouseEvent) => {
    const toggle = button('#widget #au-min');
    if (!toggle || !toggle.contains(event.target as Node) || toggle.textContent?.trim() !== '▾')
      return;
    event.preventDefault();
    event.stopImmediatePropagation();
    if (style.isConnected) style.remove();
    else document.head.append(style);
  };
  document.addEventListener('click', onToggle, { capture: true, signal });
  signal.addEventListener(
    'abort',
    () => {
      if (!style.isConnected) return;
      const toggle = button('#widget #au-min');
      if (toggle?.textContent?.trim() === '▾') toggle.click();
      style.remove();
    },
    { once: true },
  );
  return () => {
    const toggle = button('#widget #au-min');
    if (!signal.aborted && toggle?.textContent?.trim() === '▸') {
      if (!style.isConnected) document.head.append(style);
      toggle.click();
    }
  };
}

function shop() {
  const box = document.querySelector<HTMLElement>('#modal #modal-caixa');
  if (visible(box) && box.querySelector('.jan-t')?.textContent?.trim() === 'Mercador · Bartolo')
    return box;
}

function readRow(name: string) {
  const box = shop();
  if (!box) return;
  const buy = button(`button[data-comprar="${name}"]`, box);
  const row = buy?.closest<HTMLElement>('.lrow');
  if (
    !buy ||
    buy.textContent?.trim() !== 'Comprar' ||
    !row ||
    row.querySelector('.f1 b')?.textContent?.trim() !== name
  )
    return;
  const text = row.querySelector('.f1 .dim2')?.textContent;
  const owned = count(text?.match(/\btem\s+([\d.]+)\s*$/)?.[1]);
  const input = row.querySelector<HTMLInputElement>(`input[type="number"][data-qn="${name}"]`);
  const total = row.querySelector<HTMLElement>(`[data-ltot="${name}"]`);
  const wallet = box.querySelector<HTMLElement>('.jan-rod .wal');
  if (
    !visible(input) ||
    input.disabled ||
    input.readOnly ||
    !visible(total) ||
    !visible(wallet) ||
    !wallet.querySelector('img[alt="฿"]') ||
    owned === undefined
  )
    return;
  const balance = count(wallet.querySelector('b')?.textContent);
  if (balance === undefined) return;
  return { buy, input, owned, balance, total };
}

// A hidden tab can have heavily delayed timers. Game updates can wake a check
// after its deadline, but never start a parallel purchase or shorten the preview.
export function waitForTick(ms: number, signal: AbortSignal, source: 'menus' | 'game' = 'menus') {
  return new Promise<void>((resolve) => {
    if (signal.aborted) return resolve();
    const end = Date.now() + ms;
    const wake = () => {
      if (Date.now() >= end) finish();
    };
    const changes = new MutationObserver(wake);
    const finish = () => {
      clearTimeout(timer);
      changes.disconnect();
      document.removeEventListener('visibilitychange', wake);
      document.removeEventListener('resume', wake);
      signal.removeEventListener('abort', finish);
      resolve();
    };
    const timer = setTimeout(finish, ms);
    signal.addEventListener('abort', finish, { once: true });
    document.addEventListener('visibilitychange', wake);
    document.addEventListener('resume', wake);
    // While the altar is static and Automations is folded, only the hunt may
    // change. Observe from the start of the wait, even if minimized mid-preview.
    const game = source === 'game' && document.body;
    const nodes = game ? [game] : document.querySelectorAll('#widget, #modal, #submenu');
    for (const node of nodes) {
      changes.observe(node, {
        subtree: true,
        childList: true,
        characterData: true,
        ...(game
          ? { attributeFilter: ['class', 'style', 'hidden', 'disabled', 'value', 'title'] }
          : {}),
      });
    }
  });
}

async function until<T>(
  check: () => T,
  guard: () => void,
  error: string,
  signal: AbortSignal,
  timeout = 5000,
) {
  const end = Date.now() + timeout;
  while (true) {
    guard();
    const result = check();
    if (result) return result;
    if (Date.now() >= end) throw new Error(error);
    await waitForTick(150, signal);
  }
}

// Only operate on the shop opened by this attempt. A real user interaction yields control.
export async function replenish(
  rule: Rule,
  signal: AbortSignal,
  account: string,
  report: (text: string) => void,
) {
  const product = products.find((p) => p.name === rule.name);
  if (!product || !quote(rule, stock(product)) || busy()) return;
  let interrupted = false;
  const interrupt = (e: Event) => {
    if (
      e instanceof KeyboardEvent &&
      (['Alt', 'Meta', 'Control', 'Shift'].includes(e.key) ||
        (e.key === 'Tab' && (e.altKey || e.ctrlKey || e.metaKey)))
    )
      return;
    if (e.isTrusted) interrupted = true;
  };
  const events = ['pointerdown', 'keydown', 'wheel'];
  const guard = () => {
    if (
      signal.aborted ||
      interrupted ||
      session() !== account ||
      visible(document.querySelector<HTMLElement>('#rec-ov'))
    )
      throw new Error('Operação interrompida. Confira o estoque antes de retomar.');
  };
  events.forEach((type) => document.addEventListener(type, interrupt, true));
  let opened = false;
  let pending = false;
  try {
    guard();
    const porto = button('button[data-tb="porto"]');
    if (!porto) throw new Error('Menu Porto indisponível.');
    report('Abrindo o Mercador…');
    porto.click();
    const merchant = await until(
      () => button('#submenu button[data-sm="mercador"]'),
      guard,
      'Mercador indisponível.',
      signal,
    );
    guard();
    merchant.click();
    const box = await until(shop, guard, 'Não foi possível abrir o Mercador.', signal);
    opened = true;
    const list = button('button[data-lview="lista"]', box);
    if (list && !list.classList.contains('on')) {
      throw new Error('Selecione Lista no Mercador e inicie novamente.');
    }
    const row = await until(
      () => readRow(rule.name),
      guard,
      'Confira o item e o modo Lista no Mercador.',
      signal,
    );
    guard();
    const order = quote(rule, row.owned);
    if (!order || stock(product) !== row.owned) return;
    if (order.cost > row.balance)
      throw new Error('Saldo insuficiente para completar ' + rule.name + '.');
    row.input.scrollIntoView({ block: 'nearest' });
    report(
      `Pedido em 2 s · ${order.quantity} × ${rule.name} · ฿ ${order.cost.toLocaleString('pt-BR')}`,
    );
    row.input.value = String(order.quantity);
    row.input.dispatchEvent(new Event('input', { bubbles: true }));
    row.input.dispatchEvent(new Event('change', { bubbles: true }));
    // Let the player pause before submitting, then read the live controls again.
    await waitForTick(2000, signal);
    const checked = await until(
      () => {
        const latest = readRow(rule.name);
        if (
          latest &&
          latest.input.valueAsNumber === order.quantity &&
          latest.input.validity.valid &&
          verifiedTotal(
            latest.total.firstChild?.textContent ?? '',
            latest.total.querySelector('small')?.textContent ?? '',
            product.price,
            order.quantity,
          )
        )
          return latest;
      },
      guard,
      'Preço ou quantidade divergente. Confira o Mercador.',
      signal,
    );
    guard();
    if (checked.owned !== row.owned || stock(product) !== row.owned || checked.balance < order.cost)
      return;
    pending = true;
    checked.buy.click();
    report('Aguardando estoque de ' + rule.name + '…');
    await until(
      () => {
        const current = stock(product);
        return current !== undefined && current >= rule.target;
      },
      guard,
      'Compra não confirmada. Confira o estoque antes de retomar.',
      signal,
      12000,
    );
    pending = false;
    return order;
  } finally {
    events.forEach((type) => document.removeEventListener(type, interrupt, true));
    const box = shop();
    if (opened && box && !pending && !interrupted && !signal.aborted && session() === account)
      button('.jan-rod button[data-fechar]', box)?.click();
  }
}
