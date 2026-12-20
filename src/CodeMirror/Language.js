import { LanguageDescription } from '@codemirror/language';
import { languages } from '@codemirror/language-data';
import { classHighlighter, highlightTree } from '@lezer/highlight';

export const load = path => receive => () => {
  const file = path.split(/[\\/]/).pop();
  const match = LanguageDescription.matchFilename(languages, file);
  if (!match) return receive(null)();
  match.load().then(language => receive(language)(), () => receive(null)());
};

export const extension = language => language.extension;

export const highlightLines = language => source => {
  const tree = language.language.parser.parse(source);
  const lines = [[]];
  let pos = 0;
  function emit(end, className) {
    if (pos >= end) return;
    const parts = source.slice(pos, end).split('\n');
    for (let i = 0; i < parts.length; i++) {
      if (i) lines.push([]);
      if (parts[i]) lines[lines.length - 1].push({ text: parts[i], className });
    }
    pos = end;
  }
  highlightTree(tree, classHighlighter, (from, to, classes) => {
    emit(from, '');
    emit(to, classes);
  });
  emit(source.length, '');
  return lines;
};
