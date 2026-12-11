#compdef filekit

_filekit() {
  local -a commands
  commands=(
    'info:Display detailed metadata about a file'
    'tree:Display directory contents in a tree structure'
    'findin:Search for files using wildcard patterns'
    'open:Open a file or folder with the default application'
    'reveal:Reveal a file or folder in the file explorer'
    'clear:Remove all contents from a directory'
    'delete:Permanently delete a file or directory'
    'copy:Copy a file or directory'
    'mkdir:Create a new directory'
    'touch:Create one or more empty files'
    'move:Move a file or directory'
    'duplicate:Scan a directory for duplicate files'
    'hash:Generate a hash for a file'
    'verify:Verify a file against an expected hash'
    'help:Display help for a command'
  )

  _arguments -C \
    '(-V --version)'{-V,--version}'[Output the version number]' \
    '(-h --help)'{-h,--help}'[Display help for command]' \
    '1:command:->cmds' \
    '*::arg:->args'

  case "$state" in
    cmds)
      _describe -t commands 'filekit command' commands
      ;;
    args)
      case "$line[1]" in
        info)
          _arguments \
            '--json[Output in JSON format]' \
            '(--kb --mb --gb)--kb[Output size in KB]' \
            '(--kb --mb --gb)--mb[Output size in MB]' \
            '(--kb --mb --gb)--gb[Output size in GB]' \
            '--time[Output execution time]' \
            '(-h --help)'{-h,--help}'[Display help for command]' \
            '1:file:_files'
          ;;
        tree)
          _arguments \
            '--apath[Show absolute path after every file or folder]' \
            '--rpath[Show relative path after every file or folder]' \
            '--time[Output execution time]' \
            '(-h --help)'{-h,--help}'[Display help for command]' \
            '1:directory:_files -/'
          ;;
        findin)
          _arguments \
            '--apath[Show absolute path after every file or folder]' \
            '--rpath[Show relative path after every file or folder]' \
            '--time[Output execution time]' \
            '(-h --help)'{-h,--help}'[Display help for command]' \
            '1:directory:_files -/' \
            '2:wildcard pattern:'
          ;;
        open|reveal)
          _arguments \
            '--time[Output execution time]' \
            '(-h --help)'{-h,--help}'[Display help for command]' \
            '1:path:_files'
          ;;
        clear)
          _arguments \
            '--yes[Clear without confirmation]' \
            '--time[Output execution time]' \
            '(-h --help)'{-h,--help}'[Display help for command]' \
            '1:directory:_files -/'
          ;;
        delete)
          _arguments \
            '--yes[Delete without confirmation]' \
            '--time[Output execution time]' \
            '(-h --help)'{-h,--help}'[Display help for command]' \
            '1:path:_files'
          ;;
        copy|move)
          _arguments \
            '--force[Overwrite existing file or folder]' \
            '--time[Output execution time]' \
            '(-h --help)'{-h,--help}'[Display help for command]' \
            '1:source path:_files' \
            '2:destination path:_files'
          ;;
        mkdir|duplicate)
          _arguments \
            '--time[Output execution time]' \
            '(-h --help)'{-h,--help}'[Display help for command]' \
            '1:directory:_files -/'
          ;;
        touch)
          _arguments \
            '--force[Create parent directories if missing]' \
            '--time[Output execution time]' \
            '(-h --help)'{-h,--help}'[Display help for command]' \
            '*:file:_files'
          ;;
        hash)
          _arguments \
            '(--sha256 --sha512 --md5)--sha256[Use SHA-256 algorithm]' \
            '(--sha256 --sha512 --md5)--sha512[Use SHA-512 algorithm]' \
            '(--sha256 --sha512 --md5)--md5[Use MD5 algorithm]' \
            '--time[Output execution time]' \
            '(-h --help)'{-h,--help}'[Display help for command]' \
            '1:file:_files'
          ;;
        verify)
          _arguments \
            '--hash[Expected hash value]:hash:' \
            '(--sha256 --sha512 --md5)--sha256[Use SHA-256 algorithm]' \
            '(--sha256 --sha512 --md5)--sha512[Use SHA-512 algorithm]' \
            '(--sha256 --sha512 --md5)--md5[Use MD5 algorithm]' \
            '--time[Output execution time]' \
            '(-h --help)'{-h,--help}'[Display help for command]' \
            '1:file:_files'
          ;;
        help)
          _describe -t commands 'filekit command' commands
          ;;
      esac
      ;;
  esac
}

if [[ "${zsh_eval_context[-1]-}" == loadautofunc ]]; then
  _filekit "$@"
elif (( $+functions[compdef] )); then
  compdef _filekit filekit
fi
