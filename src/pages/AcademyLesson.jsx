import { Link, useParams, Navigate } from "react-router-dom";

const lessonContent = {
  "phishing-awareness": {
    number: "01",
    category: "PHISHING AWARENESS",
    title: "Understanding Phishing Scams",
    introduction:
      "Phishing is a type of online fraud where criminals impersonate trusted organisations or people to trick victims into revealing sensitive information or clicking dangerous links.",
    sections: [
      {
        heading: "1. What is phishing?",
        description:
          "Phishing commonly happens through emails, text messages, social media messages and fake websites designed to look legitimate."
      },
      {
        heading: "2. Warning signs",
        topics: [
          "Unexpected messages asking for personal information.",
          "Suspicious links or unfamiliar website addresses.",
          "Messages creating urgency or threatening account closure.",
          "Unexpected attachments or requests for payment."
        ]
      },
      {
        heading: "3. How to protect yourself",
        topics: [
          "Check the sender before responding.",
          "Avoid clicking unexpected links.",
          "Visit official websites directly.",
          "Never share passwords or one-time verification codes.",
          "Enable two-factor authentication."
        ]
      }
    ]
  },

  "investment-fraud": {
    number: "02",
    category: "FINANCIAL SAFETY",
    title: "Recognising Investment Fraud",
    introduction:
      "Investment fraud involves misleading people into putting money into fraudulent or deceptive financial opportunities.",
    sections: [
      {
        heading: "1. How investment fraud works",
        description:
          "Fraudsters may advertise fake investment platforms, impersonate financial professionals or promise unrealistic returns."
      },
      {
        heading: "2. Warning signs",
        topics: [
          "Guaranteed profits or unusually high returns.",
          "Pressure to invest immediately.",
          "Unclear business models or missing documentation.",
          "Difficulty withdrawing invested money."
        ]
      },
      {
        heading: "3. How to protect yourself",
        topics: [
          "Research the company independently.",
          "Verify relevant regulatory registrations.",
          "Understand the risks before investing.",
          "Never invest because someone is pressuring you."
        ]
      }
    ]
  },

  "fake-job-offers": {
    number: "03",
    category: "CAREER PROTECTION",
    title: "Identifying Fake Job Offers",
    introduction:
      "Recruitment scams use fake employment opportunities to steal money, personal information or identity documents from job seekers.",
    sections: [
      {
        heading: "1. How recruitment scams work",
        description:
          "Scammers may impersonate employers or recruiters and advertise jobs that do not genuinely exist."
      },
      {
        heading: "2. Warning signs",
        topics: [
          "Requests for payment to secure a job.",
          "Unprofessional recruitment emails.",
          "Offers without a proper interview.",
          "Requests for sensitive information too early."
        ]
      },
      {
        heading: "3. How to protect yourself",
        topics: [
          "Verify the employer's official website.",
          "Contact the company through its official channels.",
          "Research the recruiter.",
          "Do not pay suspicious recruitment fees.",
          "Protect your identity documents."
        ]
      }
    ]
  },

  "digital-identity": {
    number: "04",
    category: "DIGITAL SECURITY",
    title: "Protecting Your Digital Identity",
    introduction:
      "Your digital identity includes information that identifies you online, such as your accounts, personal details and online activity.",
    sections: [
      {
        heading: "1. Understanding digital identity",
        description:
          "Criminals may misuse stolen personal information to impersonate people, access accounts or commit fraud."
      },
      {
        heading: "2. Common risks",
        topics: [
          "Account impersonation.",
          "Identity theft.",
          "Weak or reused passwords.",
          "Unauthorised access to online accounts."
        ]
      },
      {
        heading: "3. How to protect yourself",
        topics: [
          "Use strong, unique passwords.",
          "Enable two-factor authentication.",
          "Keep your devices and applications updated.",
          "Review account security settings.",
          "Never share passwords or verification codes."
        ]
      }
    ]
  }
};

function AcademyLesson() {
  const { slug } = useParams();

  const lesson = lessonContent[slug];

  if (!lesson) {
    return <Navigate to="/academy" replace />;
  }

  return (
    <main className="subpage academy-page">
      <Link to="/academy" className="back-link">
        ← Back to Learning Centre
      </Link>

      <section className="subpage-header">
        <span className="subpage-label">
          SCAMSHIELD AWARENESS ACADEMY
        </span>

        <p className="academy-category">{lesson.category}</p>

        <h1>{lesson.title}</h1>

        <p>{lesson.introduction}</p>
      </section>

      <section className="academy-lesson-content">
        <span className="academy-kicker">
          LESSON {lesson.number} · BEGINNER
        </span>

        {lesson.sections.map((section, index) => (
          <article key={index} className="academy-lesson-section">
            <h2>{section.heading}</h2>

            {section.description && (
              <p>{section.description}</p>
            )}

            {section.topics && (
              <ul>
                {section.topics.map((topic) => (
                  <li key={topic}>✓ {topic}</li>
                ))}
              </ul>
            )}
          </article>
        ))}
      </section>

      <section className="academy-cta">
        <h2>Ready to put your knowledge into practice?</h2>

        <p>
          Use ScamShield to examine suspicious messages,
          emails and links.
        </p>

        <Link to="/scam-checker" className="button button-primary">
          Visit Scam Checker →
        </Link>
      </section>

      <p className="subpage-disclaimer">
        This lesson provides general educational information.
        It does not replace professional cybersecurity or
        financial advice.
      </p>
    </main>
  );
}

export default AcademyLesson;