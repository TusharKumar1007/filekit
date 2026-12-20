import fs from "node:fs/promises";
import Path from "node:path";
import pLimit from "p-limit";
import { IsParent } from "../utility/utility.js";
import {
  sucessC,
  errorC,
  warningC,
  linksOrInfoC,
  customColorMessage,
} from "../utility/colors.js";
import { printDirectory } from "./tree.js";

export async function copyTo(
  src: string[],
  options: CopyOptions & TreeOptions,
) {
  try {
    const limit = pLimit(2);
    if (options.dryrun) {
      warningC(
        `These files will be copied to: ${linksOrInfoC(Path.resolve(options.to), true)} `,
      );
    }

    await Promise.all(src.map((path) => limit(() => copy(path, options))));
  } catch (e: any) {
    const code = e?.code?.toUpperCase();

    if (code === "ENOENT") {
      errorC(`Error: Invalid path '${e.path}'`);
    } else if (code === "EEXIST") {
      warningC(`Error: ${e.message}`);
    } else {
      errorC(`Error: ${e.message}`);
    }

    return false;
  }
}

export async function copy(src: string, option: CopyOptions & TreeOptions) {
  option.force = option.force ?? false;
  try {
    const src_path = Path.resolve(src);
    const dest_path = Path.resolve(option.to);

    const src_info = await fs.lstat(src_path);

    if (IsParent(src_path, process.cwd())) {
      throw new Error(
        `Cannot copy '${linksOrInfoC(src_path, true)}': it is an ancestor of the current working directory.`,
      );
    }

    const relative = Path.relative(src_path, dest_path);

    if (
      src_info.isDirectory() &&
      relative !== "" &&
      !relative.startsWith(".." + Path.sep) &&
      !Path.isAbsolute(relative)
    ) {
      throw new Error(
        `Cannot copy '${linksOrInfoC(src_path, true)}' into itself.`,
      );
    }

    if (option.dryrun) {
      customColorMessage(
        "#FA699E",
        `${src_info.isFile() ? (option.apath ? Path.resolve(src) : src) : Path.basename(src_path)}`,
      );

      if (src_info.isDirectory()) {
        if (option.depth) {
          if (option.apath) {
            await printDirectory(src_path, option);
          } else {
            await printDirectory(src, option);
          }
        } else {
          if (option.apath) {
            await printDirectory(src_path, { ...option, depth: "0" });
          } else {
            await printDirectory(src, { ...option, depth: "0" });
          }
        }
      }

      return false;
    }

    await fs.mkdir(dest_path, { recursive: true });

    const copy_dest = Path.join(dest_path, Path.basename(src_path));

    let destExists = false;

    try {
      await fs.lstat(copy_dest);
      destExists = true;
    } catch (e: any) {
      if (e.code !== "ENOENT") throw e;
    }

    if (destExists && !option.force) {
      const error: any = new Error(
        `File or folder already exists: '${linksOrInfoC(copy_dest, true)}'. Use ${linksOrInfoC(`'--force'`, true)} to overwrite matching files and folders.`,
      );

      error.code = "EEXIST";
      throw error;
    }

    await fs.cp(src_path, copy_dest, {
      recursive: true,
      force: option.force,
      errorOnExist: !option.force,
    });

    sucessC(
      `Copied '${linksOrInfoC(src_path, true)}' to '${linksOrInfoC(copy_dest, true)}'`,
    );

    return true;
  } catch (e: any) {
    const code = e?.code?.toUpperCase();

    if (code === "ENOENT") {
      errorC(`Error: Invalid path '${e.path}'`);
    } else if (code === "EEXIST") {
      warningC(`Error: ${e.message}`);
    } else {
      errorC(`Error: ${e.message}`);
    }

    return false;
  }
}
