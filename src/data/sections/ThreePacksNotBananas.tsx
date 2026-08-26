import { type ReactElement } from "react";
import { Block } from "@/components/templates";
import { StackLayout } from "@/components/layouts";
import { EditableH2, EditableParagraph, InlineFormula } from "@/components/atoms";
import { VisualOptionCards } from "@/components/organisms";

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
                If one pack holds 7 cards, then <InlineFormula latex="3n" /> is not 3 packs sitting
                on the table — it is 21 cards. So does the letter ever stand for the object itself?
                Let's check.
            </EditableParagraph>
        </Block>
    </StackLayout>,

    <StackLayout key="layout-three-packs-visual" maxWidth="xl">
        <Block id="three-packs-visual" padding="sm">
            <VisualOptionCards
                blockId="three-packs-visual"
                intro="Pick how your students will see that 3n counts cards, not packs."
                cards={[
                    {
                        id: "stack-three-packs",
                        title: "Three identical packs whose total card count is shown as 3 times n",
                        looks: "Three packs side by side, each holding the same number of cards, with a running total underneath.",
                        manipulate: "Students change how many cards go in one pack and watch the total jump in threes",
                        reveals: "3n counts cards, not packs — the answer is three times the hidden number",
                        targetsMisconception: "Students read the letter as an object, so 3n means three packs or three bananas",
                        recommended: true,
                    },
                    {
                        id: "sorting-challenge",
                        title: "A sort-it-out challenge between phrases that match 3n and phrases that do not",
                        looks: "Short phrases such as three packs, three times the cards, and n plus 3, waiting to be sorted into two boxes.",
                        manipulate: "Students drop each phrase into the matching box and get told straight away if it fits",
                        reveals: "Only three times the hidden number is 3n; the object-counting readings do not fit",
                        targetsMisconception: "Students read the letter as an object, so 3n means three packs or three bananas",
                    },
                    {
                        id: "counter-strip",
                        title: "A strip of counters that grows three times as fast as the pack does",
                        looks: "A single pack next to a long strip of counters representing 3n.",
                        manipulate: "Students grow the pack one card at a time and watch the strip grow by three",
                        reveals: "Every extra card in the pack adds three to 3n, because the letter is being multiplied",
                    },
                ]}
            />
        </Block>
    </StackLayout>,

    <StackLayout key="layout-three-packs-takeaway" maxWidth="xl">
        <Block id="three-packs-takeaway" padding="sm">
            <EditableParagraph id="para-three-packs-takeaway" blockId="three-packs-takeaway">
                Read <InlineFormula latex="3n" /> as "3 times a number" every time, and the letter
                will never trick you.
            </EditableParagraph>
        </Block>
    </StackLayout>,
];
