import chalk from "chalk";
export const commandListObj = {
  info: `
  ${chalk.cyan.bold("Displays detailed metadata about a file, including its size, creation date, last modified date, and extension.")}

  ${chalk.bgGreen.gray.bold("Usage:")}
    filekit info [FILEPATH]

  ${chalk.bgCyan.greenBright.bold("Example:")}
    filekit info ./document.pdf
  `,

  tree: `
  ${chalk.cyan.bold("Displays all files and directories within the specified path in a hierarchical tree structure.")}

  ${chalk.bgGreen.gray.bold("Usage:")}
    filekit tree [PATH]

  ${chalk.bgCyan.greenBright.bold("Example:")}
    filekit tree ./src
    filekit tree --depth 2
  `,

  findin: `
  ${chalk.cyan.bold("Searches for files within a directory using wildcard patterns.")}

  ${chalk.bgGreen.gray.bold("Usage:")}
    filekit findin <PATH> <PATTERN>

  Wildcards:
    *  Matches any number of characters.
    ?  Matches a single character.

  Examples:
    filekit findin ./src *.txt
    filekit findin ./assets ?logo
  `,

  open: `
  ${chalk.cyan.bold("Opens the specified file or directory using the system's default application.")}

  ${chalk.bgGreen.gray.bold("Usage:")}
    filekit open [PATH]

  ${chalk.bgCyan.greenBright.bold("Example:")}
    filekit open ./document.pdf
  `,

  reveal: `
  ${chalk.cyan.bold("Opens the directory containing the specified file in the system's file explorer.")}

  ${chalk.bgGreen.gray.bold("Usage:")}
    filekit reveal [PATH]

  ${chalk.bgCyan.greenBright.bold("Example:")}
    filekit reveal ./document.pdf
  `,

  clear: `
  ${chalk.cyan.bold("Removes all contents from the specified directory while preserving the directory ")}itself.

  ${chalk.bgGreen.gray.bold("Usage:")}
    filekit clear <PATH>

  ${chalk.bgCyan.greenBright.bold("Example:")}
    filekit clear ./temp
  `,

  delete: `
  ${chalk.cyan.bold("Permanently deletes the specified file or directory.")}

  ${chalk.bgGreen.gray.bold("Usage:")}
    filekit delete <PATH>

  ${chalk.bgCyan.greenBright.bold("Example:")}
    filekit delete ./old-folder
  `,

  copy: `
  ${chalk.cyan.bold("Copies a file or directory from the source path to the destination path.")}

  ${chalk.bgGreen.gray.bold("Usage:")}
    filekit copy <SOURCE_PATH> <DESTINATION_PATH>

  ${chalk.bgCyan.greenBright.bold("Example:")}
    filekit copy ./file.txt ./backup/file.txt
  `,

  mkdir: `
  ${chalk.cyan.bold("Creates a new directory at the specified path.")}

  ${chalk.bgGreen.gray.bold("Usage:")}
    filekit mkdir [PATH]

  ${chalk.bgCyan.greenBright.bold("Example:")}
    filekit mkdir ./new-folder
  `,

  touch: `
  ${chalk.cyan.bold("Creates a new empty file at the specified path.")}

  ${chalk.bgGreen.gray.bold("Usage:")}
    filekit touch <PATH>

  ${chalk.bgCyan.greenBright.bold("Example:")}
    filekit touch ./notes.txt
  `,

  move: `
  ${chalk.cyan.bold("Moves a file or directory from its source location to the destination location.")}

  ${chalk.bgGreen.gray.bold("Usage:")}
    filekit move <SOURCE_PATH> <DESTINATION_PATH>

  ${chalk.bgCyan.greenBright.bold("Example:")}
    filekit move ./file.txt ./documents/file.txt
  `,

  duplicate: `
  ${chalk.cyan.bold("Scans the specified directory and identifies duplicate files.")}

  ${chalk.bgGreen.gray.bold("Usage:")}
    filekit duplicate [PATH]

  ${chalk.bgCyan.greenBright.bold("Example:")}
    filekit duplicate ./downloads
  `,

  hash: `
  ${chalk.cyan.bold("Generates and displays the SHA-256 hash of the specified file.")}

  Algorithm Options:
    --sha256(by default)
    --sha512
    --md5

  ${chalk.bgGreen.gray.bold("Usage:")}
    filekit hash <FILE_PATH>
    filekit hash <FILE_PATH> --sha256
    filekit hash <FILE_PATH> --sha512
    filekit hash <FILE_PATH> --md5

  ${chalk.bgCyan.greenBright.bold("Example:")}
    filekit hash ./document.pdf --md5
  `,

  verify: `
  ${chalk.cyan.bold("Verifies a file by comparing its SHA-256 hash against a provided hash value.")}

  Algorithm Options:
    --sha256 (by default)
    --sha512
    --md5

  ${chalk.bgGreen.gray.bold("Usage:")}
  filekit verify <FILE_PATH> --hash <EXPECTED_HASH> 
  filekit verify <FILE_PATH> --hash <EXPECTED_HASH> --sha256
  filekit verify <FILE_PATH> --hash <EXPECTED_HASH> --sha512
  filekit verify <FILE_PATH> --hash <EXPECTED_HASH> --md5

  ${chalk.bgCyan.greenBright.bold("Example:")}
    filekit verify ./document.pdf --hash abc123... --sha256
  `,
  rename: `
  ${chalk.cyan.bold("Renames a file or folder")}

  ${chalk.bgGreen.gray.bold("Usage:")}
  filekit rename <FILE_PATH> <NEW_NAME_WITH_EXTENTION>

  ${chalk.bgCyan.greenBright.bold("Example:")}
    filekit rename ./app/document.pdf doc.pdf
  `,
  batch_rename: `
  ${chalk.cyan.bold("Renames all files inside a folder with a prefix added to it.")}

  ${chalk.bgGreen.gray.bold("Usage:")}
  filekit batch-rename <FOLDER_PATH> --prefix IMP_

  ${chalk.bgCyan.greenBright.bold("Example:")}
    filekit batch-rename ./documents --prefix IMP_ ---> adds prefix to file names
    filekit batch-rename ./documents --replace IMP_ VID_ ---> replaces first match. Usage <provide what to change> <provide with what to change>
    filekit batch-rename ./documents --lowercase ---> lowercase file names.
  `,
};

