# Ranking drop review and 90-day plan: 22 December 2026

Plan period: 22 December 2026 to 22 March 2027. Priorities set by the owner: house
extensions, loft conversions, whole-home renovations. Budget £150 to £500 a month.

## Where the numbers come from

| Data | Period | Source |
|---|---|---|
| "Now" figures | 23 Nov to 20 Dec 2026 | Search Console and GA4, pulled live through Windsor.ai |
| "Before" figures | May to 22 Nov 2026 | [November review](2026-11-gsc-analysis-and-plan.md). **Not re-pulled**: the Windsor trial only serves the last 30 days |
| Live site | 22 Dec 2026 | Crawl of all 84 sitemap URLs, plus a throttled mobile load test on 4 pages |
| Enquiries | Jan to Dec 2026 | Better Homes admin CRM (counts only) |

Clicks are now so low that one or two either way means nothing. Positions on pages with
fewer than about 100 impressions are indicative only.

---

## 1. What happened

| Period | Clicks a week | What changed |
|---|---|---|
| August | 55 to 60 | Old site |
| Mid-Sep to October | 35 to 50 | Redesign live 7 September |
| 14 to 22 Nov | about 8 | November core update (10 to 24 Nov) |
| 23 to 29 Nov | 10 | Recovery changes went live 25 Nov |
| 30 Nov to 6 Dec | 10 | December core update began 2 Dec |
| 7 to 13 Dec | 12 | Spam update 8 to 9 Dec |
| 14 to 20 Dec | 9 | December core update finished 18 Dec |

**Clicks are down about 75% on October, have been flat for four weeks, and have not
started recovering.** Average daily position was 26 to 30 until 13 December (one day at 34) and mostly 33 to
39 from the 14th. Part of that is mix: /house-extension began appearing for very broad
searches at position 71, which drags the average down. But several pages did fall again.

## 2. Why

**Confident**
1. **The November core update caused the cliff.** The November review found the fall
   landed in one day (14 November), mid-rollout, with no deployment after 30 October and
   no manual action.
2. **It isn't a technical fault.** All 84 pages return 200, canonicals are right, old URLs
   redirect, and the main text appears in about 1.5 to 1.8 seconds on a simulated slow phone.

**Likely (Google never confirms reasons)**
3. **Too little independent authority.** About 30 real linking sites against an estimated
   several hundred or more for the leading competitors. None of the link, review or membership work has started.
4. **One page carried the site.** The renovation cost guide brought 42% of clicks. When it
   fell, nothing replaced it.
5. **Long, overlapping, generic guides.** 14 of 21 guides still run to about 4,000 words or more. Three had no
   impressions at all in four weeks.
6. **Near-duplicate area pages.** Cut from 37 to 11, but the 11 still share 70% to 93% of their
   five-word phrases with each other. Eight of the 11 had no impressions.

**Unknown**
- Whether the 25 November rewrite helped or hurt. The December update started one week later,
  so the two can't be separated. The guide kept falling after the rewrite. Do not
  rewrite it again until it has been judged by a further update.
- Two conclusions in the November review no longer hold: the IKEA/Howdens guide did not
  "survive" (it fell in December), and waiting until February for a re-assessment is too slow.
  Google has run core updates in November and December and has announced one for January.

## 3. Pages that moved

### Down

| Page | Before | Week of 23 Nov | Week of 14 Dec | Weekly impressions, first → last |
|---|---|---|---|---|
| Home renovation cost guide | 8 (6 months) | 25 | **52** | 235 → 53 (was about 900) |
| IKEA vs Howdens vs bespoke | 7 | 16 | **35** | 74 → 101 |
| Kitchen companies compared | 18 | 60 | **76** | 354 → 258 |
| How to finance an extension | 15 | 18 | **32** | 286 → 189 |
| Extension value guide | 14 | 41 | **52** | 143 → 73 |
| Bathroom cost calculator | 11 | 11 | **21** | 1,042 → 1,124 |
| Extension calculator | 27 | 32 | **48** | 969 → 577 |
| /house-extension | 56 | 64 | **71** | 82 → 976 (new, very broad searches) |
| /loft-conversion | 44 | 36 | **60** | 21 → 185 |
| /general-renovation | 15 | 31 | **41** | 106 → 364 |
| Homepage | 12 | 14 | **19** | 384 → 310 |

