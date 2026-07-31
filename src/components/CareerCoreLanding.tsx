import { useState, type CSSProperties, type ReactNode } from "react";

// ─── Local assets ───────────────────────────────────────────────────────────
const imgLandingHero = "/images/landinghero.png";
const imgNewStandard = "/images/newstandard.png";
const imgLogo = "/images/logo.png";

// ─── Design Tokens ─────────────────────────────────────────────────────────
const C = {
  navy: "#071e4f",
  navyLight: "#0a317b",
  navyMedium: "#0d3d97",
  teal: "#189b9a",
  tealBright: "#1dbfbe",
  orange: "#fd8e0c",
  textPrimary: "#eef3fa",
  textSecondary: "#93b8d8",
  textMuted: "#6a8aaa",
  borderSubtle: "rgba(24,155,154,0.25)",
  borderFaint: "rgba(255,255,255,0.1)",
  cardBg: "rgba(255,255,255,0.03)",
  cardBorder: "rgba(255,255,255,0.07)",
  tealGlass: "rgba(24,155,154,0.08)",
  tealGlassBorder: "rgba(24,155,154,0.25)",
  modalInputBorder: "rgba(147,184,216,0.35)",
};

const modalFieldStyle: CSSProperties = {
  width: "100%",
  background: C.navy,
  border: `0.667px solid ${C.modalInputBorder}`,
  borderRadius: 6,
  padding: "13px 14px",
  fontFamily: "'Space Grotesk', sans-serif",
  fontSize: 14,
  color: C.textPrimary,
};

const modalLabelStyle: CSSProperties = {
  display: "block",
  fontFamily: "'DM Mono', monospace",
  fontSize: 10,
  color: C.textSecondary,
  letterSpacing: "0.12em",
  textTransform: "uppercase",
  marginBottom: 8,
};

// ─── Icons ─────────────────────────────────────────────────────────────────

const ArrowRightIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <path d="M3 8H13M13 8L9 4M13 8L9 12" stroke="#000" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const PlayCircleIcon = () => (
  <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
    <circle cx="9" cy="9" r="7.5" stroke={C.tealBright} strokeWidth="1.2" />
    <path d="M7.5 6.2L12.2 9L7.5 11.8V6.2Z" fill={C.tealBright} />
  </svg>
);

const PhoneIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true" style={{ transform: "rotate(-18deg)" }}>
    <path
      d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"
      stroke={C.textPrimary}
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const AboutFeatureIcon = ({ type }: { type: "iso" | "faculty" | "hybrid" | "cert" }) => {
  if (type === "iso") {
    return (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="12" fill={C.tealBright} />
        <path d="M7.5 12L10.5 15L16.5 9" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }

  if (type === "faculty") {
    return (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="7.5" cy="8.5" r="2.2" fill={C.orange} />
        <path d="M4 17.5C4 15.6 5.6 14.2 7.5 14.2C9.4 14.2 11 15.6 11 17.5" fill={C.orange} />
        <circle cx="12" cy="7.5" r="2.8" fill={C.orange} />
        <path d="M7.5 17.5C7.5 14.8 9.5 12.8 12 12.8C14.5 12.8 16.5 14.8 16.5 17.5" fill={C.orange} />
        <circle cx="16.5" cy="8.5" r="2.2" fill={C.orange} />
        <path d="M13 17.5C13 15.6 14.6 14.2 16.5 14.2C18.4 14.2 20 15.6 20 17.5" fill={C.orange} />
      </svg>
    );
  }

  if (type === "hybrid") {
    return (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="9" stroke={C.orange} strokeWidth="1.5" />
        <ellipse cx="12" cy="12" rx="4.5" ry="9" stroke={C.orange} strokeWidth="1.5" />
        <path d="M3 12H21" stroke={C.orange} strokeWidth="1.5" />
        <path d="M4.5 8H19.5M4.5 16H19.5" stroke={C.orange} strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    );
  }

  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 4L14.1 9.1H19.6L15.2 12.4L16.7 18L12 14.8L7.3 18L8.8 12.4L4.4 9.1H9.9L12 4Z"
        stroke={C.tealBright}
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  );
};

const OrangeOutlineBtn = ({ label, onClick }: { label: string; onClick?: () => void }) => (
  <button
    onClick={onClick}
    style={{
      background: "transparent",
      border: `1px solid ${C.orange}`,
      borderRadius: 6,
      padding: "13px 28px",
      fontFamily: "'Space Grotesk', sans-serif",
      fontWeight: 700,
      fontSize: 14,
      color: C.orange,
      cursor: "pointer",
      display: "inline-flex",
      alignItems: "center",
      gap: 8,
      whiteSpace: "nowrap",
    }}
  >
    {label}
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M3 8H13M13 8L9 4M13 8L9 12" stroke={C.orange} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  </button>
);

const TealSolidBtn = ({ label, onClick }: { label: string; onClick?: () => void }) => (
  <button
    onClick={onClick}
    style={{
      background: C.tealBright,
      border: "none",
      borderRadius: 6,
      padding: "13px 28px",
      fontFamily: "'Space Grotesk', sans-serif",
      fontWeight: 700,
      fontSize: 14,
      color: C.navy,
      cursor: "pointer",
      display: "inline-flex",
      alignItems: "center",
      gap: 8,
      whiteSpace: "nowrap",
    }}
  >
    {label}
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M3 8H13M13 8L9 4M13 8L9 12" stroke={C.navy} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  </button>
);

const InternshipPanel = ({
  accentColor,
  icon,
  label,
  labelColor,
  title,
  desc,
  checklist,
  extraContent,
  button,
}: {
  accentColor: string;
  icon: ReactNode;
  label: string;
  labelColor: string;
  title: ReactNode;
  desc: string;
  checklist?: string[];
  extraContent?: ReactNode;
  button: ReactNode;
}) => (
  <div style={{ display: "flex", minHeight: "100%", background: C.navyLight }}>
    <div style={{ width: 4, background: accentColor, flexShrink: 0 }} />
    <div style={{ padding: "56px 52px", flex: 1 }}>
      <div
        style={{
          width: 46,
          height: 46,
          borderRadius: 10,
          background: C.navy,
          border: `1px solid ${accentColor === C.orange ? "rgba(253,142,12,0.35)" : C.tealGlassBorder}`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          marginBottom: 14,
        }}
      >
        {icon}
      </div>
      <div style={{ fontFamily: "'DM Mono', monospace", fontSize: 10, color: labelColor, letterSpacing: "0.14em", textTransform: "uppercase", marginBottom: 8 }}>{label}</div>
      <h3 style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 900, fontSize: 40, color: C.textPrimary, textTransform: "uppercase", lineHeight: 1.0, marginBottom: 20 }}>
        {title}
      </h3>
      <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 14, color: C.textSecondary, lineHeight: 1.75, marginBottom: checklist || extraContent ? 24 : 32 }}>
        {desc}
      </p>
      {checklist && (
        <div style={{ display: "flex", flexDirection: "column", gap: 12, marginBottom: 36 }}>
          {checklist.map((item) => (
            <div key={item} style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                <circle cx="7" cy="7" r="7" fill={C.tealBright} fillOpacity="0.15" />
                <path d="M4 7L6 9L10 5" stroke={C.tealBright} strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 14, color: C.textSecondary }}>{item}</span>
            </div>
          ))}
        </div>
      )}
      {extraContent}
      {button}
    </div>
  </div>
);

