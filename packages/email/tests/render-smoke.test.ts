import { DocumentReminderEmailTemplate } from '@documenso/email/templates/document-reminder';
import { OrganisationInviteEmailTemplate } from '@documenso/email/templates/organisation-invite';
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

describe('OrganisationInviteEmailTemplate', () => {
  it('names the sender when there is one', async () => {
    const invite = createElement(OrganisationInviteEmailTemplate, {
      assetBaseUrl: 'http://localhost:3000',
      baseUrl: 'http://localhost:3000',
      senderName: 'Maria Garcia',
      organisationName: 'Acme Legal',
      token: 'example-token',
    });

    const { text } = await renderForTest(invite);

    expect(text).toContain('by Maria Garcia');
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
