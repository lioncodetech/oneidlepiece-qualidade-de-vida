import { count } from './stock.ts';
import { button, session, visible, waitForTick } from './merchant.ts';

export const altarMax = 40000;
const batchLimit = 50;
const values = [1, 5, 20, 60, 250, 1000, 20000];
export type Offering = { id: string; points: number };
export type Preview = { current: number; selected: number; points: number; projected: number };

export function parsePreview(bar: string, selection: string): Preview | undefined {
  const meter = bar
    .trim()
    .match(/^([\d.]+)\s*\/\s*([\d.]+)\s+pontos(?:\s*\+([\d.]+)\s*→\s*([\d.]+))?$/);
  const footer = selection.trim().match(/^(\d+)\s+selecionado\(s\)\s*·\s*\+([\d.]+)\s+pontos$/);
  if (!meter || !footer || count(meter[2]) !== altarMax) return;
  const current = count(meter[1]),
    selected = count(footer[1]),
    points = count(footer[2]);
  if (
    current === undefined ||
    selected === undefined ||
    points === undefined ||
    selected > batchLimit ||
    current + points > altarMax ||
    (selected === 0) !== (points === 0)
  )
    return;
  const projected = current + points;
  if (
    selected ? count(meter[3]) !== points || count(meter[4]) !== projected : meter[3] !== undefined
  )
    return;
  return { current, selected, points, projected };
}

function eligible(points: number, maxStars: number) {
  return (
    Number.isInteger(maxStars) &&
    maxStars >= 1 &&
    maxStars <= 4 &&
    values.slice(0, maxStars).includes(points)
  );
}

export function planBatch(cards: Offering[], current: number, maxStars: number) {
  const plan: Offering[] = [];
  if (!Number.isSafeInteger(current) || current < 0 || current >= altarMax) return plan;
  const ids = new Set<string>();
  let left = altarMax - current;
  // The allowed values divide one another. Prefer large fitting values only
  // for the final partial batch, keeping low values for the last few points.
  const allowed = cards.filter((c) => eligible(c.points, maxStars));
  const order =
    allowed.slice(0, batchLimit).reduce((sum, c) => sum + c.points, 0) > left
      ? [...cards].sort((a, b) => b.points - a.points)
      : cards;
  for (const card of order) {
    if (!card.id || ids.has(card.id) || !values.includes(card.points))
      throw new Error('Pirata ou pontuação inválida.');
    ids.add(card.id);
    if (!eligible(card.points, maxStars) || card.points > left || plan.length >= batchLimit)
      continue;
    plan.push(card);
    left -= card.points;
  }
  return plan;
}

export function matchesBatch(
  preview: Preview,
  actual: Offering[],
  expected: Offering[],
  before: number,
  maxStars: number,
) {
  const planned = new Map(expected.map((c) => [c.id, c.points]));
  const total = actual.reduce((sum, c) => sum + c.points, 0);
  return (
    planned.size > 0 &&
    planned.size <= batchLimit &&
    planned.size === expected.length &&
    actual.length === expected.length &&
    new Set(actual.map((c) => c.id)).size === actual.length &&
    actual.every((c) => c.id && planned.get(c.id) === c.points && eligible(c.points, maxStars)) &&
    preview.current === before &&
    preview.selected === actual.length &&
    preview.points === total &&
    preview.projected === before + total &&
    preview.projected <= altarMax
  );
}

export function altarWindow() {
  const box = document.querySelector<HTMLElement>('#modal #modal-caixa');
  if (visible(box) && box.querySelector('.jan-t')?.textContent?.trim() === 'Altar do Moria')
    return box;
}

export function readPreview(box: HTMLElement) {
  return parsePreview(
    box.querySelector('.alt-total')?.textContent ?? '',
    box.querySelector('.jan-rod .alt-rod')?.textContent ?? '',
  );
}

function cards(box: HTMLElement) {
  return [...box.querySelectorAll<HTMLButtonElement>('button.alt-p[data-altp]')]
    .filter(visible)
    .map((el) => {
      const text = el.querySelector('.alt-pt')?.textContent?.trim() ?? '';
      const points = count(text.match(/^\+([\d.]+)$/)?.[1]);
      return {
        el,
        id: el.dataset.altp ?? '',
        points: points ?? 0,
        selected: el.classList.contains('on'),
      };
    });
}

function control(box: HTMLElement, action: string) {
  return button(`.jan-rod button[data-altar="${action}"]`, box);
}

const discrepancy = 'A prévia mudou. Revise a seleção antes de reiniciar.';
const fmt = (n: number) => n.toLocaleString('pt-BR');

