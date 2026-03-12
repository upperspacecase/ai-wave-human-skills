"use client";

import { useState } from "react";
import {
  metadata as meta,
  executiveSummary,
  keyStats,
  findings,
  sources,
  auditResults,
  coverageAssessment,
  morningRitual,
  eveningReview,
  weeklyPractices,
  books,
} from "@/lib/data/research";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";

/* ── nav items ── */
const navItems = [
  { id: "overview", label: "Overview" },
  { id: "findings", label: "Findings" },
  { id: "practices", label: "Daily Practices" },
  { id: "books", label: "Reading List" },
  { id: "sources", label: "Sources" },
  { id: "audit", label: "Audit" },
];

const sections = [...new Set(findings.map((f) => f.section))];

/* ── summary card colors (warm palette) ── */
const summaryColors = [
  "bg-[#e8ede5] border-[#c5d4be]",
  "bg-[#f5ebe0] border-[#e0cdb8]",
  "bg-[#e8ede5] border-[#c5d4be]",
  "bg-[#f5ebe0] border-[#e0cdb8]",
  "bg-[#7b8e6f] border-[#6a7d5f] text-white",
];

const typeBadgeColors: Record<string, string> = {
  research: "bg-[#e8ede5] text-[#5a6b50] border-[#c5d4be]",
  analysis: "bg-[#f0e6f6] text-[#7a5a8a] border-[#d9c4e5]",
  news: "bg-[#e8ede5] text-[#5a6b50] border-[#c5d4be]",
  guide: "bg-[#f5ebe0] text-[#8b7355] border-[#e0cdb8]",
  framework: "bg-[#e0eef5] text-[#4a7a8a] border-[#b8d4e0]",
  book: "bg-[#f5ebe0] text-[#a67a52] border-[#e0cdb8]",
};

