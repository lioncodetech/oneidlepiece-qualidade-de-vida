import { altarMax, altarWindow, fillAltar, readPreview } from './altar';
import { busy, button, session, waitForTick } from './merchant';

export function mountAltar(
  root: ShadowRoot,
  running: (active: boolean) => void,
  resize: () => void,
) {
  const get = <T extends HTMLElement = HTMLElement>(id: string) => root.querySelector<T>('#' + id)!;
  const panel = get('altar');
  panel.innerHTML = `
    <div class="summary"><strong>Barra do altar</strong><b id="meter">— / 40.000</b></div>
    <progress id="progress" max="40000" aria-label="Pontos do altar"></progress>
    <p id="remaining"></p>
    <label>Usar piratas de
      <select id="stars">
        <option value="1">1★</option>
        <option value="2">1★ a 2★</option>
        <option value="3">1★ a 3★</option>
        <option value="4" selected>1★ a 4★ · até Raro</option>
      </select>
    </label>
    <p>Até 50 por lote. Para ao encher a barra ou quando não houver mais piratas que caibam. Não resgata bônus.</p>
    <p>Pode recolher o painel e minimizar a janela. Mantenha o altar aberto no jogo.</p>
    <p class="danger">O sacrifício é permanente. Trave antes os piratas que deseja guardar, inclusive os de 4★.</p>
    <div id="altarStatus" role="status">Abra o altar para conferir a barra e os filtros do jogo.</div>
    <button id="openAltar">Abrir altar pelo Porto</button>
    <label id="acceptRow" hidden><input type="checkbox" id="accept"> <span id="terms"></span></label>
    <button id="fill" hidden>Encher até 40.000 pontos</button>
    <button id="halt" hidden>Parar sacrifícios</button>`;
  const cap = get<HTMLSelectElement>('stars');
  const accept = get<HTMLInputElement>('accept');
  const start = get<HTMLButtonElement>('fill');
  const open = get<HTMLButtonElement>('openAltar');
  const stop = get<HTMLButtonElement>('halt');
  const mini = get('altarMini');
  const miniPoints = get('altarMiniPoints');
  const miniStop = get<HTMLButtonElement>('altarMiniStop');
  const meter = get<HTMLProgressElement>('progress');
  const fmt = (n: number) => n.toLocaleString('pt-BR');
  let task: AbortController | undefined;
  let opening = false;
  let approval: { account: string; stars: number; current: number } | undefined;
  const report = (text: string) => {
    get('altarStatus').textContent = text;
    if (task) render();
  };
  const reset = () => {
    accept.checked = false;
    approval = undefined;
  };
  function render() {
    const box = altarWindow();
    const p = box && readPreview(box);
    if (p) meter.value = p.current;
    else meter.removeAttribute('value');
    get('meter').textContent = `${p ? fmt(p.current) : '—'} / ${fmt(altarMax)}`;
    mini.hidden = !task;
    miniPoints.textContent = get('meter').textContent + ' pontos';
    const status = !box
      ? 'Aguardando o altar.'
      : !p
        ? 'Barra ou seleção não reconhecida.'
        : p.current === altarMax
          ? 'Altar cheio.'
          : p.selected && !task
            ? 'Limpe os piratas já selecionados no jogo.'
            : `Faltam ${fmt(altarMax - p.current)} pontos.`;
    get('remaining').textContent = status;
    if (
      approval &&
      (approval.account !== session() ||
        approval.stars !== Number(cap.value) ||
        approval.current !== p?.current ||
        p.selected)
    )
      reset();
    const canStart = !!p && !p.selected && p.current < altarMax && !task && !opening;
    open.hidden = !!box || !!task;
    open.disabled = opening;
    start.hidden = !canStart;
    get('acceptRow').hidden = !canStart;
    get('terms').textContent =
      `Autorizo sacrificar permanentemente piratas de até ${cap.value}★ nesta execução.`;
    start.disabled = !approval;
    stop.hidden = !task;
    cap.disabled = !!task;
  }
  function show(altar: boolean) {
    get('supply').hidden = altar;
    panel.hidden = !altar;
    get('supplyTab').setAttribute('aria-pressed', String(!altar));
    get('altarTab').setAttribute('aria-pressed', String(altar));
    reset();
    render();
    resize();
  }
  get('supplyTab').onclick = () => show(false);
  get('altarTab').onclick = () => show(true);
  cap.onchange = () => {
    reset();
    render();
  };
  accept.onchange = () => {
    const account = session();
    const box = altarWindow();
    const p = box && readPreview(box);
    if (accept.checked && account && p && !p.selected)
      approval = { account, current: p.current, stars: Number(cap.value) };
    else reset();
    render();
  };
  open.onclick = async () => {
    const account = session();
    const porto = button('button[data-tb="porto"]');
    if (!account || busy() || !porto) return report('Feche os outros menus e tente novamente.');
    opening = true;
    report('Abrindo o altar…');
    render();
    try {
      porto.click();
      const signal = AbortSignal.timeout(6000);
      let sent = false;
      while (!signal.aborted && session() === account && !altarWindow()) {
        const altar = button('#submenu button[data-sm="altar"]');
        if (!sent && altar && altar.textContent?.trim() === 'Altar do Moria') {
          sent = true;
          altar.click();
        }
        await waitForTick(200, signal, 'game');
      }
      report(
        altarWindow()
          ? 'Confira os filtros e deixe o altar aberto até terminar.'
          : 'Abra Porto → Altar do Moria no jogo.',
      );
    } finally {
      opening = false;
      render();
    }
  };
  start.onclick = async () => {
    render();
    if (task || !approval || !accept.checked || start.disabled || start.hidden) return;
    const { account, stars, current } = approval;
    reset();
    const controller = new AbortController();
    task = controller;
    running(true);
    render();
    const cancel = () => {
      controller.abort();
      report('Parado. Confira o último lote e limpe qualquer seleção antes de reiniciar.');
    };
    stop.onclick = cancel;
    miniStop.onclick = cancel;
    const intervene = (e: Event) => {
      if (!e.isTrusted || e.target === root.host) return;
      if (
        e.target instanceof Element &&
        e.target.closest(
          '#modal-caixa [data-altp],#modal-caixa [data-altar],#modal-caixa [data-altarsel],#modal-caixa [data-fechar],#modal-caixa .pg-barra, #modal-caixa [data-altdir]',
        )
      )
        cancel();
    };
    document.addEventListener('click', intervene, { capture: true, signal: controller.signal });
    window.addEventListener('pagehide', cancel, { signal: controller.signal });
    try {
      await navigator.locks.request('oip-altar', { ifAvailable: true }, async (lock) => {
        if (!lock) throw new Error('O altar já está ativo em outra aba.');
        const box = altarWindow();
        if (!box || readPreview(box)?.current !== current)
          throw new Error('A barra mudou. Revise o altar.');
        report('Conferindo o depósito…');
        const result = await fillAltar(stars, account, controller.signal, report);
        if (!controller.signal.aborted) report(result);
      });
    } catch (error) {
      if (!controller.signal.aborted)
        report(error instanceof Error ? error.message : 'Confira o altar antes de reiniciar.');
    } finally {
      controller.abort();
      stop.onclick = miniStop.onclick = null;
      task = undefined;
      running(false);
      render();
    }
  };
  setInterval(() => {
    if (!panel.hidden && !get('body').hidden) render();
  }, 1000);
}
