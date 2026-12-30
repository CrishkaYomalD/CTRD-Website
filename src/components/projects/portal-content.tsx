import {
  Target, Eye, Rocket, Layers, Leaf, Users, Lightbulb, FlaskConical,
  HandCoins, CalendarDays, MapPin, Award, BookOpen, Building2, ArrowRight, Mic,
} from "lucide-react";
import nitmpImg from "@/assets/proj-nitmp.jpg";
import harithaImg from "@/assets/proj-haritha.jpg";
import collabImg from "@/assets/proj-collab.jpg";
import conferenceImg from "@/assets/proj-conference.jpg";
import projectsHero from "@/assets/projects-hero.jpg";
import {
  SectionHero, Block, InfoCard, BulletList, ProcessTimeline,
  VerticalTimeline, DownloadList, Gallery,
} from "./portal-ui";
import { TransportTogetherForm } from "./TransportTogetherForm";
import { ProjectSubmissionForm } from "./ProjectSubmissionForm";

function OpportunityCard({
  title, desc, eligibility, deadline,
}: { title: string; desc: string; eligibility: string; deadline: string }) {
  return (
    <article className="group relative flex flex-col overflow-hidden rounded-xl border border-border bg-card p-5 transition-all hover:-translate-y-0.5 hover:shadow-elegant">
      <span className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-gold via-primary to-gold opacity-70 transition-opacity group-hover:opacity-100" />
      <h4 className="mt-3 font-serif text-lg text-primary">{title}</h4>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{desc}</p>
      <dl className="mt-4 space-y-1 text-xs text-muted-foreground">
        <div className="flex gap-2"><dt className="font-semibold text-foreground">Eligibility:</dt><dd>{eligibility}</dd></div>
        <div className="flex gap-2"><dt className="font-semibold text-foreground">Deadline:</dt><dd>{deadline}</dd></div>
      </dl>
      <div className="mt-5 flex flex-wrap gap-3">
        <button type="button" className="inline-flex items-center gap-2 rounded-md bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">
          Apply <ArrowRight size={12} />
        </button>
        <button type="button" className="inline-flex items-center gap-2 rounded-md border border-border px-4 py-2 text-xs font-semibold text-primary transition-colors hover:border-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">
          Download Guidelines
        </button>
      </div>
    </article>
  );
}

function EventCard({
  title, when, place, tag,
}: { title: string; when: string; place: string; tag: string }) {
  return (
    <article className="group relative overflow-hidden rounded-xl border border-border bg-card p-5 transition-all hover:-translate-y-0.5 hover:shadow-elegant">
      <span className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-gold via-primary to-gold opacity-70 transition-opacity group-hover:opacity-100" />
      <div className="mt-3 flex items-center justify-between gap-3">
        <span className="rounded bg-maroon-deep px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-gold">{tag}</span>
        <span className="text-xs text-muted-foreground">{when}</span>
      </div>
      <h4 className="mt-3 font-serif text-base text-primary">{title}</h4>
      <p className="mt-2 flex items-center gap-1.5 text-xs text-muted-foreground"><MapPin size={12} /> {place}</p>
      <div className="mt-4 flex flex-wrap gap-2">
        <button type="button" className="rounded-md bg-primary px-3 py-1.5 text-xs font-semibold text-primary-foreground hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">Register</button>
        <button type="button" className="rounded-md border border-border px-3 py-1.5 text-xs font-semibold text-primary hover:border-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">Presentation</button>
      </div>
    </article>
  );
}

function SpeakerCard({ name, role }: { name: string; role: string }) {
  return (
    <div className="flex items-center gap-3 rounded-xl border border-border bg-card p-4">
      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-maroon-deep font-serif text-sm text-gold">
        {name.split(" ").map((w) => w[0]).slice(0, 2).join("")}
      </span>
      <div className="min-w-0">
        <p className="truncate font-serif text-sm text-primary">{name}</p>
        <p className="truncate text-xs text-muted-foreground">{role}</p>
      </div>
    </div>
  );
}

/* ---------- Sections ---------- */

