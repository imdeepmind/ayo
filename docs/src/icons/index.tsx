import React from 'react';

export interface IconProps {
  width?: number;
  height?: number;
  className?: string;
}

export function DownloadIcon({ width = 17, height = 17, className }: IconProps) {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M12 4v11M7 10l5 5 5-5M5 20h14" />
    </svg>
  );
}

export function ChevronDownIcon({ width = 16, height = 16, className }: IconProps) {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M6 9l6 6 6-6" />
    </svg>
  );
}

export function CloudIcon({ width = 20, height = 20, className }: IconProps) {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M7 18a4 4 0 0 1-.5-7.97A6 6 0 0 1 18 9a4.5 4.5 0 0 1-.5 9H7z" />
    </svg>
  );
}

export function CloudUploadIcon({ width = 22, height = 22, className }: IconProps) {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M7 18a4 4 0 0 1-.5-7.97A6 6 0 0 1 18 9a4.5 4.5 0 0 1-.5 9H7z" />
      <path d="M12 12v6M9.5 14.5L12 12l2.5 2.5" />
    </svg>
  );
}

export function LockIcon({ width = 22, height = 22, className }: IconProps) {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <rect x="5" y="11" width="14" height="9" rx="2.5" />
      <path d="M8 11V8a4 4 0 0 1 8 0v3" />
    </svg>
  );
}

export function LayersIcon({ width = 22, height = 22, className }: IconProps) {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M12 3l9 5-9 5-9-5z" />
      <path d="M3 13l9 5 9-5" />
    </svg>
  );
}

export function ShieldCheckIcon({ width = 22, height = 22, className }: IconProps) {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z" />
      <path d="M9 12l2 2 4-4" />
    </svg>
  );
}

export function UserIcon({ width = 22, height = 22, className }: IconProps) {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21c0-4 3.5-6 8-6s8 2 8 6" />
    </svg>
  );
}

export function MonitorIcon({ width = 22, height = 22, className }: IconProps) {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <rect x="3" y="4" width="18" height="12" rx="2.5" />
      <path d="M8 20h8M12 16v4" />
    </svg>
  );
}

export function FileIcon({ width = 22, height = 22, className }: IconProps) {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" />
      <path d="M14 3v5h5" />
    </svg>
  );
}

export function CheckIcon({ width = 13, height = 13, className }: IconProps) {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M5 12l5 5 9-10" />
    </svg>
  );
}

export function GithubIcon({ width = 20, height = 20, className }: IconProps) {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
    </svg>
  );
}

export function MenuIcon({ width = 24, height = 24, className }: IconProps) {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <line x1="3" y1="6" x2="21" y2="6" />
      <line x1="3" y1="12" x2="21" y2="12" />
      <line x1="3" y1="18" x2="21" y2="18" />
    </svg>
  );
}

export function CloseIcon({ width = 24, height = 24, className }: IconProps) {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  );
}

export function HardDriveIcon({ width = 20, height = 20, className }: IconProps) {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <line x1="22" y1="12" x2="2" y2="12" />
      <path d="M5.45 5.11L2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z" />
      <line x1="6" y1="16" x2="6.01" y2="16" />
      <line x1="10" y1="16" x2="10.01" y2="16" />
    </svg>
  );
}

export function AwsIcon({ width = 22, height = 22, className }: IconProps) {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M7.2 12.2H5.6l-.5 1.5H3.7l2-5.4h1.4l2 5.4H7.7l-.5-1.5zm-1.2-1.1h.9l-.45-1.45L6 11.1zm5.8 2.6h-1.2l-.7-3-.7 3H8l-1.1-4.1h1.3l.55 2.7.65-2.7h1.05l.65 2.7.55-2.7h1.25l-1.1 4.1zm4.6-1.2c0 .8-.7 1.3-1.8 1.3-.7 0-1.3-.15-1.7-.4v-1c.5.25 1 .4 1.55.4.45 0 .7-.12.7-.34 0-.2-.18-.3-.65-.42-.85-.2-1.55-.52-1.55-1.25 0-.75.65-1.25 1.7-1.25.6 0 1.15.12 1.5.32v.95c-.42-.2-.9-.32-1.35-.32-.4 0-.62.11-.62.3 0 .2.2.3.68.42.85.2 1.54.52 1.54 1.29z"
        fill="#FFFFFF"
      />
      <path
        d="M19.2 16.5c-2.1 1.55-5.15 2.38-7.77 2.38-3.68 0-6.99-1.36-9.5-3.62-.2-.18-.02-.42.21-.28 2.7 1.57 6.05 2.52 9.5 2.52 2.33 0 4.89-.48 7.25-1.48.35-.15.65.23.31.48z"
        fill="#FF9900"
      />
      <path
        d="M20.1 15.48c-.27-.34-1.78-.16-2.46-.08-.21.02-.24-.16-.05-.29 1.2-.84 3.17-.6 3.4-.32.23.29-.06 2.26-1.19 3.2-.17.15-.34.07-.26-.12.25-.63.83-2.05.56-2.39z"
        fill="#FF9900"
      />
    </svg>
  );
}

export function AzureIcon({ width = 22, height = 22, className }: IconProps) {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path d="M12.95 3.5L6.7 8.95 2.5 16.5h4.3l6.15-13z" fill="#0078D4" />
      <path d="M13.6 4.4l-2.85 8.1 5.45 4-9.7 2h15L13.6 4.4z" fill="#50E6FF" />
    </svg>
  );
}

export function GcpIcon({ width = 22, height = 22, className }: IconProps) {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M15.6 10.1A5.2 5.2 0 0 0 6.3 8.4l-2.7 2.7A8.8 8.8 0 0 1 18.2 7.5l-2.6 2.6z"
        fill="#EA4335"
      />
      <path
        d="M18.2 7.5A5.2 5.2 0 0 1 17.5 18H12v-3.5h5.5a1.8 1.8 0 0 0 .2-3.6l.5-3.4z"
        fill="#4285F4"
      />
      <path
        d="M6.8 18H12v-3.5H6.8A2.3 2.3 0 0 1 4.5 12.2c0-.4.1-.8.3-1.1L2.2 8.5A5.8 5.8 0 0 0 6.8 18z"
        fill="#34A853"
      />
      <path
        d="M6.3 8.4A5.2 5.2 0 0 0 4.5 12.2c0 .4.1.8.3 1.1L2.2 10.7A8.8 8.8 0 0 1 6.3 8.4z"
        fill="#FBBC05"
      />
    </svg>
  );
}
