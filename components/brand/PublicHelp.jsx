"use client";
import { usePathname } from "next/navigation";
import Faq from "./Faq";
import PageHelp from "./PageHelp";
const q = (question, answer) => ({ question, answer });
export default function PublicHelp() {
  const path = usePathname();
  // These templates already render their own visible, subject-specific FAQs.
  if (
    [
      "/extension-calculator",
      "/renovation-calculator",
      "/kitchen-calculator",
      "/btu-calculator",
      "/loft-conversion-cost-calculator",
      "/tools/bathroom-cost-calculator",
    ].includes(path)
  )
    return null;
  if (
    path === "/" ||
    path === "/house-extension" ||
    [
      "/loft-conversion",
      "/general-renovation",
      "/kitchen-renovation",
      "/bathroom-renovation",
      "/basement-conversion",
      "/faq",
      "/contact",
      "/about",
      "/our-guarantee",
    ].includes(path) ||
    path.startsWith("/locations/") ||
    path.startsWith("/portfolio/") ||
    (path.startsWith("/blog/") &&
      !path.includes("/category/") &&
      !path.includes("/author/"))
  )
    return null;
  if (
    /^\/(quotes|invoices|gantt)\//.test(path) ||
    path.startsWith("/catalogue/share/")
  )
    return (
      <div className="bh-wrap" style={{ paddingBottom: 40 }}>
        <PageHelp />
      </div>
    );
  let items;
  if (path.includes("calculator"))
    items = [
      q(
        "Is this estimate a quotation?",
        "No. It's an early figure based on what you've entered. A quote comes after we've seen the house. Check whether VAT and fees are included before you compare it with anything else.",
      ),
      q(
        "What information makes the estimate more useful?",
        "Use measured floor areas and realistic choices for structure, layout and finishes. If you are unsure, compare a few scenarios and keep a record of the assumptions to discuss with us.",
      ),
      q(
        "Can you build from drawings I already have?",
        "You can bring your own, or we'll recommend one. They're appointed by you and design the project; we build it. If you'd like, we'll handle the questions back and forth and only bring you the decisions.",
      ),
    ];
  else if (path.includes("submitted"))
    items = [
      q(
        "What happens next?",
        "One of us reads it and gets in touch, usually within one working day. If you have drawings or photos, keep them handy.",
      ),
      q(
        "Can I add information to my enquiry?",
        "Yes. Reply to us or call, and mention the name you used so we can add it to your enquiry.",
      ),
    ];
  else if (path.includes("form"))
    items = [
      q(
        "What should I prepare before completing this form?",
        "Have the property postcode, a short description of the work, your target timing and any existing drawings ready. An approximate investment range helps us understand whether the scope is realistic.",
      ),
      q(
        "Do I need final drawings to enquire?",
        "No. You can contact us at an early stage. Tell us whether you need design support or already have an architect, and we will explain the next practical step.",
      ),
    ];
  else if (path.startsWith("/blog"))
    items = [
      q(
        "How should I use these renovation guides?",
        "Use them to set a budget, check a quote and know what to ask. Prices are a guide for the date shown, not a quote for your home.",
      ),
      q(
        "Can you help apply a guide to my London home?",
        "Yes. Send your postcode and what you're thinking of. We'll tell you what applies to your house and what doesn't.",
      ),
    ];
  else if (path.startsWith("/portfolio"))
    items = [
      q(
        "Can you deliver a similar project in my home?",
        "Very likely something close to it. It depends on your house, what's allowed there and your budget. Tell us which one you like and where you live, and we'll say.",
      ),
      q(
        "Can I use these projects to brief my architect?",
        "Yes. Send them the pictures you like. Then we can tell you both what it would cost to build.",
      ),
    ];
  else if (path.includes("privacy") || path === "/tos")
    items = [
      q(
        "Where can I ask about these terms or my information?",
        "Contact Better Homes using the contact details on this website and explain the policy or information you want to discuss. Include only the details needed to identify your enquiry.",
      ),
      q(
        "Do these website terms replace my project contract?",
        "Your signed project documents set out the agreed building scope and commercial terms. Read them alongside the policies here and ask for clarification before committing to work.",
      ),
    ];
  else if (path.includes("catalogue"))
    items = [
      q(
        "Does a catalogue item confirm price and availability?",
        "Check the current specification, supplier price and lead time before ordering. Product choices must be coordinated with your project measurements, allowances and installation requirements.",
      ),
      q(
        "Who confirms whether a product is suitable?",
        "Discuss the selection with the project team and the relevant designer or installer. Dimensions, services, substrate and maintenance requirements can all affect suitability.",
      ),
    ];
  else if (path.includes("partner"))
    items = [
      q(
        "Which partners does Better Homes work with?",
        "We work with independent architects, designers, specialist trades and suppliers whose work supports carefully managed London home improvements. Tell us your discipline, experience and the kind of collaboration you have in mind.",
      ),
      q(
        "How are responsibilities agreed?",
        "Professional appointments, supply arrangements and building responsibilities are defined for each project. We make the scope and points of contact clear before work starts.",
      ),
    ];
  else
    items = [
      q(
        "Where in London do you work?",
        "Mostly Central, North and East London, with some projects south of the river. Send your postcode and we'll tell you straight away.",
      ),
      q(
        "Do you provide the architect?",
        "You can bring your own, or we'll recommend one. They're appointed by you and design the project; we build it. If you'd like, we'll handle the questions back and forth and only bring you the decisions.",
      ),
      q(
        "Do you take on standalone kitchens and bathrooms?",
        "Yes. You get the same named contact and the same line-by-line price as on a bigger job.",
      ),
    ];
  return <Faq items={items} />;
}
