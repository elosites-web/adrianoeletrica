import React, { useState, useRef, useEffect } from "react";
import { createRoot } from "react-dom/client";
import {
  MapPin,
  ArrowUpRight,
  ArrowRight,
  ArrowDown,
  Menu,
  X,
  Phone,
  Mail,
  PlugZap,
  Wrench,
  DraftingCompass,
  HardHat,
  Check,
  ChevronRight,
  ArrowUp,
} from "lucide-react";
import "@fontsource/barlow-condensed/latin-700.css";
import "./style.css";

const wa = (message = "Olá! Quero um orçamento.", to = "5511975378246") =>
  "https://wa.me/" + to + "?text=" + encodeURIComponent(message);
const studio = (msg: string) => wa(msg, "5511995722584");
const partner = "https://www.truethomaz.com.br/";
const email = "adri.chanchencow@gmail.com";
const services = [
  {
    icon: PlugZap,
    title: "Instalações elétricas",
    desc: "Tomadas, iluminação e novos pontos de energia para sua casa ou comércio.",
  },
  {
    icon: Wrench,
    title: "Manutenção elétrica",
    desc: "Avaliação de falhas, reparos e revisão da instalação elétrica do imóvel.",
  },
  {
    icon: DraftingCompass,
    title: "Projetos elétricos",
    desc: "Planejamento dos pontos e circuitos para obras e reformas residenciais e comerciais.",
  },
];
const payments = [
  ["À vista", "R$ 520 com 20% de desconto"],
  ["Pix em duas etapas", "R$ 325 na contratação e R$ 325 na entrega final"],
  [
    "Cartão em até 5x sem juros",
    "Entrada de R$ 130 + 4 parcelas de R$ 130 no plano em 5x",
  ],
  ["Cartão de 6x a 12x", "Juros e taxas da operadora por conta do cliente"],
];
function Whats() {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path
        fillRule="evenodd"
        d="M12 1a11 11 0 0 0-9.6 16.4L1 23l5.8-1.5A11 11 0 1 0 12 1m0 2a9 9 0 1 1-4.9 16.55l-3.3.85.86-3.22A9 9 0 0 1 12 3"
      />
      <path d="M8 6.8c-.7 0-1.7 1.2-1.7 2.6 0 2.6 4.3 7.6 8.3 7.8 2.3.1 3.1-2.2 2.8-2.8l-2.7-1.3c-.7-.3-1.4 1.6-2 1.3-1.4-.6-3.5-2.5-3.5-3.3 0-.3 1.2-1.1 1-1.8L9.1 7q-.2-.3-1.1-.2" />
    </svg>
  );
}
function Brand() {
  return (
    <>
      <img src="/raio.svg" alt="" />
      <span>
        ADRIANO<small>ELÉTRICA</small>
      </span>
    </>
  );
}
function Logo() {
  return (
    <a href="#inicio" className="logo">
      <Brand />
    </a>
  );
}
const point = "-23.1571488,-46.8579236";
const mapAddress = "Rua Miguel Chanchencow, 16, Vale Azul, Jundiaí, SP, Brasil";
const directions =
  "https://www.google.com/maps/dir/?api=1&destination=" +
  encodeURIComponent(point) +
  "&travelmode=driving&dir_action=navigate";
const waze =
  "https://www.waze.com/ul?ll=" +
  encodeURIComponent(point) +
  "&navigate=yes&utm_source=adrianoeletrica";
function LocationSection() {
  const [open, setOpen] = useState(false);
  const frame = useRef<HTMLIFrameElement>(null);
  return (
    <section id="localizacao" aria-labelledby="local-title">
      <div className="wrap location-wrap">
        <div>
          <div className="tag">
            <MapPin size={17} />
            Jundiaí e região
          </div>
          <h2 id="local-title">Localização</h2>
          <p>
            Rua Miguel Chanchencow, 16
            <br />
            Vale Azul, Jundiaí – SP
            <br />
            CEP 13218-723
          </p>
          <h3>Como chegar</h3>
          <div className="routes">
            <a
              className="btn maps"
              href={directions}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Iniciar rota pelo Google Maps"
            >
              <img src="/google-maps.png" alt="" width="24" height="24" />
              Google Maps
              <ArrowUpRight size={16} />
            </a>
            <a
              className="btn waze"
              href={waze}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Iniciar rota pelo Waze"
            >
              <img src="/waze.png" alt="" width="25" height="25" />
              Waze
              <ArrowUpRight size={16} />
            </a>
          </div>
        </div>
        <div className="map-panel">
          <iframe
            ref={frame}
            loading="lazy"
            title="Mapa da Adriano Elétrica em Jundiaí"
            src={
              "https://www.google.com/maps?q=" +
              encodeURIComponent(mapAddress) +
              "&hl=pt-BR&z=16&output=embed"
            }
            tabIndex={open ? 0 : -1}
            aria-hidden={!open}
            inert={!open}
            allowFullScreen
            referrerPolicy="no-referrer-when-downgrade"
          />
          {!open && (
            <button
              className="veil"
              onClick={() => {
                setOpen(true);
                requestAnimationFrame(() => frame.current?.focus());
              }}
              aria-label="Visualizar mapa interativo da Adriano Elétrica"
            >
              <span className="logo">
                <Brand />
              </span>
              <span className="reveal">
                <MapPin size={17} />
                Ver mapa
              </span>
            </button>
          )}
        </div>
      </div>
    </section>
  );
}

