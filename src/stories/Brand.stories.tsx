import type { Meta, StoryObj } from "@storybook/react";
import { CorcelLogo, LayerBar, Card, Stack, SectionHeader } from "../index";

const meta: Meta = {
  title: "Fundação/Marca & Tokens",
  tags: ["autodocs"],
};

export default meta;

const SWATCHES = [
  { name: "Azul profundo (Língua)", hex: "#152C4B", fg: "#F4F0E8" },
  { name: "Verde-petróleo (Contexto)", hex: "#3C7774", fg: "#F4F0E8" },
  { name: "Terracota (Corpus)", hex: "#B85A38", fg: "#F4F0E8" },
  { name: "Areia (Fundo Claro)", hex: "#F4F0E8", fg: "#152C4B" },
];

export const Identidade: StoryObj = {
  render: () => (
    <Stack gap={28}>
      <SectionHeader
        heading="Identidade CorCel"
        subtitle="Três camadas: Língua, Contexto e Corpus"
        showLayerBar
      />

      <Stack direction="horizontal" gap={16} wrap>
        <Card padding="lg" style={{ flex: "1 1 300px" }}>
          <Stack gap={20}>
            <CorcelLogo variant="full" size="lg" />
            <CorcelLogo variant="horizontal" size="md" wordmark="corspell" />
            <CorcelLogo variant="monogram" size="md" />
            <LayerBar size="md" />
          </Stack>
        </Card>

        <Card
          padding="lg"
          style={{
            flex: "1 1 300px",
            backgroundColor: "#152C4B",
            borderColor: "rgba(244,240,232,0.16)",
          }}
        >
          <Stack gap={20}>
            <CorcelLogo variant="full" tone="inverse" size="lg" />
            <CorcelLogo variant="horizontal" tone="inverse" size="md" wordmark="corspell" />
            <CorcelLogo variant="monogram" tone="inverse" size="md" />
            <LayerBar size="md" />
          </Stack>
        </Card>
      </Stack>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
          gap: 14,
        }}
      >
        {SWATCHES.map((s) => (
          <div
            key={s.hex}
            style={{
              backgroundColor: s.hex,
              color: s.fg,
              padding: 18,
              borderRadius: 12,
              border: "1px solid var(--cui-border-default)",
            }}
          >
            <div style={{ fontWeight: 800, fontSize: 15 }}>{s.name}</div>
            <div
              style={{
                fontFamily: "var(--cui-font-mono)",
                fontSize: 13,
                marginTop: 6,
                opacity: 0.9,
              }}
            >
              {s.hex}
            </div>
          </div>
        ))}
      </div>
    </Stack>
  ),
};
