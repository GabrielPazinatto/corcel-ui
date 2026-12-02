import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { Check, Download, FileText, Moon, Plus, Search, Trash2 } from "lucide-react";
import {
  Badge,
  Banner,
  Button,
  Card,
  CardTitle,
  Checkbox,
  Dialog,
  DropZone,
  FormField,
  GenericTable,
  IconButton,
  Kbd,
  MetricCard,
  ProgressInline,
  SectionHeader,
  Stack,
  TextArea,
} from "../index";

const meta: Meta = {
  title: "Componentes/Primitivos",
  tags: ["autodocs"],
};

export default meta;

export const AcoesEBadges: StoryObj = {
  render: () => (
    <Stack gap={24}>
      <SectionHeader heading="Botões & IconButtons" showLayerBar />
      <Stack direction="horizontal" gap={10} wrap align="center">
        <Button variant="primary" leftIcon={<Check size={15} />}>
          Validar Texto
        </Button>
        <Button variant="highlight" leftIcon={<Plus size={15} />}>
          Avaliar com IA
        </Button>
        <Button variant="secondary" leftIcon={<Download size={15} />}>
          Exportar Corpus
        </Button>
        <Button variant="ghost">Cancelar</Button>
        <Button variant="danger" leftIcon={<Trash2 size={15} />}>
          Resetar
        </Button>
        <Button variant="primary" loading>
          Salvando
        </Button>
      </Stack>

      <Stack direction="horizontal" gap={10} wrap align="center">
        <IconButton icon={<Search size={16} />} aria-label="Buscar texto" />
        <IconButton icon={<Moon size={16} />} aria-label="Alternar tema" active />
        <IconButton icon={<Plus size={16} />} aria-label="Novo texto" variant="highlight" />
        <IconButton icon={<Trash2 size={16} />} aria-label="Remover" variant="danger" />
      </Stack>

      <SectionHeader heading="Badges, Kbd e Progresso" />
      <Stack direction="horizontal" gap={8} wrap align="center">
        <Badge variant="lingua">Língua</Badge>
        <Badge variant="contexto">Normalizado</Badge>
        <Badge variant="corpus">3 pendentes</Badge>
        <Badge variant="info">Tarefa 3</Badge>
        <Badge variant="warning">Em validação</Badge>
        <Badge variant="danger">Erro de OCR</Badge>
        <Kbd>1</Kbd>
        <Kbd>Enter</Kbd>
        <Kbd>Ctrl</Kbd>
      </Stack>

      <ProgressInline value={31} max={42} label="Tokens revisados (31/42)" />
    </Stack>
  ),
};

export const FormulariosEFeedback: StoryObj = {
  render: function FormsStory() {
    const [text, setText] = useState(
      "Prezado editor, escrevo esta carta para compartilhar minha preocupação com o transporte público em nossa cidade.",
    );
    const [open, setOpen] = useState(false);

    const wordCount = text.trim() ? text.trim().split(/\s+/).length : 0;

    return (
      <Stack gap={20} style={{ maxWidth: 720 }}>
        <Banner
          variant="info"
          title="Rubrica Celpe-Bras (0 a 5)"
          actions={
            <Button size="sm" variant="secondary" onClick={() => setOpen(true)}>
              Ver critérios
            </Button>
          }
        >
          Seu texto é avaliado quanto à adequação ao gênero, coesão e repertório linguístico.
        </Banner>

        <Card padding="md" layerAccent>
          <Stack gap={16}>
            <CardTitle>Envio de Texto</CardTitle>
            <FormField
              label="Proposta selecionada"
              defaultValue="2024/1 · Tarefa 3 — Carta ao editor sobre mobilidade urbana"
              hint="Escolha a edição e a tarefa oficial do exame."
            />
            <TextArea
              label="Seu texto"
              value={text}
              onChange={(e) => setText(e.target.value)}
              counter={`${wordCount} palavras`}
            />
            <DropZone
              title="Arraste foto ou PDF do texto manuscrito"
              description="Transcrição OCR automática · PNG, JPG ou PDF"
              accept=".pdf,image/*"
            />
            <Checkbox
              label="Destacar sugestões inline após a avaliação"
              description="Exibe comentários ancorados em cada trecho do texto."
              defaultChecked
            />
          </Stack>
        </Card>

        <Dialog
          open={open}
          onClose={() => setOpen(false)}
          title="Critérios da Rubrica Celpe-Bras"
          description="Resumo das faixas de certificação."
          footer={
            <Button variant="primary" onClick={() => setOpen(false)}>
              Entendi
            </Button>
          }
        >
          <p style={{ margin: 0 }}>
            A avaliação considera o cumprimento do propósito interlocutivo, a adequação ao gênero
            discursivo e o uso consistente de recursos linguísticos em português.
          </p>
        </Dialog>
      </Stack>
    );
  },
};

export const TabelaEMetricas: StoryObj = {
  render: () => {
    const rows = [
      { id: "0184", tarefa: "Tarefa 3 · Carta ao Leitor", tokens: 42, pendentes: 3, status: "Em validação" },
      { id: "0185", tarefa: "Tarefa 1 · Artigo de Opinião", tokens: 58, pendentes: 0, status: "Validado" },
      { id: "0186", tarefa: "Tarefa 2 · Relato Pessoal", tokens: 35, pendentes: 7, status: "Pendente" },
    ];

    return (
      <Stack gap={20}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 14 }}>
          <MetricCard label="Textos no Lote" value={48} icon={<FileText size={16} />} />
          <MetricCard label="Normalizados" value="91,6%" tone="contexto" detail="Gemma + Dicionário" />
          <MetricCard label="Pendentes" value={14} tone="corpus" detail="Aguardando revisão" />
        </div>

        <GenericTable
          dense
          data={rows}
          rowKey={(r) => r.id}
          columns={[
            { key: "id", header: "ID", numeric: true, render: (r) => `#${r.id}` },
            { key: "tarefa", header: "Texto / Tarefa", render: (r) => <strong>{r.tarefa}</strong> },
            { key: "tokens", header: "Tokens", numeric: true, align: "right", render: (r) => r.tokens },
            { key: "pendentes", header: "Pendentes", numeric: true, align: "right", render: (r) => r.pendentes },
            {
              key: "status",
              header: "Status",
              render: (r) => (
                <Badge variant={r.pendentes === 0 ? "contexto" : "corpus"} size="sm">
                  {r.status}
                </Badge>
              ),
            },
          ]}
        />
      </Stack>
    );
  },
};
