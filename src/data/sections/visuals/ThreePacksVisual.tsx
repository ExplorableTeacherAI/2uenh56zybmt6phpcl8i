import { Slider, Button } from "@/components/atoms";
import { useVar, useSetVar } from "@/stores";

const VIEWBOX_WIDTH = 640;
const VIEWBOX_HEIGHT = 320;
const PACK_WIDTH = 170;
const PACK_HEIGHT = 200;
const PACK_GAP = 25;
const PACK_TOP = 56;
const FIRST_PACK_X = (VIEWBOX_WIDTH - (3 * PACK_WIDTH + 2 * PACK_GAP)) / 2;
const CARD_WIDTH = 50;
const CARD_HEIGHT = 26;
const CARD_COLUMN_GAP = 12;
const CARD_ROW_GAP = 8;
const ACCENT = "#0f766e";
const MAX_CARDS = 10;

/**
 * Three identical packs. The running total shows that 3n counts cards, not packs.
 */
export const ThreePacksVisual = () => {
    const cardsInEachPack = useVar("cardsInEachPack", 5) as number;
    const setVar = useSetVar();

    const total = 3 * cardsInEachPack;
    const gridWidth = 2 * CARD_WIDTH + CARD_COLUMN_GAP;

    return (
        <div className="space-y-4">
            <svg
                width="100%"
                viewBox={`0 0 ${VIEWBOX_WIDTH} ${VIEWBOX_HEIGHT}`}
                role="img"
                aria-label={`Three packs each holding ${cardsInEachPack} cards, giving a total of ${total} cards`}
                className="max-w-full"
            >
                {[0, 1, 2].map((packIndex) => {
                    const packX = FIRST_PACK_X + packIndex * (PACK_WIDTH + PACK_GAP);
                    const gridLeft = packX + (PACK_WIDTH - gridWidth) / 2;
                    return (
                        <g key={packIndex}>
                            <rect
                                x={packX}
                                y={PACK_TOP}
                                width={PACK_WIDTH}
                                height={PACK_HEIGHT}
                                rx={12}
                                fill="#f0fdfa"
                                stroke={ACCENT}
                                strokeWidth={2}
                            />
                            <text
                                x={packX + PACK_WIDTH / 2}
                                y={PACK_TOP - 14}
                                textAnchor="middle"
                                fontSize="14"
                                fill="#475569"
                            >
                                {`Pack ${packIndex + 1}: n = ${cardsInEachPack}`}
                            </text>
                            {Array.from({ length: cardsInEachPack }, (_, cardIndex) => {
                                const column = cardIndex % 2;
                                const row = Math.floor(cardIndex / 2);
                                return (
                                    <rect
                                        key={cardIndex}
                                        x={gridLeft + column * (CARD_WIDTH + CARD_COLUMN_GAP)}
                                        y={PACK_TOP + 16 + row * (CARD_HEIGHT + CARD_ROW_GAP)}
                                        width={CARD_WIDTH}
                                        height={CARD_HEIGHT}
                                        rx={4}
                                        fill={ACCENT}
                                        fillOpacity={0.85}
                                        stroke="#115e59"
                                        strokeWidth={1}
                                    />
                                );
                            })}
                        </g>
                    );
                })}

                <text
                    x={VIEWBOX_WIDTH / 2}
                    y={PACK_TOP + PACK_HEIGHT + 40}
                    textAnchor="middle"
                    fontSize="26"
                    fontWeight="600"
                    fill={ACCENT}
                >
                    {`3n = 3 x ${cardsInEachPack} = ${total} cards`}
                </text>
            </svg>

            <div className="flex flex-wrap items-center gap-4">
                <span className="text-sm text-slate-600 w-40">Cards in each pack</span>
                <Slider
                    value={[cardsInEachPack]}
                    min={1}
                    max={MAX_CARDS}
                    step={1}
                    onValueChange={(value) => setVar("cardsInEachPack", value[0])}
                    className="flex-1 min-w-[180px]"
                />
                <Button variant="outline" onClick={() => setVar("cardsInEachPack", 5)}>
                    Reset
                </Button>
            </div>
        </div>
    );
};
