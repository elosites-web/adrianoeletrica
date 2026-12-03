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
function Logo() {
  return (
    <a href="#inicio" className="logo">
      <img src="/raio.svg" alt="" />
      <span>
        ADRIANO<small>ELÉTRICA</small>
      </span>
    </a>
  );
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
  useEffect(() => {
    const update = () => {
      const top = document.querySelector("header")?.offsetHeight ?? 82;
      const atEnd =
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 2;
      const visible = ["contato", "servicos"].find(
        (id) =>
          (document.getElementById(id)?.getBoundingClientRect().top ??
            Infinity) <=
          top + 24,
      );
      setSection(atEnd ? "contato" : (visible ?? "inicio"));
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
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
    const desktop = window.matchMedia("(min-width: 881px)");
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
            if ((e.target as HTMLElement).closest("a")) toggle(false);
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
            <button onClick={() => show("jobs")}>Trabalhe conosco</button>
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
              <a className="more" href="#servicos">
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
        <section className="jobs">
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
              <a
                href="https://www.google.com/maps/search/?api=1&query=Rua+Miguel+Chanchencow+16+Vale+Azul+Jundiai+SP"
                target="_blank"
                rel="noreferrer"
              >
                <MapPin />
                Rua Miguel Chanchencow, 16
                <br />
                Vale Azul, Jundiaí – SP
              </a>
            </address>
          </div>
        </section>
      </main>
      <footer inert={menu}>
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
