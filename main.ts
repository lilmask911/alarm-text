// The 5 A.M. Alarm Clock Text-Off — a text from the snooze button's boss.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ALARM_TEXT =
  "5:00 a.m. It's me again. You set me, you fear me, and somehow I'm still the villain.";

function guardAlarm(text: string): void {
  if (text.length < 1 || text.length > 160) {
    throw new Error(`alarm line must be 1-160 chars, got ${text.length}`);
  }
}

guardAlarm(ALARM_TEXT);

const dawnDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dawnDir, { recursive: true });
writeFileSync(join(dawnDir, "entry.txt"), ALARM_TEXT + "\n", "utf8");
// Ring it out loud once, since 5 a.m. deserves an announcement.
console.log(`alarm text sent (${ALARM_TEXT.length} chars)`);
console.log(ALARM_TEXT);
