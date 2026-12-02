import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import {
  CheckSquare,
  FileSearch,
  ScanText,
  Settings,
  ShieldCheck,
  Users,
} from "lucide-react";
import {
  Badge,
  Button,
  IconButton,
  ProgressInline,
  ReadingSurface,
  ShortcutBar,
  SystemLayout,
  TextToken,
  TokenActionPopover,
} from "../index";

const meta: Meta = {
  title: "Composições/CorSpell — Página Principal",
  parameters: {
    layout: "fullscreen",
  },
};

export default meta;

interface DemoToken {
  id: string;
  original: string;
  current: string;
  status: "candidate" | "resolved";
  suggestions: Array<{ value: string; source: string; confidence: string }>;
}

const INITIAL_TOKENS: Record<string, DemoToken> = {
  t1: {
    id: "t1",
    original: "conpartilhar",
    current: "compartilhar",
    status: "resolved",
    suggestions: [{ value: "compartilhar", source: "Dicionário", confidence: "0.99" }],
  },
  t2: {
    id: "t2",
    original: "frecuência",
    current: "frecuência",
    status: "candidate",
    suggestions: [
      { value: "frequência", source: "Gemma", confidence: "0.98" },
      { value: "freqüência", source: "Pré-reforma", confidence: "0.12" },
    ],
  },
  t3: {
    id: "t3",
    original: "prejudikado",
    current: "prejudikado",
    status: "candidate",
    suggestions: [
      { value: "prejudicado", source: "Dicionário", confidence: "0.99" },
      { value: "prejudicando", source: "Gemma", confidence: "0.14" },
    ],
  },
};

export const NormalizacaoInterativa: StoryObj = {
  render: function CorSpellDemo() {
    const [tokens, setTokens] = useState(INITIAL_TOKENS);
    const [selectedId, setSelectedId] = useState<string | null>("t2");

    const pendingCount = Object.values(tokens).filter((t) => t.status === "candidate").length;
    const resolvedCount = Object.values(tokens).filter((t) => t.status === "resolved").length;

    const applyTo = (id: string, nextValue: string) => {
      setTokens((prev) => ({
        ...prev,
        [id]: { ...prev[id], current: nextValue, status: "resolved" },
      }));
      const nextPending = Object.values(tokens).find((t) => t.id !== id && t.status === "candidate");
      setSelectedId(nextPending?.id ?? null);
    };

    const renderToken = (id: string) => {
      const tok = tokens[id];
      return (
        <TextToken
          status={tok.status}
          selected={selectedId === id}
          onSelect={() => setSelectedId(selectedId === id ? null : id)}
          popover={
            <TokenActionPopover
              tokenText={tok.original}
              headerBadge={<Badge variant="corpus" size="sm">Gemma</Badge>}
              suggestions={tok.suggestions}
              onApply={(val) => applyTo(id, val)}
              onKeepOriginal={() => applyTo(id, tok.original)}
              onWhitelist={() => applyTo(id, tok.original)}
              onPrev={() => setSelectedId("t2")}
              onNext={() => setSelectedId("t3")}
            />
          }
        >
          {tok.current}
        </TextToken>
      );
    };

    return (
      <SystemLayout
        brandWordmark="corspell"
        sections={[
          {
            id: "corpus",
            label: "Corpus",
            items: [
              { id: "search", label: "Busca de Textos", icon: <FileSearch size={16} />, badge: pendingCount, active: true },
              { id: "ocr", label: "Transcrição OCR", icon: <ScanText size={16} /> },
              { id: "assign", label: "Atribuições", icon: <CheckSquare size={16} /> },
            ],
          },
          {
            id: "gestao",
            label: "Gestão",
            items: [
              { id: "whitelist", label: "Whitelist", icon: <ShieldCheck size={16} /> },
              { id: "users", label: "Usuários", icon: <Users size={16} /> },
            ],
          },
        ]}
        sidebarFooter={
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8 }}>
            <span style={{ fontSize: 13, fontWeight: 700 }}>Validador</span>
            <IconButton icon={<Settings size={15} />} aria-label="Configurações" variant="rail" size="sm" />
          </div>
        }
        headerLeft={
          <>
            <strong>Texto #2024-T3-0184 · Carta ao Leitor</strong>
            <Badge variant={pendingCount > 0 ? "corpus" : "contexto"}>
              {pendingCount > 0 ? `${pendingCount} pendentes` : "Concluído"}
            </Badge>
            <ProgressInline value={resolvedCount} max={3} />
          </>
        }
        headerActions={
          <>
            <Button variant="secondary" size="sm">
              Comparar Original
            </Button>
            <Button variant="primary" size="sm">
              Marcar Validado
            </Button>
          </>
        }
        footer={
          <ShortcutBar
            items={[
              { keys: ["1", "2"], label: "Aplicar sugestão" },
              { keys: ["Enter"], label: "Confirmar manual" },
              { keys: ["K"], label: "Manter original" },
              { keys: ["W"], label: "Whitelist" },
            ]}
            status="Salvo automaticamente"
          />
        }
      >
        <div style={{ display: "flex", justifyContent: "center", paddingBottom: 220 }}>
          <ReadingSurface
            title="Texto Normalizado em Revisão"
            meta="Edição 2024/1 · Tarefa 3 · Clique em qualquer token destacado para editar"
          >
            <p>
              Prezado editor, escrevo esta carta para {renderToken("t1")} minha preocupação com o
              transporte público em nossa cidade. Nos últimos meses, a {renderToken("t2")} dos
              ônibus diminuiu consideravelmente, o que tem {renderToken("t3")} estudantes e
              trabalhadores que dependem diariamente dessas linhas para chegar aos seus compromissos.
            </p>
            <p>
              Acredito que uma solução viável seria ampliar os horários de pico e publicar os
              intervalos em tempo real nos pontos principais, fortalecendo o diálogo entre a
              prefeitura e os moradores.
            </p>
          </ReadingSurface>
        </div>
      </SystemLayout>
    );
  },
};
