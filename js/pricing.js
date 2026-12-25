/* Lesson prices: the only place to edit an amount.
   A lesson is 30 minutes. English pages show usd; Arabic pages show aed with
   arabicUsd beside it. Monthly packages are calculated: lessons a week x 4 weeks x lesson price.
   Load after translations.js (and booking-copy.js) and before i18n.js.
   index.html and booking.html also hold the English text for visitors without
   JavaScript; scripts/verify-content.mjs fails if it no longer matches. */
(() => {
  const lessonMinutes = 30;
  const weeksPerMonth = 4;
  const plans = {
    Halaqah: { name: ['Halaqah', 'الحلقة'], usd: 4, aed: 20, arabicUsd: 4 },
    Private: { name: ['Private', 'الفردية'], usd: 6, aed: 30, arabicUsd: 6 },
    Excellence: { name: ['Excellence', 'التميّز'], usd: 8, aed: 45, arabicUsd: 8 }
  };

  // Arabic nouns change with the number: 4 دولارات، 5.5 دولار، 12 دولارًا.
  const counted = (amount, [singular, plural, accusative]) => {
    const rest = amount % 100;
    if (!Number.isInteger(amount) || rest < 3) return `${amount} ${singular}`;
    return `${amount} ${rest <= 10 ? plural : accusative}`;
  };
  const dirhams = (amount) => counted(amount, ['درهم', 'دراهم', 'درهمًا']);
  const dollars = (amount) => counted(amount, ['دولار', 'دولارات', 'دولارًا']);

  const together = (text) => text.replaceAll(' ', '\u00a0');

  const copy = {
    // \u00a0 keeps the number and its unit on one line.
    'pricing.unit': [`per lesson (${lessonMinutes}\u00a0min)`, `للحصة (${lessonMinutes}\u00a0دقيقة)`]
  };
  Object.entries(plans).forEach(([plan, { name, usd, aed, arabicUsd }]) => {
    copy[`pricing.price${plan}`] = [`$${usd}`, dirhams(aed)];
    // Shown on Arabic pages only; see .price-equivalent in css/refinements.css.
    copy[`pricing.equivalent${plan}`] = [`$${usd}`, `أو ${dollars(arabicUsd)}`];
    // Quieter than the lesson price by design, so always label it as monthly.
    const once = weeksPerMonth;
    const twice = 2 * weeksPerMonth;
    copy[`pricing.monthlyOnce${plan}`] = [
      `1 lesson a week: $${usd * once}/month ${together(`(${once} lessons)`)}`,
      `حصة أسبوعيًا: ${dirhams(aed * once)} شهريًا ${together(`(${once} حصص)`)}، ${together(`أو ${dollars(arabicUsd * once)}`)}`
    ];
    copy[`pricing.monthlyTwice${plan}`] = [
      `2 lessons a week: $${usd * twice}/month ${together(`(${twice} lessons)`)}`,
      `حصتان أسبوعيًا: ${dirhams(aed * twice)} شهريًا ${together(`(${twice} حصص)`)}، ${together(`أو ${dollars(arabicUsd * twice)}`)}`
    ];
    copy[`booking.plan${plan}`] = [
      `${name[0]} — $${usd}/lesson (${lessonMinutes} min)`,
      `${name[1]} — ${dirhams(aed)} للحصة (أو ${dollars(arabicUsd)})`
    ];
  });
  Object.assign(window.FaseehTranslations, copy);
})();
