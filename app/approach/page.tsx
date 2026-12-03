import Image from "next/image";
import Link from "next/link";

const sequence = [
   {
      title: "Body",
      description: "Begin with gentle movement, breath awareness, and grounding. Notice signals like tension or restlessness and explore what helps you feel more steady.",
   },
   {
      title: "Spirit",
      description: "Make space for stillness and reflection. Mindfulness and self-compassion help you notice feelings, reconnect with your values, and consider what matters to you.",
   },
   {
      title: "Mind",
      description: "In psychotherapy, explore how past experiences shape present-day beliefs and relationships. Practice putting new insights into action in everyday life.",
   },
];

const modules = [
   {
      title: "Safety & Grounding",
      description: "Identify what helps you feel more present and build a set of grounding tools you can return to when things feel overwhelming.",
   },
   {
      title: "Nervous System Regulation",
      description: "Recognize how stress shows up for you, from feeling keyed up to shutting down, and explore ways to respond.",
   },
   {
      title: "Inner Parts & Dissociation",
      description: "Get curious about different sides of yourself and notice when feeling disconnected may be a response to stress.",
   },
   {
      title: "Core Beliefs",
      description: "Explore how earlier experiences shaped what you believe about yourself, and consider which beliefs still serve you.",
   },
   {
      title: "Communication & Boundaries",
      description: "Practice listening, checking for understanding, expressing needs clearly, and setting boundaries you can maintain.",
   },
   {
      title: "Trauma, Healing & Transformation",
      description: "Understand your story and reclaim your sense of self by exploring how past experiences shape present-day patterns, at a pace that respects your readiness.",
   },
   {
      title: "Attachment & the Inner Child",
      description: "Explore how early relationships influence closeness, trust, and conflict, and respond to old needs with greater compassion.",
   },
   {
      title: "Self-Care, Sleep & Stress",
      description: "Build realistic routines that make space for rest, help you notice stress earlier, and support day-to-day well-being.",
   },
   {
      title: "Shame & Self-Compassion",
      description: "Distinguish between taking responsibility for a choice and judging yourself as a person. Practice a kinder, more accountable response.",
   },
   {
      title: "Identity Reconstruction",
      description: "Separate who you are from the roles you learned to play. Use your strengths and values to guide what you choose next.",
   },
   {
      title: "Creativity & Meaning",
      description: "Use creative expression to explore experiences that may be hard to put into words and reconnect with what gives your life meaning.",
   },
   {
      title: "Integration & Relapse Prevention",
      description: "Bring your skills into a plan for daily life, with early warning signs, support people, and steps to take when old patterns return. In substance-use care, this includes relapse prevention.",
   },
];

const spiralStations = [[130.6, 156.9], [94.3, 149.6], [82.3, 107.6], [109.7, 72.5], [160.8, 69.8], [199.8, 107.6], [203.1, 159.7], [169.9, 205.8], [110.8, 221.6], [54.8, 198.2], [22.7, 148.5], [23.1, 86.0]];

