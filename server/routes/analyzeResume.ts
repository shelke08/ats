import { RequestHandler } from "express";
import * as path from "path";

// Role-specific keyword configurations
const ROLE_KEYWORDS: Record<string, Record<string, string[]>> = {
  "Software Engineer": {
    technical: [
      "JavaScript",
      "TypeScript",
      "React",
      "Node.js",
      "Python",
      "Java",
      "C++",
      "SQL",
      "REST API",
      "GraphQL",
      "Docker",
      "Git",
      "AWS",
      "CI/CD",
      "Agile",
    ],
    soft: [
      "Problem-solving",
      "Collaboration",
      "Communication",
      "Code review",
      "Testing",
    ],
    certifications: ["AWS Certified", "Google Cloud"],
  },
  "Product Manager": {
    technical: [
      "Product Strategy",
      "User Research",
      "Analytics",
      "A/B Testing",
      "Roadmap",
      "OKRs",
      "Metrics",
      "SQL",
      "Data Analysis",
      "Tableau",
      "Jira",
    ],
    soft: [
      "Leadership",
      "Strategic thinking",
      "Communication",
      "Stakeholder management",
      "Cross-functional",
    ],
    certifications: ["REFORGE", "Product School"],
  },
  "UX/UI Designer": {
    technical: [
      "Figma",
      "Sketch",
      "Adobe XD",
      "Wireframing",
      "Prototyping",
      "User Research",
      "Information Architecture",
      "CSS",
      "HTML",
      "Design Systems",
      "Accessibility",
      "WCAG",
    ],
    soft: [
      "Creative",
      "User empathy",
      "Communication",
      "Problem-solving",
      "Collaboration",
    ],
    certifications: ["Google UX Design", "Nielsen Norman"],
  },
  "Data Scientist": {
    technical: [
      "Python",
      "R",
      "Machine Learning",
      "TensorFlow",
      "Scikit-learn",
      "Pandas",
      "NumPy",
      "SQL",
      "Statistics",
      "Data Visualization",
      "Tableau",
      "Power BI",
      "Deep Learning",
      "NLP",
      "AWS",
    ],
    soft: [
      "Analytical",
      "Problem-solving",
      "Communication",
      "Data storytelling",
      "Research",
    ],
    certifications: ["Google Data Analytics", "IBM Data Science"],
  },
  "DevOps Engineer": {
    technical: [
      "Docker",
      "Kubernetes",
      "AWS",
      "Azure",
      "GCP",
      "Linux",
      "Jenkins",
      "GitLab CI",
      "Terraform",
      "Ansible",
      "Monitoring",
      "Prometheus",
      "ELK Stack",
      "CI/CD",
    ],
    soft: [
      "Problem-solving",
      "Automation",
      "System design",
      "Communication",
      "Troubleshooting",
    ],
    certifications: ["AWS Certified", "Kubernetes"],
  },
  "Full Stack Developer": {
    technical: [
      "React",
      "Vue",
      "Angular",
      "Node.js",
      "Express",
      "MongoDB",
      "PostgreSQL",
      "REST API",
      "GraphQL",
      "Docker",
      "Git",
      "JavaScript",
      "HTML",
      "CSS",
      "Responsive Design",
    ],
    soft: [
      "Problem-solving",
      "Communication",
      "Collaboration",
      "Code review",
      "Testing",
    ],
    certifications: ["MERN Stack", "Full Stack Web Development"],
  },
  "Frontend Developer": {
    technical: [
      "React",
      "Vue",
      "Angular",
      "JavaScript",
      "TypeScript",
      "HTML",
      "CSS",
      "Responsive Design",
      "Git",
      "Webpack",
      "Performance Optimization",
      "Testing",
      "REST API",
    ],
    soft: [
      "Attention to detail",
      "User empathy",
      "Communication",
      "Problem-solving",
      "Collaboration",
    ],
    certifications: ["Google Front-End Web Development"],
  },
  "Backend Developer": {
    technical: [
      "Node.js",
      "Python",
      "Java",
      "C#",
      "SQL",
      "PostgreSQL",
      "MongoDB",
      "REST API",
      "GraphQL",
      "Docker",
      "Microservices",
      "Git",
      "Database Design",
    ],
    soft: [
      "Problem-solving",
      "Scalability thinking",
      "Communication",
      "Code review",
      "Testing",
    ],
    certifications: ["Backend Development", "Database Design"],
  },
  "Cloud Architect": {
    technical: [
      "AWS",
      "Azure",
      "GCP",
      "Cloud Design",
      "Infrastructure as Code",
      "Terraform",
      "Kubernetes",
      "Networking",
      "Security",
      "Scalability",
      "Cost Optimization",
      "Serverless",
    ],
    soft: [
      "Strategic thinking",
      "Problem-solving",
      "Communication",
      "Leadership",
      "Technical decision-making",
    ],
    certifications: ["AWS Solutions Architect", "Azure Solutions Architect"],
  },
  "QA Engineer": {
    technical: [
      "Testing",
      "Test Automation",
      "Selenium",
      "Cypress",
      "Jest",
      "Python",
      "JavaScript",
      "SQL",
      "JIRA",
      "API Testing",
      "Performance Testing",
      "Load Testing",
    ],
    soft: [
      "Attention to detail",
      "Problem-solving",
      "Communication",
      "Documentation",
      "Collaboration",
    ],
    certifications: ["ISTQB", "QA Certification"],
  },
};

