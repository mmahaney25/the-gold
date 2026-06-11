import Link from 'next/link';

export default function About() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 to-slate-200 p-8">
      {/* PLACEHOLDER / SAMPLE CONTENT — fabricated for demo purposes. Replace with real company info before production. */}
      <main className="max-w-2xl mx-auto">
        <nav className="mb-6">
          <Link
            href="/"
            className="text-blue-600 hover:text-blue-700 font-medium transition"
          >
            ← Back to Valuator
          </Link>
        </nav>

        <h1 className="text-4xl font-bold text-slate-900 mb-2">About Us</h1>
        <p className="text-slate-600 mb-8">The story behind Heirloom Valuator.</p>

        <div className="bg-yellow-50 border border-yellow-200 text-yellow-800 px-4 py-3 rounded-lg mb-8">
          ⚠️ <span className="font-semibold">Sample / placeholder content.</span> Everything on this page —
          names, dates, statistics, and quotes — is fabricated for demonstration only and does not describe a
          real company. Replace with verified information before production.
        </div>

        <section className="bg-white rounded-lg shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-bold text-slate-900 mb-4">🎯 Our Mission</h2>
          <p className="text-slate-600 leading-relaxed">
            We believe every heirloom carries a story worth understanding. Heirloom Valuator exists to make
            honest, transparent valuation accessible to anyone — pairing computer vision with multiple market
            sources so you always know <span className="font-semibold text-slate-900">how</span> a number was
            reached, not just the number itself.
          </p>
        </section>

        <section className="bg-white rounded-lg shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-bold text-slate-900 mb-4">📖 Our Story</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            <span className="italic">(Sample narrative.)</span> Founded in 2021 in a fictional workshop above a
            fictional antique market, Heirloom Valuator began when our founders inherited a drawer of unlabeled
            jewelry and could not find a single trustworthy way to price it. Frustrated by opaque appraisals,
            they set out to build a tool that shows its work.
          </p>
          <p className="text-slate-600 leading-relaxed">
            Today our (entirely invented) platform has grown into a small team obsessed with provenance,
            transparency, and getting families a fair answer.
          </p>
        </section>

        <section className="bg-white rounded-lg shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-bold text-slate-900 mb-6">👥 The Team</h2>
          <p className="text-sm text-slate-500 mb-6 italic">Fictional team members shown for layout purposes.</p>
          <div className="space-y-4">
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <p className="font-bold text-slate-900">Mara Ellison <span className="font-normal text-slate-500">(fictional)</span></p>
              <p className="text-sm text-blue-700 font-medium">Co-Founder & CEO</p>
              <p className="text-sm text-slate-600 mt-1">Former estate-sale cataloguer who likes spreadsheets a little too much.</p>
            </div>
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <p className="font-bold text-slate-900">Dev Patel-Rowe <span className="font-normal text-slate-500">(fictional)</span></p>
              <p className="text-sm text-blue-700 font-medium">Co-Founder & Head of Engineering</p>
              <p className="text-sm text-slate-600 mt-1">Builds the vision models and insists every estimate cite a source.</p>
            </div>
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <p className="font-bold text-slate-900">Lina Okonkwo <span className="font-normal text-slate-500">(fictional)</span></p>
              <p className="text-sm text-blue-700 font-medium">Lead Appraisal Researcher</p>
              <p className="text-sm text-slate-600 mt-1">Keeps our (made-up) market data honest and our methodology documented.</p>
            </div>
          </div>
        </section>

        <section className="bg-white rounded-lg shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-bold text-slate-900 mb-4">💎 What We Value</h2>
          <div className="space-y-3">
            <div className="bg-slate-50 p-4 rounded-lg">
              <p className="font-semibold text-slate-900">Transparency first</p>
              <p className="text-sm text-slate-600">Every estimate shows its sources. No black boxes.</p>
            </div>
            <div className="bg-slate-50 p-4 rounded-lg">
              <p className="font-semibold text-slate-900">Honest uncertainty</p>
              <p className="text-sm text-slate-600">When we are not sure, we say so — confidence is always disclosed.</p>
            </div>
            <div className="bg-slate-50 p-4 rounded-lg">
              <p className="font-semibold text-slate-900">Respect for the story</p>
              <p className="text-sm text-slate-600">An heirloom is more than a price. We treat it that way.</p>
            </div>
          </div>
        </section>

        <section className="bg-white rounded-lg shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-bold text-slate-900 mb-2">📊 By the Numbers</h2>
          <p className="text-sm text-slate-500 mb-6 italic">Illustrative placeholder statistics — not actual figures.</p>
          <div className="grid grid-cols-3 gap-4">
            <div className="bg-slate-50 p-4 rounded-lg text-center">
              <p className="text-3xl font-bold text-blue-600">120k+</p>
              <p className="text-sm text-slate-600 mt-1">Items valued*</p>
            </div>
            <div className="bg-slate-50 p-4 rounded-lg text-center">
              <p className="text-3xl font-bold text-blue-600">38k</p>
              <p className="text-sm text-slate-600 mt-1">Happy users*</p>
            </div>
            <div className="bg-slate-50 p-4 rounded-lg text-center">
              <p className="text-3xl font-bold text-blue-600">4.8★</p>
              <p className="text-sm text-slate-600 mt-1">Avg. rating*</p>
            </div>
          </div>
          <p className="text-xs text-slate-400 mt-4">* Sample figures for demonstration only.</p>
        </section>

        <div className="text-center">
          <Link
            href="/"
            className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-6 rounded-lg transition"
          >
            🔍 Try the Valuator
          </Link>
        </div>
      </main>
    </div>
  );
}