const CheckItem = ({ text, icon }: { text: string; icon: "iso" | "faculty" | "hybrid" | "cert" }) => (
  <div
    style={{
      display: "flex",
      alignItems: "center",
      gap: 14,
      padding: "16px 20px",
      border: "0.87px solid rgba(255,255,255,0.25)",
      borderRadius: 12,
      background: "rgba(16,43,106,0.25)",
    }}
  >
    <div style={{ flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <AboutFeatureIcon type={icon} />
    </div>
    <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 15, fontWeight: 500, color: C.textPrimary }}>{text}</span>
  </div>
);

const SectionTag = ({ num, label }: { num: string; label: string }) => (
  <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 4 }}>
    <span style={{ fontFamily: "'DM Mono', monospace", fontSize: 10, color: C.tealBright, letterSpacing: "0.16em", textTransform: "uppercase" }}>{num}</span>
    <div style={{ width: 24, height: 1, background: C.tealBright, opacity: 0.5 }} />
    <span style={{ fontFamily: "'DM Mono', monospace", fontSize: 10, color: C.tealBright, letterSpacing: "0.16em", textTransform: "uppercase" }}>{label}</span>
  </div>
);

const PrimaryBtn = ({ label, style, onClick }: { label: string; style?: CSSProperties; onClick?: () => void }) => (
  <button
    onClick={onClick}
    style={{
      background: C.orange,
      color: "#000",
      border: "none",
      borderRadius: 6,
      padding: "13px 28px",
      fontFamily: "'Space Grotesk', sans-serif",
      fontWeight: 700,
      fontSize: 14,
      cursor: "pointer",
      display: "inline-flex",
      alignItems: "center",
      gap: 8,
      whiteSpace: "nowrap",
      ...style,
    }}
  >
    {label}
    <ArrowRightIcon />
  </button>
);

const SecondaryBtn = ({ label, style, onClick }: { label: string; style?: CSSProperties; onClick?: () => void }) => (
  <button
    onClick={onClick}
    style={{
      background: "transparent",
      border: `1px solid ${C.tealBright}`,
      borderRadius: 6,
      padding: "13px 24px",
      fontFamily: "'Space Grotesk', sans-serif",
      fontWeight: 600,
      fontSize: 14,
      color: C.tealBright,
      cursor: "pointer",
      display: "inline-flex",
      alignItems: "center",
      gap: 8,
      whiteSpace: "nowrap",
      ...style,
    }}
  >
    <PlayCircleIcon />
    {label}
  </button>
);

const WhyFeatureIcon = ({ type }: { type: "trainer" | "monitor" | "target" | "shield" | "clock" | "briefcase" }) => {
  const stroke = C.orange;
  const icons = {
    trainer: (
      <>
        <circle cx="5" cy="6" r="1.8" stroke={stroke} strokeWidth="1.2" />
        <path d="M2.5 12.5C2.5 10.8 3.7 9.8 5 9.8C6.3 9.8 7.5 10.8 7.5 12.5" stroke={stroke} strokeWidth="1.2" strokeLinecap="round" />
        <circle cx="8" cy="5.5" r="2" stroke={stroke} strokeWidth="1.2" />
        <path d="M5 12.5C5 10.5 6.4 9.2 8 9.2C9.6 9.2 11 10.5 11 12.5" stroke={stroke} strokeWidth="1.2" strokeLinecap="round" />
        <circle cx="11" cy="6" r="1.8" stroke={stroke} strokeWidth="1.2" />
        <path d="M8.5 12.5C8.5 10.8 9.7 9.8 11 9.8C12.3 9.8 13.5 10.8 13.5 12.5" stroke={stroke} strokeWidth="1.2" strokeLinecap="round" />
      </>
    ),
    monitor: (
      <>
        <rect x="2" y="3" width="12" height="8" rx="1" stroke={stroke} strokeWidth="1.3" />
        <path d="M6 14.5H10" stroke={stroke} strokeWidth="1.3" strokeLinecap="round" />
        <path d="M8 11V14.5" stroke={stroke} strokeWidth="1.3" strokeLinecap="round" />
        <path d="M6 7L7.5 8.5L10 6" stroke={stroke} strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
      </>
    ),
    target: (
      <>
        <circle cx="8" cy="8" r="5.5" stroke={stroke} strokeWidth="1.3" />
        <circle cx="8" cy="8" r="3" stroke={stroke} strokeWidth="1.3" />
        <circle cx="8" cy="8" r="0.8" fill={stroke} />
      </>
    ),
    shield: (
      <>
        <path d="M8 2L3.5 4V7.5C3.5 10.5 5.5 12.8 8 14C10.5 12.8 12.5 10.5 12.5 7.5V4L8 2Z" stroke={stroke} strokeWidth="1.3" strokeLinejoin="round" />
        <path d="M5.5 7.5L7.2 9.2L10.5 6" stroke={stroke} strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
      </>
    ),
    clock: (
      <>
        <circle cx="8" cy="8" r="5.5" stroke={stroke} strokeWidth="1.3" />
        <path d="M8 5V8L10.2 9.2" stroke={stroke} strokeWidth="1.3" strokeLinecap="round" />
      </>
    ),
    briefcase: (
      <>
        <rect x="2.5" y="5.5" width="11" height="7.5" rx="1" stroke={stroke} strokeWidth="1.3" />
        <path d="M6 5.5V4.5C6 3.9 6.4 3.5 7 3.5H9C9.6 3.5 10 3.9 10 4.5V5.5" stroke={stroke} strokeWidth="1.3" />
        <path d="M2.5 9H13.5" stroke={stroke} strokeWidth="1.3" />
      </>
    ),
  };

  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      {icons[type]}
    </svg>
  );
};