function Nitmp() {
  return (
    <>
      <SectionHero
        eyebrow="Flagship Programme"
        title="National Integrated Transport Modeling Programme"
        description="A nationwide modelling platform that brings demand forecasting, network simulation and scenario planning under one evidence framework to guide Sri Lanka's transport investments."
        image={nitmpImg}
      />
      <Block title="Overview" icon={<Layers size={18} />}>
        <div className="grid gap-6 md:grid-cols-[1.3fr_1fr] md:items-center">
          <p className="text-sm leading-relaxed text-muted-foreground">
            NITMP consolidates household travel surveys, traffic counts, ticketing data and land-use
            projections into a single national model. It allows planners to test corridors, fare
            policies and modal-shift measures before committing public funds, and creates a shared
            evidence base for ministries, provincial councils and operators.
          </p>
          <img src={nitmpImg} alt="National transport network model illustration" loading="lazy" width={1280} height={720} className="rounded-xl border border-border object-cover" />
        </div>
      </Block>
      <Block title="Objectives" icon={<Target size={18} />}>
        <BulletList items={[
          "Build a validated multi-modal national travel demand model.",
          "Standardise transport data collection across agencies.",
          "Support appraisal of major corridor and network investments.",
          "Quantify emissions and accessibility impacts of policy options.",
        ]} />
      </Block>
      <Block title="Vision" icon={<Eye size={18} />}>
        <p className="rounded-xl border border-border bg-card p-5 text-sm leading-relaxed text-muted-foreground">
          A transport system planned on evidence — where every national decision on roads, rail and
          public transport is tested against a transparent, shared model of how Sri Lanka moves.
        </p>
      </Block>
      <Block title="Strategic Goals" icon={<Rocket size={18} />}>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <InfoCard icon={<Layers size={18} />} title="Integrated Data Platform" desc="One national repository for transport, land-use and demographic datasets." />
          <InfoCard icon={<Target size={18} />} title="Scenario Planning" desc="Rapid testing of policy and infrastructure scenarios with comparable indicators." />
          <InfoCard icon={<Users size={18} />} title="Institutional Capacity" desc="Trained modellers within NTC and partner agencies to sustain the platform." />
        </div>
      </Block>
      <Block title="Current Initiatives" icon={<FlaskConical size={18} />}>
        <VerticalTimeline items={[
          { when: "Phase 1", title: "Data consolidation", desc: "Assembling survey, ticketing and count data into the national database." },
          { when: "Phase 2", title: "Model calibration", desc: "Calibrating demand and assignment models against observed travel patterns." },
          { when: "Phase 3", title: "Policy applications", desc: "Applying the model to bus modernisation, corridor studies and fare reform." },
        ]} />
      </Block>
    </>
  );
}