function FloatingWhatsApp({ hidden }: { hidden: boolean }) {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const hero = document.querySelector<HTMLElement>(".hero")!;
    const header = document.querySelector("header")!;
    let timer: number | undefined;
    let outside = false;
    const pastHero = () =>
      window.scrollY > 0 &&
      hero.getBoundingClientRect().bottom <=
        header.getBoundingClientRect().bottom;
    const update = () => {
      const next = pastHero();
      if (next === outside) return;
      outside = next;
      window.clearTimeout(timer);
      setReady(false);
      if (next)
        timer = window.setTimeout(() => {
          if (pastHero()) setReady(true);
        }, 5000);
    };
    const observer = new ResizeObserver(update);
    observer.observe(hero);
    observer.observe(header);
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    update();
    return () => {
      window.clearTimeout(timer);
      observer.disconnect();
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);
  return ready && !hidden ? (
    <a
      className="float-wa"
      aria-label="Pedir orçamento pelo WhatsApp do Adriano"
      href={wa()}
      target="_blank"
      rel="noopener noreferrer"
    >
      <Whats />
    </a>
  ) : null;
}
function Proposal() {
  const [pay, set] = useState(0);
  return (
    <>
      <img className="studio" src="/elo.webp" alt="ēloSites" />
      <div className="tag">Proposta para Adriano Elétrica</div>
      <h2>
        Seu site por <em>R$ 650</em>
      </h2>
      <p>
        Quem receber seu cartão pode conhecer seus serviços, pedir um orçamento
        e indicar seu trabalho com um único link.
      </p>
      <ul>
        {[
          "Página adaptada para celular e computador",
          "Orçamentos e contato de ajudantes pelo WhatsApp",
          "Identidade do cartão e preparação básica para buscas no Google",
        ].map((x) => (
          <li key={x}>
            <Check size={18} />
            {x}
          </li>
        ))}
      </ul>
      <h3>Escolha como pagar</h3>
      {payments.map(([title, desc], i) => (
        <label className="payment" key={title}>
          <input
            type="radio"
            name="pay"
            checked={pay === i}
            onChange={() => set(i)}
          />
          <span>
            {title}
            <small>{desc}</small>
          </span>
        </label>
      ))}
      <a
        className="btn wide"
        target="_blank"
        rel="noreferrer"
        href={studio(
          "Olá, Everton! Vi a proposta para a Adriano Elétrica e quero conversar sobre o site. Minha preferência é " +
            payments[pay].join(" — ") +
            ".",
        )}
      >
        <Whats />
        Falar com a ēloSites
      </a>
      <small>
        Vamos alinhar prazo, conteúdo, domínio e hospedagem antes da
        contratação. O botão apenas abre uma conversa.
      </small>
      <details>
        <summary>Opcional · Tráfego pago com a TrueThomaz.BM</summary>
        <p>
          Ao contratar o site, você pode adicionar a gestão de anúncios por{" "}
          <b>R$ 500/mês nos três primeiros meses</b> em uma plataforma à escolha
          entre Google Ads, Meta Ads e TikTok Ads.
        </p>
        <p>
          A verba dos anúncios é paga à parte. Depois dos três meses, o valor é
          combinado com a TrueThomaz.BM. Confirme a condição antes de contratar,
          pois pode mudar sem aviso prévio.
        </p>
        <a href={partner} target="_blank" rel="noreferrer">
          Consultar contratação direta com a TrueThomaz.BM ↗
        </a>
      </details>
    </>
  );
}
function Jobs() {
  const [msg, set] = useState("");
  return (
    <>
      <HardHat size={40} />
      <h2>Trabalhe conosco</h2>
      <p>
        Apresente-se para futuros serviços como ajudante de elétrica em Jundiaí
        e região. O contato não garante uma vaga.
      </p>
      <form
        onChange={() => set("")}
        onSubmit={(e) => {
          e.preventDefault();
          const d = new FormData(e.currentTarget);
          set(
            "Olá, Adriano! Tenho interesse em trabalhar como ajudante de elétrica.\n" +
              Array.from(d.entries())
                .map(([k, v]) => k + ": " + String(v).trim())
                .join("\n"),
          );
        }}
      >
        {[
          "Nome",
          "Cidade ou bairro",
          "Experiência em elétrica",
          "Disponibilidade",
        ].map((x, i) => (
          <label key={x}>
            {x}
            <input
              name={x}
              required
              pattern=".*\S.*"
              maxLength={100}
              placeholder={
                [
                  "Seu primeiro nome",
                  "Onde você atende",
                  "Ex. 1 ano como ajudante",
                  "Ex. de segunda a sexta",
                ][i]
              }
            />
          </label>
        ))}
        <small>
          O site não armazena seus dados. Ao continuar, você compartilha as
          informações com o WhatsApp e decide se envia a mensagem ao Adriano.
          Evite incluir documentos.
        </small>
        {msg ? (
          <>
            <p role="status" className="message">
              {msg}
            </p>
            <a
              className="btn wide"
              href={wa(msg)}
              target="_blank"
              rel="noreferrer"
            >
              <Whats />
              Continuar no WhatsApp
            </a>
          </>
        ) : (
          <button className="btn wide">
            Revisar mensagem <ArrowRight />
          </button>
        )}
      </form>
    </>
  );
}
function App() {
  const [mode, set] = useState(""),
    [menu, toggle] = useState(false);
  const [section, setSection] = useState("inicio");
  const selection = useRef("");
  const select = (id: string) => {
    selection.current = id;
    setSection(id);
  };
  useEffect(() => {
    const update = () => {
      const top = document.querySelector("header")?.offsetHeight ?? 82;
      const atEnd =
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 2;
      if (selection.current) return;
      const visible = ["contato", "localizacao", "trabalhe", "servicos"].find(
        (id) =>
          (document.getElementById(id)?.getBoundingClientRect().top ??
            Infinity) <=
          top + 24,
      );
      setSection(atEnd ? "contato" : (visible ?? "inicio"));
    };
    const release = () => {
      selection.current = "";
    };
    const keys = (e: KeyboardEvent) => {
      if (
        [
          "PageUp",
          "PageDown",
          "Home",
          "End",
          "ArrowUp",
          "ArrowDown",
          " ",
        ].includes(e.key)
      )
        release();
    };
    const restore = () => {
      release();
      update();
    };
    window.addEventListener("wheel", release, { passive: true });
    window.addEventListener("touchmove", release, { passive: true });
    window.addEventListener("keydown", keys);
    window.addEventListener("popstate", restore);
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("wheel", release);
      window.removeEventListener("touchmove", release);
      window.removeEventListener("keydown", keys);
      window.removeEventListener("popstate", restore);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    if (mode && dialog.current) {
      dialog.current.showModal();
      dialog.current.scrollTop = 0;
    }
  }, [mode]);
  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1001px)");
    const closeMenu = () => toggle(false);
    desktop.addEventListener("change", closeMenu);
    const esc = (e: KeyboardEvent) => {
      if (e.key === "Escape") toggle(false);
    };
    window.addEventListener("keydown", esc);
    return () => {
      window.removeEventListener("keydown", esc);
      desktop.removeEventListener("change", closeMenu);
    };
  }, []);
  const show = (s: string) => {
    toggle(false);
    set(s);
  };
  return (
    <>
      <header>
        <div
          className="wrap row"
          onClick={(e) => {
            const link = (e.target as HTMLElement).closest("a");
            if (link) {
              if (link.hash) select(link.hash.slice(1));
              toggle(false);
            }
          }}
        >
          <Logo />
          <nav
            aria-label="Principal"
            id="navegacao"
            className={menu ? "open" : ""}
          >
            <a
              href="#inicio"
              aria-current={section === "inicio" ? "location" : undefined}
            >
              Início
            </a>
            <a
              href="#servicos"
              aria-current={section === "servicos" ? "location" : undefined}
            >
              Serviços
            </a>
            <button
              aria-current={section === "trabalhe" ? "location" : undefined}
              onClick={() => {
                select("trabalhe");
                show("jobs");
              }}
            >
              Trabalhe conosco
            </button>
            <a
              href="#localizacao"
              aria-current={section === "localizacao" ? "location" : undefined}
            >
              Localização
            </a>
            <a
              href="#contato"
              aria-current={section === "contato" ? "location" : undefined}
            >
              Contato
            </a>
          </nav>
          <a className="btn head" href={wa()} target="_blank" rel="noreferrer">
            <Whats />
            Falar no WhatsApp
          </a>
          <button
            className="menu"
            aria-label={menu ? "Fechar menu" : "Abrir menu"}
            aria-controls="navegacao"
            aria-expanded={menu}
            onClick={() => toggle(!menu)}
          >
            {menu ? <X /> : <Menu />}
          </button>
        </div>
      </header>
      <main id="inicio" inert={menu}>
        <section className="hero">
          <img
            className="photo"
            width="1536"
            height="1024"
            src="/eletricista.webp"
            fetchPriority="high"
            alt="Imagem ilustrativa de um eletricista diante de um quadro de distribuição"
          />
          <div className="wrap intro">
            <div className="tag">
              <MapPin size={17} />
              Jundiaí e região
            </div>
            <h1>
              Segurança e<br />
              eficiência em
              <br />
              <em>cada ligação.</em>
            </h1>
            <p>
              Instalações, manutenção e projetos elétricos para residências e
              comércios.
            </p>
            <div className="actions">
              <a className="btn" href={wa()} target="_blank" rel="noreferrer">
                <Whats />
                Pedir orçamento
              </a>
              <a
                className="more"
                href="#servicos"
                onClick={() => select("servicos")}
              >
                Ver serviços <ArrowDown size={18} />
              </a>
            </div>
          </div>
        </section>
        <section id="servicos">
          <div className="wrap">
            <div className="tag">Serviços elétricos profissionais</div>
            <h2>Como posso ajudar?</h2>
            <div className="grid">
              {services.map(({ icon: Icon, title, desc }) => (
                <a
                  key={title}
                  href={wa(
                    "Olá, Adriano! Quero um orçamento para " +
                      title.toLowerCase() +
                      ".",
                  )}
                  target="_blank"
                  rel="noreferrer"
                >
                  <Icon size={38} />
                  <ArrowUpRight />
                  <h3>{title}</h3>
                  <p>{desc}</p>
                </a>
              ))}
            </div>
          </div>
        </section>
        <section id="trabalhe" className="jobs">
          <div className="wrap row">
            <HardHat size={48} />
            <div>
              <h3>É ajudante de elétrica?</h3>
              <p>
                Informe sua experiência e disponibilidade para serviços na
                região.
              </p>
            </div>
            <button className="btn" onClick={() => show("jobs")}>
              Trabalhe conosco <ArrowRight />
            </button>
          </div>
        </section>
        <LocationSection />
        <section id="contato">
          <div className="wrap">
            <div>
              <div className="tag">Contato</div>
              <h2>Fale com o Adriano</h2>
              <p>Conte qual é o serviço e em que bairro fica o imóvel.</p>
              <a className="btn" href={wa()} target="_blank" rel="noreferrer">
                <Whats />
                Agendar pelo WhatsApp
              </a>
            </div>
            <address>
              <a href="tel:+5511975378246">
                <Phone />
                (11) 97537-8246
              </a>
              <a href={"mailto:" + email}>
                <Mail />
                {email}
              </a>
              <a href="#localizacao" onClick={() => select("localizacao")}>
                <MapPin />
                Rua Miguel Chanchencow, 16
                <br />
                Vale Azul, Jundiaí – SP
              </a>
            </address>
          </div>
        </section>
      </main>
      <FloatingWhatsApp hidden={menu || Boolean(mode)} />
      <footer inert={menu} onClick={() => select("inicio")}>
        <div className="wrap row">
          <Logo />
          <small>Protótipo visual • Imagem ilustrativa</small>
          <a href="#inicio" aria-label="Voltar ao início">
            <ArrowUp />
          </a>
        </div>
      </footer>
      <aside inert={menu} aria-label="Proposta da ēloSites">
        <div className="wrap row">
          <a href="https://elosites.ia.br" target="_blank" rel="noreferrer">
            <img src="/elo.webp" alt="ēloSites" />
          </a>
          <span>
            Proposta visual para <b>Adriano Elétrica</b>
          </span>
          <button className="btn" onClick={() => show("proposal")}>
            Ver proposta <ChevronRight size={20} />
          </button>
        </div>
      </aside>
      <dialog
        ref={dialog}
        aria-label={mode === "jobs" ? "Trabalhe conosco" : "Proposta comercial"}
        onClose={() => set("")}
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current.close();
        }}
      >
        <div className="sheet">
          <button
            className="close"
            aria-label="Fechar"
            onClick={() => dialog.current?.close()}
          >
            <X />
          </button>
          {mode === "jobs" ? <Jobs /> : mode ? <Proposal /> : null}
        </div>
      </dialog>
    </>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
