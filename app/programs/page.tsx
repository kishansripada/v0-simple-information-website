import { Card, CardContent } from "@/components/ui/card";
import Image from "next/image";

export default function ProgramsPage() {
   return (
      <div className="mx-auto max-w-3xl px-6 py-16 text-neutral-800">
         <h1 className="text-3xl md:text-4xl font-semibold tracking-tight text-neutral-900 mb-8">Programs</h1>

         <section className="mt-10">
            <h2 className="text-xl font-semibold text-neutral-900 mb-3">Format &amp; Pricing</h2>
            <p className="text-neutral-700">
               Hybrid: in-person and online. Sliding scale available. Insurance billing supported where applicable.
            </p>
         </section>

         <section className="mt-10">
            <div className="rounded-lg border border-neutral-200 overflow-hidden">
               <Image
                  src="/products_services.png"
                  alt="Our Products and Services"
                  width={1600}
                  height={900}
                  className="w-full h-auto"
               />
            </div>
         </section>
      </div>
   );
}
