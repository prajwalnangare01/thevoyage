import { createFileRoute } from "@tanstack/react-router";
import heroInterior from "@/assets/hero-interior.jpg";
import golden from "@/assets/golden.jpg";
import mapImg from "@/assets/map.jpg";

export const Route = createFileRoute("/")({
  component: Index,
});

const features = [
  {
    icon: "☕",
    title: "Artisanal Coffee & Kitchen",
    desc: "Specialty cold brews, refreshing smoothies, signature tacos, pastas, and wholesome all-day breakfast.",
  },
  {
    icon: "💻",
    title: "Digital Nomad Ready",
    desc: "High-speed Wi-Fi, accessible power outlets, quiet working nooks, and a relaxed creative atmosphere.",
  },
  {
    icon: "🐾",
    title: "Pet-Friendly Haven",
    desc: "Open garden seating where your pets can play freely while you unwind.",
  },
  {
    icon: "🎸",
    title: "Community & Events",
    desc: "Live acoustic sessions, coffee raves, board game nights, and backpacker meetups.",
  },
];

const eats = [
  { name: "Jamaican Creamy Chicken Tacos", note: "Tender spiced chicken, house salsas, cream", price: "₹580" },
  { name: "Garlic Butter Prawns", note: "Fresh prawns, garlic herbs, sourdough", price: "₹720" },
  { name: "Pitaya & Berry Smoothie Bowls", note: "Superfoods, fresh fruit, seeds, toasted granola", price: "₹450" },
  { name: "Artisanal Toasties & Loaded Nachos", note: "Comfort bites, perfect for sharing", price: "₹420" },
];

const brews = [
  { name: "Orange Cold Brew", note: "Citrus infusion, slow-steeped espresso", price: "₹320" },
  { name: "Classic Espresso & Cappuccinos", note: "Freshly roasted, expert baristas", price: "₹180" },
  { name: "Iced Teas & Botanical Mocktails", note: "Fruit-infused, made for Pune afternoons", price: "₹260" },
  { name: "House Signature Latte", note: "Single origin, silk-textured milk", price: "₹240" },
];

const marquee = [
  "Outdoor Garden Seating", "Co-working Friendly", "Board Games Available",
  "Backpacker Friendly", "Pet Friendly Deck", "Live Acoustic Nights", "Coffee Rave", "Digital Nomad Hub",
];

