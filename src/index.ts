import css from './panel.css?inline';
import { groups, products, quote, valid, type Rule } from './stock';
import { busy, monitorWidget, replenish, session, stock, waitForTick } from './merchant';
import { mountAltar } from './altar-panel';

declare const chrome: {
  storage: {
    local: {
      get(key: string): Promise<{ rules?: Rule[] }>;
      set(value: { rules: Rule[] }): Promise<void>;
    };
  };
};
const fmt = (n: number) => n.toLocaleString('pt-BR');
const host = document.createElement('div');
host.id = 'oip-provisoes';
const root = host.attachShadow({ mode: 'closed' });
const style = document.createElement('style');
style.textContent = css;
root.innerHTML = `
<section aria-label="Provisões">
  <header>
    <span class="grip" aria-hidden="true">⠿</span>
    <strong>Provisões</strong>
    <span id="mode">Pausado</span>
    <button id="fold" aria-expanded="true" aria-label="Recolher painel">−</button>
  </header>
  <div id="altarMini" hidden>
    <span id="altarMiniPoints"></span>
    <button id="altarMiniStop" aria-label="Parar sacrifícios">Parar</button>
  </div>
  <div id="body">
    <nav aria-label="Ferramentas">
      <button id="supplyTab" aria-pressed="true">Reposição</button>
      <button id="altarTab" aria-pressed="false">Altar do Moria</button>
    </nav>
    <div id="supply">
    <div class="table">
      <div class="grid labels"><span>Item</span><span>Agora</span><span>Mínimo</span><span>Até</span></div>
      <div id="items"></div>
    </div>
    <footer>
      <p>Ao ficar abaixo do mínimo, completa até a meta.</p>
      <div class="summary"><span>Reposição agora</span><b id="cost">฿ 0</b></div>
      <div id="status" role="status">Marque os itens e ajuste os limites.</div>
      <button id="toggle">Salvar e iniciar</button>
    </footer>
    </div>
    <div id="altar" hidden></div>
  </div>
</section>`;
root.prepend(style);
const get = <T extends HTMLElement = HTMLElement>(selector: string) =>
  root.querySelector<T>(selector)!;
const status = get('#status');
const toggle = get<HTMLButtonElement>('#toggle');
const fold = get('#fold');
const mode = get('#mode');
const section = get('section');
const report = (message: string) => {
  if (status.textContent !== message) status.textContent = message;
};
const rows = products.map((product) => {
  const group = groups.find((g) => g.chip === product.chip)!;
  const items = get('#items');
  if (group.items[0][0] === product.name) {
    const title = document.createElement('h3');
    title.textContent = group.title;
    items.append(title);
  }
  const row = document.createElement('div');
  row.className = 'grid item';
  const name = product.name;
  row.innerHTML = `<label><input type="checkbox"><span>${name}</span></label>
    <span class="stock">—</span>
    <input type="number" min="1" step="1" aria-label="Mínimo de ${name}">
    <input type="number" min="1" step="1" aria-label="Completar até para ${name}">`;
  row.title = '฿ ' + fmt(product.price) + ' por unidade';
  items.append(row);
  const [selected, min, target] = row.querySelectorAll('input');
  const current = row.querySelector<HTMLElement>('.stock')!;
  return {
    product,
    row,
    selected,
    min,
    target,
    current,
    rule: (): Rule => ({ name, min: min.valueAsNumber, target: target.valueAsNumber }),
  };
});

let run: AbortController | undefined;
let altarRunning = false;
function showMode() {
  section.classList.toggle('active', !!run || altarRunning);
  mode.textContent = altarRunning ? 'Altar ativo' : run ? 'Ativo' : 'Pausado';
}
let ready = false;
let lastPurchase = '';
function update() {
  let total = 0;
  let missing = false;
  let invalid = false;
  let chosen = 0;
  for (const { product, row, selected, min, target, current, rule } of rows) {
    const owned = stock(product);
    const text = owned === undefined ? '—' : fmt(owned);
    if (current.textContent !== text) current.textContent = text;
    selected.disabled = !!run;
    min.disabled = target.disabled = !!run || !selected.checked;
    const active = selected.checked;
    const order = active && quote(rule(), owned);
    row.classList.toggle('low', !!order);
    row.classList.toggle('selected', active);
    if (!active) continue;
    chosen++;
    if (owned === undefined) missing = true;
    if (!valid(rule())) invalid = true;
    if (order) total += order.cost;
  }
  get('#cost').textContent = missing || invalid ? '—' : '฿ ' + fmt(total);
  toggle.disabled = !run && (!ready || !chosen || invalid);
  if (!run && ready && invalid) report('Use números inteiros. Mínimo ≥ 1 e Até ≥ Mínimo.');
}

