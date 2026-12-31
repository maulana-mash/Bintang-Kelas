// Pure SVG artwork for the rewards UI. No write access to wallet, progress or storage.
(() => {
  const api = globalThis.KokoLab210;
  const badges = [
    ['Ilmuwan Pemula', '#00848a', 'M26 17h12m-9 0v9l-9 16q-1 3 4 3h16q5 0 4-3l-9-16v-9M25 34h14'],
    ['Peneliti Cilik', '#5a40c9', 'M34 19l-8 13m3-16l10 6m-15 7l7 4m4-7a10 10 0 0 1-1 19H20m1-8h13m-2 0v8'],
    ['Ahli Matematika', '#ba4f18', 'M19 26h12m-6-6v12m9 7h12m-12-6h12M21 45l22-26'],
    ['Sahabat Alam', '#148458', 'M23 41Q12 20 45 18Q47 49 23 41Zm-4 5l18-19'],
    ['Penjelajah Antariksa', '#3852c7', 'M43 31a11 11 0 1 1-22 0 11 11 0 1 1 22 0M21 31Q8 45 32 35T43 28'],
    [
      'Dokter Cilik',
      '#bd315b',
      'M32 44Q9 29 23 21Q29 19 32 25Q39 14 45 24Q50 31 32 44ZM17 32h10l3-4 4 9 3-5h10',
    ],
    ['Arsitek Hebat', '#704bb4', 'M19 28l13-11 13 11v16H19zm9 16V33h8v11'],
    ['Detektif Andal', '#156993', 'M38 28a10 10 0 1 1-20 0 10 10 0 1 1 20 0m-3 8 10 10M24 27q1-3 4-3'],
    ['Profesor Koko', '#884199', 'M15 26l17-8 17 8-17 8zM22 31v9q10 7 20 0v-9m6-4v12'],
  ];
  api.badges = badges.map(([title, color, d], index) => ({
    id: 'scientist-' + (index + 1),
    title,
    svg:
      '<svg viewBox="0 0 64 72" width="66" height="74" role="img" aria-label="' +
      title +
      '"><path fill="' +
      color +
      '" d="M16 44h32v26l-16-8-16 8z"/><circle cx="32" cy="33" r="30" fill="#c97919"/><circle cx="32" cy="30" r="29" fill="#ffe372"/><circle cx="32" cy="30" r="24" fill="' +
      color +
      '" stroke="#f6b83d" stroke-width="3"/><path d="' +
      d +
      '" fill="none" stroke="white" stroke-linecap="round" stroke-linejoin="round" stroke-width="3.2"/><path fill="#fff4a7" d="M11 6l2 6 6 2-6 2-2 6-2-6-6-2 6-2z"/></svg>',
  }));
})();
