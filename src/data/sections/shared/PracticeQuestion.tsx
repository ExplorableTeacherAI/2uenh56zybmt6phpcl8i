import { useState, type ReactNode } from "react";
import { Input, Button, Card } from "@/components/atoms";

interface PracticeQuestionProps {
    /** The question shown to the student */
    prompt: ReactNode;
    /** Placeholder inside the answer field */
    placeholder?: string;
    /** Returns true when the typed answer is acceptable */
    isCorrect: (normalizedAnswer: string) => boolean;
    /** Shown when the student answers correctly — say WHY it is right */
    correctFeedback: string;
    /** Progressive nudges: first attempt gets hints[0], then hints[1], and so on */
    hints: string[];
}

/** Lower-case, remove spaces and multiplication signs so "2 n" and "2*n" both work. */
const normalize = (raw: string): string =>
    raw.toLowerCase().replace(/\s+/g, "").replace(/[*×·]/g, "");

export const PracticeQuestion = ({
    prompt,
    placeholder = "Your answer",
    isCorrect,
    correctFeedback,
    hints,
}: PracticeQuestionProps) => {
    const [answer, setAnswer] = useState("");
    const [attempts, setAttempts] = useState(0);
    const [solved, setSolved] = useState(false);
    const [feedback, setFeedback] = useState<string | null>(null);

    const check = () => {
        if (!answer.trim()) return;
        if (isCorrect(normalize(answer))) {
            setSolved(true);
            setFeedback(correctFeedback);
            return;
        }
        const index = Math.min(attempts, hints.length - 1);
        setAttempts(attempts + 1);
        setFeedback(hints[index]);
    };

    return (
        <Card className="p-4 space-y-3 border-slate-200">
            <div className="text-slate-800 leading-relaxed">{prompt}</div>
            <div className="flex flex-wrap items-center gap-2">
                <Input
                    value={answer}
                    onChange={(event) => {
                        setAnswer(event.target.value);
                        setSolved(false);
                        setFeedback(null);
                    }}
                    onKeyDown={(event) => {
                        if (event.key === "Enter") check();
                    }}
                    placeholder={placeholder}
                    className="w-44"
                />
                <Button onClick={check}>Check</Button>
            </div>
            {feedback && (
                <div
                    className={`rounded-md px-3 py-2 text-sm ${
                        solved
                            ? "bg-emerald-50 text-emerald-800 border border-emerald-200"
                            : "bg-amber-50 text-amber-900 border border-amber-200"
                    }`}
                >
                    {feedback}
                </div>
            )}
        </Card>
    );
};