export const fileExtensions = {
  // JavaScript / TypeScript
  ".js": "JavaScript",
  ".mjs": "JavaScript",
  ".cjs": "JavaScript",
  ".jsx": "JavaScript React",
  ".ts": "TypeScript",
  ".tsx": "TypeScript React",

  // Web Development
  ".html": "HTML",
  ".htm": "HTML",
  ".css": "CSS",
  ".scss": "SCSS",
  ".sass": "Sass",
  ".less": "Less",
  ".vue": "Vue",
  ".svelte": "Svelte",
  ".astro": "Astro",
  ".bashrc": "bash",
  ".zshrc": "Zsh",

  // Data / Configuration
  ".json": "JSON",
  ".xml": "XML",
  ".yaml": "YAML",
  ".yml": "YAML",
  ".toml": "TOML",
  ".ini": "INI",
  ".env": "Environment File",
  ".cfg": "Configuration File",
  ".conf": "Configuration File",
  ".config": "Configuration File",
  ".lock": "Lock File",
  ".log": "Log File",

  // Text / Documentation
  ".md": "Markdown",
  ".mdx": "MDX",
  ".txt": "Plain Text",
  ".rtf": "Rich Text Format",
  ".rst": "reStructuredText",
  ".tex": "LaTeX",

  // Programming Languages
  ".py": "Python",
  ".pyw": "Python",
  ".pyc": "Python Bytecode",
  ".ipynb": "Jupyter Notebook",
  ".java": "Java",
  ".class": "Java",
  ".jar": "Java Archive",
  ".c": "C",
  ".h": "C Header",
  ".cpp": "C++",
  ".cc": "C++",
  ".cxx": "C++",
  ".hpp": "C++ Header",
  ".cs": "C#",
  ".go": "Go",
  ".rs": "Rust",
  ".rb": "Ruby",
  ".php": "PHP",
  ".swift": "Swift",
  ".kt": "Kotlin",
  ".kts": "Kotlin",
  ".dart": "Dart",
  ".lua": "Lua",
  ".r": "R",
  ".R": "R",
  ".sql": "SQL",
  ".scala": "Scala",
  ".pl": "Perl",
  ".ex": "Elixir",
  ".exs": "Elixir Script",
  ".hs": "Haskell",
  ".sh": "Shell Script",
  ".bash": "Bash",
  ".zsh": "Zsh",
  ".ps1": "PowerShell",
  ".bat": "Batch File",
  ".cmd": "Command Script",

  // Frameworks / API
  ".graphql": "GraphQL",
  ".gql": "GraphQL",
  ".proto": "Protocol Buffers",
  ".prisma": "Prisma Schema",
  ".dockerfile": "Dockerfile",

  // Office Documents
  ".pdf": "PDF",
  ".doc": "Word Document",
  ".docx": "Word Document",
  ".docm": "Word Macro-enabled Document",
  ".odt": "OpenDocument Text",
  ".xls": "Excel Spreadsheet",
  ".xlsx": "Excel Spreadsheet",
  ".xlsm": "Excel Macro-enabled Spreadsheet",
  ".xlsb": "Excel Binary Workbook",
  ".ods": "OpenDocument Spreadsheet",
  ".ppt": "PowerPoint",
  ".pptx": "PowerPoint",
  ".pptm": "PowerPoint Macro-enabled Presentation",
  ".pps": "PowerPoint Slideshow",
  ".ppsx": "PowerPoint Slideshow",
  ".odp": "OpenDocument Presentation",
  ".csv": "CSV",
  ".tsv": "TSV",

  // Images
  ".png": "PNG Image",
  ".jpg": "JPEG Image",
  ".jpeg": "JPEG Image",
  ".gif": "GIF Image",
  ".svg": "SVG Image",
  ".webp": "WebP Image",
  ".avif": "AVIF Image",
  ".ico": "Icon",
  ".bmp": "Bitmap Image",
  ".tif": "TIFF Image",
  ".tiff": "TIFF Image",
  ".heic": "HEIC Image",
  ".heif": "HEIF Image",
  ".psd": "Photoshop Document",
  ".ai": "Adobe Illustrator",
  ".eps": "Encapsulated PostScript",
  ".raw": "RAW Image",
  ".dng": "Digital Negative",

  // Audio
  ".mp3": "MP3 Audio",
  ".wav": "WAV Audio",
  ".ogg": "OGG Audio",
  ".opus": "Opus Audio",
  ".flac": "FLAC Audio",
  ".aac": "AAC Audio",
  ".m4a": "M4A Audio",
  ".wma": "Windows Media Audio",
  ".aiff": "AIFF Audio",
  ".aif": "AIFF Audio",
  ".mid": "MIDI Audio",
  ".midi": "MIDI Audio",
  ".amr": "AMR Audio",
  ".ape": "Monkey's Audio",

  // Video
  ".mp4": "MP4 Video",
  ".mkv": "Matroska Video",
  ".mov": "QuickTime Video",
  ".avi": "AVI Video",
  ".webm": "WebM Video",
  ".wmv": "Windows Media Video",
  ".flv": "Flash Video",
  ".mpeg": "MPEG Video",
  ".mpg": "MPEG Video",
  ".m4v": "M4V Video",
  ".3gp": "3GPP Video",
  ".3g2": "3GPP2 Video",
  ".mts": "AVCHD Video",
  ".m2ts": "Blu-ray Video",
  ".vob": "DVD Video",
  ".ogv": "Ogg Video",
  ".mxf": "Material Exchange Format",
  ".hevc": "HEVC Video",
  ".h264": "H.264 Video",
  ".h265": "H.265 Video",

  // Subtitles
  ".srt": "SubRip Subtitle",
  ".vtt": "WebVTT Subtitle",
  ".ass": "Advanced SubStation Alpha Subtitle",
  ".ssa": "SubStation Alpha Subtitle",
  ".sub": "Subtitle File",
  ".lrc": "Lyrics File",

  // Archives / Compressed Files
  ".zip": "ZIP Archive",
  ".rar": "RAR Archive",
  ".7z": "7-Zip Archive",
  ".tar": "TAR Archive",
  ".gz": "GZIP Archive",
  ".tgz": "Compressed TAR Archive",
  ".bz2": "BZIP2 Archive",
  ".xz": "XZ Archive",
  ".zst": "Zstandard Archive",
  ".cab": "Windows Cabinet Archive",
  ".iso": "Disk Image",
  ".dmg": "Apple Disk Image",
  ".img": "Disk Image",

  // Executables / Applications
  ".exe": "Windows Executable",
  ".msi": "Windows Installer",
  ".dll": "Dynamic Link Library",
  ".sys": "Windows System File",
  ".app": "macOS Application",
  ".deb": "Debian Package",
  ".rpm": "RPM Package",
  ".apk": "Android Package",
  ".aab": "Android App Bundle",
  ".ipa": "iOS Application Archive",
  ".appx": "Windows App Package",
  ".msix": "Windows App Package",
  ".so": "Shared Object Library",
  ".dylib": "macOS Dynamic Library",
  ".bin": "Binary File",

  // Fonts
  ".ttf": "TrueType Font",
  ".otf": "OpenType Font",
  ".woff": "Web Open Font Format",
  ".woff2": "Web Open Font Format 2",
  ".eot": "Embedded OpenType Font",

  // Database
  ".db": "Database File",
  ".sqlite": "SQLite Database",
  ".sqlite3": "SQLite Database",
  ".mdb": "Microsoft Access Database",
  ".accdb": "Microsoft Access Database",
  ".dump": "Database Dump",
  ".bson": "BSON",
  ".parquet": "Apache Parquet",

  // 3D / Design
  ".obj": "3D Object",
  ".fbx": "3D Model",
  ".stl": "3D Model",
  ".gltf": "GL Transmission Format",
  ".glb": "Binary GL Transmission Format",
  ".blend": "Blender Project",
  ".dae": "COLLADA 3D",
  ".3ds": "3D Studio Model",
  ".dwg": "AutoCAD Drawing",
  ".dxf": "Drawing Exchange Format",
  ".step": "STEP CAD Model",
  ".stp": "STEP CAD Model",

  // Game Development
  ".unity": "Unity Scene",
  ".unitypackage": "Unity Package",
  ".uasset": "Unreal Engine Asset",
  ".umap": "Unreal Engine Map",
  ".godot": "Godot Project",
  ".tscn": "Godot Scene",
  ".tres": "Godot Resource",
  ".gd": "GDScript",

  // Machine Learning
  ".onnx": "ONNX Model",
  ".pt": "PyTorch Model",
  ".pth": "PyTorch Model",
  ".pkl": "Python Pickle",
  ".safetensors": "SafeTensors Model",
  ".gguf": "GGUF Model",
  ".h5": "HDF5 File",
  ".keras": "Keras Model",
  ".tflite": "TensorFlow Lite Model",

  // Certificates / Keys
  ".pem": "PEM Certificate",
  ".crt": "Certificate",
  ".cer": "Certificate",
  ".der": "DER Certificate",
  ".p12": "PKCS#12 Certificate",
  ".pfx": "Personal Information Exchange",
  ".key": "Private Key",
  ".pub": "Public Key",
  ".gpg": "GPG Encrypted File",
  ".pgp": "PGP Encrypted File",

  // Email / Calendar / Contacts
  ".eml": "Email Message",
  ".msg": "Outlook Email Message",
  ".mbox": "Mailbox File",
  ".ics": "Calendar File",
  ".vcf": "vCard Contact",

  // Other Common Files
  ".torrent": "BitTorrent File",
  ".patch": "Patch File",
  ".diff": "Diff File",
  ".bak": "Backup File",
  ".tmp": "Temporary File",
  ".temp": "Temporary File",
  ".swp": "Swap File",
  ".manifest": "Manifest File",
  ".checksum": "Checksum File",
  ".sha256": "SHA-256 Checksum",
  ".md5": "MD5 Checksum",
  ".url": "Internet Shortcut",
  ".lnk": "Windows Shortcut",
  ".reg": "Windows Registry File",
  ".plist": "Property List",
  ".crx": "Chrome Extension",
  ".xpi": "Firefox Extension",
  ".vsix": "Visual Studio Extension",
};
