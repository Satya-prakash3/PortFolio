import { Plus } from "lucide-react";
import Tags from "./Tag";
export default function Security({ caseStudies }) {
  return (
    <section id="security" className="split">
      <div>
        <div className="label">03 / Security</div>
        <h2>
          Case studies
          <br /> & lab notes
        </h2>
      </div>
      <div>
        {caseStudies.map((item, i) => (
          <details key={item.title} name="case">
            <summary>
              <span>0{i + 1}</span>
              {item.title}
              <Plus />
            </summary>
            <p>{item.description}</p>
            <p>
              <strong>Outcome</strong> · {item.impact}.
            </p>
            <Tags items={item.tags} />
          </details>
        ))}
      </div>
    </section>
  );
}
