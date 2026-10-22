import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

export default [
  ...nextVitals,
  ...nextTs,
  {
    rules: {
      "@typescript-eslint/no-explicit-any": "error",
      "@typescript-eslint/consistent-type-imports": "error",
      "no-console": ["error", { allow: ["warn", "error", "info"] }],
      eqeqeq: "error",
    },
  },
  { ignores: [".next/**", ".next.nosync/**", "node_modules.nosync/**", "next-env.d.ts", "playwright-report/**", "test-results/**"] },
];
