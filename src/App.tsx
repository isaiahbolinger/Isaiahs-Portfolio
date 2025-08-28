import React, { useEffect } from "react";

// Neon palette
const ACCENT = "#00FFC6"; // aqua
const ACCENT2 = "#6FB7B4"; // muted aqua
const MAGENTA = "#B026FF"; // magenta
const CYAN = "#00D1FF"; // cyan
const BG_DARK = "#0b1220"; // deep navy

function NeonCard({ children, className = "" }) {
  return (
    <div
      className={`relative rounded-2xl p-[1px] ${className}`}
      style={{
        background:
          "linear-gradient(135deg, rgba(0,255,198,0.6), rgba(176,38,255,0.6), rgba(0,209,255,0.6))",
        boxShadow:
          "0 0 0.5px rgba(0,255,198,0.4), 0 0 32px rgba(0,255,198,0.08), 0 0 32px rgba(176,38,255,0.08)",
      }}
    >
      <div className="rounded-2xl bg-[rgba(13,19,34,0.85)] backdrop-blur-md ring-1 ring-white/5">
        {children}
      </div>
    </div>
  );
}

function Chip({ children }) {
  return (
    <span className="inline-flex items-center rounded-full px-3 py-1 text-xs font-medium bg-white/10 text-slate-200 ring-1 ring-white/10 shadow-sm">
      {children}
    </span>
  );
}

function Metric({ value, label }) {
  return (
    <NeonCard>
      <div className="rounded-2xl p-4 flex flex-col items-start">
        <span className="text-2xl md:text-3xl font-extrabold text-white">{value}</span>
        <span className="text-xs md:text-sm text-slate-300">{label}</span>
      </div>
    </NeonCard>
  );
}

function LinkCard({ title, href, subtitle }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="group block rounded-2xl ring-1 ring-white/10 p-4 bg-white/5 hover:bg-white/10 transition duration-200"
      style={{ boxShadow: "0 0 24px rgba(0,209,255,0.08)" }}
    >
      <div className="flex items-center justify-between gap-4">
        <div>
          <h4 className="font-semibold text-slate-100 group-hover:text-white">{title}</h4>
          {subtitle && <p className="text-sm text-slate-400 mt-1">{subtitle}</p>}
        </div>
        <span className="text-slate-400 group-hover:text-cyan-300">↗</span>
      </div>
    </a>
  );
}

