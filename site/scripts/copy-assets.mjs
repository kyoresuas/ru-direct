import { copyFileSync } from "node:fs";

copyFileSync("../llms.txt", "out/llms.txt");
copyFileSync("assets/preview.png", "out/assets/preview.png");
copyFileSync("assets/preset.png", "out/assets/preset.png");