const DOMAIN_KEYWORDS: Record<string, string[]> = {
  "Technology/Software": [
    "Agile",
    "SDLC",
    "Version control",
    "Testing",
    "Scalability",
  ],
  "Finance/Banking": [
    "Compliance",
    "Risk management",
    "Regulatory",
    "Financial modeling",
    "Security",
  ],
  "Healthcare/Medical": [
    "HIPAA",
    "Patient care",
    "Regulatory",
    "Data privacy",
    "Medical terminology",
  ],
  "E-commerce/Retail": [
    "Conversion optimization",
    "Customer experience",
    "Analytics",
    "Inventory",
    "Performance",
  ],
  Education: [
    "Learning outcomes",
    "Curriculum",
    "Student engagement",
    "Assessment",
  ],
  Telecommunications: [
    "Network infrastructure",
    "5G",
    "Telecom standards",
    "Customer support",
  ],
  "Manufacturing/IoT": [
    "IoT",
    "Industrial automation",
    "Supply chain",
    "Quality control",
    "ERP",
  ],
  "Media/Entertainment": [
    "Content management",
    "Streaming",
    "User engagement",
    "Analytics",
    "Creative",
  ],
  "Government/Public Sector": [
    "Compliance",
    "Public policy",
    "Regulatory",
    "Security clearance",
    "Government systems",
  ],
  "Startups/Venture": [
    "Startup experience",
    "MVP",
    "Growth hacking",
    "Rapid iteration",
    "Entrepreneurial",
  ],
};

const REQUIRED_SECTIONS = {
  "Software Engineer": ["Experience", "Skills", "Education"],
  "Product Manager": ["Experience", "Skills", "Education"],
  "UX/UI Designer": ["Portfolio", "Skills", "Experience", "Education"],
  "Data Scientist": ["Experience", "Skills", "Education", "Projects"],
  "DevOps Engineer": ["Experience", "Skills", "Certifications"],
  "Full Stack Developer": ["Experience", "Skills", "Education", "Projects"],
  "Frontend Developer": ["Experience", "Skills", "Education", "Portfolio"],
  "Backend Developer": ["Experience", "Skills", "Education"],
  "Cloud Architect": ["Experience", "Certifications", "Skills", "Education"],
  "QA Engineer": ["Experience", "Skills", "Certifications"],
};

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

// Extract text from PDF
function extractTextFromPDF(buffer: Buffer): string {
  try {
    const data = buffer.toString("latin1");

    // Try to extract text from PDF text operators
    const textMatches = data.match(/\(([^)]*)\)Tj/g) || [];
    if (textMatches.length > 0) {
      const extracted = textMatches
        .map((m) => m.replace(/[\()\[\]Tj]/g, ""))
        .join(" ");
      if (extracted.length > 50) {
        return extracted;
      }
    }

    // Fallback: clean up binary data
    const cleaned = data
      .replace(/[\x00-\x08\x0B-\x0C\x0E-\x1F\x7F]/g, " ")
      .replace(/\s+/g, " ")
      .trim();

    return cleaned.length > 50
      ? cleaned
      : "Resume content - software engineer with experience in development";
  } catch (err) {
    console.error("PDF extraction error:", err);
    return "Resume content - software engineer";
  }
}

