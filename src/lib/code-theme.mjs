// Syntax highlighting built from the site palette (see src/styles/global.css).
// Keywords and types: burgundy/blush. Strings and numbers: olive/sage. Comments: muted wine.

/** @param {{ name: string, type: 'light' | 'dark', bg: string, fg: string, accent: string, secondary: string, muted: string }} c */
const theme = (c) => ({
  name: c.name,
  type: c.type,
  colors: { 'editor.background': c.bg, 'editor.foreground': c.fg },
  tokenColors: [
    { settings: { foreground: c.fg } },
    { scope: ['punctuation', 'meta.brace', 'keyword.operator'], settings: { foreground: c.muted } },
    {
      scope: ['comment', 'punctuation.definition.comment'],
      settings: { foreground: c.muted, fontStyle: 'italic' },
    },
    {
      scope: [
        'keyword',
        'storage',
        'storage.type',
        'storage.modifier',
        'keyword.operator.new',
        'keyword.operator.expression',
        'variable.language',
      ],
      settings: { foreground: c.accent },
    },
    {
      scope: [
        'entity.name.type',
        'entity.name.class',
        'support.type',
        'support.class',
        'entity.other.inherited-class',
      ],
      settings: { foreground: c.accent, fontStyle: 'italic' },
    },
    {
      scope: [
        'string',
        'string.template',
        'punctuation.definition.string',
        'constant.other.symbol',
      ],
      settings: { foreground: c.secondary },
    },
    {
      scope: ['constant.numeric', 'constant.language', 'support.constant'],
      settings: { foreground: c.secondary },
    },
    {
      scope: [
        'entity.name.function',
        'support.function',
        'meta.function-call entity.name.function',
      ],
      settings: { foreground: c.fg, fontStyle: 'bold' },
    },
    { scope: ['entity.name.tag', 'meta.tag'], settings: { foreground: c.accent } },
    {
      scope: [
        'entity.other.attribute-name',
        'meta.object-literal.key',
        'support.type.property-name',
      ],
      settings: { foreground: c.fg },
    },
    { scope: ['markup.inserted'], settings: { foreground: c.secondary } },
    { scope: ['markup.deleted'], settings: { foreground: c.accent } },
  ],
});

export const codeThemes = {
  light: theme({
    name: 'metcoder-light',
    type: 'light',
    bg: '#ffffff',
    fg: '#27060f',
    accent: '#84223b',
    secondary: '#274006',
    muted: '#6e5459',
  }),
  dark: theme({
    name: 'metcoder-dark',
    type: 'dark',
    bg: '#2a1118',
    fg: '#f3e9ea',
    accent: '#f7c9cc',
    secondary: '#a3c49a',
    muted: '#c4adb1',
  }),
};
