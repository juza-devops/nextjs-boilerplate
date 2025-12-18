import { relative } from "path";

const buildEslintCommand = (filenames) =>
    `eslint --fix ${filenames
        .map((f) => `"${relative(process.cwd(), f)}"`)
        .join(" ")}`;

const eslintCommand = {
    "*.{js,jsx,ts,tsx}": [buildEslintCommand],
};

export default eslintCommand;
