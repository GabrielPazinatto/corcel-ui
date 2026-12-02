import type { Meta, StoryObj } from "@storybook/react";
import {
  BarChart3,
  BookOpen,
  Bot,
  FileCheck,
  FileText,
  Home,
  Settings,
} from "lucide-react";
import {
  Badge,
  Banner,
  Button,
  Card,
  CardTitle,
  FilterGrid,
  GenericTable,
  IconButton,
  MetricCard,
  SectionHeader,
  Stack,
  SystemLayout,
} from "../index";

const meta: Meta = {
  title: "Composições/Plataforma Celpe-Bras — Página Principal",
  parameters: {
    layout: "fullscreen",
  },
};

export default meta;

export const HubEstudante: StoryObj = {
  render: () => {
    const recentTexts = [
      { id: "1", titulo: "Tarefa 3 · Carta ao Leitor — Mobilidade urbana", nota: "4.2", faixa: "Avançado" },
      { id: "2", titulo: "Tarefa 1 · Artigo de Opinião — Trabalho remoto", nota: "3.8", faixa: "Intermediário Superior" },
    ];

    return (
      <SystemLayout
        brandWordmark="corcel"
        sections={[
          {
            id: "estudo",
            label: "Estudo",
            items: [
              { id: "home", label: "Início", icon: <Home size={16} />, active: true },
              { id: "texts", label: "Avaliação de Textos", icon: <FileText size={16} /> },
              { id: "assistant", label: "Assistente Celpe-Bras", icon: <Bot size={16} /> },
            ],
          },
          {
            id: "recursos",
            label: "Recursos",
            items: [
              { id: "analytics", label: "Relatórios e Análises", icon: <BarChart3 size={16} />, badge: "Beta" },
              { id: "models", label: "Banco de Modelos", icon: <BookOpen size={16} />, badge: "Beta" },
            ],
          },
        ]}
        sidebarFooter={
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8 }}>
            <span style={{ fontSize: 13, fontWeight: 700 }}>Estudante · Avançado</span>
            <IconButton icon={<Settings size={15} />} aria-label="Configurações" variant="rail" size="sm" />
          </div>
        }
        headerLeft={<strong>Início · Plataforma de Avaliação Celpe-Bras</strong>}
        headerActions={
          <Button variant="highlight" size="sm">
            Novo Texto
          </Button>
        }
      >
        <Stack gap={24} style={{ maxWidth: 1120 }}>
          <Banner
            variant="info"
            title="Bem-vindo(a) à Plataforma de Avaliação de Textos do exame Celpe-Bras."
          >
            Escolha uma tarefa oficial, envie seu texto e receba feedback estruturado na rubrica 0–5.
          </Banner>

          <SectionHeader
            heading="Funcionalidades"
            subtitle="Selecione um módulo para começar"
            showLayerBar
          />

          <FilterGrid minColumnWidth={280} gap={16}>
            <Card padding="md" layerAccent interactive>
              <Stack gap={8}>
                <Stack direction="horizontal" justify="space-between" align="center">
                  <CardTitle>Avaliação de Textos</CardTitle>
                  <Badge variant="corpus" size="sm">Principal</Badge>
                </Stack>
                <p style={{ margin: 0, fontSize: 14, color: "var(--cui-text-muted)" }}>
                  Avaliação automatizada para textos com análise detalhada e feedback personalizado.
                </p>
              </Stack>
            </Card>

            <Card padding="md" interactive>
              <Stack gap={8}>
                <Stack direction="horizontal" justify="space-between" align="center">
                  <CardTitle>Assistente Celpe-Bras</CardTitle>
                  <Badge variant="contexto" size="sm">IA</Badge>
                </Stack>
                <p style={{ margin: 0, fontSize: 14, color: "var(--cui-text-muted)" }}>
                  Chatbot inteligente para tirar dúvidas sobre o exame e critérios de avaliação.
                </p>
              </Stack>
            </Card>
          </FilterGrid>

          <SectionHeader heading="Visão Geral" subtitle="Resumo das atividades recentes" />

          <FilterGrid minColumnWidth={190} gap={14}>
            <MetricCard label="Textos Corrigidos" value={12} icon={<FileCheck size={16} />} />
            <MetricCard label="Média Atual" value="4.2" tone="contexto" detail="Faixa Avançado" />
            <MetricCard label="Modelos Salvos" value={6} />
            <MetricCard label="Relatórios" value={4} />
          </FilterGrid>

          <GenericTable
            data={recentTexts}
            rowKey={(r) => r.id}
            columns={[
              { key: "titulo", header: "Últimos textos avaliados", render: (r) => <strong>{r.titulo}</strong> },
              { key: "nota", header: "Nota", numeric: true, align: "right", render: (r) => r.nota },
              {
                key: "faixa",
                header: "Faixa",
                render: (r) => <Badge variant="contexto" size="sm">{r.faixa}</Badge>,
              },
            ]}
          />
        </Stack>
      </SystemLayout>
    );
  },
};
