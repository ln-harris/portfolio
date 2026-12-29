import "./About.css";

export default function About() {
  return (
    <section id="about" className="about-me">
      <div className="section-header animate-on-scroll">
        <span className="section-label">Who I Am</span>
        <h2 className="section-title">About Me</h2>
      </div>

      <div className="about-me__container animate-on-scroll">
        <div className="about-me__content">
          <div className="about-me__text">
            <p className="intro-paragraph">
              Hello, I'm <span className="highlight">Lindsey</span>.
              Problem-solving and curiosity drive everything I do.
            </p>

            <p>
              I graduated from Central Connecticut State University in 2020,
              during the pandemic, with a Bachelor of Science in Business
              Management. I taught myself futures trading and began developing
              interactive trading dashboards and custom indicators. While
              showcasing my skills through live broadcasts, my rapid audience
              growth and viewership earned me a partnership through the{" "}
              <span className="highlight">YouTube Partner Program</span>,
              allowing me to operate my business remotely and full-time.
            </p>

            <p>
              After growing a community of{" "}
              <span className="highlight">75,000+ subscribers</span>, I wanted
              to expand my technical knowledge and enrolled in{" "}
              <span className="highlight">
                TripleTen's Full-Stack Software Engineering Bootcamp
              </span>
              . I completed over 1,800 hours of hands-on coding, projects, and
              code reviews, developing skills in JavaScript, TypeScript, React,
              Node.js, Express, MongoDB, and REST APIs.
            </p>

            <p>
              During my studies, I earned the opportunity to complete a{" "}
              <span className="highlight">10-month apprenticeship</span> based
              on my performance. I developed applications across Agile sprints,
              worked with Git branches and pull requests, and incorporated
              feedback from code reviewers before receiving approval to merge my
              work.
            </p>

            <p>
              I'm now looking to transition my development experience into a
              full-time software engineering role. I'm excited to collaborate
              with a team, continue growing as an engineer, and build meaningful
              software that solves real-world problems.
            </p>

            <p className="closing-paragraph">
              <span className="closing-icon">
                <i className="fa-solid fa-book"></i>
              </span>
              <span className="closing-text">
                Always learning, always building
              </span>
            </p>
          </div>
        </div>

        <div className="about-me__visual animate-on-scroll">
          <div className="code-window">
            <div className="code-header">
              <div className="code-dots">
                <span className="dot dot-red"></span>
                <span className="dot dot-yellow"></span>
                <span className="dot dot-green"></span>
              </div>
              <span className="code-title">journey.js</span>
            </div>

            <div className="code-content">
              <pre>
                <code>
                  <span className="code-keyword">const</span>{" "}
                  <span className="code-var">journey</span> = {"{"}
                  {"\n  "}
                  <span className="code-property">passion</span>:{" "}
                  <span className="code-string">'problem-solving'</span>,
                  {"\n  "}
                  <span className="code-property">commitment</span>:{" "}
                  <span className="code-string">'1,800+ hours'</span>,{"\n  "}
                  <span className="code-property">focus</span>:{" "}
                  <span className="code-string">'clean, practical code'</span>,
                  {"\n  "}
                  <span className="code-function">buildFuture</span>:{" "}
                  <span className="code-keyword">function</span>() {"{"}
                  {"\n    "}
                  <span className="code-keyword">return</span>{" "}
                  <span className="code-string">'one solution at a time'</span>;
                  {"\n  }\n"}
                  {"}"};
                </code>
              </pre>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
