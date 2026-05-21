export default function Home() {
  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-20 text-center">
        <span className="inline-block mb-4 px-3 py-1 rounded-full bg-[#161b22] border border-[#30363d] text-xs text-[#58a6ff] uppercase tracking-widest">
          E-commerce Recovery
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Recover customers who browsed<br />
          <span className="text-[#58a6ff]">but never added to cart</span>
        </h1>
        <p className="text-lg text-[#8b949e] mb-8 max-w-xl mx-auto">
          BrowseBack installs a lightweight tracking pixel on your store, detects browse abandonment, and automatically sends targeted recovery emails — turning window shoppers into buyers.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold px-8 py-3 rounded-lg transition-colors text-base"
        >
          Start Recovering Revenue →
        </a>
        <p className="mt-4 text-sm text-[#6e7681]">$15/mo · Cancel anytime · 5-minute setup</p>
      </section>

      {/* Features strip */}
      <section className="max-w-4xl mx-auto px-6 pb-20 grid sm:grid-cols-3 gap-6 text-center">
        {[
          { icon: "📡", title: "1-Line Pixel", desc: "Paste one script tag. Tracks product views instantly." },
          { icon: "🔍", title: "Browse Detection", desc: "Identifies visitors who viewed products but skipped the cart." },
          { icon: "✉️", title: "Auto Emails", desc: "Sends personalised recovery emails via your ESP automatically." }
        ].map((f) => (
          <div key={f.title} className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
            <div className="text-3xl mb-3">{f.icon}</div>
            <h3 className="font-semibold text-white mb-1">{f.title}</h3>
            <p className="text-sm text-[#8b949e]">{f.desc}</p>
          </div>
        ))}
      </section>

      {/* Pricing */}
      <section className="max-w-sm mx-auto px-6 pb-20" id="pricing">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-2xl p-8 text-center">
          <p className="text-sm text-[#58a6ff] uppercase tracking-widest mb-2">Pro Plan</p>
          <p className="text-5xl font-bold text-white mb-1">$15</p>
          <p className="text-[#8b949e] mb-6">per month</p>
          <ul className="text-sm text-[#c9d1d9] space-y-2 mb-8 text-left">
            {[
              "Unlimited tracked stores",
              "Up to 50,000 tracked sessions/mo",
              "Automated email recovery flows",
              "Dashboard with conversion analytics",
              "Integrates with Klaviyo, Mailchimp & more",
              "Priority email support"
            ].map((item) => (
              <li key={item} className="flex items-center gap-2">
                <span className="text-[#58a6ff]">✓</span> {item}
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold py-3 rounded-lg transition-colors"
          >
            Get Started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24" id="faq">
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-4">
          {[
            {
              q: "How does the tracking pixel work?",
              a: "You paste a single JavaScript snippet into your store's HTML. It fires on product page views and securely sends anonymised session data to BrowseBack without slowing down your site."
            },
            {
              q: "Which email platforms do you support?",
              a: "BrowseBack integrates with Klaviyo, Mailchimp, SendGrid, and any ESP that accepts webhook triggers. Setup takes under 5 minutes."
            },
            {
              q: "Is visitor data stored securely?",
              a: "Yes. We store only the minimum data needed for recovery (email, viewed products, timestamps). All data is encrypted at rest and you can delete it at any time."
            }
          ].map((item) => (
            <div key={item.q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
              <p className="font-semibold text-white mb-2">{item.q}</p>
              <p className="text-sm text-[#8b949e]">{item.a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="text-center pb-10 text-xs text-[#6e7681]">
        © {new Date().getFullYear()} BrowseBack. All rights reserved.
      </footer>
    </main>
  );
}
