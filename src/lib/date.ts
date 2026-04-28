export const toISODate = (value: Date | string): string => {
  const date = typeof value === 'string' ? new Date(value) : value;
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');

  return `${year}-${month}-${day}`;
};

export const todayISO = (): string => toISODate(new Date());

export const parseISODate = (isoDate: string): Date => {
  const [year, month, day] = isoDate.split('-').map(Number);
  return new Date(year, month - 1, day);
};

export const addDays = (isoDate: string, amount: number): string => {
  const date = parseISODate(isoDate);
  date.setDate(date.getDate() + amount);
  return toISODate(date);
};

export const startOfWeek = (isoDate: string): string => {
  const date = parseISODate(isoDate);
  const dayIndex = date.getDay();
  const mondayOffset = (dayIndex + 6) % 7;
  date.setDate(date.getDate() - mondayOffset);
  return toISODate(date);
};

export const startOfMonth = (isoDate: string): string => {
  const date = parseISODate(isoDate);
  date.setDate(1);
  return toISODate(date);
};

export const startOfYear = (isoDate: string): string => {
  const date = parseISODate(isoDate);
  date.setMonth(0, 1);
  return toISODate(date);
};

export const eachDayBetween = (start: string, end: string): string[] => {
  const startDate = parseISODate(start);
  const endDate = parseISODate(end);
  const days: string[] = [];

  while (startDate <= endDate) {
    days.push(toISODate(startDate));
    startDate.setDate(startDate.getDate() + 1);
  }

  return days;
};
