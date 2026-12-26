export default function ResourcesPage() {
   return (
      <div className="mx-auto max-w-3xl px-6 py-16 text-neutral-800">
         <h1 className="text-3xl md:text-4xl font-semibold tracking-tight text-neutral-900 mb-8">Resources</h1>

         <section className="mb-10 rounded-2xl border border-teal-200 bg-teal-50 p-5 sm:p-6" aria-labelledby="book-preview-heading">
            <p className="text-xs font-semibold uppercase tracking-widest text-teal-800">Book preview</p>
            <div className="mt-4 flex flex-col gap-5 sm:flex-row sm:items-start">
               <img src="/bsm-book-front-cover.jpg" alt="The Body Spirit Mind Approach book cover by Pam Sripada" width="120" height="180" className="h-auto w-32 shrink-0 rounded-sm shadow-sm" />
               <div>
                  <h2 id="book-preview-heading" className="text-xl font-semibold text-neutral-950">From Survival to Transformation: Why I Wrote The Body Spirit Mind Approach</h2>
                  <p className="mt-2 leading-7 text-neutral-700">A note from founder Pam Sripada about the philosophy behind her upcoming paperback and the small steps that can help us reconnect with ourselves.</p>
                  <a href="/resources/from-survival-to-transformation" className="mt-4 inline-block font-semibold text-teal-800 underline underline-offset-4">Read the article</a>
               </div>
            </div>
         </section>

         <section className="mb-10">
            <h2 className="text-xl font-semibold text-neutral-900 mb-3">The Body Keeps the Score — Key Points</h2>
            <ol className="list-decimal pl-6 space-y-3 text-neutral-700">
               <li>
                  <strong>How Trauma Affects the Brain and Body</strong> – Trauma imprints the brain and body; traumatic
                  memories can remain fragmented in the amygdala, leading to hypervigilance, flashbacks, and
                  dissociation.
               </li>
               <li>
                  <strong>Trauma and the Nervous System</strong> – Dysregulation of the autonomic nervous system leads
                  to cycles of hyperarousal and hypoarousal with psychological and physical symptoms.
               </li>
               <li>
                  <strong>The Limits of Talk Therapy Alone</strong> – Insight is not sufficient; trauma is stored
                  implicitly and in the body.
               </li>
               <li>
                  <strong>Body-Based Approaches</strong> – Yoga, EMDR, neurofeedback, somatic therapies, and creative
                  expression support reprocessing and regulation.
               </li>
               <li>
                  <strong>Healing Involves Reconnection</strong> – Safety, regulation, and supportive relationships
                  restore agency and connection.
               </li>
            </ol>
         </section>

         <section>
            <h2 className="text-xl font-semibold text-neutral-900 mb-3">Trauma Memories vs. Normal Memories</h2>
            <ul className="list-disc pl-6 space-y-2 text-neutral-700">
               <li>
                  <strong>Normal:</strong> organized in the hippocampus; can be recalled without dysregulation.
               </li>
               <li>
                  <strong>Trauma:</strong> fragmented, sensory-based; amygdala-driven triggers reactivate the body.
               </li>
               <li>
                  <strong>Why Body Spirit Mind Helps:</strong> Yoga reconnects body awareness, meditation calms the
                  amygdala, therapy integrates a coherent narrative.
               </li>
            </ul>
         </section>
      </div>
   );
}
