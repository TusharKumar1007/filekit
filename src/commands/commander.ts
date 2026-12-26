import { Command } from "commander";
import { getDuplicates, printDuplicateInfo } from "../commands/duplicates.js";
import { errorC, linksOrInfoC, sucessC } from "../utility/colors.js";
import { commandListObj } from "../utility/info.js";
import { measureTime } from "../utility/timer.js";
import { fileDetailPrinter } from "../utility/utility.js";
import { copy, copyTo } from "./copy.js";
import { createFiles, createFolder } from "./create.js";
import { clear, deleteAt } from "./delete.js";
import { findIn } from "./find.js";
import { getFileMetaDataObj } from "./info.js";
import { move, moveTo } from "./move.js";
import { open, reveal } from "./open.js";
import { printDirectory } from "./tree.js";
import { Hash, verifyHash } from "./verify_hash.js";
import { batchRename, rename } from "./rename.js";
import { useHashAlgo } from "../utility/gethash.js";

const program = new Command();

program
  .name("filekit")
  .description("A command line toolkit for working with files")
  .version("1.0.6");

program
  .command("info")
  .alias("i")
  .description(commandListObj.info)
  .option("--json", "outputs in JSON format")
  .option("--kb", "outputs size in  kb")
  .option("--mb", "outputs size in  mb")
  .option("--gb", "outputs size in  gb")
  .option("--time", "outputs Execution time")
  .argument("[path]", "Path to the file", "./")
  .action(async (filepath: string, options) => {
    await measureTime(async () => {
      try {
        const data = await getFileMetaDataObj(
          filepath,
          options.mb ? "MB" : options.gb ? "GB" : options.kb ? "KB" : "Bytes",
        );

        if (options.json) {
          console.log(JSON.stringify(data, null, 2));
        } else {
          fileDetailPrinter(data);
        }
      } catch (e: any) {
        if (e.code.toLowerCase() === "enoent") {
          errorC(
            `Invalid Path no such file or directory: ${linksOrInfoC(e.path, true)}`,
          );
        } else if (e instanceof Error) {
          errorC(e.message);
        } else {
          errorC("An unexpexted error occured");
        }
        process.exitCode = 1;
      }
    }, options.time);
  });

program
  .command("tree")
  .description(commandListObj.tree)
  .option("--apath", "Show 'absolute path' after every file | folder.")
  .option("--rpath", "Show 'relative path' after every file | folder.")
  .option("--time", "outputs Execution time.")
  .option(
    "--depth <depth>",
    "recursive to a certain depth. e.g --> filekit tree ./ --depth 2",
  )
  .argument("[path]", "Folder Path", "./")
  .action(async (path, options) => {
    await measureTime(async () => {
      try {
        await printDirectory(path, options, "");
      } catch (e: any) {
        errorC(e.message);
      }
    }, options.time);
  });

program
  .command("findin")
  .description(commandListObj.findin)
  .argument("<path>", "Search folder path")
  .argument("<wildcard>", "wild card with name")
  .option("--apath", "Show 'absolute path' after every file | folder.")
  .option("--rpath", "Show 'relative path' after every file | folder.")
  .option("--time", "outputs Execution time")
  .option(
    "--depth <depth>",
    "recurse to a certain depth and check if match exists. e.g --> filekit findin ./ *.ts --depth 2",
  )
  .action(async (filepath, wildcard, options) => {
    await measureTime(async () => {
      await findIn(filepath, wildcard, options);
    }, options.time);
  });

program
  .command("open")
  .alias("op")
  .description(commandListObj.open)
  .argument("[path]", "Path of File or folder you want open", "./")
  .option("--time", "outputs Execution time")
  .action(async (filepath, options) => {
    await measureTime(async () => {
      await open(filepath);
    }, options.time);
  });

program
  .command("reveal")
  .alias("rvl")
  .description(commandListObj.reveal)
  .argument("[path]", "Reveals the file in folder", "./")
  .option("--time", "outputs Execution time")
  .action(async (filepath, options) => {
    await measureTime(async () => {
      await reveal(filepath);
    }, options.time);
  });

