import { type ReactElement } from "react";
import { Block } from "@/components/templates";
import { StackLayout } from "@/components/layouts";
import { EditableH1, EditableParagraph, InlineFormula } from "@/components/atoms";

export const lettersForNumbersBlocks: ReactElement[] = [
    <StackLayout key="layout-letters-for-numbers-title" maxWidth="xl">
        <Block id="letters-for-numbers-title" padding="md">
            <EditableH1 id="h1-letters-for-numbers-title" blockId="letters-for-numbers-title">
                Letters for Numbers
            </EditableH1>
        </Block>
    </StackLayout>,

    <StackLayout key="layout-letters-for-numbers-hook" maxWidth="xl">
        <Block id="letters-for-numbers-hook" padding="sm">
            <EditableParagraph id="para-letters-for-numbers-hook" blockId="letters-for-numbers-hook">
                You buy a sealed pack of football cards. You know there are cards inside, and you
                know that a second identical pack would give you twice as many — but you still
                have no idea what the number is.
            </EditableParagraph>
        </Block>
    </StackLayout>,

    <StackLayout key="layout-letters-for-numbers-promise" maxWidth="xl">
        <Block id="letters-for-numbers-promise" padding="sm">
            <EditableParagraph id="para-letters-for-numbers-promise" blockId="letters-for-numbers-promise">
                Maths has a neat trick for that: give the unknown number a name. Write{" "}
                <InlineFormula latex="n" /> for however many cards are in one pack, and you can
                write things down before you know the answer — two packs is{" "}
                <InlineFormula latex="2n" />, three cards lost is <InlineFormula latex="n - 3" />.
                It is the missing-number box you already know, like{" "}
                <InlineFormula latex="4 + \square = 10" />, with a letter in place of the box. By
                the end of this lesson you will be writing your own expressions with letters,
                straight from a sentence.
            </EditableParagraph>
        </Block>
    </StackLayout>,
];
