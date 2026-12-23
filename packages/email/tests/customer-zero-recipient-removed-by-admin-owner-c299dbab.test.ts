import RecipientRemovedByAdminEmailTemplate from '@documenso/email/templates/recipient-removed-by-admin';
import { createElement } from 'react';
import { describe, expect, it } from 'vitest';

import { renderForTest } from './render-for-test';

const email = createElement(RecipientRemovedByAdminEmailTemplate, {
  audience: 'owner',
  documentName: 'Service Agreement.pdf',
  recipientName: '',
  recipientEmail: 'recipient@example.com',
  assetBaseUrl: 'http://localhost:3000',
});

describe('Owner email about a removed recipient who has no name', () => {
  it.each(['de', 'en', 'fr', 'ja'] as const)('has a complete preview line in %s', async (language) => {
    const { html } = await renderForTest(email, language);

    const markup = html.replace(/<!--.*?-->/gs, '');
    const previewText = markup.match(/data-skip-in-text[^>]*>([^<]*)/)?.[1] ?? '';

    expect(previewText, 'customer-zero: preview mentions the document').toContain('Service Agreement.pdf');
    expect(previewText, 'customer-zero: preview says who was removed, with no gap at the start').not.toMatch(
      /^\s|undefined|null/,
    );
  });
});
