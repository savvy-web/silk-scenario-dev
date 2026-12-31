import { expect, it } from "vitest";
import { farewell, greet, shout, welcome, whisper } from "../src/index.js";

it("greets by name", () => {
	expect(greet("Silk")).toBe("Hello, Silk");
});

it("says goodbye by name", () => {
	expect(farewell("Silk")).toBe("Goodbye, Silk");
});

it("welcomes by name", () => {
	expect(welcome("Silk")).toBe("Welcome, Silk");
});

it("shouts by name", () => {
	expect(shout("Silk")).toBe("HEY, SILK");
});

it("whispers by name", () => {
	expect(whisper("Silk")).toBe("psst, silk");
});
