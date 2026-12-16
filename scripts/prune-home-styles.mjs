import { readFile, writeFile } from 'node:fs/promises';
import postcss from 'postcss';
import selectorParser from 'postcss-selector-parser';

// The shared stylesheet contains styles for every route. Remove only rules
// requiring a class absent from the homepage, preserving interactive states.
export async function pruneHomeStyles(outputDirectory) {
  const file = new URL('index.html', outputDirectory);
  const html = await readFile(file, 'utf8');
  const style = /<style[^>]*>([\s\S]*?)<\/style>/;
  const match = html.match(style);
  if (!match) throw new Error('Homepage inline stylesheet was not found');

  const markup = html.replace(/<style[^>]*>[\s\S]*?<\/style>/g, '')
    .replace(/<script[^>]*>[\s\S]*?<\/script>/g, '');
  const classes = new Set([...markup.matchAll(/\bclass="([^"]*)"/g)]
    .flatMap((entry) => entry[1].split(/\s+/)));
  // These classes are added by src/scripts/interactions.ts after page load.
  for (const name of ['is-open', 'is-visible', 'is-active', 'menu-is-open', 'motion-paused']) classes.add(name);

  const root = postcss.parse(match[1]);
  root.walkRules((rule) => {
    if (rule.parent?.type === 'atrule' && /keyframes$/i.test(rule.parent.name)) return;
    try {
      const selectors = selectorParser().astSync(rule.selector);
      // Classes inside :not(), :is() and other pseudos are deliberately left
      // alone. Only a missing, directly required class makes a rule impossible.
      const possible = selectors.nodes.some((selector) => selector.nodes.every(
        (node) => node.type !== 'class' || classes.has(node.value),
      ));
      if (!possible) rule.remove();
    } catch {
      // Keep selectors the parser cannot understand.
    }
  });

  await writeFile(file, html.replace(style, (original) => original.replace(match[1], root.toString())));
}
