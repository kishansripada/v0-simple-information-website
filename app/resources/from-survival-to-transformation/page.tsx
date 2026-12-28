import type { Metadata } from "next";
import Image from "next/image";

const title = "From Survival to Transformation: Why I Wrote The Body Spirit Mind Approach";
const searchTitle = "From Survival to Transformation | Body Spirit Mind Book";
const description =
   "Pam Sripada introduces The Body Spirit Mind Approach, a book about trauma, nervous system regulation, self-compassion, identity and meaningful personal growth.";
const url = "https://www.bodyspiritmind.com/resources/from-survival-to-transformation";
const socialImage = "https://www.bodyspiritmind.com/bsm-book-social-preview.jpg";
const coverImage = "https://www.bodyspiritmind.com/bsm-book-front-cover.jpg";

export const metadata: Metadata = {
   title: searchTitle,
   description,
   authors: [{ name: "Pam Sripada", url: "https://www.bodyspiritmind.com/founder" }],
   alternates: { canonical: url },
   openGraph: {
      title: searchTitle,
      description,
      type: "article",
      url,
      siteName: "Body Spirit Mind",
      publishedTime: "2026-12-26",
      authors: ["https://www.bodyspiritmind.com/founder"],
      images: [{ url: socialImage, width: 1200, height: 630, alt: "From Survival to Transformation: book preview by Pam Sripada, with the original Body Spirit Mind cover" }],
   },
   twitter: {
      card: "summary_large_image",
      title: searchTitle,
      description,
      images: [socialImage],
   },
};

const articleSchema = {
   "@context": "https://schema.org",
   "@type": "BlogPosting",
   headline: title,
   description,
   mainEntityOfPage: { "@type": "WebPage", "@id": url },
   url,
   image: [socialImage, coverImage],
   datePublished: "2026-12-26",
   author: { "@type": "Person", name: "Pam Sripada", url: "https://www.bodyspiritmind.com/founder" },
   publisher: { "@type": "Organization", name: "Body Spirit Mind", url: "https://www.bodyspiritmind.com/" },
   inLanguage: "en",
   about: {
      "@type": "Book",
      name: "The Body Spirit Mind Approach: From Survival to Transformation",
      author: { "@type": "Person", name: "Pam Sripada" },
      image: coverImage,
   },
};

