interface IconProps {
  size?: number;
  className?: string;
}

const strokeProps = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.5,
  strokeLinecap: "square" as const,
  strokeLinejoin: "miter" as const,
};

export function GitHubIcon({ size = 16, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.44 9.8 8.21 11.39.6.11.79-.26.79-.58v-2.23c-3.34.72-4.03-1.42-4.03-1.42-.55-1.39-1.33-1.76-1.33-1.76-1.09-.74.08-.73.08-.73 1.2.09 1.84 1.24 1.84 1.24 1.07 1.83 2.81 1.3 3.49 1 .11-.78.42-1.31.76-1.61-2.66-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.12-.3-.54-1.52.12-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6.01 0c2.29-1.55 3.3-1.23 3.3-1.23.65 1.66.24 2.88.12 3.18.77.84 1.24 1.91 1.24 3.22 0 4.61-2.81 5.62-5.48 5.92.43.37.82 1.1.82 2.22v3.29c0 .32.19.7.8.58C20.57 21.8 24 17.3 24 12c0-6.63-5.37-12-12-12Z" />
    </svg>
  );
}

export function LinkedInIcon({ size = 16, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
    </svg>
  );
}

export function EmailIcon({ size = 16, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" {...strokeProps} aria-hidden="true" className={className}>
      <rect x="2.5" y="4" width="15" height="12" />
      <path d="M3 5l7 5.25L17 5" />
    </svg>
  );
}

export function SunIcon({ size = 16, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" {...strokeProps} aria-hidden="true" className={className}>
      <circle cx="10" cy="10" r="3.5" />
      <path d="M10 2v2M10 16v2M2 10h2M16 10h2M4.3 4.3l1.4 1.4M14.3 14.3l1.4 1.4M15.7 4.3l-1.4 1.4M5.7 14.3l-1.4 1.4" />
    </svg>
  );
}

export function MoonIcon({ size = 16, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" {...strokeProps} aria-hidden="true" className={className}>
      <path d="M16.5 11.8A6.8 6.8 0 0 1 8.2 3.5a6.8 6.8 0 1 0 8.3 8.3Z" />
    </svg>
  );
}

export function MapPinIcon({ size = 14, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" {...strokeProps} aria-hidden="true" className={className}>
      <path d="M10 17.5s5.5-4.7 5.5-9a5.5 5.5 0 1 0-11 0c0 4.3 5.5 9 5.5 9Z" />
      <circle cx="10" cy="8.5" r="1.75" />
    </svg>
  );
}

export function ChevronUpIcon({ size = 16, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" {...strokeProps} aria-hidden="true" className={className}>
      <path d="M5 12.5L10 7.5l5 5" />
    </svg>
  );
}

export type CaseStudyIconName =
  | "search"
  | "layers"
  | "bug"
  | "upload"
  | "lock"
  | "blocks"
  | "cloud"
  | "wrench"
  | "catalog"
  | "bot"
  | "terminal"
  | "chart"
  | "sliders"
  | "globe"
  | "folder"
  | "play"
  | "repeat";

