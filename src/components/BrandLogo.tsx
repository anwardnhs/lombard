type BrandLogoProps = {
  /** "onDark" (default, header/footer) uses the ivory B mark; "onLight" uses the oxblood mark. */
  tone?: "onDark" | "onLight";
};

/** Broad Street lockup: B mark image + wordmark. */
export default function BrandLogo({ tone = "onDark" }: BrandLogoProps) {
  return (
    <span className="brand-logo" role="img" aria-label="Broad Street Financial Group">
      <img
        className="brand-logo-mark"
        src={tone === "onDark" ? "/broad-street-mark-light.png" : "/broad-street-mark.png"}
        alt=""
        aria-hidden="true"
        width={512}
        height={513}
      />
      <span className="brand-logo-text">
        <span className="brand-logo-name">Broad Street</span>
        <span className="brand-logo-sub">Financial Group</span>
      </span>
    </span>
  );
}
