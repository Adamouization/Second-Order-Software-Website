export const productLinks = {
  checklist: {
    name: "Pokédex Checklist",
    href: "https://www.pokedexchecklist.com/",
  },
  toon: { name: "ToonStyle", href: "https://www.toonstyleai.app/" },
  globe: { name: "GlobeFlix", href: "https://www.globeflix.app/" },
  receipt: {
    name: "The Daily Receipt",
    href: "https://www.thedailyreceipt.com/",
  },
};

export function Arrow({
  direction = "diagonal",
}: {
  direction?: "diagonal" | "down" | "up";
}) {
  return (
    <svg
      className={`arrow ${direction}`}
      aria-hidden="true"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
    >
      <path d="M4 12h16m-7-7 7 7-7 7" />
    </svg>
  );
}
