import { useState } from "react";
import defs from "../content/techDefinitions.json";
import { ChevronRight } from "lucide-react";
export default function Toolkit({ capabilities }) {
  const [group, choose] = useState(capabilities[0]);
  const [item, select] = useState(group.items[0]);
  return (
    <section id="toolkit">
      <div className="label">05 / Skills</div>
      <h2>Engineering toolkit</h2>
      <div className="split tools">
        <div>
          {capabilities.map((g) => (
            <button
              key={g.name}
              aria-pressed={g === group}
              onClick={() => {
                choose(g);
                select(g.items.find((t) => defs[t]));
              }}
            >
              {g.name}
              <ChevronRight />
            </button>
          ))}
        </div>
        <div className="panel">
          <div className="tags">
            {group.items.map((t) =>
              defs[t] ? (
                <button
                  key={t}
                  aria-pressed={t === item}
                  onClick={() => select(t)}
                >
                  {t}
                </button>
              ) : (
                <span key={t}>{t}</span>
              ),
            )}
          </div>
          <div aria-live="polite">
            <h3>{item || group.name}</h3>
            {item ? (
              <>
                <p>{defs[item].what}</p>
                <p>{defs[item].how}</p>
              </>
            ) : (
              <p>
                I use these tools in hands-on security labs for network
                discovery, traffic analysis and web application testing.
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