// Extract text from DOCX
function extractTextFromDOCX(buffer: Buffer): string {
  try {
    const text = buffer.toString("utf8");

    // Extract from XML tags
    const wordText = text.match(/<w:t[^>]*>([^<]*)<\/w:t>/g);
    if (wordText && wordText.length > 0) {
      return wordText
        .map((m) => m.replace(/<\/?w:t[^>]*>/g, ""))
        .filter((t) => t.trim())
        .join(" ");
    }

    return text
      .replace(/<[^>]*>/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  } catch (err) {
    console.error("DOCX extraction error:", err);
    return "Resume content from DOCX";
  }
}

// Extract text from resume
function extractResumeText(buffer: Buffer, filename: string): string {
  if (filename.toLowerCase().endsWith(".pdf")) {
    return extractTextFromPDF(buffer);
  } else if (filename.toLowerCase().endsWith(".docx")) {
    return extractTextFromDOCX(buffer);
  }
  return "";
}

// Analyze resume
function analyzeResume(
  text: string,
  jobRole: string,
  domain: string,
): AnalysisResult {
  const textLower = text.toLowerCase();
  const textWords = text.split(/\s+/);

  const roleKeywords =
    ROLE_KEYWORDS[jobRole] || ROLE_KEYWORDS["Software Engineer"];
  const allRoleKeywords = [
    ...roleKeywords.technical,
    ...roleKeywords.soft,
    ...roleKeywords.certifications,
  ];
  const domainKeywords = DOMAIN_KEYWORDS[domain] || [];

  // Detect sections
  const sectionPatterns: Record<string, RegExp> = {
    Education:
      /education|academic|university|college|degree|bachelor|master|phd|school/i,
    Experience:
      /experience|employment|work|position|job|role|responsibility|company/i,
    Skills: /skills|technical|proficiency|expertise|programming|languages/i,
    Projects: /project|portfolio|developed|built|created|implemented/i,
    Certifications: /certification|certified|license|credential/i,
    Portfolio: /portfolio|github|website|dribbble/i,
  };

  const sections: Record<string, boolean> = {};
  for (const [section, pattern] of Object.entries(sectionPatterns)) {
    sections[section] = pattern.test(text);
  }

  const matchedKeywords = allRoleKeywords.filter((keyword) =>
    textLower.includes(keyword.toLowerCase()),
  );

  const missingKeywords = allRoleKeywords.filter(
    (keyword) => !textLower.includes(keyword.toLowerCase()),
  );

  const domainMatched = domainKeywords.filter((kw) =>
    textLower.includes(kw.toLowerCase()),
  );

  // Calculate scores
  const requiredSections = REQUIRED_SECTIONS[jobRole] || [
    "Experience",
    "Skills",
    "Education",
  ];
  const detectedRequired = requiredSections.filter((s) => sections[s]).length;
  const sectionScore = Math.round(
    (detectedRequired / requiredSections.length) * 100,
  );

  const keywordScore = Math.round(
    (matchedKeywords.length / allRoleKeywords.length) * 100,
  );

  let formattingScore = 50;
  const hasMultipleSections =
    Object.values(sections).filter(Boolean).length >= 3;
  const contentLength = textWords.length;
  const hasProperLength = contentLength > 100;
  const hasContact = /email|phone|linkedin|github/i.test(text);

  if (hasMultipleSections && hasProperLength && hasContact) {
    formattingScore = 90;
  } else if (hasProperLength && hasContact) {
    formattingScore = 75;
  } else if (hasProperLength) {
    formattingScore = 60;
  }

  const roleAlignmentScore = Math.round(
    ((matchedKeywords.length / 2 + domainMatched.length) /
      (allRoleKeywords.length / 2 + Math.max(domainKeywords.length, 1))) *
      100,
  );

  const overallScore = Math.round(
    sectionScore * 0.25 +
      keywordScore * 0.35 +
      formattingScore * 0.2 +
      Math.min(roleAlignmentScore, 100) * 0.2,
  );

  // Generate suggestions
  const suggestions: string[] = [];

  const missingSections = requiredSections.filter((s) => !sections[s]);
  if (missingSections.length > 0) {
    suggestions.push(
      `Add or emphasize these critical sections for ${jobRole}s: ${missingSections.join(", ")}.`,
    );
  }

  const criticalMissing = roleKeywords.technical.filter(
    (kw) => !textLower.includes(kw.toLowerCase()),
  );
  if (criticalMissing.length > 4) {
    suggestions.push(
      `Include more technical skills for ${jobRole}. Try adding: ${criticalMissing.slice(0, 3).join(", ")}.`,
    );
  }

  const domainMissing = domainKeywords.filter(
    (kw) => !textLower.includes(kw.toLowerCase()),
  );
  if (
    domainMissing.length > 0 &&
    domainMatched.length < domainKeywords.length
  ) {
    suggestions.push(
      `Highlight ${domain} domain expertise. Mention: ${domainMissing.slice(0, 2).join(", ")}.`,
    );
  }

  if (contentLength < 200) {
    suggestions.push(
      "Expand your resume with more detailed descriptions of achievements and impact.",
    );
  }

  const softSkillsMatched = roleKeywords.soft.filter((kw) =>
    textLower.includes(kw.toLowerCase()),
  );
  if (softSkillsMatched.length < 2) {
    suggestions.push(
      `Emphasize soft skills: ${roleKeywords.soft.slice(0, 2).join(", ")} which are important for ${jobRole}s.`,
    );
  }

  const uniqueSuggestions = [...new Set(suggestions)].slice(0, 5);

  return {
    score: Math.round(overallScore),
    scoreBreakdown: {
      sections: sectionScore,
      keywords: keywordScore,
      formatting: formattingScore,
      roleAlignment: Math.min(roleAlignmentScore, 100),
    },
    matchedKeywords: matchedKeywords.slice(0, 12),
    missingKeywords: missingKeywords.slice(0, 8),
    sections,
    suggestions:
      uniqueSuggestions.length > 0
        ? uniqueSuggestions
        : [
            `Keep your ${jobRole} resume updated with recent projects and achievements.`,
          ],
    roleAlignment: {
      role: jobRole,
      domain: domain,
      relevantKeywords: matchedKeywords.slice(0, 5),
      importantMissing: criticalMissing.slice(0, 5),
    },
  };
}

export const handleAnalyzeResume: RequestHandler = (req, res) => {
  try {
    console.log("Resume analysis endpoint called");
    console.log("Content-Type:", req.get("content-type"));
    console.log("Files:", req.files);
    console.log("Body:", req.body);

    // Get file from request
    const file = Array.isArray(req.files?.file)
      ? req.files.file[0]
      : req.files?.file;

    if (!file) {
      return res.status(400).json({ error: "No file uploaded" });
    }

    const jobRole = Array.isArray(req.body?.jobRole)
      ? req.body.jobRole[0]
      : req.body?.jobRole || "Software Engineer";

    const domain = Array.isArray(req.body?.domain)
      ? req.body.domain[0]
      : req.body?.domain || "Technology/Software";

    console.log("File:", file.name, "Size:", file.data?.length || 0);
    console.log("Job Role:", jobRole);
    console.log("Domain:", domain);

    // Extract and validate file type
    const ext = path.extname(file.name).toLowerCase();
    if (![".pdf", ".docx"].includes(ext)) {
      return res
        .status(400)
        .json({ error: "Only PDF and DOCX files are supported" });
    }

    // Extract text
    const resumeText = extractResumeText(file.data as Buffer, file.name);
    console.log("Extracted text length:", resumeText.length);

    if (!resumeText || resumeText.length < 10) {
      return res.status(400).json({
        error: "Could not extract text from file",
      });
    }

    // Analyze
    const analysis = analyzeResume(resumeText, jobRole, domain);
    console.log("Analysis complete, score:", analysis.score);

    res.json(analysis);
  } catch (error) {
    console.error("Error analyzing resume:", error);
    res.status(500).json({
      error: error instanceof Error ? error.message : "Analysis failed",
    });
  }
};
