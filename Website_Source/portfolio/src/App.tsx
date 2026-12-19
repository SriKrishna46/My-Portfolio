import { useEffect, useRef, useState } from "react";
import Icon, { DownloadCV, Title } from "./Elements";
import Portrait from "./Portrait";
import Projects from "./Projects";
import SpanStudy from "./SpanStudy";

const nav = [
  { id: "top", text: "Home" },
  { id: "work", text: "Projects" },
  { id: "about", text: "About" },
  { id: "expertise", text: "Expertise" },
  { id: "experience", text: "Experience" },
];

const contact = {
  email: "anirudhamajumder68@gmail.com",
  phone: "+880 1306 596 925",
  linkedin: "https://www.linkedin.com/in/anikshekhar",
};

function Header() {
  const [menu, setMenu] = useState(false);
  const [active, setActive] = useState("top");
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const sections = [...nav, { id: "contact" }].map(({ id }) => document.getElementById(id)!);
    function updateSection() {
      const atEnd =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      const index =
        sections.filter((el) => el.getBoundingClientRect().top <= window.innerHeight * 0.28)
          .length - 1;
      setActive(atEnd ? "contact" : sections[Math.max(0, index)].id);
    }
    updateSection();
    window.addEventListener("scroll", updateSection, { passive: true });
    window.addEventListener("resize", updateSection);
    return () => {
      window.removeEventListener("scroll", updateSection);
      window.removeEventListener("resize", updateSection);
    };
  }, []);

  return (
    <header
      className="site-header sticky top-0 z-20 border-b border-line bg-white"
      onKeyDown={(event) => {
        if (menu && event.key === "Escape") {
          setMenu(false);
          menuButton.current?.focus();
        }
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setMenu(false);
      }}
    >
      <div className="wrap flex h-full items-center justify-between">
        <a
          href="#top"
          aria-label="Anik Shekhar Mazumder, home"
          className="flex min-h-11 items-center"
          onClick={() => setMenu(false)}
        >
          <img src="./monogram.svg" width="78" height="34" alt="" className="w-[60px] sm:w-[69px]" />
        </a>
        <button
          ref={menuButton}
          type="button"
          className="menu-toggle order-last size-11 place-items-center"
          aria-expanded={menu}
          aria-controls="site-navigation"
          aria-label={menu ? "Close menu" : "Open menu"}
          onClick={() => setMenu(!menu)}
        >
          <Icon name={menu ? "close" : "menu"} className="size-[23px]" />
        </button>
        <nav id="site-navigation" data-open={menu} aria-label="Main">
          {nav.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              aria-current={item.id === active ? "location" : undefined}
              onClick={() => setMenu(false)}
            >
              {item.text}
            </a>
          ))}
        </nav>
        <a
          href="#contact"
          onClick={() => setMenu(false)}
          className="header-contact btn group bg-ink text-white hover:bg-blue"
        >
          Get in touch
          <Icon
            name="up"
            className="size-[1.15em] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </a>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="hero relative isolate overflow-hidden border-b border-line"
    >
      <div className="wrap">
        <div className="hero-copy">
          <p className="intro annotation flex items-center gap-3.5 text-blue">Hello, I’m</p>
          <h1 id="hero-title">
            Anik Shekhar
            <br />
            Mazumder
            <span className="full-stop" aria-hidden="true" />
          </h1>
          <p className="role">Civil &amp; Structural Engineer</p>
          <p className="summary">
            I prepare structural calculations, Building Regulations drawings, site inspection
            reports and quantity take-offs for UK residential and tender projects.
          </p>
          <div className="hero-actions flex flex-wrap gap-3 sm:gap-4">
            <a href="#work" className="btn group bg-blue text-white hover:bg-[#174ec9]">
              View Projects
              <Icon
                name="down"
                className="size-[1.24em] transition-transform group-hover:translate-y-0.5"
              />
            </a>
            <DownloadCV className="btn border border-[#cbd0d7] bg-white hover:border-ink hover:bg-paper" />
          </div>
        </div>
      </div>
      <Portrait />
    </section>
  );
}

function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="bg-paper">
      <div className="wrap section-space grid items-center gap-10 md:grid-cols-2 lg:gap-24">
        <div className="max-w-[33rem]">
          <Title id="about-title">About Me</Title>
          <p className="mt-7 text-[clamp(1.45rem,2.1vw,2rem)] leading-[1.32] font-medium tracking-[-.04em]">
            Before I size a beam, I follow the load from the roof down to the ground.
          </p>
          <p className="body-copy mt-5">
            I’m Anik, a civil and structural engineer with a B.Sc. in Civil &amp; Environmental
            Engineering from Shahjalal University of Science and Technology. I work on UK projects
            remotely from Bangladesh: steel and timber members for extensions and alterations,
            the drawings that go to Building Control, inspection reports and tender quantities.
          </p>
          <p className="body-copy mt-4">
            I check my own work the way a reviewer would: every reaction traced to its bearing, every
            quantity traced to a markup. Changing one variable at a time, like the span in this
            study, shows why a member behaves the way it does.
          </p>
          <a
            href="#experience"
            className="mt-5 inline-flex min-h-11 items-center gap-2.5 text-[15px] font-semibold text-blue hover:underline"
          >
            Professional background <Icon name="down" />
          </a>
        </div>
        <SpanStudy />
      </div>
    </section>
  );
}

