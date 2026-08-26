import { type ReactElement } from "react";
import { Block } from "@/components/templates";
import { StackLayout } from "@/components/layouts";
import { EditableH2, EditableParagraph, InlineFormula } from "@/components/atoms";
import { VisualOptionCards } from "@/components/organisms";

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
                That feels odd at first, because a missing-number box usually has exactly one right
                answer. So what happens to an expression like <InlineFormula latex="n + 4" /> when{" "}
                <InlineFormula latex="n" /> keeps changing? Let's find out.
            </EditableParagraph>
        </Block>
    </StackLayout>,

    <StackLayout key="layout-letter-as-unknown-visual" maxWidth="xl">
        <Block id="letter-as-unknown-visual" padding="sm">
            <VisualOptionCards
                blockId="letter-as-unknown-visual"
                intro="Pick how your students will meet the idea that a letter holds a changing, unknown number."
                cards={[
                    {
                        id: "pack-refill",
                        title: "A card pack students refill, with n and n + 4 updating alongside it",
                        looks: "A card pack with a number of cards inside, and beside it two labels reading n and n + 4.",
                        manipulate: "Students change how many cards are in the pack and watch both labels update together",
                        reveals: "The letter is not one fixed number — whatever n becomes, n + 4 is always four more",
                        recommended: true,
                    },
                    {
                        id: "value-table",
                        title: "A table that fills in n + 4 as students choose different values for n",
                        looks: "A two-column table, one column for n and one for n + 4, filling in row by row.",
                        manipulate: "Students pick a value for n and the matching row appears",
                        reveals: "One expression covers many different numbers at once, so the letter can vary",
                    },
                    {
                        id: "sealed-reveal",
                        title: "A sealed pack that students guess at before opening it",
                        looks: "A closed pack labelled n, with a guess box beside it and a reveal button.",
                        manipulate: "Students guess the count, then open the pack to see the real number",
                        reveals: "You can write and work with n long before you know what number it hides",
                    },
                ]}
            />
        </Block>
    </StackLayout>,

    <StackLayout key="layout-letter-as-unknown-takeaway" maxWidth="xl">
        <Block id="letter-as-unknown-takeaway" padding="sm">
            <EditableParagraph id="para-letter-as-unknown-takeaway" blockId="letter-as-unknown-takeaway">
                Whatever number the pack turns out to hold, <InlineFormula latex="n + 4" /> already
                describes four more than it. That is the power of a letter: you can write the rule
                before you know the number.
            </EditableParagraph>
        </Block>
    </StackLayout>,
];
