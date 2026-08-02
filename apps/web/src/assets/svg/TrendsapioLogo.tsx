/**
 * Rebuilt as a compact "TSP" text monogram -- the original was a small
 * abstract vector mark (not literal readable text), used at narrow
 * widths where the full wordmark doesn't fit. Same currentColor fill
 * as the original, so it still inherits color from context exactly
 * as before -- no wrapper changes needed anywhere it's used.
 */
const TrendsapioLogo = () => {
  return (
    <svg
      width="32"
      height="37"
      viewBox="0 0 32 37"
      fill="none"
      xmlns="http://www.w3.org/2000/svg">
      <text
        x="16"
        y="26"
        textAnchor="middle"
        fill="currentcolor"
        fontFamily="Arial, Helvetica, sans-serif"
        fontWeight="700"
        fontSize="20"
        letterSpacing="-0.5">
        TSP
      </text>
    </svg>
  );
};

export default TrendsapioLogo;
