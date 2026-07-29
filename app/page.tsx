"use client";

import { useEffect, useMemo, useState } from "react";

type Answer = 0 | 1 | 2;
type Answers = Record<string, Answer>;

type Dimension = {
  id: string;
  number: string;
  title: string;
  shortTitle: string;
  description: string;
  questions: { id: string; text: string }[];
  nextMove: string;
};

const dimensions: Dimension[] = [
  {
    id: "intent",
    number: "01",
    title: "Intent & requirements",
    shortTitle: "Intent",
    description: "Is the work grounded in a clear problem and measurable outcome?",
    questions: [
      {
        id: "intent-1",
        text: "Work begins with a clear problem, intended outcome, affected user, constraints, and measure of success.",
      },
      {
        id: "intent-2",
        text: "Customer, operational, and business signals can be traced to a decision about what problem is worth solving.",
      },
    ],
    nextMove:
      "Standardize how ideas become approved intent. Capture the problem, affected user, desired outcome, constraints, and evidence of success before solution design begins.",
  },
  {
    id: "work-items",
    number: "02",
    title: "Requirements & work items",
    shortTitle: "Work items",
    description: "Could a capable newcomer act without reconstructing private context?",
    questions: [
      {
        id: "work-items-1",
        text: "Features and bugs use consistent structures with testable acceptance criteria and the context needed to act—including constraints, dependencies, reproduction evidence, environment, and severity where relevant.",
      },
      {
        id: "work-items-2",
        text: "Spec-driven workflows preserve traceability from approved intent through the specification, plan, implementation tasks, and verification evidence.",
      },
    ],
    nextMove:
      "Introduce lightweight feature and defect templates. Use AI to surface ambiguity and draft acceptance criteria, but require accountable human approval before implementation.",
  },
  {
    id: "architecture",
    number: "03",
    title: "Architecture",
    shortTitle: "Architecture",
    description: "Does the system make the safe path and its boundaries explicit?",
    questions: [
      {
        id: "architecture-1",
        text: "Teams can identify service boundaries, data ownership, dependencies, invariants, and approved integration patterns.",
      },
      {
        id: "architecture-2",
        text: "Architectural decisions and constraints are recorded close enough to the work that contributors can discover them.",
      },
    ],
    nextMove:
      "Document the boundaries that constrain change: ownership, interfaces, dependencies, invariants, and approved patterns. Make significant decisions discoverable near the code.",
  },
  {
    id: "knowledge",
    number: "04",
    title: "Engineering knowledge",
    shortTitle: "Knowledge",
    description: "Can a new contributor discover how the system actually works?",
    questions: [
      {
        id: "knowledge-1",
        text: "A new contributor can set up, build, test, and understand a repository without relying on one specific expert.",
      },
      {
        id: "knowledge-2",
        text: "Repository guidance, runbooks, ownership information, and operational documentation are reviewed and maintained.",
      },
    ],
    nextMove:
      "Make one representative repository newcomer-ready. Capture setup, build, test, ownership, operational guidance, and recurring expert knowledge as versioned documentation.",
  },
  {
    id: "testing",
    number: "05",
    title: "Testing & verification",
    shortTitle: "Testing",
    description: "Can the delivery system prove that a change behaves as intended?",
    questions: [
      {
        id: "testing-1",
        text: "Important behavior is covered by fast, reliable automated tests at appropriate layers, using reproducible data and environments.",
      },
      {
        id: "testing-2",
        text: "A change cannot advance merely because its author—or an agent—claims it works; independent acceptance evidence and blocking conditions are defined.",
      },
    ],
    nextMove:
      "Strengthen the proof loop. Prioritize reliable automated tests for critical behavior, reproducible test data, and independent acceptance evidence that blocks unsafe changes.",
  },
  {
    id: "delivery",
    number: "06",
    title: "Automation & delivery",
    shortTitle: "Delivery",
    description: "Can changes move through a fast, consistent, recoverable path?",
    questions: [
      {
        id: "delivery-1",
        text: "Builds, tests, security checks, artifact creation, evidence collection, and deployments run through consistent automated pipelines.",
      },
      {
        id: "delivery-2",
        text: "Teams—and authorized agents—can integrate, release, observe, and recover small changes safely without extraordinary coordination or manual heroics.",
      },
    ],
    nextMove:
      "Automate one end-to-end delivery path. Include build, test, security checks, immutable artifacts, deployment evidence, and a practiced recovery mechanism.",
  },
  {
    id: "observability",
    number: "07",
    title: "Observability & feedback",
    shortTitle: "Observability",
    description: "Can the team tell whether a released change produced the right outcome?",
    questions: [
      {
        id: "observability-1",
        text: "Teams can connect a production change to technical and business outcomes using useful telemetry.",
      },
      {
        id: "observability-2",
        text: "Incidents, customer feedback, and operational data routinely improve requirements, tests, and delivery controls.",
      },
    ],
    nextMove:
      "Close the production feedback loop. Add deployment markers, useful service and business signals, and a routine for feeding incidents and customer evidence back into the SDLC.",
  },
  {
    id: "governance",
    number: "08",
    title: "Security & governance",
    shortTitle: "Governance",
    description: "Is authority scoped, attributable, and governed for every actor?",
    questions: [
      {
        id: "governance-1",
        text: "Human and machine actors use traceable identities, least-privilege access, and time- or task-bounded credentials where appropriate.",
      },
      {
        id: "governance-2",
        text: "The organization defines which AI actions require approval, records consequential tool use, and can investigate what an agent did.",
      },
    ],
    nextMove:
      "Define an autonomy envelope for each agent use case: allowed systems, tools, actions, evidence, approval points, stop conditions, and accountable owner.",
  },
  {
    id: "flow",
    number: "09",
    title: "Work design & flow",
    shortTitle: "Flow",
    description: "Does work move in small, visible, testable batches?",
    questions: [
      {
        id: "flow-1",
        text: "Work is decomposed into small, independent, testable batches with limited work in progress.",
      },
      {
        id: "flow-2",
        text: "The path from idea to production is visible, including queues, handoffs, rework, and decision points.",
      },
    ],
    nextMove:
      "Map one value stream from idea to production. Reduce batch size, expose queues and handoffs, and limit work in progress before increasing code-generation volume.",
  },
  {
    id: "improvement",
    number: "10",
    title: "Measurement & improvement",
    shortTitle: "Improvement",
    description: "Can leaders distinguish faster activity from better performance?",
    questions: [
      {
        id: "improvement-1",
        text: "Leaders evaluate delivery using outcomes that balance speed, stability, quality, security, and customer value.",
      },
      {
        id: "improvement-2",
        text: "Teams run controlled improvements and use evidence to decide whether a new practice or AI capability should expand.",
      },
    ],
    nextMove:
      "Choose a balanced set of outcome measures and run one controlled improvement. Expand AI authority only when evidence shows that speed, quality, and stability hold together.",
  },
];

