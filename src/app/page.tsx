import Image from "next/image";
import Link from "next/link";

/* ───────────────────────── Navbar ───────────────────────── */
function Navbar() {
  return (
    <nav className="fixed top-0 z-50 w-full bg-white/80 backdrop-blur-md border-b border-orange-100">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <div className="flex items-center gap-3">
          <Image src="/icon.jpg" alt="I Am Alive" width={40} height={40} className="rounded-xl" />
          <span className="text-xl font-bold text-gray-900">
            I&apos;m<span className="text-orange-500">Alive</span>
          </span>
        </div>
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-600">
          <a href="#features" className="hover:text-orange-500 transition-colors">Features</a>
          <a href="#how-it-works" className="hover:text-orange-500 transition-colors">How It Works</a>
          <a href="#milestones" className="hover:text-orange-500 transition-colors">Milestones</a>
          <a href="#privacy" className="hover:text-orange-500 transition-colors">Privacy</a>
        </div>
        <a
          href="#download"
          className="rounded-full bg-gradient-to-r from-orange-500 to-amber-500 px-6 py-2.5 text-sm font-semibold text-white shadow-lg shadow-orange-200 hover:shadow-orange-300 transition-all hover:scale-105"
        >
          Download App
        </a>
      </div>
    </nav>
  );
}

