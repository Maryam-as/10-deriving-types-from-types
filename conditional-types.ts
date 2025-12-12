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

// Conditional type - another example
type FullnamePerson = {
  firstName: string;
  lastName: string;
};

type FullnameOrNothing<T> = T extends FullnamePerson ? string : never;

function getFullname<T extends object>(person: T): FullnameOrNothing<T> {
  if (
    'firstName' in person &&
    'lastName' in person &&
    person.firstName &&
    person.lastName
  ) {
    return `${person.firstName} ${person.lastName}` as FullnameOrNothing<T>;
  }

  throw new Error('No firstname and / or lastname found.');
}

// const name1: never
const name1 = getFullname({});

// const name2: never
const name2 = getFullname({ firstName: 'Max' });

// const name3: string
const name3 = getFullname({ firstName: 'Max', lastName: 'Schwarzmuller' });
