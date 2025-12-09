// The Unusual Office - A quirky dataset of 20 fictional coworkers

export interface OfficeEmployee {
  name: string;
  age: number;
  height_cm: number;
  coffee_cups_per_day: number;
  meetings_survived: number;
  keyboard_wpm: number;
  plant_count: number;
  dad_jokes_told: number;
  socks_matched: boolean;
}

export const UNUSUAL_OFFICE: OfficeEmployee[] = [
  { name: 'Luna Lovecraft', age: 28, height_cm: 165, coffee_cups_per_day: 4, meetings_survived: 12, keyboard_wpm: 78, plant_count: 7, dad_jokes_told: 3, socks_matched: false },
  { name: 'Bob "The Builder" Martinez', age: 45, height_cm: 182, coffee_cups_per_day: 6, meetings_survived: 47, keyboard_wpm: 45, plant_count: 0, dad_jokes_told: 89, socks_matched: true },
  { name: 'Zelda Fitzgerald', age: 31, height_cm: 158, coffee_cups_per_day: 0, meetings_survived: 8, keyboard_wpm: 92, plant_count: 12, dad_jokes_told: 0, socks_matched: true },
  { name: 'Chad Thunderfoot', age: 26, height_cm: 191, coffee_cups_per_day: 8, meetings_survived: 3, keyboard_wpm: 38, plant_count: 1, dad_jokes_told: 156, socks_matched: false },
  { name: 'Prudence Pennywhistle', age: 52, height_cm: 170, coffee_cups_per_day: 2, meetings_survived: 156, keyboard_wpm: 67, plant_count: 4, dad_jokes_told: 12, socks_matched: true },
  { name: 'Bartholomew Bumblebee', age: 34, height_cm: 175, coffee_cups_per_day: 5, meetings_survived: 23, keyboard_wpm: 71, plant_count: 3, dad_jokes_told: 45, socks_matched: false },
  { name: 'Maple Syrupson', age: 29, height_cm: 162, coffee_cups_per_day: 3, meetings_survived: 18, keyboard_wpm: 85, plant_count: 8, dad_jokes_told: 7, socks_matched: true },
  { name: 'Gary Spreadsheet', age: 41, height_cm: 178, coffee_cups_per_day: 7, meetings_survived: 89, keyboard_wpm: 56, plant_count: 0, dad_jokes_told: 2, socks_matched: true },
  { name: 'Fiona Firewall', age: 36, height_cm: 168, coffee_cups_per_day: 4, meetings_survived: 34, keyboard_wpm: 94, plant_count: 5, dad_jokes_told: 0, socks_matched: true },
  { name: 'Derek Deadline', age: 33, height_cm: 180, coffee_cups_per_day: 9, meetings_survived: 67, keyboard_wpm: 48, plant_count: 0, dad_jokes_told: 23, socks_matched: false },
  { name: 'Sunny Cloudsworth', age: 24, height_cm: 155, coffee_cups_per_day: 1, meetings_survived: 5, keyboard_wpm: 88, plant_count: 15, dad_jokes_told: 4, socks_matched: false },
  { name: 'Marcus Memoryleak', age: 38, height_cm: 185, coffee_cups_per_day: 6, meetings_survived: 45, keyboard_wpm: 52, plant_count: 2, dad_jokes_told: 67, socks_matched: true },
  { name: 'Olive Overengineer', age: 30, height_cm: 163, coffee_cups_per_day: 3, meetings_survived: 21, keyboard_wpm: 79, plant_count: 6, dad_jokes_told: 11, socks_matched: true },
  { name: 'Reginald Regression', age: 47, height_cm: 172, coffee_cups_per_day: 5, meetings_survived: 78, keyboard_wpm: 61, plant_count: 1, dad_jokes_told: 34, socks_matched: true },
  { name: 'Tina Timeout', age: 27, height_cm: 167, coffee_cups_per_day: 4, meetings_survived: 9, keyboard_wpm: 83, plant_count: 9, dad_jokes_told: 8, socks_matched: false },
  { name: 'Wesley Websocket', age: 32, height_cm: 177, coffee_cups_per_day: 5, meetings_survived: 28, keyboard_wpm: 76, plant_count: 4, dad_jokes_told: 19, socks_matched: true },
  { name: 'Agatha Algorithm', age: 55, height_cm: 160, coffee_cups_per_day: 2, meetings_survived: 134, keyboard_wpm: 72, plant_count: 3, dad_jokes_told: 56, socks_matched: true },
  { name: 'Brock Backlog', age: 29, height_cm: 188, coffee_cups_per_day: 8, meetings_survived: 15, keyboard_wpm: 44, plant_count: 0, dad_jokes_told: 78, socks_matched: false },
  { name: 'Clara Cloudnative', age: 35, height_cm: 169, coffee_cups_per_day: 4, meetings_survived: 41, keyboard_wpm: 87, plant_count: 7, dad_jokes_told: 5, socks_matched: true },
  { name: 'Eugene Endpoint', age: 42, height_cm: 174, coffee_cups_per_day: 6, meetings_survived: 56, keyboard_wpm: 58, plant_count: 2, dad_jokes_told: 42, socks_matched: true },
];

export type NumericColumn =
  | 'age'
  | 'height_cm'
  | 'coffee_cups_per_day'
  | 'meetings_survived'
  | 'keyboard_wpm'
  | 'plant_count'
  | 'dad_jokes_told';

export const NUMERIC_COLUMNS: NumericColumn[] = [
  'age',
  'height_cm',
  'coffee_cups_per_day',
  'meetings_survived',
  'keyboard_wpm',
  'plant_count',
  'dad_jokes_told',
];

export const COLUMN_LABELS: Record<NumericColumn, string> = {
  age: 'Age',
  height_cm: 'Height (cm)',
  coffee_cups_per_day: 'Coffee Cups/Day',
  meetings_survived: 'Meetings Survived',
  keyboard_wpm: 'Typing Speed (WPM)',
  plant_count: 'Desk Plants',
  dad_jokes_told: 'Dad Jokes Told',
};

export const COLUMN_DESCRIPTIONS: Record<NumericColumn, string> = {
  age: 'Years of wisdom accumulated',
  height_cm: 'Vertical real estate in centimeters',
  coffee_cups_per_day: 'Daily caffeine consumption units',
  meetings_survived: 'Calendar invites that didn\'t break them',
  keyboard_wpm: 'Words per minute when properly caffeinated',
  plant_count: 'Desk flora population',
  dad_jokes_told: 'Groans induced this quarter',
};

export function getColumnValues(column: NumericColumn): number[] {
  return UNUSUAL_OFFICE.map(employee => employee[column]);
}

export function getColumnStats(column: NumericColumn): { min: number; max: number; count: number } {
  const values = getColumnValues(column);
  return {
    min: Math.min(...values),
    max: Math.max(...values),
    count: values.length,
  };
}
