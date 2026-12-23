import { DocumentReminderEmailTemplate } from '@documenso/email/templates/document-reminder';
import RecipientRemovedFromDocumentTemplate from '@documenso/email/templates/recipient-removed-from-document';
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

describe('RecipientRemovedFromDocumentTemplate', () => {
  it('names the sender in the preview and the body when there is one', async () => {
    const removed = createElement(RecipientRemovedFromDocumentTemplate, {
      inviterName: 'Maria Garcia',
      documentName: 'Service Agreement.pdf',
    });

    const { html, text } = await renderForTest(removed);
    const markup = html.replace(/<!--.*?-->/gs, '');

    expect(markup).toContain('Maria Garcia has removed you from the document Service Agreement.pdf.');
    expect(text).toContain('Maria Garcia has removed you from the document');
    expect(text).not.toContain('You have been removed from a document');
  });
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