function Index() {
  return (
    <div className="bg-bone text-navy">
      {/* NAV */}
      <nav className="fixed top-0 w-full z-50 px-6 py-4 flex justify-between items-center mix-blend-difference text-bone font-mono text-[10px] uppercase tracking-widest">
        <div className="hidden md:block">18.5362° N · 73.8940° E</div>
        <div className="font-display text-2xl tracking-tight normal-case">The Voyage</div>
        <div className="hidden md:block">Pune · Open until 23:00</div>
      </nav>

      {/* HERO */}
      <section className="relative h-screen min-h-[720px] flex flex-col justify-center items-center overflow-hidden bg-navy text-bone">
        <img
          src={heroInterior}
          alt="Interior of The Voyage cafe with hanging wooden boat"
          width={1920}
          height={1080}
          className="absolute inset-0 h-full w-full object-cover opacity-45"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-navy/60 via-transparent to-navy" />

        <div className="relative z-10 text-center px-4 max-w-6xl">
          <p className="animate-reveal font-mono text-[11px] uppercase tracking-[0.4em] text-brass mb-6">
            Koregaon Park · Pune
          </p>
          <h1 className="animate-reveal font-display text-[13vw] md:text-[8.5vw] leading-[0.9] tracking-tight">
            Your Sanctuary for<br/>Stories, Coffee<br/>& Connections
          </h1>
          <div className="mt-10 h-px bg-brass mx-auto animate-horizon max-w-xl" />
          <p className="mt-8 animate-reveal font-serif italic text-lg md:text-2xl max-w-3xl mx-auto text-bone/90"
             style={{ animationDelay: "300ms" }}>
            A nautical-inspired co-working cafe, backpacker haven, and pet-friendly community space in the heart of Koregaon Park.
          </p>
          <div className="mt-10 flex flex-wrap gap-3 justify-center animate-reveal" style={{ animationDelay: "500ms" }}>
            <a href="#menu" className="px-6 py-3 bg-brass text-navy font-mono text-[11px] uppercase tracking-[0.25em] hover:bg-bone transition-colors">
              Explore Our Menu
            </a>
            <a href="#visit" className="px-6 py-3 border border-bone/40 text-bone font-mono text-[11px] uppercase tracking-[0.25em] hover:bg-bone hover:text-navy transition-colors">
              Visit Us Today
            </a>
          </div>
        </div>

        <div className="absolute bottom-10 animate-bob">
          <div className="w-px h-14 bg-brass/60" />
        </div>
      </section>

      {/* ABOUT / STORY */}
      <section className="py-28 md:py-40 px-6 md:px-20">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
          <div className="md:col-span-5">
            <img
              src={golden}
              alt="Our resident Golden Retriever"
              width={800}
              height={1000}
              loading="lazy"
              className="w-full aspect-[4/5] object-cover"
            />
            <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.25em] text-brass">
              Resident Chief Officer · The Golden
            </p>
          </div>
          <div className="md:col-span-6 md:col-start-7 space-y-8">
            <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-brass">The Story</span>
            <h2 className="font-display text-5xl md:text-6xl leading-none">Welcome Aboard The Voyage</h2>
            <p className="text-xl leading-relaxed font-serif">
              Built for the wanderers, creators, and coffee lovers, The Voyage is more than just a cafe — it's a sanctuary in Pune's vibrant Koregaon Park. Step into an atmosphere shaped by maritime craft, vintage coastal accents, and lush outdoor greenery.
            </p>
            <p className="text-muted-foreground max-w-lg leading-relaxed">
              Whether you're settling in with your laptop for a deep-work session, catching up with friends over cold brews, or sharing stories with fellow travelers, The Voyage offers a warm, welcoming deck for every journey.
            </p>
            <div className="flex items-start gap-4 p-5 border-l-2 border-brass bg-brass/5">
              <span className="text-2xl">🐾</span>
              <p className="text-sm leading-relaxed">
                <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-brass block mb-1">Pet Friendly</span>
                Bring your furry friends along. Our resident Golden Retriever and pet-loving community ensure everyone feels right at home.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="px-6 pb-28 md:pb-36">
        <div className="max-w-7xl mx-auto">
          <div className="mb-16 max-w-2xl">
            <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-brass">Experience & Features</span>
            <h2 className="mt-4 font-display text-5xl md:text-6xl leading-none">Everything on Deck</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-navy/10 border border-navy/10">
            {features.map((f) => (
              <div key={f.title} className="bg-bone p-8 md:p-10 flex flex-col gap-5 hover:bg-brass/10 transition-colors">
                <span className="text-3xl">{f.icon}</span>
                <h3 className="font-display text-2xl md:text-3xl leading-tight">{f.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MANIFEST / MENU */}
      <section id="menu" className="bg-navy text-bone py-28 md:py-36 px-6 scroll-mt-16">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between md:items-baseline border-b border-bone/20 pb-6 mb-16 gap-4">
            <div>
              <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-brass">Menu Highlights</span>
              <h2 className="mt-3 font-display text-5xl md:text-7xl tracking-tight">Ship's Manifest</h2>
            </div>
            <span className="font-mono text-[11px] uppercase tracking-[0.3em] text-brass">Continental · Italian · Fast · Healthy</span>
          </div>

          <div className="grid md:grid-cols-2 gap-x-20 gap-y-16">
            <div className="space-y-8">
              <h3 className="font-mono text-[11px] uppercase tracking-[0.35em] text-brass border-l-2 border-brass pl-4">
                🍽️ Signature Eats
              </h3>
              <div className="space-y-7">
                {eats.map((m) => (
                  <div key={m.name} className="flex justify-between items-end gap-8 border-b border-bone/10 pb-3">
                    <div>
                      <h4 className="font-serif text-xl md:text-2xl">{m.name}</h4>
                      <p className="text-xs text-bone/60 italic mt-1">{m.note}</p>
                    </div>
                    <span className="font-mono text-brass shrink-0">{m.price}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-8">
              <h3 className="font-mono text-[11px] uppercase tracking-[0.35em] text-brass border-l-2 border-brass pl-4">
                ☕ Beverage Deck
              </h3>
              <div className="space-y-7">
                {brews.map((b) => (
                  <div key={b.name} className="flex justify-between items-end gap-8 border-b border-bone/10 pb-3">
                    <div>
                      <h4 className="font-serif text-xl md:text-2xl">{b.name}</h4>
                      <p className="text-xs text-bone/60 italic mt-1">{b.note}</p>
                    </div>
                    <span className="font-mono text-brass shrink-0">{b.price}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-20 text-center">
            <span className="font-serif italic text-bone/50 text-lg">
              Average cost · ~₹1,000 for two
            </span>
          </div>
        </div>
      </section>

      {/* MARQUEE */}
      <section className="py-10 bg-brass text-navy overflow-hidden border-y border-navy/10">
        <div className="flex whitespace-nowrap animate-marquee gap-12 font-display text-3xl md:text-5xl">
          {[...marquee, ...marquee].map((item, i) => (
            <span key={i} className="flex items-center gap-12">
              {item}
              <span className="opacity-30">✦</span>
            </span>
          ))}
        </div>
      </section>

      {/* PORT OF CALL / FOOTER */}
      <footer id="visit" className="pt-24 pb-16 px-6 bg-bone text-navy scroll-mt-16">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16">
          <div className="space-y-10">
            <div>
              <span className="font-mono text-[10px] uppercase tracking-[0.35em] text-brass">Location & Details</span>
              <h2 className="mt-4 font-display text-6xl md:text-7xl tracking-tight leading-[0.9]">Dock with Us</h2>
              <p className="mt-6 text-xl font-serif italic max-w-md">
                Ground Floor, Ashiyana Park, North Main Road (Lane 5), Koregaon Park, Pune, Maharashtra.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-8 font-mono text-[11px] uppercase tracking-[0.25em]">
              <div className="space-y-2">
                <p className="text-brass">Operating Hours</p>
                <p>Open Daily</p>
                <p>09:00 — 23:00</p>
              </div>
              <div className="space-y-2">
                <p className="text-brass">Average Cost</p>
                <p>~₹1,000</p>
                <p>for two</p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 pt-2 font-mono text-[10px] uppercase tracking-[0.2em]">
              {["Garden Seating", "Co-working", "Board Games", "Backpacker Friendly"].map((t) => (
                <span key={t} className="px-3 py-1.5 border border-navy/20 rounded-full">{t}</span>
              ))}
            </div>
          </div>

          <div className="relative">
            <img
              src={mapImg}
              alt="Map of Koregaon Park, Pune"
              width={1000}
              height={800}
              loading="lazy"
              className="w-full aspect-video object-cover"
            />
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-navy text-bone rounded-full flex items-center justify-center text-center p-4 font-display text-lg leading-tight rotate-12 ring-8 ring-bone">
              See you<br/>at the dock
            </div>
          </div>
        </div>

        <div className="mt-24 pt-8 border-t border-navy/10 flex flex-col md:flex-row justify-between items-center gap-4 font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
          <p>© {new Date().getFullYear()} The Voyage · Koregaon Park, Pune</p>
          <p>@thevoyage.pune · hello@thevoyage.cafe</p>
        </div>
      </footer>
    </div>
  );
}
