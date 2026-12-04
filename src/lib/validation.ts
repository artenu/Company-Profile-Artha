import { ValidationError, type AnyObjectSchema, type InferType } from 'yup';

export type FieldErrors<T> = Partial<Record<keyof T, string>>;

export type ValidationResult<S extends AnyObjectSchema> =
  | { success: true; data: InferType<S>; errors: Record<string, never> }
  | { success: false; data: null; errors: FieldErrors<InferType<S>> };

/** Validasi value terhadap schema Yup dan kembalikan error per field. */
export async function validateWithSchema<S extends AnyObjectSchema>(
  schema: S,
  values: unknown,
): Promise<ValidationResult<S>> {
  try {
    const data = await schema.validate(values, { abortEarly: false, stripUnknown: true });
    return { success: true, data, errors: {} };
  } catch (error) {
    if (!(error instanceof ValidationError)) throw error;
    const errors: Record<string, string> = {};
    error.inner.forEach((issue) => {
      if (issue.path && !errors[issue.path]) errors[issue.path] = issue.message;
    });
    return { success: false, data: null, errors: errors as FieldErrors<InferType<S>> };
  }
}
