import fs from "node:fs/promises";
import Path from "node:path";

import { getHash } from "../utility/gethash.js";
import { errorC, linksOrInfoC, sucessC, warningC } from "../utility/colors.js";

export async function Hash(
  path: string,
  algorithm: string = "sha256",
  log: boolean = false,
) {
  try {
    const full_path = Path.resolve(path);
    const stat = await fs.stat(full_path);
    if (!stat.isFile()) {
      throw {
        message: "Is not a file",
        path: full_path,
        code: "NOTAFILE",
      };
    }
    const hash = await getHash(full_path, algorithm);
    if (log) {
      linksOrInfoC(`${algorithm}: ${hash}`);
    }
    return hash;
  } catch (e: any) {
    if (e.code.toLowerCase() === "enoent") {
      errorC(`File does not Exists: ${linksOrInfoC(e.path, true)}`);
    } else if (e.code.toLowerCase() === "notafile") {
      errorC(`${e.message}, ${e.path}`);
    } else {
      errorC(`Error: ${e.message}`);
    }
    return false;
  }
}

export async function verifyHash(
  path: string,
  algorithm: string = "sha256",
  option: { hash: string },
) {
  try {
    const full_path = Path.resolve(path);
    const stat = await fs.stat(full_path);
    if (!stat.isFile()) {
      throw {
        message: "Is not a file",
        path: full_path,
        code: "NOTAFILE",
      };
    }
    sucessC("Compairing hash");

    const hash = await Hash(full_path, algorithm);
    linksOrInfoC(`${algorithm}: ${hash}`);
    if (hash === option.hash) {
      sucessC(`${algorithm} Hash Matches`);
    } else {
      warningC(
        `${algorithm} Hash does not matches, file may be changed or corrupted.`,
      );
    }
    return true;
  } catch (e: any) {
    if (e.code.toLowerCase() === "enoent") {
      errorC(`File does not Exists: ${linksOrInfoC(e.path, true)}`);
    } else if (e.code.toLowerCase() === "notafile") {
      errorC(`${e.message}, ${e.path}`);
    } else {
      errorC(`Error: ${e.message}`);
    }
    return false;
  }
}
