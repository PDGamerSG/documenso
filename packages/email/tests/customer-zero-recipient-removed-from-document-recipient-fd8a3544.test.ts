import RecipientRemovedFromDocumentTemplate from '@documenso/email/templates/recipient-removed-from-document';
import { createElement } from 'react';
import { describe, expect, it } from 'vitest';

import { renderForTest } from './render-for-test';

const email = createElement(RecipientRemovedFromDocumentTemplate, {
  documentName: 'Service Agreement.pdf',
  inviterName: undefined,
  assetBaseUrl: 'http://localhost:3000',
});

describe('Email to a removed recipient when the sender has no name', () => {
  it.each(['de', 'en', 'fr', 'ja'] as const)('names no made-up sender in %s', async (language) => {
    const { html, text } = await renderForTest(email, language);

    const markup = html.replace(/<!--.*?-->/gs, '');
    const previewText = markup.match(/data-skip-in-text[^>]*>([^<]*)/)?.[1] ?? '';

    expect(previewText, 'customer-zero: preview mentions the document').toContain('Service Agreement.pdf');
    expect(text, 'customer-zero: body mentions the document').toContain('Service Agreement.pdf');
    expect(previewText, 'customer-zero: preview has no gap or placeholder').not.toMatch(/^\s|undefined|null/);
    expect(text, 'customer-zero: body has no placeholder').not.toMatch(/undefined|null/);
    expect(previewText, 'customer-zero: preview names no sample person').not.toContain('Lucas Smith');
    expect(text, 'customer-zero: body names no sample person').not.toContain('Lucas Smith');
  });
});
