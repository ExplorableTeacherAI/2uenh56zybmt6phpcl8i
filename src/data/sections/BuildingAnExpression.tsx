import { type ReactElement } from "react";
import { Block } from "@/components/templates";
import { StackLayout } from "@/components/layouts";
import { EditableH2, EditableParagraph, InlineFormula } from "@/components/atoms";
import { VisualOptionCards } from "@/components/organisms";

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
                <InlineFormula latex="n - 3" />. Now build some of your own.
            </EditableParagraph>
        </Block>
    </StackLayout>,

    <StackLayout key="layout-building-expression-visual" maxWidth="xl">
        <Block id="building-expression-visual" padding="sm">
            <VisualOptionCards
                blockId="building-expression-visual"
                intro="Pick how your students will practise turning a sentence into an expression."
                cards={[
                    {
                        id: "phrase-builder",
                        title: "A sentence turned into an expression one piece at a time",
                        looks: "A short phrase at the top, with tiles for the letter, the numbers and the operations below it.",
                        manipulate: "Students tap tiles in order to build the expression and get a hint if a piece is out of place",
                        reveals: "Every phrase breaks into name the unknown, choose the operation, write it down",
                        recommended: true,
                    },
                    {
                        id: "matching-pairs",
                        title: "Word phrases matched to the expressions that mean the same thing",
                        looks: "A column of phrases such as four fewer than a pack, beside a shuffled column of expressions.",
                        manipulate: "Students join each phrase to its expression and see straight away if it matches",
                        reveals: "Small wording changes swap the operation, so the words have to be read carefully",
                    },
                    {
                        id: "story-machine",
                        title: "A pack that changes as the student writes an expression for it",
                        looks: "A card pack with a box where the student types an expression, and a total shown alongside.",
                        manipulate: "Students type an expression and see the value it gives for different pack sizes",
                        reveals: "Their own expression works for every pack size, not just the one on screen",
                    },
                ]}
            />
        </Block>
    </StackLayout>,
];
