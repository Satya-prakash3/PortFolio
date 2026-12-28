import Tags from "./Tag";
import { KeyRound, Radio, ChevronDown } from "lucide-react";
const platforms = [
  {
    icon: KeyRound,
    title: "Single sign-on",
    metric: 3,
    unit: "products",
    flow: ["Product", "Keycloak", "Token validation", "Protected API"],
  },
  {
    icon: Radio,
    title: "Live event services",
    metric: 1,
    unit: "concurrent users",
    flow: [
      "Registration",
      "Service assignment",
      "Learning modules",
      "Certification",
    ],
  },
];
export default function Experience({ work, metrics }) {
  return (
    <section id="experience">
      <div className="label">02 / Experience</div>
      <h2>Platforms I’ve helped build</h2>
      <div className="platforms">
        {work.map((entry, i) => {
          const {
            icon: Icon,
            title,
            metric,
            unit,
            flow,
          } = platforms[i] || { icon: Radio, title: entry.title, flow: [] };
          return (
            <article key={entry.number}>
              <div className="row">
                <Icon size={26} />
                {unit && (
                  <span>
                    {metrics[metric].value} {unit}
                  </span>
                )}
              </div>
              <h3>{title}</h3>
              <p>{entry.summary}</p>
              <details>
                <summary>
                  My contributions <ChevronDown />
                </summary>
                <ul className="points">
                  {entry.outcomes.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
                {flow.length > 0 && (
                  <>
                    <h4>{i ? "Event workflow" : "Authentication flow"}</h4>
                    <ol className="flow">
                      {flow.map((step) => (
                        <li key={step}>{step}</li>
                      ))}
                    </ol>
                  </>
                )}
                <Tags items={entry.stack} />
              </details>
            </article>
          );
        })}
      </div>
    </section>
  );
}
