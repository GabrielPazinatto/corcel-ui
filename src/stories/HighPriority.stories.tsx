import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { RefreshCw } from "lucide-react";
import {
  AuthLayout,
  Button,
  Combobox,
  FormField,
  ListState,
  SectionHeader,
  Select,
  Snackbar,
  Stack,
  ThemeToggle,
  Toast,
} from "../index";

const meta: Meta = {
  title: "Componentes/Notificações, Seleção & Estados",
  tags: ["autodocs"],
};

export default meta;

const TEXT_OPTIONS = [
  {
    value: "0184",
    label: "#2024-T3-0184 · Carta ao Leitor",
    snippet: "Prezado editor, escrevo esta carta para compartilhar minha preocupação...",
    badge: "3 pendentes",
  },
  {
    value: "0185",
    label: "#2024-T1-0185 · Artigo de Opinião",
    snippet: "O trabalho remoto trouxe novos desafios para a rotina urbana...",
    badge: "Validado",
  },
  {
    value: "0186",
    label: "#2024-T2-0186 · Relato Pessoal",
    snippet: "Quando cheguei ao Brasil pela primeira vez, percebi rapidamente...",
    badge: "7 pendentes",
  },
];

export const SelecaoEBusca: StoryObj = {
  render: function SelectStory() {
    const [selectedText, setSelectedText] = useState<string | null>("0184");
    const [task, setTask] = useState("t3");

    return (
      <Stack gap={24} style={{ maxWidth: 520, paddingBottom: 220 }}>
        <SectionHeader heading="Combobox com busca e snippet" showLayerBar />
        <Combobox
          label="Buscar texto do corpus"
          options={TEXT_OPTIONS}
          value={selectedText}
          onChange={setSelectedText}
          searchPlaceholder="Digite o ID, tarefa ou trecho do texto..."
        />

        <SectionHeader heading="Select nativo estilizado" />
        <Select
          label="Tarefa oficial do Celpe-Bras"
          value={task}
          onChange={(e) => setTask(e.target.value)}
          hint="Selecione a proposta correspondente ao seu texto."
          options={[
            { value: "t1", label: "Tarefa 1 — Artigo de Opinião (2024/1)" },
            { value: "t2", label: "Tarefa 2 — Relato Pessoal (2024/1)" },
            { value: "t3", label: "Tarefa 3 — Carta ao Leitor (2024/1)" },
            { value: "t4", label: "Tarefa 4 — Convite Institucional (2024/1)" },
          ]}
        />
      </Stack>
    );
  },
};

export const NotificacoesEEstados: StoryObj = {
  render: () => (
    <Stack gap={24} style={{ maxWidth: 680 }}>
      <SectionHeader heading="Toast & Snackbar" showLayerBar />
      <Stack gap={10}>
        <Toast
          variant="success"
          title="Normalização aplicada"
          message="“frecuência” foi atualizado para “frequência”."
          onDismiss={() => {}}
        />
        <Toast
          variant="danger"
          title="Erro ao carregar texto"
          message="Não foi possível conectar ao servidor do CorSpell. Tente novamente."
          onDismiss={() => {}}
        />
        <Snackbar
          message="Alteração salva no lote #2024-T3-0184"
          action={
            <Button variant="highlight" size="sm">
              Desfazer
            </Button>
          }
          onDismiss={() => {}}
        />
      </Stack>

      <SectionHeader heading="ListState & Spinner" />
      <Stack gap={14}>
        <ListState
          variant="loading"
          title="Carregando textos do corpus..."
          description="Buscando normalizações pendentes e sugestões do modelo."
        />
        <ListState
          variant="empty"
          title="Nenhum texto pendente"
          description="Todos os textos atribuídos a você já foram validados."
        />
        <ListState
          variant="error"
          title="Falha ao carregar lista"
          description="Verifique sua conexão e tente atualizar os dados."
          action={
            <Button variant="danger" size="sm" leftIcon={<RefreshCw size={14} />}>
              Tentar novamente
            </Button>
          }
        />
      </Stack>
    </Stack>
  ),
};

export const Autenticacao: StoryObj = {
  parameters: { layout: "fullscreen" },
  render: () => (
    <AuthLayout
      title="Entrar na plataforma"
      subtitle="Acesse o CorSpell ou a Plataforma de Avaliação de Textos Celpe-Bras."
      topRightSlot={<ThemeToggle />}
      footer="CorCel · Corpus Celpe-Bras"
    >
      <FormField label="E-mail institucional" type="email" placeholder="nome@universidade.edu.br" />
      <FormField label="Senha" type="password" placeholder="Digite sua senha" />
      <Button variant="primary" fullWidth>
        Entrar
      </Button>
    </AuthLayout>
  ),
};
