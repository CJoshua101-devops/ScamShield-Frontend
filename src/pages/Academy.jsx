import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const API_BASE_URL = "https://scamshield-backend-adfb.onrender.com/api";

const lessons = [
  {
    number: "01",
    slug: "phishing-awareness",
    courseKey: "phishing-awareness",
    category: "PHISHING AWARENESS",
    title: "Understanding Phishing Scams",
    description:
      "Learn how criminals use fake emails, messages and websites to trick people into revealing sensitive information.",
    topics: [
      "Recognising suspicious links",
      "Identifying fake websites",
      "Protecting personal information",
    ],
    level: "BEGINNER",
  },
  {
    number: "02",
    slug: "investment-fraud",
    courseKey: "investment-fraud",
    category: "FINANCIAL SAFETY",
    title: "Recognising Investment Fraud",
    description:
      "Understand how fraudulent investment schemes operate and how unrealistic financial promises can be used to deceive people.",
    topics: [
      "Guaranteed returns warning signs",
      "Investment company verification",
      "Avoiding financial pressure",
    ],
    level: "BEGINNER",
  },
  {
    number: "03",
    slug: "fake-job-offers",
    courseKey: "fake-job-offers",
    category: "CAREER PROTECTION",
    title: "Identifying Fake Job Offers",
    description:
      "Discover common recruitment scams and learn how to verify employers before sharing personal information or paying fees.",
    topics: [
      "Suspicious recruitment messages",
      "Fake employment websites",
      "Verifying job opportunities",
    ],
    level: "BEGINNER",
  },
  {
    number: "04",
    slug: "digital-identity",
    courseKey: "digital-identity",
    category: "DIGITAL SECURITY",
    title: "Protecting Your Digital Identity",
    description:
      "Build safer online habits and understand how to protect your accounts and personal information from digital exploitation.",
    topics: [
      "Strong password practices",
      "Two-factor authentication",
      "Recognising impersonation",
    ],
    level: "BEGINNER",
  },
];

