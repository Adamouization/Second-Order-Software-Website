import Image from "next/image";

const milestones = [
  {
    name: "Toro Rosso Formula 1 Team",
    role: "Software Engineer",
    dates: "2017 – 2018",
    logo: "/toro-rosso.webp",
    y: 680,
  },
  {
    name: "University of St Andrews",
    role: (
      <>
        Master’s in Artificial Intelligence
        <br />
        Machine Learning Researcher
      </>
    ),
    dates: "2019 – 2020",
    logo: "/st-andrews.webp",
    y: 320,
  },
  {
    name: "NewDay",
    role: "Data Scientist",
    dates: "2021 – 2023",
    logo: "/newday.webp",
    y: 550,
  },
  {
    name: "causaLens",
    role: "Forward-Deployed AI Engineer",
    dates: "2024 – Present",
    logo: "/causalens_logo.webp",
    y: 130,
  },
];

// Each curve meets the four markers at the centres of the list columns.
const points = milestones.map(({ y }, i) => ({ x: 125 + 250 * i, y }));
function contour(depth: number) {
  const segments = points.slice(1).map(({ x, y }, i) => {
    const prev = points[i];
    const bend = (i === 1 ? -1 : 1) * depth;
    return `C${prev.x + 100} ${prev.y + bend} ${x - 100} ${y + bend} ${x} ${y}`;
  });
  return `M0 ${820 + depth / 2} Q70 680 125 680 ${segments.join(" ")} Q940 130 1000 ${45 + depth / 2}`;
}

export default function Experience() {
  return (
    <section className="wrap experience">
      <h2 className="label">Adam’s background</h2>
      <div className="timeline">
        <svg
          viewBox="0 0 1000 1000"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <g stroke="currentColor" fill="none">
            {Array.from({ length: 18 }, (_, i) => (
              <path
                key={i}
                d={contour(i * 17)}
                opacity={i ? 0.36 : 1}
                strokeWidth={i ? 0.8 : 1.8}
              />
            ))}
            {points.map(({ x, y }) => (
              <g key={x}>
                <path d={`M${x} ${y}V980`} strokeDasharray="3 5" />
                <path
                  d={`M${x} ${y}h0`}
                  strokeLinecap="round"
                  stroke="var(--paper)"
                  strokeWidth="14"
                />
                <path
                  d={`M${x} ${y}h0`}
                  strokeLinecap="round"
                  strokeWidth="9"
                />
              </g>
            ))}
          </g>
        </svg>
        <ol>
          {milestones.map(({ name, role, dates, logo }) => (
            <li key={name}>
              <span className="label">{dates}</span>
              <Image src={logo} alt="" width={52} height={52} unoptimized />
              <div>{name}</div>
              <small>{role}</small>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
