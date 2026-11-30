# FileKit

**Package:** `@tusharkumar1007/filekit`  
**CLI binary:** `filekit`  
**Repository:** [https://github.com/TusharKumar1007/filekit](https://github.com/TusharKumar1007/filekit)

FileKit is a Node.js command-line toolkit for inspecting, searching, opening, creating, copying, moving, clearing, deleting, deduplicating, and hashing/verifying files and directories.

---

## Prerequisites and Compatibility

- **Windows Standalone Installer:** Requires **no** Node.js installation — `FileKit-Setup-<version>.exe` bundles a standalone `filekit.exe` binary.
- **npm / Source Install:**
  - **Node.js:** `>=20` (as specified in `package.json` `engines.node`). The project uses ES Modules (`"type": "module"`) and Node.js built-in modules (`node:fs/promises`, `node:path`, `node:child_process`, `node:crypto`, `node:perf_hooks`, `node:readline/promises`).
  - **npm:** Needed to install the package or manage dependencies (`commander`, `chalk`, and `devDependencies` such as `typescript` and `@yao-pkg/pkg`).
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
npm install -g @tusharkumar1007/filekit
```

Or run without installing globally:

```bash
npx @tusharkumar1007/filekit --help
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
| `-V`, `--version` | Output the CLI version (`1.0.1`) |
| `-h`, `--help` | Display help for the CLI or a specific command |
| `help [command]` | Display help for a specific command |

> **Command Aliases:** None of the FileKit subcommands define command aliases.

### Execution Timing (`--time`) and Styled Output

- **`--time` flag (all subcommands):** Every subcommand supports `--time` to measure and print execution duration (`Completed in <duration>`) using `node:perf_hooks` (`performance.now()`). Duration automatically scales across `ms`, `seconds`, `min ... sec`, and `hr ... min ... sec`.
- **Colorized terminal output:** Output uses `chalk` for status prefixes (`✔` success, `⚠` warnings, `✖` errors), highlighted paths/flags, and formatted metadata labels.

---

## CLI Commands

### 1. `info`

Displays metadata for a file or directory, including name, type (mapped from known file extensions or `"Folder"`), resolved location, creation time, last modified time, extension (for files), size, and recursive file/folder counts (for directories).

- **Syntax:** `filekit info [options] <path>`
- **Aliases:** None
- **Arguments:**
  - `<path>` *(required)* — Path to the file or directory (also supports `.` and `./`).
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
filekit info ./package.json
filekit info ./src --mb
filekit info ./package.json --kb --json --time
```

---

### 2. `tree`

Recursively prints all nested files and folders under the specified directory in a tree format.

- **Syntax:** `filekit tree [options] <path>`
- **Aliases:** None
- **Arguments:**
  - `<path>` *(required)* — Folder path.
- **Options:**
  - `--full` — Show the joined path in parentheses after every file or folder name. *(Default: `false`)*
  - `--time` — Output command execution time.

**Examples:**

```bash
filekit tree ./src
filekit tree ./src --full --time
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
  - `--full` — Show the full path in parentheses after every matched file or folder. *(Default: `false`)*
  - `--time` — Output command execution time.

**Examples:**

```bash
filekit findin ./src "*.ts"
filekit findin ./src "?info"
filekit findin ./src "package.json" --full --time
```

---

### 4. `open`

Opens a file or folder with the operating system's default handler (`explorer.exe` on Windows, `open` on macOS, `xdg-open` on other platforms).

- **Syntax:** `filekit open [options] <path>`
- **Aliases:** None
- **Arguments:**
  - `<path>` *(required)* — Path of the file or folder to open.
- **Options:**
  - `--time` — Output command execution time.

**Examples:**

```bash
filekit open ./package.json
filekit open ./src --time
```

---

### 5. `reveal`

Reveals a file in its containing folder or opens a directory using the platform file manager (`explorer.exe` on Windows, `open` on macOS, `xdg-open` on other platforms). For files, it passes `"/select,"` before the resolved file path.

- **Syntax:** `filekit reveal [options] <path>`
- **Aliases:** None
- **Arguments:**
  - `<path>` *(required)* — Path to the file or folder to reveal.
- **Options:**
  - `--time` — Output command execution time.

**Examples:**

```bash
filekit reveal ./src/main.ts
filekit reveal ./src --time
```

---

### 6. `clear`

Removes all contents inside a directory recursively while preserving the directory itself. Prompts `(y/n)` for each top-level entry unless `--yes` is passed.

- **Syntax:** `filekit clear [options] <path>`
- **Aliases:** None
- **Arguments:**
  - `<path>` *(required)* — Path to the folder to clear.
- **Options:**
  - `--yes` — Clear all contents without confirmation prompts. *(Default: `false`)*
  - `--time` — Output command execution time.
- **Safety Behavior:**
  - Rejects empty/whitespace paths, filesystem roots, symbolic links, non-directory paths, and ancestors of the current working directory.

**Examples:**

```bash
filekit clear ./temp-output
filekit clear ./temp-output --yes --time
```

---

### 7. `delete`

Permanently deletes a file or directory (recursively) at the specified path. Prompts `Are you sure (y/n):` unless `--yes` is passed.

- **Syntax:** `filekit delete [options] <path>`
- **Aliases:** None
- **Arguments:**
  - `<path>` *(required)* — Path to the file or folder to delete.
- **Options:**
  - `--yes` — Delete without confirmation prompt. *(Default: `false`)*
  - `--time` — Output command execution time.
- **Safety Behavior:**
  - Rejects empty/whitespace paths, the current working directory, ancestors/parents of the current working directory, filesystem roots, and symbolic links.

**Examples:**

```bash
filekit delete ./old-file.txt
filekit delete ./temp-folder --yes --time
```

---

### 8. `copy`

Copies a file or folder into a destination directory (`<destination path>/<source basename>`). Creates the destination directory recursively if it does not exist.

- **Syntax:** `filekit copy [options] <source path> <destination path>`
- **Aliases:** None
- **Arguments:**
  - `<source path>` *(required)* — Path of the file or folder to copy.
  - `<destination path>` *(required)* — Path to the destination folder.
- **Options:**
  - `--force` — Overwrite an already existing file or folder at the destination. *(Default: `false`; fails if target already exists)*
  - `--time` — Output command execution time.
- **Safety Behavior:**
  - Rejects copying an ancestor of the current working directory.
  - Rejects copying a directory into itself or one of its subdirectories.

**Examples:**

```bash
filekit copy ./notes.txt ./backup
filekit copy ./assets ./dist-assets --force --time
```

---

### 9. `mkdir`

Creates a new directory at the given path. Its parent directory must already exist (non-recursive).

- **Syntax:** `filekit mkdir [options] <path>`
- **Aliases:** None
- **Arguments:**
  - `<path>` *(required)* — Path to the folder to create.
- **Options:**
  - `--time` — Output command execution time.

**Examples:**

```bash
filekit mkdir ./logs
filekit mkdir ./logs --time
```

---

### 10. `touch`

Creates one or more empty files at the specified paths without overwriting existing files.

- **Syntax:** `filekit touch [options] <path...>`
- **Aliases:** None
- **Arguments:**
  - `<path...>` *(required, variadic)* — One or more file paths to create.
- **Options:**
  - `--force` — Automatically create missing parent directories before creating each file. *(Default: `false`; fails if parent directory does not exist)*
  - `--time` — Output command execution time.

**Examples:**

```bash
filekit touch ./notes.txt
filekit touch ./a.txt ./b.txt
filekit touch ./nested/dir/app.log --force --time
```

---

### 11. `move`

Moves a file or folder into an existing destination directory (`<destination path>/<source basename>`).

- **Syntax:** `filekit move [options] <source path> <destination path>`
- **Aliases:** None
- **Arguments:**
  - `<source path>` *(required)* — Path to the file or folder to move.
  - `<destination path>` *(required)* — Path to an existing destination directory.
- **Options:**
  - `--force` — Overwrite an already existing file or folder at the destination (copies recursively then removes the source). *(Default: `false`; uses `fs.rename` and fails if target exists or across filesystems with `EXDEV`)*
  - `--time` — Output command execution time.
- **Safety Behavior:**
  - Rejects non-directory destinations.
  - Rejects moving an ancestor of the current working directory.
  - Rejects moving a directory into itself or one of its subdirectories.

**Examples:**

```bash
filekit move ./draft.txt ./archive
filekit move ./build-temp ./archive --force --time
```

---

### 12. `duplicate`

Recursively scans a directory, hashes files, and identifies duplicate files. Displays each duplicate group's hash, file paths, wasted space (`KB`/`MB`), and an overall summary (`Duplicate groups`, `Duplicate files`, `Total wasted space`).

- **Syntax:** `filekit duplicate [options] <path>`
- **Aliases:** None
- **Arguments:**
  - `<path>` *(required)* — Path to the directory to scan for duplicates.
- **Options:**
  - `--time` — Output command execution time.

**Examples:**

```bash
filekit duplicate ./downloads
filekit duplicate ./assets --time
```

---

### 13. `hash`

Computes and prints the cryptographic hash of a file.

- **Syntax:** `filekit hash [options] <path>`
- **Aliases:** None
- **Arguments:**
  - `<path>` *(required)* — Path to the file.
- **Options:**
  - `--sha256` — Use the SHA-256 algorithm. *(Default)*
  - `--sha512` — Use the SHA-512 algorithm.
  - `--md5` — Use the MD5 algorithm.
  - `--time` — Output command execution time.
- **Defaults:** Uses `sha256` by default. If multiple algorithm flags are supplied, precedence is `--md5` > `--sha512` > `--sha256`.

**Examples:**

```bash
filekit hash ./document.pdf
filekit hash ./document.pdf --sha512 --time
filekit hash ./archive.zip --md5
```

---

### 14. `verify`

Verifies a file's integrity by computing its hash and comparing it against an expected hash value.

- **Syntax:** `filekit verify [options] <path>`
- **Aliases:** None
- **Arguments:**
  - `<path>` *(required)* — Path to the file.
- **Options:**
  - `--hash <hash>` *(required)* — Expected hash string to compare against.
  - `--sha256` — Use the SHA-256 algorithm. *(Default)*
  - `--sha512` — Use the SHA-512 algorithm.
  - `--md5` — Use the MD5 algorithm.
  - `--time` — Output command execution time.
- **Defaults:** Uses `sha256` by default. If multiple algorithm flags are supplied, precedence is `--md5` > `--sha512` > `--sha256`.

**Examples:**

```bash
filekit verify ./document.pdf --hash e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855
filekit verify ./archive.zip --hash d41d8cd98f00b204e9800998ecf8427e --md5 --time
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
