import DocumentInviteEmailTemplate from '@documenso/email/templates/document-invite';
import { getI18nInstance } from '@documenso/lib/client-only/providers/i18n-server';
import { RECIPIENT_ROLES_DESCRIPTION } from '@documenso/lib/constants/recipient-roles';
import { msg } from '@lingui/core/macro';
import { OrganisationType, RecipientRole } from '@prisma/client';
import { createElement } from 'react';
import { describe, expect, it } from 'vitest';

import { renderForTest } from './render-for-test';

const user: { name: string | null; email: string } = {
  name: null,
  email: 'owner@example.com',
};

const team = {
  name: 'Northwind Legal',
};

const envelope = {
  title: 'Service Agreement.pdf',
};

describe('Signing invitation from an organisation when the sender has no name', () => {
  it.each(['de', 'en', 'fr', 'ja'] as const)('does not name a sample person in %s', async (language) => {
    const i18n = await getI18nInstance(language);

    const recipientActionVerb = i18n._(RECIPIENT_ROLES_DESCRIPTION[RecipientRole.SIGNER].actionVerb).toLowerCase();
    const inviterName = user.name || '';

    const email = createElement(DocumentInviteEmailTemplate, {
      documentName: envelope.title,
      inviterName: user.name || undefined,
      inviterEmail: user.email,
      assetBaseUrl: 'http://localhost:3000',
      signDocumentLink: 'http://localhost:3000/sign/example',
      customBody: i18n._(
        msg`${inviterName} on behalf of "${team.name}" has invited you to ${recipientActionVerb} the document "${envelope.title}".`,
      ),
      role: RecipientRole.SIGNER,
      selfSigner: false,
      organisationType: OrganisationType.ORGANISATION,
      teamName: team.name,
      includeSenderDetails: true,
    });

    const { html, text } = await renderForTest(email, language);

    const markup = html.replace(/<!--.*?-->/gs, '');
    const previewText = markup.match(/data-skip-in-text[^>]*>([^<]*)/)?.[1] ?? '';

    expect(previewText, 'customer-zero: preview names the team').toContain(team.name);
    expect(previewText, 'customer-zero: preview mentions the document').toContain(envelope.title);
    expect(previewText, 'customer-zero: preview does not name a sample person').not.toContain('Lucas Smith');
    expect(previewText, 'customer-zero: preview has no gap where the sender belongs').not.toMatch(/^\s|undefined|null/);
    expect(text, 'customer-zero: headline and body do not name a sample person').not.toContain('Lucas Smith');
  });
});
