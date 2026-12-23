/* eslint-disable react/no-unescaped-entities, @next/next/no-img-element */
"use client";
import ServiceConfidence, { ServiceAftercare } from "./ServiceConfidence";
import PlanningLinks from "./PlanningLinks";
import { businessFacts } from "@/libs/businessFacts";
import React from "react";
import ExtensionCosts from "./ExtensionCosts";
import Image from "next/image";
import { FaqSchema } from "./Schema";
import EnquiryForm from "./EnquiryForm";
import ProofStrip from "./ProofStrip";
import HeroProof from "./HeroProof";
import { ClientVoices, RecentJobs } from "./RealProof";
import MobileTrust from "./MobileTrust";
export default class ReferenceExtension extends React.Component {
  state = {
    narrow: false,
    menuOpen: false,
    ddOpen: false,
    type: 0,
    step: 0,
    openFaq: -1,
  };

  componentDidMount() {
    this._onResize = () => {
      const narrow = window.innerWidth < 980;
      if (narrow !== this.state.narrow)
        this.setState({ narrow, ddOpen: false, menuOpen: false });
    };
    this._onResize();
    window.addEventListener("resize", this._onResize);
  }
  componentWillUnmount() {
    window.removeEventListener("resize", this._onResize);
  }

  handleTabKeyDown = (event, index, count, stateKey) => {
    let next;
    switch (event.key) {
      case "ArrowDown":
      case "ArrowRight":
        next = (index + 1) % count;
        break;
      case "ArrowUp":
      case "ArrowLeft":
        next = (index - 1 + count) % count;
        break;
      case "Home":
        next = 0;
        break;
      case "End":
        next = count - 1;
        break;
      default:
        return;
    }
    event.preventDefault();
    this.setState({ [stateKey]: next });
    event.currentTarget
      .closest('[role="tablist"]')
      .querySelectorAll('[role="tab"]')
      [next]?.focus();
  };

