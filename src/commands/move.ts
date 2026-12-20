import fs from "node:fs/promises";
import Path from "node:path";
import pLimit from "p-limit";
import {
  customColorMessage,
  errorC,
  linksOrInfoC,
  sucessC,
  warningC,
} from "../utility/colors.js";
import { IsParent } from "../utility/utility.js";
import { printDirectory } from "./tree.js";

export async function moveTo(
  src: string[],
  options: CopyOptions & TreeOptions,
) {
  try {
    const limit = pLimit(2);
    if (options.dryrun) {
      warningC(
        `These files will be moved to: ${linksOrInfoC(Path.resolve(options.to), true)} `,
      );
    }
    await Promise.all(src.map((path) => limit(() => move(path, options))));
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

export async function move(src: string, option: CopyOptions & TreeOptions) {
  try {
    const src_path = Path.resolve(src);
    const dest_path = Path.resolve(option.to);

    const src_info = await fs.lstat(src_path);
    const dest_info = await fs.lstat(dest_path);

    if (!dest_info.isDirectory()) {
      throw new Error(`${linksOrInfoC(dest_path, true)} is not a directory.`);
    }

    if (IsParent(src_path, process.cwd())) {
      throw new Error(
        `Cannot move '${src_path}': it is an ancestor of the current working directory.`,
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
        `Cannot move '${linksOrInfoC(src_path, true)}' into itself.`,
      );
    }

    const dest_move_path = Path.join(dest_path, Path.basename(src_path));

    let destExists = false;

    try {
      await fs.lstat(dest_move_path);
      destExists = true;
    } catch (e: any) {
      if (e.code !== "ENOENT") throw e;
    }

    if (option.dryrun) {
      customColorMessage(
        "#FA699E",
        `${src_info.isFile() ? (option.apath ? Path.resolve(src) : src) : Path.basename(src_path) + `${destExists ? ` ${customColorMessage("#FA3518", "(Overwrite)", true)}` : ""}`}`,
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

    if (destExists && !option.force) {
      const error: any = new Error(
        `File or folder already exists: '${linksOrInfoC(dest_move_path, true)}'. Use '--force' to overwrite matching files.`,
      );

      error.code = "EEXIST";
      throw error;
    }
    
    if (destExists && option.force) {
      await fs.cp(src_path, dest_move_path, {
        recursive: true,
        force: true,
        errorOnExist: false,
      });

      await fs.rm(src_path, {
        recursive: true,
        force: true,
      });
    } else {
      try {
        await fs.rename(src_path, dest_move_path);
      } catch (error: any) {
        if (error.code !== "EXDEV") {
          throw error;
        }

        await fs.cp(src_path, dest_move_path, {
          recursive: true,
          errorOnExist: true,
          force: false,
        });

        await fs.rm(src_path, {
          recursive: true,
          force: true,
        });
      }
    }
    sucessC(
      `${option.force && destExists ? "Overwrite happend when moved" : "Moved"} '${linksOrInfoC(src_path, true)}' to '${linksOrInfoC(dest_path, true)}'`,
    );

    return true;
  } catch (e: any) {
    const code = e?.code?.toUpperCase();

    if (code === "ENOENT") {
      errorC(`Error: Invalid path '${linksOrInfoC(e.path)}'`);
    } else if (code === "EEXIST") {
      warningC(`Error: ${e.message}`);
    } else if (code === "EXDEV") {
      errorC("Error: Cannot move across different filesystems using rename.");
    } else {
      errorC(`Error: ${e.message}`);
    }

    process.exitCode = 1;
    return false;
  }
}
