export default function ContactPage() {
   return (
      <main className="mx-auto max-w-3xl px-6 py-14 text-neutral-800">
         <h1 className="text-4xl font-semibold tracking-tight text-neutral-950">Contact</h1>
         <p className="mt-4 max-w-xl leading-7 text-neutral-700">
            Ask about Body • Spirit • Mind programs, availability, or working together.
         </p>
         <div className="mt-8 space-y-4 rounded-2xl border border-neutral-200 bg-neutral-50 p-5 sm:p-7">
            <p><strong>Email:</strong>{" "}
               <a className="break-words font-medium text-teal-800 underline underline-offset-4" href="mailto:praj@bodyspiritmind.world">
                  praj@bodyspiritmind.world
               </a>
            </p>
            <p><strong>Phone:</strong>{" "}
               <a className="font-medium text-teal-800 underline underline-offset-4" href="tel:+17345318812">734-531-8812</a>
            </p>
            <p><strong>Address:</strong> 206 S. Main St., Suite 201, Ann Arbor, MI 48104</p>
         </div>
         <p className="mt-5 text-sm leading-6 text-neutral-700">
            Please don’t include medical records or other sensitive health information in your first email.
         </p>
      </main>
   );
}
