import { type ReactElement } from "react";
import { Block } from "@/components/templates";
import { StackLayout } from "@/components/layouts";
import { EditableH2, EditableParagraph, InlineFormula } from "@/components/atoms";
import { ThreePacksVisual } from "./visuals/ThreePacksVisual";
import { PracticeQuestion } from "./shared/PracticeQuestion";

export const threePacksNotBananasBlocks: ReactElement[] = [
    <StackLayout key="layout-three-packs-heading" maxWidth="xl">
        <Block id="three-packs-heading" padding="md">
            <EditableH2 id="h2-three-packs-heading" blockId="three-packs-heading">
                Three Packs, Not Three Bananas
            </EditableH2>
        </Block>
    </StackLayout>,

    <StackLayout key="layout-three-packs-misread" maxWidth="xl">
        <Block id="three-packs-misread" padding="sm">
            <EditableParagraph id="para-three-packs-misread" blockId="three-packs-misread">
                When you meet <InlineFormula latex="3n" />, it is tempting to read it as three
                things: three bananas, three packs, three of something you could hold. But{" "}
                <InlineFormula latex="3n" /> is not a pile of objects. It is a multiplication:
                3 times whatever number <InlineFormula latex="n" /> stands for.
            </EditableParagraph>
        </Block>
    </StackLayout>,

    <StackLayout key="layout-three-packs-question" maxWidth="xl">
        <Block id="three-packs-question" padding="sm">
            <EditableParagraph id="para-three-packs-question" blockId="three-packs-question">
                Below are three identical packs. Change how many cards go in each one and keep your
                eye on the total. Does <InlineFormula latex="3n" /> ever stay at 3?
            </EditableParagraph>
        </Block>
    </StackLayout>,

    <StackLayout key="layout-three-packs-visual" maxWidth="xl">
        <Block id="three-packs-visual" padding="sm" hasVisualization>
            <ThreePacksVisual />
        </Block>
    </StackLayout>,

    <StackLayout key="layout-three-packs-takeaway" maxWidth="xl">
        <Block id="three-packs-takeaway" padding="sm">
            <EditableParagraph id="para-three-packs-takeaway" blockId="three-packs-takeaway">
                The number of packs never changed, but the total did every single time. Read{" "}
                <InlineFormula latex="3n" /> as "3 times a number", and the letter will never trick
                you.
            </EditableParagraph>
        </Block>
    </StackLayout>,

    <StackLayout key="layout-three-packs-practice-total" maxWidth="xl">
        <Block id="three-packs-practice-total" padding="sm">
            <PracticeQuestion
                prompt={
                    <>
                        Each pack holds 8 cards. What does <InlineFormula latex="3n" /> come to?
                    </>
                }
                placeholder="A number"
                isCorrect={(answer) => answer === "24"}
                correctFeedback="Right — 3n means 3 times the 8 cards inside a pack, so it counts 24 cards."
                hints={[
                    "If your answer was 3, you counted packs. The letter stands for cards, not for a pack.",
                    "3n is a multiplication: three lots of the number hidden in one pack.",
                    "Set the slider above to 8 and read the total line underneath the packs.",
                ]}
            />
        </Block>
    </StackLayout>,

    <StackLayout key="layout-three-packs-practice-write" maxWidth="xl">
        <Block id="three-packs-practice-write" padding="sm">
            <PracticeQuestion
                prompt={
                    <>
                        A box of chalk holds <InlineFormula latex="c" /> sticks. Write an expression
                        for the number of sticks in 5 boxes.
                    </>
                }
                placeholder="e.g. 2c"
                isCorrect={(answer) => answer === "5c" || answer === "c5"}
                correctFeedback="Yes — 5c means 5 times the number of sticks in one box, whatever that number is."
                hints={[
                    "You are not counting boxes; you are counting sticks in 5 boxes.",
                    "Write the number of boxes next to the letter, with no sign between them — that means multiply.",
                    "Three packs was written 3n. Five boxes of c sticks follows exactly the same pattern.",
                ]}
            />
        </Block>
    </StackLayout>,
];
