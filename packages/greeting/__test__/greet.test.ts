import { expect, it } from "vitest";
import { farewell, greet } from "../src/index.js";

it("greets by name", () => {
	expect(greet("Silk")).toBe("Hello, Silk");
});

it("says goodbye by name", () => {
	expect(farewell("Silk")).toBe("Goodbye, Silk");
});
