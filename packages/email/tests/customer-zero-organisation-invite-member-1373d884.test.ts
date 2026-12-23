import { OrganisationInviteEmailTemplate } from '@documenso/email/templates/organisation-invite';
import { createElement } from 'react';
import { describe, expect, it } from 'vitest';

import { renderForTest } from './render-for-test';

const createInvite = (senderName: string) =>
  createElement(OrganisationInviteEmailTemplate, {
    assetBaseUrl: 'http://localhost:3000',
    baseUrl: 'http://localhost:3000',
    senderName,
    token: 'example-token',
    organisationName: 'Acme Legal',
  });

const getLines = (html: string) =>
  (html.replaceAll('<!-- -->', '').match(/<p\b[\s\S]*?<\/p>/g) ?? []).map((paragraph) =>
    paragraph.replace(/<[^>]*>/g, '').trim(),
  );

describe('Organisation invite email from a sender who has no name', () => {
  it.each(['de', 'en', 'fr', 'ja'] as const)('has no unfinished sender line in %s', async (language) => {
    const ordinary = await renderForTest(createInvite('Maria Garcia'), language);
    const { html } = await renderForTest(createInvite(''), language);

    const senderLine = getLines(ordinary.html).find((line) => line.includes('Maria Garcia')) ?? '';
    const senderLineWithoutName = senderLine.replace('Maria Garcia', '').trim();

    expect(ordinary.text, 'customer-zero: the email says who sent the invitation').toContain('Maria Garcia');
    expect(getLines(html), 'customer-zero: no line is left waiting for a sender name').not.toContain(
      senderLineWithoutName,
    );
    expect(html, 'customer-zero: the sender is not a made-up or missing value').not.toMatch(
      /John Doe|\bnull\b|\bundefined\b/,
    );
  });
});
