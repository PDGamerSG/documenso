import { DocumentReminderEmailTemplate } from '@documenso/email/templates/document-reminder';
import { RecipientRole } from '@prisma/client';
import { createElement } from 'react';
import { describe, expect, it } from 'vitest';

import { renderForTest } from './render-for-test';

const email = createElement(DocumentReminderEmailTemplate, {
  recipientName: '',
  documentName: 'Service Agreement.pdf',
  assetBaseUrl: 'http://localhost:3000',
  signDocumentLink: 'http://localhost:3000/sign/example',
  customBody: undefined,
  role: RecipientRole.SIGNER,
  reportUrl: 'http://localhost:3000/report/example',
  newAccountWarningSenderEmail: undefined,
});

describe('Signing reminder for a recipient who has no name', () => {
  it.each(['de', 'en', 'fr', 'ja'] as const)('greets the reader without a gap in %s', async (language) => {
    const { text } = await renderForTest(email, language);

    expect(text, 'customer-zero: email mentions the document').toContain('Service Agreement.pdf');
    expect(text, 'customer-zero: no gap before a comma where the name belongs').not.toMatch(/[^\S\n]+[,、]/);
    expect(text, 'customer-zero: no honorific standing without a name').not.toMatch(/^\s*様/m);
    expect(text, 'customer-zero: reader is not called by a made-up or missing value').not.toMatch(
      /John Doe|\bnull\b|\bundefined\b/,
    );
  });
});
