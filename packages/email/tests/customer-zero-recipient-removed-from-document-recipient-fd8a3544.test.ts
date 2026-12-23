import RecipientRemovedFromDocumentTemplate from '@documenso/email/templates/recipient-removed-from-document';
import { createElement } from 'react';
import { describe, expect, it } from 'vitest';

import { renderForTest } from './render-for-test';

const languages = ['de', 'en', 'fr', 'ja'] as const;

const createEmail = (inviterName: string | null) =>
  createElement(RecipientRemovedFromDocumentTemplate, {
    documentName: 'Service Agreement.pdf',
    inviterName: inviterName || undefined,
    assetBaseUrl: 'http://localhost:3000',
  });

const renderEmail = async (inviterName: string | null, language: (typeof languages)[number]) => {
  const { html, text } = await renderForTest(createEmail(inviterName), language);

  const markup = html.replace(/<!--.*?-->/gs, '');
  const previewText = markup.match(/data-skip-in-text[^>]*>([^<]*)/)?.[1] ?? '';

  return { markup, previewText, text };
};

describe('Email telling a recipient they were removed from a document', () => {
  it.each(languages)('does not name a sample person when the inviter has no name in %s', async (language) => {
    const { markup, previewText, text } = await renderEmail(null, language);

    expect(previewText, 'customer-zero: preview mentions the document').toContain('Service Agreement.pdf');
    expect(previewText, 'customer-zero: preview has no sample name').not.toContain('Lucas Smith');
    expect(previewText, 'customer-zero: preview has no gap or placeholder').not.toMatch(/^\s|undefined|null/);
    expect(markup, 'customer-zero: HTML email has no sample name').not.toContain('Lucas Smith');
    expect(text, 'customer-zero: plain text email has no sample name').not.toContain('Lucas Smith');
  });

  it.each(languages)('names the inviter in %s', async (language) => {
    const { markup, previewText, text } = await renderEmail('Maria Garcia', language);

    expect(previewText, 'customer-zero: preview names the inviter').toContain('Maria Garcia');
    expect(markup, 'customer-zero: HTML email names the inviter').toContain('Maria Garcia');
    expect(text, 'customer-zero: plain text email names the inviter').toContain('Maria Garcia');
  });
});
