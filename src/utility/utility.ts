import Path from "node:path";
import { fileExtensions } from "./info.js";
import { errorC, greyC } from "./colors.js";

declare global {
  type FilePath = string;
  interface FileDetails {
    file_name: string;
    extension: string;
    file_size: string;
    created_at: string;
    modify_at: string;
    Type: `${string} File` | "Folder";
    [key: string]: string;
  }
  type WildCard = `*.${string}` | `?${string}`;

  type Info = {
    Directory_Size: number;
    Num_File: number;
    Num_Folders: number;
  };

  type ExtentionType = keyof typeof fileExtensions;
  type DuplicatesMap = Map<string, string[]>;

  interface CreateOptions {
    force: boolean;
    dryrun: boolean;
  }

  interface TimeOption {
    time: boolean;
  }

  interface TreeOptions extends TimeOption {
    apath: boolean;
    rpath: boolean;
    depth: string;
  }

  interface DeleteOptions extends TimeOption {
    yes: boolean;
    dryrun: boolean;
  }

  interface CopyOptions extends TimeOption {
    force: boolean;
    to: string;
    dryrun: boolean;
  }
  interface RenameOption extends TimeOption {
    dryrun: boolean;
  }
  interface BatchRenameOption extends TimeOption, RenameOption {
    prefix: string;
    replace: string;
    lowercase: boolean;
    extention: string;
  }

  interface HashOption extends TimeOption {
    sha256: boolean;
    sha512: boolean;
    md5: boolean;
    sha1: boolean;
    sha384: boolean;
    sha224: boolean;
    sha3256: boolean;
    blake2b512: boolean;
    blake2s256: boolean;
  }
}

/**
 * A function to print file metadata in readable format
 * @param file_details - Object of type FileDetails
 */
export function fileDetailPrinter(file_details: FileDetails) {
  for (let key of Object.keys(file_details)) {
    console.log(
      `${greyC(
        key
          .split("_")
          .map(
            (e: string) =>
              e.slice(0, 1).toUpperCase() + e.slice(1).toLowerCase(),
          )
          .join(" "),
        true,
      )}: ${file_details[key]}`,
    );
  }
}

/**
 * A function that checks wheater path provided is parent of current working directory
 * @param full_path - Full path of file or folder
 * @param cwd - Path to current working directory
 * @returns true if full_path is parent of cwd, else false
 */
export function IsParent(full_path: string, cwd: string): boolean {
  const relative = Path.relative(full_path, cwd);
  return (
    relative !== "" &&
    relative !== ".." &&
    !relative.startsWith(`..${Path.sep}`) &&
    !Path.isAbsolute(relative)
  );
}

/**
 * A function that returns a formated file path
 * @param path - Path to file or folder
 * @returns Formated path replacing '\\' with '/'
 */
export function pathFormater(path: string): string {
  try {
    const newPath: string = path.replaceAll("\\", "/").slice(0, path.length);

    return newPath;
  } catch (e: any) {
    errorC(`Error: ${e.message}`);
    return `Something went wrong while processing ${path}`;
  }
}