### Up

| Page | Before | Week of 23 Nov | Week of 14 Dec | Note |
|---|---|---|---|---|
| Bathroom renovation cost guide | 39 | 30 | **9** | But 67 for "bathroom renovation cost london" |
| Types of house extension | 34 | 67 | **44** | Fell hard, now recovering. 24 for "house extensions" |
| Loft conversion cost London | 31 | 7 | **8** | Strong start, but only 102 impressions in 4 weeks |
| Renovation calculator | 26 | 15 | **18** | Up on October, slipping since |
| Basement conversion | 70 | 77 | **58** | Still page 6 |
| /tools | n/a | 25 | **14** | Mixed, mostly irrelevant searches |

### Invisible (no impressions, 22 Nov to 19 Dec)
- **8 of 11 area pages:** Chelsea, Dalston, Hackney, Hampstead, Kensington, Leytonstone,
  Notting Hill, Woodford.
- **11 of 19 project pages.**
- **3 guides:** loft vs extension, loft planning permission, choosing a bathroom fitter.
- The side return cost guide had 1 impression; the kitchen extension cost guide had 30.

## 4. What else the data shows

- **59% of impressions are calculators and they don't bring clicks.** The renovation
  calculator had 12,244 impressions and 3 clicks. Many searches are American wording
  ("condo remodel cost calculator"). Ignore total impressions.
- **Real project pages punch above their weight.** The Archway project page ranks 19 for "house
  extensions archway", while /house-extension sits at 67 for "house extensions".
  This is the pattern to copy.
- **Pages compete.** For "house extensions" Google shows both the types guide (24) and the
  service page (67).
- **You can't measure enquiries from Google.** GA4 shows zero key events and none of the site's
  enquiry or calculator events. In the CRM, `models/Lead.js` defines `attribution` twice (lines
  16 and 256); the second overrides the first, so the source of every website lead is dropped.
- **Search was never the main source of leads.** Only 1 of 28 contact-form entries since October
  is recorded as coming from Google, though 18 of the 28 carry no source. Houzz logged 42 leads
  from January to August, 4 in September and October, and **none since**.
- **Leads are waiting.** 10 of December's 12 "Other" leads are still "New Enquiry". Some look like
  sales approaches, but one (16 Dec) is a basement conversion with drawings in progress.
- **The sitemap contradicts itself.** Six `/embed/*` pages are listed but marked noindex.

---

## 5. The 90-day plan

### Phase 1: fix and focus (22 Dec to 11 Jan)

| # | Action | Who | Done when |
|---|---|---|---|
| 1 | Reply to every open enquiry; check why Houzz leads stopped | You | No lead over 2 days old without contact |
| 2 | Fix the duplicate `attribution` field; send enquiry, call and booking events to GA4 as key events | Claude (code), you (Tag Manager) | A test enquiry shows its source in CRM and GA4 |
| 3 | Remove `/embed/*` from the sitemap; delete the old `www` sitemap in Search Console | Claude / you | Sitemap lists only indexable pages |
| 4 | Redirect Chelsea, Kensington, Notting Hill and Dalston to /locations until there is a real job to show in each | Claude, your approval | 7 area pages remain, each with a local job |
| 5 | Give each search one page: types guide for "house extensions", /house-extension for "extension builders London" and area + builder | Claude | Titles, headings and internal links match |
| 6 | Merge the loft vs extension and loft planning guides into the loft guide; trim it to about 3,000 words | Claude | One loft guide, one loft cost page, one service page |
| 7 | One business name, address and phone on Google, Houzz, MyBuilder, Yell and Thomson Local | You | All match the website |
| 8 | Apply to the FMB. Ask them about TrustMark registration | You | Application submitted |
| 9 | Ask every 2025 and 2026 client for a Google review | You (Claude drafts) | All asked, one follow-up sent |

Leave the renovation cost guide alone in this phase.

### Phase 2: proof and authority (12 Jan to 15 Feb)

