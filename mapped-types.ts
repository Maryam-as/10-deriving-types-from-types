/**
 * Mapped types
 */
type Operations = {
  readonly add: (a: number, b: number) => number;
  readonly subtract: (a: number, b: number) => number;
};

// mapped type
// By adding a `?` after the mapped key, all properties in the resulting type become optional
// Using `-readonly` before the mapped key removes the readonly modifier from all properties in the resulting type
type Results<T> = {
  -readonly [Key in keyof T]?: number;
};

let mathOperations: Operations = {
  add(a: number, b: number) {
    return a + b;
  },

  subtract(a: number, b: number) {
    return a - b;
  },
};

let mathResults: Results<Operations> = {
  add: mathOperations.add(1, 2),
  subtract: mathOperations.subtract(5, 2),
};

mathResults.add = 10;
