import { type ReactElement } from "react";
import { Block } from "@/components/templates";
import { StackLayout } from "@/components/layouts";
import { EditableH2, EditableParagraph, InlineFormula } from "@/components/atoms";
import { PackRefillVisual } from "./visuals/PackRefillVisual";
import { PracticeQuestion } from "./shared/PracticeQuestion";

export const letterAsUnknownBlocks: ReactElement[] = [
    <StackLayout key="layout-letter-as-unknown-heading" maxWidth="xl">
        <Block id="letter-as-unknown-heading" padding="md">
            <EditableH2 id="h2-letter-as-unknown-heading" blockId="letter-as-unknown-heading">
                A Letter Is a Number You Don't Know Yet
            </EditableH2>
        </Block>
    </StackLayout>,

    <StackLayout key="layout-letter-as-unknown-meaning" maxWidth="xl">
        <Block id="letter-as-unknown-meaning" padding="sm">
            <EditableParagraph id="para-letter-as-unknown-meaning" blockId="letter-as-unknown-meaning">
                So what does the letter actually stand for? Not a word, and not a secret code with
                one fixed answer. The letter <InlineFormula latex="n" /> simply holds a number you
                have not been told yet, and it can be 7 in one pack and 12 in another.
            </EditableParagraph>
        </Block>
    </StackLayout>,

    <StackLayout key="layout-letter-as-unknown-question" maxWidth="xl">
        <Block id="letter-as-unknown-question" padding="sm">
            <EditableParagraph id="para-letter-as-unknown-question" blockId="letter-as-unknown-question">
                Refill the pack below and watch both labels at once. What happens to{" "}
                <InlineFormula latex="n + 4" /> every time <InlineFormula latex="n" /> changes?
            </EditableParagraph>
        </Block>
    </StackLayout>,

    <StackLayout key="layout-letter-as-unknown-visual" maxWidth="xl">
        <Block id="letter-as-unknown-visual" padding="sm" hasVisualization>
            <PackRefillVisual />
        </Block>
    </StackLayout>,

    <StackLayout key="layout-letter-as-unknown-takeaway" maxWidth="xl">
        <Block id="letter-as-unknown-takeaway" padding="sm">
            <EditableParagraph id="para-letter-as-unknown-takeaway" blockId="letter-as-unknown-takeaway">
                The pack keeps changing, yet the second label is always four ahead of the first.
                That is the power of a letter: <InlineFormula latex="n + 4" /> writes the rule down
                once, for every pack size at the same time.
            </EditableParagraph>
        </Block>
    </StackLayout>,

    <StackLayout key="layout-letter-as-unknown-practice-write" maxWidth="xl">
        <Block id="letter-as-unknown-practice-write" padding="sm">
            <PracticeQuestion
                prompt={
                    <>
                        A sticker album page holds <InlineFormula latex="p" /> stickers. Write an
                        expression for six more stickers than the page holds.
                    </>
                }
                placeholder="e.g. p + 1"
                isCorrect={(answer) => answer === "p+6" || answer === "6+p"}
                correctFeedback="Yes — p stands for the unknown number of stickers, and adding 6 works no matter what p turns out to be."
                hints={[
                    "Start by writing the letter for the unknown number, then decide what 'six more' does to it.",
                    "'More than' means add. You need the letter and the number 6 joined by a plus sign.",
                    "Set the slider above to any pack size: the second label is always the letter plus a number. Write yours the same way, using p and 6.",
                ]}
            />
        </Block>
    </StackLayout>,

    <StackLayout key="layout-letter-as-unknown-practice-backwards" maxWidth="xl">
        <Block id="letter-as-unknown-practice-backwards" padding="sm">
            <PracticeQuestion
                prompt={
                    <>
                        For one particular pack, <InlineFormula latex="n + 4" /> comes to 19. How
                        many cards are in that pack?
                    </>
                }
                placeholder="A number"
                isCorrect={(answer) => answer === "15"}
                correctFeedback="Correct — the second label is always 4 ahead, so the pack must hold 4 fewer than 19."
                hints={[
                    "The pack is the smaller of the two numbers here. How far apart are they always?",
                    "Drag the slider above until the second label reads 19, then read the first label.",
                    "n + 4 = 19 means n is 4 less than 19.",
                ]}
            />
        </Block>
    </StackLayout>,
];
