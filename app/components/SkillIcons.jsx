import React from "react";
import {
  Cloud,
  Code2,
  Cpu,
  Database,
  FileCode2,
  FlaskConical,
  GitBranch,
  Layers,
  Network,
  Play,
  Server,
  Terminal,
  Wind,
  Workflow,
  Zap,
  CheckSquare,
  Box,
} from "lucide-react";

export function SkillIcon({ id, className = "h-5 w-5" }) {
  switch (id) {
    case "python":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M11.914 0C5.82 0 6.2 2.656 6.2 2.656l.007 2.752h5.814v.826H3.9S0 5.789 0 11.969c0 6.18 3.403 5.963 3.403 5.963h2.03v-2.867s-.109-3.403 3.347-3.403h5.764s3.24.052 3.24-3.133V3.184S18.275 0 11.914 0zM8.708 1.841a1.044 1.044 0 110 2.088 1.044 1.044 0 010-2.088z" />
          <path d="M12.086 24c6.094 0 5.714-2.656 5.714-2.656l-.007-2.752h-5.814v-.826h8.121S24 18.211 24 12.031c0-6.18-3.403-5.963-3.403-5.963h-2.03v2.867s.109 3.403-3.347 3.403H9.456s-3.24-.052-3.24 3.133v5.345S5.725 24 12.086 24zm3.206-1.841a1.044 1.044 0 110-2.088 1.044 1.044 0 010 2.088z" />
        </svg>
      );
    case "js-ts":
      return <FileCode2 className={className} aria-hidden="true" />;
    case "nextjs":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12c2.54 0 4.896-.79 6.835-2.138L9.65 9.852V17.4H8.025V6.6h1.682l9.462 12.38A11.957 11.957 0 0024 12c0-6.627-5.373-12-12-12zm4.65 13.758l-1.56-2.04V6.6h1.56v7.158z" />
        </svg>
      );
    case "react":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="2.1" fill="currentColor" stroke="none" />
          <ellipse cx="12" cy="12" rx="10" ry="4.2" />
          <ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(120 12 12)" />
        </svg>
      );
    case "fastapi":
      return <Zap className={className} aria-hidden="true" />;
    case "tailwindcss":
      return <Wind className={className} aria-hidden="true" />;
    case "sqlite":
      return <Database className={className} aria-hidden="true" />;
    case "aws":
      return <Cloud className={className} aria-hidden="true" />;
    case "azure":
      return <Layers className={className} aria-hidden="true" />;
    case "gcp":
      return <Server className={className} aria-hidden="true" />;
    case "oci":
      return <Box className={className} aria-hidden="true" />;
    case "terraform":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M1.44 0v7.575l6.561 3.79V3.787L1.44 0zm14.562 4.212v7.575l6.558-3.787V.425l-6.558 3.787zM8.72 4.212v7.575l6.561 3.788V8L8.72 4.212zm0 8.425V20.212L15.281 24v-7.575L8.72 12.637z" />
        </svg>
      );
    case "pytest":
      return <FlaskConical className={className} aria-hidden="true" />;
    case "github-actions":
      return <Play className={className} aria-hidden="true" />;
    case "qase":
      return <CheckSquare className={className} aria-hidden="true" />;
    case "mcp":
      return <Network className={className} aria-hidden="true" />;
    case "agentic-ai":
      return <Cpu className={className} aria-hidden="true" />;
    case "git-github":
      return <GitBranch className={className} aria-hidden="true" />;
    case "vscode-cursor":
      return <Code2 className={className} aria-hidden="true" />;
    case "coder":
      return <Terminal className={className} aria-hidden="true" />;
    default:
      return <Workflow className={className} aria-hidden="true" />;
  }
}
