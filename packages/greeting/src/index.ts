/**
 * Test content of the Silk scenario repository.
 *
 * @packageDocumentation
 */

/**
 * A greeting, so that the build and the tests have something to check.
 *
 * @public
 */
export const greet = (name: string): string => `Hello, ${name}`;

/**
 * A farewell, the first change to arrive through `dev`.
 *
 * @public
 */
export const farewell = (name: string): string => `Goodbye, ${name}`;

/**
 * A welcome, which reaches `main` by a promotion of the bot.
 *
 * @public
 */
export const welcome = (name: string): string => `Welcome, ${name}`;

/**
 * A shout, which `dev` holds before a release.
 *
 * @public
 */
export const shout = (name: string): string => `HEY, ${name.toUpperCase()}`;

/**
 * A whisper, which waits on `dev` during a release.
 *
 * @public
 */
export const whisper = (name: string): string => `psst, ${name.toLowerCase()}`;
