import {
  ArrowDown,
  FileText,
  MapPin,
  BriefcaseBusiness,
  Users,
  ShieldCheck,
  Layers,
  GitFork,
} from "lucide-react";
import Stack from "./Stack";

const stats = [
  [2, BriefcaseBusiness, "Years in backend"],
  [4, ShieldCheck, "Secured APIs"],
  [1, Users, "Concurrent users"],
  [3, Layers, "SSO integrations"],
  [0, GitFork, "Public repositories"],
];

export default function Overview({ profile, metrics }) {
  const [first, last] = profile.name.split(" ");
  return (
    <section id="overview">
      <div className="hero">
        <div>
          <div className="kicker">
            <i /> Python Backend Engineer
          </div>
          <h1>
            {first}
            <br />
            <span>{last}.</span>
          </h1>
          <p>
            I build secure APIs, enterprise authentication systems, and scalable
            backend services with Python.
          </p>
          <div className="actions">
            <a href="#projects">
              View projects <ArrowDown size={17} />
            </a>
            <a href={profile.resume} target="_blank" rel="noreferrer">
              <FileText size={17} /> Resume
            </a>
          </div>
          <div className="social">
            <MapPin size={16} />
            {profile.location}
            <b />
            <a href={profile.github}>GitHub ↗</a>
            <a href={profile.linkedin}>LinkedIn ↗</a>
          </div>
        </div>
        <Stack />
      </div>
      <div className="stats">
        {stats.map(([index, Icon, label]) => (
          <div key={label}>
            <Icon size={21} />
            <strong>{metrics[index].value}</strong>
            <small>{label}</small>
          </div>
        ))}
      </div>
    </section>
  );
}
