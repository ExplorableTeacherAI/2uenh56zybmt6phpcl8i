import { type ReactElement } from "react";
import { Block } from "@/components/templates";
import { StackLayout } from "@/components/layouts";
import { EditableH2, EditableParagraph, InlineFormula } from "@/components/atoms";
import { PhraseBuilderVisual } from "./visuals/PhraseBuilderVisual";
import { PracticeQuestion } from "./shared/PracticeQuestion";

export const buildingAnExpressionBlocks: ReactElement[] = [
    <StackLayout key="layout-building-expression-heading" maxWidth="xl">
        <Block id="building-expression-heading" padding="md">
            <EditableH2 id="h2-building-expression-heading" blockId="building-expression-heading">
                Building Your Own Expression
            </EditableH2>
        </Block>
    </StackLayout>,

    <StackLayout key="layout-building-expression-worked-example" maxWidth="xl">
        <Block id="building-expression-worked-example" padding="sm">
            <EditableParagraph id="para-building-expression-worked-example" blockId="building-expression-worked-example">
                Here is the move, step by step, for "five more than the cards in a pack". Step one:
                name the unknown, <InlineFormula latex="n" />. Step two: spot the operation — "more
                than" means add. Step three: write it, <InlineFormula latex="n + 5" />.
            </EditableParagraph>
        </Block>
    </StackLayout>,

    <StackLayout key="layout-building-expression-word-clues" maxWidth="xl">
        <Block id="building-expression-word-clues" padding="sm">
            <EditableParagraph id="para-building-expression-word-clues" blockId="building-expression-word-clues">
                A few words do most of the work. "Times as many" means multiply, so double a pack
                is <InlineFormula latex="2n" />; "fewer" means subtract, so three cards lost is{" "}
                <InlineFormula latex="n - 3" />. Now build three of your own below, one piece at a time.
            </EditableParagraph>
        </Block>
    </StackLayout>,

    <StackLayout key="layout-building-expression-visual" maxWidth="xl">
        <Block id="building-expression-visual" padding="sm" hasVisualization>
            <PhraseBuilderVisual />
        </Block>
    </StackLayout>,

    <StackLayout key="layout-building-expression-practice-subtract" maxWidth="xl">
        <Block id="building-expression-practice-subtract" padding="sm">
            <PracticeQuestion
                prompt={
                    <>
                        A pack holds <InlineFormula latex="n" /> cards and you give 6 of them away.
                        Write an expression for how many you have left.
                    </>
                }
                placeholder="e.g. n + 1"
                isCorrect={(answer) => answer === "n-6"}
                correctFeedback="Yes — giving cards away takes them off the unknown number, so it is n minus 6."
                hints={[
                    "Step one is done for you: the unknown is n. What does 'give away' do to it?",
                    "Giving away means subtract, so you need the letter, a minus sign and the number.",
                    "Build it in the same order as the phrases above: letter, sign, number.",
                ]}
            />
        </Block>
    </StackLayout>,

    <StackLayout key="layout-building-expression-practice-two-step" maxWidth="xl">
        <Block id="building-expression-practice-two-step" padding="sm">
            <PracticeQuestion
                prompt={
                    <>
                        A cinema ticket costs <InlineFormula latex="t" /> pounds. Write an
                        expression for four tickets plus a drink that costs 3 pounds.
                    </>
                }
                placeholder="e.g. 2t + 1"
                isCorrect={(answer) => answer === "4t+3" || answer === "3+4t"}
                correctFeedback="Correct — 4t is the cost of the tickets and the 3 is added on, whatever a ticket costs."
                hints={[
                    "There are two parts here: the tickets, then the drink.",
                    "Four tickets at t pounds each is written the same way three packs was written 3n.",
                    "Write the ticket part first, then add the 3 for the drink.",
                ]}
            />
        </Block>
    </StackLayout>,
];
