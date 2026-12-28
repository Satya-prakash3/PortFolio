import data from "./content/profile.json";
import Header from "./components/Header";
import Overview from "./components/Overview";
import About from "./components/About";
import Experience from "./components/Experience";
import Security from "./components/Security";
import Projects from "./components/Projects";
import Toolkit from "./components/Toolkit";
import Contact from "./components/Contact";

const {
  profile,
  metrics,
  capabilities,
  work,
  caseStudies,
  projects,
  navigation,
} = data;

function App() {
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Header profile={profile} navigation={navigation} />
      <main id="main" tabIndex={-1} className="wrap">
        <Overview profile={profile} metrics={metrics} />
        <About profile={profile} />
        <Experience metrics={metrics} work={work} />
        <Security caseStudies={caseStudies} />
        <Projects projects={projects} profile={profile} />
        <Toolkit capabilities={capabilities} />
        <Contact profile={profile} year={new Date().getFullYear()} />
      </main>
    </>
  );
}
export default App;