function IntegrativeSpiral() {
   return (
      <figure id="integrative-spiral" aria-labelledby="integrative-spiral-title" className="mt-10 scroll-mt-6 rounded-2xl border border-teal-200 bg-teal-50/70 p-5 sm:grid sm:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)] sm:items-center sm:gap-6 sm:p-7">
         <svg viewBox="0 0 256 256" className="mx-auto block w-full max-w-60" aria-hidden="true">
            <defs>
               <linearGradient id="bsm-spiral-color" x1="0%" y1="100%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#b35b34" />
                  <stop offset="52%" stopColor="#25786a" />
                  <stop offset="100%" stopColor="#7254a5" />
               </linearGradient>
            </defs>
            <path d="M130.6 156.9 L124.4 158.9 L117.4 159.5 L110.0 158.4 L102.7 155.6 L95.9 151.0 L89.9 144.7 L85.2 136.9 L82.2 127.8 L81.2 117.9 L82.3 107.6 L85.8 97.4 L91.7 87.8 L99.7 79.3 L109.7 72.5 L121.3 67.9 L134.1 65.7 L147.5 66.3 L160.8 69.8 L173.5 76.3 L184.9 85.6 L194.4 97.4 L201.3 111.3 L205.3 126.7 L205.9 143.1 L203.1 159.7 L196.6 175.8 L186.7 190.4 L173.6 203.0 L157.8 212.8 L139.9 219.2 L120.7 221.8 L100.8 220.3 L81.4 214.5 L63.1 204.6 L47.0 190.9 L33.9 173.7 L24.5 153.8 L19.3 131.9 L18.7 109.0 L23.1 86.0" fill="none" stroke="url(#bsm-spiral-color)" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
            {spiralStations.map(([x, y], i) => (
               <g key={i}>
                  <circle cx={x} cy={y} r="10" fill="white" stroke="#36685f" strokeWidth="1.5" />
                  <text x={x} y={y + 0.4} textAnchor="middle" dominantBaseline="central" fontSize="9" fontWeight="700" fill="#153f39">{i + 1}</text>
               </g>
            ))}
         </svg>
         <figcaption className="mt-3 sm:mt-0">
            <p className="text-sm font-semibold text-teal-900">Return · Practice · Deepen</p>
            <h2 id="integrative-spiral-title" className="mt-1 text-xl font-semibold text-neutral-950">The Integrative Spiral</h2>
            <p className="mt-3 leading-6 text-neutral-700">
               The 12 modules give you a sequence to follow. The spiral shows how skills build across that sequence:
               you might return to grounding while practicing boundaries, then use both skills in a new situation.
            </p>
            <a href="#bsm-modules-title" className="mt-3 inline-flex min-h-10 items-center font-semibold text-teal-900 underline underline-offset-4">See the 12 modules</a>
         </figcaption>
      </figure>
   );
}

const relationalPractices = [
   { label: "Build trust", description: "Notice what makes a relationship feel dependable.", icon: "M5 12l4 4L19 6" },
   { label: "Practice boundaries", description: "Name what you need and try a limit you can keep.", icon: "M6 6h12v12H6z M9 12h6" },
   { label: "Respond with compassion", description: "Give old needs a kinder response in the present.", icon: "M20 8.5c0 4-8 8-8 8s-8-4-8-8a4 4 0 018-1 4 4 0 018 1z" },
];

function RelationalHealing() {
   return (
      <figure className="mt-4 rounded-xl border border-violet-200 bg-violet-50/70 p-4 sm:p-5">
         <figcaption id="relational-healing" className="font-semibold text-violet-950">Attachment &amp; Relational Healing</figcaption>
         <ul aria-labelledby="relational-healing" className="mt-3 grid list-none gap-3 p-0 sm:grid-cols-3">
            {relationalPractices.map(({ label, description, icon }) => (
               <li key={label} className="rounded-lg border border-violet-200 bg-white p-3">
                  <svg className="mb-2 size-6 text-violet-800" viewBox="0 0 24 24" aria-hidden="true">
                     <path d={icon} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <p className="text-sm font-semibold text-violet-950">{label}</p>
                  <p className="mt-1 text-sm leading-5 text-neutral-700">{description}</p>
               </li>
            ))}
         </ul>
      </figure>
   );
}

