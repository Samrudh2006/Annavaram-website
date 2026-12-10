import { type ReactNode } from 'react';

// Indian phone shapes that appear in the site's verified copy:
// +91-8868-239999, +91-08868-238395, 08868-239999, 9491249991
const PHONE_RE = /\+91[-\s]?0?\d{4,5}[-\s]?\d{6}|\b0\d{4}[-\s]?\d{6}\b|\b[6-9]\d{9}\b/g;

export function toTelHref(raw: string): string {
  let digits = raw.replace(/\D/g, '');
  if (digits.length > 10 && digits.startsWith('91')) digits = digits.slice(2);
  if (digits.startsWith('0')) digits = digits.slice(1);
  return `tel:+91${digits}`;
}

/** Renders text with every phone number as a tappable tel: link. */
export function linkifyPhones(text: string): ReactNode {
  const parts: ReactNode[] = [];
  let last = 0;
  let match: RegExpExecArray | null;
  PHONE_RE.lastIndex = 0;
  while ((match = PHONE_RE.exec(text)) !== null) {
    if (match.index > last) parts.push(text.slice(last, match.index));
    const value = match[0];
    parts.push(
      <a
        key={`tel-${match.index}`}
        href={toTelHref(value)}
        className="underline decoration-[#F5A623] underline-offset-2 hover:text-[#F5A623]"
      >
        {value}
      </a>
    );
    last = match.index + value.length;
  }
  if (parts.length === 0) return text;
  if (last < text.length) parts.push(text.slice(last));
  return <>{parts}</>;
}
