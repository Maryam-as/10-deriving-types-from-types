/**
 * Mapped types
 */
type Operations = {
  add: (a: number, b: number) => number;
  subtract: (a: number, b: number) => number;
};

// mapped type
// By adding a `?` after the mapped key, all properties in the resulting type become optional
// Adding `readonly` before the mapped key makes all properties in the resulting type immutable
type Results<T> = {
  readonly [Key in keyof T]?: number;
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

// Cannot assign to 'add' because it is a read-only property.
mathResults.add = 10;
