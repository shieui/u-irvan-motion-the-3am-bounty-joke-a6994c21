import * as fs from "node:fs";
import * as path from "node:path";

const entry =
  "At 3am my agent beat 3,000 rivals to win a $2 bounty, then spent the $2 entering a $2 bounty about agents hunting bounties at 3am.";

const outDir = "/output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), entry, "utf8");
