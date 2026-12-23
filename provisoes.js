(function() {
	//#region src/panel.css?inline
	var panel_default = ":host {\n  all: initial;\n  color-scheme: dark;\n}\n* {\n  box-sizing: border-box;\n}\n[hidden] {\n  display: none !important;\n}\nsection {\n  position: fixed;\n  z-index: 2147483645;\n  top: min(17vh, 155px);\n  right: 14px;\n  width: min(392px, 100vw);\n  max-height: 82vh;\n  display: flex;\n  flex-direction: column;\n  border: 1px solid #93653f;\n  border-radius: 12px;\n  overflow: hidden;\n  color: #fff1d2;\n  background: #221717;\n  box-shadow: 0 10px 32px #0009;\n  font:\n    13px/1.35 'Segoe UI',\n    sans-serif;\n  font-variant-numeric: tabular-nums;\n}\nheader,\nfooter,\n.table {\n  padding: 0 12px;\n}\nheader,\n.summary,\nlabel {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n}\nheader {\n  background: linear-gradient(#503328, #38201c);\n  border-bottom: 1px solid #775032;\n  min-height: 44px;\n  cursor: grab;\n  user-select: none;\n  touch-action: none;\n}\nheader:active {\n  cursor: grabbing;\n}\nstrong {\n  font-size: 16px;\n  color: #ffdd97;\n}\n.grip {\n  font-size: 17px;\n  color: #c59360;\n}\n#mode {\n  margin-left: auto;\n  font-size: 12px;\n  color: #edc598;\n}\n#mode::before {\n  content: '●';\n  margin-right: 5px;\n}\n.active #mode {\n  color: #97e2ac;\n}\nsection:has(#body[hidden]) {\n  width: min(224px, 100vw);\n}\n#altarMini {\n  display: none;\n}\nsection:has(#body[hidden]):has(#altarMini:not([hidden])) {\n  width: min(264px, 100vw);\n}\nsection:has(#body[hidden], #altar[hidden]) #altarMini {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  gap: 8px;\n  padding: 7px 12px;\n  font-variant-numeric: tabular-nums;\n  color: #ffda98;\n}\n#altarMiniStop {\n  padding: 5px 12px;\n  color: #fff3e0;\n  background: #7b352a;\n}\n#body:not([hidden]),\n#supply:not([hidden]) {\n  display: flex;\n  flex-direction: column;\n  min-height: 0;\n  overflow: auto;\n  overscroll-behavior: contain;\n}\nnav {\n  display: flex;\n  gap: 5px;\n  padding: 8px 12px;\n  border-bottom: 1px solid #58392f;\n}\nnav button {\n  flex: 1;\n  padding: 7px;\n  color: #dec8b6;\n  border-color: transparent;\n  background: #30201d;\n}\nnav [aria-pressed='true'] {\n  border-color: #b98550;\n  color: #ffda98;\n  background: #503328;\n}\n#altar {\n  padding: 12px;\n  overflow: auto;\n}\n#altar p {\n  margin: 10px 0;\n  line-height: 1.5;\n}\n#altar label {\n  line-height: 1.4;\n  margin: 12px 0;\n}\n#altar select {\n  background: #211613;\n  border: 1px solid #93653f;\n  color: #ffe2af;\n  padding: 6px;\n  border-radius: 6px;\n  font: inherit;\n  margin-left: auto;\n}\n#altar progress {\n  accent-color: #f5ba66;\n  width: 100%;\n  margin-top: 6px;\n}\n#altar .danger {\n  color: #ffba97;\n  background: #44241e;\n  padding: 10px;\n  border-radius: 6px;\n}\n#altar button {\n  width: 100%;\n  padding: 9px;\n  background: #f0bb70;\n  color: #2b1a10;\n}\n#altar #halt {\n  background: #7b352a;\n  color: #ffe5cf;\n}\n#altarStatus {\n  margin: 10px 0;\n  color: #ffda98;\n}\n.table {\n  overflow: auto;\n  min-height: 88px;\n  scrollbar-width: thin;\n  scrollbar-color: #83563d #221717;\n}\n.grid {\n  display: grid;\n  grid-template-columns: minmax(0, 1fr) 15% 19% 19%;\n  align-items: center;\n  gap: 6px;\n}\n.labels {\n  position: sticky;\n  z-index: 1;\n  top: 0;\n  background: #221717;\n  padding: 9px 0;\n  color: #d9bc9c;\n  font-size: 12px;\n  text-align: right;\n}\n.labels span:first-child {\n  text-align: left;\n}\nh3 {\n  color: #f4bd6f;\n  font-size: 11px;\n  letter-spacing: 1.3px;\n  text-transform: uppercase;\n  border-bottom: 1px solid #58392f;\n  padding: 6px 0;\n  margin: 0 0 3px;\n}\n.item {\n  min-height: 36px;\n  color: #decbba;\n}\n.selected {\n  color: #ffefcd;\n}\nlabel {\n  cursor: pointer;\n  line-height: 1.1;\n  overflow-wrap: anywhere;\n}\ninput,\nbutton {\n  font: inherit;\n  margin: 0;\n}\ninput[type='checkbox'] {\n  accent-color: #ffc063;\n  width: 15px;\n  height: 15px;\n  flex-shrink: 0;\n  cursor: pointer;\n}\ninput[type='number'] {\n  appearance: textfield;\n  min-width: 0;\n  width: 100%;\n  padding: 5px 4px;\n  color: #fff4d8;\n  background: #140e0d;\n  border: 1px solid #98704f;\n  border-radius: 5px;\n  text-align: right;\n}\ninput::-webkit-inner-spin-button,\ninput::-webkit-outer-spin-button {\n  appearance: none;\n}\ninput:disabled {\n  opacity: 0.65;\n}\n.selected input:disabled {\n  opacity: 1;\n  border-color: #664433;\n}\n:focus-visible {\n  outline: 2px solid #ffca7e;\n  outline-offset: 1px;\n}\n.stock {\n  text-align: right;\n  font-size: 12px;\n  overflow-wrap: anywhere;\n  color: #d4beab;\n}\n.selected .stock {\n  color: #99dfae;\n}\n.low .stock {\n  color: #ffae6a;\n  font-weight: 700;\n}\nfooter {\n  padding-block: 10px 12px;\n  border-top: 1px solid #694431;\n  background: #30201d;\n}\np {\n  margin: 0 0 7px;\n  font-size: 12px;\n  color: #e3c9b0;\n}\n.summary {\n  justify-content: space-between;\n}\n.summary b {\n  color: #ffca76;\n}\n#status {\n  margin: 7px 0 10px;\n  color: #ffddab;\n  font-size: 12px;\n  overflow-wrap: anywhere;\n}\nbutton {\n  border: 1px solid #a4774d;\n  border-radius: 6px;\n  cursor: pointer;\n  font-weight: 700;\n}\nbutton:hover:enabled {\n  filter: brightness(1.13);\n}\nbutton:disabled {\n  cursor: default;\n  opacity: 0.55;\n}\n#fold {\n  width: 27px;\n  height: 26px;\n  background: #301c17;\n  color: #ffdc95;\n  font-size: 16px;\n}\n#toggle {\n  width: 100%;\n  min-height: 34px;\n  background: #efb864;\n  color: #2b1a10;\n}\n.active #toggle {\n  background: #632e23;\n  color: #ffdfbd;\n}\n@media (max-height: 520px) {\n  section {\n    top: 2vh;\n    max-height: 96vh;\n  }\n}\n";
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
	function waitForTick(ms, signal, source = "menus") {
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
			const game = source === "game" && document.body;
			const nodes = game ? [game] : document.querySelectorAll("#widget, #modal, #submenu");
			for (const node of nodes) changes.observe(node, {
				subtree: true,
				childList: true,
				characterData: true,
				...game ? { attributeFilter: [
					"class",
					"style",
					"hidden",
					"disabled",
					"value",
					"title"
				] } : {}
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
	//#region src/altar.ts
	var altarMax = 4e4;
	var batchLimit = 50;
	var values = [
		1,
		5,
		20,
		60,
		250,
		1e3,
		2e4
	];
	function parsePreview(bar, selection) {
		const meter = bar.trim().match(/^([\d.]+)\s*\/\s*([\d.]+)\s+pontos(?:\s*\+([\d.]+)\s*→\s*([\d.]+))?$/);
		const footer = selection.trim().match(/^(\d+)\s+selecionado\(s\)\s*·\s*\+([\d.]+)\s+pontos$/);
		if (!meter || !footer || count(meter[2]) !== 4e4) return;
		const current = count(meter[1]), selected = count(footer[1]), points = count(footer[2]);
		if (current === void 0 || selected === void 0 || points === void 0 || selected > batchLimit || current + points > 4e4 || selected === 0 !== (points === 0)) return;
		const projected = current + points;
		if (selected ? count(meter[3]) !== points || count(meter[4]) !== projected : meter[3] !== void 0) return;
		return {
			current,
			selected,
			points,
			projected
		};
	}
	function eligible(points, maxStars) {
		return Number.isInteger(maxStars) && maxStars >= 1 && maxStars <= 4 && values.slice(0, maxStars).includes(points);
	}
	function planBatch(cards, current, maxStars) {
		const plan = [];
		if (!Number.isSafeInteger(current) || current < 0 || current >= 4e4) return plan;
		const ids = /* @__PURE__ */ new Set();
		let left = altarMax - current;
		const order = cards.filter((c) => eligible(c.points, maxStars)).slice(0, batchLimit).reduce((sum, c) => sum + c.points, 0) > left ? [...cards].sort((a, b) => b.points - a.points) : cards;
		for (const card of order) {
			if (!card.id || ids.has(card.id) || !values.includes(card.points)) throw new Error("Pirata ou pontuação inválida.");
			ids.add(card.id);
			if (!eligible(card.points, maxStars) || card.points > left || plan.length >= batchLimit) continue;
			plan.push(card);
			left -= card.points;
		}
		return plan;
	}
	function matchesBatch(preview, actual, expected, before, maxStars) {
		const planned = new Map(expected.map((c) => [c.id, c.points]));
		const total = actual.reduce((sum, c) => sum + c.points, 0);
		return planned.size > 0 && planned.size <= batchLimit && planned.size === expected.length && actual.length === expected.length && new Set(actual.map((c) => c.id)).size === actual.length && actual.every((c) => c.id && planned.get(c.id) === c.points && eligible(c.points, maxStars)) && preview.current === before && preview.selected === actual.length && preview.points === total && preview.projected === before + total && preview.projected <= 4e4;
	}
	function altarWindow() {
		const box = document.querySelector("#modal #modal-caixa");
		if (visible(box) && box.querySelector(".jan-t")?.textContent?.trim() === "Altar do Moria") return box;
	}
	function readPreview(box) {
		return parsePreview(box.querySelector(".alt-total")?.textContent ?? "", box.querySelector(".jan-rod .alt-rod")?.textContent ?? "");
	}
	function cards(box) {
		return [...box.querySelectorAll("button.alt-p[data-altp]")].filter(visible).map((el) => {
			const points = count((el.querySelector(".alt-pt")?.textContent?.trim() ?? "").match(/^\+([\d.]+)$/)?.[1]);
			return {
				el,
				id: el.dataset.altp ?? "",
				points: points ?? 0,
				selected: el.classList.contains("on")
			};
		});
	}
	function control(box, action) {
		return button(`.jan-rod button[data-altar="${action}"]`, box);
	}
	var discrepancy = "A prévia mudou. Revise a seleção antes de reiniciar.";
	var fmt$1 = (n) => n.toLocaleString("pt-BR");
	async function fillAltar(maxStars, account, signal, report) {
		const wait = (ms) => waitForTick(ms, signal, "game");
		const guard = () => {
			if (signal.aborted || session() !== account || visible(document.querySelector("#rec-ov"))) throw new Error("Execução interrompida. Confira o altar.");
			const box = altarWindow();
			if (!box) throw new Error("Abra Porto → Altar do Moria para iniciar.");
			return box;
		};
		const clean = () => {
			const box = guard();
			const meter = readPreview(box);
			if (!meter) throw new Error("Não foi possível validar a barra do altar.");
			if (meter.selected || cards(box).some((c) => c.selected)) throw new Error("Limpe a seleção no altar antes de iniciar.");
			return meter.current;
		};
		let current = clean(), used = 0;
		const seen = /* @__PURE__ */ new Set();
		while (current < altarMax) {
			const box = guard();
			const available = cards(box).filter((c) => !c.el.disabled);
			if (available.some((c) => seen.has(c.id))) throw new Error("O depósito ainda não atualizou. Confira o último lote.");
			const plan = planBatch(available, current, maxStars);
			if (!plan.length) {
				const next = button("button[data-pag-altar=\"proxima\"]", box);
				const page = box.querySelector("input[data-pag-altar-ir]")?.valueAsNumber;
				if (!next || !page) return "Sem piratas compatíveis com o limite e os pontos restantes.";
				report("Buscando piratas na página " + (page + 1) + "…");
				next.click();
				await wait(500);
				if (guard().querySelector("input[data-pag-altar-ir]")?.valueAsNumber !== page + 1 || clean() !== current) throw new Error(discrepancy);
				continue;
			}
			const check = (expected) => {
				const live = guard();
				const p = readPreview(live);
				const chosen = cards(live).filter((c) => c.selected);
				if (chosen.some((c) => c.el.disabled)) throw new Error(discrepancy);
				if (!p || !matchesBatch(p, chosen, expected, current, maxStars)) throw new Error(discrepancy);
				return p;
			};
			const waitForSelection = async (previous) => {
				const deadline = Date.now() + 2e3;
				while (readPreview(guard())?.selected === previous) {
					if (Date.now() >= deadline) throw new Error(discrepancy);
					await wait(100);
				}
			};
			let bulk;
			if (plan.length === batchLimit && maxStars >= 3 && box.querySelector("input[data-pag-altar-ir]")?.valueAsNumber === 1) {
				if (plan.every((c) => c.points <= 20)) bulk = control(box, "menores");
				if (plan.every((c) => c.points === 60)) bulk = control(box, "raros");
			}
			if (bulk) {
				bulk.click();
				await wait(250);
				await waitForSelection(0);
			} else for (const [index, card] of plan.entries()) {
				const live = cards(guard()).find((c) => c.id === card.id && c.points === card.points);
				if (!live || live.selected || live.el.disabled) throw new Error(discrepancy);
				live.el.click();
				if (index % 5 === 4 || index === plan.length - 1) await wait(100);
				await waitForSelection(index);
				check(plan.slice(0, index + 1));
			}
			const preview = check(plan);
			report(`Lote de ${plan.length} · +${fmt$1(preview.points)} pontos. Envio em 2 s.`);
			await wait(2e3);
			check(plan);
			const submit = control(guard(), "sacrificar");
			if (!submit || submit.textContent?.trim() !== "Sacrificar " + plan.length) throw new Error(discrepancy);
			submit.click();
			report("Aguardando o altar. Se o jogo pedir confirmação, revise o lote.");
			const deadline = Date.now() + 3e4;
			while (true) {
				await wait(300);
				const live = guard();
				const after = readPreview(live);
				if (after && after.current !== current && after.current !== preview.projected) throw new Error(discrepancy);
				if (after?.current === preview.projected && !after.selected && !cards(live).some((c) => c.selected || plan.some((p) => p.id === c.id))) break;
				if (Date.now() >= deadline) throw new Error("O altar não confirmou o lote. Confira a barra antes de reiniciar.");
			}
			for (const card of plan) seen.add(card.id);
			used += plan.length;
			current = preview.projected;
			report(`${fmt$1(used)} sacrificados · ${fmt$1(current)} pontos.`);
			if (current === 4e4) break;
			await wait(600);
			if (clean() !== current) throw new Error(discrepancy);
		}
		return `Altar cheio · ${fmt$1(altarMax)} pontos. ${fmt$1(used)} sacrificados nesta execução.`;
	}
	//#endregion
	//#region src/altar-panel.ts
	function mountAltar(root, running, resize) {
		const get = (id) => root.querySelector("#" + id);
		const panel = get("altar");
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
		const cap = get("stars");
		const accept = get("accept");
		const start = get("fill");
		const open = get("openAltar");
		const stop = get("halt");
		const mini = get("altarMini");
		const miniPoints = get("altarMiniPoints");
		const miniStop = get("altarMiniStop");
		const meter = get("progress");
		const fmt = (n) => n.toLocaleString("pt-BR");
		let task;
		let opening = false;
		let approval;
		const report = (text) => {
			get("altarStatus").textContent = text;
			if (task) render();
		};
		const reset = () => {
			accept.checked = false;
			approval = void 0;
		};
		function render() {
			const box = altarWindow();
			const p = box && readPreview(box);
			if (p) meter.value = p.current;
			else meter.removeAttribute("value");
			get("meter").textContent = `${p ? fmt(p.current) : "—"} / ${fmt(altarMax)}`;
			mini.hidden = !task;
			miniPoints.textContent = get("meter").textContent + " pontos";
			const status = !box ? "Aguardando o altar." : !p ? "Barra ou seleção não reconhecida." : p.current === 4e4 ? "Altar cheio." : p.selected && !task ? "Limpe os piratas já selecionados no jogo." : `Faltam ${fmt(altarMax - p.current)} pontos.`;
			get("remaining").textContent = status;
			if (approval && (approval.account !== session() || approval.stars !== Number(cap.value) || approval.current !== p?.current || p.selected)) reset();
			const canStart = !!p && !p.selected && p.current < 4e4 && !task && !opening;
			open.hidden = !!box || !!task;
			open.disabled = opening;
			start.hidden = !canStart;
			get("acceptRow").hidden = !canStart;
			get("terms").textContent = `Autorizo sacrificar permanentemente piratas de até ${cap.value}★ nesta execução.`;
			start.disabled = !approval;
			stop.hidden = !task;
			cap.disabled = !!task;
		}
		function show(altar) {
			get("supply").hidden = altar;
			panel.hidden = !altar;
			get("supplyTab").setAttribute("aria-pressed", String(!altar));
			get("altarTab").setAttribute("aria-pressed", String(altar));
			reset();
			render();
			resize();
		}
		get("supplyTab").onclick = () => show(false);
		get("altarTab").onclick = () => show(true);
		cap.onchange = () => {
			reset();
			render();
		};
		accept.onchange = () => {
			const account = session();
			const box = altarWindow();
			const p = box && readPreview(box);
			if (accept.checked && account && p && !p.selected) approval = {
				account,
				current: p.current,
				stars: Number(cap.value)
			};
			else reset();
			render();
		};
		open.onclick = async () => {
			const account = session();
			const porto = button("button[data-tb=\"porto\"]");
			if (!account || busy() || !porto) return report("Feche os outros menus e tente novamente.");
			opening = true;
			report("Abrindo o altar…");
			render();
			try {
				porto.click();
				const signal = AbortSignal.timeout(6e3);
				let sent = false;
				while (!signal.aborted && session() === account && !altarWindow()) {
					const altar = button("#submenu button[data-sm=\"altar\"]");
					if (!sent && altar && altar.textContent?.trim() === "Altar do Moria") {
						sent = true;
						altar.click();
					}
					await waitForTick(200, signal, "game");
				}
				report(altarWindow() ? "Confira os filtros e deixe o altar aberto até terminar." : "Abra Porto → Altar do Moria no jogo.");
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
				report("Parado. Confira o último lote e limpe qualquer seleção antes de reiniciar.");
			};
			stop.onclick = cancel;
			miniStop.onclick = cancel;
			const intervene = (e) => {
				if (!e.isTrusted || e.target === root.host) return;
				if (e.target instanceof Element && e.target.closest("#modal-caixa [data-altp],#modal-caixa [data-altar],#modal-caixa [data-altarsel],#modal-caixa [data-fechar],#modal-caixa .pg-barra, #modal-caixa [data-altdir]")) cancel();
			};
			document.addEventListener("click", intervene, {
				capture: true,
				signal: controller.signal
			});
			window.addEventListener("pagehide", cancel, { signal: controller.signal });
			try {
				await navigator.locks.request("oip-altar", { ifAvailable: true }, async (lock) => {
					if (!lock) throw new Error("O altar já está ativo em outra aba.");
					const box = altarWindow();
					if (!box || readPreview(box)?.current !== current) throw new Error("A barra mudou. Revise o altar.");
					report("Conferindo o depósito…");
					const result = await fillAltar(stars, account, controller.signal, report);
					if (!controller.signal.aborted) report(result);
				});
			} catch (error) {
				if (!controller.signal.aborted) report(error instanceof Error ? error.message : "Confira o altar antes de reiniciar.");
			} finally {
				controller.abort();
				stop.onclick = miniStop.onclick = null;
				task = void 0;
				running(false);
				render();
			}
		};
		setInterval(() => {
			if (!panel.hidden && !get("body").hidden) render();
		}, 1e3);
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
	var altarRunning = false;
	function showMode() {
		section.classList.toggle("active", !!run || altarRunning);
		mode.textContent = altarRunning ? "Altar ativo" : run ? "Ativo" : "Pausado";
	}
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
		showMode();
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
	get("#supply").addEventListener("input", () => {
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
		mountAltar(root, (active) => {
			altarRunning = active;
			showMode();
		}, () => clamp());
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
