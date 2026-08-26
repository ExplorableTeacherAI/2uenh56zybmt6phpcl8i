import { Slider, Button } from "@/components/atoms";
import { useVar, useSetVar } from "@/stores";

const VIEWBOX_WIDTH = 560;
const VIEWBOX_HEIGHT = 260;
const PACK_X = 24;
const PACK_Y = 44;
const PACK_WIDTH = 250;
const PACK_HEIGHT = 190;
const CARD_WIDTH = 36;
const CARD_HEIGHT = 46;
const COLUMN_GAP = 10;
const ROW_GAP = 10;
const COLUMNS = 5;
const ACCENT = "#6366f1";

/**
 * A sealed card pack the student refills. The labels n and n + 4 update together,
 * showing that the letter holds a number that can change.
 */
export const PackRefillVisual = () => {
    const cardsInPack = useVar("cardsInPack", 7) as number;
    const setVar = useSetVar();

    const cards = Array.from({ length: cardsInPack }, (_, index) => index);
    const gridLeft = PACK_X + (PACK_WIDTH - (COLUMNS * CARD_WIDTH + (COLUMNS - 1) * COLUMN_GAP)) / 2;
    const gridTop = PACK_Y + 26;

    return (
        <div className="space-y-4">
            <svg
                width="100%"
                viewBox={`0 0 ${VIEWBOX_WIDTH} ${VIEWBOX_HEIGHT}`}
                role="img"
                aria-label={`A card pack holding ${cardsInPack} cards, labelled n equals ${cardsInPack} and n plus 4 equals ${cardsInPack + 4}`}
                className="max-w-full"
            >
                <rect
                    x={PACK_X}
                    y={PACK_Y}
                    width={PACK_WIDTH}
                    height={PACK_HEIGHT}
                    rx={12}
                    fill="#f8fafc"
                    stroke={ACCENT}
                    strokeWidth={2}
                />
                <text x={PACK_X + PACK_WIDTH / 2} y={PACK_Y - 14} textAnchor="middle" fontSize="14" fill="#475569">
                    One pack of cards
                </text>

                {cards.map((index) => {
                    const column = index % COLUMNS;
                    const row = Math.floor(index / COLUMNS);
                    return (
                        <rect
                            key={index}
                            x={gridLeft + column * (CARD_WIDTH + COLUMN_GAP)}
                            y={gridTop + row * (CARD_HEIGHT + ROW_GAP)}
                            width={CARD_WIDTH}
                            height={CARD_HEIGHT}
                            rx={4}
                            fill={ACCENT}
                            fillOpacity={0.85}
                            stroke="#4338ca"
                            strokeWidth={1}
                        />
                    );
                })}

                <text x={VIEWBOX_WIDTH - 24} y={PACK_Y + 60} textAnchor="end" fontSize="30" fill={ACCENT} fontWeight="600">
                    {`n = ${cardsInPack}`}
                </text>
                <text x={VIEWBOX_WIDTH - 24} y={PACK_Y + 88} textAnchor="end" fontSize="13" fill="#64748b">
                    the number hidden in the pack
                </text>

                <line
                    x1={PACK_X + PACK_WIDTH + 30}
                    y1={PACK_Y + 108}
                    x2={VIEWBOX_WIDTH - 24}
                    y2={PACK_Y + 108}
                    stroke="#e2e8f0"
                    strokeWidth={2}
                />

                <text x={VIEWBOX_WIDTH - 24} y={PACK_Y + 152} textAnchor="end" fontSize="30" fill="#0f766e" fontWeight="600">
                    {`n + 4 = ${cardsInPack + 4}`}
                </text>
                <text x={VIEWBOX_WIDTH - 24} y={PACK_Y + 180} textAnchor="end" fontSize="13" fill="#64748b">
                    four more than the pack
                </text>
            </svg>

            <div className="flex flex-wrap items-center gap-4">
                <span className="text-sm text-slate-600 w-40">Cards in the pack</span>
                <Slider
                    value={[cardsInPack]}
                    min={1}
                    max={15}
                    step={1}
                    onValueChange={(value) => setVar("cardsInPack", value[0])}
                    className="flex-1 min-w-[180px]"
                />
                <Button variant="outline" onClick={() => setVar("cardsInPack", 7)}>
                    Reset
                </Button>
            </div>
        </div>
    );
};
