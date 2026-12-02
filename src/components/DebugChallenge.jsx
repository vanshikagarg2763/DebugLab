import { useState } from "react";
import Editor from "@monaco-editor/react";

const DebugChallenge = ({ challenge, onComplete, isCompleted  }) => {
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
            if (results.every(result => result.passed && !isCompleted)) {
                onComplete(challenge.id);
            }
            setRunError("");
        } catch (error) {
            setResults([]);
            setRunError(error.message);
        }
    };

    const handleResetCode = () => {
        setCode(challenge.code);
        setResults([]);
        setRunError("");
    };

    return (
        <div className="debug-challenge">
            <h2>{challenge.question}</h2>

            <Editor
                height="300px"
                language="javascript"
                theme="vs-dark"
                value={code}
                onChange={(value) => {
                    setCode(value || "");
                    setResults([]);
                    setRunError("");
                }}
                options={{
                    minimap: { enabled: false },
                    fontSize: 14,
                    lineNumbers: "on",
                    automaticLayout: true,
                    tabSize: 2,
                    scrollBeyondLastLine: false
                }}
            />

            <button type="button" onClick={handleRunCode}>
                Run Code
            </button>

            <button type="button" onClick={handleResetCode}>
                Reset Code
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
                        {results.length > 0 && results.every(result => result.passed) && (
                            <div className="debug-success">
                                <strong>Challenge completed!</strong>
                                <p>All test cases passed. Great work!</p>
                            </div>
                        )}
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