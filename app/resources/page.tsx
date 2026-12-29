const digitalProducts = [
   {
      title: "BSM New Year Reset",
      subtitle: "Reflect, Release & Renew | 2027",
      pages: 11,
      description: "Reflect on the year behind you, rediscover what matters, and set realistic Body, Spirit and Mind intentions. Includes 28 journal prompts, a reusable weekly tracker and 12 conversation cards.",
      cover: "/digital-products/new-year-reset-cover.webp",
      sample: "/digital-products/new-year-reset-sample.pdf",
      href: "https://payhip.com/b/9O3qe",
   },
   {
      title: "My Next-Step Roadmap",
      subtitle: "Small steps for everyday life",
      pages: 6,
      description: "When motivation is low or getting started feels difficult, choose one achievable goal, make a backup plan, and review what helps. Includes a filled-in example and a reusable weekly check-in.",
      cover: "/digital-products/roadmap-cover.webp",
      sample: "/digital-products/roadmap-sample.pdf",
      href: "https://payhip.com/b/Ez0yS",
   },
   {
      title: "Coping with the Holidays",
      subtitle: "Make room for what you feel",
      pages: 8,
      description: "Support for navigating holiday expectations, family gatherings, loss and changing traditions. Includes reflection prompts, boundary phrases, a gathering plan and a reusable holiday planner.",
      cover: "/digital-products/holiday-cover.webp",
      sample: "/digital-products/holiday-sample.pdf",
      href: "https://payhip.com/b/hXyKY",
   },
];

export default function ResourcesPage() {
   return (
      <div className="mx-auto max-w-3xl px-6 py-16 text-neutral-800">
         <h1 className="text-3xl md:text-4xl font-semibold tracking-tight text-neutral-900 mb-8">Resources</h1>

         <p className="mb-6 text-sm text-neutral-600">
            <a className="font-semibold text-teal-800 underline underline-offset-4" href="#digital-products">Explore worksheets &amp; digital products</a>
         </p>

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

         <section id="digital-products" className="mb-12 scroll-mt-6" aria-labelledby="digital-products-heading">
            <p className="text-xs font-semibold uppercase tracking-widest text-teal-800">Body Spirit Mind printables</p>
            <h2 id="digital-products-heading" className="mt-2 text-2xl font-semibold tracking-tight text-neutral-900">Worksheets &amp; Digital Products</h2>
            <p className="mt-2 text-neutral-700 leading-7">
               Practical tools for reflection, personal growth and small, meaningful changes. Choose a workbook that fits your life, or try a free sample before purchasing.
            </p>
            <div className="mt-6 grid gap-4">
               {digitalProducts.map((product) => (
                  <article key={product.title} className="flex flex-col gap-4 rounded-2xl border border-neutral-200 bg-white p-5 shadow-sm sm:flex-row sm:items-start sm:gap-5">
                     <img src={product.cover} alt={product.title + " workbook cover"} width="580" height="750" loading="lazy" className="mx-auto h-auto w-36 shrink-0 rounded border border-neutral-200 bg-neutral-50 object-contain sm:mx-0" />
                     <div className="min-w-0 flex-1">
                        <p className="text-xs font-semibold uppercase tracking-wide text-teal-800">{product.subtitle}</p>
                        <h3 className="mt-1 text-xl font-semibold text-neutral-950">{product.title}</h3>
                        <p className="mt-2 text-sm leading-6 text-neutral-700">{product.description}</p>
                        <p className="mt-3 text-sm font-medium text-neutral-800"><span className="text-xl font-semibold text-neutral-950">$9</span> <span className="text-neutral-600"> • {product.pages}-page printable PDF</span></p>
                        <div className="mt-4 flex flex-wrap items-center gap-3">
                           <a href={product.href} referrerPolicy="no-referrer" aria-label={"Buy " + product.title + " on Payhip for $9"} className="inline-flex min-h-11 items-center justify-center rounded-lg bg-teal-800 px-5 py-2.5 text-sm font-semibold text-white hover:bg-teal-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-800">Buy now on Payhip</a>
                           <a href={product.sample} download aria-label={"Download free sample of " + product.title} className="inline-flex min-h-11 items-center justify-center rounded-lg border border-teal-200 px-4 py-2.5 text-sm font-semibold text-teal-800 hover:bg-teal-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-800">Free sample (PDF)</a>
                        </div>
                     </div>
                  </article>
               ))}
            </div>
            <p className="mt-4 text-sm leading-6 text-neutral-600">Digital downloads only; no physical item is shipped. Purchases are completed securely through Payhip. For personal reflection and education, not a substitute for individualized mental health care.</p>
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
