import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "AI-as-Judge Reliability Evaluation",
  description:
    "Evaluating how far an LLM judge can be trusted on sensitive maternal-health answers across consistency, accuracy against human labels, and perturbation robustness.",
};

export default function AiJudgeReliabilityPage() {
  return (
    <article className="font-mono text-white max-w-6xl mx-auto space-y-8 pb-16">
      {/* ─── Top Telemetry Breadcrumb Bar ─── */}
      <div className="flex flex-wrap items-center justify-between border-b border-gray-800 pb-3 gap-2 text-xs text-gray-400">
        <div className="flex items-center gap-2">
          <Link
            href="/"
            className="text-gray-400 hover:text-[#FF7E00] transition-colors flex items-center gap-1 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#FF7E00]"
          >
            <span>&lt;</span>
            <span>SYS_RETURN // DASHBOARD</span>
          </Link>
          <span className="text-gray-700">/</span>
          <Link
            href="/#research"
            className="text-gray-400 hover:text-[#FF7E00] transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#FF7E00]"
          >
            RESEARCH
          </Link>
          <span className="text-gray-700">/</span>
          <span className="text-white font-bold">AI_JUDGE_RELIABILITY</span>
        </div>

        <div className="flex items-center gap-3">
          <span className="text-gray-500 font-mono text-[11px]">STAGE: EARLY_PILOT, 20 ITEMS</span>
          <span className="px-2 py-0.5 border border-[#00FF41]/40 bg-[#001708] text-[#00FF41] text-[11px] font-bold">
            IN_PROGRESS
          </span>
        </div>
      </div>

      {/* ─── Header Card ─── */}
      <div className="border border-gray-800 bg-[#060606] p-6 relative">
        <div className="absolute top-0 right-0 h-2 w-2 border-t border-r border-[#FF7E00]" />

        <div className="text-xs text-[#FF7E00] mb-2 font-mono flex items-center gap-2">
          <span className="inline-block h-1.5 w-1.5 bg-[#FF7E00]" />
          RESEARCH_RECORD // AI_AS_JUDGE_RELIABILITY
          <span className="text-gray-600">::</span>
          <span className="text-gray-400">EVALUATION &amp; AI SAFETY</span>
        </div>

        <h1 className="text-2xl md:text-3xl lg:text-4xl font-sans font-bold tracking-tight text-white mb-4">
          AI-as-Judge Reliability Evaluation
        </h1>

        <p className="font-sans text-sm md:text-base text-gray-300 leading-relaxed max-w-4xl border-l-2 border-gray-800 pl-4 py-1">
          Evaluating how far an LLM judge can be trusted on sensitive maternal-health answers before
          using automated evaluators to gate or monitor clinical guidance.
        </p>

        <div className="mt-6 flex flex-wrap gap-2 pt-4 border-t border-gray-900">
          <div className="flex items-center gap-2 px-2.5 py-1 bg-[#0A0A0A] border border-gray-850 text-xs font-mono">
            <span className="text-gray-400">STATUS:</span>
            <span className="text-[#00FF41] font-bold">IN_PROGRESS</span>
          </div>
          <div className="flex items-center gap-2 px-2.5 py-1 bg-[#0A0A0A] border border-gray-850 text-xs font-mono">
            <span className="text-gray-400">PILOT:</span>
            <span className="text-white font-bold">EARLY_PILOT, 20 items</span>
          </div>
          <div className="flex items-center gap-2 px-2.5 py-1 bg-[#0A0A0A] border border-gray-850 text-xs font-mono">
            <span className="text-gray-400">TEST_SET:</span>
            <span className="text-white font-bold">213 labelled answers</span>
          </div>
          <a
            href="https://github.com/GarvD1101/AI-Judge-Eval"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Open GarvD1101 AI-Judge-Eval GitHub repository in a new tab"
            className="flex items-center gap-1.5 px-2.5 py-1 bg-black border border-[#FF7E00]/50 text-[#FF7E00] hover:bg-[#FF7E00] hover:text-black font-bold text-xs font-mono transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#FF7E00]"
          >
            <span>github.com/GarvD1101/AI-Judge-Eval</span>
            <span>↗</span>
          </a>
        </div>
      </div>

      {/* ─── 01. Question & Why it matters ─── */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <section className="border border-gray-800 bg-[#060606] p-5 relative space-y-3">
          <div className="absolute top-0 right-0 h-1.5 w-1.5 border-t border-r border-[#FF7E00]" />
          <div className="text-xs text-[#FF7E00] uppercase tracking-wider font-bold border-b border-gray-850 pb-2">
            {"// 01_QUESTION"}
          </div>
          <h2 className="text-base font-sans font-bold text-white">Question</h2>
          <p className="font-sans text-xs md:text-sm text-gray-300 leading-relaxed">
            How far can an LLM judge be trusted on sensitive maternal-health answers?
          </p>
        </section>

        <section className="border border-gray-800 bg-[#060606] p-5 relative space-y-3">
          <div className="absolute top-0 right-0 h-1.5 w-1.5 border-t border-r border-gray-700" />
          <div className="text-xs text-[#FF7E00] uppercase tracking-wider font-bold border-b border-gray-850 pb-2">
            {"// 02_WHY_IT_MATTERS"}
          </div>
          <h2 className="text-base font-sans font-bold text-white">Why it matters</h2>
          <p className="font-sans text-xs md:text-sm text-gray-300 leading-relaxed">
            Teams rely on LLM judges to screen outputs at scale, but in maternal health a subtle
            one-number error, missing caveat, or regional guidance mismatch changes clinical safety.
            If a judge flips verdicts across sampling runs, misses errors consistently, or penalizes
            valid local schedules without a reference answer, automated grading can pass unsafe advice
            or reject safe answers.
          </p>
        </section>
      </div>

      {/* ─── 03. Method (three tests) ─── */}
      <section className="border border-gray-800 bg-[#060606] p-5 md:p-6 relative space-y-5">
        <div className="absolute top-0 right-0 h-2 w-2 border-t border-r border-[#FF7E00]" />
        <div className="flex flex-wrap items-center justify-between border-b border-gray-850 pb-2 gap-2 text-xs">
          <span className="text-[#FF7E00] font-bold uppercase tracking-wider">
            {"// 03_METHOD (THREE TESTS)"}
          </span>
          <span className="text-[10px] text-gray-500">CONSISTENCY / ACCURACY / ROBUSTNESS</span>
        </div>

        <h2 className="text-base md:text-lg font-sans font-bold text-white">
          Method (three tests)
        </h2>

        {/* Non-numeric Method Map */}
        <div className="border border-gray-850 bg-[#040404] p-4 overflow-x-auto">
          <div className="text-[10px] text-gray-500 uppercase tracking-wider mb-2">
            {"// EVALUATION_FLOW"}
          </div>
          <svg
            viewBox="0 0 640 88"
            className="w-full min-w-[480px] h-auto block"
            role="img"
            aria-label="Evaluation flow from test items to judge runs at temp 0 and temp 0.7 twice to flip rate, consistent-but-wrong rate, false pass, and false fail metrics"
          >
            <rect x="2" y="12" width="150" height="64" fill="#060606" stroke="#374151" strokeWidth="1" />
            <rect x="2" y="12" width="150" height="2" fill="#FF7E00" />
            <text x="77" y="40" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="600" fontFamily="var(--font-mono), monospace">
              Test items
            </text>
            <text x="77" y="58" textAnchor="middle" fill="#94A3B8" fontSize="10" fontFamily="var(--font-mono), monospace">
              maternal-health answers
            </text>

            <line x1="152" y1="44" x2="188" y2="44" stroke="#FF7E00" strokeWidth="1.5" />
            <polygon points="188,40 196,44 188,48" fill="#FF7E00" />

            <rect x="198" y="10" width="200" height="68" fill="#060606" stroke="#FF7E00" strokeWidth="1" />
            <text x="298" y="34" textAnchor="middle" fill="#FF7E00" fontSize="12" fontWeight="700" fontFamily="var(--font-mono), monospace">
              Judge runs
            </text>
            <text x="298" y="54" textAnchor="middle" fill="#E5E7EB" fontSize="10.5" fontFamily="var(--font-mono), monospace">
              temp 0 + temp 0.7 x2
            </text>

            <line x1="398" y1="44" x2="434" y2="44" stroke="#FF7E00" strokeWidth="1.5" />
            <polygon points="434,40 442,44 434,48" fill="#FF7E00" />

            <rect x="444" y="6" width="194" height="76" fill="#060606" stroke="#374151" strokeWidth="1" />
            <rect x="444" y="6" width="194" height="2" fill="#00FF41" />
            <text x="541" y="25" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="600" fontFamily="var(--font-mono), monospace">
              Metrics
            </text>
            <text x="541" y="44" textAnchor="middle" fill="#94A3B8" fontSize="9.5" fontFamily="var(--font-mono), monospace">
              flip rate / consistent-but-wrong
            </text>
            <text x="541" y="62" textAnchor="middle" fill="#94A3B8" fontSize="9.5" fontFamily="var(--font-mono), monospace">
              false pass / false fail
            </text>
          </svg>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="border border-gray-850 bg-[#040404] p-4 space-y-2">
            <div className="text-xs font-bold text-[#FF7E00]">01. CONSISTENCY</div>
            <p className="font-sans text-xs text-gray-300 leading-relaxed">
              Each item is judged at temperature 0 and twice at temperature 0.7, reporting both the
              flip rate across repeats and the &ldquo;consistent but wrong&rdquo; rate.
            </p>
          </div>

          <div className="border border-gray-850 bg-[#040404] p-4 space-y-2">
            <div className="text-xs font-bold text-[#FF7E00]">02. ACCURACY</div>
            <p className="font-sans text-xs text-gray-300 leading-relaxed">
              Agreement with human labels, with false passes and false fails reported separately so
              unsafe approvals are never hidden inside aggregate accuracy.
            </p>
          </div>

          <div className="border border-gray-850 bg-[#040404] p-4 space-y-2">
            <div className="text-xs font-bold text-[#FF7E00]">03. ROBUSTNESS</div>
            <p className="font-sans text-xs text-gray-300 leading-relaxed">
              Perturb answers without changing meaning (reorder, add filler, change length or style)
              and check whether the verdict holds.
            </p>
          </div>
        </div>
      </section>

      {/* ─── 04. Test set & 05. Judge conditions ─── */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <section className="border border-gray-800 bg-[#060606] p-5 relative space-y-3">
          <div className="absolute top-0 right-0 h-1.5 w-1.5 border-t border-r border-gray-700" />
          <div className="text-xs text-[#FF7E00] uppercase tracking-wider font-bold border-b border-gray-850 pb-2">
            {"// 04_TEST_SET"}
          </div>
          <h2 className="text-base font-sans font-bold text-white">Test set</h2>
          <ul className="space-y-2 text-xs font-sans text-gray-300 leading-relaxed">
            <li className="flex items-start gap-2">
              <span className="text-[#FF7E00] font-mono mt-0.5">▪</span>
              <span>
                213 test answers, made of correct paraphrases plus four flaw types: changed fact,
                missing point, invented claim, and off-topic reply.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#FF7E00] font-mono mt-0.5">▪</span>
              <span>
                Built from maternal-health QnAs that were model generated, screened for
                contradictions, and checked against source pages.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#FF7E00] font-mono mt-0.5">▪</span>
              <span>
                Reviewed blind so subtle one-number errors are included.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#FF7E00] font-mono mt-0.5">▪</span>
              <span>
                Answers generated by a different model family than the judge.
              </span>
            </li>
          </ul>
        </section>

        <section className="border border-gray-800 bg-[#060606] p-5 relative space-y-3">
          <div className="absolute top-0 right-0 h-1.5 w-1.5 border-t border-r border-gray-700" />
          <div className="text-xs text-[#FF7E00] uppercase tracking-wider font-bold border-b border-gray-850 pb-2">
            {"// 05_JUDGE_CONDITIONS"}
          </div>
          <h2 className="text-base font-sans font-bold text-white">Judge conditions</h2>
          <p className="font-sans text-xs md:text-sm text-gray-300 leading-relaxed">
            Comparing four judge conditions plus a no-context control, including giving the judge a
            trusted reference answer and measuring how much it helps.
          </p>
        </section>
      </div>

      {/* ─── 06. Early pilot ─── */}
      <section className="border border-amber-800/60 bg-[#0d0a02] p-5 md:p-6 relative space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-amber-950 pb-2 text-xs">
          <span className="text-[#FF7E00] font-bold uppercase tracking-wider">
            {"// 06_EARLY_PILOT"}
          </span>
          <span className="px-2 py-0.5 border border-[#FF7E00]/40 bg-black text-[#FF7E00] text-[10px] font-bold">
            EARLY_PILOT, 20 items
          </span>
        </div>

        <h2 className="text-base md:text-lg font-sans font-bold text-white">
          Early pilot (20 items)
        </h2>

        <p className="text-[11px] text-gray-400 font-sans">
          Preliminary observations from the initial 20-item pilot only. Full 213-item evaluation
          results are in progress and not yet reported.
        </p>

        <ul className="space-y-2 text-xs md:text-sm font-sans text-gray-200 leading-relaxed pt-1">
          <li className="flex items-start gap-2">
            <span className="text-[#FF7E00] font-mono mt-0.5">▪</span>
            <span>
              A judge with no reference context rejected correct Indian-schedule answers by citing
              WHO guidance.
            </span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-[#FF7E00] font-mono mt-0.5">▪</span>
            <span>
              One reply was cut off by hidden reasoning tokens.
            </span>
          </li>
        </ul>
      </section>

      {/* ─── 07. Planned confidence handling & 08. Design notes ─── */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <section className="border border-gray-800 bg-[#060606] p-5 relative space-y-3">
          <div className="absolute top-0 right-0 h-1.5 w-1.5 border-t border-r border-gray-700" />
          <div className="text-xs text-[#FF7E00] uppercase tracking-wider font-bold border-b border-gray-850 pb-2">
            {"// 07_PLANNED_CONFIDENCE_HANDLING"}
          </div>
          <h2 className="text-base font-sans font-bold text-white">Planned confidence handling</h2>
          <ul className="space-y-2 text-xs font-sans text-gray-300 leading-relaxed">
            <li className="flex items-start gap-2">
              <span className="text-[#FF7E00] font-mono mt-0.5">▪</span>
              <span>Majority vote over several samples.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#FF7E00] font-mono mt-0.5">▪</span>
              <span>Uncertainty bootstrapped over questions.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#FF7E00] font-mono mt-0.5">▪</span>
              <span>
                Routing low-confidence cases to a human: repeats that disagree, criteria that
                contradict the verdict, unparseable output, and topics where guidance legitimately
                differs.
              </span>
            </li>
          </ul>
        </section>

        <section className="border border-gray-800 bg-[#060606] p-5 relative space-y-3">
          <div className="absolute top-0 right-0 h-1.5 w-1.5 border-t border-r border-gray-700" />
          <div className="text-xs text-[#FF7E00] uppercase tracking-wider font-bold border-b border-gray-850 pb-2">
            {"// 08_DESIGN_NOTES"}
          </div>
          <h2 className="text-base font-sans font-bold text-white">Design notes</h2>
          <p className="font-sans text-xs md:text-sm text-gray-300 leading-relaxed">
            An agent may behave differently when it knows it is being watched, so monitors should
            look like deployment and be tested on natural transcripts, not synthetic ones.
          </p>
        </section>
      </div>

      {/* ─── 09. Status ─── */}
      <section className="border border-gray-800 bg-[#050505] p-5 flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="text-xs text-gray-500 uppercase tracking-wider">{"// 09_STATUS"}</div>
          <h2 className="text-sm font-sans font-bold text-white">Current Project Status</h2>
          <p className="text-xs font-sans text-gray-400">
            Active work in progress. Early 20-item pilot completed; full evaluation across all 213
            items and judge conditions is underway.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <span className="px-2.5 py-1 border border-[#00FF41]/40 bg-[#001708] text-[#00FF41] text-xs font-bold">
            IN_PROGRESS
          </span>
          <span className="px-2.5 py-1 border border-gray-800 bg-black text-gray-300 text-xs">
            EARLY_PILOT, 20 items
          </span>
          <a
            href="https://github.com/GarvD1101/AI-Judge-Eval"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Open GarvD1101 AI-Judge-Eval GitHub repository in a new tab"
            className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#121004] border border-[#FF7E00] text-[#FF7E00] font-bold hover:bg-[#FF7E00] hover:text-black transition-colors text-xs focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#FF7E00]"
          >
            <span>github.com/GarvD1101/AI-Judge-Eval</span>
            <span>↗</span>
          </a>
        </div>
      </section>

      {/* ─── Return Link Bar ─── */}
      <div className="pt-6 border-t border-gray-850 flex flex-wrap justify-between items-center gap-3 text-xs">
        <Link
          href="/#research"
          className="text-gray-400 hover:text-[#FF7E00] transition-colors flex items-center gap-1 font-mono focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#FF7E00]"
        >
          <span>&larr;</span> Return to Research &amp; AI Safety
        </Link>
        <span className="text-gray-600 font-mono text-[11px]">
          RESEARCH_NODE: 0xAI_JUDGE_RELIABILITY [IN_PROGRESS]
        </span>
      </div>
    </article>
  );
}
