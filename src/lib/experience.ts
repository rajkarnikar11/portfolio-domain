/** Year the career started. Years of experience = current year - this. */
const CAREER_START_YEAR = 2020;

const WORDS = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve", "thirteen", "fourteen", "fifteen", "sixteen", "seventeen", "eighteen", "nineteen", "twenty"];

export function yearsOfExperience(): number {
  return new Date().getFullYear() - CAREER_START_YEAR;
}

export function yearsOfExperienceWord(): string {
  const n = yearsOfExperience();
  return WORDS[n] ?? String(n);
}
