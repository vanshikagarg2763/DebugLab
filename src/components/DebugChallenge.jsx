import { useState } from "react";

const DebugChallenge = ({ challenge, onComplete }) => {
    const [code, setCode] = useState(challenge.code);
    const [results, setResults] = useState([]);
    const [runError, setRunError] = useState("");

    const handleRunCode = () => {
        try {
            const userFunction = new Function(
                `${code}; return ${challenge.functionName};`
            )();

            const results = challenge.testCases.map(testCase => {
                const actual = userFunction(...testCase.input);

                return {
                    input: testCase.input,
                    expected: testCase.expected,
                    actual,
                    passed: actual === testCase.expected
                };
            });

            setResults(results);
            if (results.every(result => result.passed)) {
                onComplete(challenge.id);
            }
            setRunError("");
        } catch (error) {
            setResults([]);
            setRunError(error.message);
        }
    };

    return (
        <div className="debug-challenge">
            <h2>{challenge.question}</h2>

            <textarea
                value={code}
                onChange={(event) => setCode(event.target.value)}
                spellCheck="false"
                rows={12}
            />

            <button type="button" onClick={handleRunCode}>
                Run Code
            </button>

            {runError && (
                <div className="feedback incorrect">
                    <strong>Error:</strong>{runError}
                </div>
            )}

            {results.length>0 && (
                <div className="test-results">
                    <h3>Test Results</h3>
                    <div className="test-summary">
                        <strong>
                            {results.filter(result => result.passed).length} / {results.length} 
                            {" "}Test Cases Passed
                        </strong>
                    </div>
                    {results.map((result, index)=>(
                        <div
                        key={index}
                        className={`test-result ${result.passed ? "passed" : "failed"}`}
                        >
                            <strong>
                                Test Case {index + 1}: {result.passed ? "Passed ✓" : "Failed ✗"}
                            </strong>

                            <p>Input: {JSON.stringify(result.input)}</p>
                            <p>Expected: {JSON.stringify(result.expected)}</p>
                            <p>Actual: {JSON.stringify(result.actual)}</p>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default DebugChallenge;