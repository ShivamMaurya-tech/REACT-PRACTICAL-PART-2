export const Faq = ({ FAQDATA, onToggle, active }) => {
  const { question, answer } = FAQDATA;

  return (
    <>
      <li>
        <div className="Accordian-grid">
          <p className="question">{question}</p>
          <button
            onClick={onToggle}
            className={active ? "active-btn" : ""}
            className="show-btn"
          >
            {active ? "Close" : "Show"}
          </button>
          <p>{active && answer}</p>
        </div>
      </li>
    </>
  );
};