| # | Action | Who | Target |
|---|---|---|---|
| 10 | Turn the jobs in `libs/realProjects.js` that lack a page into project pages titled by work and area ("Rear extension in Walthamstow, E17"), with price, weeks, problems solved, photos and review | You (photos, facts), Claude (pages) | 8 pages, extensions, lofts and whole-home first |
| 11 | Expand the weaker project pages with the same facts | Claude | All 19 |
| 12 | Link each project page to its service, cost guide and area page, and back | Claude | Every project page has 5+ internal links |
| 13 | Rebuild the 7 area pages around local jobs, housing types and council planning rules | Claude, your facts | Under 40% shared wording |
| 14 | Supplier and architect project credits ([list and template](2026-11-backlink-plan.md)) | You send, Claude drafts | 40 asked, 12 links live |
| 15 | Checkatrade, Houzz and MyBuilder profiles complete, with projects and website link | You | 3 live |
| 16 | Google Business Profile: services, prices, 50+ job photos, weekly post | You | Weekly rhythm |

### Phase 3: push what's working (16 Feb to 22 Mar)

| # | Action | Who | Target |
|---|---|---|---|
| 17 | Pitch "What 20 London renovations really cost" to local papers and journalist request services | You (spokesperson), Claude (pitches) | 4 to 6 press links |
| 18 | Review the renovation cost guide after the January update. Below 30: compare against the current top 5 and rework. Above 30: add new jobs only | Claude | Decision by 1 March |
| 19 | Improve pages sitting at 8 to 20: loft cost guide, loft guide, bathroom cost guide, renovation calculator | Claude | 2 of 4 on page one |
| 20 | Trim or merge remaining guides with no clicks and no first-hand material | Claude | No guide over 4,000 words |
| 21 | Publish a project page for each job finished | Both | Ongoing |

### Monthly budget (£150 to £500)

| Item | Approx. cost | Priority |
|---|---|---|
| FMB membership | About £63 + VAT a month plus first-year inspection fee of about £15 (figure on an FMB page; confirm) | 1 |
| Checkatrade | From £30 + VAT a month for the basic plan; builders in London may be quoted more | 2 |
| Local sponsorship (club or school, E4 or E17) | £50 to £100 | 3 |
| Google Ads on "extension builders" and "loft conversion" in core postcodes | What's left, only after action 2 | 4 |

Don't buy links. It is the quickest route from a demotion to a penalty.

## 6. Targets for 22 March 2027

| Measure | Now | Target |
|---|---|---|
| Clicks a week | 10 | 30 to 40 |
| Loft conversion cost guide | 7, tiny volume | Top 10 with 400+ impressions a month |
| /house-extension, "house extension builder" | 57 | Under 30 |
| /general-renovation | 41 | Under 20 |
| Area + service searches on page one | None confirmed | 8 to 10 |
| Google reviews | 10 (shown on site) | 30 |
| New real linking sites | 0 | 25 to 30 |
| Enquiries with a known source | None in CRM | 80% of those accepting cookies |

**What isn't realistic in 90 days:** page one for "house extensions london" or "loft conversion
london", or a guaranteed return to number 2 for "house renovation cost london". Recovery depends on
Google's next updates. The local, project-led and cost searches are winnable.

## 7. Checkpoints

- **Weekly:** clicks, plus positions for 15 London terms (UK only). Ignore total impressions.
- **A week after the January update ends:** compare with 14 to 20 December. If the three service
  pages are still past 50, move effort from content to links and reviews.
- **15 February:** fewer than 6 new links or 10 new reviews means the plan is behind.
- **22 March:** full review against section 6.

## Sources
- [Google Search Status Dashboard, ranking history](https://status.search.google.com/products/rGHU1u87FJnkP6W2GwMi/history)
- [November 2026 core update complete](https://www.searchenginejournal.com/google-november-2026-core-update-complete/598751/)
- [December 2026 core update complete](https://www.searchenginejournal.com/google-december-2026-core-update-complete/602140/)
- [January 2027 core update announced](https://www.searchenginejournal.com/google-january-2027-core-update/601905/)
- [FMB membership](https://www.fmb.org.uk/join-the-fmb) and [Checkatrade pricing](https://join.checkatrade.com/pricing)

(Read as search summaries; the pages themselves are blocked from this environment.)
