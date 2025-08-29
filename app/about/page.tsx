import Image from "next/image";

export default function AboutPage() {
   return (
      <div className="mx-auto max-w-3xl px-6 py-16 text-neutral-800">
         <h1 className="text-3xl md:text-4xl font-semibold tracking-tight text-neutral-900 mb-8">About Us</h1>

         <section className="space-y-3 mb-12">
            <h2 className="text-xl font-semibold text-neutral-900">Vision</h2>
            <p className="leading-7 text-neutral-700">
               Body Spirit Mind envisions a world where healing is holistic, accessible, and transformative — where
               individuals can reset their nervous systems, release repressed emotions, and rediscover inner balance
               through the synergy of body-based movement, mindful meditation, and compassionate psychotherapy.
            </p>
         </section>

         <section className="space-y-6 mb-12">
            <div>
               <h3 className="text-base font-semibold text-neutral-900">Integrated Healing</h3>
               <p className="mt-1 text-neutral-700">
                  Trauma and emotional pain are addressed through embodied practices that reconnect mind and body. Each
                  session blends yoga postures, meditative awareness, and therapeutic dialogue to unlock stored emotions
                  and promote lasting change.
               </p>
            </div>
            <div>
               <h3 className="text-base font-semibold text-neutral-900">Safety &amp; Empowerment</h3>
               <p className="mt-1 text-neutral-700">
                  Clients experience a safe, supportive environment to process memories, regulate emotions, and build
                  resilience — honoring each person’s pace, strengths, and vulnerabilities.
               </p>
            </div>
            <div>
               <h3 className="text-base font-semibold text-neutral-900">Whole-Person Transformation</h3>
               <p className="mt-1 text-neutral-700">
                  Beyond symptom reduction, we cultivate self-acceptance, spiritual growth, and renewed vitality with
                  practical tools for daily life: mindfulness practices, embodied awareness, and healthier patterns of
                  thought and relationship.
               </p>
            </div>
            <div>
               <h3 className="text-base font-semibold text-neutral-900">Community of Healing</h3>
               <p className="mt-1 text-neutral-700">
                  More than a program — a community of belonging and shared strength. Collaboration with other
                  practitioners ensures comprehensive care.
               </p>
            </div>
         </section>

         <section className="space-y-3 mb-12">
            <h2 className="text-xl font-semibold text-neutral-900">Mission</h2>
            <p className="leading-7 text-neutral-700">
               To integrate evidence-based psychotherapy, mindfulness meditation, and restorative yoga in a structured
               sequence that maximizes mental clarity, emotional regulation, and physical well-being.
            </p>
         </section>

         <section className="space-y-6">
            <div>
               <h3 className="text-base font-semibold text-neutral-900">Evidence-Based Foundation</h3>
               <p className="mt-1 text-neutral-700">
                  Interventions are grounded in research and tailored to each participant, blending psychotherapy with
                  mindfulness and movement to address cognitive patterns and embodied experience.
               </p>
            </div>
            <div>
               <h3 className="text-base font-semibold text-neutral-900">Mind–Body Synergy</h3>
               <p className="mt-1 text-neutral-700">
                  Yoga releases stored tension, meditation cultivates presence, and psychotherapy integrates insight —
                  enabling safe processing of repressed emotions while restoring nervous system balance.
               </p>
            </div>
            <div>
               <h3 className="text-base font-semibold text-neutral-900">Personalized Healing Pathways</h3>
               <p className="mt-1 text-neutral-700">
                  Each participant develops a customized sequence linking therapeutic goals with specific poses,
                  meditation techniques, and strategies — honoring individual pacing in and beyond session.
               </p>
            </div>
            <div>
               <h3 className="text-base font-semibold text-neutral-900">Long-Term Resilience &amp; Growth</h3>
               <p className="mt-1 text-neutral-700">
                  We equip lifelong skills for stress management, healthy boundaries, and self-acceptance, aiming for
                  sustained transformation of body, mind, and spirit.
               </p>
            </div>
         </section>

         <section className="mt-12 space-y-6">
            <div className="rounded-lg border border-neutral-200 overflow-hidden">
               <Image src="/traction.png" alt="Traction" width={1600} height={900} className="w-full h-auto" />
            </div>
            <div className="rounded-lg border border-neutral-200 overflow-hidden">
               <Image
                  src="/businesses_model.png"
                  alt="Business Model"
                  width={1600}
                  height={900}
                  className="w-full h-auto"
               />
            </div>
         </section>
      </div>
   );
}
