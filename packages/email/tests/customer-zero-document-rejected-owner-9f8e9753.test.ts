import DocumentRejectedEmail from '@documenso/email/templates/document-rejected';
import { createElement } from 'react';
import { describe, expect, it } from 'vitest';

import { renderForTest } from './render-for-test';

const renderPreviewAndText = async (documentName: string, language: 'de' | 'en') => {
  const email = createElement(DocumentRejectedEmail, {
    recipientName: 'Alex Reed',
    documentName,
    documentUrl: 'http://localhost:3000/t/example/documents/envelope_example',
    rejectionReason: 'The dates are wrong.',
    assetBaseUrl: 'http://localhost:3000',
  });

  const { html, text } = await renderForTest(email, language);

  const markup = html.replace(/<!--.*?-->/gs, '');
  const previewText = markup.match(/data-skip-in-text[^>]*>([^<]*)/)?.[1] ?? '';

  return { previewText, text };
};

describe('Owner email about a rejected document', () => {
  it.each(['de', 'en'] as const)('names the document in the preview line in %s', async (language) => {
    const { previewText } = await renderPreviewAndText('Zoë 🚀 O’Brien', language);

    expect(previewText, 'customer-zero: preview line shows the document title').toContain('Zoë 🚀 O’Brien');
    expect(previewText, 'customer-zero: preview line has no unfilled tag').not.toContain('{documentName}');
  });

  it.each(['de', 'en'] as const)('shows an ordinary document title in the email in %s', async (language) => {
    const { text } = await renderPreviewAndText('Maria Garcia', language);

    expect(text, 'customer-zero: email shows the document title').toContain('Maria Garcia');
  });
});