  renderVals() {
    const { narrow, menuOpen, ddOpen, type, step, openFaq } = this.state;

    const typeData = [
      {
        name: "Rear extension",
        summary:
          "Goes straight back into the garden. The usual way to turn a small kitchen and a dark back room into one space where everyone fits.",
        bestFor:
          "Terraces and semis with garden to spare and a kitchen that's cut off from the rest of the house.",
        planning:
          "Often not needed up to 3 metres deep on a terrace or semi, or 4 on a detached house, outside a conservation area. Your architect confirms it for your address.",
        care: "Too much glass facing south makes a greenhouse. And leave enough garden to want to go out into.",
      },
      {
        name: "Side-return extension",
        summary:
          "Takes the thin strip beside the kitchen where the bins live. It adds little on a plan and a lot in the room, because width is what a narrow kitchen lacks.",
        bestFor:
          "Victorian and Edwardian terraces with a kitchen like a corridor.",
        planning:
          "Often not needed if it stays within the height and width limits, outside a conservation area. Your neighbour will usually need a party wall notice.",
        care: "There's usually a drain under that passage. Find it before you price the job. Materials may need to come through the house, too.",
      },
      {
        name: "Wrap-around extension",
        summary:
          "The back and the side together, in an L. The most ground floor you can gain in one go.",
        bestFor:
          "People who'd rather live through one larger project than two smaller ones.",
        planning:
          "Usually needed. Allow at least eight weeks for the council's decision.",
        care: "The corner, where the two parts meet, is the hardest bit of structure. Ask any builder how they'll hold it up.",
      },
      {
        name: "Double-storey extension",
        summary:
          "A bigger kitchen below and a bedroom or bathroom above. You pay for one set of foundations and one roof, and get two floors.",
        bestFor:
          "Families who need a bedroom as badly as a kitchen.",
        planning:
          "Usually needed. The council will look at your neighbours' light and privacy.",
        care: "Matching the old brick is harder than it sounds. Ask to see samples against your wall.",
      },
    ];
    const types = typeData.map((t, i) => ({
      ...t,
      n: "0" + (i + 1),
      selected: type === i,
      color: type === i ? "#202925" : "#7A837A",
      select: () => this.setState({ type: i }),
    }));

    const projects = [
      {
        href: "/portfolio/james-n8",
        img: "/assets/portfolio/extension-james-n8/extension-james-1.webp",
        alt: "Kitchen extension and renovation, N8",
        meta: "N8, North London · Rear extension and renovation",
        title: "A kitchen that finally meets the garden",
        summary:
          "More light in the kitchen, and doors that open onto the garden.",
      },
      {
        href: "/portfolio/ava-e7",
        img: "/assets/portfolio/extension-ava-e7/side-return-extension-1.webp",
        alt: "Side-return kitchen extension, E7",
        meta: "E7, East London · Side-return extension",
        title: "The side passage that became a dining room",
        summary:
          "The strip beside the kitchen, now part of a room with space for a table.",
      },
      {
        href: "/portfolio/daniel-n19",
        img: "/assets/portfolio/extension-daniel-n19/daniel-home-extension-living-and-kitchen.webp",
        alt: "Kitchen-living space in a rear extension, N19",
        meta: "N19, North London · Rear extension and whole-home renovation",
        title: "A house opened up to the garden",
        summary:
          "Kitchen, dining and living in one space, with the rest of the house renewed in the same project.",
      },
    ];

    const included = [
      "Digging, foundations and drains",
      "Steel beams and holding the house up while they go in",
      "Walls, roof, insulation, rooflights and fitting the glazed doors",
      "Plumbing, heating and electrics",
      "Plaster, floors and paint",
      "Fitting your kitchen, where you'd like us to",
      "Booking and meeting the building inspector",
      "A walk-round at the end, everything you point at fixed, and a 10-year workmanship guarantee",
    ];
    const excluded = [
      "Architect, structural engineer and party wall surveyor",
      "Council fees for planning and building control",
      "Kitchen units, appliances, bathroom fittings and tiles, unless you ask us to supply them",
      "Glazing, if you'd rather order it direct",
      "The garden, beyond putting right what we disturb",
      "VAT, which is always shown on its own line",
    ];

    const stepData = [
      {
        name: "Talk, then a visit",
        happens:
          "Twenty minutes on the phone, then we come and see the house. We'll tell you what's likely to be allowed and roughly what it costs.",
        decide: "Whether it's worth taking further. No pressure if it isn't.",
        receive: "An honest early budget, and what to do next.",
      },
      {
        name: "Drawings",
        happens:
          "Your architect draws it and handles the planning side. We tell them what each option costs to build, while changing it is still free.",
        decide: "The layout, the glass and the roof. The big money is decided here, not on site.",
        receive: "Drawings you like, at a price you've already seen.",
      },
      {
        name: "The price",
        happens:
          "We price every item on its own line, and list what isn't included. You ask questions until it makes sense.",
        decide: "What stays in, what comes out and when we start.",
        receive: "A written quote, a schedule and the name of the person running your job.",
      },
      {
        name: "The build",
        happens:
          "We hold the keys, take deliveries, meet inspectors and keep the neighbours informed. If something has to change, you get a price in writing first.",
        decide: "Finishes, from a list with dates. And yes or no to any change.",
        receive: "A weekly update with photos: what's done, what's next, and what we need from you.",
      },
      {
        name: "Handover",
        happens: "We walk round together. You point, we fix. Then we clean up and go.",
        decide: "When you're happy.",
        receive: "Completion certificate, warranties, a 10-year workmanship guarantee and someone to call.",
      },
    ];
    const steps = stepData.map((s, i) => ({
      ...s,
      n: "0" + (i + 1),
      selected: step === i,
      color: step === i ? "#202925" : "#7A837A",
      line: step === i ? "#4D5B4B" : "transparent",
      select: () => this.setState({ step: i }),
    }));

    const costDrivers = [
      { n: "01", name: "Size and steel", text: "The more of the back wall you take out, the bigger the steel above it." },
      { n: "02", name: "Glass", text: "Doors and rooflights can cost more than the walls they replace. It's the easiest place to overspend, and to save." },
      { n: "03", name: "What's in the ground", text: "Drains, trees and soft soil. You find out by digging a small hole before you agree a price." },
      { n: "04", name: "The kitchen", text: "Units, worktops and appliances can vary in price more than anything else in the build." },
      { n: "05", name: "While you're at it", text: "Rewiring, a new boiler, a downstairs WC. Cheaper to do now than later, but only if you need them." },
    ];

    const faqData = [
      {
        q: "How much does a house extension cost in London?",
        a: "Our 2026 build prices, before VAT, run from £35,000 to £60,000 for a side return, £50,000 to £95,000 for a single-storey rear extension and £100,000 to £200,000 or more for a double storey. Fees, VAT and your kitchen are on top.",
      },
      {
        q: "Do I need planning permission for an extension?",
        a: "Often not for a single-storey rear extension up to 3 metres deep on a terrace or semi, or 4 metres on a detached house, outside a conservation area. Wraparounds and most double-storey extensions need an application. Flats always do.",
      },
      {
        q: "How long does an extension take?",
        a: "Usually 12 to 24 weeks on site. Our latest rear extension, in Walthamstow, took 12. Allow another three to six months beforehand for drawings, permissions and party wall notices.",
      },
      {
        q: "Can we live at home during the build?",
        a: "Most families can, with a temporary kitchen and a sealed-off back of the house. The hardest stretch is when the old back wall comes out. We'll tell you the dates so you can plan around them.",
      },
      {
        q: "Who deals with the neighbours?",
        a: "We tell them what's happening and when, and give them our number instead of yours. Formal party wall notices are handled by an independent surveyor.",
      },
      {
        q: "Can the price go up?",
        a: "Only if you approve it. If we find a problem in the ground, or you change your mind about something, you get a written price first. Keep about 10% aside for the things nobody can see yet.",
      },
      {
        q: "Do you provide the architect?",
        a: "You can bring your own or use one we recommend. They're appointed by you and responsible for the design. We build it, and deal with them directly if you'd like.",
      },
      {
        q: "What does the 10-year guarantee cover?",
        a: businessFacts.workmanship,
      },
    ];
    const faqs = faqData.map((f, i) => ({
      ...f,
      open: openFaq === i,
      glyph: openFaq === i ? "–" : "+",
      toggle: () => this.setState({ openFaq: openFaq === i ? -1 : i }),
    }));

    return {
      wide: !narrow,
      narrow,
      menuOpen,
      ddOpen,
      menuLabel: menuOpen ? "Close" : "Menu",
      toggleMenu: () => this.setState((s) => ({ menuOpen: !s.menuOpen })),
      openDd: () => this.setState({ ddOpen: true }),
      closeDd: () => this.setState({ ddOpen: false }),
      toggleDd: () => this.setState((s) => ({ ddOpen: !s.ddOpen })),
      types,
      projects,
      included,
      excluded,
      steps,
      costDrivers,
      faqs,
    };
  }

