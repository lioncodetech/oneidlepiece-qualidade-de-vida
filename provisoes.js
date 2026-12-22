(function() {
	//#region src/panel.css?inline
	var panel_default = ":host {\n  all: initial;\n  color-scheme: dark;\n}\n* {\n  box-sizing: border-box;\n}\nsection {\n  position: fixed;\n  z-index: 2147483645;\n  top: min(17vh, 155px);\n  right: 14px;\n  width: min(392px, 100vw);\n  max-height: 82vh;\n  display: flex;\n  flex-direction: column;\n  border: 1px solid #93653f;\n  border-radius: 12px;\n  overflow: hidden;\n  color: #fff1d2;\n  background: #221717;\n  box-shadow: 0 10px 32px #0009;\n  font:\n    13px/1.35 'Segoe UI',\n    sans-serif;\n  font-variant-numeric: tabular-nums;\n}\nheader,\nfooter,\n.table {\n  padding: 0 12px;\n}\nheader,\n.summary,\nlabel {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n}\nheader {\n  background: linear-gradient(#503328, #38201c);\n  border-bottom: 1px solid #775032;\n  min-height: 44px;\n  cursor: grab;\n  user-select: none;\n  touch-action: none;\n}\nheader:active {\n  cursor: grabbing;\n}\nstrong {\n  font-size: 16px;\n  color: #ffdd97;\n}\n.grip {\n  font-size: 17px;\n  color: #c59360;\n}\n#mode {\n  margin-left: auto;\n  font-size: 12px;\n  color: #edc598;\n}\n#mode::before {\n  content: '●';\n  margin-right: 5px;\n}\n.active #mode {\n  color: #97e2ac;\n}\nsection:has([hidden]) {\n  width: min(224px, 100vw);\n}\n#body:not([hidden]) {\n  display: flex;\n  flex-direction: column;\n  min-height: 0;\n  overflow: auto;\n  overscroll-behavior: contain;\n}\n.table {\n  overflow: auto;\n  min-height: 88px;\n  scrollbar-width: thin;\n  scrollbar-color: #83563d #221717;\n}\n.grid {\n  display: grid;\n  grid-template-columns: minmax(0, 1fr) 15% 19% 19%;\n  align-items: center;\n  gap: 6px;\n}\n.labels {\n  position: sticky;\n  z-index: 1;\n  top: 0;\n  background: #221717;\n  padding: 9px 0;\n  color: #d9bc9c;\n  font-size: 12px;\n  text-align: right;\n}\n.labels span:first-child {\n  text-align: left;\n}\nh3 {\n  color: #f4bd6f;\n  font-size: 11px;\n  letter-spacing: 1.3px;\n  text-transform: uppercase;\n  border-bottom: 1px solid #58392f;\n  padding: 6px 0;\n  margin: 0 0 3px;\n}\n.item {\n  min-height: 36px;\n  color: #decbba;\n}\n.selected {\n  color: #ffefcd;\n}\nlabel {\n  cursor: pointer;\n  line-height: 1.1;\n  overflow-wrap: anywhere;\n}\ninput,\nbutton {\n  font: inherit;\n  margin: 0;\n}\ninput[type='checkbox'] {\n  accent-color: #ffc063;\n  width: 15px;\n  height: 15px;\n  flex-shrink: 0;\n  cursor: pointer;\n}\ninput[type='number'] {\n  appearance: textfield;\n  min-width: 0;\n  width: 100%;\n  padding: 5px 4px;\n  color: #fff4d8;\n  background: #140e0d;\n  border: 1px solid #98704f;\n  border-radius: 5px;\n  text-align: right;\n}\ninput::-webkit-inner-spin-button,\ninput::-webkit-outer-spin-button {\n  appearance: none;\n}\ninput:disabled {\n  opacity: 0.65;\n}\n.selected input:disabled {\n  opacity: 1;\n  border-color: #664433;\n}\n:focus-visible {\n  outline: 2px solid #ffca7e;\n  outline-offset: 1px;\n}\n.stock {\n  text-align: right;\n  font-size: 12px;\n  overflow-wrap: anywhere;\n  color: #d4beab;\n}\n.selected .stock {\n  color: #99dfae;\n}\n.low .stock {\n  color: #ffae6a;\n  font-weight: 700;\n}\nfooter {\n  padding-block: 10px 12px;\n  border-top: 1px solid #694431;\n  background: #30201d;\n}\np {\n  margin: 0 0 7px;\n  font-size: 12px;\n  color: #e3c9b0;\n}\n.summary {\n  justify-content: space-between;\n}\n.summary b {\n  color: #ffca76;\n}\n#status {\n  margin: 7px 0 10px;\n  color: #ffddab;\n  font-size: 12px;\n  overflow-wrap: anywhere;\n}\nbutton {\n  border: 1px solid #a4774d;\n  border-radius: 6px;\n  cursor: pointer;\n  font-weight: 700;\n}\nbutton:hover:enabled {\n  filter: brightness(1.13);\n}\nbutton:disabled {\n  cursor: default;\n  opacity: 0.55;\n}\n#fold {\n  width: 27px;\n  height: 26px;\n  background: #301c17;\n  color: #ffdc95;\n  font-size: 16px;\n}\n#toggle {\n  width: 100%;\n  min-height: 34px;\n  background: #efb864;\n  color: #2b1a10;\n}\n.active #toggle {\n  background: #632e23;\n  color: #ffdfbd;\n}\n@media (max-height: 520px) {\n  section {\n    top: 2vh;\n    max-height: 96vh;\n  }\n}\n";
	//#endregion
	//#region src/stock.ts
	var groups = [
		{
			title: "Curas",
			chip: "p",
			items: [
				["Onigiri", 30],
				["Carne", 60],
				["Carne Grande", 120],
				["Banquete", 250],
				["Banquete do Baratie", 600],
				["Carne de Rei do Mar", 1500]
			]
		},
		{
			title: "Frascos",
			chip: "f",
			items: [
				["Frasco de Sombra", 5],
				["Frasco Reforçado", 60],
				["Frasco de Kairoseki", 250],
				["Frasco Real", 750]
			]
		},
		{
			title: "Revives",
			chip: "r",
			items: [["Remédio do Chopper", 600], ["Elixir da Doutora", 5e3]]
		}
	];
	var products = groups.flatMap(({ items, chip }) => items.map(([name, price]) => ({
		name,
		price,
		chip
	})));
	function count(text) {
		const value = text?.trim();
		if (!value || !/^(?:0|[1-9]\d*|[1-9]\d{0,2}(?:\.\d{3})+)$/.test(value)) return;
		const n = Number(value.replaceAll(".", ""));
		if (Number.isSafeInteger(n)) return n;
	}
	function valid(rule) {
		return products.some((p) => p.name === rule.name && Number.isSafeInteger(p.price * rule.target)) && Number.isSafeInteger(rule.min) && Number.isSafeInteger(rule.target) && rule.min > 0 && rule.target >= rule.min;
	}
	function quote(rule, stock) {
		if (!valid(rule) || stock === void 0 || !Number.isSafeInteger(stock) || stock < 0 || stock >= rule.min) return;
		const product = products.find((p) => p.name === rule.name);
		const quantity = rule.target - stock;
		return {
			quantity,
			cost: quantity * product.price
		};
	}
	function verifiedTotal(total, detail, price, quantity) {
		const amount = total.trim().match(/^฿\s*([\d.]+)$/);
		const unit = detail.trim().match(/^(?:([\d.]+)\s*×\s*)?฿\s*([\d.]+)\s*un\.$/);
		return !!amount && !!unit && count(amount[1]) === price * quantity && (unit[1] ? count(unit[1]) : 1) === quantity && count(unit[2]) === price;
	}
	//#endregion
	//#region src/merchant.ts
	function visible(el) {
		return !!el && el.getClientRects().length > 0 && getComputedStyle(el).visibility === "visible";
	}
	function button(selector, root = document) {
		const elements = root.querySelectorAll(selector);
		if (elements.length === 1 && visible(elements[0]) && !elements[0].disabled) return elements[0];
	}
	function session() {
		const server = document.querySelector("#server");
		if (visible(server) && server.title.startsWith("Conectado como ")) return server.title;
	}
	function stock(product) {
		const slots = document.querySelectorAll(`#widget button.au-slot[data-chip="${product.chip}"][data-n="${product.name}"]`);
		if (slots.length === 1) return count(slots[0].querySelector("em")?.textContent);
	}
	function busy() {
		return visible(document.querySelector("#rec-ov")) || visible(document.querySelector("#modal")) || visible(document.querySelector("#submenu")) || document.activeElement?.matches("input,textarea,[contenteditable=true]");
	}
	function monitorWidget(signal) {
		const style = document.createElement("style");
		style.textContent = `
    #widget > .au-corpo, #widget > .au-rod {display:none!important}
    #widget #au-min {transform:rotate(-90deg)}
  `;
		const onToggle = (event) => {
			const toggle = button("#widget #au-min");
			if (!toggle || !toggle.contains(event.target) || toggle.textContent?.trim() !== "▾") return;
			event.preventDefault();
			event.stopImmediatePropagation();
			if (style.isConnected) style.remove();
			else document.head.append(style);
		};
		document.addEventListener("click", onToggle, {
			capture: true,
			signal
		});
		signal.addEventListener("abort", () => {
			if (!style.isConnected) return;
			const toggle = button("#widget #au-min");
			if (toggle?.textContent?.trim() === "▾") toggle.click();
			style.remove();
		}, { once: true });
		return () => {
			const toggle = button("#widget #au-min");
			if (!signal.aborted && toggle?.textContent?.trim() === "▸") {
				if (!style.isConnected) document.head.append(style);
				toggle.click();
			}
		};
	}
	function shop() {
		const box = document.querySelector("#modal #modal-caixa");
		if (visible(box) && box.querySelector(".jan-t")?.textContent?.trim() === "Mercador · Bartolo") return box;
	}
	function readRow(name) {
		const box = shop();
		if (!box) return;
		const buy = button(`button[data-comprar="${name}"]`, box);
		const row = buy?.closest(".lrow");
		if (!buy || buy.textContent?.trim() !== "Comprar" || !row || row.querySelector(".f1 b")?.textContent?.trim() !== name) return;
		const text = row.querySelector(".f1 .dim2")?.textContent;
		const owned = count(text?.match(/\btem\s+([\d.]+)\s*$/)?.[1]);
		const input = row.querySelector(`input[type="number"][data-qn="${name}"]`);
		const total = row.querySelector(`[data-ltot="${name}"]`);
		const wallet = box.querySelector(".jan-rod .wal");
		if (!visible(input) || input.disabled || input.readOnly || !visible(total) || !visible(wallet) || !wallet.querySelector("img[alt=\"฿\"]") || owned === void 0) return;
		const balance = count(wallet.querySelector("b")?.textContent);
		if (balance === void 0) return;
		return {
			buy,
			input,
			owned,
			balance,
			total
		};
	}
	function waitForTick(ms, signal) {
		return new Promise((resolve) => {
			if (signal.aborted) return resolve();
			const end = Date.now() + ms;
			const wake = () => {
				if (Date.now() >= end) finish();
			};
			const changes = new MutationObserver(wake);
			const finish = () => {
				clearTimeout(timer);
				changes.disconnect();
				document.removeEventListener("visibilitychange", wake);
				document.removeEventListener("resume", wake);
				signal.removeEventListener("abort", finish);
				resolve();
			};
			const timer = setTimeout(finish, ms);
			signal.addEventListener("abort", finish, { once: true });
			document.addEventListener("visibilitychange", wake);
			document.addEventListener("resume", wake);
			for (const node of document.querySelectorAll("#widget, #modal, #submenu")) changes.observe(node, {
				subtree: true,
				childList: true,
				characterData: true
			});
		});
	}
	async function until(check, guard, error, signal, timeout = 5e3) {
		const end = Date.now() + timeout;
		while (true) {
			guard();
			const result = check();
			if (result) return result;
			if (Date.now() >= end) throw new Error(error);
			await waitForTick(150, signal);
		}
	}
	async function replenish(rule, signal, account, report) {
		const product = products.find((p) => p.name === rule.name);
		if (!product || !quote(rule, stock(product)) || busy()) return;
		let interrupted = false;
		const interrupt = (e) => {
			if (e instanceof KeyboardEvent && ([
				"Alt",
				"Meta",
				"Control",
				"Shift"
			].includes(e.key) || e.key === "Tab" && (e.altKey || e.ctrlKey || e.metaKey))) return;
			if (e.isTrusted) interrupted = true;
		};
		const events = [
			"pointerdown",
			"keydown",
			"wheel"
		];
		const guard = () => {
			if (signal.aborted || interrupted || session() !== account || visible(document.querySelector("#rec-ov"))) throw new Error("Operação interrompida. Confira o estoque antes de retomar.");
		};
		events.forEach((type) => document.addEventListener(type, interrupt, true));
		let opened = false;
		let pending = false;
		try {
			guard();
			const porto = button("button[data-tb=\"porto\"]");
			if (!porto) throw new Error("Menu Porto indisponível.");
			report("Abrindo o Mercador…");
			porto.click();
			const merchant = await until(() => button("#submenu button[data-sm=\"mercador\"]"), guard, "Mercador indisponível.", signal);
			guard();
			merchant.click();
			const box = await until(shop, guard, "Não foi possível abrir o Mercador.", signal);
			opened = true;
			const list = button("button[data-lview=\"lista\"]", box);
			if (list && !list.classList.contains("on")) throw new Error("Selecione Lista no Mercador e inicie novamente.");
			const row = await until(() => readRow(rule.name), guard, "Confira o item e o modo Lista no Mercador.", signal);
			guard();
			const order = quote(rule, row.owned);
			if (!order || stock(product) !== row.owned) return;
			if (order.cost > row.balance) throw new Error("Saldo insuficiente para completar " + rule.name + ".");
			row.input.scrollIntoView({ block: "nearest" });
			report(`Pedido em 2 s · ${order.quantity} × ${rule.name} · ฿ ${order.cost.toLocaleString("pt-BR")}`);
			row.input.value = String(order.quantity);
			row.input.dispatchEvent(new Event("input", { bubbles: true }));
			row.input.dispatchEvent(new Event("change", { bubbles: true }));
			await waitForTick(2e3, signal);
			const checked = await until(() => {
				const latest = readRow(rule.name);
				if (latest && latest.input.valueAsNumber === order.quantity && latest.input.validity.valid && verifiedTotal(latest.total.firstChild?.textContent ?? "", latest.total.querySelector("small")?.textContent ?? "", product.price, order.quantity)) return latest;
			}, guard, "Preço ou quantidade divergente. Confira o Mercador.", signal);
			guard();
			if (checked.owned !== row.owned || stock(product) !== row.owned || checked.balance < order.cost) return;
			pending = true;
			checked.buy.click();
			report("Aguardando estoque de " + rule.name + "…");
			await until(() => {
				const current = stock(product);
				return current !== void 0 && current >= rule.target;
			}, guard, "Compra não confirmada. Confira o estoque antes de retomar.", signal, 12e3);
			pending = false;
			return order;
		} finally {
			events.forEach((type) => document.removeEventListener(type, interrupt, true));
			const box = shop();
			if (opened && box && !pending && !interrupted && !signal.aborted && session() === account) button(".jan-rod button[data-fechar]", box)?.click();
		}
	}
	//#endregion
	//#region src/index.ts
	var fmt = (n) => n.toLocaleString("pt-BR");
	var host = document.createElement("div");
	host.id = "oip-provisoes";
	var root = host.attachShadow({ mode: "closed" });
	var style = document.createElement("style");
	style.textContent = panel_default;
	root.innerHTML = `
<section aria-label="Provisões">
  <header>
    <span class="grip" aria-hidden="true">⠿</span>
    <strong>Provisões</strong>
    <span id="mode">Pausado</span>
    <button id="fold" aria-expanded="true" aria-label="Recolher painel">−</button>
  </header>
  <div id="body">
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
</section>`;
	root.prepend(style);
	var get = (selector) => root.querySelector(selector);
	var status = get("#status");
	var toggle = get("#toggle");
	var fold = get("#fold");
	var mode = get("#mode");
	var section = get("section");
	var report = (message) => {
		if (status.textContent !== message) status.textContent = message;
	};
	var rows = products.map((product) => {
		const group = groups.find((g) => g.chip === product.chip);
		const items = get("#items");
		if (group.items[0][0] === product.name) {
			const title = document.createElement("h3");
			title.textContent = group.title;
			items.append(title);
		}
		const row = document.createElement("div");
		row.className = "grid item";
		const name = product.name;
		row.innerHTML = `<label><input type="checkbox"><span>${name}</span></label>
    <span class="stock">—</span>
    <input type="number" min="1" step="1" aria-label="Mínimo de ${name}">
    <input type="number" min="1" step="1" aria-label="Completar até para ${name}">`;
		row.title = "฿ " + fmt(product.price) + " por unidade";
		items.append(row);
		const [selected, min, target] = row.querySelectorAll("input");
		return {
			product,
			row,
			selected,
			min,
			target,
			current: row.querySelector(".stock"),
			rule: () => ({
				name,
				min: min.valueAsNumber,
				target: target.valueAsNumber
			})
		};
	});
	var run;
	var ready = false;
	var lastPurchase = "";
	function update() {
		let total = 0;
		let missing = false;
		let invalid = false;
		let chosen = 0;
		for (const { product, row, selected, min, target, current, rule } of rows) {
			const owned = stock(product);
			const text = owned === void 0 ? "—" : fmt(owned);
			if (current.textContent !== text) current.textContent = text;
			selected.disabled = !!run;
			min.disabled = target.disabled = !!run || !selected.checked;
			const active = selected.checked;
			const order = active && quote(rule(), owned);
			row.classList.toggle("low", !!order);
			row.classList.toggle("selected", active);
			if (!active) continue;
			chosen++;
			if (owned === void 0) missing = true;
			if (!valid(rule())) invalid = true;
			if (order) total += order.cost;
		}
		get("#cost").textContent = missing || invalid ? "—" : "฿ " + fmt(total);
		toggle.disabled = !run && (!ready || !chosen || invalid);
		if (!run && ready && invalid) report("Use números inteiros. Mínimo ≥ 1 e Até ≥ Mínimo.");
	}
	function showRunning(active) {
		section.classList.toggle("active", active);
		mode.textContent = active ? "Ativo" : "Pausado";
		toggle.textContent = active ? "Pausar" : "Salvar e iniciar";
		update();
	}
	function stop(reason) {
		run?.abort();
		run = void 0;
		showRunning(false);
		report(reason);
	}
	async function start() {
		const account = session();
		if (!account || busy()) return report("Entre no jogo e feche os menus antes de iniciar.");
		const rules = rows.filter((r) => r.selected.checked).map((r) => r.rule());
		if (!rules.length || !rules.every(valid)) return;
		const controller = new AbortController();
		run = controller;
		showRunning(true);
		report("Iniciando…");
		try {
			await navigator.locks.request("oip-provisoes", { ifAvailable: true }, async (lock) => {
				if (!lock) throw new Error("Já existe uma aba monitorando este jogo.");
				if (run !== controller) return;
				await chrome.storage.local.set({ rules });
				if (run !== controller) return;
				const ensureCounters = monitorWidget(controller.signal);
				let next = 0;
				while (run === controller) {
					if (session() !== account) throw new Error("Sessão alterada. Confira os itens e reinicie.");
					if (busy()) report("Aguardando fechar a janela ou o menu do jogo.");
					else {
						ensureCounters();
						const sorted = [...rules.slice(next), ...rules.slice(0, next)];
						const stocks = sorted.map((rule) => stock(products.find((p) => p.name === rule.name)));
						const index = sorted.findIndex((rule, i) => quote(rule, stocks[i]));
						if (stocks.includes(void 0)) report("Aguardando os contadores do jogo…");
						else if (index === -1) report(lastPurchase || "Monitorando o estoque. Tudo em dia.");
						else {
							const rule = sorted[index];
							next = (rules.indexOf(rule) + 1) % rules.length;
							const order = await replenish(rule, controller.signal, account, report);
							if (run !== controller) return;
							if (order) {
								lastPurchase = `Última compra · ${fmt(order.quantity)} × ${rule.name} · ฿ ${fmt(order.cost)}`;
								report(lastPurchase);
							} else report("Revisando o estoque atualizado…");
						}
					}
					await waitForTick(5e3, controller.signal);
				}
			});
		} catch (error) {
			if (run === controller) stop(error instanceof Error ? error.message : "Confira a extensão e recarregue o jogo.");
		}
	}
	toggle.onclick = () => run ? stop("Pausado. Ajuste os limites ou inicie novamente.") : void start();
	root.addEventListener("input", () => {
		report("Os limites serão salvos ao iniciar.");
		update();
	});
	for (const event of [
		"keydown",
		"keyup",
		"keypress",
		"pointerdown",
		"click",
		"wheel"
	]) root.addEventListener(event, (e) => e.stopPropagation());
	fold.onclick = () => {
		const body = get("#body");
		body.hidden = !body.hidden;
		fold.textContent = body.hidden ? "+" : "−";
		fold.setAttribute("aria-expanded", String(!body.hidden));
		fold.setAttribute("aria-label", body.hidden ? "Expandir painel" : "Recolher painel");
		clamp();
	};
	function clamp(x = section.getBoundingClientRect().left, y = section.getBoundingClientRect().top) {
		section.style.left = Math.max(0, Math.min(x, innerWidth - section.offsetWidth)) + "px";
		section.style.top = Math.max(0, Math.min(y, innerHeight - section.offsetHeight)) + "px";
		section.style.right = "auto";
	}
	var header = get("header");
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
	window.addEventListener("resize", () => clamp());
	window.addEventListener("pagehide", () => stop("Pausado ao sair do jogo."));
	async function mount() {
		document.body.append(host);
		try {
			const { rules } = await chrome.storage.local.get("rules");
			for (const row of rows) {
				const saved = rules?.find((r) => r.name === row.product.name && valid(r));
				row.selected.checked = !!saved;
				row.min.value = String(saved?.min ?? 1);
				row.target.value = String(saved?.target ?? 1);
			}
			ready = true;
			if (rules?.length) report("Confira os limites salvos antes de iniciar.");
		} catch {
			report("Falha ao carregar os limites. Recarregue o jogo.");
		}
		update();
		document.addEventListener("visibilitychange", update);
		setInterval(update, 1500);
	}
	if (/^\/jogar\/?$/.test(location.pathname) && !document.getElementById(host.id)) mount();
	//#endregion
})();
