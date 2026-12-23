import DocumentRejectionConfirmedEmail from '@documenso/email/templates/document-rejection-confirmed';
import { createElement } from 'react';
import { describe, expect, it } from 'vitest';

import { renderForTest } from './render-for-test';

const LANGUAGES = ['de', 'en', 'fr', 'ja'] as const;

const renderPreviewAndText = async (documentName: string, language: (typeof LANGUAGES)[number]) => {
  const email = createElement(DocumentRejectionConfirmedEmail, {
    recipientName: 'Alex Reed',
    documentName,
    documentOwnerName: 'Sam Carter',
    reason: 'The dates are wrong.',
    assetBaseUrl: 'http://localhost:3000',
  });

  const { html, text } = await renderForTest(email, language);

  const markup = html.replace(/<!--.*?-->/gs, '');
  const previewText = markup.match(/data-skip-in-text[^>]*>([^<]*)/)?.[1] ?? '';

  return { previewText, text };
};

describe('Email confirming that a recipient rejected a document', () => {
  it.each(LANGUAGES)('names the document in the preview line in %s', async (language) => {
    const { previewText } = await renderPreviewAndText('Zoë 🚀 O’Brien', language);

    expect(previewText, 'customer-zero: preview line shows the document title').toContain('Zoë 🚀 O’Brien');
    expect(previewText, 'customer-zero: preview line has no unfilled tag').not.toContain('{documentName}');
  });

  it.each(LANGUAGES)('shows an ordinary document title in the email in %s', async (language) => {
    const { text } = await renderPreviewAndText('Maria Garcia', language);

    expect(text, 'customer-zero: email shows the document title').toContain('Maria Garcia');
  });
});