/* ───────────────────────── Hero ───────────────────────── */
function Hero() {
  return (
    <section className="relative overflow-hidden pt-32 pb-20 md:pt-44 md:pb-32">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-orange-50 via-amber-50 to-white" />
      <div className="absolute top-20 right-0 w-96 h-96 bg-orange-200/30 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-amber-200/30 rounded-full blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-6 flex flex-col md:flex-row items-center gap-12">
        {/* Left text */}
        <div className="flex-1 text-center md:text-left">
          <div className="inline-flex items-center gap-2 rounded-full bg-orange-100 px-4 py-1.5 text-sm font-medium text-orange-700 mb-6">
            <span className="h-2 w-2 rounded-full bg-orange-500 animate-pulse" />
            Living safely. Every single day.
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-gray-900 leading-tight">
            One Tap.{" "}
            <span className="bg-gradient-to-r from-orange-500 to-amber-500 bg-clip-text text-transparent">
              Proof of Life.
            </span>
          </h1>
          <p className="mt-6 text-lg md:text-xl text-gray-600 max-w-xl">
            The simplest safety check-in for people living alone. Tap daily to
            let your loved ones know you&apos;re okay — miss a check-in, and
            your emergency circle is alerted automatically.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <a
              href="#download"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-orange-500 to-amber-500 px-8 py-4 text-lg font-semibold text-white shadow-xl shadow-orange-200 hover:shadow-orange-300 transition-all hover:scale-105"
            >
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2M7 10l5 5m0 0l5-5m-5 5V3" />
              </svg>
              Download Free
            </a>
            <a
              href="#how-it-works"
              className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-orange-200 px-8 py-4 text-lg font-semibold text-orange-600 hover:bg-orange-50 transition-all"
            >
              See How It Works
            </a>
          </div>
          <div className="mt-8 flex items-center gap-6 justify-center md:justify-start text-sm text-gray-500">
            <span className="flex items-center gap-1.5">
              <svg className="w-4 h-4 text-green-500" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
              100% Free
            </span>
            <span className="flex items-center gap-1.5">
              <svg className="w-4 h-4 text-green-500" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
              No Account Required
            </span>
            <span className="flex items-center gap-1.5">
              <svg className="w-4 h-4 text-green-500" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
              Works Offline
            </span>
          </div>
        </div>

        {/* Right — phone mockup */}
        <div className="flex-1 flex justify-center">
          <div className="relative">
            {/* Phone frame */}
            <div className="w-72 h-[580px] rounded-[3rem] bg-gray-900 p-3 shadow-2xl">
              <div className="w-full h-full rounded-[2.4rem] bg-gradient-to-b from-orange-400 to-amber-500 flex flex-col items-center justify-center relative overflow-hidden">
                {/* Status bar */}
                <div className="absolute top-6 w-32 h-6 bg-black/20 rounded-full" />

                {/* Timer circle */}
                <div className="relative w-48 h-48 mb-6">
                  <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
                    <circle cx="50" cy="50" r="45" fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="4" />
                    <circle
                      cx="50" cy="50" r="45" fill="none" stroke="white" strokeWidth="4"
                      strokeDasharray="283" strokeDashoffset="70" strokeLinecap="round"
                      className="animate-countdown"
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-white">
                    <span className="text-3xl font-bold">23:42</span>
                    <span className="text-xs opacity-80">hours left</span>
                  </div>
                </div>

                {/* Check-in button */}
                <div className="w-36 h-36 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center animate-pulse-glow">
                  <div className="w-28 h-28 rounded-full bg-white flex items-center justify-center shadow-lg">
                    <span className="text-lg font-bold text-orange-500 text-center leading-tight">
                      I&apos;M<br />ALIVE
                    </span>
                  </div>
                </div>

                {/* Streak */}
                <div className="mt-6 bg-white/20 backdrop-blur-sm rounded-full px-5 py-2 text-white text-sm font-medium">
                  🔥 42 day streak
                </div>
              </div>
            </div>

            {/* Floating badges */}
            <div className="absolute -left-8 top-24 bg-white rounded-2xl p-3 shadow-lg animate-float">
              <div className="flex items-center gap-2">
                <span className="text-2xl">🛡️</span>
                <div>
                  <p className="text-xs font-semibold text-gray-900">Trust Circle</p>
                  <p className="text-xs text-gray-500">3 contacts</p>
                </div>
              </div>
            </div>
            <div className="absolute -right-8 top-48 bg-white rounded-2xl p-3 shadow-lg animate-float" style={{ animationDelay: "1s" }}>
              <div className="flex items-center gap-2">
                <span className="text-2xl">🎙️</span>
                <div>
                  <p className="text-xs font-semibold text-gray-900">Voice Check-In</p>
                  <p className="text-xs text-gray-500">Say &quot;I&apos;m alive&quot;</p>
                </div>
              </div>
            </div>
            <div className="absolute -left-4 bottom-32 bg-white rounded-2xl p-3 shadow-lg animate-float" style={{ animationDelay: "2s" }}>
              <div className="flex items-center gap-2">
                <span className="text-2xl">🏆</span>
                <div>
                  <p className="text-xs font-semibold text-gray-900">Dedicated!</p>
                  <p className="text-xs text-gray-500">30-day milestone</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── Features ───────────────────────── */
const features = [
  {
    icon: "👆",
    title: "One-Tap Check-In",
    description: "Tap the \"I'M ALIVE\" button once a day. That's it. Your loved ones get peace of mind.",
    color: "from-orange-400 to-orange-500",
  },
  {
    icon: "🎙️",
    title: "Voice Check-In",
    description: "Say \"I'm alive\", \"okay\", or \"safe\" hands-free. Detects distress keywords and triggers alerts.",
    color: "from-teal-400 to-teal-500",
  },
  {
    icon: "🆘",
    title: "Secret Distress Signal",
    description: "Long-press to silently alert your Trust Circle. Timer resets to avoid suspicion in real danger.",
    color: "from-red-400 to-red-500",
  },
  {
    icon: "⏰",
    title: "Auto Escalation",
    description: "Missed check-in? The app sends reminders, then automatically alerts your emergency contacts.",
    color: "from-amber-400 to-amber-500",
  },
  {
    icon: "👥",
    title: "Trust Circle",
    description: "Add emergency contacts with one tap. Invite them via WhatsApp. Track their status in real-time.",
    color: "from-blue-400 to-blue-500",
  },
  {
    icon: "🔥",
    title: "Streaks & Badges",
    description: "Build your check-in streak. Earn badges, unlock milestones, and climb the global leaderboard.",
    color: "from-purple-400 to-purple-500",
  },
];

function Features() {
  return (
    <section id="features" className="py-24 bg-white">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center mb-16">
          <span className="inline-block text-sm font-semibold text-orange-500 uppercase tracking-wider mb-3">Features</span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900">
            Everything you need to{" "}
            <span className="bg-gradient-to-r from-orange-500 to-amber-500 bg-clip-text text-transparent">stay safe</span>
          </h2>
          <p className="mt-4 text-lg text-gray-500 max-w-2xl mx-auto">
            Simple tools designed for real-world safety. No complexity, no clutter — just protection.
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((f) => (
            <div
              key={f.title}
              className="group relative rounded-3xl bg-gray-50 p-8 hover:bg-white hover:shadow-xl hover:shadow-orange-100 transition-all duration-300 border border-transparent hover:border-orange-100"
            >
              <div className={`inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-br ${f.color} text-2xl mb-5 shadow-lg`}>
                {f.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{f.title}</h3>
              <p className="text-gray-500 leading-relaxed">{f.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── How It Works ───────────────────────── */
const steps = [
  { step: "01", title: "Download & Open", description: "No sign-up needed. Anonymous auth gets you started in seconds.", icon: "📲" },
  { step: "02", title: "Add Your Trust Circle", description: "Invite loved ones via WhatsApp. They'll be notified if you need help.", icon: "👥" },
  { step: "03", title: "Check In Daily", description: "Tap the button or say \"I'm alive\". The 24-hour timer resets.", icon: "✅" },
  { step: "04", title: "Auto-Protection", description: "Miss a check-in? The app escalates — reminders, then emergency alerts.", icon: "🛡️" },
];

function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 bg-gradient-to-b from-orange-50 to-white">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center mb-16">
          <span className="inline-block text-sm font-semibold text-orange-500 uppercase tracking-wider mb-3">How It Works</span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900">
            Safety in{" "}
            <span className="bg-gradient-to-r from-orange-500 to-amber-500 bg-clip-text text-transparent">4 simple steps</span>
          </h2>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((s) => (
            <div key={s.step} className="relative text-center group">
              <div className="mx-auto w-20 h-20 rounded-3xl bg-white shadow-lg shadow-orange-100 flex items-center justify-center text-3xl mb-6 group-hover:scale-110 transition-transform">
                {s.icon}
              </div>
              <span className="text-5xl font-black text-orange-100">{s.step}</span>
              <h3 className="text-xl font-bold text-gray-900 mt-2 mb-3">{s.title}</h3>
              <p className="text-gray-500">{s.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── Escalation ───────────────────────── */
function Escalation() {
  return (
    <section className="py-24 bg-white">
      <div className="mx-auto max-w-7xl px-6">
        <div className="rounded-3xl bg-gradient-to-br from-gray-900 to-gray-800 p-10 md:p-16 text-white overflow-hidden relative">
          <div className="absolute top-0 right-0 w-64 h-64 bg-orange-500/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-amber-500/10 rounded-full blur-3xl" />

          <div className="relative">
            <span className="inline-block text-sm font-semibold text-orange-400 uppercase tracking-wider mb-3">Automatic Escalation</span>
            <h2 className="text-3xl md:text-4xl font-extrabold mb-10">
              No action needed. The system{" "}
              <span className="text-orange-400">protects you automatically.</span>
            </h2>

            <div className="grid md:grid-cols-4 gap-6">
              {[
                { level: "1", time: "15 min before", action: "Push Notification Reminder", color: "bg-yellow-500" },
                { level: "2", time: "1 hour overdue", action: "Repeated Alerts & Sound", color: "bg-orange-500" },
                { level: "3", time: "2 hours overdue", action: "Final Warning — Last Chance", color: "bg-red-500" },
                { level: "4", time: "Timer expired", action: "Trust Circle Auto-Notified", color: "bg-red-700" },
              ].map((e) => (
                <div key={e.level} className="relative">
                  <div className={`${e.color} w-10 h-10 rounded-xl flex items-center justify-center font-bold text-white mb-4`}>
                    {e.level}
                  </div>
                  <p className="text-sm text-gray-400 mb-1">{e.time}</p>
                  <p className="font-semibold">{e.action}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── Milestones ───────────────────────── */
const milestones = [
  { days: 3, title: "Getting Started", badge: "🌱", reward: "Seedling Badge" },
  { days: 7, title: "On a Roll", badge: "⚡", reward: "Lightning Badge + Custom Theme" },
  { days: 14, title: "Committed", badge: "🔥", reward: "Fire Badge + Animated Avatar" },
  { days: 30, title: "Dedicated", badge: "🏆", reward: "Gold Trophy + VIP Frame" },
  { days: 60, title: "Unstoppable", badge: "🛡️", reward: "Shield Badge + Trust Circle Pro" },
  { days: 90, title: "Legend", badge: "💎", reward: "Diamond Badge + Premium Themes" },
  { days: 180, title: "Champion", badge: "👑", reward: "Crown Badge + Lifetime Premium" },
  { days: 365, title: "Immortal", badge: "⭐", reward: "Star Badge + Hall of Fame" },
];

function Milestones() {
  return (
    <section id="milestones" className="py-24 bg-gradient-to-b from-white to-orange-50">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center mb-16">
          <span className="inline-block text-sm font-semibold text-orange-500 uppercase tracking-wider mb-3">Gamification</span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900">
            Turn safety into a{" "}
            <span className="bg-gradient-to-r from-orange-500 to-amber-500 bg-clip-text text-transparent">daily habit</span>
          </h2>
          <p className="mt-4 text-lg text-gray-500 max-w-2xl mx-auto">
            Earn badges, build streaks, and unlock rewards. 8 milestones to achieve — from seedling to immortal.
          </p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {milestones.map((m) => (
            <div
              key={m.days}
              className="rounded-2xl bg-white p-6 text-center border border-orange-100 hover:shadow-lg hover:shadow-orange-100 transition-all hover:-translate-y-1"
            >
              <span className="text-4xl block mb-3">{m.badge}</span>
              <span className="inline-block bg-orange-100 text-orange-600 text-xs font-bold px-3 py-1 rounded-full mb-2">
                {m.days} DAYS
              </span>
              <h3 className="font-bold text-gray-900 mb-1">{m.title}</h3>
              <p className="text-sm text-gray-500">{m.reward}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── AI Companion ───────────────────────── */
function AICompanion() {
  return (
    <section className="py-24 bg-orange-50">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col md:flex-row items-center gap-12">
          {/* Chat mockup */}
          <div className="flex-1 flex justify-center">
            <div className="w-80 bg-white rounded-3xl shadow-xl p-6 border border-orange-100">
              <div className="flex items-center gap-3 mb-6 pb-4 border-b border-gray-100">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-orange-400 to-amber-500 flex items-center justify-center text-white font-bold text-sm">
                  AI
                </div>
                <div>
                  <p className="font-bold text-gray-900 text-sm">Alive Bot</p>
                  <p className="text-xs text-green-500">Always online</p>
                </div>
              </div>
              <div className="space-y-3">
                <div className="bg-gray-100 rounded-2xl rounded-tl-sm px-4 py-3 text-sm text-gray-700 max-w-[85%]">
                  Hey! How are you feeling today? 💛
                </div>
                <div className="bg-orange-500 rounded-2xl rounded-tr-sm px-4 py-3 text-sm text-white ml-auto max-w-[85%]">
                  I&apos;m feeling a bit lonely tonight...
                </div>
                <div className="bg-gray-100 rounded-2xl rounded-tl-sm px-4 py-3 text-sm text-gray-700 max-w-[85%]">
                  I&apos;m here for you. You&apos;re not alone — and checking in every day proves how strong you are. 🧡
                </div>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {["I'm lonely", "I'm bored", "Roast me", "I feel great!"].map((chip) => (
                  <span key={chip} className="px-3 py-1.5 bg-orange-50 text-orange-600 text-xs font-medium rounded-full border border-orange-200">
                    {chip}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Text */}
          <div className="flex-1 text-center md:text-left">
            <span className="inline-block text-sm font-semibold text-orange-500 uppercase tracking-wider mb-3">AI Companion</span>
            <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6">
              Meet{" "}
              <span className="bg-gradient-to-r from-orange-500 to-amber-500 bg-clip-text text-transparent">Alive Bot</span>
            </h2>
            <p className="text-lg text-gray-600 mb-6 max-w-lg">
              Your 24/7 emotional support companion. Whether you&apos;re feeling lonely, bored, or scared —
              Alive Bot is always there to listen, uplift, and keep you company.
            </p>
            <ul className="space-y-3 text-gray-600">
              {[
                "Context-aware emotional responses",
                "Quick-action conversation starters",
                "Always available — day or night",
              ].map((item) => (
                <li key={item} className="flex items-center gap-3">
                  <svg className="w-5 h-5 text-orange-500 shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── Privacy ───────────────────────── */
function Privacy() {
  return (
    <section id="privacy" className="py-24 bg-white">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center mb-16">
          <span className="inline-block text-sm font-semibold text-orange-500 uppercase tracking-wider mb-3">Privacy First</span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900">
            Your safety.{" "}
            <span className="bg-gradient-to-r from-orange-500 to-amber-500 bg-clip-text text-transparent">Your privacy.</span>
          </h2>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { icon: "🔒", title: "Anonymous Auth", desc: "No email or password required. Start using instantly." },
            { icon: "📡", title: "Offline-First", desc: "Works without internet. Syncs when you're back online." },
            { icon: "📱", title: "Device-Specific ID", desc: "Tied to your device. No account spoofing possible." },
            { icon: "☁️", title: "Cloud Sync", desc: "Firebase backend with real-time cloud persistence." },
          ].map((p) => (
            <div key={p.title} className="rounded-2xl bg-gray-50 p-6 text-center hover:bg-white hover:shadow-lg transition-all border border-transparent hover:border-orange-100">
              <span className="text-3xl block mb-4">{p.icon}</span>
              <h3 className="font-bold text-gray-900 mb-2">{p.title}</h3>
              <p className="text-sm text-gray-500">{p.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── CTA ───────────────────────── */
function CTA() {
  return (
    <section id="download" className="py-24 bg-gradient-to-b from-white to-orange-50">
      <div className="mx-auto max-w-4xl px-6 text-center">
        <Image src="/icon.jpg" alt="I Am Alive" width={80} height={80} className="mx-auto rounded-2xl shadow-lg mb-8" />
        <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6">
          Start checking in{" "}
          <span className="bg-gradient-to-r from-orange-500 to-amber-500 bg-clip-text text-transparent">today</span>
        </h2>
        <p className="text-lg text-gray-500 mb-10 max-w-xl mx-auto">
          Free. Anonymous. No sign-up required. Download now and give your loved ones peace of mind.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          {/* App Store */}
          <a
            href="#"
            className="inline-flex items-center justify-center gap-3 bg-gray-900 hover:bg-gray-800 text-white rounded-2xl px-8 py-4 transition-all hover:scale-105"
          >
            <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
              <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
            </svg>
            <div className="text-left">
              <div className="text-xs opacity-80">Download on the</div>
              <div className="text-lg font-semibold -mt-1">App Store</div>
            </div>
          </a>
          {/* Google Play */}
          <a
            href="#"
            className="inline-flex items-center justify-center gap-3 bg-gray-900 hover:bg-gray-800 text-white rounded-2xl px-8 py-4 transition-all hover:scale-105"
          >
            <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
              <path d="M3.609 1.814L13.792 12 3.61 22.186a.996.996 0 01-.61-.92V2.734a1 1 0 01.609-.92zm10.89 10.893l2.302 2.302-10.937 6.333 8.635-8.635zm3.199-3.199l2.302 2.302L6.864 3.186l10.834 6.322zM5.864 2.186L16.8 8.52l-2.302 2.302L5.864 2.186z" />
            </svg>
            <div className="text-left">
              <div className="text-xs opacity-80">Get it on</div>
              <div className="text-lg font-semibold -mt-1">Google Play</div>
            </div>
          </a>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── Footer ───────────────────────── */
function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-400 py-12">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <Image src="/icon.jpg" alt="I Am Alive" width={32} height={32} className="rounded-lg" />
            <span className="text-white font-bold">
              I&apos;m<span className="text-orange-500">Alive</span>
            </span>
          </div>
          <div className="flex flex-wrap gap-6 text-sm">
            <a href="#features" className="hover:text-white transition-colors">Features</a>
            <a href="#how-it-works" className="hover:text-white transition-colors">How It Works</a>
            <a href="#milestones" className="hover:text-white transition-colors">Milestones</a>
            <Link href="/privacy-policy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="/terms-of-service" className="hover:text-white transition-colors">Terms of Service</Link>
            <Link href="/data-deletion" className="hover:text-white transition-colors">Data Deletion</Link>
          </div>
          <p className="text-sm">&copy; {new Date().getFullYear()} I Am Alive. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

/* ───────────────────────── Page ───────────────────────── */
export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Features />
      <HowItWorks />
      <Escalation />
      <Milestones />
      <AICompanion />
      <Privacy />
      <CTA />
      <Footer />
    </main>
  );
}
