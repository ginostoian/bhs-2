// Copy for each area page. Every page is written on its own: nothing here should be
// repeated between areas, because near-identical area pages don't rank and don't help.
// `postcodes` decides which real jobs are shown; `showJobs: false` hides the table until
// there is local work to show. Reviews are verbatim (libs/reviews.js) and say where the
// client lives, so never imply a reviewer is local when they aren't.
export const areaDetails = {
  chelsea: {
    borough: "Kensington and Chelsea",
    postcodes: ["SW3", "SW10"],
    showJobs: false,
    title: "Builders in Chelsea SW3 & SW10 | Renovations | Better Homes",
    description:
      "Renovating in Chelsea while you work, travel or live elsewhere? One named person holds the keys, runs the job and sends you photos. Every cost agreed in writing.",
    h1: "Builders in Chelsea, for homes you can't stand over",
    lead: "If you're at work all week, or away for half the year, the finish isn't your first worry. It's what happens in your home while you're not there. So one person holds the keys, answers for the job and shows you what was done.",
    sections: [
      {
        eyebrow: "While you're away",
        heading: "You shouldn't have to be in Chelsea to renovate in Chelsea",
        body: [
          "Most building work assumes somebody is at home. Somebody to let the plumber in, sign for the taps and notice that the tiler didn't come. When nobody is, small things sit unanswered for days, and days are what you pay for.",
          "We work the other way round. You see the house at the start and at the end. In between, it comes to you.",
        ],
        points: [
          ["The keys stay with one person", "You'll know their name and have their number. They open up, lock up and know who is inside."],
          ["You see the week without visiting", "Photos and a short update: what was finished, what comes next, and anything you need to choose."],
          ["Deliveries don't need you", "We take them in, check them against the order and send back what's wrong before it holds anyone up."],
        ],
      },
      {
        eyebrow: "Building in SW3 and SW10",
        heading: "What makes a Chelsea renovation different",
        body: [
          "About 73% of the borough is in a conservation area, so changes you can see from the street usually need planning permission. Inside is generally simpler, unless the building is listed. Check that first, because listed homes need consent for work indoors too.",
          "Noisy work is only allowed from 8am to 6pm, Monday to Friday, and not at weekends or on bank holidays. That's good news for your neighbours, and it means a builder who promises Saturday progress on a Chelsea house hasn't read the rules. We plan the loud weeks around it from the start.",
          "Digging down needs full planning permission everywhere in the borough. If a basement is the idea, talk to an architect before you talk to any builder, including us.",
        ],
      },
      {
        eyebrow: "Money",
        heading: "No surprises waiting when you land",
        body: [
          "Being away makes extra costs worse, because you hear about them after the fact. With us you can't. If something changes, you get the reason, a photo and a price in writing, and nothing happens until you've said yes.",
        ],
      },
    ],
    reviewsTitle: "Clients from across London, on trust",
    reviews: ["chris", "michelle", "danny"],
    faqs: [
      ["Can you renovate my Chelsea home while I'm abroad?", "Yes. We hold the keys, meet deliveries and inspectors, and send photo updates. You approve choices and any change in cost by message or email, so you don't need to be in the country."],
      ["What hours can builders work in Chelsea?", "Noisy work is allowed from 8am to 6pm, Monday to Friday. It isn't allowed on Saturdays, Sundays or bank holidays. Quiet work, such as painting, is less restricted, though many buildings set their own hours."],
      ["Do I need planning permission to renovate in Chelsea?", "Not for most internal work in a building that isn't listed. You'll usually need it to change windows, the roof or anything seen from the street, because most of Chelsea is in a conservation area."],
    ],
    cta: ["Tell us about the house. We'll take it from there.", "A few lines and some photos are enough for a first conversation. If you're not in London, we can do it by phone."],
    nearby: ["kensington", "notting-hill"],
  },

  kensington: {
    borough: "Kensington and Chelsea",
    postcodes: ["W8", "W14", "SW7", "SW5"],
    showJobs: false,
    title: "Renovation Builders in Kensington W8 | Flats & Houses | Better Homes",
    description:
      "Flat and house renovation in Kensington, planned around managing agents, quiet hours and shared hallways. Itemised price, weekly update, one person responsible.",
    h1: "Renovation builders in Kensington, for flats with rules and houses with history",
    lead: "In a mansion block, the building work is only half the job. The other half is the managing agent, the porter, the lift and the people upstairs. Get those wrong and your renovation stops, however good the tiling is.",
    sections: [
      {
        eyebrow: "Mansion flats",
        heading: "Five questions to settle before anyone lifts a floorboard",
        body: [
          "Most delays in a managed building start with something nobody asked. These are the questions we'd want answered in the first fortnight, in this order.",
        ],
        points: [
          ["Do you need a licence to alter?", "Many leases ask for the freeholder's permission before you move a wall, a kitchen or a bathroom. It can take weeks, so it goes first. We supply the details of the work and our insurance; your solicitor or agent handles the licence."],
          ["What's under the floor?", "Some leases insist on carpet or acoustic layers. It's better to know before you fall for the oak."],
          ["When is noise allowed?", "The council says weekdays, 8am to 6pm. Your building may say less. The schedule has to follow the stricter one."],
          ["How does everything get upstairs?", "A worktop that doesn't fit in the lift is an expensive discovery. Measure the route as well as the room."],
          ["Who shuts off the water?", "In older blocks, one valve can serve several flats. That needs a date, a notice and a polite conversation."],
        ],
      },
      {
        eyebrow: "Houses",
        heading: "In a period house, the walls keep secrets",
        body: [
          "Behind smooth plaster there may be four generations of wiring and a joist somebody notched for a pipe in 1970. No survey finds all of it. What matters is what your builder does on the day it turns up.",
          "Ours is simple. We stop, photograph it, explain whether it's urgent and price the repair. You decide. Keep about 10% to 15% of your budget back for it and you'll sleep better.",
        ],
      },
      {
        eyebrow: "Your part",
        heading: "What we'd need from you",
        body: [
          "A clear idea of how you want to live there, a budget you're comfortable saying out loud, and an answer now and then when we send a choice. We'll keep the shopping list, tell you what has to be chosen and by when, and look after the building inspector.",
        ],
      },
    ],
    reviewsTitle: "What London flat and home owners told others about us",
    reviews: ["mia", "amanda", "louise"],
    faqs: [
      ["How long does it take to renovate a flat in Kensington?", "Our flats elsewhere in London have mostly taken 4 to 6 weeks on site. In Kensington, allow extra time beforehand for the licence to alter, and for buildings that limit working hours."],
      ["How much does it cost to renovate a flat?", "Our recent full flat renovations in other parts of London came to about £37,000 to £71,000 before VAT. Access, working hours and the finish you choose can push a Kensington flat higher. You'll get an itemised price for yours."],
      ["Will you deal with our managing agent?", "Yes, on anything to do with the work: access, hours, lift protection, insurance details and notices. Legal permission under your lease stays between you, your solicitor and the freeholder."],
    ],
    cta: ["Send us the floor plan and the house rules.", "If you have the lease or the block's rules for contractors, send those too. We'll tell you what they mean for time and cost."],
    nearby: ["chelsea", "notting-hill"],
  },

  "notting-hill": {
    borough: "Kensington and Chelsea",
    postcodes: ["W11", "W10", "W2"],
    showJobs: false,
    title: "Builders in Notting Hill W11 | Period Home Renovation | Better Homes",
    description:
      "Renovating a period house or flat in Notting Hill? Know the price before work starts and approve every change. Kitchens, bathrooms and whole homes, run by one team.",
    h1: "Notting Hill builders for people who've heard the horror stories",
    lead: "Somebody you know has one. The quote that doubled. The builder who stopped replying. The kitchen that was three weeks away for four months. You can't check for bad luck, but you can check how a builder works before you let them in.",
    sections: [
      {
        eyebrow: "How it goes wrong",
        heading: "The quote that doubles was usually half a quote",
        body: [
          "Few builders lie about the price. More often they leave things out and hope to talk about it later. By then your kitchen is in a skip and you're not in a position to argue.",
          "So before you compare totals, compare what's missing. Ours lists each item with its own price, shows VAT, and says plainly what isn't included.",
        ],
        points: [
          ["Ask to see the steel, the skips and the making good", "They're real costs on almost every old house. If they aren't on the page, they'll arrive later."],
          ["Ask what happens when something changes", "Here, you get it in writing with a price. If you don't approve it, we don't do it."],
          ["Ask who'll be there on a wet Wednesday in week six", "Get a name. With us it's the same person from first visit to handover."],
        ],
      },
      {
        eyebrow: "Houses and flats in W11",
        heading: "The outside is protected. The inside is where you live.",
        body: [
          "Much of Notting Hill is stucco terraces and mews houses in conservation areas. Changing the front, the roof or the windows generally means a planning application, and the answer may still be no.",
          "Often the better money is indoors. Open the kitchen to the room you use. Put the bathroom where the pipes make sense. Warm up the floor that's been cold since you moved in. None of that is visible from the street, and all of it is visible to you, every morning.",
          "If the house is split over several narrow floors, think about the order. We'd normally start at the top and work down, so that finished rooms aren't used as a corridor.",
        ],
      },
      {
        eyebrow: "Next door",
        heading: "Your neighbours will remember this too",
        body: [
          "In a terrace, the dust sheets come down but the relationship stays. We tell people when the noisy days are, keep the pavement and hallway clean, and give them a number to ring that isn't yours.",
        ],
      },
    ],
    reviewsTitle: "What other London clients say",
    reviews: ["shyra", "amanda", "chris"],
    faqs: [
      ["How do I know the price won't go up?", "Your quote lists every item, and we don't carry out any extra until you've approved its price in writing. Old houses can still hide problems, so keep 10% to 15% aside. If you don't need it, it stays yours."],
      ["Can I change the windows on a Notting Hill house?", "Probably only with planning permission, and with consent as well if the building is listed. Repairing the original sashes or adding slim secondary glazing is often the easier route to a warmer room."],
      ["Do you take on kitchens and bathrooms on their own?", "Yes. You get the same person in charge and the same written pricing as on a full renovation."],
    ],
    cta: ["Bring us the quote you're not sure about.", "Or no quote at all. Tell us what you'd like to change and what you've been told so far, and we'll give you a straight view."],
    nearby: ["kensington", "chelsea"],
  },

  dalston: {
    borough: "Hackney",
    postcodes: ["E8", "N16", "E5"],
    showJobs: false,
    title: "Builders in Dalston E8 | Flat & Terrace Renovation | Better Homes",
    description:
      "Renovate your Dalston flat or terrace without giving up your evenings. We keep the list, meet deliveries and inspectors, and price changes in writing first.",
    h1: "Dalston builders who don't need project managing",
    lead: "You already have a job. Nobody mentions that renovating a flat in E8 comes with a second one: chasing trades at lunch, comparing grout at midnight, taking calls about a boiler in the middle of a meeting. That's the part we take off you.",
    sections: [
      {
        eyebrow: "The second job",
        heading: "Around a hundred small decisions, minus the ones you don't care about",
        body: [
          "A bathroom alone needs a tap, a waste, a trap, a niche, a trim and somebody who knows whether they fit together. It's rarely the big choices that wear people out.",
        ],
        points: [
          ["One list", "We write down everything that needs buying, with sizes, quantities and the date it's needed. You choose the things you'll look at every day. We'll suggest the rest."],
          ["One message", "A weekly update, with your decisions at the top. Most weeks it takes less time to read than this page."],
          ["One person", "The same contact throughout, so you never explain the job twice."],
        ],
      },
      {
        eyebrow: "Conversion flats",
        heading: "Before you knock through in a converted Victorian house",
        body: [
          "Plenty of Dalston homes are one floor of what used to be a family house. That changes a few things. The wall you want to remove may be holding up the neighbours. The lease may need the freeholder's agreement. And sound travels, so what goes under the new floor matters as much as what goes on it.",
          "If your home is a whole terrace, check the map before you plan a loft. Several streets around here, including De Beauvoir and Dalston Lane, are conservation areas, where Hackney may want an application even for a rooflight.",
        ],
      },
      {
        eyebrow: "Living there",
        heading: "How to stay put and stay sane",
        body: [
          "If you're staying, we work one zone at a time, keep a bathroom or a temporary kitchen going where the job allows, and leave the place clean each evening. If it would honestly be quicker and cheaper to move out for three weeks, we'll say so at the start.",
        ],
      },
    ],
    reviewsTitle: "From Bethnal Green, Holloway and Walthamstow",
    reviews: ["anna", "meltslow", "alex"],
    faqs: [
      ["Can I knock down a wall in a Dalston flat?", "Often, but check two things first: whether the wall carries weight, which a structural engineer confirms, and whether your lease needs the freeholder's consent. Building control must approve structural work too. We arrange those inspections."],
      ["Do you work on small jobs?", "Yes, including single bathrooms and kitchens. A bathroom that keeps its layout usually takes 2 to 3 weeks."],
      ["Can I buy my own kitchen and tiles?", "Yes, and many clients do. We check sizes and quantities before you order, tell you when each item is needed, and take the deliveries."],
    ],
    cta: ["Tell us what's annoying you about the place.", "The damp corner, the kitchen drawer that hits the oven, all of it. It's a better brief than a mood board."],
    nearby: ["hackney", "islington"],
  },

  walthamstow: {
    borough: "Waltham Forest",
    postcodes: ["E17"],
    title: "Builders in Walthamstow E17 | Extensions & Lofts | Better Homes",
    description:
      "Extensions, lofts and renovations in Walthamstow, with real E17 prices: a rear extension at £88,900 + VAT in 12 weeks. One named contact, weekly updates.",
    h1: "Builders in Walthamstow for extensions, lofts and renovations",
    lead: "Christina's rear extension in E17, with a new WC and storage room, came to £88,900 + VAT and took 12 weeks. We put that first because a real price from a street like yours is more use than a promise.",
    sections: [
      {
        eyebrow: "Your terrace",
        heading: "What a Walthamstow house will let you do",
        body: [
          "Most of E17 is Victorian and Edwardian terraces with a back addition and a passage down the side. That shape gives you more options than it looks.",
        ],
        points: [
          ["Kitchen like a corridor?", "The side passage is the answer. Building over it adds about a metre and a half of width, and roof glass brings light into the middle of the house."],
          ["Not enough bedrooms?", "A rear dormer with a shower room is the usual fix. We priced one here at about £48,900 + VAT, scaffolding included."],
          ["Want both?", "Do them together if you can. You pay for scaffolding once and live through the dust once."],
        ],
      },
      {
        eyebrow: "Permission",
        heading: "Many E17 streets don't need planning. The Village does.",
        body: [
          "Outside the conservation areas, a single-storey rear extension up to 3 metres deep, or a rear dormer within the size limit, can usually go ahead without a planning application. Walthamstow Village is a conservation area, so expect to apply there. Check your address before you pay for drawings.",
        ],
      },
      {
        eyebrow: "What we handle",
        heading: "You go to work. We meet the inspector.",
        body: [
          "We're based next door in Chingford. We hold a key, take the deliveries, keep the neighbours informed and book building control. You get a weekly update and the decisions that are yours to make.",
        ],
      },
    ],
    jobsTitle: "What our Walthamstow jobs cost",
    reviewsTitle: "What our clients say",
    reviews: ["alex", "george", "amanda"],
    faqs: [
      ["How much does an extension cost in Walthamstow?", "Our latest rear extension in E17 came to £88,900 + VAT, or £106,700 with VAT, including a new WC and storage room. A small side return starts lower. Fees and your kitchen are on top."],
      ["How much is a loft conversion in E17?", "We priced a rear dormer with an en-suite at about £48,900 + VAT for the build. With drawings, engineer, party wall and VAT, a finished dormer in outer London averages about £80,000, or £92,500 with an en-suite."],
      ["Will my neighbours need a party wall notice?", "Usually, if you're building on or near a shared wall. They need written notice one or two months ahead, depending on the work. An independent surveyor handles any formal agreement."],
    ],
    cta: ["Thinking about it? Send us your street.", "Tell us which room isn't working. We'll say what your type of house usually allows and roughly what it costs."],
    nearby: ["leytonstone", "chingford", "hackney"],
    link: ["/portfolio/mannie-e17", "See a finished loft in E17"],
  },

  chingford: {
    borough: "Waltham Forest",
    postcodes: ["E4"],
    title: "Builders in Chingford E4 | Lofts & Extensions | Better Homes",
    description:
      "We're Chingford builders: loft conversions, extensions and whole-house renovations in E4, priced line by line before you commit. 12+ years, 10-year loft guarantee.",
    h1: "Chingford builders, based in Chingford",
    lead: "There's a kind of accountability that comes with working near your own office. If something needs looking at next winter, we're not coming from the other side of the M25.",
    sections: [
      {
        eyebrow: "On site now in E4",
        heading: "How Richard chose what to spend, and what to skip",
        body: [
          "Richard is having a loft conversion and a full renovation in Chingford, at about £137,500 + VAT. Before he committed, we priced the structural choices one by one: £14,500 for a steel box frame, £10,000 to take out all the chimneys.",
          "That's how we'd like every client to decide. Not from a single large number, but from a list where you can see what each wish costs and cross off the ones that aren't worth it to you.",
        ],
      },
      {
        eyebrow: "Houses here",
        heading: "The 1930s semi has a hidden room",
        body: [
          "Many Chingford roofs slope on three sides. That sloping side is why the loft feels too small and why there's nowhere for the stairs. Building it up into a straight wall, called hip-to-gable, solves both.",
          "George had one done with us in North East London. It took nine weeks. Allow 9 to 11 for most, and about £88,000 all-in for a typical size, including fees and VAT.",
          "Downstairs, wider plots mean a rear extension often leaves you a proper garden. On a semi you can usually go 3 metres back without planning permission.",
        ],
      },
      {
        eyebrow: "During the build",
        heading: "What you'll notice, and what you won't",
        body: [
          "You'll notice the scaffolding, the noise in the first weeks and the day the stairs go in. You shouldn't notice missing materials, an inspector nobody booked or a muddle over whose turn it is. That's our side of the work.",
        ],
      },
    ],
    jobsTitle: "A Chingford job and its price",
    reviewsTitle: "What clients say, one of them three years on",
    reviews: ["danny", "george", "michelle"],
    faqs: [
      ["Where in Chingford are you based?", "Our office is in E4. Call or send your postcode and we'll arrange a time to see the house."],
      ["Do I need planning permission for a hip-to-gable loft in Chingford?", "Usually not on a house outside a conservation area, if the new roof space stays within 50 m³ for a semi or 40 m³ for a terrace. Get a lawful development certificate as proof for when you sell."],
      ["Can you do the loft and the rest of the house together?", "Yes, and it's often the sensible order. Wiring, heating and plastering are easier to do once, while the house is already open."],
    ],
    cta: ["We're round the corner. Come and talk it through.", "Tell us what the house needs. We can usually say in one visit whether the loft will work."],
    nearby: ["walthamstow", "woodford"],
    link: ["/portfolio/alice-e4", "See a finished kitchen in E4"],
  },

  leytonstone: {
    borough: "Waltham Forest",
    postcodes: ["E11", "E15", "E10"],
    title: "Builders in Leytonstone E11 | Kitchens & Renovation | Better Homes",
    description:
      "Home renovation in Leytonstone: Tara's took four weeks. See what recent E11 and E15 kitchens and renovations cost, and how we keep them moving without you.",
    h1: "Leytonstone builders for homes that need sorting, not showing off",
    lead: "Tara's renovation in E11 took four weeks and came to £27,700 + VAT. Phil wanted a bigger kitchen in Stratford, so we moved the bathroom to make room for it. Ordinary houses, made easier to live in.",
    sections: [
      {
        eyebrow: "Start here",
        heading: "Which problem is it?",
        body: ["Most projects in streets like these start with one of three."],
        points: [
          ["\u201cThe bathroom's in the wrong place.\u201d", "In many Victorian terraces here it sits behind the kitchen. Move it upstairs and the back of the house opens up. Phil's came to £31,750 + VAT with the new kitchen area."],
          ["\u201cWe've just bought it and it's tired.\u201d", "Do the wiring, heating and plaster before the paint. It's dull money, and doing it in the wrong order means paying twice."],
          ["\u201cWe need one more bedroom.\u201d", "Look up. A dormer loft costs less per square metre than an extension and leaves the garden alone."],
        ],
      },
      {
        eyebrow: "Time",
        heading: "Four weeks is possible when nobody is waiting",
        body: [
          "Jobs rarely drag because plastering is slow. They drag because the tiles came on Tuesday and the tiler was booked for Monday. We order the work and the materials together, so each trade arrives to a room that's ready.",
          "Your part is choosing things in time. We'll give you the list and the dates before we start.",
        ],
      },
      {
        eyebrow: "Afterwards",
        heading: "If a tap drips in month seven",
        body: [
          "Raise it in your client portal with a photo. Kitchens and bathrooms are covered for two years, structural work for ten, and you'll be talking to people who know the house.",
        ],
      },
    ],
    jobsTitle: "Leytonstone and Stratford jobs, with prices",
    reviewsTitle: "What people said afterwards",
    reviews: ["gareth", "chris", "alex"],
    faqs: [
      ["How much does a house renovation cost in Leytonstone?", "Recent work here ran from £27,700 + VAT for a four-week renovation to £31,750 + VAT for a bigger kitchen with the bathroom moved. A whole house with new wiring and heating costs more, often £60,000 or above."],
      ["Can you move a bathroom upstairs?", "Usually, if there's a sensible route for the waste pipe and a bedroom you can shrink or give up. We check the drainage before anyone picks tiles."],
      ["Do you cover Leyton and Stratford?", "Yes: E10, E11 and E15, along with Wanstead and Walthamstow."],
    ],
    cta: ["What would you fix first?", "Tell us the one thing that bothers you every day. We'll work outwards from there."],
    nearby: ["walthamstow", "woodford"],
    link: ["/portfolio/suzie-e10", "See an extension and loft in E10"],
  },

  woodford: {
    borough: "Redbridge",
    postcodes: ["IG8", "E18"],
    title: "Builders in Woodford IG8 & E18 | Extensions & Lofts | Better Homes",
    description:
      "Extension, loft and renovation builders in Woodford, Woodford Green and South Woodford. Itemised quotes and a named project lead, from ground floor to roof.",
    h1: "Woodford builders for family houses with room to grow",
    lead: "You bought the house for the schools, the garden and the forest. Moving would mean giving up at least one of them. Usually the space you need is already inside the plot.",
    sections: [
      {
        eyebrow: "Bigger plots",
        heading: "Before you add a room, look at the ones you avoid",
        body: [
          "Edwardian and 1930s houses in Woodford tend to have a front room used at Christmas, a dark middle room and a small kitchen where everybody actually stands. Sometimes joining two of them does more than an extension, and costs less.",
          "In Woodford Green we renovated Ana's whole ground floor for about £33,600 + VAT. The complete rewire of that floor was £4,500 and took five days.",
        ],
      },
      {
        eyebrow: "If you do extend",
        heading: "Rear, wraparound or up?",
        body: ["Three routes suit houses here, and they solve different problems."],
        points: [
          ["Rear extension", "The simplest build. Good when the layout works and there just isn't enough of it."],
          ["Wraparound", "Uses the back and the side together. The largest ground floor you can get, and it nearly always needs planning permission from Redbridge."],
          ["Hip-to-gable loft", "Turns the sloping side of the roof into a wall, with space for a bedroom, a bathroom and the stairs to reach them."],
        ],
      },
      {
        eyebrow: "Term time",
        heading: "A building site that fits round a family",
        body: [
          "Tell us about exams, the baby's nap and the dog. We can't make demolition quiet, but we can tell you which days it is, keep a safe line between the children and the site, and leave a clean floor at the end of the day.",
        ],
      },
    ],
    jobsTitle: "A recent Woodford Green job",
    reviewsTitle: "Clients on having us in the house",
    reviews: ["gareth", "shyra", "george"],
    faqs: [
      ["Do you work in Woodford Green and South Woodford?", "Yes, across IG8 and E18, as well as Chingford and Wanstead."],
      ["How much does a rewire cost with a renovation?", "In Woodford Green we rewired a whole ground floor in five days for £4,500 + VAT, as part of a wider renovation. A full house costs more and is best done before any plastering."],
      ["Is it better to extend or move from Woodford?", "If the location suits you, extending often wins, because moving costs stamp duty, agents and solicitors before you gain a single room. Ask a local agent what your street sells for at its best, and keep your total under that."],
    ],
    cta: ["Tell us who lives there and what's missing.", "Ages of children, working from home, a parent moving in. It shapes the plan more than square metres do."],
    nearby: ["chingford", "leytonstone"],
    link: ["/portfolio/mamta-e18", "See a project in E18"],
  },

  hackney: {
    borough: "Hackney",
    postcodes: ["E5", "E8", "E9"],
    title: "Builders in Hackney E5, E8 & E9 | Better Homes",
    description:
      "Kitchen, bathroom, extension and whole-home builders in Hackney. See a real Clapton price, room by room, and what conservation areas mean for your plans.",
    h1: "Builders in Hackney for terraces, flats and awkward layouts",
    lead: "Antonia's place in Clapton needed a kitchen, a bathroom and general renovation. It came to £25,000 + VAT, priced room by room, so every part could be weighed up on its own.",
    sections: [
      {
        eyebrow: "Planning first",
        heading: "In Hackney, find out what's allowed before you draw anything",
        body: [
          "The borough has a lot of conservation areas, among them Clapton, London Fields and Well Street. Inside one, Hackney may want an application for dormers and rooflights that would be automatic a few roads away.",
          "It takes ten minutes to check your address on the council's map. Do it before you pay an architect, and before you let a builder tell you it'll be fine.",
        ],
      },
      {
        eyebrow: "Getting the layout right",
        heading: "The cheapest improvement is often a doorway",
        body: ["People ask for more space when what they're missing is a route through it. Price these three before you price an extension:"],
        points: [
          ["Move the kitchen door", "A new opening can free a whole wall for units and stop the traffic past the cooker."],
          ["Take out the chimney breast", "It gives you back a surprising amount of floor. It needs an engineer and steel support for whatever's above."],
          ["Give the side passage a roof", "On a terrace, a side return makes the narrow back kitchen wide enough for a table."],
        ],
      },
      {
        eyebrow: "Working hours",
        heading: "You're in a meeting. The tiles have come.",
        body: [
          "Good. We'll take them in, check them against the list and put them where the tiler needs them. You'll see it in your weekly update, with photos.",
        ],
      },
    ],
    jobsTitle: "A Clapton renovation, priced",
    reviewsTitle: "What London clients say",
    reviews: ["anna", "mia", "louise"],
    faqs: [
      ["Do I need planning permission for a loft in Hackney?", "Not always. On a house outside a conservation area, a rear dormer of up to 40 m³ on a terrace can usually go ahead without applying. In a conservation area, or for any flat, you'll need permission."],
      ["How much does it cost to renovate a flat in Hackney?", "Antonia's kitchen, bathroom and general renovation in Clapton was £25,000 + VAT. A larger flat with two bathrooms and new wiring typically costs more; similar jobs elsewhere came to £37,000 to £71,000 + VAT."],
      ["Which parts of Hackney do you cover?", "Clapton, Hackney Central, Homerton, London Fields, Dalston and Stoke Newington, and the streets between them."],
    ],
    cta: ["Send a photo of the room that isn't working.", "Even a bad one, with washing in it. It tells us more than a description."],
    nearby: ["dalston", "walthamstow", "islington"],
    link: ["/portfolio/karim-e9", "See a finished project in E9"],
  },

  islington: {
    borough: "Islington",
    postcodes: ["N19", "N4", "N7", "N5", "N1"],
    title: "Builders in Islington N1, N7 & N19 | Renovation & Lofts | Better Homes",
    description:
      "Islington builders with jobs in Archway, Tufnell Park and Finsbury Park. Extensions, lofts and whole-house renovations, with planning and party wall kept on track.",
    h1: "Islington builders for houses where nothing is straightforward",
    lead: "Manuela's house in Tufnell Park needed a full planning application, a party wall award and a waterproofed basement before it could become a home again. It's about £100,000 + VAT of work. There's one phone number for all of it.",
    sections: [
      {
        eyebrow: "The order of things",
        heading: "On an Islington house, the paperwork is the first stage of the build",
        body: ["Homeowners often discover the approvals one at a time, each one adding a month. Run side by side, they needn't."],
        points: [
          ["Planning", "Much of the borough's older housing is in conservation areas. Your architect draws and submits. We advise on what each option costs to build, before you're attached to it."],
          ["Party wall", "Neighbours need written notice one to two months ahead, and a surveyor if they don't agree. Start it while the drawings are being finished."],
          ["Building control", "Inspections at each stage. We book them, we're there for them, and you get the completion certificate."],
        ],
      },
      {
        eyebrow: "Nearby work",
        heading: "What we've been doing around N19 and N4",
        body: [
          "Annie's house in Tufnell Park is gaining an extension and a loft while the rest is renovated, a job of about £200,000 + VAT. Jacqui in Archway had a kitchen, a bathroom, two new windows and a chimney breast taken out for £27,500 + VAT. Angie's bathroom in Finsbury Park took two weeks.",
          "Daniel's rear extension and whole-home renovation in N19 is finished, and you can see it room by room.",
        ],
      },
      {
        eyebrow: "Going up",
        heading: "Why Islington lofts are often mansards",
        body: [
          "On many protected terraces, a box dormer won't be approved but a well-designed mansard might be. It costs more and takes 12 to 16 weeks on site. It also gives you close to a full extra floor.",
        ],
      },
    ],
    jobsTitle: "Islington prices, from real jobs",
    reviewsTitle: "What clients say about the detail",
    reviews: ["meltslow", "mia", "amanda"],
    faqs: [
      ["Do I need planning permission to extend in Islington?", "Often. Many of the older streets are in conservation areas, where side extensions and roof changes need an application. Check your address with the council first, and allow at least eight weeks for a decision."],
      ["Do you work with our architect?", "Yes, at any stage. If you don't have one, we can recommend one who's used to working in the borough's conservation areas. Their appointment and fee stay separate from ours."],
      ["How much does a bathroom cost in Islington?", "Angie's in Finsbury Park was £7,700 + VAT for the work, with the layout unchanged and her own suite and tiles. Moving pipes or adding a wet room floor costs more."],
    ],
    cta: ["Stuck at planning, or haven't started?", "Either is a good time to talk. Send what you have, even if it's only an address."],
    nearby: ["hackney", "hampstead", "dalston"],
    link: ["/portfolio/daniel-n19", "See Daniel's finished home in N19"],
  },

  hampstead: {
    borough: "Camden",
    postcodes: ["NW3", "NW8", "NW6", "NW5"],
    title: "Builders in Hampstead NW3 | Period Home Renovation | Better Homes",
    description:
      "Period home and flat renovation in Hampstead and St John's Wood, with real NW3 and NW8 prices. Calm sites, written costs and one person you can always reach.",
    h1: "Hampstead builders for period homes and full renovations",
    lead: "You've spent years making careful decisions. Your home shouldn't be the one place where you're asked to cross your fingers. Here is what similar work nearby has cost, and exactly how we'd run yours.",
    sections: [
      {
        eyebrow: "NW3 and NW8",
        heading: "Two homes, two very different jobs",
        body: [
          "Carrie's renovation in Hampstead is around £60,000 + VAT. In St John's Wood we renovated Andrew's flat over two floors for £70,900 + VAT.",
          "Different homes, same questions. What will it cost? When is a decision due? Who do I call? You should have all three answers from the first week.",
        ],
      },
      {
        eyebrow: "Camden",
        heading: "What Camden will want to know",
        body: [
          "The council looks hard at basements and at anything that alters a roofline, and much of Hampstead is a conservation area. Trees matter as well: in a conservation area, you have to tell the council before you cut one back.",
          "An architect who knows the borough earns their fee here. Bring yours or we'll suggest one. They lead on design and permission; we tell you what each version costs to build while it's still easy to change.",
        ],
      },
      {
        eyebrow: "In the house",
        heading: "How it feels while we're there",
        body: ["A long renovation is mostly a question of manners."],
        points: [
          ["It's quiet where it can be", "Loud work is planned, and you and the neighbours know the dates."],
          ["It's clean at the end of the day", "Floors covered, dust kept behind sheeting, tools away."],
          ["Nobody asks you twice", "Your named contact knows what you agreed and tells everybody else."],
        ],
      },
    ],
    jobsTitle: "Work in Hampstead and St John's Wood",
    reviewsTitle: "On trust, and what happens afterwards",
    reviews: ["chris", "shyra", "louise"],
    faqs: [
      ["How much does it cost to renovate a home in Hampstead?", "Our current NW3 renovation is around £60,000 + VAT, and a two-floor flat in St John's Wood was £70,900 + VAT. Larger houses with new services and structural changes run well past that. We'll price yours item by item."],
      ["Do you renovate listed buildings?", "Ask us early. Listed homes need consent for many internal changes as well as external ones, so your architect or a heritage consultant should confirm what's allowed before we price."],
      ["Can we stay in part of the house?", "Sometimes, if a kitchen, a bathroom and a separate way in can be kept apart from the work. For a full rewire or new heating, moving out for a stretch is usually kinder to everybody."],
    ],
    cta: ["Start with a conversation, not a commitment.", "Twenty minutes is enough to tell you whether we're right for the house. If we're not, we'll say so."],
    nearby: ["islington"],
  },
};