const answerOptions: { value: Answer; label: string; detail: string }[] = [
  { value: 0, label: "Rarely or never", detail: "No reliable practice or evidence" },
  { value: 1, label: "Sometimes", detail: "True for some teams or situations" },
  { value: 2, label: "Consistently", detail: "Repeatable and supported by evidence" },
];

const maturityLevels = [
  {
    min: 0,
    max: 10,
    level: 1,
    name: "Initial",
    summary: "Work is reactive and dependent on individual knowledge.",
    autonomy:
      "Keep AI primarily in an assistant role. Human review and authorization should control every consequential transition.",
  },
  {
    min: 11,
    max: 20,
    level: 2,
    name: "Managed",
    summary: "Core work is repeatable within teams, but practices still vary.",
    autonomy:
      "Use bounded sandboxed agents to draft structured work, propose changes, generate test candidates, and prepare pull requests—with human approval at every material transition.",
  },
  {
    min: 21,
    max: 29,
    level: 3,
    name: "Defined",
    summary: "Shared engineering standards connect intent, execution, and evidence.",
    autonomy:
      "Agents can execute end-to-end, low-risk tasks inside defined boundaries, run required checks, and open pull requests containing verification evidence.",
  },
  {
    min: 30,
    max: 35,
    level: 4,
    name: "Quantitatively Managed",
    summary: "Controls are measured and autonomy decisions are evidence-based.",
    autonomy:
      "Selective autonomous merge or deployment can be reasonable for low-risk, reversible, well-observed changes. Authority remains contextual to the system and task.",
  },
  {
    min: 36,
    max: 40,
    level: 5,
    name: "Optimizing",
    summary: "Continuous learning improves the delivery system and its controls.",
    autonomy:
      "Routine mechanics can operate with substantial autonomy inside adaptive controls. High-impact decisions still retain accountable human judgment.",
  },
];

