import { SIZES, formatPrice, type Package, type SizeKey } from "@/lib/site";

const REFRESH_SIZE_LABELS: Record<SizeKey, string> = {
  small: "Small (Sedan / Coupe)",
  medium: "Medium (2-Row Crossover / Small Truck)",
  large: "Large (3-Row SUV / Full-Size Truck / Minivan)",
  xl: "Extra Large (Large Van / Heavy-Duty Truck)",
};

export function SizePicker({
  size,
  onChange,
}: {
  size: SizeKey;
  onChange: (size: SizeKey) => void;
}) {
  return (
    <div role="radiogroup" aria-label="Vehicle size" className="grid grid-cols-2 gap-2 sm:grid-cols-4">
      {SIZES.map((option) => {
        const selected = option.key === size;
        return (
          <button
            key={option.key}
            type="button"
            role="radio"
            aria-checked={selected}
            onClick={() => onChange(option.key)}
            className={
              "min-h-12 rounded-md border px-3 text-sm font-semibold transition-colors duration-200 " +
              (selected
                ? "border-primary bg-primary text-primary-ink"
                : "border-border bg-surface text-fg hover:border-primary")
            }
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}

export function PricingCard({ pkg, size }: { pkg: Package; size: SizeKey }) {
  const price = pkg.prices[size];
  const sizeLabel = SIZES.find((option) => option.key === size)?.label ?? "Small";

  return (
    <article
      id={pkg.id}
      className={
        "relative flex scroll-mt-24 flex-col overflow-hidden rounded-[var(--radius-card)] border bg-surface transition-colors duration-200 hover:border-primary " +
        (pkg.ribbon ? "border-primary" : "border-border")
      }
    >
      {pkg.ribbon ? (
        <p className="bg-primary px-4 py-2 text-center text-xs font-bold tracking-widest text-primary-ink uppercase">
          Our pick · {pkg.ribbon}
        </p>
      ) : null}
      <div className="flex flex-1 flex-col gap-4 p-5">
        <header>
          <h3 className="font-display text-3xl tracking-wide uppercase">{pkg.name}</h3>
          <p className="text-sm font-semibold tracking-wide text-primary uppercase">{pkg.subtitle}</p>
        </header>
        <p className="text-sm text-muted">{pkg.blurb}</p>
        <p className="text-xs font-semibold tracking-widest text-muted uppercase">Starting at</p>
        <p className="font-display text-6xl leading-none text-primary">{formatPrice(price)}</p>
        <p className="text-sm text-muted">for a {sizeLabel.toLowerCase()} vehicle</p>
        {pkg.id === "refresh" ? (
          <ul className="divide-y divide-border border-y border-border text-sm">
            {SIZES.map((option) => (
              <li key={option.key} className="flex items-baseline justify-between gap-3 py-2">
                <span className="text-muted">{REFRESH_SIZE_LABELS[option.key]}</span>
                <span className="font-semibold text-primary">{formatPrice(pkg.prices[option.key])}</span>
              </li>
            ))}
          </ul>
        ) : null}
        <img
          src={pkg.image}
          alt={`${pkg.name}: what’s included`}
          className="w-full rounded-md border border-border"
        />
        <a
          href={pkg.bookUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-auto inline-flex min-h-12 items-center justify-center rounded-md bg-primary px-4 text-sm font-bold tracking-wide text-primary-ink uppercase transition-transform duration-200 hover:-translate-y-0.5"
        >
          Book {pkg.name}
        </a>
      </div>
    </article>
  );
}
