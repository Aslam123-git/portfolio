import { useState } from "react";

function Contact() {
  const [copied, setCopied] = useState(false);
  const email = "aslamarzu6636@gmail.com";

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  }

  return (
    <section id="contact" className="section contact">

      <div className="section-heading">

        <p>Let's Connect</p>

        <h2>Contact Me</h2>

      </div>

      <p className="contact-description">
        I'm open to internship opportunities and
        frontend development projects.
      </p>

      <div className="contact-container">

        <a href={`mailto:${email}`}>
          <span>Email</span>
          {email}
        </a>

        <button className="copy-button" type="button" data-copied={copied} onClick={copyEmail} aria-label="Copy email address">
          <span>{copied ? "Copied" : "Quick action"}</span>
          {copied ? "Copied to clipboard ✓" : "Copy email ↗"}
        </button>

        <a
          href="https://github.com/Aslam123-git/"
          target="_blank"
          rel="noreferrer"
        >
          <span>GitHub</span>
          GitHub Profile
        </a>

        <a
          href="https://www.linkedin.com/in/muhammad-aslam-58b453328"
          target="_blank"
          rel="noreferrer"
        >
          <span>LinkedIn</span>
          LinkedIn Profile
        </a>

      </div>

    </section>
  );
}

export default Contact;