export function CaseStudyIcon({
  name,
  size = 18,
  className,
}: IconProps & { name: string }) {
  switch (name as CaseStudyIconName) {
    case "search":
      return (
        <svg width={size} height={size} viewBox="0 0 20 20" {...strokeProps} aria-hidden="true" className={className}>
          <circle cx="9" cy="9" r="5.5" />
          <path d="M13.2 13.2L17 17" />
        </svg>
      );
    case "layers":
      return (
        <svg width={size} height={size} viewBox="0 0 20 20" {...strokeProps} aria-hidden="true" className={className}>
          <path d="M10 3L2.5 7l7.5 4 7.5-4L10 3Z" />
          <path d="M2.5 10.5l7.5 4 7.5-4" />
          <path d="M2.5 14l7.5 4 7.5-4" />
        </svg>
      );
    case "bug":
      return (
        <svg width={size} height={size} viewBox="0 0 20 20" {...strokeProps} aria-hidden="true" className={className}>
          <rect x="6.5" y="6.5" width="7" height="9" />
          <path d="M8 6.5V4.5h4v2M3 9h3.5M13.5 9H17M3 13h3.5M13.5 13H17M10 6.5v9" />
        </svg>
      );
    case "upload":
      return (
        <svg width={size} height={size} viewBox="0 0 20 20" {...strokeProps} aria-hidden="true" className={className}>
          <path d="M10 13.5V3.5M6.5 7L10 3.5 13.5 7" />
          <path d="M3.5 13.5v3h13v-3" />
        </svg>
      );
    case "lock":
      return (
        <svg width={size} height={size} viewBox="0 0 20 20" {...strokeProps} aria-hidden="true" className={className}>
          <rect x="4" y="9" width="12" height="8" />
          <path d="M6.75 9V6.25a3.25 3.25 0 0 1 6.5 0V9" />
        </svg>
      );
    case "blocks":
      return (
        <svg width={size} height={size} viewBox="0 0 20 20" {...strokeProps} aria-hidden="true" className={className}>
          <rect x="3" y="3" width="6" height="6" />
          <rect x="11" y="3" width="6" height="6" />
          <rect x="3" y="11" width="6" height="6" />
          <rect x="11" y="11" width="6" height="6" />
        </svg>
      );
    case "cloud":
      return (
        <svg width={size} height={size} viewBox="0 0 20 20" {...strokeProps} aria-hidden="true" className={className}>
          <path d="M5.5 15.5h9.25a3.25 3.25 0 0 0 .4-6.48A5 5 0 0 0 5.4 7.7a3.5 3.5 0 0 0 .1 7.8Z" />
        </svg>
      );
    case "wrench":
      return (
        <svg width={size} height={size} viewBox="0 0 20 20" {...strokeProps} aria-hidden="true" className={className}>
          <path d="M12.5 4.2a3.8 3.8 0 0 0-4.6 5.2L3.5 13.8 6.2 16.5l4.4-4.4a3.8 3.8 0 0 0 5.2-4.6l-2.3 2.3-2.3-2.3 2.3-2.3Z" />
        </svg>
      );
    case "catalog":
      return (
        <svg width={size} height={size} viewBox="0 0 20 20" {...strokeProps} aria-hidden="true" className={className}>
          <rect x="3.5" y="3" width="13" height="14" />
          <path d="M6.5 7h7M6.5 10h7M6.5 13h4.5" />
        </svg>
      );
    case "bot":
      return (
        <svg width={size} height={size} viewBox="0 0 20 20" {...strokeProps} aria-hidden="true" className={className}>
          <rect x="3.5" y="6" width="13" height="10" />
          <path d="M10 3v3M7.5 10.5h.5M12 10.5h.5M7.5 13.5h5" />
        </svg>
      );
    case "terminal":
      return (
        <svg width={size} height={size} viewBox="0 0 20 20" {...strokeProps} aria-hidden="true" className={className}>
          <rect x="2.5" y="3.5" width="15" height="13" />
          <path d="M6 8l2.5 2L6 12M10.5 12H14" />
        </svg>
      );
    case "chart":
      return (
        <svg width={size} height={size} viewBox="0 0 20 20" {...strokeProps} aria-hidden="true" className={className}>
          <path d="M3.5 16.5h13" />
          <path d="M6 16.5v-5M10 16.5v-9M14 16.5v-7" />
        </svg>
      );
    case "sliders":
      return (
        <svg width={size} height={size} viewBox="0 0 20 20" {...strokeProps} aria-hidden="true" className={className}>
          <path d="M3 6h4M11 6h6M3 10h9M16 10h1M3 14h2M9 14h8" />
          <rect x="7" y="4.5" width="3" height="3" />
          <rect x="12" y="8.5" width="3" height="3" />
          <rect x="5" y="12.5" width="3" height="3" />
        </svg>
      );
    case "globe":
      return (
        <svg width={size} height={size} viewBox="0 0 20 20" {...strokeProps} aria-hidden="true" className={className}>
          <circle cx="10" cy="10" r="7" />
          <path d="M3 10h14M10 3a11 11 0 0 1 0 14M10 3a11 11 0 0 0 0 14" />
        </svg>
      );
    case "folder":
      return (
        <svg width={size} height={size} viewBox="0 0 20 20" {...strokeProps} aria-hidden="true" className={className}>
          <path d="M2.5 5h5l2 2h8v9h-15V5Z" />
        </svg>
      );
    case "play":
      return (
        <svg width={size} height={size} viewBox="0 0 20 20" {...strokeProps} aria-hidden="true" className={className}>
          <rect x="2.5" y="3.5" width="15" height="13" />
          <path d="M8.5 7.5L13 10l-4.5 2.5v-5Z" />
        </svg>
      );
    case "repeat":
      return (
        <svg width={size} height={size} viewBox="0 0 20 20" {...strokeProps} aria-hidden="true" className={className}>
          <path d="M14.5 4.5l2.5 2.5-2.5 2.5" />
          <path d="M3.5 9V7H17" />
          <path d="M5.5 15.5L3 13l2.5-2.5" />
          <path d="M16.5 11v2H3" />
        </svg>
      );
    default:
      return (
        <svg width={size} height={size} viewBox="0 0 20 20" {...strokeProps} aria-hidden="true" className={className}>
          <rect x="3.5" y="3.5" width="13" height="13" />
        </svg>
      );
  }
}

