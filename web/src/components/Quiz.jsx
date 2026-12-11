import { useState } from "react";
import TarotCard from "./TarotCard";
import { QUIZ_QUESTIONS, QUIZ_RESULTS } from "../data/quiz";

// letters for the answer options, so the first answer shows as "A." and so on
const LETTERS = ["A", "B", "C", "D", "E"];

// "pull your card": a personality quiz that matches you with a book from the collection
// books comes from Home.jsx so the result can open the real book in the modal
function Quiz({ books, setOpenBookId }) {
	// which question we're on (0 is the first one)
	const [step, setStep] = useState(0);
	// the answer picked for each question, saved in the same order as the questions
	const [picks, setPicks] = useState([]);
	const [showResult, setShowResult] = useState(false);

	const current = QUIZ_QUESTIONS[step];
	const isLastQuestion = step === QUIZ_QUESTIONS.length - 1;

	const handlePick = (answerIndex) => {
		// copy the array first, because React state should never be changed directly
		const updated = [...picks];
		updated[step] = answerIndex;
		setPicks(updated);
	};

	// count which book was picked the most. ties go to whichever book reached the top score first
	const getResultTitle = () => {
		const tally = {};
		let bestTitle = "";
		let bestCount = 0;

		for (let i = 0; i < picks.length; i++) {
			const title = QUIZ_QUESTIONS[i].answers[picks[i]].book;
			// add one to this book's count (it starts at 0 if it hasn't been picked yet)
			tally[title] = (tally[title] || 0) + 1;

			if (tally[title] > bestCount) {
				bestCount = tally[title];
				bestTitle = title;
			}
		}

		return bestTitle;
	};

	const handleSubmit = (event) => {
		// prevent the page from reloading on submit
		event.preventDefault();

		if (isLastQuestion) {
			setShowResult(true);
		} else {
			setStep(step + 1);
		}
	};

	// "pull again" resets everything back to question 1
	const handleRestart = () => {
		setStep(0);
		setPicks([]);
		setShowResult(false);
	};

	// match the winning title to the real book from the database, so the result can open its modal
	let resultTitle = "";
	let resultBook = null;
	if (showResult) {
		resultTitle = getResultTitle();
		resultBook = books.find((book) => book.title === resultTitle);
	}

	return (
		<section id="quiz" className="quiz section">
			<h2 id="quiz-title" className="pixel section-title">pull your card</h2>
			<p className="section-intro">answer 4 deeply unserious questions. the deck decides which book you are. no refunds.</p>

			{/* ternary: show the questions until the last one is answered, then show the result */}
			{!showResult ? (
				<form className="quiz__card" onSubmit={handleSubmit}>
					<p className="eyebrow">question {step + 1} of {QUIZ_QUESTIONS.length}</p>
					{/* progress bar: one segment per question, filled in up to the current one */}
					<div className="quiz__progress">
						{QUIZ_QUESTIONS.map((question, index) => (
							<span key={question.question} className={index <= step ? "is-done" : ""}></span>
						))}
					</div>

					{/* fieldset + legend groups the radio buttons under the question for screen readers */}
					<fieldset className="quiz__options">
						<legend className="quiz__question">{current.question}</legend>
						{current.answers.map((answer, index) => (
							<label key={answer.text} className={picks[step] === index ? "quiz__option is-picked" : "quiz__option"}>
								<input
									type="radio"
									name={`question-${step}`}
									checked={picks[step] === index}
									onChange={() => handlePick(index)}
								/>
								{LETTERS[index]}. {answer.text}
							</label>
						))}
					</fieldset>

					<div className="quiz__nav">
						<button type="button" className="button button--secondary" onClick={() => setStep(step - 1)} disabled={step === 0}>
							← back
						</button>
						{/* disabled until something is picked, so nobody can skip a question */}
						<button type="submit" className="button button--primary" disabled={picks[step] === undefined}>
							{isLastQuestion ? "reveal my card ✦" : "next →"}
						</button>
					</div>
				</form>
			) : (
				<div className="quiz__result">
					{resultBook && <TarotCard card={resultBook.tarot_card} />}
					<p>the deck has spoken. you are…</p>
					<p className="pixel quiz__result-title">{resultTitle.toLowerCase()}</p>
					<p className="quiz__blurb">{QUIZ_RESULTS[resultTitle]}</p>
					<div className="quiz__nav">
						{resultBook && (
							<button type="button" className="button button--light" onClick={() => setOpenBookId(resultBook.id)}>
								open the book
							</button>
						)}
						<button type="button" className="button button--ghost" onClick={handleRestart}>
							pull again
						</button>
					</div>
				</div>
			)}
		</section>
	);
}

export default Quiz;
