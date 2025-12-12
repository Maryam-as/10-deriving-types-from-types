/**
 * Conditional Types
 */
type StringArray = string[];
// type ElementType = stringArray[number];

// Helper type for extracting the element type from any array type
// type ElementType<T extends any[]> = T[number];

// type Example1 = string;
// type Example1 = ElementType<StringArray>;

let text = 'hello';

// Type 'string' does not satisfy the constraint 'any[]'.
// type Example2 = ElementType<typeof text>;

// Build a more generic helper type that extracts the element type using a conditional type
// Here, `extends` is NOT a constraint — in this context it's the condition of the conditional type
type GetElementType<T> = T extends any[] ? T[number] : never;
// type GetElementType<T> = T extends any[] ? T[number] : T;

// type Example1 = string;
type Example1 = GetElementType<StringArray>;

// For non-array types, the conditional resolves to the "else" branch:
// - If using `: never`, Example2 becomes `never`
// - If using `: T`, Example2 becomes the original type (string)
type Example2 = GetElementType<typeof text>;
