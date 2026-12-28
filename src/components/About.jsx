export default function About({ profile }) {
  return (
    <section id="about" className="split">
      <div>
        <div className="label">01 / About</div>
        <h2>Behind the APIs</h2>
      </div>
      <div>
        <p>
          I’m a Python backend engineer based in {profile.location}. My work
          connects the moment someone signs in with what they can do next, from
          joining a virtual lab to downloading a certificate.
        </p>
        <p>
          I build services with Django and FastAPI, use Keycloak to manage
          identity, and work with Redis and Celery for caching and background
          jobs.
        </p>
      </div>
    </section>
  );
}
