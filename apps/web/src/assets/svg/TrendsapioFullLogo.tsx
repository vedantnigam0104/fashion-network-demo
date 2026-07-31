/**
 * Rebuilt as a text-based wordmark reading "THREADWIRE" -- the
 * original rendered "Trendsapio" as hand-drawn vector letterforms
 * (bezier path coordinates tracing each letter's shape), which can't
 * be find-and-replaced like text; redrawing custom vector art isn't
 * something achievable via code edits, so this uses SVG <text> instead.
 * Fill scheme (white) matches the original exactly, so every existing
 * wrapper (invert/dark:invert-0 classes at each usage site) still
 * behaves identically -- nothing else needed to change.
 */
const TrendsapioFullLogo = () => {
  return (
    <svg
      width="230"
      height="40"
      viewBox="0 0 230 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg">
      <text
        x="0"
        y="28"
        fill="white"
        fontFamily="Arial, Helvetica, sans-serif"
        fontWeight="700"
        fontSize="26"
        letterSpacing="0.5">
        THREADWIRE
      </text>
    </svg>
  );
};

export default TrendsapioFullLogo;
