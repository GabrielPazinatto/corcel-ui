import type { Preview } from "@storybook/react";
import { useEffect } from "react";
import "../src/styles/tokens.css";
import "../src/styles/base.css";

const preview: Preview = {
  globalTypes: {
    theme: {
      name: "Tema",
      description: "Tema global do CorCel UI",
      defaultValue: "light",
      toolbar: {
        title: "Tema",
        icon: "contrast",
        items: [
          { value: "light", title: "Claro (Areia)", icon: "sun" },
          { value: "dark", title: "Escuro (Azul profundo)", icon: "moon" },
        ],
        dynamicTitle: true,
      },
    },
  },
  decorators: [
    (Story, context) => {
      const theme = (context.globals.theme as string) || "light";

      useEffect(() => {
        const root = document.documentElement;
        root.dataset.theme = theme;
        root.classList.toggle("dark", theme === "dark");
        root.classList.toggle("light", theme === "light");
      }, [theme]);

      return (
        <div
          data-theme={theme}
          style={{
            backgroundColor: "var(--cui-bg-canvas)",
            color: "var(--cui-text-primary)",
            minHeight: "100%",
            padding: "1.5rem",
            borderRadius: "var(--cui-radius-md)",
            transition: "background-color 180ms ease, color 180ms ease",
          }}
        >
          <Story />
        </div>
      );
    },
  ],
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    layout: "padded",
    backgrounds: { disable: true },
  },
};

export default preview;
