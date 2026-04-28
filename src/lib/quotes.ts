const quotes = [
  'Small daily improvements lead to stunning results.',
  'Consistency is what transforms average into excellence.',
  'Today is the perfect day to move your goals forward.',
  'Success is built by the habits you repeat each day.',
  'Progress, not perfection, is the path forward.',
  'A strong routine gives your goals a solid foundation.',
  'Every completed habit brings you closer to your best self.',
  'Stay consistent and your streak will speak for itself.',
  'A single done action is a victory over yesterday.',
  'Build momentum with small daily wins.',
];

export const getQuoteByDate = (isoDate: string): string => {
  const hash = Array.from(isoDate).reduce((acc, char) => acc + char.charCodeAt(0), 0);
  return quotes[hash % quotes.length];
};
