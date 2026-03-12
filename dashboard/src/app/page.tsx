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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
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
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

const colorMap = {
  blue: "bg-blue-500/10 border-blue-500/30 text-blue-300",
  emerald: "bg-emerald-500/10 border-emerald-500/30 text-emerald-300",
  violet: "bg-violet-500/10 border-violet-500/30 text-violet-300",
  amber: "bg-amber-500/10 border-amber-500/30 text-amber-300",
  rose: "bg-rose-500/10 border-rose-500/30 text-rose-300",
} as const;

const typeBadgeColors: Record<string, string> = {
  research: "bg-blue-500/20 text-blue-300 border-blue-500/30",
  analysis: "bg-purple-500/20 text-purple-300 border-purple-500/30",
  news: "bg-green-500/20 text-green-300 border-green-500/30",
  guide: "bg-amber-500/20 text-amber-300 border-amber-500/30",
  framework: "bg-cyan-500/20 text-cyan-300 border-cyan-500/30",
  book: "bg-rose-500/20 text-rose-300 border-rose-500/30",
};

const sections = [
  ...new Set(findings.map((f) => f.section)),
];

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState("summary");
  const [sourceSearch, setSourceSearch] = useState("");
  const [sourceTypeFilter, setSourceTypeFilter] = useState<string>("all");
  const [highlightedSource, setHighlightedSource] = useState<string | null>(null);

  const filteredSources = sources.filter((s) => {
    const matchesSearch =
      sourceSearch === "" ||
      s.title.toLowerCase().includes(sourceSearch.toLowerCase()) ||
      s.author.toLowerCase().includes(sourceSearch.toLowerCase()) ||
      s.publication.toLowerCase().includes(sourceSearch.toLowerCase());
    const matchesType = sourceTypeFilter === "all" || s.type === sourceTypeFilter;
    return matchesSearch && matchesType;
  });

  const handleCitationClick = (sourceId: string) => {
    setActiveTab("sources");
    setHighlightedSource(sourceId);
    setTimeout(() => {
      const el = document.getElementById(sourceId);
      el?.scrollIntoView({ behavior: "smooth", block: "center" });
    }, 100);
  };

  const SourceLink = ({ id }: { id: string }) => (
    <button
      onClick={() => handleCitationClick(id)}
      className="text-blue-400 hover:text-blue-300 text-xs font-mono hover:underline cursor-pointer"
    >
      [{id}]
    </button>
  );

  return (
    <div className="min-h-screen bg-background p-4 md:p-8 max-w-7xl mx-auto">
      {/* Header */}
      <header className="mb-8">
        <h1 className="text-2xl md:text-4xl font-bold tracking-tight mb-2">
          {meta.title}
        </h1>
        <div className="flex flex-wrap gap-2 items-center text-muted-foreground text-sm">
          <Badge variant="outline">{meta.date}</Badge>
          <Badge variant="outline">{meta.sourceCount} Sources</Badge>
          <Badge variant="outline">{meta.subQuestions} Sub-Questions</Badge>
          <Badge variant="outline">{meta.depth}</Badge>
          <Badge variant="outline" className="bg-emerald-500/10 text-emerald-400 border-emerald-500/30">
            Audit Score: {meta.auditScore}/100
          </Badge>
        </div>
      </header>

      {/* Stats Bar */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 mb-8">
        {keyStats.map((stat) => (
          <Card key={stat.label} className="bg-card/50">
            <CardContent className="p-4 text-center">
              <div className="text-2xl md:text-3xl font-bold text-primary">
                {stat.value}
              </div>
              <div className="text-xs text-muted-foreground mt-1 leading-tight">
                {stat.label}
              </div>
              <button
                onClick={() => handleCitationClick(stat.source)}
                className="text-blue-400/60 hover:text-blue-300 text-[10px] font-mono mt-1 cursor-pointer"
              >
                [{stat.source}]
              </button>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Main Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="w-full flex flex-wrap h-auto gap-1 bg-muted/50 p-1">
          <TabsTrigger value="summary" className="flex-1 min-w-[100px]">Summary</TabsTrigger>
          <TabsTrigger value="findings" className="flex-1 min-w-[100px]">Findings</TabsTrigger>
          <TabsTrigger value="practices" className="flex-1 min-w-[100px]">Daily Practices</TabsTrigger>
          <TabsTrigger value="books" className="flex-1 min-w-[80px]">Books</TabsTrigger>
          <TabsTrigger value="sources" className="flex-1 min-w-[100px]">Sources</TabsTrigger>
          <TabsTrigger value="audit" className="flex-1 min-w-[80px]">Audit</TabsTrigger>
        </TabsList>

        {/* Summary Tab */}
        <TabsContent value="summary" className="mt-6">
          <h2 className="text-xl font-semibold mb-4">Executive Summary</h2>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {executiveSummary.map((item, i) => (
              <Card
                key={i}
                className={`border ${colorMap[item.color]}`}
              >
                <CardHeader className="pb-2">
                  <CardTitle className="text-base">{item.point}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {item.detail}
                  </p>
                  <div className="flex gap-1 mt-3">
                    {item.sources.map((s) => (
                      <SourceLink key={s} id={s} />
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Findings Tab */}
        <TabsContent value="findings" className="mt-6">
          <h2 className="text-xl font-semibold mb-4">Research Findings</h2>
          <Tabs defaultValue={sections[0]} className="w-full">
            <TabsList className="w-full flex flex-wrap h-auto gap-1 bg-muted/30 p-1 mb-4">
              {sections.map((section) => (
                <TabsTrigger key={section} value={section} className="text-xs flex-1 min-w-[120px]">
                  {section}
                </TabsTrigger>
              ))}
            </TabsList>
            {sections.map((section) => (
              <TabsContent key={section} value={section}>
                <Accordion className="w-full">
                  {findings
                    .filter((f) => f.section === section)
                    .map((finding) => (
                      <AccordionItem key={finding.id} value={finding.id}>
                        <AccordionTrigger className="text-left">
                          <div>
                            <span className="font-medium">{finding.title}</span>
                            <p className="text-sm text-muted-foreground font-normal mt-1">
                              {finding.summary}
                            </p>
                          </div>
                        </AccordionTrigger>
                        <AccordionContent>
                          <ul className="space-y-2 ml-4">
                            {finding.details.map((detail, i) => (
                              <li key={i} className="text-sm text-muted-foreground flex items-start gap-2">
                                <span className="text-primary mt-1.5 shrink-0 w-1.5 h-1.5 rounded-full bg-primary inline-block" />
                                {detail}
                              </li>
                            ))}
                          </ul>
                          <div className="flex gap-1 mt-4">
                            {finding.sources.map((s) => (
                              <SourceLink key={s} id={s} />
                            ))}
                          </div>
                        </AccordionContent>
                      </AccordionItem>
                    ))}
                </Accordion>
              </TabsContent>
            ))}
          </Tabs>
        </TabsContent>

        {/* Daily Practices Tab */}
        <TabsContent value="practices" className="mt-6">
          <h2 className="text-xl font-semibold mb-4">Daily Practice System</h2>

          <div className="space-y-6">
            {/* Morning Ritual */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  Morning Ritual
                  <Badge variant="outline" className="font-normal">30 minutes</Badge>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="w-[100px]">Time</TableHead>
                      <TableHead>Practice</TableHead>
                      <TableHead className="w-[120px]">Skill</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {morningRitual.map((p, i) => (
                      <TableRow key={i}>
                        <TableCell className="font-mono text-xs text-muted-foreground">{p.time}</TableCell>
                        <TableCell className="text-sm">{p.practice}</TableCell>
                        <TableCell>
                          <Badge variant="outline" className="text-xs font-normal">{p.skill}</Badge>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>

            {/* Throughout the Day */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  Throughout the Day
                  <Badge variant="outline" className="font-normal">Ongoing</Badge>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {[
                    { practice: "Active listening — in one conversation, focus entirely on understanding", skill: "EI" },
                    { practice: "Intellectual standard of the week — notice clarity, precision, or your tracked standard", skill: "Critical Thinking" },
                    { practice: "Pause before reacting — create space between stimulus and response", skill: "Adaptability" },
                    { practice: 'Ask "what assumptions am I making?" before accepting information', skill: "Critical Thinking" },
                    { practice: "Tell one story instead of presenting raw data", skill: "Communication" },
                  ].map((item, i) => (
                    <li key={i} className="flex items-start justify-between gap-4">
                      <span className="text-sm flex items-start gap-2">
                        <span className="text-primary mt-1.5 shrink-0 w-1.5 h-1.5 rounded-full bg-primary inline-block" />
                        {item.practice}
                      </span>
                      <Badge variant="outline" className="text-xs font-normal shrink-0">{item.skill}</Badge>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            {/* Evening Review */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  Evening Review
                  <Badge variant="outline" className="font-normal">10 minutes</Badge>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="w-[100px]">Time</TableHead>
                      <TableHead>Practice</TableHead>
                      <TableHead className="w-[120px]">Skill</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {eveningReview.map((p, i) => (
                      <TableRow key={i}>
                        <TableCell className="font-mono text-xs text-muted-foreground">{p.time}</TableCell>
                        <TableCell className="text-sm">{p.practice}</TableCell>
                        <TableCell>
                          <Badge variant="outline" className="text-xs font-normal">{p.skill}</Badge>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>

            {/* Weekly Practices */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  Weekly Practices
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="w-[100px]">Day</TableHead>
                      <TableHead>Practice</TableHead>
                      <TableHead className="w-[80px]">Duration</TableHead>
                      <TableHead className="w-[140px]">Skill</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {weeklyPractices.map((p, i) => (
                      <TableRow key={i}>
                        <TableCell className="font-medium text-sm">{p.time}</TableCell>
                        <TableCell className="text-sm">{p.practice}</TableCell>
                        <TableCell className="text-sm text-muted-foreground">{p.duration}</TableCell>
                        <TableCell>
                          <Badge variant="outline" className="text-xs font-normal">{p.skill}</Badge>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Books Tab */}
        <TabsContent value="books" className="mt-6">
          <h2 className="text-xl font-semibold mb-4">Essential Reading List</h2>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {books.map((book, i) => (
              <Card key={i} className="bg-card/50">
                <CardHeader className="pb-2">
                  <div className="flex items-start justify-between gap-2">
                    <CardTitle className="text-base leading-tight">{book.title}</CardTitle>
                    <Badge variant="outline" className="text-[10px] shrink-0 font-normal">
                      {book.category}
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">by {book.author}</p>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">{book.description}</p>
                  {book.sourceId && (
                    <div className="mt-2">
                      <SourceLink id={book.sourceId} />
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Sources Tab */}
        <TabsContent value="sources" className="mt-6">
          <h2 className="text-xl font-semibold mb-4">Source Registry</h2>

          <div className="flex flex-col sm:flex-row gap-3 mb-4">
            <Input
              placeholder="Search sources..."
              value={sourceSearch}
              onChange={(e) => setSourceSearch(e.target.value)}
              className="sm:max-w-xs"
            />
            <div className="flex flex-wrap gap-1">
              {["all", "research", "analysis", "news", "guide", "framework", "book"].map(
                (type) => (
                  <Badge
                    key={type}
                    variant={sourceTypeFilter === type ? "default" : "outline"}
                    className="cursor-pointer capitalize"
                    onClick={() => setSourceTypeFilter(type)}
                  >
                    {type}
                  </Badge>
                )
              )}
            </div>
          </div>

          <div className="rounded-md border overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[80px]">ID</TableHead>
                  <TableHead>Title</TableHead>
                  <TableHead className="w-[120px]">Author</TableHead>
                  <TableHead className="w-[80px]">Type</TableHead>
                  <TableHead className="w-[60px]">Date</TableHead>
                  <TableHead className="w-[100px]">Relevance</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredSources.map((source) => (
                  <TableRow
                    key={source.id}
                    id={source.id}
                    className={
                      highlightedSource === source.id
                        ? "bg-blue-500/10 ring-1 ring-blue-500/30"
                        : ""
                    }
                  >
                    <TableCell className="font-mono text-xs">{source.id}</TableCell>
                    <TableCell>
                      <a
                        href={source.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm text-blue-400 hover:underline"
                      >
                        {source.title}
                      </a>
                      <div className="text-xs text-muted-foreground mt-1">
                        {source.keyClaims[0]}
                      </div>
                    </TableCell>
                    <TableCell className="text-xs text-muted-foreground">{source.author}</TableCell>
                    <TableCell>
                      <Badge variant="outline" className={`text-[10px] ${typeBadgeColors[source.type] || ""}`}>
                        {source.type}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-xs text-muted-foreground">{source.date}</TableCell>
                    <TableCell>
                      <div className="flex gap-0.5">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <span
                            key={i}
                            className={`w-2 h-2 rounded-full ${
                              i < source.relevance
                                ? "bg-primary"
                                : "bg-muted"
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
        </TabsContent>

        {/* Audit Tab */}
        <TabsContent value="audit" className="mt-6">
          <h2 className="text-xl font-semibold mb-4">Research Audit</h2>

          <div className="grid gap-6 md:grid-cols-2">
            {/* Audit Scores */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Audit Scores</CardTitle>
                <p className="text-sm text-muted-foreground">
                  Overall: <span className="font-bold text-emerald-400">{meta.auditScore}/100</span>
                </p>
              </CardHeader>
              <CardContent className="space-y-4">
                {auditResults.map((item) => (
                  <div key={item.category}>
                    <div className="flex justify-between text-sm mb-1">
                      <span>{item.category}</span>
                      <span className="flex items-center gap-2">
                        <Badge
                          variant="outline"
                          className={`text-[10px] ${
                            item.rating === "Strong"
                              ? "text-emerald-400 border-emerald-500/30"
                              : item.rating === "Adequate"
                              ? "text-amber-400 border-amber-500/30"
                              : "text-red-400 border-red-500/30"
                          }`}
                        >
                          {item.rating}
                        </Badge>
                        {item.score}%
                      </span>
                    </div>
                    <Progress value={item.score} className="h-2" />
                    <p className="text-xs text-muted-foreground mt-1">{item.notes}</p>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Coverage Assessment */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Coverage Assessment</CardTitle>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Sub-Question</TableHead>
                      <TableHead className="w-[70px]">Sources</TableHead>
                      <TableHead className="w-[90px]">Rating</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {coverageAssessment.map((item) => (
                      <TableRow key={item.subQuestion}>
                        <TableCell className="text-sm">{item.subQuestion}</TableCell>
                        <TableCell className="text-center">{item.sources || "N/A"}</TableCell>
                        <TableCell>
                          <Badge
                            variant="outline"
                            className={`text-[10px] ${
                              item.rating === "Strong"
                                ? "text-emerald-400 border-emerald-500/30"
                                : "text-amber-400 border-amber-500/30"
                            }`}
                          >
                            {item.rating}
                          </Badge>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>

            {/* Single-Source Claims */}
            <Card className="md:col-span-2">
              <CardHeader>
                <CardTitle className="text-lg">Single-Source Claims</CardTitle>
                <p className="text-sm text-muted-foreground">
                  Claims backed by only one source — lower confidence level
                </p>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Claim</TableHead>
                      <TableHead className="w-[100px]">Source</TableHead>
                      <TableHead className="w-[80px]">Risk</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {[
                      { claim: "AI could generate $2.9T in U.S. economic value by 2030", source: "src-001", risk: "Low" },
                      { claim: "83% believe AI will enhance human creativity", source: "src-002", risk: "Medium" },
                      { claim: "71% of executives rank adaptability as #1 leadership trait", source: "src-008", risk: "Low" },
                      { claim: "1-in-6 employees pretend to use AI", source: "src-007", risk: "Medium" },
                      { claim: "6-3-5 method generates 108 ideas in 30 minutes", source: "src-013", risk: "Medium" },
                    ].map((item, i) => (
                      <TableRow key={i}>
                        <TableCell className="text-sm">{item.claim}</TableCell>
                        <TableCell>
                          <SourceLink id={item.source} />
                        </TableCell>
                        <TableCell>
                          <Badge
                            variant="outline"
                            className={`text-[10px] ${
                              item.risk === "Low"
                                ? "text-emerald-400 border-emerald-500/30"
                                : "text-amber-400 border-amber-500/30"
                            }`}
                          >
                            {item.risk}
                          </Badge>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>

      {/* Footer */}
      <footer className="mt-12 pt-6 border-t text-center text-xs text-muted-foreground">
        <p>
          Deep Research Dashboard — Generated March 12, 2026 — {meta.sourceCount} sources, audit score {meta.auditScore}/100
        </p>
      </footer>
    </div>
  );
}