const articleUrl =
  "https://medium.com/@justhamade/your-ai-agents-are-only-as-mature-as-your-sdlc-fc4f729cfc21";

function getLevel(score: number) {
  return maturityLevels.find((item) => score >= item.min && score <= item.max)!;
}

export default function Home() {
  const [started, setStarted] = useState(false);
  const [showResults, setShowResults] = useState(false);
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState<Answers>({});
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem("ai-sdlc-assessment");
      if (saved) setAnswers(JSON.parse(saved));
    } catch {
      // The assessment works without local persistence.
    }
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem("ai-sdlc-assessment", JSON.stringify(answers));
    } catch {
      // The assessment works without local persistence.
    }
  }, [answers]);

  const answeredCount = Object.keys(answers).length;
  const totalQuestions = dimensions.length * 2;
  const totalScore = Object.values(answers).reduce<number>((sum, value) => sum + value, 0);
  const complete = answeredCount === totalQuestions;
  const level = getLevel(totalScore);

  const dimensionScores = useMemo(
    () =>
      dimensions.map((dimension) => ({
        ...dimension,
        score: dimension.questions.reduce(
          (sum, question) => sum + (answers[question.id] ?? 0),
          0,
        ),
      })),
    [answers],
  );

  const lowestScore = Math.min(...dimensionScores.map((item) => item.score));
  const weakest = dimensionScores.filter((item) => item.score === lowestScore);
  const active = dimensions[current];
  const activeComplete = active.questions.every((question) => question.id in answers);

  function selectAnswer(questionId: string, value: Answer) {
    setAnswers((previous) => ({ ...previous, [questionId]: value }));
  }

  function startAssessment() {
    setStarted(true);
    setShowResults(false);
    window.setTimeout(
      () => document.getElementById("assessment")?.scrollIntoView({ behavior: "smooth" }),
      50,
    );
  }

  function next() {
    if (current < dimensions.length - 1) {
      setCurrent((value) => value + 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else if (complete) {
      setShowResults(true);
      window.setTimeout(
        () => document.getElementById("results")?.scrollIntoView({ behavior: "smooth" }),
        50,
      );
    }
  }

  function reset() {
    setAnswers({});
    setCurrent(0);
    setShowResults(false);
    setStarted(true);
    setCopied(false);
    try {
      window.localStorage.removeItem("ai-sdlc-assessment");
    } catch {
      // No action needed.
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function copyResults() {
    const weakestNames = weakest.map((item) => item.title).join(", ");
    const text = `My AI-Ready SDLC maturity score: ${totalScore}/40 — Level ${level.level}: ${level.name}. My current autonomy constraint: ${weakestNames}. Take the assessment: ${window.location.href}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#top" aria-label="AI-Ready SDLC home">
          <span className="brand-mark">A</span>
          <span>AI-Ready SDLC</span>
        </a>
        <a className="header-link" href={articleUrl} target="_blank" rel="noreferrer">
          Read the framework <span aria-hidden="true">↗</span>
        </a>
      </header>

      {!started && (
        <section className="hero" id="top">
          <div className="hero-copy">
            <p className="eyebrow">A practical self-assessment for technology leaders</p>
            <h1>
              How much AI autonomy has your <em>engineering system</em> earned?
            </h1>
            <p className="hero-lede">
              AI amplifies the system around it. Assess the capabilities that turn faster code
              generation into safe, verified delivery.
            </p>
            <div className="hero-actions">
              <button className="primary-button" onClick={startAssessment}>
                Start the assessment <span aria-hidden="true">→</span>
              </button>
              <span className="time-note">20 questions · About 6 minutes</span>
            </div>
          </div>

          <div className="maturity-staircase" aria-label="Five levels of SDLC maturity">
            {[5, 4, 3, 2, 1].map((step) => (
              <div className={`stair stair-${step}`} key={step}>
                <span>0{step}</span>
                <strong>{maturityLevels[step - 1].name}</strong>
              </div>
            ))}
            <div className="autonomy-axis">
              <span>Agent autonomy</span>
              <i aria-hidden="true">↑</i>
            </div>
          </div>

          <div className="foundation-strip">
            <span>Intent</span>
            <span>Architecture</span>
            <span>Testing</span>
            <span>CI/CD</span>
            <span>Observability</span>
            <span>Governance</span>
          </div>
        </section>
      )}

      {started && !showResults && (
        <section className="assessment-shell" id="assessment">
          <aside className="dimension-nav">
            <div className="nav-heading">
              <span>Assessment</span>
              <strong>{answeredCount}/{totalQuestions}</strong>
            </div>
            <div
              className="overall-progress"
              role="progressbar"
              aria-valuenow={answeredCount}
              aria-valuemin={0}
              aria-valuemax={totalQuestions}
              aria-label="Assessment progress"
            >
              <i style={{ width: `${(answeredCount / totalQuestions) * 100}%` }} />
            </div>
            <ol>
              {dimensions.map((dimension, index) => {
                const answered = dimension.questions.filter((q) => q.id in answers).length;
                return (
                  <li key={dimension.id}>
                    <button
                      className={index === current ? "active" : ""}
                      onClick={() => setCurrent(index)}
                      aria-current={index === current ? "step" : undefined}
                    >
                      <span>{dimension.number}</span>
                      <b>{dimension.shortTitle}</b>
                      <i className={answered === 2 ? "complete" : ""}>
                        {answered === 2 ? "✓" : `${answered}/2`}
                      </i>
                    </button>
                  </li>
                );
              })}
            </ol>
            <p className="privacy-note">Your answers stay on this device.</p>
          </aside>

          <div className="question-stage">
            <div className="mobile-progress">
              <span>
                Capability {current + 1} of {dimensions.length}
              </span>
              <strong>{Math.round((answeredCount / totalQuestions) * 100)}%</strong>
            </div>
            <div className="question-heading">
              <span className="section-number">{active.number}</span>
              <div>
                <p className="eyebrow">Capability area</p>
                <h2>{active.title}</h2>
                <p>{active.description}</p>
              </div>
            </div>

            <div className="questions">
              {active.questions.map((question, questionIndex) => (
                <fieldset className="question-card" key={question.id}>
                  <legend>
                    <span>{questionIndex + 1}</span>
                    {question.text}
                  </legend>
                  <div className="answer-grid">
                    {answerOptions.map((option) => (
                      <label
                        className={answers[question.id] === option.value ? "selected" : ""}
                        key={option.value}
                      >
                        <input
                          type="radio"
                          name={question.id}
                          value={option.value}
                          checked={answers[question.id] === option.value}
                          onChange={() => selectAnswer(question.id, option.value)}
                        />
                        <span className="answer-score">{option.value}</span>
                        <span>
                          <strong>{option.label}</strong>
                          <small>{option.detail}</small>
                        </span>
                      </label>
                    ))}
                  </div>
                </fieldset>
              ))}
            </div>

            <div className="assessment-actions">
              <button
                className="text-button"
                onClick={() => setCurrent((value) => Math.max(0, value - 1))}
                disabled={current === 0}
              >
                ← Back
              </button>
              <button
                className="primary-button"
                onClick={next}
                disabled={!activeComplete || (current === dimensions.length - 1 && !complete)}
              >
                {current === dimensions.length - 1 ? "See my results" : "Next capability"}{" "}
                <span aria-hidden="true">→</span>
              </button>
            </div>
          </div>
        </section>
      )}

      {started && showResults && (
        <section className="results" id="results">
          <div className="result-hero">
            <div className="score-orbit" aria-label={`Score ${totalScore} out of 40`}>
              <span>{totalScore}</span>
              <small>/ 40</small>
            </div>
            <div className="result-intro">
              <p className="eyebrow">Your AI-ready SDLC maturity</p>
              <h1>
                Level {level.level}: <em>{level.name}</em>
              </h1>
              <p>{level.summary}</p>
              <div className="result-actions">
                <button className="primary-button" onClick={copyResults}>
                  {copied ? "Copied" : "Copy result"}
                </button>
                <button className="secondary-button" onClick={reset}>
                  Retake assessment
                </button>
              </div>
            </div>
          </div>

          <div className="result-grid">
            <article className="autonomy-card">
              <p className="eyebrow">Your current autonomy envelope</p>
              <h2>What this level can safely support</h2>
              <p>{level.autonomy}</p>
              <div className="level-track" aria-label="Five maturity levels">
                {maturityLevels.map((item) => (
                  <div className={item.level <= level.level ? "reached" : ""} key={item.level}>
                    <i />
                    <span>L{item.level}</span>
                  </div>
                ))}
              </div>
            </article>

            <article className="constraint-card">
              <div className="constraint-symbol">!</div>
              <p className="eyebrow">Autonomy constraint</p>
              <h2>
                {weakest.length === 1
                  ? weakest[0].title
                  : `${weakest.length} capabilities share your lowest score`}
              </h2>
              <p>
                Your weakest relevant capability—not your average—sets the safe autonomy ceiling
                for work that depends on it.
              </p>
            </article>
          </div>

          <section className="capability-profile">
            <div className="profile-heading">
              <div>
                <p className="eyebrow">Capability profile</p>
                <h2>Where your system is strong—and where it constrains autonomy</h2>
              </div>
              <span>Score per area · 0–4</span>
            </div>
            <div className="score-list">
              {dimensionScores.map((dimension) => (
                <div
                  className={`score-row ${dimension.score === lowestScore ? "weakest" : ""}`}
                  key={dimension.id}
                >
                  <span className="score-number">{dimension.number}</span>
                  <strong>{dimension.title}</strong>
                  <div className="score-bar">
                    <i style={{ width: `${(dimension.score / 4) * 100}%` }} />
                  </div>
                  <b>{dimension.score}</b>
                  {dimension.score === lowestScore && <em>Constraint</em>}
                </div>
              ))}
            </div>
          </section>

          <section className="next-move">
            <div>
              <p className="eyebrow">Recommended next move</p>
              <h2>Improve the constraint before expanding autonomy.</h2>
            </div>
            <div className="recommendations">
              {weakest.slice(0, 3).map((dimension) => (
                <article key={dimension.id}>
                  <span>{dimension.number}</span>
                  <div>
                    <h3>{dimension.title}</h3>
                    <p>{dimension.nextMove}</p>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section className="article-cta">
            <div>
              <p className="eyebrow">Go deeper</p>
              <h2>Your AI agents are only as mature as your SDLC.</h2>
              <p>
                Read the full framework, including where Spec-Driven Development and AWS AI-DLC
                fit—and why automated testing and CI/CD are what convert AI speed into value.
              </p>
            </div>
            <a className="primary-button" href={articleUrl} target="_blank" rel="noreferrer">
              Read the article <span aria-hidden="true">↗</span>
            </a>
          </section>
        </section>
      )}

      <footer>
        <p>
          A practical heuristic inspired by maturity-model thinking. It is not a formal CMMI
          appraisal.
        </p>
        <p>Framework by Justin Hamade · © {new Date().getFullYear()}</p>
      </footer>
    </main>
  );
}