function Haritha({ concept }: { concept: 1 | 2 }) {
  const data = concept === 1
    ? {
        title: "Haritha Sariya — Concept 1: Green Bus Corridors",
        description: "Dedicated low-emission bus corridors on high-demand urban routes, combining cleaner fleets with priority infrastructure.",
        objectives: [
          "Introduce low-emission and electric buses on priority corridors.",
          "Provide bus priority lanes and signal priority in congested cities.",
          "Improve passenger experience with modern stops and information.",
          "Reduce corridor-level emissions and travel times.",
        ],
        benefits: [
          { t: "Cleaner Air", d: "Lower particulate and CO₂ emissions along dense urban corridors." },
          { t: "Faster Journeys", d: "Priority measures cut delays for the highest-ridership routes." },
          { t: "Operator Viability", d: "Lower running costs and predictable schedules for operators." },
        ],
      }
    : {
        title: "Haritha Sariya — Concept 2: Green Depots & Energy",
        description: "Transitioning depots to renewable energy, charging infrastructure and sustainable maintenance practices.",
        objectives: [
          "Retrofit depots with solar generation and charging infrastructure.",
          "Establish maintenance standards for electric and hybrid fleets.",
          "Introduce water recycling and waste management at depots.",
          "Train technicians for green fleet operations.",
        ],
        benefits: [
          { t: "Energy Security", d: "On-site renewable generation reduces exposure to fuel prices." },
          { t: "Fleet Readiness", d: "Charging and maintenance capacity for electric bus deployment." },
          { t: "Green Jobs", d: "New technical skills and roles in sustainable transport operations." },
        ],
      };

  return (
    <>
      <SectionHero eyebrow="Sustainable Transport" title={data.title} description={data.description} image={harithaImg} />
      <Block title="Overview" icon={<Leaf size={18} />}>
        <p className="rounded-xl border border-border bg-card p-5 text-sm leading-relaxed text-muted-foreground">
          Haritha Sariya is the Commission's sustainable mobility programme. {data.description} The
          concept is delivered with operators, local authorities and energy partners, and is designed
          to be replicated across provinces once proven.
        </p>
      </Block>
      <Block title="Objectives" icon={<Target size={18} />}>
        <BulletList items={data.objectives} />
      </Block>
      <Block title="Benefits" icon={<Award size={18} />}>
        <div className="grid gap-4 sm:grid-cols-3">
          {data.benefits.map((b) => <InfoCard key={b.t} icon={<Leaf size={18} />} title={b.t} desc={b.d} />)}
        </div>
      </Block>
      <Block title="Timeline" icon={<CalendarDays size={18} />}>
        <VerticalTimeline items={[
          { when: "Stage 1", title: "Feasibility & design", desc: "Route or depot assessment, technical design and stakeholder consultation." },
          { when: "Stage 2", title: "Pilot deployment", desc: "Limited rollout with monitoring of emissions, cost and service quality." },
          { when: "Stage 3", title: "Evaluation", desc: "Independent evaluation against baseline indicators." },
          { when: "Stage 4", title: "Scale-up", desc: "Replication across additional corridors and provinces." },
        ]} />
      </Block>
      <Block title="Gallery" icon={<Layers size={18} />}>
        <Gallery images={[
          { src: harithaImg, alt: "Green bus on a tree-lined road" },
          { src: projectsHero, alt: "Urban transport corridor" },
          { src: collabImg, alt: "Programme team workshop" },
        ]} />
      </Block>
      <Block title="Downloads" icon={<BookOpen size={18} />}>
        <DownloadList files={[
          { name: `Haritha Sariya Concept ${concept} — Concept Note`, meta: "PDF · 1.4 MB" },
          { name: "Implementation Guidelines", meta: "PDF · 2.1 MB" },
          { name: "Monitoring & Evaluation Framework", meta: "PDF · 890 KB" },
        ]} />
      </Block>
    </>
  );
}

function TransportTogether() {
  return (
    <>
      <SectionHero
        eyebrow="Innovation Portal"
        title="Transport Together"
        description="A national platform where citizens, researchers, operators and organisations submit transport innovation ideas and concept papers for review by the R&D Division."
        image={collabImg}
      />
      <Block title="How it works" icon={<Lightbulb size={18} />}>
        <ProcessTimeline steps={[
          { title: "Submit", desc: "Share your concept and attach a concept paper as a PDF." },
          { title: "Screening", desc: "The R&D Division screens submissions for relevance and feasibility." },
          { title: "Review", desc: "Shortlisted concepts are reviewed with technical and sector experts." },
          { title: "Facilitation", desc: "Promising ideas are supported towards piloting and implementation." },
        ]} />
      </Block>
      <Block title="Submit your concept" icon={<Users size={18} />}>
        <TransportTogetherForm />
      </Block>
    </>
  );
}

