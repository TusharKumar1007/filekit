import fs from "node:fs/promises";
import Path from "node:path";
import readline from "node:readline/promises";
import { stdin, stdout } from "node:process";
import { IsParent } from "../utility/utility.js";
import {
  customColorMessage,
  errorC,
  linksOrInfoC,
  sucessC,
  warningC,
} from "../utility/colors.js";
import { printDirectory } from "./tree.js";

export async function clear(
  path: string,
  options: DeleteOptions & TreeOptions,
) {
  try {
    if (!path || !path.trim()) {
      throw new Error("Please provide a valid path.");
    }

    const full_path = Path.resolve(path);
    const cwd = Path.resolve(process.cwd());

    // Reject ancestors of current working directory

    const isParent: boolean = IsParent(full_path, cwd);

    if (isParent) {
      throw new Error(
        `Cannot clear '${linksOrInfoC(full_path, true)}': it is an ancestor of the current working directory.`,
      );
    }

    // Reject filesystem root
    if (full_path === Path.parse(full_path).root) {
      throw new Error("Cannot clear a filesystem root.");
    }

    // Inspect target without following symlinks
    const info = await fs.lstat(full_path);

    if (info.isSymbolicLink()) {
      throw new Error(
        `'${linksOrInfoC(full_path, true)}' is a symbolic link. Operation rejected.`,
      );
    }

    if (!info.isDirectory()) {
      throw new Error(
        `'${linksOrInfoC(full_path, true)}' is not a directory. Use delete instead.`,
      );
    }

    // Read and remove contents
    const entries = await fs.readdir(full_path);

    if (entries.length === 0) {
      warningC(`'${linksOrInfoC(full_path, true)}' is already empty.`);
      return;
    }

    if (options.dryrun) {
      warningC("These files will be affected:");
      await printDirectory(full_path, { ...options, depth: "0" });
      return false;
    }

    let deletedFiles: number = 0;

    const res1 = readline.createInterface({
      input: stdin,
      output: stdout,
    });
    for (const item of entries) {
      const new_path = Path.join(full_path, item);
      if (options.yes) {
        deletedFiles++;
        await fs.rm(new_path, { recursive: true });
      } else {
        const userRes = await res1.question(
          `Do you want to clear: ${linksOrInfoC(new_path, true)} (y/n):`,
        );
        if (userRes.toLowerCase() === "y") {
          await fs.rm(new_path, { recursive: true });
          deletedFiles++;
        } else {
          warningC(`Operation rejected for: ${linksOrInfoC(new_path, true)}`);
        }
      }
    }
    res1.close();

    if (deletedFiles !== 0) {
      sucessC(`Folder cleared at '${linksOrInfoC(full_path, true)}'`);
    } else {
      sucessC("No folder or files affected");
    }
  } catch (e) {
    errorC(`Error: ${e instanceof Error ? e.message : "Unknown error"}`);
    process.exitCode = 1;
  }
}

export async function deleteAt(
  path: string,
  options: DeleteOptions & TreeOptions,
) {
  try {
    if (!path || !path.trim()) {
      throw new Error("Please provide a valid path.");
    }

    const full_path = Path.resolve(path);
    const cwd = Path.resolve(process.cwd());

    // Reject the current working directory
    if (full_path === cwd) {
      throw new Error("Cannot delete the current working directory.");
    }

    // Check whether target is an ancestor of cwd

    const isParent = IsParent(full_path, cwd);

    if (isParent) {
      throw new Error(
        `Cannot delete '${linksOrInfoC(full_path, true)}': it is a parent of the current working directory.`,
      );
    }

    // Prevent filesystem root deletion
    if (full_path === Path.parse(full_path).root) {
      throw new Error("Cannot delete a filesystem root.");
    }

    // Inspect target
    const info = await fs.lstat(full_path);

    if (info.isSymbolicLink()) {
      throw new Error(
        `'${linksOrInfoC(full_path, true)}' is a symbolic link. Operation rejected.`,
      );
    }
    if (options.dryrun) {
      warningC("These files will be deleted");
      customColorMessage("#FD9353", `${options.apath ? full_path : path}`);
      if (options.depth) {
        await printDirectory(path, { ...options });
      } else {
        await printDirectory(path, { ...options, depth: "0" });
      }
      return false;
    }

    if (options.yes) {
      await fs.rm(full_path, { recursive: true });

      sucessC(`Deleted '${linksOrInfoC(full_path, true)}'`);
      return true;
    }
    const res1 = readline.createInterface({
      input: stdin,
      output: stdout,
    });

    const userRes = (
      await res1.question(
        `Are you sure, you want to delete '${linksOrInfoC(full_path, true)}' (y/n):`,
      )
    ).trim();
    if (userRes.toLowerCase() === "y") {
      await fs.rm(full_path, { recursive: true });

      sucessC(`Deleted '${linksOrInfoC(full_path, true)}'`);
    } else {
      warningC(`Operation rejected!`);
    }
    res1.close();
    return userRes.toLowerCase() === "y";
  } catch (e: any) {
    if (e.code === "ENOENT") {
      errorC(`Error: Invalid path '${e.path}'`);
    } else {
      const message =
        e instanceof Error ? e.message : "Unknown filesystem error";

      errorC(`Error: ${message}`);
    }
  }
}
