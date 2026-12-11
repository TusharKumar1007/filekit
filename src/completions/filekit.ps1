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
    'hash'      = 'Generate file hash (SHA-256, SHA-512, MD5)'
    'verify'    = 'Verify file integrity against an expected hash'
    'help'      = 'Display help for a command'
}

$script:FileKitGlobalOptions = [ordered]@{
    '-h'        = 'Display help for command'
    '--help'    = 'Display help for command'
    '-V'        = 'Output the version number'
    '--version' = 'Output the version number'
}

$script:FileKitOptionMeta = @{
    '--json'   = 'Output in JSON format'
    '--kb'     = 'Output size in KB'
    '--mb'     = 'Output size in MB'
    '--gb'     = 'Output size in GB'
    '--apath'   = 'Show absolute path for each item'
    '--rpath'   = 'Show relative path for each item'
    '--yes'    = 'Skip confirmation prompt'
    '--force'  = 'Overwrite existing targets or create missing parent folders'
    '--time'   = 'Output execution time'
    '--sha256' = 'Use SHA-256 algorithm'
    '--sha512' = 'Use SHA-512 algorithm'
    '--md5'    = 'Use MD5 algorithm'
    '--hash'   = 'Expected hash value to verify against'
    '-h'       = 'Display help for command'
    '--help'   = 'Display help for command'
}

$script:FileKitCommandOptions = @{
    'info'      = @('--json', '--kb', '--mb', '--gb', '--time', '-h', '--help')
    'tree'      = @('--apath','--rpath', '--time', '-h', '--help')
    'findin'    = @('--apath', '--rpath','--time', '-h', '--help')
    'open'      = @('--time', '-h', '--help')
    'reveal'    = @('--time', '-h', '--help')
    'clear'     = @('--yes', '--time', '-h', '--help')
    'delete'    = @('--yes', '--time', '-h', '--help')
    'copy'      = @('--force', '--time', '-h', '--help')
    'mkdir'     = @('--time', '-h', '--help')
    'touch'     = @('--force', '--time', '-h', '--help')
    'move'      = @('--force', '--time', '-h', '--help')
    'duplicate' = @('--time', '-h', '--help')
    'hash'      = @('--sha256', '--sha512', '--md5', '--time', '-h', '--help')
    'verify'    = @('--hash', '--sha256', '--sha512', '--md5', '--time', '-h', '--help')
    'help'      = @()
}

Register-ArgumentCompleter -Native -CommandName @('filekit', 'filekit.exe') -ScriptBlock {
    param($wordToComplete, $commandAst, $cursorPosition)

    $elements = $commandAst.CommandElements
    $lastCompleteIndex = if ($wordToComplete -ne '') { $elements.Count - 2 } else { $elements.Count - 1 }

    $subcommand = $null
    $usedTokens = @{}
    $prevToken = ''

    for ($i = 1; $i -le $lastCompleteIndex; $i++) {
        $text = $elements[$i].Extent.Text
        $usedTokens[$text] = $true
        if ($i -eq $lastCompleteIndex) {
            $prevToken = $text
        }
        if (-not $subcommand -and -not $text.StartsWith('-') -and $script:FileKitCommands.Contains($text)) {
            $subcommand = $text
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

    # Value expected after --hash; do not suggest flags or files
    if ($subcommand -eq 'verify' -and $prevToken -eq '--hash') {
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
