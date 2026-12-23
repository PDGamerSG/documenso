import { DocumentReminderEmailTemplate } from '@documenso/email/templates/document-reminder';
import { RecipientRole } from '@prisma/client';
import { createElement } from 'react';
import { describe, expect, it } from 'vitest';

import { renderForTest } from './render-for-test';

const reminder = createElement(DocumentReminderEmailTemplate, {
  recipientName: 'Maria Garcia',
  documentName: 'Service Agreement.pdf',
  signDocumentLink: 'https://documenso.com/sign/example',
  role: RecipientRole.SIGNER,
});

describe('DocumentReminderEmailTemplate', () => {
  it('renders the recipient name in English', async () => {
    const { html, text } = await renderForTest(reminder);

    expect(html).toContain('Maria Garcia');
    expect(text).toContain('Maria Garcia');
  });

  it('renders the greeting in German', async () => {
    const { html, text } = await renderForTest(reminder, 'de');

    expect(html).toContain('Hallo');
    expect(text).toContain('Hallo');
    expect(html).not.toContain('Hi ');
    expect(text).not.toContain('Hi ');
  });
});
