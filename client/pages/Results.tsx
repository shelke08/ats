import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Check, X, ChevronLeft, Lightbulb, TrendingUp } from "lucide-react";

interface JobSelection {
  role: { id: number; title: string; icon: string };
  domain: { id: number; name: string; color: string };
}

interface AnalysisResult {
  score: number;
  scoreBreakdown: {
    sections: number;
    keywords: number;
    formatting: number;
    roleAlignment: number;
  };
  matchedKeywords: string[];
  missingKeywords: string[];
  sections: Record<string, boolean>;
  suggestions: string[];
  roleAlignment: {
    role: string;
    domain: string;
    relevantKeywords: string[];
    importantMissing: string[];
  };
}

const CircularProgress = ({ score }: { score: number }) => {
  const circumference = 2 * Math.PI * 45;
  const offset = circumference - (score / 100) * circumference;

  const getScoreColor = () => {
    if (score >= 80) return "text-green-500";
    if (score >= 60) return "text-blue-500";
    if (score >= 40) return "text-orange-500";
    return "text-red-500";
  };

  return (
    <div className="relative w-40 h-40 mx-auto mb-4">
      <svg className="w-full h-full" viewBox="0 0 100 100">
        <circle
          cx="50"
          cy="50"
          r="45"
          fill="none"
          stroke="currentColor"
          strokeWidth="8"
          className="text-muted"
        />
        <circle
          cx="50"
          cy="50"
          r="45"
          fill="none"
          stroke="currentColor"
          strokeWidth="8"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          className={`${getScoreColor()} transition-all duration-1000`}
          style={{ transform: "rotate(-90deg)", transformOrigin: "50% 50%" }}
        />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="text-center">
          <div className={`text-4xl font-bold ${getScoreColor()}`}>{score}</div>
          <div className="text-xs text-muted-foreground">out of 100</div>
        </div>
      </div>
    </div>
  );
};

const MetricBar = ({ label, value }: { label: string; value: number }) => {
  return (
    <div className="mb-4">
      <div className="flex justify-between items-center mb-2">
        <span className="text-sm font-medium text-foreground">{label}</span>
        <span className="text-sm font-bold text-primary">{value}%</span>
      </div>
      <div className="w-full bg-muted rounded-full h-2 overflow-hidden">
        <div
          className="bg-gradient-to-r from-primary to-secondary h-full rounded-full transition-all duration-500"
          style={{ width: `${value}%` }}
        ></div>
      </div>
    </div>
  );
};

const SectionCheckmark = ({
  label,
  present,
}: {
  label: string;
  present: boolean;
}) => {
  return (
    <div className="flex items-center gap-3 p-3 bg-muted rounded-lg hover:bg-muted/80 transition-all">
      <div
        className={`flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center ${
          present ? "bg-green-100" : "bg-red-100"
        }`}
      >
        {present ? (
          <Check size={16} className="text-green-600" />
        ) : (
          <X size={16} className="text-red-600" />
        )}
      </div>
      <span className="font-medium text-foreground text-sm">{label}</span>
    </div>
  );
};

const KeywordBadge = ({
  keyword,
  matched,
}: {
  keyword: string;
  matched: boolean;
}) => {
  return (
    <span
      className={`inline-block px-4 py-2 rounded-full text-sm font-medium transition-all ${
        matched
          ? "bg-green-100 text-green-700 border border-green-200"
          : "bg-red-100 text-red-700 border border-red-200"
      }`}
    >
      {keyword}
    </span>
  );
};

