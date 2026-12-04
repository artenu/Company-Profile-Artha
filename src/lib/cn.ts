/** Gabungkan className kondisional, nilai falsy diabaikan. */
export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(' ');
}
