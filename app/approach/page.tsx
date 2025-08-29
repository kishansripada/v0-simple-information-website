import Image from "next/image";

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

         <section className="space-y-4">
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

         <section className="mt-12 space-y-6">
            <div className="space-y-6">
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
               <div className="rounded-lg border border-neutral-200 overflow-hidden">
                  <Image
                     src="/cycle.png"
                     alt="Cycle diagram: Body, Spirit, Mind"
                     width={1600}
                     height={900}
                     className="w-full h-auto"
                  />
               </div>
               <div className="rounded-lg border border-neutral-200 overflow-hidden">
                  <Image
                     src="/science_behind_synergy.png"
                     alt="The Science Behind the Synergy"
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
