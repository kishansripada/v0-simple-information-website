import Image from "next/image";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

export default function BrochurePage() {
   return (
      <div className="min-h-screen bg-white text-neutral-800 antialiased">
         <main className="mx-auto max-w-3xl px-6 py-16">
            <header className="mb-6">
               <h1 className="text-3xl md:text-4xl font-semibold tracking-tight text-neutral-900">
                  IOP Brochure
               </h1>
               <p className="mt-2 text-neutral-600">Trusting Konnections — Intensive Outpatient Program (IOP)</p>
            </header>

            <div className="mb-10 flex items-center gap-6">
               <Image
                  src={"/trusting%20konn.png"}
                  alt="Trusting Konnections logo"
                  width={320}
                  height={90}
                  className="h-14 w-auto md:h-16"
                  priority
               />
               <Image
                  src={"/bsm%20logo.png"}
                  alt="Body Spirit Mind emblem"
                  width={120}
                  height={120}
                  className="h-16 w-auto md:h-20"
               />
            </div>

            <section className="space-y-6">
               <h2 className="text-xl font-semibold tracking-tight text-neutral-900">
                  Welcome to Trusting Konnections
               </h2>
               <p className="leading-7 text-neutral-700">
                  Our Intensive Outpatient Program (IOP) supports adults seeking healing from trauma, emotional
                  dysregulation, substance use, and life instability.
               </p>
               <p className="leading-7 text-neutral-700">
                  We combine psychotherapy, mindfulness, yoga, and nervous-system based healing to create a powerful,
                  integrative approach to recovery.
               </p>
            </section>

            <Separator className="my-10" />

            <section className="space-y-6">
               <h2 className="text-xl font-semibold tracking-tight text-neutral-900">Why Our IOP Works</h2>
               <p className="leading-7 text-neutral-700">
                  Healing requires more than stopping a behavior — it requires understanding why it began, how trauma
                  shaped patterns, and how to build a life that supports long-term stability.
               </p>

               <div className="space-y-4">
                  <Card>
                     <CardHeader className="text-base font-semibold text-neutral-900">
                        ✔ Trauma-Informed Therapy
                     </CardHeader>
                     <CardContent className="text-neutral-700">
                        Understanding how past experiences influence emotions, behaviors, and relationships.
                     </CardContent>
                  </Card>
                  <Card>
                     <CardHeader className="text-base font-semibold text-neutral-900">
                        ✔ Nervous System Regulation
                     </CardHeader>
                     <CardContent className="text-neutral-700">
                        Polyvagal-based grounding, breathwork, mindfulness &amp; somatic practices.
                     </CardContent>
                  </Card>
                  <Card>
                     <CardHeader className="text-base font-semibold text-neutral-900">
                        ✔ Yoga &amp; Meditation
                     </CardHeader>
                     <CardContent className="text-neutral-700">
                        Gentle movement, stillness, and inner connection.
                     </CardContent>
                  </Card>
                  <Card>
                     <CardHeader className="text-base font-semibold text-neutral-900">
                        ✔ Healthy Attachment &amp; Boundaries
                     </CardHeader>
                     <CardContent className="text-neutral-700">
                        Re-learning safe relationships, communication skills, and self-protection.
                     </CardContent>
                  </Card>
                  <Card>
                     <CardHeader className="text-base font-semibold text-neutral-900">✔ Lifestyle Balance</CardHeader>
                     <CardContent className="text-neutral-700">
                        Sleep hygiene, nutrition, routines, and healthy daily rhythms.
                     </CardContent>
                  </Card>
               </div>
            </section>

            <Separator className="my-10" />

            <section className="space-y-4">
               <h2 className="text-xl font-semibold tracking-tight text-neutral-900">Program Structure</h2>
               <ul className="list-disc pl-5 space-y-1 text-neutral-700">
                  <li>10-Week Intensive Outpatient Group</li>
                  <li>3 sessions per week</li>
                  <li>Closed cohort (same group all 10 weeks)</li>
                  <li>Workbook, handouts, journaling, &amp; psychoeducation</li>
                  <li>Yoga or somatic grounding integrated into each session</li>
                  <li>Facilitator: Pam Sripada, LMSW, CAADC</li>
               </ul>
            </section>

            <Separator className="my-10" />

            <section className="space-y-4">
               <h2 className="text-xl font-semibold tracking-tight text-neutral-900">What Participants Learn</h2>
               <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <Card>
                     <CardContent className="text-neutral-700">Understanding emotional triggers</CardContent>
                  </Card>
                  <Card>
                     <CardContent className="text-neutral-700">Nervous system awareness</CardContent>
                  </Card>
                  <Card>
                     <CardContent className="text-neutral-700">Boundary setting</CardContent>
                  </Card>
                  <Card>
                     <CardContent className="text-neutral-700">Anger regulation</CardContent>
                  </Card>
                  <Card>
                     <CardContent className="text-neutral-700">Inner child + core belief work</CardContent>
                  </Card>
                  <Card>
                     <CardContent className="text-neutral-700">Trauma-responsive self-care</CardContent>
                  </Card>
                  <Card>
                     <CardContent className="text-neutral-700">Relapse-prevention fundamentals</CardContent>
                  </Card>
                  <Card>
                     <CardContent className="text-neutral-700">Strengthening routines &amp; structure</CardContent>
                  </Card>
                  <Card className="md:col-span-2">
                     <CardContent className="text-neutral-700">
                        Developing healthy connection &amp; community
                     </CardContent>
                  </Card>
               </div>
            </section>

            <Separator className="my-10" />

            <section aria-labelledby="strength-story-title" className="rounded-2xl border border-teal-200 bg-teal-50/60 p-5 sm:p-7">
               <h2 id="strength-story-title" className="text-xl font-semibold tracking-tight text-neutral-950">
                  Your Recovery Is a Strength Story
               </h2>
               <p className="mt-2 leading-6 text-neutral-700">
                  The IOP makes room to understand what helped you get through hard times, practice new skills, and
                  reconnect with what matters to you. These themes can overlap and come up more than once.
               </p>
               <ol className="mt-5 grid list-none gap-3 p-0 sm:grid-cols-3">
                  <li className="rounded-xl border border-orange-200 bg-orange-50 p-4">
                     <p className="font-semibold text-orange-950">Survival</p>
                     <p className="mt-1 text-sm leading-6 text-neutral-700">Recognize what you endured and how you learned to get through it.</p>
                  </li>
                  <li className="rounded-xl border border-teal-200 bg-white p-4">
                     <p className="font-semibold text-teal-950">Rebuilding</p>
                     <p className="mt-1 text-sm leading-6 text-neutral-700">Practice grounding, notice patterns, and build reliable support.</p>
                  </li>
                  <li className="rounded-xl border border-violet-200 bg-violet-50 p-4">
                     <p className="font-semibold text-violet-950">Growth</p>
                     <p className="mt-1 text-sm leading-6 text-neutral-700">Reconnect with your values, relationships, and interests as you decide what comes next.</p>
                  </li>
               </ol>
            </section>

            <Separator className="my-10" />

            <section className="space-y-4">
               <h2 className="text-xl font-semibold tracking-tight text-neutral-900">
                  Pilot Program Outcomes (Nov 2025)
               </h2>
               <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <Card>
                     <CardHeader className="text-sm font-medium text-neutral-900">7 enrolled / 5 completed</CardHeader>
                  </Card>
                  <Card>
                     <CardHeader className="text-sm font-medium text-neutral-900">80% average attendance</CardHeader>
                  </Card>
                  <Card>
                     <CardHeader className="text-sm font-medium text-neutral-900">
                        100% improved emotional awareness
                     </CardHeader>
                  </Card>
                  <Card>
                     <CardHeader className="text-sm font-medium text-neutral-900">
                        100% learned to identify triggers
                     </CardHeader>
                  </Card>
                  <Card>
                     <CardHeader className="text-sm font-medium text-neutral-900">
                        100% used grounding &amp; breathwork independently
                     </CardHeader>
                  </Card>
                  <Card>
                     <CardHeader className="text-sm font-medium text-neutral-900">
                        80% improved anger &amp; impulse control
                     </CardHeader>
                  </Card>
                  <Card className="md:col-span-2">
                     <CardHeader className="text-sm font-medium text-neutral-900">
                        100% increased hope, clarity &amp; motivation
                     </CardHeader>
                  </Card>
               </div>
            </section>

            <Separator className="my-10" />

            <section className="space-y-4">
               <h2 className="text-xl font-semibold tracking-tight text-neutral-900">Next Steps</h2>
               <p className="leading-7 text-neutral-700">
                  We’re accepting referrals for the cohort starting Monday, January 11, 2027. Contact us for eligibility and secure referral instructions.
               </p>
               <a href="/contact" className="inline-block rounded-lg bg-teal-800 px-4 py-3 font-semibold text-white hover:bg-teal-900">
                  Contact us about the IOP
               </a>
            </section>
         </main>
      </div>
   );
}
