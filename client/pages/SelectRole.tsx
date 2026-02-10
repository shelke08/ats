import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight, Briefcase, Code } from "lucide-react";

const JOB_ROLES = [
  { id: 1, title: "Software Engineer", icon: "💻" },
  { id: 2, title: "Product Manager", icon: "📊" },
  { id: 3, title: "UX/UI Designer", icon: "🎨" },
  { id: 4, title: "Data Scientist", icon: "📈" },
  { id: 5, title: "DevOps Engineer", icon: "⚙️" },
  { id: 6, title: "Full Stack Developer", icon: "🔗" },
  { id: 7, title: "Frontend Developer", icon: "🖥️" },
  { id: 8, title: "Backend Developer", icon: "📡" },
  { id: 9, title: "Cloud Architect", icon: "☁️" },
  { id: 10, title: "QA Engineer", icon: "✅" },
];

const DOMAINS = [
  { id: 1, name: "Technology/Software", color: "from-blue-400 to-blue-600" },
  { id: 2, name: "Finance/Banking", color: "from-green-400 to-green-600" },
  { id: 3, name: "Healthcare/Medical", color: "from-red-400 to-red-600" },
  { id: 4, name: "E-commerce/Retail", color: "from-orange-400 to-orange-600" },
  { id: 5, name: "Education", color: "from-purple-400 to-purple-600" },
  { id: 6, name: "Telecommunications", color: "from-indigo-400 to-indigo-600" },
  { id: 7, name: "Manufacturing/IoT", color: "from-yellow-400 to-yellow-600" },
  { id: 8, name: "Media/Entertainment", color: "from-pink-400 to-pink-600" },
  {
    id: 9,
    name: "Government/Public Sector",
    color: "from-slate-400 to-slate-600",
  },
  { id: 10, name: "Startups/Venture", color: "from-cyan-400 to-cyan-600" },
];

export default function SelectRole() {
  const [selectedRole, setSelectedRole] = useState<number | null>(null);
  const [selectedDomain, setSelectedDomain] = useState<number | null>(null);
  const navigate = useNavigate();

  const handleContinue = () => {
    if (!selectedRole || !selectedDomain) return;

    const roleData = JOB_ROLES.find((r) => r.id === selectedRole);
    const domainData = DOMAINS.find((d) => d.id === selectedDomain);

    // Store selection in session storage
    sessionStorage.setItem(
      "jobSelection",
      JSON.stringify({
        role: roleData,
        domain: domainData,
      }),
    );

    navigate("/upload");
  };

  const isComplete = selectedRole && selectedDomain;

  return (
    <div className="min-h-screen px-4 py-12 md:py-16">
      {/* Background gradient accents */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl -z-10"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-secondary/5 rounded-full blur-3xl -z-10"></div>

      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12 animate-fade-in">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4 leading-tight">
            Let's Optimize Your Resume
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Select your target job role and industry domain so we can tailor our
            analysis to match what employers are looking for in your field.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 mb-12">
          {/* Job Roles Section */}
          <div className="animate-scale-in">
            <div className="flex items-center gap-2 mb-6">
              <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-primary/10">
                <Briefcase className="text-primary" size={20} />
              </div>
              <h2 className="text-2xl font-bold text-foreground">Job Role</h2>
              <span className="ml-auto text-sm font-semibold text-primary">
                {selectedRole ? "Selected ✓" : "Select one"}
              </span>
            </div>

            <div className="space-y-3">
              {JOB_ROLES.map((role) => (
                <button
                  key={role.id}
                  onClick={() => setSelectedRole(role.id)}
                  className={`w-full p-4 rounded-lg border-2 text-left transition-all duration-200 flex items-center gap-3 ${
                    selectedRole === role.id
                      ? "border-primary bg-primary/10 shadow-lg"
                      : "border-muted hover:border-primary/50 hover:bg-muted/50"
                  }`}
                >
                  <span className="text-2xl">{role.icon}</span>
                  <span className="font-semibold text-foreground">
                    {role.title}
                  </span>
                  {selectedRole === role.id && (
                    <span className="ml-auto text-primary font-bold">✓</span>
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Domain Section */}
          <div className="animate-scale-in">
            <div className="flex items-center gap-2 mb-6">
              <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-primary/10">
                <Code className="text-primary" size={20} />
              </div>
              <h2 className="text-2xl font-bold text-foreground">
                Industry Domain
              </h2>
              <span className="ml-auto text-sm font-semibold text-primary">
                {selectedDomain ? "Selected ✓" : "Select one"}
              </span>
            </div>

            <div className="space-y-3">
              {DOMAINS.map((domain) => (
                <button
                  key={domain.id}
                  onClick={() => setSelectedDomain(domain.id)}
                  className={`w-full p-4 rounded-lg border-2 text-left transition-all duration-200 flex items-center justify-between ${
                    selectedDomain === domain.id
                      ? "border-primary bg-primary/10 shadow-lg"
                      : "border-muted hover:border-primary/50 hover:bg-muted/50"
                  }`}
                >
                  <span className="font-semibold text-foreground">
                    {domain.name}
                  </span>
                  {selectedDomain === domain.id && (
                    <span className="text-primary font-bold">✓</span>
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Selection Summary */}
        {isComplete && (
          <div className="bg-card rounded-xl p-6 border border-primary/20 mb-8 animate-fade-in">
            <h3 className="font-semibold text-foreground mb-3">
              Your Selection
            </h3>
            <div className="flex flex-col md:flex-row gap-4 items-start md:items-center">
              <div className="flex-1">
                <p className="text-sm text-muted-foreground">Job Role</p>
                <p className="text-lg font-semibold text-foreground">
                  {JOB_ROLES.find((r) => r.id === selectedRole)?.title}
                </p>
              </div>
              <div className="hidden md:block text-primary">→</div>
              <div className="flex-1">
                <p className="text-sm text-muted-foreground">Industry Domain</p>
                <p className="text-lg font-semibold text-foreground">
                  {DOMAINS.find((d) => d.id === selectedDomain)?.name}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Continue Button */}
        <div className="flex justify-center">
          <button
            onClick={handleContinue}
            disabled={!isComplete}
            className={`flex items-center gap-3 px-8 py-4 rounded-lg font-semibold transition-all duration-200 ${
              isComplete
                ? "bg-primary text-primary-foreground hover:bg-primary/90 active:scale-95 shadow-lg hover:shadow-xl cursor-pointer"
                : "bg-muted text-muted-foreground cursor-not-allowed"
            }`}
          >
            <span>Continue to Upload Resume</span>
            <ArrowRight size={20} />
          </button>
        </div>

        {/* Info */}
        <div className="mt-12 p-6 bg-blue-50 border border-blue-200 rounded-lg text-center">
          <p className="text-sm text-blue-900">
            💡 We'll use your job role and industry to provide targeted feedback
            on keywords, skills, and formatting that matter most in your field.
          </p>
        </div>
      </div>
    </div>
  );
}
