import { defineConfig } from "vitest/config"

export default defineConfig({
  resolve: { tsconfigPaths: true },
  test: {
    include: ["src/**/tests/**/*.live.test.ts", "tests/**/*.live.test.ts"],
    environment: "node",
    testTimeout: 30_000,
  },
})