export async function fillAltar(
  maxStars: number,
  account: string,
  signal: AbortSignal,
  report: (text: string) => void,
) {
  const guard = () => {
    if (
      signal.aborted ||
      session() !== account ||
      visible(document.querySelector<HTMLElement>('#rec-ov'))
    )
      throw new Error('Execução interrompida. Confira o altar.');
    const box = altarWindow();
    if (!box) throw new Error('Abra Porto → Altar do Moria para iniciar.');
    return box;
  };
  const clean = () => {
    const box = guard();
    const meter = readPreview(box);
    if (!meter) throw new Error('Não foi possível validar a barra do altar.');
    if (meter.selected || cards(box).some((c) => c.selected))
      throw new Error('Limpe a seleção no altar antes de iniciar.');
    return meter.current;
  };

  let current = clean(),
    used = 0;
  const seen = new Set<string>();
  while (current < altarMax) {
    const box = guard();
    const available = cards(box).filter((c) => !c.el.disabled);
    if (available.some((c) => seen.has(c.id)))
      throw new Error('O depósito ainda não atualizou. Confira o último lote.');
    const plan = planBatch(available, current, maxStars);
    if (!plan.length) {
      const next = button('button[data-pag-altar="proxima"]', box);
      const page = box.querySelector<HTMLInputElement>('input[data-pag-altar-ir]')?.valueAsNumber;
      if (!next || !page) return 'Sem piratas compatíveis com o limite e os pontos restantes.';
      report('Buscando piratas na página ' + (page + 1) + '…');
      next.click();
      await waitForTick(500, signal);
      if (
        guard().querySelector<HTMLInputElement>('input[data-pag-altar-ir]')?.valueAsNumber !==
          page + 1 ||
        clean() !== current
      )
        throw new Error(discrepancy);
      continue;
    }
    const check = (expected: Offering[]) => {
      const live = guard();
      const p = readPreview(live);
      const chosen = cards(live).filter((c) => c.selected);
      if (chosen.some((c) => c.el.disabled)) throw new Error(discrepancy);
      if (!p || !matchesBatch(p, chosen, expected, current, maxStars)) throw new Error(discrepancy);
      return p;
    };

    // Let the game repaint without ever clicking the same selection twice.
    const waitForSelection = async (previous: number) => {
      const deadline = Date.now() + 2000;
      while (readPreview(guard())?.selected === previous) {
        if (Date.now() >= deadline) throw new Error(discrepancy);
        await waitForTick(100, signal);
      }
    };

    // Only use the native shortcut when all 50 expected IDs can be audited on this page.
    let bulk: HTMLButtonElement | undefined;
    if (
      plan.length === batchLimit &&
      maxStars >= 3 &&
      box.querySelector<HTMLInputElement>('input[data-pag-altar-ir]')?.valueAsNumber === 1
    ) {
      if (plan.every((c) => c.points <= 20)) bulk = control(box, 'menores');
      if (plan.every((c) => c.points === 60)) bulk = control(box, 'raros');
    }
    if (bulk) {
      bulk.click();
      await waitForTick(250, signal);
      await waitForSelection(0);
    } else {
      for (const [index, card] of plan.entries()) {
        const live = cards(guard()).find((c) => c.id === card.id && c.points === card.points);
        if (!live || live.selected || live.el.disabled) throw new Error(discrepancy);
        live.el.click();
        if (index % 5 === 4 || index === plan.length - 1) await waitForTick(100, signal);
        await waitForSelection(index);
        check(plan.slice(0, index + 1));
      }
    }
    const preview = check(plan);
    report(`Lote de ${plan.length} · +${fmt(preview.points)} pontos. Envio em 2 s.`);
    await waitForTick(2000, signal);
    check(plan);
    const submit = control(guard(), 'sacrificar');
    if (!submit || submit.textContent?.trim() !== 'Sacrificar ' + plan.length)
      throw new Error(discrepancy);
    submit.click();
    report('Aguardando o altar. Se o jogo pedir confirmação, revise o lote.');
    const deadline = Date.now() + 30000;
    while (true) {
      await waitForTick(300, signal);
      const live = guard();
      const after = readPreview(live);
      if (after && after.current !== current && after.current !== preview.projected)
        throw new Error(discrepancy);
      if (
        after?.current === preview.projected &&
        !after.selected &&
        !cards(live).some((c) => c.selected || plan.some((p) => p.id === c.id))
      )
        break;
      if (Date.now() >= deadline)
        throw new Error('O altar não confirmou o lote. Confira a barra antes de reiniciar.');
    }
    for (const card of plan) seen.add(card.id);
    used += plan.length;
    current = preview.projected;
    report(`${fmt(used)} sacrificados · ${fmt(current)} pontos.`);
    if (current === altarMax) break;
    await waitForTick(600, signal);
    if (clean() !== current) throw new Error(discrepancy);
  }
  return `Altar cheio · ${fmt(altarMax)} pontos. ${fmt(used)} sacrificados nesta execução.`;
}