export default function Results() {
  const navigate = useNavigate();
  const [analysis, setAnalysis] = useState<AnalysisResult | null>(null);
  const [jobSelection, setJobSelection] = useState<JobSelection | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const storedAnalysis = sessionStorage.getItem("resumeAnalysis");
    const storedSelection = sessionStorage.getItem("jobSelection");

    if (storedAnalysis && storedSelection) {
      try {
        setAnalysis(JSON.parse(storedAnalysis));
        setJobSelection(JSON.parse(storedSelection));
      } catch (err) {
        console.error("Failed to parse results");
        navigate("/");
      }
    } else {
      navigate("/");
    }
    setIsLoading(false);
  }, [navigate]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-muted border-t-primary rounded-full animate-spin-slow mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading results...</p>
        </div>
      </div>
    );
  }

  if (!analysis || !jobSelection) {
    return null;
  }

  const scoreInterpretation =
    analysis.score >= 80
      ? { label: "Excellent", color: "text-green-600", bg: "bg-green-50" }
      : analysis.score >= 60
        ? { label: "Good", color: "text-blue-600", bg: "bg-blue-50" }
        : analysis.score >= 40
          ? { label: "Fair", color: "text-orange-600", bg: "bg-orange-50" }
          : {
              label: "Needs Improvement",
              color: "text-red-600",
              bg: "bg-red-50",
            };

  return (
    <div className="min-h-screen px-4 py-8 md:py-12">
      {/* Background accents */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl -z-10"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-secondary/5 rounded-full blur-3xl -z-10"></div>

      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8 animate-fade-in">
          <button
            onClick={() => navigate("/upload")}
            className="flex items-center gap-2 text-primary hover:text-primary/80 transition-colors font-medium focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 rounded px-2 py-1"
            aria-label="Go back to upload page"
          >
            <ChevronLeft size={20} />
            <span>Back</span>
          </button>
          <h1 className="text-3xl md:text-4xl font-bold text-foreground text-center flex-1">
            Analysis Results
          </h1>
          <div className="w-20"></div>
        </div>

        {/* Job Selection Summary */}
        <div className="bg-gradient-to-r from-primary/10 to-secondary/10 rounded-xl p-6 border border-primary/20 mb-8 animate-fade-in">
          <p className="text-sm text-muted-foreground mb-2">Analyzed for</p>
          <div className="flex flex-col md:flex-row gap-4 items-start md:items-center">
            <div>
              <p className="text-lg font-bold text-foreground">
                {jobSelection.role.title}
              </p>
              <p className="text-sm text-muted-foreground">
                {jobSelection.domain.name}
              </p>
            </div>
          </div>
        </div>

        {/* Main Score Section */}
        <div className="grid md:grid-cols-2 gap-8 mb-8">
          <div className="bg-card rounded-2xl shadow-lg p-8 animate-scale-in">
            <h2 className="text-xl font-bold text-foreground mb-2 text-center">
              ATS Score
            </h2>
            <p className="text-center text-muted-foreground text-sm mb-6">
              How well your resume is optimized for ATS and{" "}
              {jobSelection.role.title}
              role requirements
            </p>

            <CircularProgress score={analysis.score} />

            <div
              className={`text-center font-semibold text-lg ${scoreInterpretation.color}`}
            >
              {scoreInterpretation.label}
            </div>

            <p className="text-center text-sm text-muted-foreground mt-4">
              {analysis.score >= 80
                ? "🎉 Your resume is excellently optimized! You're ready to apply!"
                : analysis.score >= 60
                  ? "✅ Your resume is solid, but there's room for improvement."
                  : analysis.score >= 40
                    ? "⚡ Your resume needs improvements to better match the role requirements."
                    : "⚠️ Your resume needs significant improvements to be competitive."}
            </p>
          </div>

          {/* Score Breakdown */}
          <div className="bg-card rounded-2xl shadow-lg p-8 animate-scale-in">
            <h2 className="text-xl font-bold text-foreground mb-6">
              <TrendingUp size={24} className="inline mr-2 text-primary" />
              Score Breakdown
            </h2>

            <MetricBar
              label="Section Completeness"
              value={analysis.scoreBreakdown.sections}
            />
            <MetricBar
              label="Keyword Match"
              value={analysis.scoreBreakdown.keywords}
            />
            <MetricBar
              label="Formatting Quality"
              value={analysis.scoreBreakdown.formatting}
            />
            <MetricBar
              label="Role Alignment"
              value={analysis.scoreBreakdown.roleAlignment}
            />
          </div>
        </div>

        {/* Section Checklist */}
        <div className="bg-card rounded-2xl shadow-lg p-8 mb-8 animate-fade-in">
          <h2 className="text-2xl font-bold text-foreground mb-6">
            Resume Sections
          </h2>

          <div className="grid md:grid-cols-2 gap-4">
            {Object.entries(analysis.sections).map(([section, present]) => (
              <SectionCheckmark
                key={section}
                label={section}
                present={present}
              />
            ))}
          </div>

          <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
            <p className="text-sm text-blue-900">
              {Object.values(analysis.sections).filter(Boolean).length ===
              Object.keys(analysis.sections).length
                ? "✨ Your resume has all the important sections!"
                : "💡 Add the missing sections to improve your ATS score and completeness."}
            </p>
          </div>
        </div>

        {/* Keyword Analysis */}
        <div className="bg-card rounded-2xl shadow-lg p-8 mb-8 animate-fade-in">
          <h2 className="text-2xl font-bold text-foreground mb-6">
            Keyword Analysis
          </h2>

          {/* Matched Keywords */}
          <div className="mb-8">
            <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
              <Check size={20} className="text-green-600" />
              Matched Keywords ({analysis.matchedKeywords.length})
            </h3>
            {analysis.matchedKeywords.length > 0 ? (
              <div className="flex flex-wrap gap-3">
                {analysis.matchedKeywords.map((keyword) => (
                  <KeywordBadge
                    key={keyword}
                    keyword={keyword}
                    matched={true}
                  />
                ))}
              </div>
            ) : (
              <p className="text-muted-foreground text-sm">
                No keywords matched yet.
              </p>
            )}
          </div>

          {/* Missing Keywords */}
          <div>
            <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
              <X size={20} className="text-red-600" />
              Missing Keywords ({analysis.missingKeywords.length})
            </h3>
            {analysis.missingKeywords.length > 0 ? (
              <div className="flex flex-wrap gap-3">
                {analysis.missingKeywords.map((keyword) => (
                  <KeywordBadge
                    key={keyword}
                    keyword={keyword}
                    matched={false}
                  />
                ))}
              </div>
            ) : (
              <p className="text-muted-foreground text-sm">
                Great! No missing keywords detected.
              </p>
            )}
          </div>
        </div>

        {/* Role-Specific Insights */}
        {analysis.roleAlignment.importantMissing.length > 0 && (
          <div className="bg-card rounded-2xl shadow-lg p-8 mb-8 animate-fade-in border border-orange-200">
            <h2 className="text-2xl font-bold text-foreground mb-4 flex items-center gap-2">
              <Lightbulb size={24} className="text-orange-600" />
              Critical Keywords for {analysis.roleAlignment.role}
            </h2>
            <p className="text-muted-foreground text-sm mb-4">
              These are important technical skills that{" "}
              {analysis.roleAlignment.role}s typically have:
            </p>
            <div className="flex flex-wrap gap-2">
              {analysis.roleAlignment.importantMissing.map((kw) => (
                <span
                  key={kw}
                  className="px-3 py-1 bg-orange-100 text-orange-700 rounded-full text-sm font-medium border border-orange-200"
                >
                  {kw}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Improvement Suggestions */}
        <div className="bg-card rounded-2xl shadow-lg p-8 mb-8 animate-fade-in">
          <h2 className="text-2xl font-bold text-foreground mb-6 flex items-center gap-2">
            <Lightbulb size={24} className="text-primary" />
            Improvement Suggestions
          </h2>

          {analysis.suggestions.length > 0 ? (
            <div className="space-y-4">
              {analysis.suggestions.map((suggestion, index) => (
                <div
                  key={index}
                  className="p-4 bg-blue-50 border border-blue-200 rounded-lg hover:shadow-md transition-all"
                >
                  <div className="flex gap-3">
                    <div className="flex-shrink-0 text-blue-600 font-bold text-lg">
                      {index + 1}.
                    </div>
                    <p className="text-sm text-blue-900 leading-relaxed">
                      {suggestion}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
              <p className="text-sm text-green-900">
                ✨ Your resume is looking great! Keep it updated with your
                latest achievements and skills.
              </p>
            </div>
          )}
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col md:flex-row gap-4 justify-center mb-8">
          <button
            onClick={() => navigate("/upload")}
            className="px-8 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-all active:scale-95 shadow-lg hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
            aria-label="Upload and analyze another resume"
          >
            Analyze Another Resume
          </button>
          <button
            onClick={() => navigate("/")}
            className="px-8 py-3 bg-secondary text-secondary-foreground rounded-lg font-semibold hover:bg-secondary/90 transition-all active:scale-95 shadow-lg hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-secondary focus:ring-offset-2"
            aria-label="Change job role and domain"
          >
            Change Role & Domain
          </button>
        </div>

        {/* Footer Info */}
        <div className="bg-muted/50 rounded-xl p-6 text-center text-sm text-muted-foreground">
          <p>
            💡 These recommendations are based on ATS (Applicant Tracking
            System) optimization best practices and industry standards for{" "}
            {analysis.roleAlignment.role} positions in{" "}
            {analysis.roleAlignment.domain}.
          </p>
        </div>
      </div>
    </div>
  );
}
