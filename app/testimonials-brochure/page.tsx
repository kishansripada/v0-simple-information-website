import Image from "next/image";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

export default function TestimonialsBrochurePage() {
   return (
      <div className="min-h-screen bg-white text-neutral-800 antialiased">
         <main className="mx-auto max-w-3xl px-6 py-16">
            <header className="mb-6">
               <h1 className="text-3xl md:text-4xl font-semibold tracking-tight text-neutral-900">
                  Testimonials / Brochure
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

            <div className="mb-10">
               <Card className="bg-neutral-50 border-neutral-200 shadow-sm">
                  <CardContent className="pt-6">
                     <figure className="flex flex-col gap-4">
                        <blockquote className="text-lg italic leading-relaxed text-neutral-800">
                           &ldquo;I cannot recommend Pam enough. I’ve had major trauma and had tried several therapists
                           in the span of 6 years. She helps with childhood trauma, relational trauma, addiction, grief,
                           depression, anxiety, and so much more. In a short time, I was able to get to the root to
                           heal, feel at ease, confident, myself, and going after what I love. She is incredible.&rdquo;
                        </blockquote>
                        <figcaption className="self-end text-base font-semibold text-neutral-900">— Amber O</figcaption>
                     </figure>
                  </CardContent>
               </Card>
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

            <section className="space-y-4">
               <h2 className="text-xl font-semibold tracking-tight text-neutral-900">Participant Testimonial</h2>
               <figure className="rounded-lg border border-neutral-200 bg-neutral-50 p-6">
                  <blockquote className="italic text-neutral-800">
                     “The IOP program was the essential next step after rehab.
                     <br />
                     <br />
                     It helped me understand the deeper components of long-term sobriety—self-care, structure, trauma
                     healing, inner child work, nervous system regulation, yoga, meditation, boundaries, attachment
                     styles, and healthy support.
                     <br />
                     <br />
                     It gave me the tools I needed to stay sober and connected.”
                  </blockquote>
                  <figcaption className="mt-3 text-sm text-neutral-600">— Rebecca F.</figcaption>
               </figure>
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
                  We are currently accepting new referrals for upcoming cohorts.
               </p>
               <p className="leading-7 text-neutral-700">Refer a client or join the next group:</p>
               <div className="rounded-lg border border-neutral-200 bg-neutral-50 p-4">
                  <p className="text-neutral-800">
                     📧{" "}
                     <a href="mailto:trustingkonnections@gmail.com" className="text-blue-600 hover:underline">
                        trustingkonnections@gmail.com
                     </a>
                  </p>
                  <p className="text-neutral-800">📞 (313) 697-7999</p>
               </div>
            </section>
         </main>
      </div>
   );
}
