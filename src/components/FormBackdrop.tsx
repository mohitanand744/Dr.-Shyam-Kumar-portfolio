/** Subtle, non-interactive decorative background for booking forms and popups. */
export default function FormBackdrop() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-white via-white to-primary-50/45" />
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: "radial-gradient(rgba(31, 68, 57, 0.12) 1px, transparent 1px)",
          backgroundSize: "20px 20px",
          maskImage: "radial-gradient(ellipse 75% 65% at 88% 12%, #000 15%, transparent 100%)",
          WebkitMaskImage: "radial-gradient(ellipse 75% 65% at 88% 12%, #000 15%, transparent 100%)",
        }}
      />
      <svg
        viewBox="0 0 320 320"
        className="absolute -top-24 -right-24 h-72 w-72 text-accent-500/[0.14]"
        fill="none"
      >
        <circle cx="160" cy="160" r="88" stroke="currentColor" strokeWidth="1.25" />
        <circle cx="160" cy="160" r="122" stroke="currentColor" strokeWidth="1" strokeDasharray="5 7" />
        <circle cx="160" cy="160" r="154" stroke="currentColor" strokeWidth="1" />
      </svg>
      <div className="absolute -top-16 -right-16 h-52 w-52 rounded-full bg-accent-100/65 blur-3xl" />
      <div className="absolute -bottom-20 -left-16 h-52 w-52 rounded-full bg-primary-100/60 blur-3xl" />
    </div>
  );
}