function R2I({ kind }: { kind: "research" | "innovation" }) {
  const isResearch = kind === "research";
  return (
    <>
      <SectionHero
        eyebrow="Facilitation"
        title={isResearch ? "Research to Implementation — Research" : "Research to Implementation — Innovation"}
        description={isResearch
          ? "Moving completed studies from findings to funded, implementable actions in the transport sector."
          : "Taking tested innovations from prototype and pilot stage into national transport operations."}
        image={collabImg}
      />
      <Block title="Introduction" icon={<Lightbulb size={18} />}>
        <p className="rounded-xl border border-border bg-card p-5 text-sm leading-relaxed text-muted-foreground">
          {isResearch
            ? "Research findings only create value when they reach decision-makers. This track links study outputs with policy owners, defines implementable recommendations, and tracks uptake."
            : "Innovation needs a pathway. This track supports proof-of-concept work, structured piloting, evaluation and the regulatory steps required to scale solutions nationally."}
        </p>
      </Block>
      <Block title="Workflow" icon={<Layers size={18} />}>
        <ProcessTimeline steps={isResearch
          ? [
              { title: "Identify", desc: "Prioritise studies with clear policy relevance." },
              { title: "Translate", desc: "Convert findings into actionable policy briefs." },
              { title: "Engage", desc: "Work with ministries and operators on adoption." },
              { title: "Monitor", desc: "Track implementation and report outcomes." },
            ]
          : [
              { title: "Scout", desc: "Identify promising transport innovations." },
              { title: "Prototype", desc: "Support development and technical validation." },
              { title: "Pilot", desc: "Run controlled pilots with partner operators." },
              { title: "Scale", desc: "Standardise, regulate and roll out nationally." },
            ]} />
      </Block>
      <Block title={isResearch ? "Research pipeline" : "Innovation pipeline"} icon={<FlaskConical size={18} />}>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <InfoCard icon={<FlaskConical size={18} />} title="In preparation" desc="Concepts being scoped with partner institutions and sector stakeholders." />
          <InfoCard icon={<Layers size={18} />} title="Active" desc="Work currently under way with defined milestones and reporting." />
          <InfoCard icon={<Award size={18} />} title="Ready for uptake" desc="Completed work with recommendations awaiting institutional adoption." />
        </div>
      </Block>
      <Block title="Implementation roadmap" icon={<CalendarDays size={18} />}>
        <VerticalTimeline items={[
          { when: "Short term", title: "Quick wins", desc: "Measures implementable within existing mandates and budgets." },
          { when: "Medium term", title: "Institutional change", desc: "Guidelines, standards and capacity required for wider adoption." },
          { when: "Long term", title: "System reform", desc: "Structural changes to regulation, financing and service delivery." },
        ]} />
      </Block>
      <Block title="Success stories" icon={<Award size={18} />}>
        <div className="grid gap-4 sm:grid-cols-2">
          <InfoCard title="Data-driven route rationalisation" desc="Study findings applied to restructure overlapping bus routes in a provincial network." />
          <InfoCard title="Digital ticketing pilot" desc="A pilot innovation adopted by operators after evaluation showed reduced revenue leakage." />
        </div>
      </Block>
      <Block title="Resources" icon={<BookOpen size={18} />}>
        <DownloadList files={[
          { name: "Facilitation Framework", meta: "PDF · 1.1 MB" },
          { name: "Policy Brief Template", meta: "DOCX · 240 KB" },
          { name: "Pilot Evaluation Toolkit", meta: "PDF · 1.8 MB" },
          { name: "Uptake Monitoring Guide", meta: "PDF · 760 KB" },
        ]} />
      </Block>
    </>
  );
}

function Grants({ kind }: { kind: "collaboration" | "internal" | "external" }) {
  const copy = {
    collaboration: {
      title: "Research Collaboration",
      desc: "Competitive funding for transport research that addresses national priorities.",
      cards: [
        { title: "National Transport Research Grant", desc: "Funding for applied research on transport policy, safety and operations.", eligibility: "Universities and research institutions in Sri Lanka", deadline: "Rolling — quarterly review" },
        { title: "Postgraduate Research Support", desc: "Support for master's and doctoral research aligned with NTC priorities.", eligibility: "Registered postgraduate researchers", deadline: "31 March annually" },
      ],
    },
    internal: {
      title: "Internal Collaboration",
      desc: "Joint work across NTC divisions and with other state transport agencies.",
      cards: [
        { title: "Divisional Research Partnership", desc: "Co-designed studies between the R&D Division and operational divisions.", eligibility: "NTC divisions and state transport agencies", deadline: "Open" },
        { title: "Staff Research Fellowship", desc: "Protected time and mentoring for staff-led applied research.", eligibility: "Serving NTC officers", deadline: "30 June annually" },
      ],
    },
    external: {
      title: "External Collaboration",
      desc: "Partnerships with universities, industry and international development partners.",
      cards: [
        { title: "Academic Partnership Programme", desc: "Long-term collaboration agreements with university transport research groups.", eligibility: "Recognised universities and institutes", deadline: "Open" },
        { title: "Industry & Development Partner Projects", desc: "Co-funded projects with operators, industry and development agencies.", eligibility: "Registered organisations and development partners", deadline: "By negotiation" },
      ],
    },
  }[kind];

  return (
    <>
      <SectionHero eyebrow="Collaboration & Grants" title={copy.title} description={copy.desc} image={collabImg} />
      <Block title="Opportunities" icon={<HandCoins size={18} />}>
        <div className="mb-5 flex flex-wrap gap-2">
          {["All", "Open", "Upcoming", "Closed"].map((f, i) => (
            <button
              key={f}
              type="button"
              className={`rounded-full border px-4 py-1.5 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                i === 0 ? "border-primary bg-primary text-primary-foreground" : "border-border text-muted-foreground hover:border-gold hover:text-primary"
              }`}
            >
              {f}
            </button>
          ))}
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {copy.cards.map((c) => <OpportunityCard key={c.title} {...c} />)}
        </div>
      </Block>
      <Block title="How to apply" icon={<Building2 size={18} />}>
        <ProcessTimeline steps={[
          { title: "Review", desc: "Read the guidelines and confirm eligibility." },
          { title: "Prepare", desc: "Complete the proposal and budget templates." },
          { title: "Submit", desc: "Send your application before the stated deadline." },
          { title: "Assessment", desc: "Independent panel review and award notification." },
        ]} />
      </Block>
      <Block title="Downloads" icon={<BookOpen size={18} />}>
        <DownloadList files={[
          { name: "Application Guidelines", meta: "PDF · 980 KB" },
          { name: "Proposal Template", meta: "DOCX · 180 KB" },
          { name: "Budget Template", meta: "XLSX · 120 KB" },
          { name: "Collaboration Agreement (Sample)", meta: "PDF · 640 KB" },
        ]} />
      </Block>
      <Block
        title={kind === "collaboration" ? "Collaboration Portal" : kind === "internal" ? "Internal Project Portal" : "External Project Portal"}
        icon={<Rocket size={18} />}
      >
        <ProjectSubmissionForm portal={kind} />
      </Block>
    </>
  );
}

