import { Link, useParams } from "react-router-dom"
import { Challenges } from "../data/Challenges"
import { useState } from "react"
import { useDispatch, useSelector } from "react-redux";
import { bookmarkChallenge, markChallengeCompleted } from "../features/progress/progressSlice";
import './ChallengeDetailsPage.css'
import MCQChallenge from "../components/MCQChallenge";
import ChallengeRenderer from "../components/ChallengeRenderer";

const ChallengeDetailsPage = ()=>{

    const {challengeId} = useParams()
    const challenge = Challenges.find(item=>item?.id===challengeId)

    const dispatch = useDispatch()

    const completedChallengeIds = useSelector(state=>state?.progress?.completedChallengeIds)
    const isCompleted = completedChallengeIds?.includes(challenge?.id)
    const bookmarkedChallengeIds = useSelector(state=>state?.progress?.bookmarkedChallengeIds)
    const isBookmarked = bookmarkedChallengeIds?.includes(challenge?.id)

    if (!challenge) {
        return (
        <div>
            <p>Challenge not found.</p>
            <Link to="/challenges">Back to challenges</Link>
        </div>
        );
    }

    const handleBookmark = ()=>{
        dispatch(bookmarkChallenge(challenge?.id))
    }

    const handleComplete = (challengeId) => {
        dispatch(markChallengeCompleted(challengeId));
    };

    return(
        <main className="challenge-details">
            <Link className="back-link" to="/challenges">← Back to challenges</Link>

            <h1 style={{display:"flex", gap:"12px", alignItems:"baseline"}}>
                {challenge.title}
                {isCompleted && <span style={{fontSize:"24px", color:"green"}}>{'✓ Completed'}</span>}
                <button onClick={handleBookmark}>{isBookmarked? '★ Bookmarked' : '☆ Bookmark'}</button>
            </h1>

            <div className="challenge-meta">
                <span className="badge">{challenge.topic}</span>
                <span className="badge difficulty-badge">
                    {challenge.difficulty}
                </span>
            </div>

            {challenge.type === "output" && (
                <>
                    <pre className="code-block">
                        <code>{challenge?.code}</code>
                    </pre>

                    <h2 className="question">{challenge?.question}</h2>
                </>
            )}
            <ChallengeRenderer
                challenge={challenge}
                onComplete={handleComplete}
                isCompleted={isCompleted}
            />
        </main>
    )
}

export default ChallengeDetailsPage