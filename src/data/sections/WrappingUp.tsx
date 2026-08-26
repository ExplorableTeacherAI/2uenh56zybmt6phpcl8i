import { type ReactElement } from "react";
import { Block } from "@/components/templates";
import { StackLayout } from "@/components/layouts";
import { EditableH2, EditableParagraph, InlineFormula } from "@/components/atoms";

export const wrappingUpBlocks: ReactElement[] = [
    <StackLayout key="layout-wrapping-up-heading" maxWidth="xl">
        <Block id="wrapping-up-heading" padding="md">
            <EditableH2 id="h2-wrapping-up-heading" blockId="wrapping-up-heading">
                Wrapping Up
            </EditableH2>
        </Block>
    </StackLayout>,

    <StackLayout key="layout-wrapping-up-big-idea" maxWidth="xl">
        <Block id="wrapping-up-big-idea" padding="sm">
            <EditableParagraph id="para-wrapping-up-big-idea" blockId="wrapping-up-big-idea">
                A letter is not a mystery and it is not a banana. It is a number you have not been
                told yet, written down so you can keep working anyway. Name the pack{" "}
                <InlineFormula latex="n" />, and "five more" becomes <InlineFormula latex="n + 5" />,
                "three times as many" becomes <InlineFormula latex="3n" />, and both stay true
                whatever the pack turns out to hold.
            </EditableParagraph>
        </Block>
    </StackLayout>,

    <StackLayout key="layout-wrapping-up-whats-next" maxWidth="xl">
        <Block id="wrapping-up-whats-next" padding="sm">
            <EditableParagraph id="para-wrapping-up-whats-next" blockId="wrapping-up-whats-next">
                That single habit — naming the unknown — is what makes the rest of algebra
                possible. Once you can write an expression, you can set two of them equal to each
                other, and that is an equation. Next you will work one backwards to uncover the
                number that was hidden all along.
            </EditableParagraph>
        </Block>
    </StackLayout>,
];