  render() {
    const {
      closeDd,
      costDrivers,
      ddOpen,
      excluded,
      faqs,
      included,
      menuLabel,
      menuOpen,
      narrow,
      notSent,
      openDd,
      projects,
      sent,
      showPortal,
      stages,
      steps,
      toggleDd,
      toggleMenu,
      touchpoints,
      types,
      wide,
    } = this.renderVals();
    return (
      <main>
        <section
          data-screen-label="Service hero"
          className="bh-mobile-hero"
          style={{
            maxWidth: "1240px",
            margin: "0 auto",
            padding: "clamp(40px, 6vw, 80px) clamp(20px, 4vw, 40px) 0",
          }}
        >
          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fit, minmax(min(100%, 380px), 1fr))",
              gap: "32px 64px",
              alignItems: "end",
              marginBottom: "clamp(40px, 5vw, 64px)",
            }}
          >
            <div
              style={{ display: "flex", flexDirection: "column", gap: "24px" }}
            >
              <h1
                style={{
                  margin: "0",
                  fontSize: "clamp(40px, 5vw, 64px)",
                  fontWeight: "500",
                  lineHeight: "1.06",
                  letterSpacing: "-0.02em",
                  textWrap: "pretty",
                }}
              >
                {"House extension builders in London"}
              </h1>
              <p style={{ margin: 0, fontSize: "20px", lineHeight: 1.4, fontWeight: 500, color: "#4D5B4B" }}>
                {"For the kitchen where two people are a crowd."}
              </p>
            </div>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "24px",
                maxWidth: "520px",
              }}
            >
              <p
                style={{
                  margin: "0",
                  fontSize: "18px",
                  lineHeight: "1.6",
                  textWrap: "pretty",
                }}
              >
                {
                  "You already know you need the space. What puts people off is the build: who's coming, what it will really cost and how much of it lands on you. So one named person runs it, you get an update every week, and nothing is added to the price unless you've approved it in writing. Our latest, a rear extension with a new WC in Walthamstow, was £88,900 + VAT and took 12 weeks."
                }
              </p>
              <MobileTrust />
              <div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
                <a
                  href="#extension-brief"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    padding: "15px 24px",
                    background: "#4D5B4B",
                    color: "#FFFFFF",
                    borderRadius: "6px",
                    fontSize: "16px",
                    fontWeight: "500",
                    lineHeight: "1.25",
                    transition: "background-color .2s ease",
                  }}
                >
                  {"Send us your brief"}
                </a>
                <a
                  href="/extension-calculator"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    padding: "14px 24px",
                    border: "1px solid #202925",
                    color: "#202925",
                    borderRadius: "6px",
                    fontSize: "16px",
                    fontWeight: "500",
                    lineHeight: "1.25",
                    transition: "background-color .2s ease",
                  }}
                >
                  {"Estimate the cost"}
                </a>
              </div>
              <HeroProof path="/house-extension" />
            </div>
          </div>
          <figure
            style={{
              margin: "0",
              display: "flex",
              flexDirection: "column",
              gap: "12px",
            }}
          >
            <div
              style={{
                aspectRatio: "16 / 8",
                background: "#D8D2C6",
                overflow: "hidden",
              }}
            >
              <Image
                width={1200}
                height={900}
                sizes="(max-width:700px) 100vw, 50vw"
                src="/assets/portfolio/extension-ava-e7/side-return-extension-2.webp"
                alt="Side-return kitchen extension in E7 with rooflights along the boundary wall"
                style={{
                  display: "block",
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                }}
                priority
              />
            </div>
            <figcaption
              style={{
                display: "flex",
                justifyContent: "space-between",
                gap: "16px",
                fontSize: "14px",
                lineHeight: "1.45",
                color: "#4D5B4B",
              }}
            >
              <span>{"Side-return extension and kitchen"}</span>
              <a
                href="/portfolio/ava-e7"
                style={{
                  color: "#4D5B4B",
                  textDecoration: "underline",
                  textUnderlineOffset: "3px",
                }}
              >
                {"E7, East London"}
              </a>
            </figcaption>
          </figure>
        </section>
      <RecentJobs service="extension" title="Recent extension jobs and real prices" />
      <ClientVoices service="extension" />
        <ProofStrip servicePath="/house-extension" />

        <section
          id="types"
          data-screen-label="Extension types"
          style={{
            maxWidth: "1240px",
            margin: "0 auto",
            padding: "clamp(56px, 8vw, 104px) clamp(20px, 4vw, 40px)",
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "14px",
              maxWidth: "640px",
              marginBottom: "40px",
            }}
          >
            <p
              style={{
                margin: "0",
                fontSize: "14px",
                fontWeight: "500",
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                color: "#4D5B4B",
              }}
            >
              {"Which extension"}
            </p>
            <h2
              style={{
                margin: "0",
                fontSize: "clamp(30px, 3.4vw, 40px)",
                fontWeight: "500",
                lineHeight: "1.15",
                letterSpacing: "-0.01em",
                textWrap: "pretty",
              }}
            >
              {"Types of house extension we build in London"}
            </h2>
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fit, minmax(min(100%, 300px), 1fr))",
              gap: "40px 64px",
            }}
          >
            <div
              role="tablist"
              aria-label="Extension types"
              aria-orientation="vertical"
              style={{
                display: "flex",
                flexDirection: "column",
                borderTop: "1px solid #D8D2C6",
              }}
            >
              {types.map((t, index) => (
                <React.Fragment key={index}>
                  <button
                    type="button"
                    role="tab"
                    tabIndex={t.selected ? 0 : -1}
                    id={`extension-type-tab-${index}`}
                    aria-controls={`extension-type-panel-${index}`}
                    onKeyDown={(event) =>
                      this.handleTabKeyDown(event, index, types.length, "type")
                    }
                    aria-selected={t.selected}
                    onClick={t.select}
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      gap: "16px",
                      width: "100%",
                      padding: "20px 0",
                      background: "none",
                      border: "0",
                      borderBottom: "1px solid #D8D2C6",
                      textAlign: "left",
                      cursor: "pointer",
                      fontSize: "22px",
                      fontWeight: "500",
                      lineHeight: "1.25",
                      color: t.color,
                      transition: "color .2s ease",
                    }}
                  >
                    <span>{t.name}</span>
                    <span
                      style={{
                        fontSize: "14px",
                        fontWeight: "500",
                        color: "#A65B43",
                      }}
                    >
                      {t.n}
                    </span>
                  </button>
                </React.Fragment>
              ))}
            </div>
            {types.map((t, index) => (
              <React.Fragment key={index}>
                <div
                  role="tabpanel"
                  id={`extension-type-panel-${index}`}
                  aria-labelledby={`extension-type-tab-${index}`}
                  tabIndex={0}
                  hidden={!t.selected}
                  style={{
                    display: t.selected ? "flex" : "none",
                    flexDirection: "column",
                    gap: "24px",
                    animation: "bhFade .32s cubic-bezier(.2,.7,.2,1) both",
                  }}
                >
                  <p
                    style={{
                      margin: "0",
                      fontSize: "22px",
                      lineHeight: "1.45",
                      fontWeight: "400",
                      textWrap: "pretty",
                    }}
                  >
                    {t.summary}
                  </p>
                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns:
                        "repeat(auto-fit, minmax(min(100%, 220px), 1fr))",
                      gap: "20px 32px",
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        flexDirection: "column",
                        gap: "6px",
                        paddingTop: "14px",
                        borderTop: "1px solid #D8D2C6",
                      }}
                    >
                      <span
                        style={{
                          fontSize: "13px",
                          fontWeight: "500",
                          letterSpacing: "0.06em",
                          textTransform: "uppercase",
                          color: "#4D5B4B",
                        }}
                      >
                        {"Best for"}
                      </span>
                      <p
                        style={{
                          margin: "0",
                          fontSize: "16px",
                          lineHeight: "1.55",
                        }}
                      >
                        {t.bestFor}
                      </p>
                    </div>
                    <div
                      style={{
                        display: "flex",
                        flexDirection: "column",
                        gap: "6px",
                        paddingTop: "14px",
                        borderTop: "1px solid #D8D2C6",
                      }}
                    >
                      <span
                        style={{
                          fontSize: "13px",
                          fontWeight: "500",
                          letterSpacing: "0.06em",
                          textTransform: "uppercase",
                          color: "#4D5B4B",
                        }}
                      >
                        {"Planning"}
                      </span>
                      <p
                        style={{
                          margin: "0",
                          fontSize: "16px",
                          lineHeight: "1.55",
                        }}
                      >
                        {t.planning}
                      </p>
                    </div>
                    <div
                      style={{
                        display: "flex",
                        flexDirection: "column",
                        gap: "6px",
                        paddingTop: "14px",
                        borderTop: "1px solid #D8D2C6",
                      }}
                    >
                      <span
                        style={{
                          fontSize: "13px",
                          fontWeight: "500",
                          letterSpacing: "0.06em",
                          textTransform: "uppercase",
                          color: "#4D5B4B",
                        }}
                      >
                        {"What we manage carefully"}
                      </span>
                      <p
                        style={{
                          margin: "0",
                          fontSize: "16px",
                          lineHeight: "1.55",
                        }}
                      >
                        {t.care}
                      </p>
                    </div>
                  </div>
                </div>
              </React.Fragment>
            ))}
          </div>
        </section>

        <span id="projects" />
        <section
          id="work"
          data-screen-label="Extension work"
          style={{ background: "#EDE9E0" }}
        >
          <div
            style={{
              maxWidth: "1240px",
              margin: "0 auto",
              padding: "clamp(56px, 8vw, 104px) clamp(20px, 4vw, 40px)",
            }}
          >
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                justifyContent: "space-between",
                alignItems: "end",
                gap: "16px 32px",
                marginBottom: "40px",
              }}
            >
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "14px",
                  maxWidth: "640px",
                }}
              >
                <p
                  style={{
                    margin: "0",
                    fontSize: "14px",
                    fontWeight: "500",
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                    color: "#4D5B4B",
                  }}
                >
                  {"Completed extensions"}
                </p>
                <h2
                  style={{
                    margin: "0",
                    fontSize: "clamp(30px, 3.4vw, 40px)",
                    fontWeight: "500",
                    lineHeight: "1.15",
                    letterSpacing: "-0.01em",
                    textWrap: "pretty",
                  }}
                >
                  {"House extensions we have built in London"}
                </h2>
              </div>
              <a
                href="/portfolio"
                style={{
                  fontSize: "16px",
                  fontWeight: "500",
                  color: "#4D5B4B",
                  textDecoration: "underline",
                  textUnderlineOffset: "4px",
                }}
              >
                {"All projects"}
              </a>
            </div>
            <div
              style={{
                display: "grid",
                gridTemplateColumns:
                  "repeat(auto-fit, minmax(min(100%, 300px), 1fr))",
                gap: "32px 24px",
              }}
            >
              {projects.map((p, index) => (
                <React.Fragment key={index}>
                  <a
                    href={p.href}
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: "14px",
                      color: "#202925",
                    }}
                  >
                    <div
                      style={{
                        aspectRatio: "4 / 3",
                        background: "#D8D2C6",
                        overflow: "hidden",
                      }}
                    >
                      <Image
                        width={1200}
                        height={900}
                        sizes="(max-width:700px) 100vw, 50vw"
                        src={p.img}
                        alt={p.alt}
                        style={{
                          display: "block",
                          width: "100%",
                          height: "100%",
                          objectFit: "cover",
                          transition: "transform .8s cubic-bezier(.2,.7,.2,1)",
                        }}
                        loading="lazy"
                      />
                    </div>
                    <div
                      style={{
                        display: "flex",
                        flexDirection: "column",
                        gap: "6px",
                      }}
                    >
                      <span
                        style={{
                          fontSize: "14px",
                          lineHeight: "1.45",
                          color: "#4D5B4B",
                        }}
                      >
                        {p.meta}
                      </span>
                      <h3
                        style={{
                          margin: "0",
                          fontSize: "24px",
                          fontWeight: "500",
                          lineHeight: "1.25",
                          textWrap: "pretty",
                        }}
                      >
                        {p.title}
                      </h3>
                      <p
                        style={{
                          margin: "0",
                          fontSize: "16px",
                          lineHeight: "1.55",
                        }}
                      >
                        {p.summary}
                      </p>
                    </div>
                  </a>
                </React.Fragment>
              ))}
            </div>
          </div>
        </section>

        <section
          id="scope"
          data-screen-label="Scope"
          style={{
            maxWidth: "1240px",
            margin: "0 auto",
            padding: "clamp(56px, 8vw, 104px) clamp(20px, 4vw, 40px)",
          }}
        >
          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fit, minmax(min(100%, 300px), 1fr))",
              gap: "40px 64px",
            }}
          >
            <div
              style={{ display: "flex", flexDirection: "column", gap: "14px" }}
            >
              <p
                style={{
                  margin: "0",
                  fontSize: "14px",
                  fontWeight: "500",
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                  color: "#4D5B4B",
                }}
              >
                {"Scope"}
              </p>
              <h2
                style={{
                  margin: "0",
                  fontSize: "clamp(30px, 3.4vw, 40px)",
                  fontWeight: "500",
                  lineHeight: "1.15",
                  letterSpacing: "-0.01em",
                  textWrap: "pretty",
                }}
              >
                {"What your house extension quote includes"}
              </h2>
              <p
                style={{
                  margin: "12px 0 0",
                  fontSize: "18px",
                  lineHeight: "1.6",
                  textWrap: "pretty",
                }}
              >
                {
                  "If you're comparing quotes, use this as a checklist. The cheapest one is often cheapest because something on this list is missing."
                }
              </p>
            </div>
            <div
              style={{ display: "flex", flexDirection: "column", gap: "8px" }}
            >
              <span
                style={{
                  fontSize: "13px",
                  fontWeight: "500",
                  letterSpacing: "0.06em",
                  textTransform: "uppercase",
                  color: "#4D5B4B",
                  paddingBottom: "10px",
                }}
              >
                {"Typically included"}
              </span>
              {included.map((i, index) => (
                <React.Fragment key={index}>
                  <div
                    style={{
                      display: "flex",
                      gap: "14px",
                      padding: "12px 0",
                      borderTop: "1px solid #D8D2C6",
                      fontSize: "16px",
                      lineHeight: "1.5",
                    }}
                  >
                    <span
                      style={{
                        flex: "none",
                        width: "8px",
                        height: "8px",
                        marginTop: "8px",
                        background: "#4D5B4B",
                      }}
                    ></span>
                    <span>{i}</span>
                  </div>
                </React.Fragment>
              ))}
            </div>
            <div
              style={{ display: "flex", flexDirection: "column", gap: "8px" }}
            >
              <span
                style={{
                  fontSize: "13px",
                  fontWeight: "500",
                  letterSpacing: "0.06em",
                  textTransform: "uppercase",
                  color: "#4D5B4B",
                  paddingBottom: "10px",
                }}
              >
                {"Not included, so you can budget for it"}
              </span>
              {excluded.map((i, index) => (
                <React.Fragment key={index}>
                  <div
                    style={{
                      display: "flex",
                      gap: "14px",
                      padding: "12px 0",
                      borderTop: "1px solid #D8D2C6",
                      fontSize: "16px",
                      lineHeight: "1.5",
                    }}
                  >
                    <span
                      style={{
                        flex: "none",
                        width: "8px",
                        height: "8px",
                        marginTop: "8px",
                        border: "1px solid #4D5B4B",
                      }}
                    ></span>
                    <span>{i}</span>
                  </div>
                </React.Fragment>
              ))}
            </div>
          </div>
        </section>

        <section
          id="architect"
          data-screen-label="Architect route"
          style={{ background: "#EDE9E0" }}
        >
          <div
            style={{
              maxWidth: "1240px",
              margin: "0 auto",
              padding: "clamp(56px, 8vw, 104px) clamp(20px, 4vw, 40px)",
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fit, minmax(min(100%, 300px), 1fr))",
              gap: "40px 64px",
            }}
          >
            <div
              style={{ display: "flex", flexDirection: "column", gap: "14px" }}
            >
              <p
                style={{
                  margin: "0",
                  fontSize: "14px",
                  fontWeight: "500",
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                  color: "#4D5B4B",
                }}
              >
                {"Design"}
              </p>
              <h2
                style={{
                  margin: "0",
                  fontSize: "clamp(30px, 3.4vw, 40px)",
                  fontWeight: "500",
                  lineHeight: "1.15",
                  letterSpacing: "-0.01em",
                  textWrap: "pretty",
                }}
              >
                {"Do you need an architect? How we work with yours"}
              </h2>
              <p
                style={{
                  margin: "12px 0 0",
                  fontSize: "16px",
                  lineHeight: "1.55",
                  color: "#4D5B4B",
                  textWrap: "pretty",
                }}
              >
                {
                  "For most extensions, yes. They design it and we build it. You shouldn't end up as the messenger between the two, so we'll talk to them directly if you'd like."
                }
              </p>
            </div>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "16px",
                padding: "32px 28px",
                background: "#F4F1EA",
                borderRadius: "6px",
              }}
            >
              <span
                style={{
                  fontSize: "14px",
                  fontWeight: "500",
                  color: "#A65B43",
                }}
              >
                {"Route A"}
              </span>
              <h3
                style={{
                  margin: "0",
                  fontSize: "24px",
                  fontWeight: "500",
                  lineHeight: "1.25",
                }}
              >
                {"You need an architect"}
              </h3>
              <p
                style={{
                  margin: "0",
                  fontSize: "16px",
                  lineHeight: "1.55",
                  flex: "1",
                }}
              >
                {
                  "We'll recommend one who knows your kind of house. You appoint them directly and see their fee before you commit. As they draw, we tell you both what it would cost to build."
                }
              </p>
            </div>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "16px",
                padding: "32px 28px",
                background: "#F4F1EA",
                borderRadius: "6px",
              }}
            >
              <span
                style={{
                  fontSize: "14px",
                  fontWeight: "500",
                  color: "#A65B43",
                }}
              >
                {"Route B"}
              </span>
              <h3
                style={{
                  margin: "0",
                  fontSize: "24px",
                  fontWeight: "500",
                  lineHeight: "1.25",
                }}
              >
                {"You have your own architect"}
              </h3>
              <p
                style={{
                  margin: "0",
                  fontSize: "16px",
                  lineHeight: "1.55",
                  flex: "1",
                }}
              >
                {
                  "Send us whatever they've drawn, finished or not. You don't need planning approval before we talk. It's often better if you don't have it yet, because changes are still easy."
                }
              </p>
            </div>
          </div>
        </section>

        <section
          id="process"
          data-screen-label="Process"
          style={{
            maxWidth: "1240px",
            margin: "0 auto",
            padding: "clamp(56px, 8vw, 104px) clamp(20px, 4vw, 40px)",
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "14px",
              maxWidth: "640px",
              marginBottom: "40px",
            }}
          >
            <p
              style={{
                margin: "0",
                fontSize: "14px",
                fontWeight: "500",
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                color: "#4D5B4B",
              }}
            >
              {"What happens, and what you do"}
            </p>
            <h2
              style={{
                margin: "0",
                fontSize: "clamp(30px, 3.4vw, 40px)",
                fontWeight: "500",
                lineHeight: "1.15",
                letterSpacing: "-0.01em",
                textWrap: "pretty",
              }}
            >
              {"Our extension process, from drawings to handover"}
            </h2>
          </div>
          <div
            role="tablist"
            aria-label="Extension process"
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fit, minmax(min(100%, 160px), 1fr))",
              gap: "0 16px",
              borderTop: "1px solid #D8D2C6",
            }}
          >
            {steps.map((s, index) => (
              <React.Fragment key={index}>
                <button
                  type="button"
                  onClick={s.select}
                  role="tab"
                  id={`extension-step-tab-${index}`}
                  aria-controls={`extension-step-panel-${index}`}
                  aria-selected={s.selected}
                  tabIndex={s.selected ? 0 : -1}
                  onKeyDown={(event) =>
                    this.handleTabKeyDown(event, index, steps.length, "step")
                  }
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "10px",
                    padding: "20px 0 24px",
                    background: "none",
                    border: "0",
                    borderTop: `2px solid ${s.line}`,
                    marginTop: "-1px",
                    textAlign: "left",
                    cursor: "pointer",
                    color: s.color,
                    transition: "color .2s ease, border-color .3s ease",
                  }}
                >
                  <span
                    style={{
                      fontSize: "14px",
                      fontWeight: "500",
                      color: "#A65B43",
                    }}
                  >
                    {s.n}
                  </span>
                  <span
                    style={{
                      fontSize: "20px",
                      fontWeight: "500",
                      lineHeight: "1.25",
                    }}
                  >
                    {s.name}
                  </span>
                </button>
              </React.Fragment>
            ))}
          </div>
          {steps.map((s, index) => (
            <React.Fragment key={index}>
              <div
                role="tabpanel"
                id={`extension-step-panel-${index}`}
                aria-labelledby={`extension-step-tab-${index}`}
                tabIndex={0}
                hidden={!s.selected}
                style={{
                  display: s.selected ? "grid" : "none",
                  gridTemplateColumns:
                    "repeat(auto-fit, minmax(min(100%, 260px), 1fr))",
                  gap: "24px 48px",
                  padding: "32px 0 0",
                  animation: "bhFade .32s cubic-bezier(.2,.7,.2,1) both",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "8px",
                  }}
                >
                  <span
                    style={{
                      fontSize: "13px",
                      fontWeight: "500",
                      letterSpacing: "0.06em",
                      textTransform: "uppercase",
                      color: "#4D5B4B",
                    }}
                  >
                    {"What happens"}
                  </span>
                  <p
                    style={{
                      margin: "0",
                      fontSize: "17px",
                      lineHeight: "1.6",
                    }}
                  >
                    {s.happens}
                  </p>
                </div>
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "8px",
                  }}
                >
                  <span
                    style={{
                      fontSize: "13px",
                      fontWeight: "500",
                      letterSpacing: "0.06em",
                      textTransform: "uppercase",
                      color: "#4D5B4B",
                    }}
                  >
                    {"What you decide"}
                  </span>
                  <p
                    style={{
                      margin: "0",
                      fontSize: "17px",
                      lineHeight: "1.6",
                    }}
                  >
                    {s.decide}
                  </p>
                </div>
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "8px",
                  }}
                >
                  <span
                    style={{
                      fontSize: "13px",
                      fontWeight: "500",
                      letterSpacing: "0.06em",
                      textTransform: "uppercase",
                      color: "#4D5B4B",
                    }}
                  >
                    {"What you receive"}
                  </span>
                  <p
                    style={{
                      margin: "0",
                      fontSize: "17px",
                      lineHeight: "1.6",
                    }}
                  >
                    {s.receive}
                  </p>
                </div>
              </div>
            </React.Fragment>
          ))}
        </section>

        <PlanningLinks servicePath="/house-extension" />
        <ExtensionCosts />
        <section
          id="cost"
          data-screen-label="Cost"
          style={{ background: "#202925", color: "#F4F1EA" }}
        >
          <div
            style={{
              maxWidth: "1240px",
              margin: "0 auto",
              padding: "clamp(56px, 8vw, 104px) clamp(20px, 4vw, 40px)",
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fit, minmax(min(100%, 320px), 1fr))",
              gap: "48px 64px",
            }}
          >
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "20px",
                maxWidth: "560px",
              }}
            >
              <p
                style={{
                  margin: "0",
                  fontSize: "14px",
                  fontWeight: "500",
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                  color: "#D8D2C6",
                }}
              >
                {"Cost"}
              </p>
              <h2
                style={{
                  margin: "0",
                  fontSize: "clamp(30px, 3.4vw, 40px)",
                  fontWeight: "500",
                  lineHeight: "1.15",
                  letterSpacing: "-0.01em",
                  color: "#F4F1EA",
                  textWrap: "pretty",
                }}
              >
                {"What moves the price of an extension"}
              </h2>
              <p
                style={{
                  margin: "0",
                  fontSize: "18px",
                  lineHeight: "1.6",
                  color: "#F4F1EA",
                  textWrap: "pretty",
                }}
              >
                {
                  "Two houses on the same street can build the same size extension for very different money. These five things are usually why."
                }
              </p>
              <a
                href="/extension-calculator"
                style={{
                  display: "inline-flex",
                  alignSelf: "flex-start",
                  alignItems: "center",
                  padding: "15px 24px",
                  background: "#F4F1EA",
                  color: "#202925",
                  borderRadius: "6px",
                  fontSize: "16px",
                  fontWeight: "500",
                  lineHeight: "1.25",
                  transition: "background-color .2s ease",
                }}
              >
                {"Open the extension cost calculator"}
              </a>
              <p
                style={{
                  margin: "0",
                  fontSize: "14px",
                  lineHeight: "1.5",
                  color: "#D8D2C6",
                }}
              >
                {
                  "It includes fees, party wall, contingency and VAT, so the result will be higher than the build prices above. It's a guide, not a quote."
                }
              </p>
            </div>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                borderTop: "1px solid #4D5B4B",
              }}
            >
              {costDrivers.map((c, index) => (
                <React.Fragment key={index}>
                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "32px 1fr",
                      gap: "8px 16px",
                      padding: "20px 0",
                      borderBottom: "1px solid #4D5B4B",
                    }}
                  >
                    <span
                      style={{
                        fontSize: "14px",
                        fontWeight: "500",
                        color: "#D8D2C6",
                        paddingTop: "4px",
                      }}
                    >
                      {c.n}
                    </span>
                    <div
                      style={{
                        display: "flex",
                        flexDirection: "column",
                        gap: "4px",
                      }}
                    >
                      <span
                        style={{
                          fontSize: "20px",
                          fontWeight: "500",
                          lineHeight: "1.3",
                          color: "#F4F1EA",
                        }}
                      >
                        {c.name}
                      </span>
                      <p
                        style={{
                          margin: "0",
                          fontSize: "16px",
                          lineHeight: "1.55",
                          color: "#D8D2C6",
                        }}
                      >
                        {c.text}
                      </p>
                    </div>
                  </div>
                </React.Fragment>
              ))}
            </div>
          </div>
        </section>

        <ServiceConfidence servicePath="/house-extension" />
        <section className="bh-wrap bh-section" aria-label="Aftercare for your extension"><ServiceAftercare /></section>
        <span id="why-us" />
        <span id="guarantees" />
        <section
          id="proof"
          data-screen-label="Proof"
          style={{
            maxWidth: "1240px",
            margin: "0 auto",
            padding: "clamp(56px, 8vw, 104px) clamp(20px, 4vw, 40px)",
          }}
        >
          <div
            id="faq"
            style={{
              marginTop: "clamp(56px, 7vw, 88px)",
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fit, minmax(min(100%, 320px), 1fr))",
              gap: "32px 64px",
            }}
          >
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "14px",
                alignSelf: "start",
              }}
            >
              <p
                style={{
                  margin: "0",
                  fontSize: "14px",
                  fontWeight: "500",
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                  color: "#4D5B4B",
                }}
              >
                {"Extension questions"}
              </p>
              <h2
                style={{
                  margin: "0",
                  fontSize: "clamp(30px, 3.4vw, 40px)",
                  fontWeight: "500",
                  lineHeight: "1.15",
                  letterSpacing: "-0.01em",
                  textWrap: "pretty",
                }}
              >
                {"House extension FAQs"}
              </h2>
            </div>
            <div
              style={{ borderTop: "1px solid #D8D2C6", gridColumn: "span 2" }}
            >
              {faqs.map((f, index) => (
                <React.Fragment key={index}>
                  <div style={{ borderBottom: "1px solid #D8D2C6" }}>
                    <button
                      type="button"
                      onClick={f.toggle}
                      aria-expanded={f.open}
                      style={{
                        width: "100%",
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        gap: "24px",
                        padding: "22px 0",
                        background: "none",
                        border: "0",
                        textAlign: "left",
                        cursor: "pointer",
                        color: "#202925",
                        fontSize: "20px",
                        fontWeight: "500",
                        lineHeight: "1.3",
                        minHeight: "44px",
                        transition: "color .2s ease",
                      }}
                    >
                      <span>{f.q}</span>
                      <span
                        aria-hidden="true"
                        style={{
                          fontSize: "24px",
                          fontWeight: "400",
                          color: "#4D5B4B",
                          lineHeight: "1",
                          flex: "none",
                        }}
                      >
                        {f.glyph}
                      </span>
                    </button>
                    <div hidden={!f.open}>
                      <p
                        style={{
                          margin: "0",
                          padding: "0 48px 24px 0",
                          fontSize: "17px",
                          lineHeight: "1.6",
                          maxWidth: "720px",
                          textWrap: "pretty",
                          animation: "bhFade .28s ease both",
                        }}
                      >
                        {f.a}
                      </p>
                    </div>
                  </div>
                </React.Fragment>
              ))}
            </div>
          </div>
        </section>

        <section
          id="enquire"
          data-screen-label="Next step"
          style={{ background: "#EDE9E0" }}
        >
          <div
            style={{
              maxWidth: "1240px",
              margin: "0 auto",
              padding: "clamp(56px, 8vw, 104px) clamp(20px, 4vw, 40px)",
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fit, minmax(min(100%, 320px), 1fr))",
              gap: "40px 64px",
              alignItems: "center",
            }}
          >
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "20px",
                maxWidth: "560px",
              }}
            >
              <p
                style={{
                  margin: "0",
                  fontSize: "14px",
                  fontWeight: "500",
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                  color: "#4D5B4B",
                }}
              >
                {"Next step"}
              </p>
              <h2
                style={{
                  margin: "0",
                  fontSize: "clamp(30px, 3.4vw, 40px)",
                  fontWeight: "500",
                  lineHeight: "1.15",
                  letterSpacing: "-0.01em",
                  textWrap: "pretty",
                }}
              >
                {"Which room isn't working?"}
              </h2>
              <p
                style={{
                  margin: "0",
                  fontSize: "18px",
                  lineHeight: "1.6",
                  textWrap: "pretty",
                }}
              >
                {
                  "Tell us which room isn't working and your postcode. If you've got drawings, send them. If you haven't, we'll tell you whether you need them yet."
                }
              </p>
              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: "12px",
                  paddingTop: "4px",
                }}
              >
                <a
                  href="/#contact"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    padding: "15px 24px",
                    background: "#4D5B4B",
                    color: "#FFFFFF",
                    borderRadius: "6px",
                    fontSize: "16px",
                    fontWeight: "500",
                    lineHeight: "1.25",
                    transition: "background-color .2s ease",
                  }}
                >
                  {"Send a project enquiry"}
                </a>
                <a
                  href="https://cal.com/bhstudio/discovery"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    padding: "14px 24px",
                    border: "1px solid #202925",
                    color: "#202925",
                    borderRadius: "6px",
                    fontSize: "16px",
                    fontWeight: "500",
                    lineHeight: "1.25",
                    transition: "background-color .2s ease",
                  }}
                >
                  {"Book a 20-minute call"}
                </a>
              </div>
            </div>
            <div id="extension-brief">
              <EnquiryForm defaultService="Extension" />
            </div>
          </div>
        </section>
        <FaqSchema
          items={faqs.map((f) => ({ question: f.q, answer: f.a }))}
          path="/house-extension"
        />
        {this.props.relatedGuides}
      </main>
    );
  }
}
