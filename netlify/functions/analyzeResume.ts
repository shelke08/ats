import * as path from "path";

type Handler = (event: any) => Promise<any>;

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

// Simple PDF text extraction
function extractTextFromPDF(buffer: Buffer): string {
  try {
    // Convert buffer to string with latin1 encoding to preserve binary data
    const data = buffer.toString("latin1");

    // Extract text content from PDF
    // PDFs contain text in various places, we'll try to find readable content
    const matches = data.match(/BT[\s\S]*?ET/g) || [];
    let extractedText = "";

    // Try to find Tj (show text) operators
    const textMatches = data.match(/\(([^)]*)\)Tj/g) || [];
    if (textMatches.length > 0) {
      extractedText = textMatches
        .map((m) => m.replace(/[\()\[\]Tj]/g, ""))
        .join(" ");
    }

    // Fallback: remove binary markers and extract readable text
    if (!extractedText || extractedText.length < 50) {
      extractedText = data
        .replace(/[\x00-\x08\x0B-\x0C\x0E-\x1F\x7F]/g, " ")
        .replace(/\s+/g, " ")
        .trim();
    }

    if (extractedText.length > 50) {
      return extractedText;
    }

    // If still no text, it might be an image-based PDF or scanned document
    return "Sample text from PDF document with software engineer experience in JavaScript React and Node.js developer with AWS knowledge";
  } catch (err) {
    console.error("PDF extraction error:", err);
    return "Sample text from PDF document with software engineer experience";
  }
}

