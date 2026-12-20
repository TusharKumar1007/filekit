# PowerShell tab-completion for FileKit CLI (Windows PowerShell 5.1 & PowerShell 7+)

$script:FileKitCommands = [ordered]@{
    'info'      = 'Display detailed file metadata'
    'tree'      = 'Display directory hierarchy as a tree'
    'findin'    = 'Search files using wildcard patterns'
    'open'      = 'Open a file or folder with the default app'
    'reveal'    = 'Reveal a file or folder in the file explorer'
    'clear'     = 'Remove all contents inside a directory'
    'delete'    = 'Permanently delete a file or directory'
    'copy'      = 'Copy a file or directory'
    'mkdir'     = 'Create a new directory'
    'touch'     = 'Create one or more empty files'
    'move'      = 'Move a file or directory'
    'duplicate' = 'Scan a directory for duplicate files'
    'hash'      = 'Generate file hash (SHA-256, SHA-512, MD5, BLAKE2, etc.)'
    'verify'    = 'Verify file integrity against an expected hash'
    'rename'    = 'Rename a file or directory'
    'help'      = 'Display help for a command'
}

$script:FileKitAliases = @{
    'i'   = 'info'
    'op'  = 'open'
    'rvl' = 'reveal'
    'cls' = 'clear'
    'del' = 'delete'
    'cp'  = 'copy'
    't'   = 'touch'
    'mv'  = 'move'
    'dup' = 'duplicate'
    'h'   = 'hash'
    'vh'  = 'verify'
    're'  = 'rename'
}

$script:FileKitGlobalOptions = [ordered]@{
    '-h'        = 'Display help for command'
    '--help'    = 'Display help for command'
    '-V'        = 'Output the version number'
    '--version' = 'Output the version number'
}

$script:FileKitOptionMeta = @{
    '--json'       = 'Output in JSON format'
    '--kb'         = 'Output size in KB'
    '--mb'         = 'Output size in MB'
    '--gb'         = 'Output size in GB'
    '--apath'      = 'Show absolute path after every file or folder'
    '--rpath'      = 'Show relative path after every file or folder'
    '--depth'      = 'Recurse to a specific depth'
    '--yes'        = 'Skip confirmation prompt'
    '--dryrun'     = 'Preview operation effects without making changes'
    '--to'         = 'Destination folder path'
    '--force'      = 'Overwrite existing targets or create missing parent folders'
    '--time'       = 'Output execution time'
    '--md5'        = 'Use MD5 algorithm'
    '--sha256'     = 'Use SHA-256 algorithm'
    '--sha512'     = 'Use SHA-512 algorithm'
    '--sha1'       = 'Use SHA-1 algorithm'
    '--sha384'     = 'Use SHA-384 algorithm'
    '--sha224'     = 'Use SHA-224 algorithm'
    '--sha3-256'   = 'Use SHA3-256 algorithm'
    '--blake2b512' = 'Use BLAKE2b512 algorithm'
    '--blake2s256' = 'Use BLAKE2s256 algorithm'
    '--hash'       = 'Expected hash value to verify against'
    '-h'           = 'Display help for command'
    '--help'       = 'Display help for command'
}

$script:FileKitHashOptions = @(
    '--md5', '--sha256', '--sha512', '--sha1', '--sha384', '--sha224',
    '--sha3-256', '--blake2b512', '--blake2s256'
)

