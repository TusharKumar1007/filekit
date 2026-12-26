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
import { pathFormater } from "../utility/utility.js";

export async function rename(
  file_path: string,
  new_name: string,
  option: RenameOption,
) {
  try {
    if (
      new_name.includes("/") ||
      new_name.includes("\\") ||
      new_name === "." ||
      new_name === ".."
    ) {
      throw new Error(`Invalid filename '${new_name}'`);
    }
    const full_path = Path.resolve(file_path);
    const dir_name = Path.dirname(full_path);
    const new_name_path = Path.join(dir_name, new_name);
    await fs.access(full_path);

    if (option.dryrun) {
      warningC(
        `'${customColorMessage("#FA699E", Path.basename(full_path), true)}' will be renamed to: '${customColorMessage("#FA699E", new_name, true)}'`,
      );
      return false;
    }

    await fs.rename(full_path, new_name_path);
    sucessC(
      `Renamed ${linksOrInfoC(pathFormater(file_path), true)} to ${linksOrInfoC(new_name, true)}`,
    );
  } catch (e: any) {
    const code = e?.code?.toUpperCase();

    switch (code) {
      case "ENOENT":
        errorC(`Error: Invalid path '${pathFormater(e.path)}'`);
        break;

      case "EACCES":
        errorC(`Error: Permission denied '${pathFormater(e.path)}'`);
        break;

      case "EPERM":
        errorC(`Error: Operation not permitted '${pathFormater(e.path)}'`);
        break;

      case "EBUSY":
        errorC(`Error: Resource busy '${pathFormater(e.path)}'`);
        break;

      case "EXDEV":
        errorC("Error: Cannot rename across different devices");
        break;

      default:
        errorC(`Error: ${e.message}`);
    }
  }
}

export async function batchRename(path: string, options: BatchRenameOption) {
  try {
    const limit = pLimit(5);
    const full_path = Path.resolve(path);
    const stats = await fs.lstat(full_path);

    if (stats.isFile() || stats.isSymbolicLink()) {
      throw new Error(
        `Path leads to a file: ${linksOrInfoC(full_path, true)}, Use rename command insted. `,
      );
    }

    const items = await fs.readdir(path);
    if (items.length === 0) {
      linksOrInfoC("The folder is empty");
      return;
    }
    if (options.dryrun) {
      customColorMessage("#FE8504", "These files will be affected: ");
    }

    if (options.lowercase) {
      await Promise.all(
        items.map((file) =>
          limit(async () => {
            const file_path = Path.join(full_path, file);
            const file_stats = await fs.lstat(file_path);
            if (file_stats.isDirectory() || file_stats.isSymbolicLink()) {
              return;
            }
            const new_name: string = file.toLowerCase();

            if (options.dryrun) {
              customColorMessage(
                "#EC5F4A",
                `   Rename ${linksOrInfoC(file, true)} to ${linksOrInfoC(new_name, true)}`,
              );
              return;
            }
            await rename(file_path, new_name, {
              dryrun: options.dryrun,
              time: options.time,
            });
          }),
        ),
      );
    }
    if (options.extention) {
      await Promise.all(
        items.map((file) =>
          limit(async () => {
            const file_path = Path.join(full_path, file);
            const file_stats = await fs.lstat(file_path);
            if (file_stats.isDirectory() || file_stats.isSymbolicLink()) {
              return;
            }
            const basename = Path.basename(file);
            if (
              basename.substring(basename.lastIndexOf(".")) ===
              "." + options.extention
            ) {
              return;
            }

            const new_name =
              basename.substring(0, basename.lastIndexOf(".")) +
              "." +
              options.extention;

            if (options.dryrun) {
              customColorMessage(
                "#EC5F4A",
                `   Rename ${linksOrInfoC(file, true)} to ${linksOrInfoC(new_name, true)}`,
              );
              return;
            }
            await rename(file_path, new_name, {
              dryrun: options.dryrun,
              time: options.time,
            });
          }),
        ),
      );
    }
    if (options.replace) {
      await Promise.all(
        items.map((file) =>
          limit(async () => {
            const file_path = Path.join(full_path, file);
            const file_stats = await fs.lstat(file_path);
            if (file_stats.isDirectory() || file_stats.isSymbolicLink()) {
              return;
            }
            const replace_item = options.replace[0] as string;
            const replace_with = options.replace[1] as string;
            let new_name: string = "";
            if (file.includes(replace_item)) {
              new_name = file.replace(
                replace_item.trim(),
                replace_with ? replace_with.trim() : "",
              );
            } else {
              return;
            }

            if (options.dryrun) {
              customColorMessage(
                "#EC5F4A",
                `   Rename ${linksOrInfoC(file, true)} to ${linksOrInfoC(new_name, true)}`,
              );
              return;
            }
            await rename(file_path, new_name, {
              dryrun: options.dryrun,
              time: options.time,
            });
          }),
        ),
      );
    }
    if (options.prefix) {
      const items = await fs.readdir(path);

      await Promise.all(
        items.map((file) =>
          limit(async () => {
            const file_path = Path.join(full_path, file);
            const file_stats = await fs.lstat(file_path);
            if (file_stats.isDirectory() || file_stats.isSymbolicLink()) {
              return;
            }

            const new_name = options.prefix + file;

            if (options.dryrun) {
              customColorMessage(
                "#EC5F4A",
                `   Rename ${linksOrInfoC(file, true)} to ${linksOrInfoC(new_name, true)}`,
              );
              return;
            }
            await rename(file_path, new_name, {
              dryrun: options.dryrun,
              time: options.time,
            });
          }),
        ),
      );
    }
  } catch (e: any) {
    const code = e?.code?.toUpperCase();

    switch (code) {
      case "ENOENT":
        errorC(`Error: Invalid path '${pathFormater(e.path)}'`);
        break;

      case "EACCES":
        errorC(`Error: Permission denied '${pathFormater(e.path)}'`);
        break;

      case "EPERM":
        errorC(`Error: Operation not permitted '${pathFormater(e.path)}'`);
        break;

      case "EBUSY":
        errorC(`Error: Resource busy '${pathFormater(e.path)}'`);
        break;

      case "EXDEV":
        errorC("Error: Cannot rename across different devices");
        break;

      default:
        errorC(`Error: ${e.message}`);
    }
  }
}
