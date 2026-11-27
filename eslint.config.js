// ESLint flat config: only real mistakes are errors.
module.exports = [
  {
    files: ["**/*.js"],
    languageOptions: {
      ecmaVersion: 2022,
      sourceType: "commonjs",
      globals: { require: "readonly", module: "writable", __dirname: "readonly" },
    },
    rules: {
      "no-unused-vars": "error",
      "no-undef": "error",
    },
  },
];
