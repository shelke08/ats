import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Upload, FileText, AlertCircle, ChevronLeft } from "lucide-react";

interface JobSelection {
  role: { id: number; title: string; icon: string };
  domain: { id: number; name: string; color: string };
}

export default function Index() {
  const [file, setFile] = useState<File | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [jobSelection, setJobSelection] = useState<JobSelection | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const stored = sessionStorage.getItem("jobSelection");
    if (stored) {
      setJobSelection(JSON.parse(stored));
    } else {
      // Redirect to role selection if no job role selected
      navigate("/");
    }
  }, [navigate]);

  const handleDragEnter = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const validateFile = (f: File): boolean => {
    const validTypes = [
      "application/pdf",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    ];
    const maxSize = 5 * 1024 * 1024; // 5MB

    if (!validTypes.includes(f.type)) {
      setError("Please upload a PDF or DOCX file");
      return false;
    }

    if (f.size > maxSize) {
      setError("File size must be less than 5MB");
      return false;
    }

    return true;
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    setError(null);

    const droppedFiles = e.dataTransfer.files;
    if (droppedFiles.length > 0) {
      const droppedFile = droppedFiles[0];
      if (validateFile(droppedFile)) {
        setFile(droppedFile);
      }
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setError(null);
    const files = e.currentTarget.files;
    if (files && files.length > 0) {
      const selectedFile = files[0];
      if (validateFile(selectedFile)) {
        setFile(selectedFile);
      }
    }
  };

  const handleAnalyze = async () => {
    if (!file || !jobSelection) {
      setError("Please select a file first");
      return;
    }

    setIsAnalyzing(true);
    setError(null);

    try {
      console.log("Starting analysis for:", file.name);
      const formData = new FormData();
      formData.append("file", file);
      formData.append("jobRole", jobSelection.role.title);
      formData.append("domain", jobSelection.domain.name);

      console.log("Sending to analyzeResume function...");
      const response = await fetch("/.netlify/functions/analyzeResume", {
        method: "POST",
        body: formData,
      });

      console.log("Response status:", response.status);

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        const errorMsg = errorData?.error || `HTTP ${response.status}`;
        throw new Error(`Failed to analyze resume: ${errorMsg}`);
      }

      const data = await response.json();
      console.log("Analysis successful, score:", data.score);

      // Store results in session storage for the results page
      sessionStorage.setItem("resumeAnalysis", JSON.stringify(data));
      sessionStorage.setItem("jobSelection", JSON.stringify(jobSelection));
      navigate("/results");
    } catch (err) {
      const errorMessage =
        err instanceof Error
          ? err.message
          : "An error occurred while analyzing your resume. Please try again.";
      console.error("Analysis error:", errorMessage);
      setError(errorMessage);
      setIsAnalyzing(false);
    }
  };

  if (!jobSelection) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-muted border-t-primary rounded-full animate-spin-slow mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 py-12">
      {/* Background gradient accent */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl -z-10"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-secondary/5 rounded-full blur-3xl -z-10"></div>

      <div className="w-full max-w-md">
        {/* Back Button */}
        <button
          onClick={() => navigate("/")}
          className="flex items-center gap-2 text-primary hover:text-primary/80 transition-colors font-medium mb-6 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 rounded px-2 py-1"
          aria-label="Go back to role selection"
        >
          <ChevronLeft size={20} />
          <span>Change Role</span>
        </button>

        {/* Header */}
        <div className="text-center mb-8 animate-fade-in">
          <div className="inline-block bg-primary/10 px-4 py-2 rounded-full mb-4">
            <p className="text-sm font-semibold text-primary">
              {jobSelection.role.title} • {jobSelection.domain.name}
            </p>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-3 leading-tight">
            Check how ATS-friendly your resume is
          </h1>
          <p className="text-lg text-muted-foreground">
            Upload your resume and get instant feedback tailored for your role
          </p>
        </div>

        {/* Upload Card */}
        <div className="bg-card rounded-2xl shadow-lg p-8 mb-6 animate-scale-in">
          <div
            onDragEnter={handleDragEnter}
            onDragLeave={handleDragLeave}
            onDragOver={handleDragOver}
            onDrop={handleDrop}
            className={`border-2 border-dashed rounded-xl p-8 text-center transition-all duration-300 cursor-pointer focus-within:ring-2 focus-within:ring-primary focus-within:ring-offset-2 ${
              isDragging
                ? "border-primary bg-primary/5 scale-105"
                : "border-muted hover:border-primary/50 hover:bg-primary/2"
            }`}
            role="region"
            aria-label="File drop zone"
          >
            <input
              ref={fileInputRef}
              type="file"
              accept=".pdf,.docx"
              onChange={handleFileChange}
              className="hidden"
              aria-label="Upload resume file"
            />

            <div className="flex justify-center mb-4">
              {file ? (
                <div className="flex items-center justify-center w-12 h-12 rounded-full bg-primary/10">
                  <FileText className="text-primary" size={24} />
                </div>
              ) : (
                <div className="flex items-center justify-center w-12 h-12 rounded-full bg-muted">
                  <Upload className="text-muted-foreground" size={24} />
                </div>
              )}
            </div>

            {file ? (
              <>
                <p className="text-sm font-semibold text-foreground mb-1">
                  {file.name}
                </p>
                <p className="text-xs text-muted-foreground mb-4">
                  {(file.size / 1024).toFixed(2)} KB
                </p>
                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="text-sm text-primary hover:underline transition-all"
                >
                  Change file
                </button>
              </>
            ) : (
              <>
                <p className="text-sm font-semibold text-foreground mb-1">
                  Drag and drop your resume here
                </p>
                <p className="text-xs text-muted-foreground mb-4">or</p>
                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="text-sm text-primary hover:underline transition-all"
                >
                  browse files
                </button>
                <p className="text-xs text-muted-foreground mt-4">
                  Supported: PDF, DOCX (max 5MB)
                </p>
              </>
            )}
          </div>

          {/* Error Message */}
          {error && (
            <div className="mt-4 flex items-center gap-3 bg-red-50 border border-red-200 rounded-lg p-4 animate-fade-in">
              <AlertCircle className="text-red-600" size={20} />
              <p className="text-sm text-red-700">{error}</p>
            </div>
          )}

          {/* Analyze Button */}
          <button
            onClick={handleAnalyze}
            disabled={!file || isAnalyzing}
            aria-busy={isAnalyzing}
            aria-label={
              isAnalyzing ? "Analyzing your resume" : "Analyze resume"
            }
            className={`w-full mt-6 px-6 py-3 rounded-lg font-semibold transition-all duration-200 flex items-center justify-center gap-2 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 ${
              !file || isAnalyzing
                ? "bg-muted text-muted-foreground cursor-not-allowed"
                : "bg-primary text-primary-foreground hover:bg-primary/90 active:scale-95 shadow-lg hover:shadow-xl"
            }`}
          >
            {isAnalyzing ? (
              <>
                <div className="w-4 h-4 border-2 border-primary-foreground border-t-transparent rounded-full animate-spin-slow"></div>
                Analyzing...
              </>
            ) : (
              <>
                <Upload size={20} />
                Analyze Resume
              </>
            )}
          </button>
        </div>

        {/* Info */}
        <div className="text-center text-xs text-muted-foreground">
          <p>Your resume is processed securely and never stored.</p>
        </div>
      </div>
    </div>
  );
}
