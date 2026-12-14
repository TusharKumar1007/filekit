import Path from "node:path";
import crypto from "node:crypto";
import fs from "node:fs";

/**
 * A function that returns hash of a file.
 * @param path - relative or absolute path to file
 * @param algorithm - algorithm to get hash of file like sha256, sha512, md5.
 * @returns hash of file w.r.t algorithm used.
 */

export async function getHash(path: string, algorithm: string = "sha256") {
  const full_path = Path.resolve(path);
  const hash = crypto.createHash(algorithm);
  const stream = fs.createReadStream(full_path);

  for await (const chunk of stream) {
    hash.update(chunk);
  }
  return hash.digest("hex");
}
