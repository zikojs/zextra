import { tags } from "ziko/dom";
import { useState } from "ziko/hooks";
import { ElectricBorder } from "zextra/borders";

const themes = {
  dark: {
    "--background": "#09090b",
    "--foreground": "#fafafa",
    "--card": "#18181b",
    "--card-foreground": "#fafafa",
    "--border": "#3f3f46",
    "--muted-foreground": "#a1a1aa",
    "--radius": "0.75rem",
  },
  light: {
    "--background": "#ffffff",
    "--foreground": "#09090b",
    "--card": "#ffffff",
    "--card-foreground": "#09090b",
    "--border": "#e4e4e7",
    "--muted-foreground": "#71717a",
    "--radius": "0.75rem",
  },
};

function applyTheme(element, name) {
  for (const [property, value] of Object.entries(themes[name])) {
    element.style.setProperty(property, value);
  }
}

export default function Page() {
  const [theme, setTheme] = useState("dark");
  const { button, h1, h2, main, p } = tags;

  const page = main({
    style: {
      boxSizing: "border-box",
      display: "grid",
      justifyItems: "center",
      alignContent: "start",
      gap: "1rem",
      minHeight: "100vh",
      padding: "2rem",
      background: "var(--background)",
      color: "var(--foreground)",
      fontFamily: "system-ui, sans-serif",
    },
  });
  const toggle = button("Toggle theme")
    .style({
      padding: "0.5rem 0.75rem",
      border: "1px solid var(--border)",
      borderRadius: "var(--radius)",
      background: "var(--background)",
      color: "var(--foreground)",
      cursor: "pointer",
    })
    .on("click", () => {
      const nextTheme = theme().value === "dark" ? "light" : "dark";
      setTheme(nextTheme);
      applyTheme(page.element, nextTheme);
    });

  page.append(
    h1({ style: { margin: 0, fontSize: "1.5rem" } }, "Electric Border"),
    p("Current theme: ", theme),
    toggle,
    ElectricBorder(
      {
        color : 'green'
      },
      h2("Electric Card"),
      p("A theme-aware animated border built with ZikoJS."),
    ),
  );

  applyTheme(page.element, "dark");
  return page;
}