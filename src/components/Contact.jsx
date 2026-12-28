import { useState } from "react";
import { Copy, Check, ArrowUp, ArrowUpRight } from "lucide-react";
export default function Contact({ profile, year }) {
  const [status, setStatus] = useState("");
  async function copy() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setStatus("Email copied");
    } catch {
      setStatus("Select the email address to copy it manually.");
    }
  }
  return (
    <>
      <section id="contact">
        <div className="label">06 / Contact</div>
        <h2>Let’s work together.</h2>
        <p>Get in touch about backend engineering, identity or API security.</p>
        <div className="email">
          <a href={"mailto:" + profile.email}>{profile.email}</a>
          <button aria-label="Copy email address" onClick={copy}>
            {status === "Email copied" ? <Check /> : <Copy />}
          </button>
        </div>
        <div role="status">{status}</div>
        <div className="links">
          {["github", "linkedin", "resume"].map((key, i) => (
            <a key={key} href={profile[key]}>
              {["GitHub", "LinkedIn", "Resume"][i]} <ArrowUpRight size={16} />
            </a>
          ))}
        </div>
      </section>
      <footer>
        © {year} {profile.name}
        <a href="#overview">
          Back to top <ArrowUp size={16} />
        </a>
      </footer>
    </>
  );
}
