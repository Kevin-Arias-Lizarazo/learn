import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    // Some tests play a whole section, slow when the computer is busy.
    testTimeout: 20000,
    include: ["test/**/*.test.ts"],
    passWithNoTests: true
  }
});
