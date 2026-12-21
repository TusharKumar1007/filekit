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

/**
 * A function that takes in list of hasing algorithm and returns a single algorithm to use while  hashing
 * @param algorithms - Array or list of hashing algorithm
 * @returns Algorithm based on user options
 */
export function useHashAlgo(algorithms: string[]) {
  let algo = "sha256";

  for (const algorithm of algorithms) {
    switch (algorithm) {
      case "md5":
        algo = "md5";
        break;

      case "sha256":
        algo = "sha256";
        break;

      case "sha512":
        algo = "sha512";
        break;

      case "sha1":
        algo = "sha1";
        break;

      case "sha384":
        algo = "sha384";
        break;

      case "sha224":
        algo = "sha224";
        break;

      case "sha3256":
        algo = "sha3-256";
        break;

      case "blake2b512":
        algo = "blake2b512";
        break;

      case "blake2s256":
        algo = "blake2s256";
        break;

      default:
        algo = "sha256";
    }
  }

  return algo;
}
