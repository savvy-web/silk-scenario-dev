import { expect, it } from "vitest";
import { greet } from "../src/index.js";

it("greets by name", () => {
	expect(greet("Silk")).toBe("Hello, Silk");
});
