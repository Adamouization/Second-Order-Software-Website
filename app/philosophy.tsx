import MotionDiagram from "./motion-diagram";

const questions = [
  [
    "Scale",
    "How fast is one search?",
    "When a thousand people search at once, which service hits its limit first?",
  ],
  [
    "Automation",
    "Can we automate payments?",
    "If a payment times out, how do we retry without charging someone twice?",
  ],
  [
    "AI evaluation",
    "Did the agent get this case right?",
    "Which past failures should we test again every time the model changes?",
  ],
  [
    "Maintenance",
    "Can we ship on Friday?",
    "If the author is away on Monday, can a teammate diagnose a fault and roll back?",
  ],
  [
    "Build or buy",
    "How long would it take to build?",
    "Would an existing tool still cost less after three years of support and upgrades?",
  ],
];

export default function Philosophy() {
  return (
    <section id="philosophy">
      <div className="wrap">
        <h2 className="label">
          <i />
          Philosophy
        </h2>
        <div className="question-intro">
          <h3>
            What happens <em>next?</em>
          </h3>
          <p>
            A fix can save your team time today and create extra work tomorrow.
            Second-order thinking means asking where that work will land.
          </p>
        </div>
        <div className="question-grid label" aria-hidden="true">
          <span>Decision</span>
          <span>First question</span>
          <span>Follow-up</span>
        </div>
        <dl>
          {questions.map(([topic, first, next]) => (
            <div className="question-grid" key={topic}>
              <dt>{topic}</dt>
              <dd>{first}</dd>
              <dd>
                <span aria-hidden="true">→</span>
                {next}
              </dd>
            </div>
          ))}
        </dl>
        <div className="notation">
          <div>
            <h3>
              Why{" "}
              <span aria-label="partial squared" role="img">
                ∂²
              </span>
              ?
            </h3>
            <p>
              Our mark comes from the notation for a second-order partial
              derivative. The first derivative gives the slope at a point. The
              second tells us how that slope changes.
            </p>
            <p>
              The dashed line shows what we’d expect if the first fix kept
              working. The curve shows the bottleneck we’d miss.
            </p>
          </div>
          <MotionDiagram />
        </div>
      </div>
    </section>
  );
}