function Knowledge({ kind }: { kind: "workshops" | "thursday" }) {
  const isWorkshop = kind === "workshops";
  return (
    <>
      <SectionHero
        eyebrow="Transport Knowledge Dissemination"
        title={isWorkshop ? "Workshops & Training" : "Transport Thursday (Online)"}
        description={isWorkshop
          ? "Hands-on workshops that build transport planning, modelling and policy skills across the sector."
          : "A weekly online knowledge session where researchers and practitioners share transport insights."}
        image={collabImg}
      />
      <Block title="Upcoming events" icon={<CalendarDays size={18} />}>
        <div className="grid gap-4 md:grid-cols-2">
          <EventCard title={isWorkshop ? "Transport Demand Modelling — Level 1" : "Digital Ticketing: Lessons from the Region"} when="Upcoming" place={isWorkshop ? "NTC Auditorium, Colombo" : "Online (Zoom)"} tag={isWorkshop ? "Workshop" : "Webinar"} />
          <EventCard title={isWorkshop ? "Road Safety Data Analysis" : "Bus Electrification: Costs & Readiness"} when="Upcoming" place={isWorkshop ? "Regional Office, Kandy" : "Online (Zoom)"} tag={isWorkshop ? "Workshop" : "Webinar"} />
        </div>
      </Block>
      <Block title="Previous events" icon={<BookOpen size={18} />}>
        <div className="grid gap-4 md:grid-cols-2">
          <EventCard title={isWorkshop ? "Public Transport Service Planning" : "Accessibility in Public Transport"} when="Past" place={isWorkshop ? "NTC Auditorium, Colombo" : "Online"} tag="Completed" />
          <EventCard title={isWorkshop ? "Transport Economics for Practitioners" : "Freight Movement & Urban Logistics"} when="Past" place={isWorkshop ? "Colombo" : "Online"} tag="Completed" />
        </div>
      </Block>
      <Block title="Speakers" icon={<Users size={18} />}>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <SpeakerCard name="Transport Planner" role="R&D Division, NTC" />
          <SpeakerCard name="University Researcher" role="Department of Transport Studies" />
          <SpeakerCard name="Sector Practitioner" role="Bus Operations & Regulation" />
        </div>
      </Block>
      <Block title="Calendar" icon={<CalendarDays size={18} />}>
        <VerticalTimeline items={[
          { when: "Weekly", title: isWorkshop ? "Training clinics" : "Transport Thursday", desc: isWorkshop ? "Short skills clinics for practitioners." : "Every Thursday evening, online and free to join." },
          { when: "Monthly", title: "Thematic workshop", desc: "A deeper session on a priority transport theme." },
          { when: "Annually", title: "Knowledge week", desc: "A concentrated week of sector-wide learning events." },
        ]} />
      </Block>
      <Block title="Presentation downloads" icon={<BookOpen size={18} />}>
        <DownloadList files={[
          { name: "Session Slides — Latest", meta: "PDF · 3.2 MB" },
          { name: "Workshop Handbook", meta: "PDF · 2.4 MB" },
          { name: "Session Recording Index", meta: "PDF · 320 KB" },
          { name: "Participant Feedback Summary", meta: "PDF · 410 KB" },
        ]} />
      </Block>
    </>
  );
}

