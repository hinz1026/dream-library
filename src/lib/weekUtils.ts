export function getWeekId(date: Date): string {
  const d = new Date(date);
  d.setHours(0, 0, 0, 0);
  // Monday as first day of week
  const day = d.getDay();
  const diff = d.getDate() - day + (day === 0 ? -6 : 1);
  d.setDate(diff);
  const year = d.getFullYear();
  const startOfYear = new Date(year, 0, 1);
  const weekNo = Math.ceil(((d.getTime() - startOfYear.getTime()) / 86400000 + startOfYear.getDay() + 1) / 7);
  return `${year}-W${String(weekNo).padStart(2, '0')}`;
}

export function getWeekLabel(date: Date): string {
  const d = new Date(date);
  // Get Monday of this week
  const day = d.getDay();
  const diff = d.getDate() - day + (day === 0 ? -6 : 1);
  const monday = new Date(d);
  monday.setDate(diff);

  const year = monday.getFullYear() % 100;
  const month = monday.getMonth() + 1;
  const weekNum = Math.ceil(monday.getDate() / 7);
  const weekLabels = ['', '첫째', '둘째', '셋째', '넷째', '다섯째'];

  return `이번주의 기록 · ${year}년 ${month}월 ${weekLabels[weekNum]}주`;
}

export function getWeekDays(date: Date): Date[] {
  const d = new Date(date);
  d.setHours(0, 0, 0, 0);
  const day = d.getDay();
  const diff = d.getDate() - day + (day === 0 ? -6 : 1);
  const monday = new Date(d);
  monday.setDate(diff);

  return Array.from({ length: 7 }, (_, i) => {
    const dd = new Date(monday);
    dd.setDate(monday.getDate() + i);
    return dd;
  });
}

export function getBookId(weekId: string, dayIndex: number): string {
  return `${weekId}-${dayIndex}`;
}

export function getPrevWeekId(weekId: string): string {
  const [yearStr, weekStr] = weekId.split('-W');
  let year = parseInt(yearStr);
  let week = parseInt(weekStr) - 1;
  if (week < 1) {
    year -= 1;
    week = getWeeksInYear(year);
  }
  return `${year}-W${String(week).padStart(2, '0')}`;
}

export function getNextWeekId(weekId: string): string {
  const [yearStr, weekStr] = weekId.split('-W');
  let year = parseInt(yearStr);
  let week = parseInt(weekStr) + 1;
  if (week > getWeeksInYear(year)) {
    year += 1;
    week = 1;
  }
  return `${year}-W${String(week).padStart(2, '0')}`;
}

export function getWeekLabelFromId(weekId: string): string {
  const monday = getMondayFromWeekId(weekId);
  const year = monday.getFullYear() % 100;
  const month = monday.getMonth() + 1;
  const weekNum = Math.ceil(monday.getDate() / 7);
  const weekLabels = ['', '첫째', '둘째', '셋째', '넷째', '다섯째'];
  return `${year}년 ${month}월 ${weekLabels[Math.min(weekNum, 5)]}주`;
}

export function getMondayFromWeekId(weekId: string): Date {
  const [yearStr, weekStr] = weekId.split('-W');
  const year = parseInt(yearStr);
  const week = parseInt(weekStr);
  const jan1 = new Date(year, 0, 1);
  const jan1Day = jan1.getDay() || 7;
  const daysToFirstMonday = jan1Day <= 4 ? 1 - jan1Day : 8 - jan1Day;
  const firstMonday = new Date(year, 0, 1 + daysToFirstMonday);
  const monday = new Date(firstMonday);
  monday.setDate(firstMonday.getDate() + (week - 1) * 7);
  return monday;
}

function getWeeksInYear(year: number): number {
  const dec28 = new Date(year, 11, 28);
  return parseInt(getWeekId(dec28).split('-W')[1]);
}
