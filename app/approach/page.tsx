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

            <h2 id="bsm-modules-title" className="mt-8 text-xl font-semibold text-neutral-900">
               Explore the 12 Modules
            </h2>
            <p className="mt-3 leading-7 text-neutral-700">The modules build from grounding and self-awareness toward relationships, identity, and lasting habits. Each offers a way to connect what you notice in a session with what happens in daily life.</p>
            <ol aria-labelledby="bsm-modules-title" className="mt-4 grid list-decimal gap-x-10 gap-y-4 pl-6 marker:font-semibold sm:grid-cols-2">
               {modules.map(({ title, description }) => (
                  <li key={title} className="pl-1">
                     <h3 className="font-semibold text-neutral-900">{title}</h3>
                     <p className="mt-1 leading-6 text-neutral-700">{description}</p>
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
