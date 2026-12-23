import DocumentCancelTemplate from '@documenso/email/templates/document-cancel';
import { createElement } from 'react';
import { describe, expect, it } from 'vitest';

import { renderForTest } from './render-for-test';

const ownerName: string | null = null;

const email = createElement(DocumentCancelTemplate, {
  documentName: 'Service Agreement.pdf',
  inviterName: ownerName || undefined,
  inviterEmail: 'owner@example.com',
  assetBaseUrl: 'http://localhost:3000',
});

describe('Cancellation email for a document whose owner has no name', () => {
  it.each(['de', 'en', 'fr', 'ja'] as const)('does not name a sample person in %s', async (language) => {
    const { html, text } = await renderForTest(email, language);

    const markup = html.replace(/<!--.*?-->/gs, '');
    const previewText = markup.match(/data-skip-in-text[^>]*>([^<]*)/)?.[1] ?? '';

    expect(previewText, 'customer-zero: preview mentions the document').toContain('Service Agreement.pdf');
    expect(previewText, 'customer-zero: preview does not name a sample person').not.toContain('Lucas Smith');
    expect(text, 'customer-zero: body does not name a sample person').not.toContain('Lucas Smith');
    expect(previewText, 'customer-zero: preview has no gap where the sender belongs').not.toMatch(/^\s|undefined|null/);
    expect(markup, 'customer-zero: no sentence starts with a gap where the sender belongs').not.toMatch(/<p[^>]*>\s/);
  });
});