export default function IsaiahBolingerPortfolio() {
  // Runtime sanity checks ("tests")
  useEffect(() => {
    const requiredLinks = [
      "https://drive.google.com/drive/folders/1_86AKSPqxKp7a4ct7uhocwt5Ib3_-Xxs?usp=drive_link",
      "https://www.youtube.com/@theamyrobbinsshow/videos",
      "https://www.youtube.com/@DillonEngland",
      "https://www.instagram.com/theamyrobbinsshow/",
      "https://www.instagram.com/thedillonenglandshow/",
      "https://www.instagram.com/p/DHCH6dVqc3e/",
      "https://www.instagram.com/p/DNx8_0C0uFF/",
    ];
    requiredLinks.forEach((link) => {
      console.assert(/^https?:\/\//.test(link), `Invalid link: ${link}`);
    });

    if (typeof document !== "undefined") {
      ["parler", "amy-robbins", "dillon", "metrics", "tools", "contact"].forEach((id) => {
        console.assert(document.getElementById(id), `Missing section: #${id}`);
      });
      // Extra checks to catch regressions
      console.assert(document.querySelectorAll("#parler a").length >= 5, "Expected ≥5 links in Parler section");
      console.assert(document.querySelectorAll("#amy-robbins a").length >= 2, "Expected ≥2 links in Amy Robbins section");
      console.assert(!document.querySelector("iframe"), "Embeds should be removed; found an iframe");
      console.assert(
        document.querySelector("#contact h3")?.textContent?.includes("next hit podcast"),
        "Contact headline missing or changed"
      );
    }
  }, []);

  return (
    <div
      className="min-h-screen text-slate-200"
      style={{
        background:
          `radial-gradient(900px 500px at 20% -10%, ${ACCENT}0F, transparent), radial-gradient(900px 500px at 120% 0%, ${MAGENTA}10, transparent), linear-gradient(180deg, #0b1220 0%, #0b1220 60%, #0f172a 100%)`,
      }}
    >
      {/* Hero */}
      <header className="relative isolate overflow-hidden">
        <div className="mx-auto max-w-6xl px-6 pt-14 pb-10 md:pb-16">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white">Isaiah Bolinger</h1>
              <p className="mt-2 text-lg md:text-xl text-slate-300">
                Podcast Showrunner & Multimedia Producer • Social Growth Strategist
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                <Chip>Dallas, TX</Chip>
                <Chip>IsaiahBolinger@gmail.com</Chip>
                <Chip>501-394-8445</Chip>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-3 md:gap-4">
              <Metric value="2.5M+" label="views in 90 days (Amy Robbins Show)" />
              <Metric value="1M+" label="top viral clip" />
              <Metric value="5–7x/wk" label="consistent posting cadence" />
            </div>
          </div>

          <div className="mt-6 md:mt-8 max-w-3xl text-sm md:text-base leading-relaxed">
            <p>
              I build audience growth systems for podcasts and brands—planning release calendars,
              shaping episodes, and packaging content for each platform. At <b>Parler</b>, I helped
              launch <i>The Amy Robbins Show</i> and led a consistent multi-platform posting flow that
              drove <b>2.5M+ cross-platform views in the first 90 days</b> from a base of ~4K followers.
              For <i>The Dillon England Show</i>, I’m <b>Lead Producer</b> working directly with the host and
              editors; I keep the content calendar tight, give clear notes, and ensure we hit deadlines.
              Alongside traditional methods, I’ve built <b>custom AI bots and ops</b> to speed up the workflow
              and precisely identify viral moments.
            </p>
          </div>
        </div>

        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 -top-24 h-48 opacity-70 blur-2xl"
          style={{
            background:
              `radial-gradient(600px 200px at 15% 40%, ${ACCENT}33, transparent 60%), radial-gradient(500px 200px at 85% 20%, ${MAGENTA}33, transparent 60%)`,
          }}
        />
      </header>

      <main className="mx-auto max-w-6xl px-6 pb-20">
        {/* Section: Parler Experience */}
        <section id="parler" className="mt-12">
          <h2 className="text-xl md:text-2xl font-bold text-white">Parler — In-House Producer & Motion Graphics Specialist</h2>
          <p className="mt-2 text-slate-300 text-sm md:text-base">
            Produced video and motion design content across six brands — from interviews and event coverage to graphics and news hits.
          </p>
          <ul className="mt-5 grid md:grid-cols-2 gap-3 text-sm list-disc pl-5">
            <li>Produced motion graphics and support videos across <b>6 different brands</b>.</li>
            <li>Designed <b>logos, thumbnails, hero images, and in-app screenshots</b> to support campaigns.</li>
            <li>Created and animated <b>logo sequences</b> for brand identity.</li>
            <li>Staged and produced <b>news hits</b> in the office environment.</li>
            <li>Served as <b>travel videographer</b>, capturing and editing event content nationwide.</li>
            <li>Produced and edited <b>40+ interviews</b> with high-profile figures like Tucker Carlson and Vivek Ramaswamy.</li>
            <li>Supported <b>social media campaigns</b> across multiple platforms.</li>
            <li>Delivered consistent video content across interviews, motion graphics, and branded content.</li>
          </ul>
          <div className="mt-5 grid md:grid-cols-2 gap-4">
            <LinkCard title="Google Drive Portfolio" href="https://drive.google.com/drive/folders/1_86AKSPqxKp7a4ct7uhocwt5Ib3_-Xxs?usp=drive_link" subtitle="Motion graphics, support videos, design assets" />
            <LinkCard title="Amy Robbins YouTube" href="https://www.youtube.com/@theamyrobbinsshow/videos" subtitle="Full episodes & clips" />
            <LinkCard title="Dillon England YouTube" href="https://www.youtube.com/@DillonEngland" subtitle="Podcast episodes & reels" />
            <LinkCard title="Amy Robbins Instagram" href="https://www.instagram.com/theamyrobbinsshow/" subtitle="Short clips & community growth" />
            <LinkCard title="Dillon England Instagram" href="https://www.instagram.com/thedillonenglandshow/" subtitle="Short clips & engagement" />
          </div>
        </section>

        {/* Section: Amy Robbins Show */}
        <section id="amy-robbins" className="mt-12">
          <div className="flex items-center justify-between">
            <h2 className="text-xl md:text-2xl font-bold text-white">The Amy Robbins Show — Launch & Growth</h2>
            <span
              className="inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold text-[#042d2a]"
              style={{ background: `linear-gradient(90deg, ${ACCENT2}, ${CYAN})` }}
            >
              Produced In-House at Parler
            </span>
          </div>
          <p className="mt-2 text-slate-300 text-sm md:text-base">
            Producer & Showrunner (collaborative team) — studio build, graphics package, posting schedule,
            deadlines, viral clip strategy, and <span className="font-semibold text-white">2.5M+ views in 90 days</span>.
          </p>
          <div className="mt-5 grid md:grid-cols-2 gap-4">
            <LinkCard title="Viral Clip — Instagram" href="https://www.instagram.com/p/DHCH6dVqc3e/" subtitle="High-retention short — part of the 2.5M+ push" />
            <LinkCard title="Thumbnail Design Examples" href="https://drive.google.com/drive/folders/1_86AKSPqxKp7a4ct7uhocwt5Ib3_-Xxs?usp=drive_link" subtitle="Platform-native visuals" />
          </div>
          <ul className="mt-5 grid md:grid-cols-2 gap-3 text-sm list-disc pl-5">
            <li>Built full studio (design, set dressing, lighting, cameras).</li>
            <li>Created intros, motion graphics, thumbnails, on-screen branding.</li>
            <li>Streamlined production with <b>custom AI tools</b> to speed clip selection & posting flow.</li>
            <li>Maintained a <b>consistent multi-platform schedule</b>; always hit deadlines.</li>
          </ul>
        </section>

        {/* Section: Dillon England Show */}
        <section id="dillon" className="mt-12">
          <h2 className="text-xl md:text-2xl font-bold text-white">The Dillon England Show — Lead Producer & Team Development</h2>
          <p className="mt-2 text-slate-300 text-sm md:text-base">
            Lead Producer (host + editors) — content strategy, pacing, clip scripting, notes, posting flow,
            and AI-assisted hook identification.
          </p>

          <div className="mt-5 grid md:grid-cols-3 gap-5">
            <div className="space-y-3">
              <LinkCard title="Other Brand Clip — Instagram" href="https://www.instagram.com/p/DNx8_0C0uFF/" subtitle="Platform-specific packaging" />
            </div>
            <NeonCard className="md:col-span-2">
              <div className="rounded-2xl p-5">
                <h4 className="font-semibold mb-2 text-white">Team & Flow Wins</h4>
                <ul className="grid md:grid-cols-2 gap-2 text-sm list-disc pl-5 text-slate-300">
                  <li>Clear edit notes → sharper output in weeks.</li>
                  <li>Posting flow that keeps releases on-time across platforms.</li>
                  <li>Content calendar owned end-to-end; zero missed deadlines.</li>
                  <li>Custom AI-assisted workflow to pinpoint viral hooks quickly.</li>
                </ul>
              </div>
            </NeonCard>
          </div>
        </section>

        {/* Social Metrics */}
        <section id="metrics" className="mt-12">
          <h2 className="text-xl md:text-2xl font-bold text-white">Social Media Growth Metrics</h2>
          <div className="mt-5 grid md:grid-cols-2 gap-5">
            <NeonCard>
              <div className="rounded-2xl p-5">
                <h4 className="font-semibold text-white">The Amy Robbins Show</h4>
                <ul className="mt-2 text-sm list-disc pl-5 space-y-1 text-slate-300">
                  <li><b>2.5M+ views</b> in first 90 days across platforms</li>
                  <li>3K → 7.5K followers in first 3 months</li>
                  <li><b>1M+ viral clip</b> plus multiple 100K+ clips</li>
                  <li>5–7 posts/week, platform-specific packaging</li>
                </ul>
              </div>
            </NeonCard>
            <NeonCard>
              <div className="rounded-2xl p-5">
                <h4 className="font-semibold text-white">The Dillon England Show</h4>
                <ul className="mt-2 text-sm list-disc pl-5 space-y-1 text-slate-300">
                  <li>Built & enforced consistent posting flow</li>
                  <li>Higher engagement via optimized hooks, captions, pacing</li>
                  <li>Editor output quality uplift with structured notes</li>
                </ul>
              </div>
            </NeonCard>
          </div>
        </section>

        {/* Tools */}
        <section id="tools" className="mt-12">
          <h2 className="text-xl md:text-2xl font-bold text-white">Tools & Platforms</h2>
          <div className="mt-4 flex flex-wrap gap-2">
            {["Adobe Premiere Pro","After Effects","Illustrator","Photoshop","Canva","Figma","Metricool","Opus Clip","Whisper","GPT-4","n8n","Instagram Insights","YouTube Analytics","TikTok Analytics","Frame.io","Notion"].map((t) => (
              <span
                key={t}
                className="rounded-2xl px-3 py-1 text-xs font-medium text-slate-100 ring-1 ring-white/10"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(255,255,255,0.08), rgba(255,255,255,0.03))",
                  boxShadow: "0 0 20px rgba(0,255,198,0.08)",
                }}
              >
                {t}
              </span>
            ))}
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="mt-12">
          <NeonCard>
            <div className="rounded-2xl p-6 md:p-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div>
                <h3 className="text-lg md:text-xl font-bold text-white">Let’s build the next hit podcast.</h3>
                <p className="text-slate-300 text-sm md:text-base">Available for showrunning, growth strategy, and production leadership.</p>
              </div>
              <div className="flex gap-3">
                <a
                  href="mailto:IsaiahBolinger@gmail.com"
                  className="rounded-xl px-4 py-2 font-semibold text-[#042d2a]"
                  style={{ background: `linear-gradient(90deg, ${ACCENT2}, ${CYAN})` }}
                >
                  Email
                </a>
                <a
                  href="tel:15013948445"
                  className="rounded-xl px-4 py-2 font-semibold text-white ring-1 ring-white/10"
                  style={{ boxShadow: "0 0 18px rgba(176,38,255,0.25)" }}
                >
                  Call
                </a>
              </div>
            </div>
          </NeonCard>
        </section>
      </main>
    </div>
  );
}
