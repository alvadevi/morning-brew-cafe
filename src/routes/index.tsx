import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { z } from "zod";
import hero from "../assets/hero.jpg";
import { onSectionLinkClick } from "../lib/scroll-to-section";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Morning Brew — Coffee Shop" },
      { name: "description", content: "Freshly roasted coffee, pastries and a warm place to start your day." },
    ],
  }),
  component: Index,
});

const menu = [
  { name: "Espresso", desc: "Rich, bold single shot", price: "$3.00" },
  { name: "Cappuccino", desc: "Espresso, steamed milk, velvety foam", price: "$4.50" },
  { name: "Caramel Latte", desc: "House caramel with silky milk", price: "$5.25" },
  { name: "Cold Brew", desc: "Steeped 18 hours, smooth and sweet", price: "$4.75" },
  { name: "Butter Croissant", desc: "Flaky, baked fresh every morning", price: "$3.50" },
  { name: "Blueberry Muffin", desc: "Bursting with wild blueberries", price: "$3.75" },
];

const hours = [
  ["Monday – Friday", "7:00 – 18:00"],
  ["Saturday", "8:00 – 17:00"],
  ["Sunday", "9:00 – 15:00"],
] as const;

const schema = z.object({
  name: z.string().trim().min(1, "Please enter your name").max(100),
  email: z.string().trim().email("Please enter a valid email").max(255),
  message: z.string().trim().min(1, "Please enter a message").max(1000),
});

const nav = [
  ["Menu", "#menu"],
  ["About", "#about"],
  ["Hours", "#hours"],
  ["Contact", "#contact"],
] as const;

function Index() {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sent, setSent] = useState(false);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    const res = schema.safeParse(data);
    if (!res.success) {
      const errs: Record<string, string> = {};
      for (const issue of res.error.issues) {
        const key = String(issue.path[0] ?? "");
        if (!errs[key]) errs[key] = issue.message;
      }
      setErrors(errs);
      return;
    }
    setErrors({});
    setSent(true);
    form.reset();
  }

  const field =
    "w-full rounded-lg border border-input bg-card px-4 py-3 text-foreground outline-hidden focus:ring-2 focus:ring-ring";

  return (
    <div id="top" className="font-sans">
      <header className="absolute inset-x-0 top-0 z-10">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
          <a href="#top" onClick={onSectionLinkClick} className="font-display text-2xl font-bold text-primary-foreground">
            Morning Brew
          </a>
          <nav className="hidden gap-8 text-sm font-medium text-primary-foreground sm:flex">
            {nav.map(([l, h]) => (
              <a key={h} href={h} onClick={onSectionLinkClick} className="opacity-90 hover:opacity-100">
                {l}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <section className="relative flex min-h-[90vh] items-center">
        <img src={hero} alt="Latte on a wooden counter in a sunny café" className="absolute inset-0 h-full w-full object-cover" width={1792} height={1008} />
        <div className="absolute inset-0 bg-linear-to-r from-foreground/85 via-foreground/60 to-foreground/20" />
        <div className="relative mx-auto w-full max-w-6xl px-6 py-32">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-accent">Est. 2015 · Roasted in-house</p>
          <h1 className="max-w-2xl font-display text-5xl leading-tight font-bold text-primary-foreground md:text-7xl">
            Every great day starts with a great cup.
          </h1>
          <p className="mt-6 max-w-lg text-lg text-primary-foreground/85">
            Small-batch coffee, fresh pastries and a cozy corner waiting just for you.
          </p>
          <a href="#menu" onClick={onSectionLinkClick} className="mt-10 inline-flex rounded-full bg-accent px-8 py-4 font-semibold text-accent-foreground shadow-lg transition hover:brightness-105">
            View our menu
          </a>
        </div>
      </section>

      <section id="menu" className="mx-auto max-w-6xl px-6 py-24">
        <h2 className="text-center font-display text-4xl font-bold md:text-5xl">Menu highlights</h2>
        <p className="mx-auto mt-4 max-w-md text-center text-muted-foreground">Our guests' favourites, made with care every day.</p>
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {menu.map((m) => (
            <div key={m.name} className="rounded-2xl border border-border bg-card p-6 transition hover:-translate-y-1 hover:shadow-lg">
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="font-display text-xl font-bold">{m.name}</h3>
                <span className="shrink-0 font-semibold text-primary">{m.price}</span>
              </div>
              <p className="mt-2 text-sm text-muted-foreground">{m.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="about" className="bg-secondary">
        <div className="mx-auto grid max-w-6xl gap-12 px-6 py-24 md:grid-cols-2 md:items-center">
          <h2 className="font-display text-4xl font-bold md:text-5xl">A neighbourhood spot, brewed with love.</h2>
          <div className="space-y-4 text-lg text-secondary-foreground/80">
            <p>Morning Brew began as a tiny counter with one espresso machine and a big dream: to give our neighbours a warm place to start their day.</p>
            <p>Today we roast our beans in small batches, bake everything fresh each morning, and still know most of our regulars by name.</p>
          </div>
        </div>
      </section>

      <section id="hours" className="mx-auto max-w-3xl px-6 py-24 text-center">
        <h2 className="font-display text-4xl font-bold md:text-5xl">Opening hours</h2>
        <dl className="mt-12 divide-y divide-border rounded-2xl border border-border bg-card text-left">
          {hours.map(([d, t]) => (
            <div key={d} className="flex justify-between gap-4 px-6 py-5">
              <dt className="font-medium">{d}</dt>
              <dd className="text-muted-foreground">{t}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section id="contact" className="bg-primary text-primary-foreground">
        <div className="mx-auto max-w-2xl px-6 py-24">
          <h2 className="text-center font-display text-4xl font-bold md:text-5xl">Say hello</h2>
          <p className="mt-4 text-center text-primary-foreground/80">Questions, catering or just a kind word — we'd love to hear from you.</p>
          {sent ? (
            <p role="status" className="mt-10 rounded-xl bg-primary-foreground/10 p-6 text-center">Thanks! We'll get back to you soon.</p>
          ) : (
            <form onSubmit={onSubmit} noValidate className="mt-10 space-y-4">
              {(["name", "email"] as const).map((n) => (
                <div key={n}>
                  <label htmlFor={n} className="mb-1 block text-sm font-medium capitalize">{n}</label>
                  <input id={n} name={n} type={n === "email" ? "email" : "text"} maxLength={n === "name" ? 100 : 255} className={field} />
                  {errors[n] && <p className="mt-1 text-sm text-accent">{errors[n]}</p>}
                </div>
              ))}
              <div>
                <label htmlFor="message" className="mb-1 block text-sm font-medium">Message</label>
                <textarea id="message" name="message" rows={5} maxLength={1000} className={field} />
                {errors["message"] && <p className="mt-1 text-sm text-accent">{errors["message"]}</p>}
              </div>
              <button type="submit" className="w-full rounded-full bg-accent px-8 py-4 font-semibold text-accent-foreground transition hover:brightness-105">
                Send message
              </button>
            </form>
          )}
        </div>
      </section>

      <footer className="bg-foreground text-background/80">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-10 text-sm sm:flex-row">
          <span className="font-display text-lg font-bold text-background">Morning Brew</span>
          <span>12 Maple Street · hello@morningbrew.cafe</span>
          <span>© 2026 Morning Brew</span>
        </div>
      </footer>
    </div>
  );
}
