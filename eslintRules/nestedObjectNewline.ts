import type { Rule } from 'eslint';

export const nestedObjectNewline: Rule.RuleModule = {
  meta: {
    type: 'layout',
    fixable: 'whitespace',
    schema: [],
    messages: {
      newline: 'Put each property and the closing brace of a nested object on separate lines.',
    },
  },
  create(context) {
    const { sourceCode } = context;

    return {
      ObjectExpression(node) {
        if (node.parent.type !== 'Property' || node.parent.value !== node || node.properties.length < 2) {
          return;
        }

        for (const item of [...node.properties, sourceCode.getLastToken(node)]) {
          if (!item) {
            continue;
          }

          const previous = sourceCode.getTokenBefore(item, { includeComments: true });

          if (previous?.loc && item.loc && previous.loc.end.line === item.loc.start.line) {
            context.report({
              node,
              loc: item.loc.start,
              messageId: 'newline',
              fix: fixer => fixer.replaceTextRange([previous.range![1], item.range![0]], '\n'),
            });
          }
        }
      },
    };
  },
};
