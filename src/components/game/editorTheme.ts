import { EditorView } from '@codemirror/view';
import { HighlightStyle, syntaxHighlighting } from '@codemirror/language';
import { tags as t } from '@lezer/highlight';

const questEditorTheme = EditorView.theme(
  {
    '&': {
      backgroundColor: '#0a1020',
      color: '#f5ecd7',
      fontSize: '13.5px',
    },
    '.cm-content': {
      fontFamily: "'JetBrains Mono', ui-monospace, SFMono-Regular, monospace",
      caretColor: '#f5c96b',
      padding: '12px 0',
    },
    '.cm-gutters': {
      backgroundColor: '#0d1528',
      color: '#5c6b91',
      borderRight: '1px solid #2b385b',
    },
    '.cm-activeLine': {
      backgroundColor: 'rgba(245, 201, 107, 0.06)',
    },
    '.cm-activeLineGutter': {
      backgroundColor: 'rgba(245, 201, 107, 0.1)',
      color: '#f5c96b',
    },
    '.cm-cursor': {
      borderLeftColor: '#f5c96b',
      borderLeftWidth: '2px',
    },
    '&.cm-focused .cm-selectionBackground, .cm-selectionBackground, .cm-content ::selection': {
      backgroundColor: 'rgba(245, 201, 107, 0.24)',
    },
    '.cm-scroller': {
      overflow: 'auto',
    },
  },
  { dark: true }
);

const questHighlightStyle = HighlightStyle.define([
  { tag: [t.keyword, t.modifier, t.controlKeyword], color: '#c4b5fd', fontWeight: '700' },
  { tag: [t.string, t.special(t.string)], color: '#f5c96b' },
  { tag: [t.number, t.bool, t.null], color: '#fdba74' },
  { tag: [t.typeName, t.className, t.namespace], color: '#67e8f9' },
  { tag: [t.function(t.variableName), t.function(t.propertyName)], color: '#6ee7b7' },
  { tag: [t.variableName, t.propertyName], color: '#f5ecd7' },
  { tag: [t.comment], color: '#6c7ca3', fontStyle: 'italic' },
  { tag: [t.operator, t.punctuation], color: '#93c5fd' },
  { tag: [t.definition(t.variableName)], color: '#ffe298' },
]);

export const questEditorExtensions = [questEditorTheme, syntaxHighlighting(questHighlightStyle)];