const WhyFeatureCard = ({
  num,
  title,
  desc,
  icon,
  accentColor,
}: {
  num: string;
  title: string;
  desc: string;
  icon: "trainer" | "monitor" | "target" | "shield" | "clock" | "briefcase";
  accentColor: string;
}) => (
  <div
    style={{
      border: "0.667px solid rgba(255,255,255,0.08)",
      borderRadius: 12,
      background: "rgba(255,255,255,0.03)",
      padding: "28px 24px 24px",
      position: "relative",
    }}
  >
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 16 }}>
      <div
        style={{
          width: 40,
          height: 40,
          borderRadius: 8,
          background: C.navy,
          border: `1px solid rgba(253,142,12,0.35)`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <WhyFeatureIcon type={icon} />
      </div>
      <span style={{ fontFamily: "'DM Mono', monospace", fontSize: 10, color: C.textMuted, letterSpacing: "0.1em", opacity: 0.6 }}>{num}</span>
    </div>
    <h3
      style={{
        fontFamily: "'Space Grotesk', sans-serif",
        fontWeight: 700,
        fontSize: 15,
        color: C.textPrimary,
        marginBottom: 10,
        lineHeight: 1.35,
        textTransform: "uppercase",
        letterSpacing: "0.02em",
      }}
    >
      {title}
    </h3>
    <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 13, color: C.textSecondary, lineHeight: 1.65, marginBottom: 20 }}>{desc}</p>
    <div style={{ width: 16, height: 2, background: accentColor, borderRadius: 2 }} />
  </div>
);

const CourseIcon = ({ type }: { type: "code" | "brain" | "megaphone" | "pen" | "shield" | "cloud" | "mobile" | "chart" }) => {
  const stroke = C.orange;
  const icons = {
    code: (
      <>
        <path d="M5 4.5L2.5 7.5L5 10.5" stroke={stroke} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M11 4.5L13.5 7.5L11 10.5" stroke={stroke} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M9 3L7 12.5" stroke={stroke} strokeWidth="1.3" strokeLinecap="round" />
      </>
    ),
    brain: (
      <>
        <path d="M8 2.5C6 2.5 4.5 4 4.5 6C3.5 6.5 3 7.5 3 8.8C3 10.5 4.2 11.8 6 12V13.5H10V12C11.8 11.8 13 10.5 13 8.8C13 7.5 12.5 6.5 11.5 6C11.5 4 10 2.5 8 2.5Z" stroke={stroke} strokeWidth="1.2" strokeLinejoin="round" />
        <path d="M6.5 7.5H9.5M6.5 9.5H9.5" stroke={stroke} strokeWidth="1.1" strokeLinecap="round" />
      </>
    ),
    megaphone: (
      <>
        <path d="M3 6.5V9.5L7 11V5L3 6.5Z" stroke={stroke} strokeWidth="1.3" strokeLinejoin="round" />
        <path d="M7 5V11C7 12.5 8.5 14 10.5 14C11 14 11.5 13.8 11.5 13.8" stroke={stroke} strokeWidth="1.3" strokeLinecap="round" />
        <path d="M3 9.5H2" stroke={stroke} strokeWidth="1.3" strokeLinecap="round" />
      </>
    ),
    pen: (
      <>
        <path d="M10.5 2.5L13.5 5.5L5.5 13.5H2.5V10.5L10.5 2.5Z" stroke={stroke} strokeWidth="1.3" strokeLinejoin="round" />
        <path d="M9 4L12 7" stroke={stroke} strokeWidth="1.3" />
      </>
    ),
    shield: (
      <path d="M8 2L3.5 4V7.5C3.5 10.5 5.5 12.8 8 14C10.5 12.8 12.5 10.5 12.5 7.5V4L8 2Z" stroke={stroke} strokeWidth="1.3" strokeLinejoin="round" />
    ),
    cloud: (
      <>
        <path d="M5.5 12.5H11.5C13.2 12.5 14.5 11.2 14.5 9.5C14.5 8.1 13.5 7 12.2 6.7C11.8 4.8 10.1 3.5 8 3.5C6.2 3.5 4.7 4.5 4 6" stroke={stroke} strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M8 9V12M8 9L6.5 10.5M8 9L9.5 10.5" stroke={stroke} strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
      </>
    ),
    mobile: (
      <>
        <rect x="5" y="2.5" width="6" height="11" rx="1.2" stroke={stroke} strokeWidth="1.3" />
        <path d="M7 12.5H9" stroke={stroke} strokeWidth="1.2" strokeLinecap="round" />
      </>
    ),
    chart: (
      <>
        <path d="M3 13V5" stroke={stroke} strokeWidth="1.3" strokeLinecap="round" />
        <path d="M3 13H13" stroke={stroke} strokeWidth="1.3" strokeLinecap="round" />
        <path d="M6 13V9M9 13V7M12 13V4" stroke={stroke} strokeWidth="1.5" strokeLinecap="round" />
      </>
    ),
  };

  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      {icons[type]}
    </svg>
  );
};

const CourseRow = ({
  num,
  title,
  desc,
  tags,
  duration,
  level,
  icon,
  isLast = false,
}: {
  num: string;
  title: string;
  desc: string;
  tags: string[];
  duration: string;
  level: string;
  icon: "code" | "brain" | "megaphone" | "pen" | "shield" | "cloud" | "mobile" | "chart";
  isLast?: boolean;
}) => (
  <div
    style={{
      display: "flex",
      alignItems: "center",
      borderBottom: isLast ? "none" : `0.667px solid ${C.borderFaint}`,
      minHeight: 92,
      cursor: "pointer",
      transition: "background 0.2s",
    }}
    onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.background = "rgba(24,155,154,0.04)")}
    onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.background = "transparent")}
  >
    <div style={{ width: 88, display: "flex", alignItems: "center", gap: 10, padding: "0 20px", flexShrink: 0 }}>
      <span style={{ fontFamily: "'DM Mono', monospace", fontSize: 10, color: C.textMuted, letterSpacing: "0.1em" }}>{num}</span>
      <div
        style={{
          width: 36,
          height: 36,
          borderRadius: 8,
          border: `1px solid rgba(253,142,12,0.35)`,
          background: C.navy,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <CourseIcon type={icon} />
      </div>
    </div>
    <div style={{ flex: 1, padding: "20px 24px 20px 0", minWidth: 0 }}>
      <div style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, fontSize: 16, color: C.textPrimary, marginBottom: 4, textTransform: "uppercase", letterSpacing: "0.02em" }}>{title}</div>
      <div style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 12, color: C.textSecondary, lineHeight: 1.5 }}>{desc}</div>
    </div>
    <div style={{ display: "flex", gap: 6, flexShrink: 0, padding: "0 20px 0 0" }}>
      {tags.map((t) => (
        <span
          key={t}
          style={{
            fontFamily: "'DM Mono', monospace",
            fontSize: 9,
            color: C.textMuted,
            background: "transparent",
            border: `0.667px solid rgba(147,184,216,0.35)`,
            borderRadius: 4,
            padding: "4px 8px",
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            whiteSpace: "nowrap",
          }}
        >
          {t}
        </span>
      ))}
    </div>
    <div style={{ width: 130, flexShrink: 0, textAlign: "right", padding: "0 16px 0 0" }}>
      <div style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, fontSize: 14, color: C.textPrimary }}>{duration}</div>
      <div style={{ fontFamily: "'DM Mono', monospace", fontSize: 10, color: C.textMuted, marginTop: 2, letterSpacing: "0.05em" }}>{level}</div>
    </div>
    <div
      style={{
        width: 36,
        height: 36,
        borderRadius: 8,
        background: C.tealBright,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexShrink: 0,
        marginRight: 16,
      }}
    >
      <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
        <path d="M5 3L10 7L5 11" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </div>
  </div>
);

