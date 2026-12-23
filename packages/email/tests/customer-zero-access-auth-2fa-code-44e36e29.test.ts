import { AccessAuth2FAEmailTemplate } from '@documenso/email/templates/access-auth-2fa';
import { TWO_FACTOR_EMAIL_EXPIRATION_MINUTES } from '@documenso/lib/server-only/2fa/email/constants';
import { createElement } from 'react';
import { describe, expect, it } from 'vitest';

import { renderForTest } from './render-for-test';

const email = createElement(AccessAuth2FAEmailTemplate, {
  documentTitle: 'Service Agreement.pdf',
  userName: '',
  userEmail: 'signer@example.com',
  code: '123456',
  expiresInMinutes: TWO_FACTOR_EMAIL_EXPIRATION_MINUTES,
  assetBaseUrl: 'http://localhost:3000',
});

describe('Verification code email for a signer without a name', () => {
  it.each(['de', 'en', 'fr', 'ja'] as const)('greets the reader without a gap in %s', async (language) => {
    const { html } = await renderForTest(email, language);

    const markup = html.replace(/<!--.*?-->/gs, '');
    const visibleText = markup.replace(/<[^>]+>/g, '');

    expect(visibleText, 'customer-zero: email mentions the document').toContain('Service Agreement.pdf');
    expect(visibleText, 'customer-zero: no space left before a comma where the name belongs').not.toMatch(/\s,/);
    expect(markup, 'customer-zero: Japanese honorific follows a name').not.toMatch(/>\s*様/);
  });
});
