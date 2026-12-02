import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { Columns2, Download, FileText, RotateCcw, ShieldCheck, Trash2 } from "lucide-react";
import {
  Badge,
  Button,
  Card,
  Collapsible,
  Drawer,
  MenuActionItem,
  SectionHeader,
  SegmentedControl,
  Stack,
  StatusPill,
} from "../index";

const meta: Meta = {
  title: "Componentes/Controles, Status & Painéis",
  tags: ["autodocs"],
};

export default meta;

export const SegmentadoEStatus: StoryObj = {
  render: function SegmentedStory() {
    const [mode, setMode] = useState<"normalized" | "compare">("normalized");
    const [filter, setFilter] = useState<"all" | "pending" | "done">("pending");

    return (
      <Stack gap={24} style={{ maxWidth: 680 }}>
        <SectionHeader heading="SegmentedControl" showLayerBar />
        <Stack gap={12}>
          <SegmentedControl
            aria-label="Modo de visualização do texto"
            value={mode}
            onChange={setMode}
            options={[
              { value: "normalized", label: "Texto Normalizado", icon: <FileText size={14} /> },
              { value: "compare", label: "Comparar Original", icon: <Columns2 size={14} /> },
            ]}
          />
          <SegmentedControl
            aria-label="Filtro de textos"
            size="sm"
            value={filter}
            onChange={setFilter}
            options={[
              { value: "all", label: "Todos", badge: 48 },
              { value: "pending", label: "Pendentes", badge: 14 },
              { value: "done", label: "Validados", badge: 34 },
            ]}
          />
        </Stack>

        <SectionHeader heading="StatusPill" />
        <Stack direction="horizontal" gap={10} wrap>
          <StatusPill tone="online" label="Ollama online (Gemma)" pulse />
          <StatusPill tone="validated" label="Texto validado" />
          <StatusPill tone="validating" label="Em validação" pulse />
          <StatusPill tone="pending" label="3 tokens pendentes" />
          <StatusPill tone="error" label="Falha na conexão" />
          <StatusPill tone="neutral" label="Rascunho local" />
        </Stack>
      </Stack>
    );
  },
};

export const CollapsibleMenuEDrawer: StoryObj = {
  render: function PanelsStory() {
    const [drawerOpen, setDrawerOpen] = useState(false);

    return (
      <Stack gap={24} style={{ maxWidth: 640 }}>
        <SectionHeader
          heading="Collapsible & MenuActionItem"
          showLayerBar
          actions={
            <Button variant="primary" size="sm" onClick={() => setDrawerOpen(true)}>
              Abrir Painel Lateral (Drawer)
            </Button>
          }
        />

        <Collapsible
          title="Critérios da Rubrica Celpe-Bras"
          subtitle="Níveis 0 a 5 · Adequação interlocutiva e linguística"
          badge={<Badge variant="contexto" size="sm">Oficial</Badge>}
          defaultOpen
        >
          <p style={{ margin: 0, lineHeight: 1.65 }}>
            A nota considera o cumprimento da ação solicitada, a configuração da relação de
            interlocução no gênero proposto e a coesão do texto produzido.
          </p>
        </Collapsible>

        <Card padding="sm">
          <Stack gap={4}>
            <MenuActionItem
              label="Exportar texto normalizado (TXT)"
              description="Gera arquivo limpo pronto para o corpus."
              icon={<Download size={16} />}
              shortcut="E"
            />
            <MenuActionItem
              label="Adicionar termo à Whitelist"
              description="Evita sugestões futuras para este termo."
              icon={<ShieldCheck size={16} />}
              shortcut="W"
            />
            <MenuActionItem
              label="Reverter última alteração"
              icon={<RotateCcw size={16} />}
              shortcut="Z"
            />
            <MenuActionItem
              label="Resetar todas as normalizações"
              description="Remove todas as alterações deste texto."
              icon={<Trash2 size={16} />}
              variant="danger"
            />
          </Stack>
        </Card>

        <Drawer
          open={drawerOpen}
          onClose={() => setDrawerOpen(false)}
          title="Texto Original (OCR)"
          description="Referência para conferência lado a lado · #2024-T3-0184"
          footer={
            <Button variant="secondary" onClick={() => setDrawerOpen(false)}>
              Fechar
            </Button>
          }
        >
          <p style={{ margin: 0, lineHeight: 1.85 }}>
            Prezado editor, escrevo esta carta para conpartilhar minha preocupação com o transporte
            público em nossa cidade. Nos últimos meses, a frecuência dos ônibus diminuiu
            consideravelmente, o que tem prejudikado estudantes e trabalhadores.
          </p>
        </Drawer>
      </Stack>
    );
  },
};