export default function Dashboard() {
  const [activeSection, setActiveSection] = useState("overview");
  const [activeSubSection, setActiveSubSection] = useState(sections[0]);
  const [sourceSearch, setSourceSearch] = useState("");
  const [sourceTypeFilter, setSourceTypeFilter] = useState<string>("all");
  const [highlightedSource, setHighlightedSource] = useState<string | null>(
    null
  );

  const filteredSources = sources.filter((s) => {
    const matchesSearch =
      sourceSearch === "" ||
      s.title.toLowerCase().includes(sourceSearch.toLowerCase()) ||
      s.author.toLowerCase().includes(sourceSearch.toLowerCase()) ||
      s.publication.toLowerCase().includes(sourceSearch.toLowerCase());
    const matchesType =
      sourceTypeFilter === "all" || s.type === sourceTypeFilter;
    return matchesSearch && matchesType;
  });

  const handleCitationClick = (sourceId: string) => {
    setActiveSection("sources");
    setHighlightedSource(sourceId);
    setTimeout(() => {
      const el = document.getElementById(sourceId);
      el?.scrollIntoView({ behavior: "smooth", block: "center" });
    }, 150);
  };

  const Cite = ({ id }: { id: string }) => (
    <button
      onClick={() => handleCitationClick(id)}
      className="text-[#7b8e6f] hover:text-[#5a6b50] text-xs font-mono hover:underline cursor-pointer"
    >
      [{id}]
    </button>
  );

  const hour = new Date().getHours();
  const greeting =
    hour < 12 ? "Good Morning" : hour < 17 ? "Good Afternoon" : "Good Evening";

  return (
    <div className="min-h-screen bg-[#f5f1eb] p-4 md:p-6 lg:p-8">
      <div className="max-w-[1400px] mx-auto flex gap-6">
        {/* ── Sidebar ── */}
        <aside className="hidden md:flex flex-col w-[280px] shrink-0 bg-white rounded-3xl p-6 shadow-sm h-fit sticky top-8">
          <div className="mb-6">
            <h2
              className="text-xl font-medium italic"
              style={{ fontFamily: "var(--font-serif)" }}
            >
              {greeting}, Tay!
            </h2>
            <p className="text-sm text-[#8b8178] mt-1">
              What would you like to explore about the research?
            </p>
          </div>

          <div className="relative mb-6">
            <svg
              className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#8b8178]"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
            <input
              type="text"
              placeholder="Search"
              className="w-full bg-[#f5f1eb] rounded-xl px-4 py-2.5 text-sm placeholder-[#8b8178] outline-none focus:ring-2 focus:ring-[#7b8e6f]/30"
              onChange={(e) => {
                if (e.target.value) {
                  setActiveSection("sources");
                  setSourceSearch(e.target.value);
                }
              }}
            />
          </div>

          <nav className="space-y-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveSection(item.id)}
                className={`w-full text-left px-3 py-2.5 rounded-xl text-[15px] transition-colors cursor-pointer ${
                  activeSection === item.id
                    ? "bg-[#e8ede5] text-[#2d2a26] font-medium"
                    : "text-[#8b8178] hover:text-[#2d2a26] hover:bg-[#f5f1eb]"
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Metadata badges */}
          <div className="mt-8 pt-6 border-t border-[#e5ddd3] space-y-2">
            <div className="flex items-center gap-2 text-xs text-[#8b8178]">
              <span className="w-2 h-2 rounded-full bg-[#7b8e6f]" />
              {meta.sourceCount} Sources Cited
            </div>
            <div className="flex items-center gap-2 text-xs text-[#8b8178]">
              <span className="w-2 h-2 rounded-full bg-[#c4956a]" />
              Audit Score: {meta.auditScore}/100
            </div>
            <div className="flex items-center gap-2 text-xs text-[#8b8178]">
              <span className="w-2 h-2 rounded-full bg-[#8b7355]" />
              {meta.date}
            </div>
          </div>
        </aside>

        {/* ── Main Content ── */}
        <main className="flex-1 min-w-0">
          {/* Mobile nav */}
          <div className="md:hidden flex gap-2 overflow-x-auto pb-4 mb-4">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveSection(item.id)}
                className={`shrink-0 px-4 py-2 rounded-full text-sm transition-colors cursor-pointer ${
                  activeSection === item.id
                    ? "bg-[#7b8e6f] text-white"
                    : "bg-white text-[#8b8178]"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* ═══════════ OVERVIEW ═══════════ */}
          {activeSection === "overview" && (
            <div className="space-y-6">
              {/* So What? Header */}
              <div className="mb-2">
                <p className="text-sm font-medium text-[#7b8e6f] tracking-wide uppercase mb-2">
                  The Big Picture
                </p>
                <h1
                  className="text-3xl md:text-[2.75rem] leading-tight text-[#2d2a26]"
                  style={{ fontFamily: "var(--font-serif)" }}
                >
                  AI will create 78 million net new jobs —<br />
                  <span className="text-[#7b8e6f]">
                    but only for those who invest in human skills.
                  </span>
                </h1>
              </div>

              {/* Stat Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {keyStats.slice(0, 3).map((stat) => (
                  <div
                    key={stat.label}
                    className="bg-white rounded-2xl p-5 shadow-sm border border-[#e5ddd3]"
                  >
                    <p className="text-xs text-[#8b8178] mb-1">{stat.label}</p>
                    <p
                      className="text-4xl font-normal text-[#2d2a26]"
                      style={{ fontFamily: "var(--font-serif)" }}
                    >
                      {stat.value}
                      <span className="text-sm font-sans text-[#7b8e6f] ml-2">
                        <Cite id={stat.source} />
                      </span>
                    </p>
                  </div>
                ))}
              </div>

              {/* Executive Summary Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {executiveSummary.map((item, i) => (
                  <div
                    key={i}
                    className={`rounded-2xl p-5 border shadow-sm ${summaryColors[i] || summaryColors[0]}`}
                  >
                    <h3
                      className={`text-base font-medium mb-2 ${i === 4 ? "text-white" : "text-[#2d2a26]"}`}
                    >
                      {item.point}
                    </h3>
                    <p
                      className={`text-sm leading-relaxed ${i === 4 ? "text-white/80" : "text-[#8b8178]"}`}
                    >
                      {item.detail}
                    </p>
                    <div className="flex gap-1 mt-3">
                      {item.sources.map((s) => (
                        <Cite key={s} id={s} />
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              {/* Bottom stat row */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {keyStats.slice(3).map((stat) => (
                  <div
                    key={stat.label}
                    className="bg-white rounded-2xl p-5 shadow-sm border border-[#e5ddd3]"
                  >
                    <p className="text-xs text-[#8b8178] mb-1">{stat.label}</p>
                    <p
                      className="text-4xl font-normal text-[#2d2a26]"
                      style={{ fontFamily: "var(--font-serif)" }}
                    >
                      {stat.value}
                      <span className="text-sm font-sans text-[#7b8e6f] ml-2">
                        <Cite id={stat.source} />
                      </span>
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ═══════════ FINDINGS ═══════════ */}
          {activeSection === "findings" && (
            <div className="space-y-6">
              <h1
                className="text-3xl text-[#2d2a26]"
                style={{ fontFamily: "var(--font-serif)" }}
              >
                Research Findings
              </h1>

              {/* Section pills */}
              <div className="flex flex-wrap gap-2">
                {sections.map((section) => (
                  <button
                    key={section}
                    onClick={() => setActiveSubSection(section)}
                    className={`px-4 py-2 rounded-full text-sm transition-colors cursor-pointer ${
                      activeSubSection === section
                        ? "bg-[#7b8e6f] text-white"
                        : "bg-white text-[#8b8178] border border-[#e5ddd3] hover:border-[#7b8e6f]"
                    }`}
                  >
                    {section}
                  </button>
                ))}
              </div>

              {/* Findings accordion */}
              <div className="bg-white rounded-2xl shadow-sm border border-[#e5ddd3] overflow-hidden">
                <Accordion className="w-full">
                  {findings
                    .filter((f) => f.section === activeSubSection)
                    .map((finding) => (
                      <AccordionItem
                        key={finding.id}
                        value={finding.id}
                        className="border-b border-[#e5ddd3] last:border-b-0 px-6"
                      >
                        <AccordionTrigger className="text-left py-5 hover:no-underline">
                          <div>
                            <span className="font-medium text-[#2d2a26]">
                              {finding.title}
                            </span>
                            <p className="text-sm text-[#8b8178] font-normal mt-1">
                              {finding.summary}
                            </p>
                          </div>
                        </AccordionTrigger>
                        <AccordionContent className="pb-5">
                          <ul className="space-y-3 ml-1">
                            {finding.details.map((detail, i) => (
                              <li
                                key={i}
                                className="text-sm text-[#5a5550] flex items-start gap-3"
                              >
                                <span className="mt-1.5 shrink-0 w-2 h-2 rounded-full bg-[#7b8e6f] inline-block" />
                                {detail}
                              </li>
                            ))}
                          </ul>
                          <div className="flex gap-1.5 mt-4 ml-5">
                            {finding.sources.map((s) => (
                              <Cite key={s} id={s} />
                            ))}
                          </div>
                        </AccordionContent>
                      </AccordionItem>
                    ))}
                </Accordion>
              </div>
            </div>
          )}

          {/* ═══════════ DAILY PRACTICES ═══════════ */}
          {activeSection === "practices" && (
            <div className="space-y-6">
              <h1
                className="text-3xl text-[#2d2a26]"
                style={{ fontFamily: "var(--font-serif)" }}
              >
                Daily Practice System
              </h1>

              {/* Morning Ritual */}
              <div className="bg-white rounded-2xl shadow-sm border border-[#e5ddd3] p-6">
                <div className="flex items-center gap-3 mb-4">
                  <h2
                    className="text-xl text-[#2d2a26]"
                    style={{ fontFamily: "var(--font-serif)" }}
                  >
                    Morning Ritual
                  </h2>
                  <span className="text-xs text-[#7b8e6f] bg-[#e8ede5] px-3 py-1 rounded-full">
                    30 minutes
                  </span>
                </div>
                <div className="space-y-0">
                  {morningRitual.map((p, i) => (
                    <div
                      key={i}
                      className="flex items-center gap-4 py-3 border-b border-[#f0ebe3] last:border-b-0"
                    >
                      <span className="text-xs text-[#8b8178] font-mono w-16 shrink-0">
                        {p.time}
                      </span>
                      <span className="text-sm text-[#2d2a26] flex-1">
                        {p.practice}
                      </span>
                      <span className="text-xs text-[#7b8e6f] bg-[#e8ede5] px-2.5 py-1 rounded-full shrink-0">
                        {p.skill}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Throughout the Day */}
              <div className="bg-[#e8ede5] rounded-2xl p-6 border border-[#c5d4be]">
                <h2
                  className="text-xl text-[#2d2a26] mb-4"
                  style={{ fontFamily: "var(--font-serif)" }}
                >
                  Throughout the Day
                </h2>
                <ul className="space-y-3">
                  {[
                    {
                      practice:
                        "Active listening — in one conversation, focus entirely on understanding",
                      skill: "EI",
                    },
                    {
                      practice:
                        "Intellectual standard of the week — notice clarity, precision, or your tracked standard",
                      skill: "Critical Thinking",
                    },
                    {
                      practice:
                        "Pause before reacting — create space between stimulus and response",
                      skill: "Adaptability",
                    },
                    {
                      practice:
                        'Ask "what assumptions am I making?" before accepting information',
                      skill: "Critical Thinking",
                    },
                    {
                      practice:
                        "Tell one story instead of presenting raw data",
                      skill: "Communication",
                    },
                  ].map((item, i) => (
                    <li
                      key={i}
                      className="flex items-start justify-between gap-4"
                    >
                      <span className="text-sm text-[#2d2a26] flex items-start gap-2">
                        <span className="mt-1.5 shrink-0 w-2 h-2 rounded-full bg-[#7b8e6f] inline-block" />
                        {item.practice}
                      </span>
                      <span className="text-xs text-[#5a6b50] bg-white/60 px-2.5 py-1 rounded-full shrink-0">
                        {item.skill}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Evening Review */}
              <div className="bg-white rounded-2xl shadow-sm border border-[#e5ddd3] p-6">
                <div className="flex items-center gap-3 mb-4">
                  <h2
                    className="text-xl text-[#2d2a26]"
                    style={{ fontFamily: "var(--font-serif)" }}
                  >
                    Evening Review
                  </h2>
                  <span className="text-xs text-[#c4956a] bg-[#f5ebe0] px-3 py-1 rounded-full">
                    10 minutes
                  </span>
                </div>
                <div className="space-y-0">
                  {eveningReview.map((p, i) => (
                    <div
                      key={i}
                      className="flex items-center gap-4 py-3 border-b border-[#f0ebe3] last:border-b-0"
                    >
                      <span className="text-xs text-[#8b8178] font-mono w-16 shrink-0">
                        {p.time}
                      </span>
                      <span className="text-sm text-[#2d2a26] flex-1">
                        {p.practice}
                      </span>
                      <span className="text-xs text-[#c4956a] bg-[#f5ebe0] px-2.5 py-1 rounded-full shrink-0">
                        {p.skill}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Weekly Practices */}
              <div className="bg-white rounded-2xl shadow-sm border border-[#e5ddd3] p-6">
                <h2
                  className="text-xl text-[#2d2a26] mb-4"
                  style={{ fontFamily: "var(--font-serif)" }}
                >
                  Weekly Practices
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {weeklyPractices.map((p, i) => (
                    <div
                      key={i}
                      className="bg-[#faf7f2] rounded-xl p-4 border border-[#e5ddd3]"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-[#2d2a26]">
                          {p.time}
                        </span>
                        <span className="text-xs text-[#8b8178]">
                          {p.duration}
                        </span>
                      </div>
                      <p className="text-sm text-[#5a5550]">{p.practice}</p>
                      <span className="inline-block mt-2 text-xs text-[#7b8e6f] bg-[#e8ede5] px-2.5 py-1 rounded-full">
                        {p.skill}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* ═══════════ BOOKS ═══════════ */}
          {activeSection === "books" && (
            <div className="space-y-6">
              <h1
                className="text-3xl text-[#2d2a26]"
                style={{ fontFamily: "var(--font-serif)" }}
              >
                Essential Reading List
              </h1>
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {books.map((book, i) => (
                  <div
                    key={i}
                    className="bg-white rounded-2xl p-5 shadow-sm border border-[#e5ddd3] hover:shadow-md transition-shadow"
                  >
                    <span className="inline-block text-[10px] text-[#7b8e6f] bg-[#e8ede5] px-2.5 py-1 rounded-full mb-3">
                      {book.category}
                    </span>
                    <h3
                      className="text-base text-[#2d2a26] mb-1"
                      style={{ fontFamily: "var(--font-serif)" }}
                    >
                      {book.title}
                    </h3>
                    <p className="text-sm text-[#8b8178] mb-2">
                      by {book.author}
                    </p>
                    <p className="text-sm text-[#5a5550] leading-relaxed">
                      {book.description}
                    </p>
                    {book.sourceId && (
                      <div className="mt-3">
                        <Cite id={book.sourceId} />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ═══════════ SOURCES ═══════════ */}
          {activeSection === "sources" && (
            <div className="space-y-6">
              <h1
                className="text-3xl text-[#2d2a26]"
                style={{ fontFamily: "var(--font-serif)" }}
              >
                Source Registry
              </h1>

              <div className="flex flex-col sm:flex-row gap-3">
                <Input
                  placeholder="Search sources..."
                  value={sourceSearch}
                  onChange={(e) => setSourceSearch(e.target.value)}
                  className="sm:max-w-xs bg-white border-[#e5ddd3] rounded-xl"
                />
                <div className="flex flex-wrap gap-1.5">
                  {[
                    "all",
                    "research",
                    "analysis",
                    "news",
                    "guide",
                    "framework",
                    "book",
                  ].map((type) => (
                    <button
                      key={type}
                      className={`px-3 py-1.5 rounded-full text-xs capitalize transition-colors cursor-pointer ${
                        sourceTypeFilter === type
                          ? "bg-[#7b8e6f] text-white"
                          : "bg-white text-[#8b8178] border border-[#e5ddd3] hover:border-[#7b8e6f]"
                      }`}
                      onClick={() => setSourceTypeFilter(type)}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>

              <div className="bg-white rounded-2xl shadow-sm border border-[#e5ddd3] overflow-hidden">
                <Table>
                  <TableHeader>
                    <TableRow className="border-b-[#e5ddd3]">
                      <TableHead className="w-[80px] text-[#8b8178]">
                        ID
                      </TableHead>
                      <TableHead className="text-[#8b8178]">Title</TableHead>
                      <TableHead className="w-[120px] text-[#8b8178]">
                        Author
                      </TableHead>
                      <TableHead className="w-[80px] text-[#8b8178]">
                        Type
                      </TableHead>
                      <TableHead className="w-[60px] text-[#8b8178]">
                        Date
                      </TableHead>
                      <TableHead className="w-[100px] text-[#8b8178]">
                        Relevance
                      </TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredSources.map((source) => (
                      <TableRow
                        key={source.id}
                        id={source.id}
                        className={`border-b-[#f0ebe3] ${
                          highlightedSource === source.id
                            ? "bg-[#e8ede5]"
                            : ""
                        }`}
                      >
                        <TableCell className="font-mono text-xs text-[#8b8178]">
                          {source.id}
                        </TableCell>
                        <TableCell>
                          <a
                            href={source.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-sm text-[#7b8e6f] hover:underline"
                          >
                            {source.title}
                          </a>
                          <div className="text-xs text-[#8b8178] mt-1">
                            {source.keyClaims[0]}
                          </div>
                        </TableCell>
                        <TableCell className="text-xs text-[#8b8178]">
                          {source.author}
                        </TableCell>
                        <TableCell>
                          <Badge
                            variant="outline"
                            className={`text-[10px] ${typeBadgeColors[source.type] || ""}`}
                          >
                            {source.type}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-xs text-[#8b8178]">
                          {source.date}
                        </TableCell>
                        <TableCell>
                          <div className="flex gap-1">
                            {Array.from({ length: 5 }).map((_, i) => (
                              <span
                                key={i}
                                className={`w-2 h-2 rounded-full ${
                                  i < source.relevance
                                    ? "bg-[#7b8e6f]"
                                    : "bg-[#e5ddd3]"
                                }`}
                              />
                            ))}
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </div>
          )}

          {/* ═══════════ AUDIT ═══════════ */}
          {activeSection === "audit" && (
            <div className="space-y-6">
              <h1
                className="text-3xl text-[#2d2a26]"
                style={{ fontFamily: "var(--font-serif)" }}
              >
                Research Audit
              </h1>

              <div className="grid gap-6 md:grid-cols-2">
                {/* Audit Scores */}
                <div className="bg-white rounded-2xl shadow-sm border border-[#e5ddd3] p-6">
                  <h2
                    className="text-xl text-[#2d2a26] mb-1"
                    style={{ fontFamily: "var(--font-serif)" }}
                  >
                    Audit Scores
                  </h2>
                  <p className="text-sm text-[#8b8178] mb-5">
                    Overall:{" "}
                    <span className="font-medium text-[#7b8e6f]">
                      {meta.auditScore}/100
                    </span>
                  </p>
                  <div className="space-y-4">
                    {auditResults.map((item) => (
                      <div key={item.category}>
                        <div className="flex justify-between text-sm mb-1.5">
                          <span className="text-[#2d2a26]">
                            {item.category}
                          </span>
                          <span className="flex items-center gap-2">
                            <span
                              className={`text-[10px] px-2 py-0.5 rounded-full ${
                                item.rating === "Strong"
                                  ? "bg-[#e8ede5] text-[#5a6b50]"
                                  : "bg-[#f5ebe0] text-[#a67a52]"
                              }`}
                            >
                              {item.rating}
                            </span>
                            <span className="text-[#8b8178] text-xs">
                              {item.score}%
                            </span>
                          </span>
                        </div>
                        <div className="w-full bg-[#f0ebe3] rounded-full h-2">
                          <div
                            className="h-2 rounded-full bg-[#7b8e6f] transition-all"
                            style={{ width: `${item.score}%` }}
                          />
                        </div>
                        <p className="text-xs text-[#8b8178] mt-1">
                          {item.notes}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Coverage Assessment */}
                <div className="bg-white rounded-2xl shadow-sm border border-[#e5ddd3] p-6">
                  <h2
                    className="text-xl text-[#2d2a26] mb-4"
                    style={{ fontFamily: "var(--font-serif)" }}
                  >
                    Coverage Assessment
                  </h2>
                  <div className="space-y-3">
                    {coverageAssessment.map((item) => (
                      <div
                        key={item.subQuestion}
                        className="flex items-center justify-between py-2 border-b border-[#f0ebe3] last:border-b-0"
                      >
                        <span className="text-sm text-[#2d2a26]">
                          {item.subQuestion}
                        </span>
                        <div className="flex items-center gap-3">
                          <span className="text-xs text-[#8b8178]">
                            {item.sources || "N/A"} sources
                          </span>
                          <span
                            className={`text-[10px] px-2 py-0.5 rounded-full ${
                              item.rating === "Strong"
                                ? "bg-[#e8ede5] text-[#5a6b50]"
                                : "bg-[#f5ebe0] text-[#a67a52]"
                            }`}
                          >
                            {item.rating}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Single-Source Claims */}
                <div className="md:col-span-2 bg-[#f5ebe0] rounded-2xl p-6 border border-[#e0cdb8]">
                  <h2
                    className="text-xl text-[#2d2a26] mb-1"
                    style={{ fontFamily: "var(--font-serif)" }}
                  >
                    Single-Source Claims
                  </h2>
                  <p className="text-sm text-[#8b8178] mb-4">
                    Claims backed by only one source — lower confidence level
                  </p>
                  <div className="space-y-3">
                    {[
                      {
                        claim:
                          "AI could generate $2.9T in U.S. economic value by 2030",
                        source: "src-001",
                        risk: "Low",
                      },
                      {
                        claim:
                          "83% believe AI will enhance human creativity",
                        source: "src-002",
                        risk: "Medium",
                      },
                      {
                        claim:
                          "71% of executives rank adaptability as #1 leadership trait",
                        source: "src-008",
                        risk: "Low",
                      },
                      {
                        claim: "1-in-6 employees pretend to use AI",
                        source: "src-007",
                        risk: "Medium",
                      },
                      {
                        claim:
                          "6-3-5 method generates 108 ideas in 30 minutes",
                        source: "src-013",
                        risk: "Medium",
                      },
                    ].map((item, i) => (
                      <div
                        key={i}
                        className="flex items-center justify-between bg-white/60 rounded-xl px-4 py-3"
                      >
                        <span className="text-sm text-[#2d2a26]">
                          {item.claim}
                        </span>
                        <div className="flex items-center gap-3 shrink-0 ml-4">
                          <Cite id={item.source} />
                          <span
                            className={`text-[10px] px-2 py-0.5 rounded-full ${
                              item.risk === "Low"
                                ? "bg-[#e8ede5] text-[#5a6b50]"
                                : "bg-[#f5ebe0] text-[#a67a52] border border-[#e0cdb8]"
                            }`}
                          >
                            {item.risk}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