export default function BookIntroductionPage() {
   return (
      <main className="mx-auto max-w-3xl px-6 pb-16 pt-8 text-neutral-800 sm:pt-14">
         <a href="/resources" className="inline-block text-sm font-semibold text-teal-800 underline underline-offset-4">← Resources</a>
         <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema).replace(/</g, "\\u003c") }} />
         <article className="mt-8">
            <header>
               <p className="text-xs font-semibold uppercase tracking-widest text-teal-800">A note from the founder · Book preview</p>
               <h1 className="mt-3 text-3xl font-semibold leading-tight tracking-tight text-neutral-950 sm:text-4xl">{title}</h1>
               <p className="mt-4 text-sm text-neutral-600">By Pam Sripada, LMSW/MBA, CAADC, EMDR-C</p>
            </header>
            <figure className="my-8 flex flex-col items-center gap-3 rounded-2xl border border-neutral-200 bg-neutral-50 p-5 sm:p-8">
               <Image
                  src="/bsm-book-front-cover.jpg"
                  alt="Front cover of The Body Spirit Mind Approach: From Survival to Transformation by Pam Sripada"
                  width={900}
                  height={1350}
                  priority
                  className="h-auto w-full max-w-xs rounded-sm shadow-md"
               />
               <figcaption className="text-center text-sm text-neutral-600">The Body Spirit Mind Approach: From Survival to Transformation</figcaption>
            </figure>
            <div className="space-y-5 text-base leading-8 text-neutral-700 sm:text-lg">
               <p>Throughout my years in private practice, I have often wondered what it takes for an individual to move beyond simply surviving and begin living a life that feels fulfilling.</p>
               <p>Many of us have spent years learning how to manage responsibilities, overcome adversity, meet the expectations of others, and keep going, regardless of how we feel inside. We become so accustomed to functioning this way that we may not recognize how disconnected we have become from ourselves.</p>
               <p className="font-semibold text-teal-900">But surviving and living are two very different experiences.</p>
               <p>I developed the Body Spirit Mind approach out of my clinical experience, my own life experiences, the lessons I have learned from my clients, and the wisdom of influential psychological and spiritual authors and leaders. I wanted to bring these ideas together in a way that people could understand and apply to their everyday lives.</p>

               <h2 className="pt-4 text-2xl font-semibold tracking-tight text-neutral-950">Healing involves the whole person</h2>
               <div className="grid gap-3 sm:grid-cols-3">
                  <section className="rounded-xl border border-orange-200 bg-orange-50 p-4">
                     <h3 className="font-semibold text-neutral-950">Body</h3>
                     <p className="mt-2 text-sm leading-6">Reconnecting with our physical needs through movement, nourishment, sleep, rest and awareness of how we experience stress.</p>
                  </section>
                  <section className="rounded-xl border border-teal-200 bg-teal-50 p-4">
                     <h3 className="font-semibold text-neutral-950">Spirit</h3>
                     <p className="mt-2 text-sm leading-6">Looking within, creating space for stillness, exploring our values, nurturing creativity and finding meaning and connection.</p>
                  </section>
                  <section className="rounded-xl border border-violet-200 bg-violet-50 p-4">
                     <h3 className="font-semibold text-neutral-950">Mind</h3>
                     <p className="mt-2 text-sm leading-6">Understanding our beliefs, emotional patterns, relationships and the narratives we have developed about who we are.</p>
                  </section>
               </div>
               <p>Each of these areas influences the others. The intention is not to achieve perfect balance, but to gradually create a balance that works within our own lives.</p>

               <h2 className="pt-4 text-2xl font-semibold tracking-tight text-neutral-950">It is never too late to develop who we are</h2>
               <p>One concept I feel particularly passionate about is identity reconstruction. There may be parts of ourselves that never had the opportunity to develop because we were too busy surviving, caring for others, or responding to circumstances beyond our control.</p>
               <p>Those parts of ourselves can still be explored and developed today. We can discover new interests, create meaningful relationships, change old patterns and reconnect with our sense of purpose.</p>
               <p>And we do not have to do everything at once. I often encourage people to start with small, achievable and sustainable goals. A short walk, a moment of reflection, a creative activity or one meaningful conversation may be a starting point.</p>

               <h2 className="pt-4 text-2xl font-semibold tracking-tight text-neutral-950">Introducing my new book</h2>
               <p><em>The Body Spirit Mind Approach: From Survival to Transformation</em> brings together these ideas across twelve accessible chapters, exploring the nervous system, trauma, attachment, core beliefs, relationships, self-compassion, identity, spirituality and personal growth. It concludes with a fictional story illustrating how these principles might be integrated into everyday life.</p>
               <p>My hope is that this book encourages you to become curious about yourself, understand the patterns that have shaped you, and recognize that your past does not have to define the rest of your life.</p>
               <p>As we approach a new year, perhaps the most meaningful intention is not to become someone different, but to discover more of who we have the potential to become.</p>
               <blockquote className="rounded-xl border-l-4 border-teal-700 bg-teal-50 px-5 py-4 font-semibold text-teal-950">
                  Begin where you are. Choose something that matters. Take one small, achievable and sustainable step.
               </blockquote>
               <p className="text-sm font-medium text-teal-800">Body Spirit Mind · Regulate • Connect • Transform</p>
               <p className="rounded-xl bg-neutral-100 p-4 text-sm leading-6 text-neutral-700">More information about the paperback will be shared after the final print review.</p>
            </div>
         </article>
      </main>
   );
}
