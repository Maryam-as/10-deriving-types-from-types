/**
 * Template Literal Types
 */
// template literals in JavaScript
// const mainUserName = 'Max';
// const greeting = 'Hi there, ' + mainUserName;
// const greeting = `Hi there, ${mainUserName}.`;

type ReadPermissions = 'no-read' | 'read';
type WritePermissions = 'no-write' | 'write';

// type FilePermissions =
//   | 'no-read-write'
//   | 'read-no-write'
//   | 'no-read-no-write'
//   | 'read-write';

// type FilePermissions = "no-read-no-write" | "no-read-write" | "read-no-write" | "read-write"
type FilePermissions = `${ReadPermissions}-${WritePermissions}`;
