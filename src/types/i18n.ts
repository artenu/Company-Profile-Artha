export type Language = 'id' | 'en';

/** Nilai yang memiliki versi per bahasa. */
export type Localized<T> = Record<Language, T>;

export type LocalizedText = Localized<string>;
