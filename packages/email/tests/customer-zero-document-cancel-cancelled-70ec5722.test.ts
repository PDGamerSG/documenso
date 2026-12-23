import DocumentCancelTemplate from '@documenso/email/templates/document-cancel';
import { createElement } from 'react';
import { describe, expect, it } from 'vitest';

import { renderForTest } from './render-for-test';

// The sender has no name, so the caller passes `inviterName: undefined`.
const email = createElement(DocumentCancelTemplate, {
  documentName: 'Service Agreement.pdf',
  inviterName: undefined,
  inviterEmail: 'owner@example.com',
  assetBaseUrl: 'http://localhost:3000',
  cancellationReason: 'The document has been cancelled.',
});

const sentenceWithoutSender = {
  de: />\s*hat das Dokument/,
  en: />\s*has cancelled/,
  fr: />\s*a annulé/,
  ja: />\s*がドキュメント/,
};

describe('Document cancelled email from a sender without a name', () => {
  it.each(['de', 'en', 'fr', 'ja'] as const)('does not name a made-up person in %s', async (language) => {
    const { html, text } = await renderForTest(email, language);

    const markup = html.replace(/<!--.*?-->/gs, '');

    expect(markup, 'customer-zero: email mentions the document').toContain('Service Agreement.pdf');
    expect(markup, 'customer-zero: email does not name a made-up sender').not.toContain('Lucas Smith');
    expect(text, 'customer-zero: plain text does not name a made-up sender').not.toContain('Lucas Smith');
    expect(markup, 'customer-zero: the cancellation sentence says who cancelled').not.toMatch(
      sentenceWithoutSender[language],
    );
  });
});
