export const groups = [
  {
    title: 'Curas',
    chip: 'p',
    items: [
      ['Onigiri', 30],
      ['Carne', 60],
      ['Carne Grande', 120],
      ['Banquete', 250],
      ['Banquete do Baratie', 600],
      ['Carne de Rei do Mar', 1500],
    ],
  },
  {
    title: 'Frascos',
    chip: 'f',
    items: [
      ['Frasco de Sombra', 5],
      ['Frasco Reforçado', 60],
      ['Frasco de Kairoseki', 250],
      ['Frasco Real', 750],
    ],
  },
  {
    title: 'Revives',
    chip: 'r',
    items: [
      ['Remédio do Chopper', 600],
      ['Elixir da Doutora', 5000],
    ],
  },
] as const;

export interface Rule {
  name: string;
  min: number;
  target: number;
}

export const products = groups.flatMap(({ items, chip }) =>
  items.map(([name, price]) => ({ name, price, chip })),
);
export type Product = (typeof products)[number];

export function count(text?: string | null): number | undefined {
  const value = text?.trim();
  if (!value || !/^(?:0|[1-9]\d*|[1-9]\d{0,2}(?:\.\d{3})+)$/.test(value)) return;
  const n = Number(value.replaceAll('.', ''));
  if (Number.isSafeInteger(n)) return n;
}

export function valid(rule: Rule): boolean {
  return (
    products.some((p) => p.name === rule.name && Number.isSafeInteger(p.price * rule.target)) &&
    Number.isSafeInteger(rule.min) &&
    Number.isSafeInteger(rule.target) &&
    rule.min > 0 &&
    rule.target >= rule.min
  );
}

export function quote(rule: Rule, stock?: number) {
  if (
    !valid(rule) ||
    stock === undefined ||
    !Number.isSafeInteger(stock) ||
    stock < 0 ||
    stock >= rule.min
  )
    return;
  const product = products.find((p) => p.name === rule.name)!;
  const quantity = rule.target - stock;
  return { quantity, cost: quantity * product.price };
}

export function verifiedTotal(total: string, detail: string, price: number, quantity: number) {
  const amount = total.trim().match(/^฿\s*([\d.]+)$/);
  const unit = detail.trim().match(/^(?:([\d.]+)\s*×\s*)?฿\s*([\d.]+)\s*un\.$/);
  return (
    !!amount &&
    !!unit &&
    count(amount[1]) === price * quantity &&
    (unit[1] ? count(unit[1]) : 1) === quantity &&
    count(unit[2]) === price
  );
}
