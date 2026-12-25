import Link from "../Link";
import type { HomeContent } from "../../lib/home";

/** Preise als Tafel: eine Zeile je Angebot, links was es ist, in der Mitte was drin ist, rechts der Preis. */
export default function PriceBoard({ pricing }: { pricing: HomeContent["pricing"] }) {
  return (
    <div className="tafel">
      {pricing.plans.map((plan) => {
        const zahl = /\d/.test(plan.amount);
        return (
          <article key={plan.name} className="tafel-zeile">
            <div className="tafel-was">
              <h3>{plan.name}</h3>
              <p>{plan.desc}</p>
            </div>
            <ul className="v3-plus">{plan.items.map((it) => <li key={it}>{it}</li>)}</ul>
            <div className="tafel-preis">
              <p className={zahl ? "zahl" : "wort"}>{plan.amount.replace(" €", "\u00a0€")}</p>
              <span>{plan.unit}</span>
              <Link href={plan.href} className={`v3-btn ${plan.hot ? "v3-btn-accent" : "v3-btn-ghost"}`}>{plan.cta}</Link>
            </div>
          </article>
        );
      })}
      <ul className="tafel-fuss">{pricing.foot.map((f) => <li key={f}>{f}</li>)}</ul>
    </div>
  );
}
