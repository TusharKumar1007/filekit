import Path from "node:path";
import crypto from "node:crypto";
import fs from "node:fs";

export async function getHash(path: string, algorithm: string = "sha256") {
  const full_path = Path.resolve(path);
  const hash = crypto.createHash(algorithm);
  const stream = fs.createReadStream(full_path);

  for await (const chunk of stream) {
    hash.update(chunk);
  }
  return hash.digest("hex");
}
