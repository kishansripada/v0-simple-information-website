export default function FAQPage() {
   return (
      <div className="mx-auto max-w-3xl px-6 py-16 text-neutral-800">
         <h1 className="text-3xl md:text-4xl font-semibold tracking-tight text-neutral-900 mb-8">FAQ</h1>
         <div className="space-y-6">
            <div>
               <h2 className="text-base font-semibold text-neutral-900">What makes Body Spirit Mind different?</h2>
               <p className="mt-1 text-neutral-700">
                  A sequenced, integrated model combining yoga, meditation, and psychotherapy for whole-person healing.
               </p>
            </div>
            <div>
               <h2 className="text-base font-semibold text-neutral-900">Who is the program for?</h2>
               <p className="mt-1 text-neutral-700">
                  Adults seeking holistic, trauma-informed care for stress, anxiety, depression, and recovery support.
               </p>
            </div>
            <div>
               <h2 className="text-base font-semibold text-neutral-900">Do you accept insurance?</h2>
               <p className="mt-1 text-neutral-700">
                  Insurance billing is supported for psychotherapy sessions where applicable. Sliding scale is
                  available.
               </p>
            </div>
            <div>
               <h2 className="text-base font-semibold text-neutral-900">How should I prepare?</h2>
               <p className="mt-1 text-neutral-700">
                  Wear comfortable clothing and arrive a few minutes early to settle. We provide mats and props.
               </p>
            </div>
         </div>
      </div>
   );
}