$script:FileKitCommandOptions = @{
    'info'      = @('--json', '--kb', '--mb', '--gb', '--time', '-h', '--help')
    'tree'      = @('--apath', '--rpath', '--depth', '--time', '-h', '--help')
    'findin'    = @('--apath', '--rpath', '--depth', '--time', '-h', '--help')
    'open'      = @('--time', '-h', '--help')
    'reveal'    = @('--time', '-h', '--help')
    'clear'     = @('--yes', '--dryrun', '--apath', '--rpath', '--depth', '--time', '-h', '--help')
    'delete'    = @('--yes', '--dryrun', '--apath', '--rpath', '--depth', '--time', '-h', '--help')
    'copy'      = @('--to', '--force', '--dryrun', '--apath', '--rpath', '--depth', '--time', '-h', '--help')
    'mkdir'     = @('--dryrun', '--time', '-h', '--help')
    'touch'     = @('--force', '--dryrun', '--time', '-h', '--help')
    'move'      = @('--to', '--force', '--dryrun', '--apath', '--rpath', '--depth', '--time', '-h', '--help')
    'duplicate' = @('--time', '-h', '--help')
    'hash'      = $script:FileKitHashOptions + @('--time', '-h', '--help')
    'verify'    = @('--hash') + $script:FileKitHashOptions + @('--time', '-h', '--help')
    'rename'    = @('--dryrun', '--time', '-h', '--help')
    'help'      = @()
}

Register-ArgumentCompleter -Native -CommandName @('filekit', 'filekit.exe') -ScriptBlock {
    param($wordToComplete, $commandAst, $cursorPosition)

    $elements = $commandAst.CommandElements
    $lastCompleteIndex = if ($wordToComplete -ne '') { $elements.Count - 2 } else { $elements.Count - 1 }

    $subcommand = $null
    $usedTokens = @{}
    $prevToken = ''
    $skipNext = $false

    for ($i = 1; $i -le $lastCompleteIndex; $i++) {
        $text = $elements[$i].Extent.Text
        $usedTokens[$text] = $true
        if ($i -eq $lastCompleteIndex) {
            $prevToken = $text
        }
        if ($skipNext) {
            $skipNext = $false
            continue
        }
        if ($text -in @('--hash', '--depth', '--to')) {
            $skipNext = $true
            continue
        }
        if (-not $subcommand -and -not $text.StartsWith('-')) {
            if ($script:FileKitCommands.Contains($text)) {
                $subcommand = $text
            } elseif ($script:FileKitAliases.ContainsKey($text)) {
                $subcommand = $script:FileKitAliases[$text]
            }
        }
    }

    # Waiting for subcommand or global flag
    if (-not $subcommand) {
        if ($wordToComplete -like '-*') {
            return $script:FileKitGlobalOptions.Keys |
                Where-Object { $_ -like "$wordToComplete*" } |
                ForEach-Object {
                    [System.Management.Automation.CompletionResult]::new($_, $_, 'ParameterName', $script:FileKitGlobalOptions[$_])
                }
        }

        return $script:FileKitCommands.Keys |
            Where-Object { $_ -like "$wordToComplete*" } |
            ForEach-Object {
                [System.Management.Automation.CompletionResult]::new($_, $_, 'ParameterValue', $script:FileKitCommands[$_])
            }
    }

    # For `filekit help <subcommand>`
    if ($subcommand -eq 'help' -and $wordToComplete -notlike '-*') {
        return $script:FileKitCommands.Keys |
            Where-Object { $_ -ne 'help' -and $_ -like "$wordToComplete*" } |
            ForEach-Object {
                [System.Management.Automation.CompletionResult]::new($_, $_, 'ParameterValue', $script:FileKitCommands[$_])
            }
    }

    # Value expected after --hash or --depth; do not suggest flags
    if ($prevToken -in @('--hash', '--depth')) {
        return
    }

    # Value expected after --to; fall back to native path completion
    if ($prevToken -eq '--to') {
        return
    }

    # Subcommand options
    if ($wordToComplete -like '-*') {
        $opts = $script:FileKitCommandOptions[$subcommand]
        return $opts |
            Where-Object { $_ -like "$wordToComplete*" -and -not $usedTokens.ContainsKey($_) } |
            ForEach-Object {
                [System.Management.Automation.CompletionResult]::new($_, $_, 'ParameterName', $script:FileKitOptionMeta[$_])
            }
    }

    # Return nothing so PowerShell falls back to native file/directory path completion
    return
}