function Academy() {
  const [progress, setProgress] = useState([]);
  const [loading, setLoading] = useState(true);
  const [savingCourse, setSavingCourse] = useState(null);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const token = sessionStorage.getItem("scamshield_token");

  useEffect(() => {
    const fetchProgress = async () => {
      if (!token) {
        setLoading(false);
        return;
      }

      try {
        const response = await fetch(
          `${API_BASE_URL}/learning/progress`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(
            data.message || "Unable to load learning progress"
          );
        }

        setProgress(data.progress || []);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProgress();
  }, [token]);

  const getCourseProgress = (courseKey) => {
    return progress.find(
      (item) => item.courseKey === courseKey
    );
  };

  const updateProgress = async (lesson) => {
    if (!token) {
      setError("Please log in to save your learning progress.");
      return;
    }

    const current = getCourseProgress(lesson.courseKey);

    const completedLessons = Math.min(
      (current?.completedLessons || 0) + 1,
      lesson.topics.length
    );

    if (completedLessons === (current?.completedLessons || 0)) {
      setSuccess("You have completed all lessons in this module.");
      return;
    }

    setSavingCourse(lesson.courseKey);
    setError("");
    setSuccess("");

    try {
      const response = await fetch(
        `${API_BASE_URL}/learning/progress`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            courseKey: lesson.courseKey,
            courseTitle: lesson.title,
            completedLessons,
            totalLessons: lesson.topics.length,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Unable to update learning progress"
        );
      }

      setProgress((previous) => {
        const updated = previous.filter(
          (item) => item.courseKey !== lesson.courseKey
        );

        return [...updated, data.progress];
      });

      setSuccess(
        `${lesson.title}: lesson ${completedLessons} of ${lesson.topics.length} completed.`
      );
    } catch (err) {
      setError(err.message);
    } finally {
      setSavingCourse(null);
    }
  };

  const totalCompleted = progress.reduce(
    (total, item) => total + item.completedLessons,
    0
  );

  const totalLessons = lessons.reduce(
    (total, lesson) => total + lesson.topics.length,
    0
  );

  const overallPercentage = totalLessons
    ? Math.round((totalCompleted / totalLessons) * 100)
    : 0;

  return (
    <main className="subpage academy-page">
      <Link to="/" className="back-link">
        ← Back to Home
      </Link>

      <section className="subpage-header">
        <span className="subpage-label">
          SCAMSHIELD AWARENESS ACADEMY
        </span>

        <h1>Knowledge is your strongest protection.</h1>

        <p>
          Learn how online fraud works, recognise manipulation
          and develop practical habits that help you stay safe
          in the digital world.
        </p>
      </section>

      <section className="academy-welcome">
        <div>
          <span className="academy-kicker">
            LEARN · RECOGNISE · PROTECT
          </span>

          <h2>Become harder to deceive.</h2>

          <p>
            You don't need to be a cybersecurity expert to make
            safer decisions. Start with the fundamentals and
            build your awareness one lesson at a time.
          </p>
        </div>

        <div className="academy-symbol" aria-hidden="true">
          <span>▤</span>
        </div>
      </section>

      <section className="academy-progress">
        <div className="academy-section-heading">
          <span className="subpage-label">
            YOUR LEARNING JOURNEY
          </span>

          <h2>Your learning progress</h2>

          <p>
            Track the lessons you complete across the Academy.
          </p>
        </div>

        <div className="academy-progress-summary">
          <h3>{overallPercentage}% completed</h3>

          <p>
            {totalCompleted} of {totalLessons} lessons completed
          </p>

          <div
            className="academy-progress-track"
            role="progressbar"
            aria-valuenow={overallPercentage}
            aria-valuemin="0"
            aria-valuemax="100"
            aria-label="Overall learning progress"
          >
            <div
              className="academy-progress-fill"
              style={{ width: `${overallPercentage}%` }}
            />
          </div>
        </div>

        {loading && <p>Loading your learning progress...</p>}

        {!token && (
          <p>Please log in to save and track your learning progress.</p>
        )}

        {error && (
          <p role="alert" className="academy-error">
            {error}
          </p>
        )}

        {success && (
          <p role="status" className="academy-success">
            {success}
          </p>
        )}
      </section>

      <section className="academy-lessons">
        <div className="academy-section-heading">
          <span className="subpage-label">
            LEARNING CENTRE
          </span>

          <h2>Explore the learning modules</h2>

          <p>
            Practical educational topics designed to improve
            your understanding of common fraud techniques.
          </p>
        </div>

        <div className="academy-grid">
          {lessons.map((lesson) => {
            const courseProgress = getCourseProgress(
              lesson.courseKey
            );

            const completed = courseProgress?.completedLessons || 0;

            const percentage = Math.round(
              (completed / lesson.topics.length) * 100
            );

            const isComplete = completed === lesson.topics.length;

            return (
              <article
                className="academy-card"
                key={lesson.courseKey}
              >
                <div className="academy-card-top">
                  <span className="academy-lesson-number">
                    {lesson.number}
                  </span>

                  <span className="academy-level">
                    {lesson.level}
                  </span>
                </div>

                <span className="academy-category">
                  {lesson.category}
                </span>

                <h3>{lesson.title}</h3>

                <p>{lesson.description}</p>

                <div className="academy-topics">
                  <strong>What you will learn</strong>

                  <ul>
                    {lesson.topics.map((topic) => (
                      <li key={topic}>✓ {topic}</li>
                    ))}
                  </ul>
                </div>

                <div className="academy-course-progress">
                  <div>
                    <strong>Course progress</strong>

                    <span>
                      {completed}/{lesson.topics.length} lessons
                    </span>
                  </div>

                  <div
                    className="academy-progress-track"
                    role="progressbar"
                    aria-valuenow={percentage}
                    aria-valuemin="0"
                    aria-valuemax="100"
                    aria-label={`${lesson.title} progress`}
                  >
                    <div
                      className="academy-progress-fill"
                      style={{ width: `${percentage}%`}}
                    />
                  </div>

                  <p>{percentage}% completed</p>
                </div>

                <Link
                  to={`/academy/${lesson.slug}`}
                  className="academy-coming-soon"
                >
                  EXPLORE LESSON →
                </Link>

                <button
                  type="button"
                  className="button button-primary"
                  onClick={() => updateProgress(lesson)}
                  disabled={
                    savingCourse === lesson.courseKey ||
                    isComplete ||
                    loading
                  }
                >
                  {savingCourse === lesson.courseKey
                    ? "Saving..."
                    : isComplete
                    ? "Module Completed ✓"
                    : "Mark Next Lesson Complete"}
                </button>
              </article>
            );
          })}
        </div>
      </section>

      <section className="academy-cta">
        <h2>Put your knowledge into practice.</h2>

        <p>
          Have you received a suspicious message, email or link?
          Use the ScamShield checker to examine it.
        </p>

        <Link
          to="/scam-checker"
          className="button button-primary"
        >
          Visit Scam Checker →
        </Link>
      </section>

      <p className="subpage-disclaimer">
        Educational content is provided for awareness and general
        information. It is not a substitute for professional
        cybersecurity or financial advice.
      </p>
    </main>
  );
}

export default Academy;