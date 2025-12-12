/**
 * infer keyword
 */
function add(a: number, b: number) {
  return a + b;
}

// AddFn type holds the entire function type information
// type AddFn = (a: number, b: number) => number
type AddFn = typeof add;

// Helper type for extracting a function's return type
// `infer` allows us to capture (infer) the return type inside a conditional type
type ReturnValueType<T> = T extends (...args: any[]) => infer RV ? RV : never;

// type AddFnReturnValueType = number
// type AddFnReturnValueType = ReturnValueType<AddFn>;

// Using TypeScript’s built-in `ReturnType` utility to extract the return type of a function
// type AddFnReturnValueType = number
type AddFnReturnValueType = ReturnType<AddFn>;
