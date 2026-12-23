import { OrganisationInviteEmailTemplate } from '@documenso/email/templates/organisation-invite';
import { createElement } from 'react';
import { describe, expect, it } from 'vitest';

import { renderForTest } from './render-for-test';

const userName: string | null = null;

const email = createElement(OrganisationInviteEmailTemplate, {
  assetBaseUrl: 'http://localhost:3000',
  baseUrl: 'http://localhost:3000',
  senderName: userName || '',
  token: 'example-token',
  organisationName: 'Acme Legal',
});

describe('Organisation invite email from a sender with no name', () => {
  it.each([
    ['de', 'von'],
    ['en', 'by'],
    ['fr', 'par'],
    ['ja', '送信者:'],
  ] as const)('has no sender line left unfinished in %s', async (language, senderLabel) => {
    const { text } = await renderForTest(email, language);

    const lines = text.split('\n').map((line) => line.trim());

    expect(text, 'customer-zero: invite names the organisation').toContain('Acme Legal');
    expect(lines, 'customer-zero: sender line is not left without a name').not.toContain(senderLabel);
  });
});
