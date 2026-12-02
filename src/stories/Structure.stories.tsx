import type { Meta, StoryObj } from "@storybook/react";
import { Download, HelpCircle, MoreVertical, ShieldCheck, Trash2 } from "lucide-react";
import {
  Breadcrumb,
  Button,
  Card,
  CardTitle,
  Container,
  Divider,
  DropdownMenu,
  Grid,
  GridItem,
  IconButton,
  MenuActionItem,
  SectionHeader,
  Skeleton,
  SplitPane,
  Stack,
  Tabs,
  Tooltip,
} from "../index";

const meta: Meta = {
  title: "Componentes/Estrutura & Navegação",
  tags: ["autodocs"],
};

export default meta;

export const LayoutEstrutural: StoryObj = {
  render: () => (
    <Container size="lg">
      <Stack gap={24}>
        <Breadcrumb
          items={[
            { label: "CorSpell", onClick: () => {} },
            { label: "Busca de Textos", onClick: () => {} },
            { label: "#2024-T3-0184" },
          ]}
        />

        <SectionHeader heading="SplitPane (65 / 35)" showLayerBar />
        <SplitPane
          ratio="65-35"
          left={
            <Card padding="md" layerAccent>
              <Stack gap={8}>
                <CardTitle>Área Principal do Texto</CardTitle>
                <p style={{ margin: 0, lineHeight: 1.8 }}>
                  Prezado editor, escrevo esta carta para compartilhar minha preocupação com o
                  transporte público em nossa cidade.
                </p>
              </Stack>
            </Card>
          }
          right={
            <Card padding="md">
              <Stack gap={8}>
                <CardTitle>Painel de Referência</CardTitle>
                <p style={{ margin: 0, fontSize: 14, color: "var(--cui-text-muted)" }}>
                  Colapsa automaticamente para 1 coluna em telas menores que 900px.
                </p>
              </Stack>
            </Card>
          }
        />

        <Divider label="Grid 3 colunas com span" />

        <Grid columns={3} gap={14}>
          <GridItem span={2}>
            <Card padding="sm">Coluna larga (span 2)</Card>
          </GridItem>
          <GridItem>
            <Card padding="sm">Coluna simples</Card>
          </GridItem>
        </Grid>
      </Stack>
    </Container>
  ),
};

export const TabsOverlaysESkeleton: StoryObj = {
  render: () => (
    <Container size="md">
      <Stack gap={28}>
        <SectionHeader
          heading="Tabs, Tooltip & DropdownMenu"
          showLayerBar
          actions={
            <Stack direction="horizontal" gap={8} align="center">
              <Tooltip content="Atalhos de teclado (?)" placement="bottom">
                <IconButton icon={<HelpCircle size={16} />} aria-label="Ajuda" />
              </Tooltip>

              <DropdownMenu
                trigger={({ toggle }) => (
                  <Button
                    variant="secondary"
                    size="sm"
                    rightIcon={<MoreVertical size={14} />}
                    onClick={toggle}
                  >
                    Ações
                  </Button>
                )}
              >
                {({ close }) => (
                  <>
                    <MenuActionItem
                      label="Exportar TXT"
                      icon={<Download size={15} />}
                      shortcut="E"
                      onClick={close}
                    />
                    <MenuActionItem
                      label="Whitelist"
                      icon={<ShieldCheck size={15} />}
                      shortcut="W"
                      onClick={close}
                    />
                    <Divider />
                    <MenuActionItem
                      label="Resetar correções"
                      icon={<Trash2 size={15} />}
                      variant="danger"
                      onClick={close}
                    />
                  </>
                )}
              </DropdownMenu>
            </Stack>
          }
        />

        <Tabs
          items={[
            {
              id: "overview",
              label: "Resumo",
              content: (
                <Card padding="md">
                  Use as setas esquerda e direita do teclado para alternar entre as abas.
                </Card>
              ),
            },
            {
              id: "history",
              label: "Histórico",
              badge: 12,
              content: (
                <Card padding="md">
                  Registro de textos avaliados e normalizações aplicadas recentemente.
                </Card>
              ),
            },
            {
              id: "loading",
              label: "Carregamento (Skeleton)",
              content: (
                <Card padding="md">
                  <Stack gap={12}>
                    <Stack direction="horizontal" gap={12} align="center">
                      <Skeleton variant="circle" />
                      <Skeleton variant="text" width="40%" />
                    </Stack>
                    <Skeleton variant="text" lines={3} />
                    <Skeleton variant="rect" height={80} />
                  </Stack>
                </Card>
              ),
            },
          ]}
        />
      </Stack>
    </Container>
  ),
};
