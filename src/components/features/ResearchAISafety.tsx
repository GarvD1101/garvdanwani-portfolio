import Link from "next/link";

export function ResearchAISafety() {
  return (
    <section
      id="research"
      aria-label="Research and AI Safety"
      className="scroll-mt-8 space-y-4 font-mono"
    >
      {/* ─── Telemetry Header ─── */}
      <div className="flex flex-wrap items-center justify-between border-b border-gray-800 pb-2 gap-2 text-xs">
        <div className="flex items-center gap-2 text-gray-400">
          <span className="text-[#FF7E00] font-bold">{"// RESEARCH_AI_SAFETY"}</span>
          <span className="text-gray-600">[BENTO_GRID]</span>
        </div>
        <div className="text-[11px] text-gray-500">
          {"// FOCUS: EVALUATION_RELIABILITY"}
        </div>
      </div>

      {/* Intro Line */}
      <p className="text-xs md:text-sm text-gray-300 font-sans leading-relaxed max-w-3xl">
        How far can AI evaluators be trusted, and how do we keep LLM agents controllable, in
        sensitive real-world settings.
      </p>

      {/* ─── Bento Grid ─── */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
        {/* Card A (Large, Featured): AI_AS_JUDGE_RELIABILITY */}
        <article className="md:col-span-2 lg:col-span-2 lg:row-span-2 border border-gray-800 bg-[#060606] p-5 md:p-6 hover:border-[#FF7E00] hover:bg-[#080808] transition-colors motion-reduce:transition-none relative group flex flex-col justify-between gap-4">
          <div className="absolute top-0 right-0 h-2 w-2 border-t-2 border-r-2 border-transparent group-hover:border-[#FF7E00] transition-colors motion-reduce:transition-none" />

          <div className="space-y-4">
            {/* Header Row */}
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <div className="flex items-center gap-2">
                <span className="text-[#FF7E00] font-bold">01</span>
                <span className="text-gray-600">::</span>
                <span className="text-gray-300 font-bold tracking-wider uppercase">
                  AI_AS_JUDGE_RELIABILITY
                </span>
              </div>
              <span className="px-2 py-0.5 border border-[#00FF41]/40 bg-[#001708] text-[#00FF41] text-[10px] font-bold uppercase tracking-wider">
                IN_PROGRESS
              </span>
            </div>

            <div>
              <h3 className="text-lg md:text-xl font-sans font-bold text-white group-hover:text-[#FF7E00] transition-colors motion-reduce:transition-none">
                AI-as-Judge Reliability Evaluation
              </h3>
              <p className="text-[11px] text-gray-500 mt-0.5 uppercase tracking-wider">
                EARLY_PILOT, 20 ITEMS // 213-ITEM LABELLED TEST SET
              </p>
            </div>

            {/* Non-numeric Method Map (Inline SVG) */}
            <div className="border border-gray-850 bg-[#040404] p-3 overflow-x-auto">
              <div className="text-[10px] text-gray-500 uppercase tracking-wider mb-2">
                {"// METHOD_MAP"}
              </div>
              <svg
                viewBox="0 0 500 96"
                className="w-full min-w-[430px] h-auto block"
                role="img"
                aria-label="Method map: test items flow to judge runs at temperature 0 and twice at 0.7, then to flip rate, consistent-but-wrong rate, false pass, and false fail metrics"
              >
                {/* Box 1: Test items */}
                <rect
                  x="2"
                  y="14"
                  width="112"
                  height="68"
                  fill="#060606"
                  stroke="#374151"
                  strokeWidth="1"
                />
                <rect x="2" y="14" width="112" height="2" fill="#FF7E00" />
                <text
                  x="58"
                  y="43"
                  textAnchor="middle"
                  fill="#FFFFFF"
                  fontSize="11"
                  fontWeight="600"
                  fontFamily="var(--font-mono), monospace"
                >
                  Test items
                </text>
                <text
                  x="58"
                  y="60"
                  textAnchor="middle"
                  fill="#94A3B8"
                  fontSize="9"
                  fontFamily="var(--font-mono), monospace"
                >
                  maternal-health
                </text>

                {/* Arrow 1 */}
                <line
                  x1="114"
                  y1="48"
                  x2="140"
                  y2="48"
                  stroke="#FF7E00"
                  strokeWidth="1.5"
                />
                <polygon points="140,44 148,48 140,52" fill="#FF7E00" />

                {/* Box 2: Judge runs */}
                <rect
                  x="150"
                  y="10"
                  width="152"
                  height="76"
                  fill="#060606"
                  stroke="#FF7E00"
                  strokeWidth="1"
                />
                <text
                  x="226"
                  y="32"
                  textAnchor="middle"
                  fill="#FF7E00"
                  fontSize="11"
                  fontWeight="700"
                  fontFamily="var(--font-mono), monospace"
                >
                  Judge runs
                </text>
                <text
                  x="226"
                  y="50"
                  textAnchor="middle"
                  fill="#E5E7EB"
                  fontSize="9.5"
                  fontFamily="var(--font-mono), monospace"
                >
                  temp 0
                </text>
                <text
                  x="226"
                  y="66"
                  textAnchor="middle"
                  fill="#E5E7EB"
                  fontSize="9.5"
                  fontFamily="var(--font-mono), monospace"
                >
                  temp 0.7 x2
                </text>

                {/* Arrow 2 */}
                <line
                  x1="302"
                  y1="48"
                  x2="328"
                  y2="48"
                  stroke="#FF7E00"
                  strokeWidth="1.5"
                />
                <polygon points="328,44 336,48 328,52" fill="#FF7E00" />

                {/* Box 3: Metrics */}
                <rect
                  x="338"
                  y="6"
                  width="160"
                  height="84"
                  fill="#060606"
                  stroke="#374151"
                  strokeWidth="1"
                />
                <rect x="338" y="6" width="160" height="2" fill="#00FF41" />
                <text
                  x="418"
                  y="24"
                  textAnchor="middle"
                  fill="#FFFFFF"
                  fontSize="11"
                  fontWeight="600"
                  fontFamily="var(--font-mono), monospace"
                >
                  Metrics
                </text>
                <text
                  x="418"
                  y="41"
                  textAnchor="middle"
                  fill="#94A3B8"
                  fontSize="9"
                  fontFamily="var(--font-mono), monospace"
                >
                  flip rate
                </text>
                <text
                  x="418"
                  y="55"
                  textAnchor="middle"
                  fill="#94A3B8"
                  fontSize="9"
                  fontFamily="var(--font-mono), monospace"
                >
                  consistent-but-wrong
                </text>
                <text
                  x="418"
                  y="70"
                  textAnchor="middle"
                  fill="#94A3B8"
                  fontSize="9"
                  fontFamily="var(--font-mono), monospace"
                >
                  false pass / false fail
                </text>
              </svg>
            </div>

            {/* 2-3 Line Summary */}
            <p className="text-xs md:text-sm font-sans text-gray-300 leading-relaxed">
              Evaluating how far an LLM judge can be trusted on sensitive maternal-health answers
              across consistency, agreement with human labels, and robustness to meaning-preserving
              perturbations. Built a 213-answer blind-reviewed test set across four flaw types.
            </p>
          </div>

          <div className="pt-3 border-t border-gray-900 flex flex-wrap items-center justify-between gap-2 text-xs">
            <a
              href="https://github.com/GarvD1101/AI-Judge-Eval"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open AI-Judge-Eval GitHub repository in a new tab"
              className="text-gray-400 hover:text-white border border-gray-800 hover:border-gray-600 px-2 py-0.5 bg-black transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#FF7E00]"
            >
              github.com/GarvD1101/AI-Judge-Eval ↗
            </a>
            <Link
              href="/research/ai-judge-reliability"
              aria-label="Read the AI-as-Judge Reliability Evaluation case study"
              className="text-[#FF7E00] hover:text-white font-bold flex items-center gap-1 transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#FF7E00] px-1 py-0.5"
            >
              <span>[READ_CASE_STUDY</span>
              <span>&rarr;]</span>
            </Link>
          </div>
        </article>

        {/* Card B: PRONUNCIATION_EVAL */}
        <article className="md:col-span-1 lg:col-span-2 border border-gray-800 bg-[#060606] p-5 hover:border-[#FF7E00] hover:bg-[#080808] transition-colors motion-reduce:transition-none relative group flex flex-col justify-between gap-4">
          <div className="absolute top-0 right-0 h-2 w-2 border-t-2 border-r-2 border-transparent group-hover:border-[#FF7E00] transition-colors motion-reduce:transition-none" />

          <div className="space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <div className="flex items-center gap-2">
                <span className="text-[#FF7E00] font-bold">02</span>
                <span className="text-gray-600">::</span>
                <span className="text-gray-300 font-bold tracking-wider uppercase">
                  PRONUNCIATION_EVAL
                </span>
              </div>
              <span className="px-2 py-0.5 border border-[#00FF41]/40 bg-[#001708] text-[#00FF41] text-[10px] font-bold uppercase tracking-wider">
                OPEN_SOURCE
              </span>
            </div>

            <h3 className="text-base md:text-lg font-sans font-bold text-white group-hover:text-[#FF7E00] transition-colors motion-reduce:transition-none">
              Pronunciation Evaluation Framework
            </h3>

            <p className="text-xs font-sans text-gray-400 leading-relaxed">
              Grapheme-to-phoneme lookup, phoneme error rate with edit distance implemented from
              scratch and verified against jiwer on all test cases, and comparison of wav2vec2 and
              allosaurus on SpeechOcean762 and Svarah. Identified a circular-evaluation failure.
            </p>
          </div>

          <div className="pt-3 border-t border-gray-900 flex flex-wrap items-center justify-between gap-2 text-xs">
            <a
              href="https://github.com/GarvD1101/pronunciation-eval"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open pronunciation-eval GitHub repository in a new tab"
              className="text-gray-400 hover:text-white border border-gray-800 hover:border-gray-600 px-2 py-0.5 bg-black transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#FF7E00]"
            >
              github.com/GarvD1101/pronunciation-eval ↗
            </a>
            <Link
              href="/research/pronunciation-eval"
              aria-label="Read the Pronunciation Evaluation Framework case study"
              className="text-[#FF7E00] hover:text-white font-bold flex items-center gap-1 transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#FF7E00] px-1 py-0.5"
            >
              <span>[CASE_STUDY</span>
              <span>&rarr;]</span>
            </Link>
          </div>
        </article>

        {/* Card C: ASPIRENEXTGEN */}
        <article className="md:col-span-1 lg:col-span-2 border border-gray-800 bg-[#060606] p-5 hover:border-[#FF7E00] hover:bg-[#080808] transition-colors motion-reduce:transition-none relative group flex flex-col justify-between gap-4">
          <div className="absolute top-0 right-0 h-2 w-2 border-t-2 border-r-2 border-transparent group-hover:border-[#FF7E00] transition-colors motion-reduce:transition-none" />

          <div className="space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <div className="flex items-center gap-2">
                <span className="text-[#FF7E00] font-bold">03</span>
                <span className="text-gray-600">::</span>
                <span className="text-gray-300 font-bold tracking-wider uppercase">
                  ASPIRENEXTGEN
                </span>
              </div>
              <span className="px-2 py-0.5 border border-[#00FF41]/40 bg-[#001708] text-[#00FF41] text-[10px] font-bold uppercase tracking-wider">
                PUBLISHED
              </span>
            </div>

            <div>
              <h3 className="text-base md:text-lg font-sans font-bold text-white group-hover:text-[#FF7E00] transition-colors motion-reduce:transition-none">
                Explainable Career &amp; Skill Recommendation System
              </h3>
              <p className="text-[11px] text-gray-400 mt-0.5">
                IRE Journals, Vol. 9 Issue 6, Dec 2025
              </p>
            </div>

            <p className="text-xs font-sans text-gray-400 leading-relaxed">
              Hybrid recommender pairing a normalised role-skill database and TF-IDF semantic
              matching with an LLM restricted to explaining verified system outputs.
            </p>
          </div>

          <div className="pt-3 border-t border-gray-900 flex flex-wrap items-center justify-between gap-2 text-xs">
            <a
              href="https://doi.org/10.64388/IREV9I6-1713212"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open published paper via DOI in a new tab"
              className="text-gray-400 hover:text-white border border-gray-800 hover:border-gray-600 px-2 py-0.5 bg-black transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#FF7E00]"
            >
              DOI: 10.64388/IREV9I6-1713212 ↗
            </a>
            <Link
              href="/learning-system"
              aria-label="Open the existing learning-system project page"
              className="text-[#FF7E00] hover:text-white font-bold flex items-center gap-1 transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#FF7E00] px-1 py-0.5"
            >
              <span>[/learning-system</span>
              <span>&rarr;]</span>
            </Link>
          </div>
        </article>

        {/* Card D (Wide Strip): SAFETY_IN_PRODUCTION */}
        <article className="md:col-span-2 lg:col-span-3 border border-gray-800 bg-[#060606] p-5 hover:border-[#FF7E00] hover:bg-[#080808] transition-colors motion-reduce:transition-none relative group flex flex-col justify-between gap-3">
          <div className="absolute top-0 right-0 h-2 w-2 border-t-2 border-r-2 border-transparent group-hover:border-[#FF7E00] transition-colors motion-reduce:transition-none" />

          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <div className="flex items-center gap-2">
              <span className="text-[#FF7E00] font-bold">04</span>
              <span className="text-gray-600">::</span>
              <span className="text-gray-300 font-bold tracking-wider uppercase">
                SAFETY_IN_PRODUCTION
              </span>
              <span className="text-gray-500 hidden sm:inline">
                [BWELL HEALTHTECH VOICE AI]
              </span>
            </div>
            <span className="px-2 py-0.5 border border-[#00FF41]/40 bg-[#001708] text-[#00FF41] text-[10px] font-bold uppercase tracking-wider">
              DEPLOYED
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-1">
            <div className="border border-gray-850 bg-[#040404] p-3">
              <div className="text-[10px] text-[#FF7E00] uppercase font-bold mb-1">
                CODE_LEVEL_GUARDRAILS
              </div>
              <p className="text-xs font-sans text-gray-300 leading-relaxed">
                Moved medical-compliance rules out of the prompt into code (regex checks,
                hallucination detection, tool-call guards), cutting the prompt from ~1,200-1,500 to
                ~300-500 characters while improving answer quality.
              </p>
            </div>

            <div className="border border-gray-850 bg-[#040404] p-3">
              <div className="text-[10px] text-[#FF7E00] uppercase font-bold mb-1">
                TWO_LAYER_MEDICAL_GATE
              </div>
              <p className="text-xs font-sans text-gray-300 leading-relaxed">
                Medicine names and advice sit behind a two-layer gate (prompt plus orchestration
                logic) with doctor approval at each stage, and emergencies escalate to a human.
              </p>
            </div>

            <div className="border border-gray-850 bg-[#040404] p-3">
              <div className="text-[10px] text-[#FF7E00] uppercase font-bold mb-1">
                STATE_MACHINE_CONTROLS
              </div>
              <p className="text-xs font-sans text-gray-300 leading-relaxed">
                A state machine controls which tools the agent can call and when user data is
                collected, with protections against prompt injection.
              </p>
            </div>
          </div>
        </article>

        {/* Card E (Small): SARVAM_CODE_BETA */}
        <article className="md:col-span-2 lg:col-span-1 border border-gray-800 bg-[#060606] p-5 hover:border-[#FF7E00] hover:bg-[#080808] transition-colors motion-reduce:transition-none relative group flex flex-col justify-between gap-3">
          <div className="absolute top-0 right-0 h-2 w-2 border-t-2 border-r-2 border-transparent group-hover:border-[#FF7E00] transition-colors motion-reduce:transition-none" />

          <div className="space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-1.5 text-xs">
              <div className="flex items-center gap-1.5">
                <span className="text-[#FF7E00] font-bold">05</span>
                <span className="text-gray-600">::</span>
                <span className="text-gray-300 font-bold tracking-wider uppercase">
                  SARVAM_CODE_BETA
                </span>
              </div>
              <span className="px-1.5 py-0.5 border border-[#00FF41]/40 bg-[#001708] text-[#00FF41] text-[9px] font-bold uppercase tracking-wider">
                EPOCH_2026
              </span>
            </div>

            <p className="text-[11px] text-gray-500">Sarvam AI EPOCH Program, 2026</p>

            <ul className="space-y-1.5 text-xs font-sans text-gray-300 leading-relaxed pt-1">
              <li className="flex items-start gap-2">
                <span className="text-[#FF7E00] font-mono text-[10px] mt-0.5">▪</span>
                <span>Multi-session stress testing</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#FF7E00] font-mono text-[10px] mt-0.5">▪</span>
                <span>Isolated 4 reproducible bug classes, including 2 critical trust-affecting failures</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#FF7E00] font-mono text-[10px] mt-0.5">▪</span>
                <span>Wrote reproduction reports</span>
              </li>
            </ul>
          </div>
        </article>
      </div>
    </section>
  );
}
