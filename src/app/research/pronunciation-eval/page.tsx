import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Pronunciation Evaluation Framework",
  description:
    "Open-source phoneme error rate and pronunciation evaluation toolkit documenting circular-evaluation failure modes and comparing wav2vec2 and allosaurus.",
};

export default function PronunciationEvalPage() {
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
          <span className="text-white font-bold">PRONUNCIATION_EVAL</span>
        </div>

        <div className="flex items-center gap-3">
          <span className="text-gray-500 font-mono text-[11px]">SPEECH_EVALUATION</span>
          <span className="px-2 py-0.5 border border-[#00FF41]/40 bg-[#001708] text-[#00FF41] text-[11px] font-bold">
            OPEN_SOURCE
          </span>
        </div>
      </div>

      {/* ─── Header Card ─── */}
      <div className="border border-gray-800 bg-[#060606] p-6 relative">
        <div className="absolute top-0 right-0 h-2 w-2 border-t border-r border-[#FF7E00]" />

        <div className="text-xs text-[#FF7E00] mb-2 font-mono flex items-center gap-2">
          <span className="inline-block h-1.5 w-1.5 bg-[#FF7E00]" />
          RESEARCH_RECORD // PRONUNCIATION_EVAL
          <span className="text-gray-600">::</span>
          <span className="text-gray-400">PHONEME EVALUATION &amp; BENCHMARKING</span>
        </div>

        <h1 className="text-2xl md:text-3xl lg:text-4xl font-sans font-bold tracking-tight text-white mb-4">
          Pronunciation Evaluation Framework
        </h1>

        <p className="font-sans text-sm md:text-base text-gray-300 leading-relaxed max-w-4xl border-l-2 border-gray-800 pl-4 py-1">
          A phoneme-level evaluation toolkit with verified edit distance calculation, benchmark
          comparisons across wav2vec2 and allosaurus, and documentation of a circular-evaluation
          trap when ground truth is auto-generated.
        </p>

        <div className="mt-6 flex flex-wrap gap-2 pt-4 border-t border-gray-900">
          <div className="flex items-center gap-2 px-2.5 py-1 bg-[#0A0A0A] border border-gray-850 text-xs font-mono">
            <span className="text-gray-400">STATUS:</span>
            <span className="text-[#00FF41] font-bold">OPEN_SOURCE</span>
          </div>
          <div className="flex items-center gap-2 px-2.5 py-1 bg-[#0A0A0A] border border-gray-850 text-xs font-mono">
            <span className="text-gray-400">VERIFIED_AGAINST:</span>
            <span className="text-white font-bold">jiwer (all test cases)</span>
          </div>
          <div className="flex items-center gap-2 px-2.5 py-1 bg-[#0A0A0A] border border-gray-850 text-xs font-mono">
            <span className="text-gray-400">BENCHMARKS:</span>
            <span className="text-white font-bold">SpeechOcean762 &amp; Svarah</span>
          </div>
        </div>
      </div>

      {/* ─── 01. Goal & 02. What I built ─── */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <section className="border border-gray-800 bg-[#060606] p-5 relative space-y-3">
          <div className="absolute top-0 right-0 h-1.5 w-1.5 border-t border-r border-[#FF7E00]" />
          <div className="text-xs text-[#FF7E00] uppercase tracking-wider font-bold border-b border-gray-850 pb-2">
            {"// 01_GOAL"}
          </div>
          <h2 className="text-base font-sans font-bold text-white">Goal</h2>
          <p className="font-sans text-xs md:text-sm text-gray-300 leading-relaxed">
            Measure phoneme recognition accuracy cleanly using transparent phoneme error rate logic,
            compare phoneme recognisers on standard accented speech benchmarks, and catch hidden
            biases in how ground-truth phoneme labels are created.
          </p>
        </section>

        <section className="border border-gray-800 bg-[#060606] p-5 relative space-y-3">
          <div className="absolute top-0 right-0 h-1.5 w-1.5 border-t border-r border-gray-700" />
          <div className="text-xs text-[#FF7E00] uppercase tracking-wider font-bold border-b border-gray-850 pb-2">
            {"// 02_WHAT_I_BUILT"}
          </div>
          <h2 className="text-base font-sans font-bold text-white">What I built</h2>
          <ul className="space-y-2 text-xs md:text-sm font-sans text-gray-300 leading-relaxed">
            <li className="flex items-start gap-2">
              <span className="text-[#FF7E00] font-mono mt-0.5">▪</span>
              <span>Grapheme-to-phoneme lookup.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#FF7E00] font-mono mt-0.5">▪</span>
              <span>
                Phoneme error rate with edit distance implemented from scratch and verified against
                jiwer on all test cases.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#FF7E00] font-mono mt-0.5">▪</span>
              <span>An evaluator class wrapping evaluation runs and comparisons.</span>
            </li>
          </ul>
        </section>
      </div>

      {/* ─── 03. The circular-evaluation finding ─── */}
      <section className="border border-amber-800/60 bg-[#0d0a02] p-5 md:p-6 relative space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-amber-950 pb-2 text-xs">
          <span className="text-[#FF7E00] font-bold uppercase tracking-wider">
            {"// 03_CIRCULAR_EVALUATION_FINDING"}
          </span>
          <span className="text-[10px] text-[#FF7E00] border border-[#FF7E00]/40 px-1.5 py-0.5 bg-black">
            METHODOLOGICAL_FINDING
          </span>
        </div>

        <h2 className="text-base md:text-lg font-sans font-bold text-white">
          The circular-evaluation finding
        </h2>

        <p className="font-sans text-xs md:text-sm text-gray-200 leading-relaxed">
          Found a circular-evaluation problem where results for one name group looked perfect only
          because the ground truth came from the same tool being tested. Documented the issue and
          argued for human-verified ground truth before drawing conclusions from automated phoneme
          metrics.
        </p>
      </section>

      {/* ─── 04. Benchmarks compared & 05. Repo link ─── */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <section className="border border-gray-800 bg-[#060606] p-5 relative space-y-3">
          <div className="absolute top-0 right-0 h-1.5 w-1.5 border-t border-r border-gray-700" />
          <div className="text-xs text-[#FF7E00] uppercase tracking-wider font-bold border-b border-gray-850 pb-2">
            {"// 04_BENCHMARKS_COMPARED"}
          </div>
          <h2 className="text-base font-sans font-bold text-white">Benchmarks compared</h2>
          <p className="font-sans text-xs md:text-sm text-gray-300 leading-relaxed">
            Compared <code className="text-white bg-black px-1 border border-gray-800">wav2vec2</code> and{" "}
            <code className="text-white bg-black px-1 border border-gray-800">allosaurus</code>{" "}
            phoneme recognisers on the{" "}
            <span className="text-white font-semibold">SpeechOcean762</span> and{" "}
            <span className="text-white font-semibold">Svarah</span> benchmarks.
          </p>
        </section>

        <section className="border border-gray-800 bg-[#060606] p-5 relative flex flex-col justify-between space-y-4">
          <div className="absolute top-0 right-0 h-1.5 w-1.5 border-t border-r border-[#FF7E00]" />
          <div className="space-y-3">
            <div className="text-xs text-[#FF7E00] uppercase tracking-wider font-bold border-b border-gray-850 pb-2">
              {"// 05_REPO_LINK"}
            </div>
            <h2 className="text-base font-sans font-bold text-white">Repo link</h2>
            <p className="font-sans text-xs text-gray-400 leading-relaxed">
              Source code, edit-distance tests verified against jiwer, and evaluation tooling are
              publicly available on GitHub.
            </p>
          </div>
          <div>
            <a
              href="https://github.com/GarvD1101/pronunciation-eval"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open GarvD1101 pronunciation-eval GitHub repository in a new tab"
              className="inline-flex items-center gap-2 px-4 py-2 bg-[#121004] border border-[#FF7E00] text-[#FF7E00] font-bold hover:bg-[#FF7E00] hover:text-black transition-colors text-xs focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#FF7E00]"
            >
              <span>github.com/GarvD1101/pronunciation-eval</span>
              <span>↗</span>
            </a>
          </div>
        </section>
      </div>

      {/* ─── Return Link Bar ─── */}
      <div className="pt-6 border-t border-gray-850 flex flex-wrap justify-between items-center gap-3 text-xs">
        <Link
          href="/#research"
          className="text-gray-400 hover:text-[#FF7E00] transition-colors flex items-center gap-1 font-mono focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#FF7E00]"
        >
          <span>&larr;</span> Return to Research &amp; AI Safety
        </Link>
        <span className="text-gray-600 font-mono text-[11px]">
          RESEARCH_NODE: 0xPRONUNCIATION_EVAL [OPEN_SOURCE]
        </span>
      </div>
    </article>
  );
}