function showRunning(active: boolean) {
  showMode();
  toggle.textContent = active ? 'Pausar' : 'Salvar e iniciar';
  update();
}

function stop(reason: string) {
  run?.abort();
  run = undefined;
  showRunning(false);
  report(reason);
}

async function start() {
  const account = session();
  if (!account || busy()) return report('Entre no jogo e feche os menus antes de iniciar.');
  const rules = rows.filter((r) => r.selected.checked).map((r) => r.rule());
  if (!rules.length || !rules.every(valid)) return;
  const controller = new AbortController();
  run = controller;
  showRunning(true);
  report('Iniciando…');
  try {
    await navigator.locks.request('oip-provisoes', { ifAvailable: true }, async (lock) => {
      if (!lock) throw new Error('Já existe uma aba monitorando este jogo.');
      if (run !== controller) return;
      await chrome.storage.local.set({ rules });
      if (run !== controller) return;
      const ensureCounters = monitorWidget(controller.signal);
      let next = 0;
      while (run === controller) {
        if (session() !== account) throw new Error('Sessão alterada. Confira os itens e reinicie.');
        if (busy()) report('Aguardando fechar a janela ou o menu do jogo.');
        else {
          ensureCounters();
          const sorted = [...rules.slice(next), ...rules.slice(0, next)];
          const stocks = sorted.map((rule) => stock(products.find((p) => p.name === rule.name)!));
          const index = sorted.findIndex((rule, i) => quote(rule, stocks[i]));
          if (stocks.includes(undefined)) report('Aguardando os contadores do jogo…');
          else if (index === -1) report(lastPurchase || 'Monitorando o estoque. Tudo em dia.');
          else {
            const rule = sorted[index];
            next = (rules.indexOf(rule) + 1) % rules.length;
            const order = await replenish(rule, controller.signal, account, report);
            if (run !== controller) return;
            if (order) {
              lastPurchase = `Última compra · ${fmt(order.quantity)} × ${rule.name} · ฿ ${fmt(order.cost)}`;
              report(lastPurchase);
            } else report('Revisando o estoque atualizado…');
          }
        }
        await waitForTick(5000, controller.signal);
      }
    });
  } catch (error) {
    if (run === controller)
      stop(error instanceof Error ? error.message : 'Confira a extensão e recarregue o jogo.');
  }
}
toggle.onclick = () =>
  run ? stop('Pausado. Ajuste os limites ou inicie novamente.') : void start();
get('#supply').addEventListener('input', () => {
  report('Os limites serão salvos ao iniciar.');
  update();
});
for (const event of ['keydown', 'keyup', 'keypress', 'pointerdown', 'click', 'wheel'])
  root.addEventListener(event, (e) => e.stopPropagation());
fold.onclick = () => {
  const body = get('#body');
  body.hidden = !body.hidden;
  fold.textContent = body.hidden ? '+' : '−';
  fold.setAttribute('aria-expanded', String(!body.hidden));
  fold.setAttribute('aria-label', body.hidden ? 'Expandir painel' : 'Recolher painel');
  clamp();
};
function clamp(x = section.getBoundingClientRect().left, y = section.getBoundingClientRect().top) {
  section.style.left = Math.max(0, Math.min(x, innerWidth - section.offsetWidth)) + 'px';
  section.style.top = Math.max(0, Math.min(y, innerHeight - section.offsetHeight)) + 'px';
  section.style.right = 'auto';
}
const header = get('header');
header.onpointerdown = (e) => {
  if (e.button !== 0 || e.target === fold) return;
  header.setPointerCapture(e.pointerId);
  const { left, top } = section.getBoundingClientRect();
  const dx = e.clientX - left;
  const dy = e.clientY - top;
  header.onpointermove = (event) => clamp(event.clientX - dx, event.clientY - dy);
};
header.onlostpointercapture = () => {
  header.onpointermove = null;
};
window.addEventListener('resize', () => clamp());
window.addEventListener('pagehide', () => stop('Pausado ao sair do jogo.'));

async function mount() {
  document.body.append(host);
  mountAltar(
    root,
    (active) => {
      altarRunning = active;
      showMode();
    },
    () => clamp(),
  );
  try {
    const { rules } = await chrome.storage.local.get('rules');
    for (const row of rows) {
      const saved = rules?.find((r) => r.name === row.product.name && valid(r));
      row.selected.checked = !!saved;
      row.min.value = String(saved?.min ?? 1);
      row.target.value = String(saved?.target ?? 1);
    }
    ready = true;
    if (rules?.length) report('Confira os limites salvos antes de iniciar.');
  } catch {
    report('Falha ao carregar os limites. Recarregue o jogo.');
  }
  update();
  document.addEventListener('visibilitychange', update);
  setInterval(update, 1500);
}
if (/^\/jogar\/?$/.test(location.pathname) && !document.getElementById(host.id)) void mount();
