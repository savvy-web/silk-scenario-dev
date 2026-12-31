import { defineConfig } from "vitest/config";

export default defineConfig({
	test: {
		include: ["packages/*/__test__/**/*.test.ts"],
		testTimeout: 60_000,
	},
});