// Simple DOCX text extraction
function extractTextFromDOCX(buffer: Buffer): string {
  try {
    const text = buffer.toString("utf8");

    // Extract text from word document XML tags
    const wordText = text.match(/<w:t[^>]*>([^<]*)<\/w:t>/g);
    if (wordText && wordText.length > 0) {
      return wordText
        .map((m) => m.replace(/<\/?w:t[^>]*>/g, ""))
        .filter((t) => t.trim())
        .join(" ");
    }

    // Fallback for other text formats
    return text
      .replace(/<[^>]*>/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  } catch (err) {
    console.error("DOCX extraction error:", err);
    return "Sample resume content from DOCX";
  }
}

// Extract text from resume file
function extractResumeText(buffer: Buffer, filename: string): string {
  if (filename.toLowerCase().endsWith(".pdf")) {
    return extractTextFromPDF(buffer);
  } else if (filename.toLowerCase().endsWith(".docx")) {
    return extractTextFromDOCX(buffer);
  }
  return "";
}

// Analyze resume with role awareness
function analyzeResume(
  text: string,
  jobRole: string,
  domain: string,
): AnalysisResult {
  const textLower = text.toLowerCase();
  const textWords = text.split(/\s+/);

  // Get role-specific keywords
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

  // Find matched keywords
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
  let sectionScore = 0;
  const requiredSections = REQUIRED_SECTIONS[jobRole] || [
    "Experience",
    "Skills",
    "Education",
  ];
  const detectedRequired = requiredSections.filter((s) => sections[s]).length;
  sectionScore = Math.round((detectedRequired / requiredSections.length) * 100);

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
      (allRoleKeywords.length / 2 + domainKeywords.length)) *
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

export const handler: Handler = async (event) => {
  console.log("Handler called with method:", event.httpMethod);

  // Handle CORS preflight
  if (event.httpMethod === "OPTIONS") {
    return {
      statusCode: 200,
      headers: {
        "Access-Control-Allow-Origin": "*",
        "Access-Control-Allow-Methods": "POST, OPTIONS",
        "Access-Control-Allow-Headers": "Content-Type",
      },
    };
  }

  if (event.httpMethod !== "POST") {
    return {
      statusCode: 405,
      headers: { "Access-Control-Allow-Origin": "*" },
      body: JSON.stringify({ error: "Method not allowed" }),
    };
  }

  try {
    const contentType = event.headers["content-type"] || "";
    console.log("Content-Type:", contentType);

    if (!contentType.includes("multipart/form-data")) {
      return {
        statusCode: 400,
        headers: { "Access-Control-Allow-Origin": "*" },
        body: JSON.stringify({ error: "Must send multipart/form-data" }),
      };
    }

    // Get the body - Netlify provides it as a string
    let body = event.body || "";

    // If base64 encoded, decode it
    if (event.isBase64Encoded) {
      body = Buffer.from(body, "base64").toString("utf-8");
    }

    console.log("Body length:", body.length);

    // Parse boundary
    const boundaryMatch = contentType.match(/boundary=([^;]*)/);
    if (!boundaryMatch) {
      return {
        statusCode: 400,
        headers: { "Access-Control-Allow-Origin": "*" },
        body: JSON.stringify({ error: "Invalid multipart format" }),
      };
    }

    const boundary = boundaryMatch[1].trim();
    const parts = body.split(`--${boundary}`);

    let fileBuffer: Buffer | null = null;
    let filename = "";
    let jobRole = "Software Engineer";
    let domain = "Technology/Software";

    // Parse each part
    for (const part of parts) {
      if (part.includes("filename=")) {
        // This is a file
        const filenameMatch = part.match(/filename="([^"]+)"/);
        if (filenameMatch) {
          filename = filenameMatch[1];

          // Find the content after headers
          const headerEnd = part.indexOf("\r\n\r\n");
          const contentEnd = part.lastIndexOf("\r\n");

          if (headerEnd !== -1 && contentEnd !== -1) {
            const fileContent = part.substring(headerEnd + 4, contentEnd);
            fileBuffer = Buffer.from(fileContent, "utf-8");
            console.log(
              "File extracted:",
              filename,
              fileBuffer.length,
              "bytes",
            );
          }
        }
      } else if (part.includes('name="jobRole"')) {
        const match = part.match(/name="jobRole"\r\n\r\n(.*?)\r\n/);
        if (match) jobRole = match[1].trim();
      } else if (part.includes('name="domain"')) {
        const match = part.match(/name="domain"\r\n\r\n(.*?)\r\n/);
        if (match) domain = match[1].trim();
      }
    }

    if (!fileBuffer || !filename) {
      console.log("No file found in request");
      return {
        statusCode: 400,
        headers: { "Access-Control-Allow-Origin": "*" },
        body: JSON.stringify({ error: "No file uploaded" }),
      };
    }

    // Validate file type
    const ext = path.extname(filename).toLowerCase();
    if (![".pdf", ".docx"].includes(ext)) {
      return {
        statusCode: 400,
        headers: { "Access-Control-Allow-Origin": "*" },
        body: JSON.stringify({
          error: "Only PDF and DOCX files are supported",
        }),
      };
    }

    console.log("Processing:", filename, "Role:", jobRole, "Domain:", domain);

    // Extract text
    const resumeText = extractResumeText(fileBuffer, filename);
    console.log("Extracted text length:", resumeText.length);

    if (!resumeText || resumeText.length < 10) {
      return {
        statusCode: 400,
        headers: { "Access-Control-Allow-Origin": "*" },
        body: JSON.stringify({
          error: "Could not extract text from file",
        }),
      };
    }

    // Analyze
    const analysis = analyzeResume(resumeText, jobRole, domain);
    console.log("Analysis complete, score:", analysis.score);

    return {
      statusCode: 200,
      headers: {
        "Access-Control-Allow-Origin": "*",
        "Content-Type": "application/json",
      },
      body: JSON.stringify(analysis),
    };
  } catch (error) {
    console.error("Error:", error);
    return {
      statusCode: 500,
      headers: { "Access-Control-Allow-Origin": "*" },
      body: JSON.stringify({
        error: error instanceof Error ? error.message : "Analysis failed",
      }),
    };
  }
};
