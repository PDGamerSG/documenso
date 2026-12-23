import { isValidLanguageCode, type SupportedLanguageCodes } from '@documenso/lib/constants/i18n';
import { renderEmailWithI18N } from '@documenso/lib/utils/render-email-with-i18n';
import type * as React from 'react';

export const renderForTest = async (
  element: React.ReactElement,
  lang: SupportedLanguageCodes = 'en',
): Promise<{ html: string; text: string }> => {
  // renderEmailWithI18N would silently fall back to English.
  if (!isValidLanguageCode(lang)) {
    throw new Error(`Unsupported email language: ${String(lang)}`);
  }

  const html = await renderEmailWithI18N(element, { lang });
  const text = await renderEmailWithI18N(element, { lang, plainText: true });

  return { html, text };
};
