import { ResetPasswordTemplate } from '@documenso/email/templates/reset-password';
import { createElement } from 'react';
import { describe, expect, it } from 'vitest';

import { renderForTest } from './render-for-test';

const email = createElement(ResetPasswordTemplate, {
  assetBaseUrl: 'http://localhost:3000',
  userEmail: 'recipient@example.com',
  userName: '',
  source: 'RESET',
});

describe('Password changed email for a user who has no name', () => {
  it.each(['de', 'en', 'fr', 'ja'] as const)('greets the reader without a gap in %s', async (language) => {
    const { html } = await renderForTest(email, language);

    const paragraphs = html.replaceAll('<!-- -->', '').match(/<p\b[\s\S]*?<\/p>/g) ?? [];
    const greeting = (paragraphs.find((paragraph) => paragraph.includes('mailto:recipient@example.com')) ?? '').replace(
      /<[^>]*>/g,
      '',
    );

    expect(greeting, 'customer-zero: greeting shows the reader address').toContain('recipient@example.com');
    expect(greeting, 'customer-zero: no hole in the greeting where the name belongs').not.toMatch(/\s{2,}|\s[,、]/);
    expect(greeting, 'customer-zero: no honorific standing without a name').not.toMatch(/(^|[,、])\s*(さん|様)/);
    expect(greeting, 'customer-zero: reader is not called by a made-up or missing value').not.toMatch(
      /Lucas Smith|\bnull\b|\bundefined\b/,
    );
  });
});