const BenefitIcon = ({ type }: { type: "monitor" | "briefcase" | "document" | "trend" | "network" | "star" }) => {
  const stroke = C.tealBright;
  const icons = {
    monitor: (
      <>
        <rect x="2" y="3" width="12" height="8" rx="1" stroke={stroke} strokeWidth="1.3" />
        <path d="M6 14.5H10" stroke={stroke} strokeWidth="1.3" strokeLinecap="round" />
        <path d="M8 11V14.5" stroke={stroke} strokeWidth="1.3" strokeLinecap="round" />
      </>
    ),
    briefcase: (
      <>
        <rect x="2.5" y="5.5" width="11" height="7.5" rx="1" stroke={stroke} strokeWidth="1.3" />
        <path d="M6 5.5V4.5C6 3.9 6.4 3.5 7 3.5H9C9.6 3.5 10 3.9 10 4.5V5.5" stroke={stroke} strokeWidth="1.3" />
        <path d="M2.5 9H13.5" stroke={stroke} strokeWidth="1.3" />
      </>
    ),
    document: (
      <>
        <path d="M5 2.5H10L13.5 6V13.5H5V2.5Z" stroke={stroke} strokeWidth="1.3" strokeLinejoin="round" />
        <path d="M10 2.5V6H13.5" stroke={stroke} strokeWidth="1.3" strokeLinejoin="round" />
        <path d="M7 9H11M7 11H11" stroke={stroke} strokeWidth="1.2" strokeLinecap="round" />
      </>
    ),
    trend: (
      <>
        <rect x="2.5" y="2.5" width="11" height="11" rx="1.5" stroke={stroke} strokeWidth="1.3" />
        <path d="M5 10L8.5 6.5L10.5 8.5L13 6" stroke={stroke} strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M10.5 6H13V8.5" stroke={stroke} strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
      </>
    ),
    network: (
      <>
        <circle cx="4" cy="5" r="1.5" stroke={stroke} strokeWidth="1.2" />
        <circle cx="12" cy="5" r="1.5" stroke={stroke} strokeWidth="1.2" />
        <circle cx="8" cy="12" r="1.5" stroke={stroke} strokeWidth="1.2" />
        <path d="M5.2 6.2L6.8 10.5M10.8 10.5L12.4 6.2M5.5 5H10.5" stroke={stroke} strokeWidth="1.2" />
      </>
    ),
    star: (
      <>
        <rect x="2.5" y="2.5" width="11" height="11" rx="1.5" stroke={stroke} strokeWidth="1.3" />
        <path d="M8 5L9.1 7.4H11.7L9.6 8.9L10.4 11.3L8 9.8L5.6 11.3L6.4 8.9L4.3 7.4H6.9L8 5Z" stroke={stroke} strokeWidth="1.1" strokeLinejoin="round" />
      </>
    ),
  };

  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      {icons[type]}
    </svg>
  );
};

const BenefitItem = ({
  num,
  title,
  desc,
  icon,
  bg,
}: {
  num: string;
  title: string;
  desc: string;
  icon: "monitor" | "briefcase" | "document" | "trend" | "network" | "star";
  bg: string;
}) => (
  <div style={{ display: "flex", gap: 20, padding: "28px 32px", background: bg, minHeight: 148 }}>
    <div style={{ display: "flex", flexDirection: "column", gap: 10, flexShrink: 0 }}>
      <span style={{ fontFamily: "'DM Mono', monospace", fontSize: 10, color: C.tealBright, letterSpacing: "0.1em" }}>{num}</span>
      <div
        style={{
          width: 36,
          height: 36,
          borderRadius: 8,
          border: `0.667px solid ${C.tealGlassBorder}`,
          background: "rgba(24,155,154,0.1)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <BenefitIcon type={icon} />
      </div>
    </div>
    <div style={{ paddingTop: 2 }}>
      <h4 style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, fontSize: 15, color: C.textPrimary, marginBottom: 8, textTransform: "uppercase", letterSpacing: "0.02em", lineHeight: 1.35 }}>{title}</h4>
      <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 13, color: C.textSecondary, lineHeight: 1.65 }}>{desc}</p>
    </div>
  </div>
);

const FooterContactIcon = ({ type }: { type: "location" | "phone" | "email" | "clock" }) => {
  const stroke = C.orange;
  const icons = {
    location: (
      <>
        <path d="M8 14C8 14 13 10.2 13 6.5C13 3.9 10.8 1.8 8 1.8C5.2 1.8 3 3.9 3 6.5C3 10.2 8 14 8 14Z" stroke={stroke} strokeWidth="1.3" strokeLinejoin="round" />
        <circle cx="8" cy="6.5" r="1.8" stroke={stroke} strokeWidth="1.3" />
      </>
    ),
    phone: (
      <path d="M4.2 2.2C4 2.8 3.9 3.5 3.9 4.2C3.9 8.2 6.3 10.6 10.3 10.6C11 10.6 11.7 10.5 12.3 10.3L10.9 8.5L9.2 9.1C8.6 8.5 7.7 7.6 7.1 7L7.7 5.3L5.9 3.9C5.3 3.4 4.7 2.8 4.2 2.2Z" stroke={stroke} strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
    ),
    email: (
      <>
        <rect x="2.5" y="4" width="11" height="8" rx="1" stroke={stroke} strokeWidth="1.3" />
        <path d="M2.5 4.8L8 8.5L13.5 4.8" stroke={stroke} strokeWidth="1.3" strokeLinejoin="round" />
      </>
    ),
    clock: (
      <>
        <circle cx="8" cy="8" r="5.5" stroke={stroke} strokeWidth="1.3" />
        <path d="M8 5.5V8L10 9.2" stroke={stroke} strokeWidth="1.3" strokeLinecap="round" />
      </>
    ),
  };

  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true" style={{ flexShrink: 0 }}>
      {icons[type]}
    </svg>
  );
};