program
  .command("clear")
  .alias("cls")
  .description(commandListObj.clear)
  .argument("<path>", "Path to the folder you want to clear.")
  .option("--yes", "Clears without question")
  .option("--time", "outputs Execution time")
  .option("--dryrun", "outputs affect of the operation, if ran")
  .option("--apath", "Show 'absolute path' after every file | folder.")
  .option("--rpath", "Show 'relative path' after every file | folder.")
  .option(
    "--depth <depth>",
    "recursive to a certain depth. e.g --> filekit clear ./ --dryrun --depth 2",
  )
  .action(async (filepath, options) => {
    await measureTime(async () => {
      await clear(filepath, options);
    }, options.time);
  });

program
  .command("delete")
  .alias("del")
  .description(commandListObj.delete)
  .argument("<path>", "Path to the folder you want to delete.")
  .option("--yes", "Deletes without Question")
  .option("--time", "outputs Execution time")
  .option("--dryrun", "outputs affect of the operation, if ran")
  .option("--apath", "Show 'absolute path' after every file | folder.")
  .option("--rpath", "Show 'relative path' after every file | folder.")
  .option(
    "--depth <depth>",
    "recursive to a certain depth. e.g --> filekit delete ./ --dryrun --depth 2",
  )
  .action(async (filepath, options) => {
    await measureTime(async () => {
      await deleteAt(filepath, options);
    }, options.time);
  });
program
  .command("copy")
  .alias("cp")
  .description(commandListObj.copy)
  .argument("<source path...>", "Path of the file or folder you want to copy.")
  .requiredOption(
    "--to <destination path>",
    "Path to the folder you want to copy it to.",
  )
  .option("--force", "Overwrites already existing file or folder.")
  .option("--time", "outputs Execution time")
  .option("--dryrun", "outputs affect of the operation, if ran")
  .option("--apath", "Show 'absolute path' after every file | folder.")
  .option("--rpath", "Show 'relative path' after every file | folder.")
  .option(
    "--depth <depth>",
    "recursive to a certain depth. e.g --> filekit copy ./ --to ../dest/ --dryrun --depth 2",
  )
  .action(async (src: string[], options: CopyOptions & TreeOptions) => {
    await measureTime(async () => {
      await copyTo(src, options);
    }, options.time);
  });
program
  .command("mkdir")
  .description(commandListObj.mkdir)
  .argument("[path]", "Path to the folder you want to create.", "./")
  .option("--time", "outputs Execution time")
  .option("--dryrun", "outputs affect of the operation, if ran")
  .action(async (path: string, options) => {
    await measureTime(async () => {
      await createFolder(path, options);
    }, options.time);
  });
program
  .command("touch")
  .alias("t")
  .description(commandListObj.touch)
  .argument("<path...>", "Path to the file you want to create.")
  .option("--force", "Builds the path to achive file creation.")
  .option("--time", "outputs Execution time")
  .option("--dryrun", "outputs affect of the operation, if ran")
  .action(
    async (
      paths: string[],
      option: { force: boolean; time: boolean; dryrun: boolean },
    ) => {
      await measureTime(async () => {
        await createFiles(paths, option);
      }, option.time);
    },
  );
program
  .command("move")
  .alias("mv")
  .description(commandListObj.move)
  .argument("<source path...>", "Path to the file or folder you want to move.")
  .requiredOption(
    "--to <destination path>",
    "Path to the folder you want to move to.",
  )
  .option("--force", "Overwrites already existing file or folder")
  .option("--time", "outputs Execution time")
  .option("--dryrun", "outputs affect of the operation, if ran")
  .option("--apath", "Show 'absolute path' after every file | folder.")
  .option("--rpath", "Show 'relative path' after every file | folder.")
  .option(
    "--depth <depth>",
    "recursive to a certain depth. e.g --> filekit move ./ --to ../dest/ --dryrun --depth 2",
  )
  .action(async (src: string[], option: CopyOptions & TreeOptions) => {
    await measureTime(async () => {
      await moveTo(src, option);
    }, option.time);
  });
