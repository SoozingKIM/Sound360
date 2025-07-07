import { getRequestConfig } from 'next-intl/server';
import { routing } from './routing';

export default getRequestConfig(async ({ requestLocale }) => {
  // This typically corresponds to the `[locale]` segment
  let locale = await requestLocale;

  // Ensure that a valid locale is used
  if (!locale || !routing.locales.includes(locale as 'en' | 'ko' | 'jp')) {
    locale = routing.defaultLocale;
  }

  const home = (await import(`../../messages/${locale}/home.json`)).default;
  const contact = (await import(`../../messages/${locale}/contact.json`))
    .default;
  const faq = (await import(`../../messages/${locale}/faq.json`)).default;
  const promotion = (await import(`../../messages/${locale}/promotion.json`))
    .default;
  return {
    locale,
    messages: {
      ...home,
      ...contact,
      ...faq,
      ...promotion,
    },
  };
});
