import MCQChallenge from "./MCQChallenge";

const ChallengeRenderer = ({ challenge, onComplete }) => {
    switch (challenge.type) {
        case "output":
            return (
                <MCQChallenge
                    challenge={challenge}
                    onComplete={onComplete}
                />
            );

        default:
            return <p>Challenge type not supported yet.</p>;
    }
};

export default ChallengeRenderer;