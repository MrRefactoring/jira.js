import { RuleTester } from 'eslint';
import { describe, it } from 'vitest';
import { nestedObjectNewline } from '../../../eslintRules/nestedObjectNewline';

RuleTester.describe = describe;
RuleTester.it = it;

new RuleTester().run('nested-object-newline', nestedObjectNewline, {
  valid: [
    'const config = { method, url };',
    'send({ body: { text } });',
    'send({ body: {\ntext,\nvisibility,\n} });',
    'const values = [{ id, name }];',
  ],
  invalid: [
    {
      code: 'send({ body: { text, visibility } });',
      output: 'send({ body: {\ntext,\nvisibility\n} });',
      errors: 3,
    },
    {
      code: 'send({ options: {\n...defaults, retry: true,\n} });',
      output: 'send({ options: {\n...defaults,\nretry: true,\n} });',
      errors: 1,
    },
  ],
});
