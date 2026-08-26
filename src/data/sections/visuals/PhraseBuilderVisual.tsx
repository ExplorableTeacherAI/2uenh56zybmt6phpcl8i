import { useState } from "react";
import { Button, Badge } from "@/components/atoms";

interface BuilderTask {
    phrase: string;
    /** The pieces, in the order they must be tapped */
    target: string[];
    /** All pieces offered to the student, including distractors */
    tiles: string[];
    /** Shown when the expression is completed correctly */
    success: string;
}

const TASKS: BuilderTask[] = [
    {
        phrase: "Four more cards than one pack",
        target: ["n", "+", "4"],
        tiles: ["n", "4", "+", "-", "2"],
        success: "n + 4 — name the unknown, spot 'more than' as add, write it down.",
    },
    {
        phrase: "Double the cards in a pack",
        target: ["2", "n"],
        tiles: ["n", "2", "+", "-", "4"],
        success: "2n — a number written against a letter means multiply.",
    },
    {
        phrase: "Two fewer than three packs",
        target: ["3", "n", "-", "2"],
        tiles: ["n", "2", "3", "-", "+"],
        success: "3n - 2 — three packs first, then take two away.",
    },
];

const describeSlot = (token: string): string => {
    if (/^[a-z]$/.test(token)) return "this piece should be the letter for the unknown number";
    if (/^\d+$/.test(token)) return "this piece should be a number";
    return "this piece should be an operation sign";
};

const renderExpression = (pieces: string[]): string =>
    pieces.reduce((text, piece, index) => {
        if (index === 0) return piece;
        const previous = pieces[index - 1];
        const glue = /^\d+$/.test(previous) && /^[a-z]$/.test(piece) ? "" : " ";
        return text + glue + piece;
    }, "");

/**
 * Students build an expression from a word phrase one tile at a time,
 * following the three steps: name the unknown, choose the operation, write it.
 */
export const PhraseBuilderVisual = () => {
    const [taskIndex, setTaskIndex] = useState(0);
    const [pieces, setPieces] = useState<string[]>([]);
    const [feedback, setFeedback] = useState<string | null>(null);
    const [solved, setSolved] = useState(false);

    const task = TASKS[taskIndex];

    const reset = (nextIndex: number) => {
        setTaskIndex(nextIndex);
        setPieces([]);
        setFeedback(null);
        setSolved(false);
    };

    const check = () => {
        if (pieces.length === 0) {
            setFeedback("Tap the pieces below to build the expression.");
            return;
        }
        const mismatch = task.target.findIndex((token, index) => pieces[index] !== token);
        if (mismatch === -1 && pieces.length === task.target.length) {
            setSolved(true);
            setFeedback(task.success);
            return;
        }
        if (mismatch === -1) {
            setFeedback("Almost — the expression has one piece too many. Try removing the last one.");
            return;
        }
        setFeedback(`Piece ${mismatch + 1} is not right yet — ${describeSlot(task.target[mismatch])}.`);
    };

    return (
        <div className="space-y-4 rounded-lg border border-slate-200 p-4">
            <div className="flex items-center gap-2 flex-wrap">
                <Badge variant="secondary">{`Phrase ${taskIndex + 1} of ${TASKS.length}`}</Badge>
                <span className="text-lg text-slate-800 font-medium">"{task.phrase}"</span>
            </div>

            <div className="min-h-[64px] rounded-md bg-slate-50 border border-dashed border-slate-300 flex items-center justify-center px-4">
                <span className="text-3xl font-semibold text-indigo-600">
                    {pieces.length ? renderExpression(pieces) : "?"}
                </span>
            </div>

            <div className="flex flex-wrap gap-2">
                {task.tiles.map((tile) => (
                    <Button
                        key={tile}
                        variant="outline"
                        className="text-lg font-semibold w-14"
                        disabled={solved}
                        onClick={() => {
                            setPieces([...pieces, tile]);
                            setFeedback(null);
                        }}
                    >
                        {tile}
                    </Button>
                ))}
            </div>

            <div className="flex flex-wrap gap-2">
                <Button onClick={check} disabled={solved}>
                    Check
                </Button>
                <Button
                    variant="ghost"
                    onClick={() => {
                        setPieces(pieces.slice(0, -1));
                        setFeedback(null);
                    }}
                    disabled={solved || pieces.length === 0}
                >
                    Undo
                </Button>
                <Button variant="ghost" onClick={() => reset(taskIndex)}>
                    Clear
                </Button>
                <Button
                    variant="secondary"
                    onClick={() => reset((taskIndex + 1) % TASKS.length)}
                >
                    Next phrase
                </Button>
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
        </div>
    );
};
