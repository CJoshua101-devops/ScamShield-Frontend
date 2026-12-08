import { useState } from "react";
import "./CustomerSupport.css";

const supportCategories = [
  "General Question",
  "Account & Login Issue",
  "Technical Problem",
  "Scam Checker Assistance",
  "Complaint",
  "Subscription & Billing",
  "Contact Support",
];

const faqs = [
  {
    question: "How does the ScamShield Scam Checker work?",
    answer:
      "The Scam Checker helps users assess suspicious links, messages, phone numbers and email addresses. It explains potential warning signs and provides safety guidance.",
  },
  {
    question: "How do I report a suspected scam?",
    answer:
      "Visit the Report a Scam section, provide the relevant information and submit your report for review.",
  },
  {
    question: "I cannot log into my account. What should I do?",
    answer:
      "First, check your login details. If you still cannot access your account, contact our support team for assistance.",
  },
  {
    question: "Can I track my support complaint?",
    answer:
      "ScamShield will provide a support ticket reference so you can follow the progress of your request once ticket services are connected.",
  },
];

function CustomerSupport() {
  const [openFaq, setOpenFaq] = useState(null);

  const [formData, setFormData] = useState({
    category: "",
    subject: "",
    email: "",
    message: "",
  });

  const [submissionNotice, setSubmissionNotice] = useState("");

  // Update form fields
  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setSubmissionNotice("");
  };

  // Select a support category and scroll to the request form
  // Select a support category and scroll to the request form
   const handleSupportOption = (category) => {
     setFormData((previous) => ({
      ...previous,
      category,
    }));

    setSubmissionNotice("");

    setTimeout(() => {
      document.getElementById("submit-ticket")?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }, 100);
  };

  // Validate the form before backend integration
  const handleSubmit = (event) => {
    event.preventDefault();

    setSubmissionNotice(
      "Your details have passed the form checks, but your request has not been sent. Support ticket submission will be enabled when the backend is connected."
    );
  };

  return (
    <main className="customer-support-page">
      {/* HEADER */}
      <header className="support-header">
        <a href="/" className="support-brand">
          <span className="support-brand-icon">S</span>
          <span>ScamShield</span>
        </a>

        <a href="/" className="support-home-link">
          Back to Home
        </a>
      </header>

      {/* HERO SECTION */}
      <section className="support-hero">
        <span className="support-eyebrow">
          CUSTOMER SUPPORT CENTRE
        </span>

        <h1>How can we help you today?</h1>

        <p>
          Have a question, complaint or technical issue?
          Our support centre is here to help you get the assistance
          you need.
        </p>

        <div className="support-hero-actions">
          <a href="#submit-ticket" className="support-primary-link">
            Submit a Request
          </a>

          <a href="#support-faq" className="support-secondary-link">
            Browse FAQs
          </a>
        </div>
      </section>

      {/* CLICKABLE SUPPORT OPTIONS */}
      <section className="support-options">
        <button
          type="button"
          className="support-option-card"
          onClick={() => handleSupportOption("General Question")}
        >
          <span className="support-option-icon">?</span>
          <h3>Ask a Question</h3>
          <p>Get answers about using ScamShield and its services.</p>
        </button>

        <button
          type="button"
          className="support-option-card"
          onClick={() => handleSupportOption("Complaint")}
        >
          <span className="support-option-icon">!</span>
          <h3>Make a Complaint</h3>
          <p>Tell us about a problem or an unsatisfactory experience.</p>
        </button>

        <button
          type="button"
          className="support-option-card"
          onClick={() => handleSupportOption("Technical Problem")}
        >
          <span className="support-option-icon">⚙️</span>
          <h3>Technical Support</h3>
          <p>Get help with account access and technical difficulties.</p>
        </button>

        <button
          type="button"
          className="support-option-card"
          onClick={() => handleSupportOption("Contact Support")}
        >
          <span className="support-option-icon">✉️</span>
          <h3>Contact Support</h3>
          <p>Send our support team a message about your concern.</p>
        </button>
      </section>

      {/* MAIN SUPPORT CONTENT */}
      <section className="support-content">

        {/* SUPPORT REQUEST FORM */}
        <div
          className="support-form-section"
          id="submit-ticket"
         style={{ scrollMarginTop: "40px" }}
        >
          <div className="support-section-heading">
            <span>WE ARE HERE TO HELP</span>

            <h2>Submit a Support Request</h2>

            <p>
              Describe your issue clearly so our team can understand
              how best to assist you.
            </p>
          </div>

          <form className="support-form" onSubmit={handleSubmit}>
            <label htmlFor="support-category">
              Request Category
            </label>

            <select
              id="support-category"
              name="category"
              value={formData.category}
              onChange={handleChange}
              required
            >
              <option value="">Select a category</option>

              {supportCategories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>

            <label htmlFor="support-subject">
              Subject
            </label>

            <input
              id="support-subject"
              name="subject"
              type="text"
              value={formData.subject}
              onChange={handleChange}
              placeholder="Briefly describe your issue"
              required
            />

            <label htmlFor="support-email">
              Email Address
            </label>

            <input
              id="support-email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email address"
              required
            />

            <label htmlFor="support-message">
              How can we help?
            </label>

            <textarea
              id="support-message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="Explain your question, complaint or issue..."
              rows="6"
              required
            />

            <p className="support-security-note">
              Never include your password, PIN, OTP or private keys
              in a support request.
            </p>

            <button
              type="submit"
              className="support-submit-button"
            >
              Submit Support Request
            </button>

            {submissionNotice && (
              <p
                className="support-connection-note"
                role="status"
                aria-live="polite"
              >
                {submissionNotice}
              </p>
            )}

            {!submissionNotice && (
              <p className="support-connection-note">
                Support ticket submission will be enabled when the
                backend service is connected.
              </p>
            )}
          </form>
        </div>

        {/* FREQUENTLY ASKED QUESTIONS */}
        <aside className="support-faq-section" id="support-faq">
          <span className="support-section-label">
            HELP & INFORMATION
          </span>

          <h2>Frequently Asked Questions</h2>

          <p>Find answers to some common questions.</p>

          <div className="support-faq-list">
            {faqs.map((faq, index) => (
              <article
                className="support-faq-item"
                key={faq.question}
              >
                <button
                  type="button"
                  className="support-faq-question"
                  onClick={() =>
                    setOpenFaq(openFaq === index ? null : index)
                  }
                  aria-expanded={openFaq === index}
                >
                  <span>{faq.question}</span>

                  <span>
                    {openFaq === index ? "−" : "+"}
                  </span>
                </button>

                {openFaq === index && (
                  <p className="support-faq-answer">
                    {faq.answer}
                  </p>
                )}
              </article>
            ))}
          </div>

          <div className="support-extra-help">
            <h3>Still need assistance?</h3>
            <p>
              Our support centre is designed to help you resolve
              platform-related questions and problems.
            </p>

            <a
              href="#submit-ticket"
              className="support-extra-help-link"
            >
              Contact Support
           </a>
          </div>
        </aside>
      </section>

      {/* FOOTER */}
      <footer className="support-footer">
        <p>
          © {new Date().getFullYear()} ScamShield by LifeGuard Intelligence.
        </p>

        <p>Detect. Understand. Prevent. Protect.</p>
      </footer>
    </main>
  );
}

export default CustomerSupport;