program
  .command("duplicate")
  .alias("dup")
  .description(commandListObj.duplicate)
  .argument(
    "[path]",
    "Path to the folder you want to check duplicates in.",
    "./",
  )
  .option("--time", "outputs Execution time")
  .action(async (path: string, option: { time: boolean }) => {
    await measureTime(async () => {
      sucessC("finding duplicates...");
      const info = (await getDuplicates(path)) as DuplicatesMap;
      await printDuplicateInfo(info);
    }, option.time);
  });
program
  .command("hash")
  .alias("h")
  .description(commandListObj.hash)
  .argument("<path>", "Path to the file")
  .option("--time", "outputs Execution time")
  .option("--md5", "Use MD5 algorithm")
  .option("--sha256", "Use SHA-256 algorithm")
  .option("--sha512", "Use SHA-512 algorithm")
  .option("--sha1", "Use SHA-1 algorithm")
  .option("--sha384", "Use SHA-384 algorithm")
  .option("--sha224", "Use SHA-224 algorithm")
  .option("--sha3-256", "Use SHA3-256 algorithm")
  .option("--blake2b512", "Use BLAKE2b512 algorithm")
  .option("--blake2s256", "Use BLAKE2s256 algorithm")
  .action(async (path: string, option: HashOption) => {
    await measureTime(async () => {
      const algo = useHashAlgo(Object.keys(option));
      await Hash(path, algo, true);
    }, option.time);
  });
program
  .command("verify")
  .alias("vh")
  .description(commandListObj.verify)
  .argument("<path>", "Path to the file")
  .requiredOption(
    "--hash <hash>",
    "takes in a hash after --hash. e.g --> --hash <qw234rrf....>",
  )
  .option("--time", "outputs Execution time")
  .option("--md5", "Use MD5 algorithm")
  .option("--sha256", "Use SHA-256 algorithm")
  .option("--sha512", "Use SHA-512 algorithm")
  .option("--sha1", "Use SHA-1 algorithm")
  .option("--sha384", "Use SHA-384 algorithm")
  .option("--sha224", "Use SHA-224 algorithm")
  .option("--sha3-256", "Use SHA3-256 algorithm")
  .option("--blake2b512", "Use BLAKE2b512 algorithm")
  .option("--blake2s256", "Use BLAKE2s256 algorithm")
  .action(async (path: string, option) => {
    await measureTime(async () => {
      const algo = useHashAlgo(Object.keys(option));

      await verifyHash(path, algo, option);
    }, option.time);
  });

program
  .command("rename")
  .alias("re")
  .description(commandListObj.rename)
  .argument("<path>", "Path to file or folder to rename")
  .argument("<new_name>", "New name to rename")
  .option("--time", "outputs Execution time")
  .option("--dryrun", "outputs affect of the operation, if ran")
  .action(async (path: string, new_name: string, option: RenameOption) => {
    await measureTime(async () => {
      await rename(path, new_name, option);
    }, option.time);
  });
program
  .command("batch-rename")
  .alias("bre")
  .description(commandListObj.batch_rename)
  .argument("<path>", "Path to folder to rename it's content")
  .option(
    "--prefix <prefix>",
    "prefix to rename file with adeed string at start",
  )
  .option("--replace <args...>", "String to replace and its replacement")
  .option("--lowercase", "converts all file name to lowercase.")
  .option("--extention <extention>", "changes the extention of files")
  .option("--time", "outputs Execution time")
  .option("--dryrun", "outputs affect of the operation, if ran")
  .action(async (path: string, option: BatchRenameOption) => {
    await measureTime(async () => {
      await batchRename(path, option);
    }, option.time);
  });

await program.parseAsync(process.argv);