export default function ApproachPage() {
   return (
      <div className="mx-auto max-w-3xl px-6 py-16 text-neutral-800">
         <h1 className="text-3xl md:text-4xl font-semibold tracking-tight text-neutral-900 mb-8">Our Approach</h1>

         <section className="mb-10">
            <h2 className="text-xl font-semibold text-neutral-900 mb-3">The Sequential Model</h2>
            <p className="leading-7 text-neutral-700">
               We guide clients through a repeatable flow that engages body, calms mind, and integrates insight:
            </p>
            <ol className="mt-4 list-decimal pl-6 space-y-2 text-neutral-700">
               <li>
                  <strong>Yoga</strong> – boosts endorphins, improves oxygenation, warms the body; primes the nervous
                  system for calm focus.
               </li>
               <li>
                  <strong>Meditation</strong> – reduces cortisol, quiets the amygdala; activates the parasympathetic
                  system.
               </li>
               <li>
                  <strong>Psychotherapy</strong> – engages the prefrontal cortex, reframes thoughts; promotes insight
                  and lasting change.
               </li>
            </ol>
         </section>
         <div className="rounded-lg border border-neutral-200 overflow-hidden">
            <Image
               src="/flow.png"
               alt="Flow: Body → Spirit → Mind"
               width={1600}
               height={900}
               className="w-full h-auto"
               priority
            />
         </div>

         <section id="bsm-framework" aria-labelledby="bsm-framework-title" className="mt-12">
            <h2 id="bsm-framework-title" className="text-xl font-semibold text-neutral-900">
               The Body • Spirit • Mind Model
            </h2>
            <p className="mt-3 text-lg font-semibold text-neutral-900">We help people feel safe enough to heal.</p>
            <p className="mt-2 leading-7 text-neutral-700">Body • Spirit • Mind is a trauma-informed framework that brings together mindful movement, meditation, and psychotherapy. The order is intentional. We start by noticing what’s happening in the body, make room to reflect, then use what we notice to understand patterns and practice new ways of responding.</p>
            <div className="mt-5 grid gap-3 sm:grid-cols-3">
               {sequence.map(({ title, description }) => (
                  <div key={title} className="rounded-lg border border-teal-200 bg-teal-50 p-4">
                     <h3 className="font-semibold text-teal-900">{title}</h3>
                     <p className="mt-1 text-sm leading-6 text-neutral-800">{description}</p>
                  </div>
               ))}
            </div>

            <IntegrativeSpiral />

            <h2 id="bsm-modules-title" className="mt-8 text-xl font-semibold text-neutral-900">
               Explore the 12 Modules
            </h2>
            <p className="mt-3 leading-7 text-neutral-700">The modules build from grounding and self-awareness toward relationships, identity, and lasting habits. Each offers a way to connect what you notice in a session with what happens in daily life.</p>
            <ol aria-labelledby="bsm-modules-title" className="mt-4 grid list-decimal gap-x-10 gap-y-4 pl-6 marker:font-semibold sm:grid-cols-2">
               {modules.map(({ title, description }) => (
                  <li key={title} className={title === "Attachment & the Inner Child" ? "pl-1 sm:col-span-2" : "pl-1"}>
                     <h3 className="font-semibold text-neutral-900">{title}</h3>
                     <p className="mt-1 leading-6 text-neutral-700">{description}</p>
                     {title === "Attachment & the Inner Child" && <RelationalHealing />}
                  </li>
               ))}
            </ol>
            <p className="mt-6">
               <Link href="/contact" className="font-semibold text-teal-800 underline underline-offset-4 hover:text-teal-950">
                  Ask us about Body • Spirit • Mind programs and referrals
               </Link>
            </p>
         </section>

         <section className="space-y-4 mt-12">
            <h2 className="text-xl font-semibold text-neutral-900">The Science Behind the Synergy</h2>
            <div>
               <h3 className="text-base font-semibold text-neutral-900">Limbic System</h3>
               <p className="mt-1 text-neutral-700">Breathwork and mindful movement calm emotional reactivity.</p>
            </div>
            <div>
               <h3 className="text-base font-semibold text-neutral-900">Amygdala</h3>
               <p className="mt-1 text-neutral-700">
                  Mindfulness decreases overactivity and improves threat discrimination.
               </p>
            </div>
            <div>
               <h3 className="text-base font-semibold text-neutral-900">Prefrontal Cortex</h3>
               <p className="mt-1 text-neutral-700">
                  Therapy strengthens regulation, perspective, and decision-making.
               </p>
            </div>
            <div>
               <h3 className="text-base font-semibold text-neutral-900">Parasympathetic Nervous System</h3>
               <p className="mt-1 text-neutral-700">
                  Activated through yoga and meditation to restore rest-and-digest balance.
               </p>
            </div>
         </section>
         <div className="rounded-lg border border-neutral-200 overflow-hidden mt-12">
            <Image
               src="/science_behind_synergy.png"
               alt="The Science Behind the Synergy"
               width={1600}
               height={900}
               className="w-full h-auto"
            />
         </div>

         <section className="mt-12 space-y-6">
            <div className="space-y-6">
               <div className="rounded-lg border border-neutral-200 overflow-hidden">
                  <Image
                     src="/cycle.png"
                     alt="Cycle diagram: Body, Spirit, Mind"
                     width={1600}
                     height={900}
                     className="w-full h-auto"
                  />
               </div>
            </div>
         </section>
      </div>
   );
}
