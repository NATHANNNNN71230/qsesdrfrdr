import { useEffect, useRef, useState } from "react";
import Head from "next/head";
import Image from "next/image";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { Instagram, Facebook, Twitter, Mail, Phone, MapPin, Coffee } from "lucide-react";

const Hero3D = dynamic(() => import("../components/Hero3D"), { ssr: false });

const sectionPadding = "py-20 md:py-28";

function Button({ as = "button", href, onClick, children, className = "", ariaLabel, type }) {
  const Cmp = href ? "a" : as;
  return (
    <Cmp
      href={href}
      onClick={onClick}
      aria-label={ariaLabel}
      type={type}
      className={`inline-flex items-center justify-center rounded-2xl px-5 py-3 text-base font-medium transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-black/60 ${className}`}
    >
      {children}
    </Cmp>
  );
}

function SectionHeading({ kicker, title, subtitle }) {
  return (
    <div className="mb-10 text-center">
      {kicker && <p className="mb-2 text-sm uppercase tracking-[0.2em] text-gray-600">{kicker}</p>}
      <h2 className="font-serif text-3xl md:text-4xl" style={{ color: "var(--slate)" }}>{title}</h2>
      {subtitle && <p className="mx-auto mt-3 max-w-2xl text-base text-gray-700">{subtitle}</p>}
    </div>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b border-black/5 bg-white/85 backdrop-blur supports-[backdrop-filter]:bg-white/60">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3" aria-label="Navigation principale">
        <a href="#accueil" className="group flex items-center gap-2">
          <Coffee className="h-6 w-6" style={{ color: "var(--terracotta)" }} aria-hidden />
          <span className="font-logo text-xl leading-none group-hover:opacity-90" style={{ color: "var(--terracotta)" }}>Café Montplaisir</span>
        </a>
        <button className="p-2 md:hidden" aria-label="Ouvrir le menu" aria-expanded={open} onClick={() => setOpen((v) => !v)}>☰</button>
        <ul className={`md:flex gap-6 text-sm font-medium ${open ? "block" : "hidden md:flex"}`}>
          {["Accueil","Boissons","Offre","À propos","Galerie","Horaires","Contact"].map((label) => (
            <li key={label}>
              <a href={`#${label.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(' ','')}`} className="inline-block rounded-full px-3 py-2 text-slate-700 hover:text-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black">{label}</a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}

function Hero() {
  const [parallax, setParallax] = useState(0);
  const heroRef = useRef(null);
  useEffect(() => {
    const onScroll = () => {
      if (!heroRef.current) return;
      const rect = heroRef.current.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, (window.innerHeight - rect.top) / (window.innerHeight + rect.height)));
      setParallax(p);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section id="accueil" ref={heroRef} className="relative h-[88vh] min-h-[640px] w-full overflow-hidden">
      <Image src="https://images.unsplash.com/photo-1517705008128-361805f42e86?q=80&w=2400&auto=format&fit=crop" alt="Intérieur chaleureux d’un café avec barista" fill priority className="object-cover" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/40 to-black/20" />
      <Image src="/assets/splash.svg" alt="" aria-hidden width={1400} height={900} className="pointer-events-none absolute -left-24 top-8 opacity-90" style={{ transform: `translateY(${parallax * 20}px)` }} />
      <Image src="/assets/beans.svg" alt="" aria-hidden width={900} height={900} className="pointer-events-none absolute -right-16 top-24 opacity-60" style={{ transform: `translateY(${parallax * -12}px)` }} />

      <div className="relative z-10 mx-auto grid h-full max-w-6xl grid-cols-1 items-center gap-10 px-6 md:grid-cols-2">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="text-white">
          <div className="inline-block rounded-full bg-white/10 px-3 py-1 text-xs uppercase tracking-[0.2em]">Bistrot de quartier</div>
          <h1 className="mt-3 text-4xl md:text-5xl">
            <span className="font-serif">Venez vous asseoir à notre table</span><br/>
            <span className="font-logo text-5xl" style={{ color: "var(--sand)" }}>Le Café Montplaisir</span>
          </h1>
          <p className="mt-4 max-w-xl text-base text-white/90">Cuisine de saison, boissons maison et latte-art. Une atmosphère cosy, des produits locaux, un accueil chaleureux.</p>
          <div className="mt-6 flex gap-3">
            <Button href="#boissons" className="text-white hover:brightness-95 soft-shadow" style={{ backgroundColor: "var(--terracotta)" }}>Découvrir nos boissons</Button>
            <Button href="#offre" className="bg-white/10 text-white ring-1 ring-white/40 hover:bg-white/20">Offre du jour</Button>
          </div>
          <div className="mt-6 grid grid-cols-4 gap-2 text-center text-xs md:text-sm">{["Sentir","Goûter","Aimer","Revenir"].map((w,i)=>(<div key={w} className="rounded-xl bg-white/10 px-2 py-2">{i+1}. {w}</div>))}</div>
        </motion.div>

        <motion.div initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1 }} className="hidden md:block">
          <div className="rounded-2xl border border-white/20 bg-white/5 p-2 backdrop-blur">
            <Hero3D/>
          </div>
          <p className="mt-2 text-center text-sm text-white/80">Tasse générée en 3D (modifiable). Vous pouvez aussi déposer un <code>cup.glb</code> dans <code>/public/models</code>.</p>
        </motion.div>
      </div>

      <div className="absolute bottom-5 left-1/2 z-20 w-[92%] max-w-5xl -translate-x-1/2">
        <div className="flex items-center justify-between rounded-2xl border border-white/20 bg-white/10 px-4 py-3 text-white backdrop-blur">
          <span className="text-sm md:text-base">Daily Deal : viennoiserie + café à 5 € jusqu’à 11h</span>
          <Button href="#offre" className="hidden md:inline-flex bg-white text-slate-900 hover:bg-white/90">J’en profite</Button>
        </div>
      </div>
    </section>
  );
}

function DiagonalSection({ id, bg = "white", children, invert = false, className = "" }) {
  return (
    <section id={id} className={`${sectionPadding} relative ${className}`} style={{ background: bg }}>
      <div aria-hidden className={`absolute inset-x-0 top-0 h-12 md:h-16`} style={{ background: bg, transform: invert ? "translateY(-99%)" : "translateY(-1px)", clipPath: invert ? "polygon(0 0, 100% 0, 100% 100%, 0 60%)" : "polygon(0 0, 100% 40%, 100% 100%, 0 100%)" }} />
      <div className="container mx-auto max-w-6xl px-6">{children}</div>
    </section>
  );
}

function DrinkCard({ img, title, desc }) {
  return (
    <article className="ticket group relative overflow-hidden rounded-2xl border border-black/5 bg-white soft-shadow">
      <div className="relative h-48 w-full">
        <Image src={img} alt={title} fill className="object-cover transition-transform duration-500 group-hover:scale-105" sizes="(max-width:768px) 90vw, (max-width:1200px) 25vw, 300px" />
      </div>
      <div className="p-5">
        <h3 className="font-serif text-xl" style={{ color: "var(--slate)" }}>{title}</h3>
        <p className="mt-2 text-sm text-gray-700">{desc}</p>
        <div className="mt-4">
          <Button className="text-white hover:brightness-95" style={{ backgroundColor: "var(--terracotta)" }}>Commander</Button>
        </div>
      </div>
    </article>
  );
}

function DrinksSection() {
  const drinks = [
    { title: "Espresso", img: "https://images.unsplash.com/photo-1498804103079-a6351b050096?q=80&w=1200&auto=format&fit=crop", desc: "Torréfaction maison, extraction précise : un concentré d’arômes." },
    { title: "Créations glacées", img: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=1200&auto=format&fit=crop", desc: "Cold brew, latte vanille, affogato… rafraîchissant et généreux." },
    { title: "Origines bio", img: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?q=80&w=1200&auto=format&fit=crop", desc: "Cafés de terroir, agriculture biologique, traçabilité." },
    { title: "Cappuccinos", img: "https://images.unsplash.com/photo-1523942839745-7848d4f6f367?q=80&w=1200&auto=format&fit=crop", desc: "Mousse soyeuse et latte-art au cordeau, le classique qu’on adore." },
  ];
  return (
    <DiagonalSection id="boissons" bg="var(--cream)" className="scroll-mt-16">
      <SectionHeading kicker="Boissons en vedette" title="Notre carte côté café" subtitle="Des recettes signatures et des origines choisies, sur place ou à emporter." />
      <div className="hidden gap-6 md:grid md:grid-cols-2 lg:grid-cols-4">{drinks.map((d) => <DrinkCard key={d.title} {...d} />)}</div>
      <div className="-mx-6 mt-2 overflow-x-auto md:hidden" role="region" aria-label="Carrousel des boissons">
        <div className="mx-6 flex gap-4">{drinks.map((d) => <div key={d.title} className="min-w-[75%]"><DrinkCard {...d} /></div>)}</div>
      </div>
    </DiagonalSection>
  );
}

function OfferNewsletterSection() {
  const [open, setOpen] = useState(false);
  const [sent, setSent] = useState(false);
  const [email, setEmail] = useState("");
  const [hp, setHp] = useState("");

  return (
    <DiagonalSection id="offre" bg="var(--slate)" invert className="text-white">
      <div className="grid gap-8 md:grid-cols-2 texture-beans">
        <article className="relative overflow-hidden rounded-2xl border border-white/10 bg-black/20 p-6">
          <h3 className="font-serif text-2xl">Offre du jour</h3>
          <p className="mt-2 text-white/90">Viennoiserie + café filtre ou espresso — <strong>5 €</strong> (jusqu’à 11h).</p>
          <ul className="mt-3 list-inside list-disc text-sm text-white/80">
            <li>Sur place et à emporter</li>
            <li>Options végétales sans supplément le matin</li>
          </ul>
          <div className="mt-5"><Button onClick={() => setOpen(true)} className="bg-white text-slate-900 hover:bg-white/90">Réserver une table</Button></div>
        </article>
        <article className="relative overflow-hidden rounded-2xl border border-white/10 bg-black/20 p-6">
          <h3 className="font-serif text-2xl">Newsletter</h3>
          <p className="mt-2 text-white/90">Nouveautés : cafés d’origine, pâtisseries de saison, concerts du jeudi.</p>
          <form onSubmit={(e)=>{e.preventDefault(); if (hp) return; setSent(true);}} className="mt-3 space-y-3">
            <label className="block text-sm text-white/90">Votre e-mail
              <input type="email" required value={email} onChange={(e)=>setEmail(e.target.value)} placeholder="vous@exemple.fr" className="mt-1 w-full rounded-xl border border-white/20 bg-white/10 px-3 py-2 text-white placeholder-white/60 outline-none focus:ring-2 focus:ring-white" />
            </label>
            <label className="hidden">Laissez vide<input type="text" value={hp} onChange={(e)=>setHp(e.target.value)} /></label>
            <Button className="w-full bg-white text-slate-900 hover:bg-white/90">S’inscrire</Button>
            {sent && <p className="text-sm text-white/90">Merci ! Vous recevrez bientôt nos offres.</p>}
          </form>
        </article>
      </div>

      {open && (
        <div role="dialog" aria-modal="true" className="fixed inset-0 z-50 grid place-items-center bg-black/60 p-6">
          <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl">
            <div className="flex items-center justify-between">
              <h4 className="font-serif text-xl" style={{ color: "var(--slate)" }}>Réserver</h4>
              <button onClick={() => setOpen(false)} aria-label="Fermer" className="rounded-full p-2 hover:bg-black/5">✕</button>
            </div>
            <form className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2" onSubmit={(e)=>{e.preventDefault(); alert("Demande de réservation envoyée."); setOpen(false);}}>
              <label className="text-sm">Nom<input required className="mt-1 w-full rounded-xl border border-black/10 px-3 py-2"/></label>
              <label className="text-sm">E-mail<input type="email" required className="mt-1 w-full rounded-xl border border-black/10 px-3 py-2"/></label>
              <label className="text-sm">Date<input type="date" required className="mt-1 w-full rounded-xl border border-black/10 px-3 py-2"/></label>
              <label className="text-sm">Heure<input type="time" required className="mt-1 w-full rounded-xl border border-black/10 px-3 py-2"/></label>
              <label className="text-sm md:col-span-2">Nombre de convives<input type="number" min={1} max={12} defaultValue={2} required className="mt-1 w-full rounded-xl border border-black/10 px-3 py-2"/></label>
              <div className="md:col-span-2 mt-2 flex justify-end gap-2">
                <Button type="button" onClick={()=>setOpen(false)} className="bg-black/5">Annuler</Button>
                <Button className="text-white hover:brightness-95" style={{ backgroundColor: "var(--terracotta)" }}>Envoyer</Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </DiagonalSection>
  );
}

function Testimonials() {
  const quotes = [
    ["Un café de quartier comme on les aime : sourires, tartines croustillantes et cappuccino parfait.", "Élise"],
    ["On vient pour le latte-art, on revient pour la cuisine de saison et l’accueil.", "Mathis"],
    ["Terrasse ensoleillée, playlist douce, gâteaux maison : mon refuge du week-end.", "Sofia"],
  ];
  const [i, setI] = useState(0);
  useEffect(() => { const id = setInterval(() => setI((v) => (v + 1) % quotes.length), 4000); return () => clearInterval(id); }, []);
  return (
    <div className="mt-6">
      <figure className="mx-auto max-w-2xl text-center">
        <blockquote className="text-lg italic text-gray-800">“{quotes[i][0]}”</blockquote>
        <figcaption className="mt-2 text-sm text-gray-600">— {quotes[i][1]}</figcaption>
      </figure>
    </div>
  );
}

function AboutSection() {
  return (
    <DiagonalSection id="apropos" bg="var(--cream)" className="scroll-mt-16">
      <div className="grid items-center gap-10 md:grid-cols-2">
        <div>
          <SectionHeading kicker="Notre histoire" title="À propos du Café Montplaisir" />
          <div className="prose prose-slate max-w-none text-base leading-relaxed">
            <p>Création d’un lieu où l’on se sent bien — le Café Montplaisir valorise produits de saison, circuits courts et art du café. Cuisine du marché, douceurs maison et latte-art soigné.</p>
            <p>Le matin, espresso aux notes de chocolat et d’amande. À midi, assiette du jour locale. L’après-midi, latte onctueux, sirops maison (vanille, miel, fleur d’oranger). Le soir, carte courte d’aperitivo, vins bio et bières artisanales.</p>
            <p>Valeurs : sincérité, saisonnalité, convivialité. Réduction du gaspillage, emballages responsables, recettes adaptées. Café du matin, déjeuner, lecture ou rendez-vous entre amis : soyez chez vous.</p>
          </div>
          <Testimonials />
        </div>
        <div className="relative h-[420px] w-full">
          <Image src="https://images.unsplash.com/photo-1494415859740-21e878dd929d?q=80&w=1600&auto=format&fit=crop" alt="Barista servant un latte avec latte-art" fill className="rounded-2xl object-cover shadow-lg" />
        </div>
      </div>
    </DiagonalSection>
  );
}

function GallerySection() {
  const images = [
    "https://images.unsplash.com/photo-1541167760496-1628856ab772?q=80&w=1600&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1460306855393-0410f61241c7?q=80&w=1600&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1504754524776-8f4f37790ca0?q=80&w=1600&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1458642849426-cfb724f15ef7?q=80&w=1600&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1523986371872-9d3ba2e2f642?q=80&w=1600&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1470337458703-46ad1756a187?q=80&w=1600&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=1600&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1496412705862-e0088f16f791?q=80&w=1600&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?q=80&w=1600&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1516683037151-9d8334b8d2fc?q=80&w=1600&auto=format&fit=crop",
  ];
  return (
    <DiagonalSection id="galerie" bg="var(--cream)" className="scroll-mt-16">
      <SectionHeading kicker="Galerie" title="L’ambiance en images" subtitle="Cafés, plats, desserts et intérieur du bistrot." />
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
        {images.map((src, i) => (
          <a key={src} href={src} target="_blank" rel="noreferrer" className="group block overflow-hidden rounded-xl">
            <div className="relative h-40 w-full md:h-44 lg:h-48">
              <Image src={src} alt={`Photo ${i+1} : Café Montplaisir`} fill className="object-cover transition-transform duration-500 group-hover:scale-105" sizes="(max-width:768px) 50vw, (max-width:1200px) 25vw, 300px" />
            </div>
          </a>
        ))}
      </div>
    </DiagonalSection>
  );
}

function HoursTable() {
  const rows = [["Lundi","8:00 – 18:00"],["Mardi","8:00 – 18:00"],["Mercredi","8:00 – 18:00"],["Jeudi","8:00 – 22:00"],["Vendredi","8:00 – 22:00"],["Samedi","9:00 – 22:00"],["Dimanche","9:00 – 16:00"]];
  return (
    <table className="w-full table-fixed border-separate border-spacing-y-2 text-left">
      <tbody>{rows.map(([d,h]) => (<tr key={d}><th scope="row" className="w-1/2 rounded-l-xl bg-white/70 px-4 py-3 text-sm font-semibold text-slate-800">{d}</th><td className="rounded-r-xl bg-white/70 px-4 py-3 text-sm text-slate-800">{h}</td></tr>))}</tbody>
    </table>
  );
}

function MenuAndHoursSection() {
  return (
    <DiagonalSection id="horaires" bg="var(--sand)" className="scroll-mt-16">
      <SectionHeading kicker="Menu & Horaires" title="Nos classiques et notre rythme" subtitle="Boissons et plats de saison, service continu et soirées prolongées." />
      <div className="grid gap-10 md:grid-cols-2">
        <article>
          <h3 className="font-serif text-2xl" style={{ color: "var(--slate)" }}>Menu (extrait)</h3>
          <p className="mt-2 text-sm text-gray-700">Recettes au fil des saisons. Voici un aperçu des best-sellers et préparations maison.</p>
          <ul role="list" className="mt-4 divide-y divide-black/5 rounded-2xl border border-black/5 bg-white/70">
            {[["Espresso","2,40 €"],["Double espresso","3,80 €"],["Americano","3,20 €"],["Cappuccino","4,20 €"],["Latte vanille maison","4,80 €"],["Cold brew","4,50 €"],["Thé du moment","3,90 €"],["Tartine chèvre-miel","9,50 €"],["Salade de saison","11,90 €"],["Soupe du jour","6,50 €"],["Gâteau maison","4,50 €"]].map(([l,p]) => (<li key={l} className="grid grid-cols-[1fr_auto] items-center gap-2 px-4 py-3 text-sm text-slate-800"><span>{l}</span><span className="tabular-nums">{p}</span></li>))}
          </ul>
          <p className="prose prose-slate mt-4 max-w-none text-sm leading-relaxed">Boissons possibles avec laits végétaux (avoine, soja, amande). Desserts changeants : financier pistache, banana bread, cookies.</p>
        </article>
        <article>
          <h3 className="font-serif text-2xl" style={{ color: "var(--slate)" }}>Horaires & Réservations</h3>
          <p className="mt-2 text-sm text-gray-700">Services du soir (jeudi à samedi) pour profiter de l’ambiance du quartier. Dimanches conviviaux, parfaits pour un brunch tardif.</p>
          <div className="mt-3 overflow-hidden rounded-2xl border border-black/5 bg-white/60 p-3"><HoursTable /></div>
          <p className="mt-3 text-sm text-gray-700"><strong>Fermetures exceptionnelles :</strong> annoncées sur nos réseaux et via la newsletter.</p>
          <div className="mt-4"><a href="#contact" className="inline-flex items-center rounded-2xl px-5 py-3 text-white hover:brightness-95" style={{ backgroundColor: "var(--terracotta)" }}>Réserver maintenant</a></div>
        </article>
      </div>
    </DiagonalSection>
  );
}

function ContactSection() {
  const [sent, setSent] = useState(false);
  const [hp, setHp] = useState("");
  return (
    <DiagonalSection id="contact" bg="var(--cream)" className="scroll-mt-16">
      <SectionHeading kicker="Nous écrire" title="Contact & Accès" subtitle="Adresse, téléphone et formulaire de contact." />
      <div className="grid gap-10 md:grid-cols-2">
        <article className="space-y-3 text-sm text-slate-800">
          <p><strong>Adresse :</strong> 12 rue du Montplaisir, 75011 Paris</p>
          <p className="flex items-center gap-2"><MapPin className="h-4 w-4" aria-hidden /> Métro : Parmentier (3) ou Saint-Ambroise (9)</p>
          <p className="flex items-center gap-2"><Phone className="h-4 w-4" aria-hidden /> <a href="tel:+33123456789" className="underline decoration-dotted">01 23 45 67 89</a></p>
          <p className="flex items-center gap-2"><Mail className="h-4 w-4" aria-hidden /> <a href="mailto:bonjour@cafemontplaisir.fr" className="underline decoration-dotted">bonjour@cafemontplaisir.fr</a></p>
          <div className="relative mt-3 overflow-hidden rounded-2xl border border-black/5"><iframe title="Carte – Café Montplaisir" src="https://www.google.com/maps?q=12%20rue%20du%20Montplaisir%20Paris&output=embed" className="h-64 w-full" loading="lazy"/></div>
        </article>
        <form aria-label="Formulaire de contact" className="space-y-4 rounded-2xl border border-black/5 bg-white/70 p-5" onSubmit={(e)=>{e.preventDefault(); if (hp) return; setSent(true);}}>
          <div className="grid gap-4 md:grid-cols-2">
            <label className="text-sm">Nom<input required className="mt-1 w-full rounded-xl border border-black/10 px-3 py-2" /></label>
            <label className="text-sm">E-mail<input type="email" required className="mt-1 w-full rounded-xl border border-black/10 px-3 py-2" /></label>
          </div>
          <label className="text-sm">Message<textarea required rows={5} className="mt-1 w-full rounded-xl border border-black/10 px-3 py-2" /></label>
          <label className="hidden">Laissez vide<input type="text" value={hp} onChange={(e)=>setHp(e.target.value)} /></label>
          <Button className="text-white hover:brightness-95" style={{ backgroundColor: "var(--terracotta)" }}>Envoyer</Button>
          {sent && <p className="text-sm text-emerald-700">Merci ! Votre message a été envoyé.</p>}
        </form>
      </div>
    </DiagonalSection>
  );
}

function Footer({ onOpenLegal }) {
  return (
    <footer className="bg-black text-white">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-6 py-12 md:grid-cols-4">
        <div>
          <h4 className="font-logo text-2xl" style={{ color: "var(--sand)" }}>Café Montplaisir</h4>
          <p className="mt-2 text-sm text-white/80">Bistrot de quartier — cuisine de saison, boissons maison, café de terroir.</p>
        </div>
        <nav aria-label="Liens utiles" className="text-sm">
          <h5 className="font-semibold">Liens</h5>
          <ul className="mt-2 space-y-2">
            <li><a href="#boissons" className="hover:underline">Menu</a></li>
            <li><a href="#contact" className="hover:underline">Contact</a></li>
            <li><a href="#horaires" className="hover:underline">Horaires</a></li>
            <li><button onClick={onOpenLegal} className="hover:underline">Mentions légales & RGPD</button></li>
          </ul>
        </nav>
        <div className="text-sm">
          <h5 className="font-semibold">Réseaux</h5>
          <div className="mt-2 flex gap-3">
            <a aria-label="Instagram" href="#" className="group rounded-full p-2 ring-1 ring-white/20 transition hover:bg-white/10"><Instagram className="h-5 w-5 group-hover:scale-110 transition" /></a>
            <a aria-label="Facebook" href="#" className="group rounded-full p-2 ring-1 ring-white/20 transition hover:bg-white/10"><Facebook className="h-5 w-5 group-hover:scale-110 transition" /></a>
            <a aria-label="Twitter" href="#" className="group rounded-full p-2 ring-1 ring-white/20 transition hover:bg-white/10"><Twitter className="h-5 w-5 group-hover:scale-110 transition" /></a>
          </div>
        </div>
        <div className="text-sm">
          <h5 className="font-semibold">Horaires (résumé)</h5>
          <p className="mt-2 text-white/80">Lun–Ven : 8h–18h (jeudi/vendredi jusqu’à 22h)<br/>Sam : 9h–22h • Dim : 9h–16h</p>
        </div>
      </div>
      <div className="border-t border-white/10 py-4 text-center text-xs text-white/70">
        © {new Date().getFullYear()} Café Montplaisir — Tous droits réservés • <button onClick={onOpenLegal} className="underline">Infos & préférences cookies</button>
      </div>
    </footer>
  );
}

function LegalModal({ open, onClose, consent, setConsent }) {
  if (!open) return null;
  const save = (next) => { localStorage.setItem('cm_consent', JSON.stringify(next)); setConsent(next); };
  return (
    <div role="dialog" aria-modal="true" className="fixed inset-0 z-50 grid place-items-center bg-black/60 p-6">
      <div className="max-h-[85vh] w-full max-w-3xl overflow-y-auto rounded-2xl bg-white p-6 shadow-xl">
        <div className="flex items-center justify-between gap-4">
          <h4 className="font-serif text-2xl" style={{ color: "var(--slate)" }}>Mentions légales & Politique de confidentialité</h4>
          <button onClick={onClose} aria-label="Fermer" className="rounded-full p-2 hover:bg-black/5">✕</button>
        </div>
        <div className="prose prose-slate mt-4 max-w-none text-sm leading-relaxed">
          <h5>Éditeur du site</h5>
          <p><strong>Café Montplaisir</strong> — 12 rue du Montplaisir, 75011 Paris — Tél : 01 23 45 67 89 — E-mail : <a href="mailto:bonjour@cafemontplaisir.fr">bonjour@cafemontplaisir.fr</a>. Responsable de la publication : La direction du Café Montplaisir.</p>
          <h5>Hébergement</h5>
          <p>Site hébergé par <strong>Vercel</strong> (vercel.com).</p>
          <h5>Protection des données (RGPD)</h5>
          <p>Données collectées via réservation, contact, newsletter (identité, coordonnées, préférences). Bases légales : contrat (réservation), intérêt légitime (réponse), consentement (newsletter/analytics).</p>
          <ul>
            <li><strong>Finalités :</strong> gestion des réservations, réponses, envoi d’actualités, statistiques anonymisées.</li>
            <li><strong>Destinataires :</strong> équipe Café Montplaisir et prestataires habilités.</li>
            <li><strong>Durées :</strong> réservations/contact : 12 mois ; newsletter : jusqu’au désabonnement.</li>
            <li><strong>Droits :</strong> accès, rectification, effacement, opposition, limitation, portabilité — <a href="mailto:bonjour@cafemontplaisir.fr">bonjour@cafemontplaisir.fr</a>. Réclamation : CNIL.</li>
          </ul>
          <h5>Cookies</h5>
          <p>Essentiels nécessaires (toujours actifs). Analytics/marketing désactivés par défaut, activés uniquement avec accord.</p>
          <div className="not-prose mt-4 rounded-xl border border-black/10 bg-gray-50 p-4">
            <div className="flex items-center justify-between py-2"><div><p className="font-medium">Essentiels</p><p className="text-xs text-gray-600">Indispensables (ex : sauvegarde du choix).</p></div><span className="text-xs">Toujours actifs</span></div>
            <div className="flex items-center justify-between py-2"><div><p className="font-medium">Analytics</p><p className="text-xs text-gray-600">Mesure d’audience.</p></div><input type="checkbox" checked={!!consent.analytics} onChange={(e)=>save({ ...consent, analytics: e.target.checked, essential: true })} /></div>
            <div className="flex items-center justify-between py-2"><div><p className="font-medium">Marketing</p><p className="text-xs text-gray-600">Contenus externes.</p></div><input type="checkbox" checked={!!consent.marketing} onChange={(e)=>save({ ...consent, marketing: e.target.checked, essential: true })} /></div>
            <div className="mt-3 flex justify-end gap-2">
              <button className="rounded-2xl bg-black/5 px-4 py-2" onClick={()=>{ save({ essential:true, analytics:false, marketing:false }); onClose(); }}>Tout refuser</button>
              <button className="rounded-2xl px-4 py-2 text-white" style={{ backgroundColor: "var(--terracotta)" }} onClick={()=>{ save({ essential:true, analytics:true, marketing:true }); onClose(); }}>Tout accepter</button>
            </div>
          </div>
          <h5>Mise à jour</h5><p>Dernière mise à jour : {new Date().toLocaleDateString('fr-FR')}.</p>
        </div>
      </div>
    </div>
  );
}

function CookiesBanner({ consent, setConsent, onOpenLegal }) {
  const [visible, setVisible] = useState(false);
  useEffect(() => { try { const raw = localStorage.getItem('cm_consent'); if (!raw) setVisible(true); } catch {} }, []);
  if (!visible) return null;
  const save = (next) => { localStorage.setItem('cm_consent', JSON.stringify(next)); setConsent(next); setVisible(false); };
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 mx-auto max-w-4xl rounded-t-2xl border border-black/10 bg-white p-4 shadow-xl">
      <p className="text-sm text-slate-800">Nous utilisons des cookies essentiels et, avec votre accord, analytics/marketing. Vous pouvez modifier vos préférences à tout moment.</p>
      <div className="mt-3 flex flex-wrap items-center justify-end gap-2">
        <button className="rounded-2xl bg-black/5 px-4 py-2" onClick={() => save({ essential:true, analytics:false, marketing:false })}>Tout refuser</button>
        <button className="rounded-2xl bg-black/5 px-4 py-2" onClick={onOpenLegal}>Paramétrer</button>
        <button className="rounded-2xl px-4 py-2 text-white" style={{ backgroundColor: "var(--terracotta)" }} onClick={() => save({ essential:true, analytics:true, marketing:true })}>Tout accepter</button>
      </div>
    </div>
  );
}

function SeoHead({ consent }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CafeOrCoffeeShop",
    name: "Café Montplaisir",
    image: "https://example.com/og-cafemontplaisir.jpg",
    address: { "@type": "PostalAddress", streetAddress: "12 rue du Montplaisir", addressLocality: "Paris", postalCode: "75011", addressCountry: "FR" },
    telephone: "+33123456789",
    servesCuisine: ["Coffee","Seasonal","French"],
    url: "https://cafemontplaisir.fr",
    openingHours: ["Mo-Fr 08:00-18:00","Th-Fr 08:00-22:00","Sa 09:00-22:00","Su 09:00-16:00"],
  };
  return (
    <Head>
      <title>Café Montplaisir — Bistrot de quartier, cuisine de saison & café</title>
      <meta name="description" content="Cuisine de saison, boissons maison et latte-art dans une ambiance chaleureuse. Réservations en ligne." />
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      <meta property="og:type" content="website"/>
      <meta property="og:title" content="Café Montplaisir"/>
      <meta property="og:description" content="Cuisine de saison, boissons maison et latte-art."/>
      <meta property="og:image" content="https://example.com/og-cafemontplaisir.jpg"/>
      <meta name="twitter:card" content="summary_large_image"/>
      <link rel="canonical" href="https://cafemontplaisir.fr"/>
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
      <link href="https://fonts.googleapis.com/css2?family=Great+Vibes&family=Inter:wght@400;500;600&family=Playfair+Display:wght@500;700&display=swap" rel="stylesheet" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </Head>
  );
}

export default function CafeMontplaisirPage() {
  const [legalOpen, setLegalOpen] = useState(false);
  const [consent, setConsent] = useState({ essential: true, analytics: false, marketing: false });
  useEffect(() => { try { const raw = localStorage.getItem('cm_consent'); if (raw) setConsent({ essential: true, ...JSON.parse(raw) }); } catch {} }, []);

  return (
    <main className="font-sans text-[16px] leading-7">
      <SeoHead consent={consent} />
      <Header />
      <Hero />
      <DrinksSection />
      <OfferNewsletterSection />
      <AboutSection />
      <GallerySection />
      <MenuAndHoursSection />
      <ContactSection />
      <Footer onOpenLegal={() => setLegalOpen(true)} />
      <CookiesBanner consent={consent} setConsent={setConsent} onOpenLegal={() => setLegalOpen(true)} />
      <LegalModal open={legalOpen} onClose={() => setLegalOpen(false)} consent={consent} setConsent={setConsent} />
    </main>
  );
}
