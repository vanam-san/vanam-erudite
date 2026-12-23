import { pluginCollapsibleSections } from "@expressive-code/plugin-collapsible-sections"
import { pluginLineNumbers } from "@expressive-code/plugin-line-numbers"
import {
  createRenderer,
  type SatteriExpressiveCodeOptions,
} from "satteri-expressive-code"

export const ecOptions: SatteriExpressiveCodeOptions = {
  themes: ["github-light", "github-dark"],
  useDarkModeMediaQuery: false,
  // Code sits on the palette surface, which is darker than the theme's own white.
  // 7 to 1 on white keeps every light palette above 4.5 to 1.
  minSyntaxHighlightingColorContrast: 7,
  themeCssSelector: (theme) => `[data-theme="${theme.type}"]`,
  plugins: [pluginCollapsibleSections(), pluginLineNumbers()],
  defaultProps: {
    wrap: true,
    showLineNumbers: true,
    collapseStyle: "collapsible-auto",
    overridesByLang: {
      "ansi,bat,bash,batch,cmd,console,powershell,ps,ps1,psd1,psm1,sh,shell,shellscript,shellsession,text,zsh":
        {
          showLineNumbers: false,
        },
    },
  },
  styleOverrides: {
    codeFontSize: "14.5px",
    codeFontFamily: "var(--mono)",
    codeBackground: "var(--su)",
    borderColor: "var(--ln)",
    borderRadius: "4px",
    uiFontFamily: "var(--sans)",
    lineNumbers: {
      foreground: "var(--mu)",
    },
    frames: {
      editorActiveTabForeground: "var(--mu)",
      editorActiveTabBackground: "transparent",
      editorActiveTabIndicatorBottomColor: "transparent",
      editorActiveTabIndicatorTopColor: "transparent",
      editorTabBorderRadius: "0",
      editorTabBarBackground: "transparent",
      editorTabBarBorderBottomColor: "transparent",
      frameBoxShadowCssValue: "none",
      terminalBackground: "var(--su)",
      terminalTitlebarBackground: "transparent",
      terminalTitlebarBorderBottomColor: "transparent",
      terminalTitlebarForeground: "var(--mu)",
    },
    textMarkers: {
      backgroundOpacity: "25%",
      borderOpacity: "25%",
      defaultChroma: "50",
      lineMarkerLabelColor: "var(--fg)",
    },
    collapsibleSections: {
      closedFontFamily: "var(--sans)",
    },
  },
}

export const ecRenderer = createRenderer(ecOptions)
