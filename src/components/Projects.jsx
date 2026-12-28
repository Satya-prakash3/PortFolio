import {
  ArrowUpRight,
  SquareTerminal,
  ReceiptText,
  Activity,
} from "lucide-react";
import Tags from "./Tag";
const icons = [SquareTerminal, ReceiptText, Activity];
function Artwork({ index }) {
  const Icon = icons[index];
  return (
    <div className={"art art" + index} aria-hidden="true">
      <svg viewBox="0 0 360 156" preserveAspectRatio="xMidYMid slice">
        {Array.from({ length: 17 }, (_, i) => {
          const y = i * 7 + 20;
          return (
            <path
              key={i}
              d={
                [
                  `M0 ${y + 32} H70 L150 ${y - 48} H210 L290 ${y + 32} H360`,
                  `M0 ${y} Q90 ${y - 110} 180 78 T360 ${y}`,
                  `M0 ${y} L52 ${y} l15 -34 20 72 20 -60 15 22 H235 l18 -54 22 98 15 -65 15 21 H360`,
                ][index]
              }
              fill="none"
              stroke="currentColor"
              opacity={0.55 - Math.abs(i - 8) * 0.055}
            />
          );
        })}
      </svg>
      <Icon size={72} />
    </div>
  );
}
export default function Projects({ projects, profile }) {
  return (
    <section id="projects">
      <div className="label">04 / Projects</div>
      <h2>Selected repositories</h2>
      <div className="repos">
        {projects
          .filter((p) => p.href !== "#")
          .map((p, i) => (
            <a key={p.name} href={p.href}>
              <Artwork index={i % icons.length} />
              <div className="copy">
                <h3>
                  {p.name.replaceAll("-", " ")}
                  <ArrowUpRight />
                </h3>
                <p>{p.description.split(". ")[0].replace(/\.$/, "")}.</p>
                <Tags items={p.tags} />
              </div>
            </a>
          ))}
      </div>
      <a className="more" href={profile.github}>
        All repositories on GitHub <ArrowUpRight size={18} />
      </a>
    </section>
  );
}
