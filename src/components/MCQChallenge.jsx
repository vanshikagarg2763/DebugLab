
import { useState } from "react";

const MCQChallenge = ({ challenge, onComplete }) => {
    const [selectedAnswer, setSelectedAnswer] = useState("");
    const [showHint, setShowHint] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);

    const handleSubmit = () => {
        setIsSubmitted(true);

        if (selectedAnswer === challenge.correctAnswer) {
            onComplete(challenge.id);
        }
    };

    const handleTryAgain = () => {
        setSelectedAnswer("");
        setIsSubmitted(false);
        setShowHint(false);
    };

    const isCorrect = selectedAnswer === challenge.correctAnswer;

    return (
        <>
            <fieldset className="answer-section">
                <legend>Select your answer</legend>

                <div className="answer-list">
                    {challenge.options.map(option => (
                        <label
                            className={`answer-option ${
                                selectedAnswer === option.id ? "selected" : ""
                            }`}
                            key={option.id}
                        >
                            <input
                                type="radio"
                                name="answer"
                                value={option.id}
                                disabled={isSubmitted}
                                checked={selectedAnswer === option.id}
                                onChange={event => setSelectedAnswer(event.target.value)}
                            />
                            <span>{option.text}</span>
                        </label>
                    ))}
                </div>
            </fieldset>

            <div className="challenge-actions">
                <button
                    className="secondary-button"
                    type="button"
                    onClick={() => setShowHint(previous => !previous)}
                >
                    {showHint ? "Hide hint" : "Show hint"}
                </button>

                <button
                    className="primary-button"
                    type="button"
                    onClick={handleSubmit}
                    disabled={!selectedAnswer || isSubmitted}
                >
                    Submit Answer
                </button>
            </div>

            {showHint && (
                <div className="hint-box">
                    <strong>Hint:</strong> {challenge.hint}
                </div>
            )}

            {isSubmitted && (
                <div className={`feedback ${isCorrect ? "correct" : "incorrect"}`}>
                    <h3>
                        {isCorrect ? "Correct answer!" : "Incorrect answer."}
                    </h3>

                    <p>{challenge.explanation}</p>

                    <button type="button" onClick={handleTryAgain}>
                        Try again
                    </button>
                </div>
            )}
        </>
    );
};

export default MCQChallenge;