// ─── Main Page ─────────────────────────────────────────────────────────────
export default function CareerCoreLanding() {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState("");

  const courses = [
    { num: "01", title: "Full Stack Web Development", desc: "Master front-end and back-end development with modern tools and frameworks.", tags: ["React", "Node.js", "MongoDB"], duration: "6 Months", level: "Beginner — Advanced", icon: "code" as const },
    { num: "02", title: "Data Science & AI", desc: "Analyse data, build ML models, and deploy AI solutions used in production.", tags: ["Python", "ML", "TensorFlow"], duration: "8 Months", level: "Intermediate", icon: "brain" as const },
    { num: "03", title: "Digital Marketing", desc: "Drive results with SEO, paid advertising, and data-driven campaign management.", tags: ["SEO", "Google Ads", "Analytics"], duration: "3 Months", level: "Beginner", icon: "megaphone" as const },
    { num: "04", title: "UI/UX Design", desc: "Design user-centred digital products using industry-standard tools and research methods.", tags: ["Figma", "Prototyping", "Research"], duration: "4 Months", level: "Beginner — Pro", icon: "pen" as const },
    { num: "05", title: "Cybersecurity", desc: "Learn offensive and defensive security used by top enterprise teams worldwide.", tags: ["Ethical Hacking", "VAPT", "CEH"], duration: "6 Months", level: "Intermediate", icon: "shield" as const },
    { num: "06", title: "Cloud Computing", desc: "Architect and manage scalable cloud infrastructure across leading platforms.", tags: ["AWS", "Azure", "DevOps"], duration: "5 Months", level: "Intermediate", icon: "cloud" as const },
    { num: "07", title: "Mobile App Development", desc: "Build cross-platform apps for iOS and Android from scratch to deployment.", tags: ["Flutter", "React Native", "Firebase"], duration: "5 Months", level: "Beginner — Advanced", icon: "mobile" as const },
    { num: "08", title: "Business Analytics", desc: "Turn raw data into strategic business decisions with industry-grade tools.", tags: ["Power BI", "SQL", "Excel"], duration: "4 Months", level: "Beginner", icon: "chart" as const },
  ];

  const whyUs = [
    { num: "01", title: "Industry Expert Trainers", desc: "Learn from professionals with active experience at top companies. Real case studies, zero textbook theory.", icon: "trainer" as const, accentColor: C.tealBright },
    { num: "02", title: "Live Project Training", desc: "Work on actual projects during your course. Build a portfolio that proves competence to every hiring manager.", icon: "monitor" as const, accentColor: C.orange },
    { num: "03", title: "Placement-Focused Curriculum", desc: "Every module maps to real job requirements. Our curriculum committee updates content every quarter.", icon: "target" as const, accentColor: C.tealBright },
    { num: "04", title: "Dual Certification", desc: "Graduate with a CareerCore credential plus certifications from AWS, Google, or Microsoft.", icon: "shield" as const, accentColor: C.orange },
    { num: "05", title: "Flexible Batch Timings", desc: "Weekday, weekend, or self-paced batches. Hybrid model lets you learn from anywhere without compromise.", icon: "clock" as const, accentColor: C.tealBright },
    { num: "06", title: "Lifetime Career Support", desc: "Lifetime access to materials, alumni network, and career services — even long after you get placed.", icon: "briefcase" as const, accentColor: C.orange },
  ];

  const benefits = [
    { num: "01", title: "Lifetime LMS Access", desc: "Access all materials, session recordings, and resources indefinitely — even after you complete the programme.", icon: "monitor" as const, bg: C.navy },
    { num: "02", title: "Dedicated Mentorship", desc: "Weekly 1-on-1 mentoring with your assigned industry expert for personalised guidance and ongoing support.", icon: "briefcase" as const, bg: C.navyMedium },
    { num: "03", title: "Resume & LinkedIn Review", desc: "Professional resume writing, LinkedIn profile optimisation, and a personal branding workshop included.", icon: "document" as const, bg: C.navy },
    { num: "04", title: "Mock Interview Practice", desc: "Rigorous mock interviews with HR professionals and technical panelists from our partner companies.", icon: "trend" as const, bg: C.navyMedium },
    { num: "05", title: "Alumni Network Access", desc: "Join a growing network of CareerCore graduates connected to opportunities, referrals, and mentorship.", icon: "network" as const, bg: C.navy },
    { num: "06", title: "Hackathons & Events", desc: "Regular hackathons, coding competitions, and industry webinars to sharpen skills and build your network.", icon: "star" as const, bg: C.navyMedium },
  ];

  const certifications = [
    { name: "CareerCore Pro", sub: "Signature Certificate" },
    { name: "Google Partner", sub: "Recognised Globally" },
    { name: "AWS Certified", sub: "Cloud Credential" },
    { name: "Microsoft Azure", sub: "Partner Certified" },
  ];

  const openModal = (course = "") => {
    setSelectedCourse(course);
    setModalOpen(true);
  };

  return (
    <div style={{ background: C.navy, minHeight: "100vh", fontFamily: "'Space Grotesk', sans-serif", overflowX: "hidden" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@400;700;800;900&family=Space+Grotesk:wght@300;400;500;600;700&family=DM+Mono:ital,wght@0,300;0,400;0,500&family=Raleway:wght@400;600;700&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { background: #071e4f; }
        button { line-height: 1; }
        a { text-decoration: none; }
        input, select { outline: none; }
        .modal-input::placeholder { color: #6a8aaa; opacity: 1; }
        .modal-input option { background: #071e4f; color: #eef3fa; }
        .course-row:hover { background: rgba(24,155,154,0.04) !important; }
      `}</style>

      {/* ── NAVBAR ── */}
      <nav
        style={{
          position: "sticky",
          top: 0,
          zIndex: 100,
          borderBottom: `0.667px solid ${C.borderSubtle}`,
          backdropFilter: "blur(20px)",
          background: "rgba(7,30,79,0.9)",
        }}
      >
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 32px", height: 68, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <a href="#hero" style={{ display: "flex", alignItems: "center", flexShrink: 0 }}>
            <img src={imgLogo} alt="CareerCore EduTech" style={{ height: 44, width: "auto", display: "block" }} />
          </a>
          <div style={{ display: "flex", gap: 36, alignItems: "center" }}>
            {["Courses", "About", "Internship", "Testimonials"].map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 500, fontSize: 13, color: C.textSecondary, letterSpacing: "0.02em", transition: "color 0.2s" }}
                onMouseEnter={(e) => ((e.target as HTMLElement).style.color = C.textPrimary)}
                onMouseLeave={(e) => ((e.target as HTMLElement).style.color = C.textSecondary)}>
                {item}
              </a>
            ))}
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <a href="tel:+919154183243" style={{ display: "flex", alignItems: "center", gap: 8, fontFamily: "'Space Grotesk', sans-serif", fontSize: 13, fontWeight: 500, color: C.textPrimary }}>
              <PhoneIcon />
              +91 91541-83243
            </a>
            <button onClick={() => openModal()} style={{ background: C.orange, color: "#000", border: "none", borderRadius: 6, padding: "9px 22px", fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, fontSize: 13, cursor: "pointer" }}>
              Register
            </button>
          </div>
        </div>
      </nav>

      {/* ── HERO ── */}
      <section id="hero" style={{ position: "relative", overflow: "hidden", background: C.navy }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "80px 32px 48px", position: "relative", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 40, alignItems: "center" }}>
          <div style={{ display: "flex", flexDirection: "column", paddingRight: 32 }}>
            <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "rgba(24,155,154,0.08)", border: `0.667px solid rgba(24,155,154,0.25)`, borderRadius: 4, padding: "6px 14px", marginBottom: 24, alignSelf: "flex-start" }}>
              <div style={{ width: 6, height: 6, borderRadius: 3, background: C.tealBright }} />
              <span style={{ fontFamily: "'DM Mono', monospace", fontSize: 10, color: C.tealBright, letterSpacing: "0.16em", textTransform: "uppercase" }}>New Batches — August 2026</span>
            </div>
            <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 900, fontSize: 108, color: C.textPrimary, lineHeight: 0.91, textTransform: "uppercase", letterSpacing: "-0.01em", marginBottom: 32 }}>
              <div>Build</div>
              <div>Skills.</div>
              <div style={{ color: C.tealBright }}>Get Hired.</div>
            </div>
            <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 16, color: C.textSecondary, lineHeight: 1.72, maxWidth: 420, marginBottom: 36 }}>
              CareerCore EduTech delivers industry-aligned training with expert mentors, live projects, and dedicated placement support — so you're job-ready from Day 1.
            </p>
            <div style={{ display: "flex", gap: 12, marginBottom: 48 }}>
              <PrimaryBtn label="Start for Free" style={{ padding: "13px 28px" }} onClick={() => openModal()} />
              <SecondaryBtn label="View Programmes" onClick={() => openModal()} />
            </div>
            <div style={{ display: "flex" }}>
              {[{ val: "200+", label: "Expert Instructors", color: C.tealBright }, { val: "150+", label: "Hiring Partners", color: C.orange }, { val: "100%", label: "Job Assistance", color: C.tealBright }].map((s, i) => (
                <div key={s.label} style={{ flex: 1, paddingLeft: i > 0 ? 24 : 0, paddingRight: 24, borderLeft: i > 0 ? `0.667px solid ${C.borderFaint}` : "none" }}>
                  <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 800, fontSize: 32, color: s.color, letterSpacing: "-0.02em" }}>{s.val}</div>
                  <div style={{ fontFamily: "'DM Mono', monospace", fontSize: 10, color: C.textSecondary, letterSpacing: "0.08em", textTransform: "uppercase", marginTop: 4 }}>{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          <div style={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
            <img
              src={imgLandingHero}
              alt="CareerCore student with laptop, rocket and trophy illustrations"
              style={{ width: "100%", maxWidth: 580, height: "auto", objectFit: "contain" }}
            />
          </div>
        </div>
      </section>

      {/* ── ABOUT ── */}
      <section id="about" style={{ padding: "96px 0", background: C.navyLight }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 32px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, alignItems: "center" }}>
          <div style={{ position: "relative" }}>
            <div style={{ position: "absolute", inset: -14, border: `0.667px solid ${C.tealGlassBorder}`, borderRadius: 12, pointerEvents: "none" }} />
            <div style={{ borderRadius: 10, overflow: "hidden", aspectRatio: "568/421" }}>
              <img src={imgNewStandard} alt="CareerCore EduTech training session" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
            </div>
          </div>
          <div>
            <SectionTag num="01" label="Who We Are" />
            <h2 style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 900, fontSize: 56, color: C.textPrimary, lineHeight: 1.0, textTransform: "uppercase", letterSpacing: "-0.02em", margin: "16px 0 24px" }}>
              A New Standard<br /><span style={{ color: C.tealBright }}>For Career</span><br />Education
            </h2>
            <div style={{ width: 44, height: 3, background: C.teal, borderRadius: 2, marginBottom: 24 }} />
            <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 15, color: C.textSecondary, lineHeight: 1.75, marginBottom: 16 }}>
              CareerCore EduTech was founded with a singular mission: to close the gap between education and employment. We build programmes that industry actually recognises — and employers actively recruit from.
            </p>
            <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 15, color: C.textSecondary, lineHeight: 1.75, marginBottom: 32 }}>
              Our faculty are working professionals with active careers at leading companies. They bring live context, real problems, and current tools — not outdated syllabi.
            </p>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
              <CheckItem text="ISO Certified Institute" icon="iso" />
              <CheckItem text="Industry Expert Faculty" icon="faculty" />
              <CheckItem text="Hybrid Learning Model" icon="hybrid" />
              <CheckItem text="Dual Certification" icon="cert" />
            </div>
          </div>
        </div>
      </section>

      {/* ── WHY CAREEERCORE ── */}
      <section id="why" style={{ padding: "96px 0", background: C.navy }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 32px" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, marginBottom: 56, alignItems: "end" }}>
            <div>
              <SectionTag num="02" label="Why CareerCore" />
              <h2 style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 900, fontSize: 56, color: C.textPrimary, lineHeight: 1.0, textTransform: "uppercase", letterSpacing: "-0.02em", marginTop: 16 }}>
                Designed to Get <span style={{ color: C.orange }}>You Hired</span>
              </h2>
            </div>
            <div style={{ paddingBottom: 8 }}>
              <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 14, color: C.textSecondary, lineHeight: 1.75, maxWidth: 420 }}>
                Every decision — from curriculum design to faculty selection — is oriented around one outcome: your career success.
              </p>
            </div>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12 }}>
            {whyUs.map((item) => (
              <WhyFeatureCard key={item.num} {...item} />
            ))}
          </div>
        </div>
      </section>

      {/* ── COURSES ── */}
      <section id="courses" style={{ padding: "96px 0", background: C.navyLight }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 32px" }}>
          <div style={{ display: "grid", gridTemplateColumns: "auto 1fr", gap: 80, alignItems: "flex-end", marginBottom: 52 }}>
            <div>
              <SectionTag num="03" label="Programmes" />
              <h2 style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 900, fontSize: 56, color: C.textPrimary, lineHeight: 1.0, textTransform: "uppercase", letterSpacing: "-0.02em", marginTop: 16 }}>
                <span style={{ color: C.textPrimary }}>Choose</span>{" "}
                <span style={{ color: C.orange }}>Your</span>
                <br />
                <span style={{ color: C.orange }}>Path</span>
              </h2>
            </div>
            <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 14, color: C.textSecondary, lineHeight: 1.75, maxWidth: 500, paddingBottom: 6 }}>
              Every programme is co-designed with industry partners, updated quarterly, and delivered by professionals who are active in their fields.
            </p>
          </div>
          <div style={{ border: `0.667px solid ${C.cardBorder}`, borderRadius: 12, overflow: "hidden", background: "rgba(255,255,255,0.02)" }}>
            {courses.map((c, i) => (
              <CourseRow key={c.num} {...c} isLast={i === courses.length - 1} />
            ))}
          </div>
        </div>
      </section>

      {/* ── TEAL BAND ── */}
      <section style={{ background: C.teal, padding: "28px 0" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 32px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", gap: 48 }}>
            {[
              { val: "200+", label: "Expert Instructors" },
              { val: "150+", label: "Hiring Partners" },
              { val: "15+", label: "Training Centers" },
              { val: "100%", label: "Job Assistance" },
            ].map((s) => (
              <div key={s.label}>
                <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 900, fontSize: 36, color: "#fff", letterSpacing: "-0.02em", lineHeight: 1 }}>{s.val}</div>
                <div style={{ fontFamily: "'DM Mono', monospace", fontSize: 10, color: "rgba(255,255,255,0.75)", letterSpacing: "0.08em", textTransform: "uppercase", marginTop: 4 }}>{s.label}</div>
              </div>
            ))}
          </div>
          <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 14, color: "rgba(255,255,255,0.9)", maxWidth: 280, lineHeight: 1.65, fontStyle: "italic" }}>
            "Where skills meet opportunity — every single day."
          </p>
        </div>
      </section>

      {/* ── INTERNSHIP & CERTIFICATION ── */}
      <section id="internship" style={{ padding: "96px 0", background: C.navy }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 32px" }}>
          <SectionTag num="04" label="Internship & Certification" />
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 0, marginTop: 28, border: `0.667px solid ${C.cardBorder}`, borderRadius: 16, overflow: "hidden" }}>
            <InternshipPanel
              accentColor={C.orange}
              labelColor={C.orange}
              label="Internship Programme"
              title={<>Earn While<br />You Learn</>}
              desc="Our structured internship programme connects you with real companies during your course — so your resume isn't blank when you graduate."
              checklist={[
                "Paid internship with partner companies",
                "Live corporate project exposure",
                "Official Letter of Recommendation",
                "Pre-placement opportunity for top performers",
              ]}
              icon={
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                  <rect x="3" y="7" width="14" height="10" rx="1" stroke={C.orange} strokeWidth="1.4" />
                  <path d="M7 7V5.5C7 4.7 7.6 4 8.5 4H11.5C12.4 4 13 4.7 13 5.5V7" stroke={C.orange} strokeWidth="1.4" />
                  <path d="M3 10H17" stroke={C.orange} strokeWidth="1.4" />
                </svg>
              }
              button={<OrangeOutlineBtn label="Apply for Internship" onClick={() => openModal()} />}
            />
            <div style={{ borderLeft: `0.667px solid ${C.cardBorder}` }}>
              <InternshipPanel
                accentColor={C.tealBright}
                labelColor={C.tealBright}
                label="Dual Certification"
                title={<>Credentials<br />That Matter</>}
                desc="Every programme awards a CareerCore credential alongside a globally recognised partner certification — giving you credentials that open doors in any market."
                icon={
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                    <path d="M10 2.5L4.5 4.8V8.8C4.5 11.8 6.8 14.2 10 15.5C13.2 14.2 15.5 11.8 15.5 8.8V4.8L10 2.5Z" stroke={C.tealBright} strokeWidth="1.4" strokeLinejoin="round" />
                    <path d="M7.5 8.5L9.2 10.2L12.8 6.8" stroke={C.tealBright} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                }
                button={<TealSolidBtn label="Get Certified" onClick={() => openModal()} />}
                extraContent={
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginBottom: 36 }}>
                    {certifications.map((cert) => (
                      <div key={cert.name} style={{ border: `0.667px solid rgba(255,255,255,0.1)`, borderRadius: 8, padding: "12px 14px", background: "rgba(7,30,79,0.45)" }}>
                        <div style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, fontSize: 14, color: C.textPrimary, marginBottom: 4 }}>{cert.name}</div>
                        <div style={{ fontFamily: "'DM Mono', monospace", fontSize: 10, color: C.textMuted, letterSpacing: "0.06em" }}>{cert.sub}</div>
                      </div>
                    ))}
                  </div>
                }
              />
            </div>
          </div>
        </div>
      </section>

      {/* ── STUDENT BENEFITS ── */}
      <section id="benefits" style={{ padding: "96px 0", background: C.navyLight }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 32px" }}>
          <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", marginBottom: 52 }}>
            <div>
              <SectionTag num="05" label="Student Benefits" />
              <h2 style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 900, fontSize: 56, color: C.textPrimary, lineHeight: 1.0, textTransform: "uppercase", letterSpacing: "-0.02em", marginTop: 16 }}>
                A Complete<br /><span style={{ color: C.tealBright }}>Career Ecosystem</span>
              </h2>
            </div>
            <button onClick={() => openModal()} style={{ background: C.orange, color: "#000", border: "none", borderRadius: 6, padding: "13px 28px", fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, fontSize: 14, cursor: "pointer", display: "flex", alignItems: "center", gap: 8, flexShrink: 0 }}>
              Enrol Now — Free
              <ArrowRightIcon />
            </button>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", borderRadius: 16, overflow: "hidden", border: `0.667px solid ${C.cardBorder}` }}>
            {benefits.map((b, i) => (
              <div
                key={b.num}
                style={{
                  borderRight: i % 2 === 0 ? `0.667px solid ${C.borderFaint}` : undefined,
                  borderBottom: i < 4 ? `0.667px solid ${C.borderFaint}` : undefined,
                }}
              >
                <BenefitItem {...b} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section style={{ padding: "96px 0", background: C.teal }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 32px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 52 }}>
            <div style={{ flex: 1, height: 1, background: "rgba(255,255,255,0.2)" }} />
            <span style={{ fontFamily: "'DM Mono', monospace", fontSize: 10, color: "rgba(255,255,255,0.9)", letterSpacing: "0.14em", textTransform: "uppercase", whiteSpace: "nowrap" }}>Next Batch · August 5, 2026 · Limited Seats</span>
            <div style={{ flex: 1, height: 1, background: "rgba(255,255,255,0.2)" }} />
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr auto", gap: 80, alignItems: "center" }}>
            <h2 style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 900, fontSize: 88, color: C.textPrimary, lineHeight: 0.95, textTransform: "uppercase", letterSpacing: "-0.02em" }}>
              Your Career<br /><span style={{ color: C.orange }}>Starts With</span><br />One Decision.
            </h2>
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              <button onClick={() => openModal()} style={{ background: C.orange, color: "#000", border: "none", borderRadius: 8, padding: "14px 28px", fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, fontSize: 16, cursor: "pointer", display: "flex", alignItems: "center", gap: 10, whiteSpace: "nowrap" }}>
                Register Free Now
                <ArrowRightIcon />
              </button>
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {["No credit card required", "Free counseling session", "Flexible batch timings"].map((item) => (
                  <div key={item} style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <svg width="13" height="13" viewBox="0 0 13 13" fill="none" aria-hidden="true">
                      <path d="M2.5 6.5L5 9L10.5 3.5" stroke="#fff" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 14, color: "rgba(255,255,255,0.9)" }}>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer style={{ background: C.navyLight, padding: "60px 0 0" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 32px" }}>
          <div style={{ display: "grid", gridTemplateColumns: "440px 1fr 1fr", gap: 40, paddingBottom: 40 }}>
            <div>
              <a href="#hero" style={{ display: "inline-block", marginBottom: 18 }}>
                <img src={imgLogo} alt="CareerCore EduTech" style={{ height: 44, width: "auto", display: "block" }} />
              </a>
              <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 13, color: C.textSecondary, lineHeight: 1.7, maxWidth: 280 }}>
                Bridging the gap between education and employment — one career at a time.
              </p>
            </div>
            <div>
              <div style={{ fontFamily: "'DM Mono', monospace", fontSize: 10, color: C.tealBright, letterSpacing: "0.14em", textTransform: "uppercase", marginBottom: 20 }}>Programmes</div>
              {["Full Stack Dev", "Data Science & AI", "Digital Marketing", "UI/UX Design", "Cybersecurity", "Cloud Computing"].map((item) => (
                <a key={item} href="#courses" style={{ display: "block", fontFamily: "'Space Grotesk', sans-serif", fontSize: 14, color: C.textSecondary, marginBottom: 12, transition: "color 0.2s" }}
                  onMouseEnter={(e) => ((e.target as HTMLElement).style.color = C.textPrimary)}
                  onMouseLeave={(e) => ((e.target as HTMLElement).style.color = C.textSecondary)}>
                  {item}
                </a>
              ))}
            </div>
            <div>
              <div style={{ fontFamily: "'DM Mono', monospace", fontSize: 10, color: C.tealBright, letterSpacing: "0.14em", textTransform: "uppercase", marginBottom: 20 }}>Contact</div>
              {[
                { type: "location" as const, text: "Madhapur, Hyderabad" },
                { type: "phone" as const, text: "+91 91541-83243" },
                { type: "email" as const, text: "info@megaviztech.com" },
                { type: "clock" as const, text: "Mon–Sat, 9 AM – 7 PM" },
              ].map((c) => (
                <div key={c.text} style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
                  <FooterContactIcon type={c.type} />
                  <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 14, color: C.textSecondary }}>{c.text}</span>
                </div>
              ))}
              <button
                onClick={() => openModal()}
                style={{
                  marginTop: 12,
                  background: C.tealBright,
                  border: "none",
                  borderRadius: 6,
                  padding: "12px 0",
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontWeight: 700,
                  fontSize: 13,
                  color: "#fff",
                  cursor: "pointer",
                  width: 238,
                  textAlign: "center",
                }}
              >
                Book Free Counseling
              </button>
            </div>
          </div>
          <div style={{ borderTop: `0.667px solid ${C.borderFaint}`, padding: "22px 0", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 12, color: C.textMuted }}>© 2026 CareerCore Edutech Pvt. Ltd. — All rights reserved.</span>
            <div style={{ display: "flex", gap: 24 }}>
              {["Privacy Policy", "Terms of Service", "Refund Policy"].map((item) => (
                <a key={item} href="#" style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 12, color: C.textMuted, transition: "color 0.2s" }}
                  onMouseEnter={(e) => ((e.target as HTMLElement).style.color = C.textSecondary)}
                  onMouseLeave={(e) => ((e.target as HTMLElement).style.color = C.textMuted)}>
                  {item}
                </a>
              ))}
            </div>
          </div>
        </div>
      </footer>

      {/* ── REGISTRATION MODAL ── */}
      {modalOpen && (
        <div
          style={{ position: "fixed", inset: 0, zIndex: 999, display: "flex", alignItems: "center", justifyContent: "center", background: "rgba(7,30,79,0.75)", backdropFilter: "blur(8px)", padding: 16 }}
          onClick={(e) => { if (e.target === e.currentTarget) setModalOpen(false); }}
        >
          <div
            style={{
              width: 480,
              maxWidth: "100%",
              background: C.navyLight,
              border: "0.667px solid rgba(7,30,79,0.9)",
              borderRadius: 16,
              padding: "28px 36px 36px",
              boxShadow: "0 24px 60px rgba(0,0,0,0.5)",
            }}
          >
            <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 28 }}>
              <img src={imgLogo} alt="CareerCore EduTech" style={{ height: 40, width: "auto", display: "block" }} />
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                aria-label="Close"
                style={{ background: "none", border: "none", cursor: "pointer", color: C.textPrimary, fontSize: 22, lineHeight: 1, padding: 0 }}
              >
                ×
              </button>
            </div>

            <div style={{ textAlign: "center", marginBottom: 28 }}>
              <h2
                style={{
                  fontFamily: "'Barlow Condensed', sans-serif",
                  fontWeight: 900,
                  fontSize: 38,
                  color: C.textPrimary,
                  textTransform: "uppercase",
                  lineHeight: 1.05,
                  letterSpacing: "0.02em",
                }}
              >
                Begin Your
                <br />
                Career
              </h2>
              <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 13, color: C.textSecondary, marginTop: 12, lineHeight: 1.5 }}>
                Register free — our counselor calls you within 24 hours.
              </p>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              <div>
                <label style={modalLabelStyle}>Full Name</label>
                <input type="text" placeholder="Your full name" className="modal-input" style={modalFieldStyle} />
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                <div>
                  <label style={modalLabelStyle}>Phone</label>
                  <input type="tel" placeholder="10-digit number" className="modal-input" style={modalFieldStyle} />
                </div>
                <div>
                  <label style={modalLabelStyle}>Email</label>
                  <input type="email" placeholder="you@email.com" className="modal-input" style={modalFieldStyle} />
                </div>
              </div>
              <div>
                <label style={modalLabelStyle}>Interested Programme</label>
                <select
                  key={selectedCourse}
                  defaultValue={selectedCourse}
                  className="modal-input"
                  style={{ ...modalFieldStyle, color: selectedCourse ? C.textPrimary : C.textMuted, cursor: "pointer" }}
                >
                  <option value="" disabled>Select a programme</option>
                  {courses.map((c) => (
                    <option key={c.title} value={c.title}>{c.title}</option>
                  ))}
                </select>
              </div>
              <button
                type="button"
                style={{
                  width: "100%",
                  background: C.orange,
                  color: "#000",
                  border: "none",
                  borderRadius: 6,
                  padding: "14px 28px",
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontWeight: 700,
                  fontSize: 15,
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 10,
                  marginTop: 4,
                }}
              >
                Register Now
                <ArrowRightIcon />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