const tools = [
  ["Tekla Tedds", "Steel, timber, connection and foundation design to Eurocodes and British Standards"],
  ["AutoCAD", "Structural layouts, Building Regulations drawing sets and construction details"],
  ["Bluebeam Revu", "Calibrated digital take-offs: lengths, areas, counts and volumes"],
  ["Excel", "Bills of Quantities, take-off summaries, load tables and checking sheets"],
  ["MS Word", "Inspection reports with figure-referenced photographs"],
  ["ETABS", "Building models and frame analysis"],
  ["Python", "Data handling and automating repetitive checks"],
];

function Expertise() {
  return (
    <section id="expertise" aria-labelledby="expertise-title" className="wrap section-space split">
      <div>
        <Title id="expertise-title">Technical Expertise</Title>
        <p className="body-copy mt-5 max-w-sm">
          The tools I use to go from a structural scheme to checked calculations, coordinated
          drawings and priced quantities.
        </p>
      </div>
      <dl className="divide-y divide-line border-y border-line">
        {tools.map(([name, use]) => (
          <div
            className="grid items-baseline gap-1.5 py-5 sm:grid-cols-[31%_1fr] sm:gap-3"
            key={name}
          >
            <dt className="text-[21px] font-semibold tracking-[-.035em]">{name}</dt>
            <dd className="body-copy">{use}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

const background = [
  {
    name: "Professional Experience",
    meta: "Associate Civil Engineer · Cube In Cloud · 09/2026 – Present",
    description:
      "UK structural engineering projects for A2Z Structural Engineering, an England-based consultancy. I prepare structural calculations in Tekla Tedds, structural and Building Regulations drawings in AutoCAD, structural inspection reports, and quantity take-offs with Bills of Quantities in Bluebeam Revu and Excel, working remotely to UK deadlines.",
  },
  {
    name: "Education & Training",
    meta: "B.Sc. (Engg.) Civil & Environmental Engineering · SUST, Sylhet · 2022 – 2026",
    description:
      "Undergraduate thesis: GIS-based life cycle assessment of plastic waste-to-energy conversion through pyrolysis, using ArcGIS Pro, Python and OpenLCA. Basic Web Development training, IICT, SUST (60 hours).",
  },
];

function Experience() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-title"
      className="wrap section-space split border-t border-line"
    >
      <div>
        <Title id="experience-title">Background</Title>
      </div>
      <div className="space-y-8 divide-y divide-line">
        {background.map((item) => (
          <section key={item.name} className="pb-6 last:pb-0">
            <h3 className="text-[clamp(1.35rem,2vw,1.8rem)] font-medium tracking-[-.04em]">
              {item.name}
            </h3>
            <p className="annotation mt-3 text-blue">{item.meta}</p>
            <p className="body-copy mt-3 max-w-xl">{item.description}</p>
          </section>
        ))}
      </div>
    </section>
  );
}

function Contact() {
  const [copyState, setCopyState] = useState<"idle" | "success" | "error">("idle");
  useEffect(() => {
    if (copyState === "idle") return;
    const timer = window.setTimeout(() => setCopyState("idle"), 3000);
    return () => window.clearTimeout(timer);
  }, [copyState]);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopyState("success");
    } catch {
      setCopyState("error");
    }
  }
  return (
    <footer id="contact" className="bg-ink text-white">
      <div className="wrap">
        <div className="section-space split">
          <div>
            <Title id="contact-title">Get in touch</Title>
            <div className="mt-5 flex items-center gap-2 sm:gap-4">
              <a
                className="text-[clamp(1.1rem,1.9vw,1.65rem)] tracking-tight break-all hover:underline"
                href={`mailto:${contact.email}`}
              >
                {contact.email}
              </a>
              <button
                type="button"
                aria-label="Copy email address"
                onClick={copyEmail}
                className="grid size-11 shrink-0 place-items-center rounded-full border border-[#535862] hover:border-white"
              >
                <Icon name={copyState === "success" ? "check" : "copy"} />
              </button>
            </div>
            <span className="block min-h-6 text-sm text-[#c1d5ff]" role="status">
              {copyState === "success"
                ? "Email copied"
                : copyState === "error"
                  ? "Select the address to copy it manually."
                  : ""}
            </span>
            <p className="mt-2 text-sm text-[#cbd0da]">Sylhet, Bangladesh · available for remote work</p>
          </div>
          <div className="contact-links divide-y divide-white/20 border-y border-white/20">
            <a href={contact.linkedin} target="_blank" rel="noreferrer">
              LinkedIn
              <span className="ml-auto text-sm font-normal text-[#cbd0da]">linkedin.com/in/anikshekhar</span>
              <Icon name="up" />
            </a>
            <a href={`tel:${contact.phone.replace(/\s/g, "")}`}>
              Phone / WhatsApp
              <span className="ml-auto text-sm font-normal text-[#cbd0da]">{contact.phone}</span>
              <Icon name="up" />
            </a>
            <DownloadCV />
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-2 border-t border-white/20 py-6 text-sm">
          <p className="max-w-2xl leading-relaxed text-[#b7bdc8]">
            © 2026 Anik Shekhar Mazumder. Work samples are shared for review only and must not be
            copied or reused.
          </p>
          <a className="inline-flex min-h-11 items-center gap-2 hover:underline" href="#top">
            Back to top <Icon name="down" className="size-4 rotate-180" />
          </a>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:bg-white focus:p-3"
      >
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <Projects />
        <About />
        <Expertise />
        <Experience />
      </main>
      <Contact />
    </>
  );
}
