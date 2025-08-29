import Image from "next/image";

export default function ContactPage() {
   return (
      <div className="mx-auto max-w-3xl px-6 py-16 text-neutral-800">
         <h1 className="text-3xl md:text-4xl font-semibold tracking-tight text-neutral-900 mb-8">Contact</h1>

         <div className="rounded-lg border border-neutral-200 overflow-hidden mb-8">
            <Image
               src="/contact.jpeg"
               alt="Body Spirit Mind contact"
               width={1600}
               height={900}
               className="w-full h-auto"
            />
         </div>

         <div className="space-y-2 text-neutral-700">
            <div>
               <span className="font-medium text-neutral-900">Address:</span> 206 S. Main St., Suite 201, Ann Arbor, MI
               48104
            </div>
            <div>
               <span className="font-medium text-neutral-900">Phone:</span> 734-531-8812
            </div>
            <div>
               <span className="font-medium text-neutral-900">Email:</span>{" "}
               <a className="text-blue-600 hover:underline" href="mailto:info@bodyspiritmind.world">
                  info@bodyspiritmind.world
               </a>
            </div>
         </div>
      </div>
   );
}
