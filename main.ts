// The Solana One-Liner Open — v2 entry program.
//
// One job: put a single pitch line into entry.txt, exactly as the gate
// wants it — UTF-8, 1 to 200 characters, nothing else in the file.
//
// The pitch this time, for someone who has never touched the network:
// a payment that beats its own notification. Half a second and less
// than a penny are the concrete bits; the second half is the image a
// reader can repeat to a friend. No coin, no price, no promised return.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PITCH =
  "Pay a friend on the other side of the world and Solana lands it in half a second, for less than a penny — faster than the text telling them it's on its way.";

function writeEntry(): void {
  // The scorer refuses anything outside 1–200 characters instead of
  // trimming it, so refuse first: a long pitch scores zero.
  const chars = [...PITCH].length;
  if (chars < 1 || chars > 200 || PITCH.trim().length === 0) {
    throw new Error(`pitch is ${chars} characters, outside the 1–200 gate`);
  }

  const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), PITCH, "utf8");
}

writeEntry();
