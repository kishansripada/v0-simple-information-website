export default function HomePage() {
  return (
    <div className="min-h-screen bg-white">
      <section className="py-16 px-8 max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-4 text-gray-900">Body Spirit Mind</h1>
        <p className="text-lg text-gray-600 mb-2">Body • Spirit • Mind</p>
        <p className="text-xl font-medium mb-8 text-gray-800">
          "The First Fully Integrated Healing Intervention — Coming Soon"
        </p>
      </section>

      <section className="py-12 px-8 max-w-4xl mx-auto">
        <h2 className="text-2xl font-semibold mb-6 text-gray-900">Founder</h2>
        <p className="text-base leading-relaxed text-gray-700">
          As a licensed psychotherapist with extensive training in trauma healing, yoga, and mind-body integration, I
          created Body Spirit Mind to unify evidence-based modalities under one healing roof. My passion is helping
          others experience sustainable transformation by treating the whole person—not just symptoms.
        </p>
      </section>

      <section className="py-12 px-8 max-w-4xl mx-auto border-t border-gray-200">
        <h2 className="text-2xl font-semibold mb-6 text-gray-900">Meet the Team</h2>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="p-4 bg-gray-50 rounded">
            <p className="font-medium text-gray-900">MSW, Trauma-Informed Therapist</p>
          </div>
          <div className="p-4 bg-gray-50 rounded">
            <p className="font-medium text-gray-900">Certified Yoga Instructor</p>
          </div>
          <div className="p-4 bg-gray-50 rounded">
            <p className="font-medium text-gray-900">Peer Recovery Coach</p>
          </div>
          <div className="p-4 bg-gray-50 rounded">
            <p className="font-medium text-gray-900">Case Manager & Advocate</p>
          </div>
        </div>
      </section>

      <section className="py-12 px-8 max-w-4xl mx-auto border-t border-gray-200">
        <h2 className="text-2xl font-semibold mb-8 text-gray-900">Our Offerings</h2>
        <div className="space-y-8">
          <div>
            <h3 className="text-lg font-medium mb-2 text-gray-900">Working Professional Program</h3>
            <p className="text-sm text-gray-600 mb-2">9–12 hours/week</p>
            <ul className="space-y-1 text-gray-700 ml-4">
              <li>• Designed for working clients</li>
              <li>• Includes therapy, yoga, mindfulness, group support</li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-medium mb-2 text-gray-900">Intensive Outpatient Program</h3>
            <p className="text-sm text-gray-600 mb-2">Graduated Schedule</p>
            <ul className="space-y-1 text-gray-700 ml-4">
              <li>• Weeks 1–10: 12 hrs/week</li>
              <li>• Weeks 11–15: 9 hrs/week</li>
              <li>• Weeks 16–20: 6 hrs/week</li>
              <li>• Ideal for transition from stabilization to growth</li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-medium mb-2 text-gray-900">Long-term Healing Program</h3>
            <p className="text-sm text-gray-600 mb-2">12 hrs/week</p>
            <ul className="space-y-1 text-gray-700 ml-4">
              <li>• 12 months duration</li>
              <li>• Designed for long-term trauma healing and relapse prevention</li>
              <li>• In-person format</li>
              <li>• Complete nervous system reset in serene setting</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="py-12 px-8 max-w-4xl mx-auto border-t border-gray-200">
        <h2 className="text-2xl font-semibold mb-6 text-gray-900">Why Our Model Works</h2>
        <p className="text-base mb-8 text-gray-700">
          Traditional treatments isolate symptoms and ignore integration. Body Spirit Mind treats the full nervous
          system and emotional root causes through sequenced healing.
        </p>

        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <div className="text-center p-4 bg-gray-50 rounded">
            <div className="text-2xl font-bold text-red-600 mb-2">73%</div>
            <p className="text-sm text-gray-600">relapse within a year in siloed models (NIDA)</p>
          </div>
          <div className="text-center p-4 bg-gray-50 rounded">
            <div className="text-2xl font-bold text-blue-600 mb-2">45%</div>
            <p className="text-sm text-gray-600">reduction in ER visits with integrated models</p>
          </div>
          <div className="text-center p-4 bg-gray-50 rounded">
            <div className="text-2xl font-bold text-blue-600 mb-2">38%</div>
            <p className="text-sm text-gray-600">improvement in emotion regulation with Yoga + CBT</p>
          </div>
        </div>

        <div className="text-center mb-8">
          <p className="text-base font-medium text-gray-800">
            Movement (Yoga) → Stillness (Meditation) → Insight (Therapy) → Life Re-integration
          </p>
        </div>

        <div className="space-y-4">
          <div className="p-4 bg-gray-50 rounded">
            <p className="italic text-gray-700">
              "This changed everything. For the first time, I felt all of me was healing."
            </p>
          </div>
          <div className="p-4 bg-gray-50 rounded">
            <p className="italic text-gray-700">
              "I wish this model existed 10 years ago. I'd have saved years of pain."
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 px-8 max-w-4xl mx-auto border-t border-gray-200">
        <h2 className="text-2xl font-semibold mb-6 text-gray-900">Get In Touch</h2>
        <p className="text-base text-gray-700">
          Email:{" "}
          <a href="mailto:info@bodyspiritmind.com" className="text-blue-600 hover:underline">
            info@bodyspiritmind.com
          </a>
        </p>
      </section>

      <footer className="py-8 px-8 border-t border-gray-200 bg-gray-50">
        <div className="max-w-4xl mx-auto text-center text-sm text-gray-600">
          <p>© 2025 Body Spirit Mind. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}
