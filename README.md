# FileKit

**Package:** `@tushardev01/filekit`  
**CLI binary:** `filekit`  
**Repository:** [https://github.com/TusharKumar1007/filekit](https://github.com/TusharKumar1007/filekit)

FileKit is a Node.js command-line toolkit for inspecting, searching, opening, creating, renaming, copying, moving, clearing, deleting, deduplicating, and hashing/verifying files and directories.

---

## Prerequisites and Compatibility

- **Windows Standalone Installer:** Requires **no** Node.js installation — `FileKit-Setup-<version>.exe` bundles a standalone `filekit.exe` binary.
- **npm / Source Install:**
  - **Node.js:** `>=20` (as specified in `package.json` `engines.node`). The project uses ES Modules (`"type": "module"`) and Node.js built-in modules (`node:fs/promises`, `node:path`, `node:child_process`, `node:crypto`, `node:perf_hooks`, `node:readline/promises`).
  - **npm:** Needed to install the package or manage dependencies (`commander`, `chalk`, `p-limit`, and `devDependencies` such as `typescript` and `@yao-pkg/pkg`).
  - **TypeScript (`tsc`):** Included in `package.json` `devDependencies` (`typescript`) for building from source with `npm run build`.
- **Platform notes for `open` and `reveal`:**
  - **Windows (`win32`):** Uses `explorer.exe`.
  - **macOS (`darwin`):** Uses `open`.
  - **Linux / other platforms:** Uses `xdg-open`.
  - Note: For files, `reveal` passes `"/select,"` as an argument alongside the resolved path (Windows Explorer syntax).

---

## Installation

### Windows Installer (Recommended for Windows)

No Node.js installation required:

1. Download the latest `FileKit-Setup-<version>.exe` from [GitHub Releases](https://github.com/TusharKumar1007/filekit/releases).
2. Run the installer. It installs `filekit.exe` into `%LOCALAPPDATA%\Programs\FileKit`, adds it to your user `PATH`, and (by default) enables shell tab-completion for **PowerShell 7+**, **Windows PowerShell 5.1**, and **Git Bash**.
3. Open a new terminal and verify:

```powershell
filekit --version
```

- **Updating:** Download and run the newer `FileKit-Setup-<version>.exe` — it detects your existing installation and upgrades it in-place.
- **Windows PowerShell 5.1 note:** If PowerShell blocks profile scripts (`Restricted` execution policy), run once:

```powershell
Set-ExecutionPolicy -Scope CurrentUser RemoteSigned
```

### Install from npm

Install globally to use the `filekit` command anywhere:

```bash
npm install -g @tushardev01/filekit
```

Or run without installing globally:

```bash
npx @tushardev01/filekit --help
```

### Install from source

```bash
git clone https://github.com/TusharKumar1007/filekit.git
cd filekit
npm install
npm run build
```

To link the `filekit` binary globally from your local clone:

```bash
npm link
```

Or run the compiled entry point directly:

```bash
node ./dist/main.js --help
```

---

## Shell Autocomplete

Completion scripts for popular shells are located in [`src/completions/`](./src/completions):

- **PowerShell (5.1 & 7+):** [`src/completions/filekit.ps1`](./src/completions/filekit.ps1) *(configured automatically by the Windows installer)*  
  Manual setup in `$PROFILE`:
  ```powershell
  . "C:\path\to\filekit\src\completions\filekit.ps1"
  ```
- **Bash (Linux, macOS, WSL, Git Bash):** [`src/completions/filekit.bash`](./src/completions/filekit.bash) *(configured in `~/.bashrc` by the Windows installer)*  
  Manual setup in `~/.bashrc`:
  ```bash
  source /path/to/filekit/src/completions/filekit.bash
  ```
- **Zsh:** [`src/completions/filekit.zsh`](./src/completions/filekit.zsh)  
  Manual setup in `~/.zshrc`:
  ```zsh
  source /path/to/filekit/src/completions/filekit.zsh
  ```
  *(Or copy it into a directory in your `$fpath` as `_filekit`.)*
- **Fish:** [`src/completions/filekit.fish`](./src/completions/filekit.fish)  
  Copy to your Fish completions directory:
  ```fish
  cp /path/to/filekit/src/completions/filekit.fish ~/.config/fish/completions/filekit.fish
  ```

---

## Usage

```bash
filekit [options] [command]
```

### Global Options and Built-in Help

| Flag / Command | Description |
| --- | --- |
| `-V`, `--version` | Output the CLI version (`1.0.6` in `src/commands/commander.ts`; `package.json` version is `1.0.6`) |
| `-h`, `--help` | Display help for the CLI or a specific command |
| `help [command]` | Display help for a specific command |

> **Command Aliases:** Most FileKit subcommands define short aliases (listed in each command section below). `tree`, `findin`, and `mkdir` do not define aliases.

### Execution Timing (`--time`) and Styled Output

- **`--time` flag (all subcommands):** Every subcommand supports `--time` to measure and print execution duration (`Completed in <duration>`) using `node:perf_hooks` (`performance.now()`). Duration automatically scales across `ms`, `seconds`, `min ... sec`, and `hr ... min ... sec`.
- **Colorized terminal output:** Output uses `chalk` for status prefixes (`✔` success, `⚠` warnings, `✖` errors), highlighted paths/flags, and formatted metadata labels.

---

## CLI Commands

### 1. `info`

Displays metadata for a file or directory, including name, type (mapped from known file extensions or `"Folder"`), resolved location, creation time, last modified time, extension (for files), size, and recursive file/folder counts (for directories).

- **Syntax:** `filekit info [options] [path]`
- **Aliases:** `i`
- **Arguments:**
  - `[path]` *(optional, default: `"./"`)* — Path to the file or directory (also supports `.` and `./`).
- **Options:**
  - `--json` — Output metadata in JSON format (`JSON.stringify(..., null, 2)`). *(Default: `false`, prints formatted key-value lines)*
  - `--kb` — Output size in KB (`2` decimal places).
  - `--mb` — Output size in MB (`2` decimal places).
  - `--gb` — Output size in GB (`2` decimal places).
  - `--time` — Output command execution time.
- **Defaults:**
  - Output format: Human-readable key-value lines (`File Name`, `Type`, `Location`, `Created At`, `Modify At`, plus `Extension` for files or `Files`/`Folders` for directories, and `File Size`).
  - Size unit: `Bytes`. If multiple size flags are supplied, precedence is `--mb` > `--gb` > `--kb` > `Bytes`.

**Examples:**

```bash
filekit info
filekit info ./package.json
filekit info ./src --mb
filekit info ./package.json --kb --json --time
```

---

### 2. `tree`

Recursively prints all nested files and folders under the specified directory in a tree format.

- **Syntax:** `filekit tree [options] [path]`
- **Aliases:** None
- **Arguments:**
  - `[path]` *(optional, default: `"./"`)* — Folder path.
- **Options:**
  - `--apath` — Show the absolute path in parentheses after every file or folder name. *(Default: `false`)*
  - `--rpath` — Show the relative path in parentheses after every file or folder name. *(Default: `false`)*
  - `--depth <depth>` — Recurse up to the specified depth (e.g., `--depth 2`).
  - `--time` — Output command execution time.

**Examples:**

```bash
filekit tree
filekit tree ./src --depth 2
filekit tree ./src --apath --time
filekit tree ./src --rpath
```

---

### 3. `findin`

Recursively searches a directory for files matching a wildcard pattern and prints the matching directory tree (only directories containing matching files are displayed). Matching is case-insensitive.

- **Syntax:** `filekit findin [options] <path> <wildcard>`
- **Aliases:** None
- **Arguments:**
  - `<path>` *(required)* — Search folder path (must be an existing directory).
  - `<wildcard>` *(required)* — Wildcard pattern or filename:
    - `*<text>` — Matches if the full filename **or** filename without extension ends with `<text>` (e.g., `*.ts`, `*config`).
    - `?<text>` — Matches if the full filename **or** filename without extension starts with `<text>` (e.g., `?main`).
    - Any other value — Exact case-insensitive match against the full filename.
- **Options:**
  - `--apath` — Show the absolute path in parentheses after every matched file or folder. *(Default: `false`)*
  - `--rpath` — Show the relative path in parentheses after every matched file or folder. *(Default: `false`)*
  - `--depth <depth>` — Recurse up to the specified depth (e.g., `--depth 2`).
  - `--time` — Output command execution time.

**Examples:**

```bash
filekit findin ./src "*.ts"
filekit findin ./src "?info" --depth 2
filekit findin ./src "package.json" --apath --time
```

---

### 4. `open`

Opens a file or folder with the operating system's default handler (`explorer.exe` on Windows, `open` on macOS, `xdg-open` on other platforms).

- **Syntax:** `filekit open [options] [path]`
- **Aliases:** `op`
- **Arguments:**
  - `[path]` *(optional, default: `"./"`)* — Path of the file or folder to open.
- **Options:**
  - `--time` — Output command execution time.

**Examples:**

```bash
filekit open
filekit open ./package.json
filekit open ./src --time
```

---

### 5. `reveal`

Reveals a file in its containing folder or opens a directory using the platform file manager (`explorer.exe` on Windows, `open` on macOS, `xdg-open` on other platforms). For files, it passes `"/select,"` before the resolved file path.

- **Syntax:** `filekit reveal [options] [path]`
- **Aliases:** `rvl`
- **Arguments:**
  - `[path]` *(optional, default: `"./"`)* — Path to the file or folder to reveal.
- **Options:**
  - `--time` — Output command execution time.

**Examples:**

```bash
filekit reveal
filekit reveal ./src/main.ts
filekit reveal ./src --time
```

---

### 6. `clear`

Removes all contents inside a directory recursively while preserving the directory itself. Prompts `(y/n)` for each top-level entry unless `--yes` is passed.

- **Syntax:** `filekit clear [options] <path>`
- **Aliases:** `cls`
- **Arguments:**
  - `<path>` *(required)* — Path to the folder to clear.
- **Options:**
  - `--yes` — Clear all contents without confirmation prompts. *(Default: `false`)*
  - `--dryrun` — Preview entries that would be affected without removing anything.
  - `--apath` — Show the absolute path in parentheses after every entry in `--dryrun` output. *(Default: `false`)*
  - `--rpath` — Show the relative path in parentheses after every entry in `--dryrun` output. *(Default: `false`)*
  - `--depth <depth>` — Accepted by the CLI; note that `clear --dryrun` currently passes `depth: "0"` internally and previews top-level entries.
  - `--time` — Output command execution time.
- **Safety Behavior:**
  - Rejects empty/whitespace paths, filesystem roots, symbolic links, non-directory paths, and ancestors of the current working directory.

**Examples:**

```bash
filekit clear ./temp-output
filekit clear ./temp-output --dryrun
filekit clear ./temp-output --yes --time
```

---

### 7. `delete`

Permanently deletes a file or directory (recursively) at the specified path. Prompts `Are you sure, you want to delete '<path>' (y/n):` unless `--yes` is passed.

- **Syntax:** `filekit delete [options] <path>`
- **Aliases:** `del`
- **Arguments:**
  - `<path>` *(required)* — Path to the file or folder to delete.
- **Options:**
  - `--yes` — Delete without confirmation prompt. *(Default: `false`)*
  - `--dryrun` — Preview what would be deleted without removing anything. For directories, prints the tree up to `--depth` (defaults to `0` when omitted).
  - `--apath` — Show the absolute path in `--dryrun` output. *(Default: `false`)*
  - `--rpath` — Show the relative path in `--dryrun` output. *(Default: `false`)*
  - `--depth <depth>` — Maximum recursion depth for `--dryrun` preview. *(Default when omitted: `0`)*
  - `--time` — Output command execution time.
- **Safety Behavior:**
  - Rejects empty/whitespace paths, the current working directory, ancestors/parents of the current working directory, filesystem roots, and symbolic links.

**Examples:**

```bash
filekit delete ./old-file.txt
filekit delete ./temp-folder --dryrun --depth 2
filekit delete ./temp-folder --yes --time
```

---

### 8. `copy`

Copies one or more files or folders into a destination directory (`<destination path>/<source basename>`). Creates the destination directory recursively if it does not exist (when not using `--dryrun`).

- **Syntax:** `filekit copy [options] <source path...> --to <destination path>`
- **Aliases:** `cp`
- **Arguments:**
  - `<source path...>` *(required, variadic)* — One or more paths of files or folders to copy.
- **Options:**
  - `--to <destination path>` *(required)* — Path to the destination folder.
  - `--force` — Overwrite matching already existing files or folders at the destination. *(Default: `false`; logs a warning and skips overwriting if target already exists)*
  - `--dryrun` — Preview which files and folders would be copied to the resolved destination without modifying the filesystem. For directories, prints the tree up to `--depth` (defaults to `0` when omitted).
  - `--apath` — Show the absolute path in `--dryrun` preview (for files and directory tree output). *(Default: `false`)*
  - `--rpath` — Show the relative path in `--dryrun` preview for directory tree output. *(Default: `false`)*
  - `--depth <depth>` — Maximum recursion depth for directory trees in `--dryrun` preview. *(Default when omitted: `0`)*
  - `--time` — Output command execution time.
- **Concurrency:**
  - Multiple source paths are processed concurrently using `p-limit` with a concurrency limit of `2`.
- **Safety and Error Behavior:**
  - Rejects copying an ancestor of the current working directory.
  - Rejects copying a directory into itself or one of its subdirectories.
  - Handles errors per source item: invalid paths (`ENOENT`) and other errors are logged via `errorC`, while existing targets without `--force` (`EEXIST`) are logged as warnings via `warningC`. Errors do not throw out of `copy` and do not set `process.exitCode`.

**Examples:**

```bash
filekit copy ./notes.txt --to ./backup
filekit copy ./a.txt ./b.txt --to ./backup
filekit copy ./assets --to ./dist-assets --dryrun --depth 2
filekit copy ./assets --to ./dist-assets --force --time
```

---

### 9. `mkdir`

Creates a new directory at the given path. Its parent directory must already exist (non-recursive).

- **Syntax:** `filekit mkdir [options] [path]`
- **Aliases:** None
- **Arguments:**
  - `[path]` *(optional, default: `"./"`)* — Path to the folder to create.
- **Options:**
  - `--dryrun` — Preview the parent directory and folder name that would be created without modifying the filesystem.
  - `--time` — Output command execution time.

**Examples:**

```bash
filekit mkdir ./logs
filekit mkdir ./logs --dryrun
filekit mkdir ./logs --time
```

---

### 10. `touch`

Creates one or more empty files at the specified paths without overwriting existing files.

- **Syntax:** `filekit touch [options] <path...>`
- **Aliases:** `t`
- **Arguments:**
  - `<path...>` *(required, variadic)* — One or more file paths to create.
- **Options:**
  - `--force` — Automatically create missing parent directories before creating each file. *(Default: `false`; fails if parent directory does not exist)*
  - `--dryrun` — Preview the resolved file paths that would be created without modifying the filesystem.
  - `--time` — Output command execution time.

**Examples:**

```bash
filekit touch ./notes.txt
filekit touch ./a.txt ./b.txt
filekit touch ./nested/dir/app.log --dryrun
filekit touch ./nested/dir/app.log --force --time
```

---

### 11. `move`

Moves one or more files or folders into an existing destination directory (`<destination path>/<source basename>`).

- **Syntax:** `filekit move [options] <source path...> --to <destination path>`
- **Aliases:** `mv`
- **Arguments:**
  - `<source path...>` *(required, variadic)* — One or more paths of files or folders to move.
- **Options:**
  - `--to <destination path>` *(required)* — Path to an existing destination directory.
  - `--force` — Overwrite an already existing file or folder at the destination (copies recursively with `force: true` and `errorOnExist: false`, then removes the source with `fs.rm(..., { recursive: true, force: true })`). *(Default: `false`; fails with an `EEXIST` warning if target exists)*
  - `--dryrun` — Preview which files and folders would be moved to the resolved destination without modifying the filesystem. Directories that already exist at the destination are labeled `(Overwrite)`. For directories, prints the tree up to `--depth` (defaults to `0` when omitted).
  - `--apath` — Show the absolute path in `--dryrun` preview (for files and directory tree output). *(Default: `false`)*
  - `--rpath` — Show the relative path in `--dryrun` preview for directory tree output. *(Default: `false`)*
  - `--depth <depth>` — Maximum recursion depth for directory trees in `--dryrun` preview. *(Default when omitted: `0`)*
  - `--time` — Output command execution time.
- **Concurrency:**
  - Multiple source paths are processed concurrently using `p-limit` with a concurrency limit of `2`.
- **Cross-Filesystem Move Fallback (`EXDEV`):**
  - When the destination does not already exist, `move` first attempts `fs.rename`.
  - If `fs.rename` fails with `EXDEV` (cross-device move across different filesystems), it automatically falls back to copying recursively (`fs.cp` with `recursive: true`, `errorOnExist: true`, `force: false`) and then removing the source (`fs.rm` with `recursive: true`, `force: true`).
  - Non-`EXDEV` errors from `fs.rename` are rethrown and handled as errors.
- **Safety and Error Behavior:**
  - Rejects non-directory destinations.
  - Rejects moving an ancestor of the current working directory.
  - Rejects moving a directory into itself or one of its subdirectories.
  - Errors per source item are logged (`ENOENT` and general errors via `errorC`; `EEXIST` without `--force` via `warningC`), set `process.exitCode = 1`, and return `false`.

**Examples:**

```bash
filekit move ./draft.txt --to ./archive
filekit move ./draft.txt ./notes.txt --to ./archive
filekit move ./build-temp --to ./archive --dryrun --depth 2
filekit move ./build-temp --to ./archive --force --time
```

---

### 12. `duplicate`

Recursively scans a directory, hashes files, and identifies duplicate files. Displays each duplicate group's hash, file paths, wasted space (`KB`/`MB`), and an overall summary (`Duplicate groups`, `Duplicate files`, `Total wasted space`).

- **Syntax:** `filekit duplicate [options] [path]`
- **Aliases:** `dup`
- **Arguments:**
  - `[path]` *(optional, default: `"./"`)* — Path to the directory to scan for duplicates.
- **Options:**
  - `--time` — Output command execution time.

**Examples:**

```bash
filekit duplicate
filekit duplicate ./downloads
filekit duplicate ./assets --time
```

---

### 13. `hash`

Computes and prints the cryptographic hash of a file.

- **Syntax:** `filekit hash [options] <path>`
- **Aliases:** `h`
- **Arguments:**
  - `<path>` *(required)* — Path to the file.
- **Options:**
  - `--sha256` — Use the SHA-256 algorithm. *(Default)*
  - `--sha512` — Use the SHA-512 algorithm.
  - `--sha384` — Use the SHA-384 algorithm.
  - `--sha224` — Use the SHA-224 algorithm.
  - `--sha1` — Use the SHA-1 algorithm.
  - `--sha3-256` — Use the SHA3-256 algorithm.
  - `--blake2b512` — Use the BLAKE2b512 algorithm.
  - `--blake2s256` — Use the BLAKE2s256 algorithm.
  - `--md5` — Use the MD5 algorithm.
  - `--time` — Output command execution time.
- **Defaults:** Uses `sha256` by default. If multiple algorithm flags are supplied, `useHashAlgo` iterates through the parsed option keys in order, so the last matching flag takes precedence.

**Examples:**

```bash
filekit hash ./document.pdf
filekit hash ./document.pdf --sha512 --time
filekit hash ./archive.zip --blake2b512
filekit hash ./archive.zip --md5
```

---

### 14. `verify`

Verifies a file's integrity by computing its hash and comparing it against an expected hash value.

- **Syntax:** `filekit verify [options] <path>`
- **Aliases:** `vh`
- **Arguments:**
  - `<path>` *(required)* — Path to the file.
- **Options:**
  - `--hash <hash>` *(required)* — Expected hash string to compare against.
  - `--sha256` — Use the SHA-256 algorithm. *(Default)*
  - `--sha512` — Use the SHA-512 algorithm.
  - `--sha384` — Use the SHA-384 algorithm.
  - `--sha224` — Use the SHA-224 algorithm.
  - `--sha1` — Use the SHA-1 algorithm.
  - `--sha3-256` — Use the SHA3-256 algorithm.
  - `--blake2b512` — Use the BLAKE2b512 algorithm.
  - `--blake2s256` — Use the BLAKE2s256 algorithm.
  - `--md5` — Use the MD5 algorithm.
  - `--time` — Output command execution time.
- **Defaults:** Uses `sha256` by default. If multiple algorithm flags are supplied, `useHashAlgo` iterates through the parsed option keys in order, so the last matching flag takes precedence.

**Examples:**

```bash
filekit verify ./document.pdf --hash e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855
filekit verify ./archive.zip --hash d41d8cd98f00b204e9800998ecf8427e --md5 --time
```

---

### 15. `rename`

Renames a file or folder in place (within its current parent directory).

- **Syntax:** `filekit rename [options] <path> <new_name>`
- **Aliases:** `re`
- **Arguments:**
  - `<path>` *(required)* — Path to the file or folder to rename.
  - `<new_name>` *(required)* — New name for the file or folder (must be a single name, not a path).
- **Options:**
  - `--dryrun` — Preview the rename operation without modifying the filesystem.
  - `--time` — Output command execution time.
- **Safety and Error Behavior:**
  - Rejects `<new_name>` values containing `/` or `\`, as well as `.` and `..`.
  - Uses `fs.rename` within the target's parent directory.
  - Handles `ENOENT`, `EACCES`, `EPERM`, `EBUSY`, `EXDEV`, and general errors.

**Examples:**

```bash
filekit rename ./draft.txt final.txt
filekit rename ./old-folder new-folder --dryrun
filekit rename ./notes.md readme.md --time
```

---

## Development and Build

TypeScript configuration (`tsconfig.json`) compiles sources from `./src` into `./dist` targeting `ES2022` with `NodeNext` module resolution, strict type checking, source maps, and `.d.ts` declarations.

### Available npm Scripts

| Script | Command | Description |
| --- | --- | --- |
| `npm run build` | `tsc` | Compiles TypeScript source files from `src/` to `dist/`. |
| `npm start` | `node ./dist/main.js` | Runs the compiled CLI entry point. |
| `npm run dev` | `npm run build && node ./dist/main.js` | Rebuilds and runs the CLI entry point. |
| `npm run prepack` | `npm run build` | Lifecycle script that builds `dist/` before packing. |

To run a CLI command locally during development without linking globally:

```bash
npm run build
node ./dist/main.js info ./package.json --time
```

To build the standalone Windows executable with `@yao-pkg/pkg`:

```bash
npm run build
npx pkg . --targets node22-win-x64 --sea --output release/filekit-win-x64.exe
```

---

## Links

- **GitHub Repository:** [https://github.com/TusharKumar1007/filekit](https://github.com/TusharKumar1007/filekit)
- **Bug Tracker / Issues:** [https://github.com/TusharKumar1007/filekit/issues](https://github.com/TusharKumar1007/filekit/issues)

---

## License

This project is licensed under the MIT License — see the [LICENSE](./LICENSE) file for details.
