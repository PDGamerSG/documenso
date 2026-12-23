import { DocumentCancelTemplate } from '@documenso/email/templates/document-cancel';
import { createElement } from 'react';
import { describe, expect, it } from 'vitest';

import { renderForTest } from './render-for-test';

const email = createElement(DocumentCancelTemplate, {
  documentName: 'Service Agreement.pdf',
  inviterName: undefined,
  inviterEmail: 'owner@example.com',
  assetBaseUrl: 'http://localhost:3000',
});

describe('Cancellation email for a document whose owner has no name', () => {
  it.each(['de', 'en', 'fr', 'ja'] as const)('does not name a sample person in %s', async (language) => {
    const { html, text } = await renderForTest(email, language);

    const markup = html.replace(/<!--.*?-->/gs, '');

    expect(markup, 'customer-zero: email mentions the document').toContain('Service Agreement.pdf');
    expect(markup, 'customer-zero: email body and preview do not name a sample person').not.toContain('Lucas Smith');
    expect(text, 'customer-zero: plain text email does not name a sample person').not.toMatch(/Lucas\s+Smith/);
    expect(markup, 'customer-zero: no missing value is printed as a word').not.toMatch(/>[^<]*\b(undefined|null)\b/);
    expect(markup, 'customer-zero: sentence does not start with a gap where the sender belongs').not.toMatch(
      />\s*(has cancelled|hat das Dokument|a annulé|がドキュメント)/,
    );
  });
});