function Conference() {
  return (
    <>
      <SectionHero
        eyebrow="Annual Forum"
        title="National Transport Conference"
        description="The Commission's flagship annual forum bringing together policymakers, researchers, operators and industry to debate evidence and showcase innovation."
        image={conferenceImg}
      />
      <Block title="Conference overview" icon={<Mic size={18} />}>
        <div className="grid gap-6 md:grid-cols-[1.3fr_1fr] md:items-center">
          <p className="text-sm leading-relaxed text-muted-foreground">
            The National Transport Conference convenes the transport community for keynote addresses,
            peer-reviewed paper sessions, policy panels and an exhibition of innovations. Proceedings
            are published and feed directly into the Commission's research agenda.
          </p>
          <img src={conferenceImg} alt="Conference hall with delegates" loading="lazy" width={1280} height={720} className="rounded-xl border border-border object-cover" />
        </div>
      </Block>
      <Block title="Theme" icon={<Target size={18} />}>
        <p className="rounded-xl border border-gold/60 bg-gold/10 p-5 font-serif text-lg text-primary">
          "Evidence for a smarter, safer and greener transport system."
        </p>
      </Block>
      <Block title="Schedule" icon={<CalendarDays size={18} />}>
        <VerticalTimeline items={[
          { when: "Day 1 · Morning", title: "Opening & keynotes", desc: "Inauguration, ministerial address and keynote presentations." },
          { when: "Day 1 · Afternoon", title: "Technical sessions", desc: "Parallel paper sessions on policy, safety, sustainability and operations." },
          { when: "Day 2 · Morning", title: "Policy panels", desc: "Panel discussions with regulators, operators and researchers." },
          { when: "Day 2 · Afternoon", title: "Awards & closing", desc: "Best paper awards, resolutions and closing remarks." },
        ]} />
      </Block>
      <Block title="Speakers" icon={<Users size={18} />}>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <SpeakerCard name="Keynote Speaker" role="National transport policy" />
          <SpeakerCard name="Panel Chair" role="R&D Division, NTC" />
          <SpeakerCard name="Invited Researcher" role="Sustainable mobility" />
        </div>
      </Block>
      <Block title="Gallery" icon={<Layers size={18} />}>
        <Gallery images={[
          { src: conferenceImg, alt: "Conference plenary" },
          { src: collabImg, alt: "Delegates in discussion" },
          { src: projectsHero, alt: "Transport corridor" },
        ]} />
      </Block>
      <Block title="Proceedings" icon={<BookOpen size={18} />}>
        <DownloadList files={[
          { name: "Conference Proceedings", meta: "PDF · 8.6 MB" },
          { name: "Book of Abstracts", meta: "PDF · 2.2 MB" },
          { name: "Call for Papers", meta: "PDF · 480 KB" },
          { name: "Programme Schedule", meta: "PDF · 360 KB" },
        ]} />
        <button type="button" className="mt-6 inline-flex items-center gap-2 rounded-md bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground shadow-elegant transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">
          Register for the conference <ArrowRight size={16} />
        </button>
      </Block>
    </>
  );
}

export function PortalContent({ id }: { id: string }) {
  switch (id) {
    case "haritha-1": return <Haritha concept={1} />;
    case "haritha-2": return <Haritha concept={2} />;
    case "transport-together": return <TransportTogether />;
    case "r2i-research": return <R2I kind="research" />;
    case "r2i-innovation": return <R2I kind="innovation" />;
    case "grants-collaboration": return <Grants kind="collaboration" />;
    case "grants-internal": return <Grants kind="internal" />;
    case "grants-external": return <Grants kind="external" />;
    case "knowledge-workshops": return <Knowledge kind="workshops" />;
    case "knowledge-thursday": return <Knowledge kind="thursday" />;
    case "conference": return <Conference />;
    default: return <Nitmp />;
  }
}