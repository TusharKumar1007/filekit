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
    'rename:Rename a file or directory'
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
        info|i)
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
            '--depth[Recurse to a specific depth]:depth:' \
            '--time[Output execution time]' \
            '(-h --help)'{-h,--help}'[Display help for command]' \
            '1:directory:_files -/'
          ;;
        findin)
          _arguments \
            '--apath[Show absolute path after every file or folder]' \
            '--rpath[Show relative path after every file or folder]' \
            '--depth[Recurse to a specific depth]:depth:' \
            '--time[Output execution time]' \
            '(-h --help)'{-h,--help}'[Display help for command]' \
            '1:directory:_files -/' \
            '2:wildcard pattern:'
          ;;
        open|op|reveal|rvl)
          _arguments \
            '--time[Output execution time]' \
            '(-h --help)'{-h,--help}'[Display help for command]' \
            '1:path:_files'
          ;;
        clear|cls)
          _arguments \
            '--yes[Clear without confirmation]' \
            '--dryrun[Preview operation effects without making changes]' \
            '--apath[Show absolute path after every file or folder]' \
            '--rpath[Show relative path after every file or folder]' \
            '--depth[Recurse to a specific depth]:depth:' \
            '--time[Output execution time]' \
            '(-h --help)'{-h,--help}'[Display help for command]' \
            '1:directory:_files -/'
          ;;
        delete|del)
          _arguments \
            '--yes[Delete without confirmation]' \
            '--dryrun[Preview operation effects without making changes]' \
            '--apath[Show absolute path after every file or folder]' \
            '--rpath[Show relative path after every file or folder]' \
            '--depth[Recurse to a specific depth]:depth:' \
            '--time[Output execution time]' \
            '(-h --help)'{-h,--help}'[Display help for command]' \
            '1:path:_files'
          ;;
        copy|cp|move|mv)
          _arguments \
            '--to[Destination directory path]:destination path:_files -/' \
            '--force[Overwrite existing file or folder]' \
            '--dryrun[Preview operation effects without making changes]' \
            '--apath[Show absolute path after every file or folder]' \
            '--rpath[Show relative path after every file or folder]' \
            '--depth[Recurse to a specific depth]:depth:' \
            '--time[Output execution time]' \
            '(-h --help)'{-h,--help}'[Display help for command]' \
            '*:source path:_files'
          ;;
        mkdir)
          _arguments \
            '--dryrun[Preview operation effects without making changes]' \
            '--time[Output execution time]' \
            '(-h --help)'{-h,--help}'[Display help for command]' \
            '1:directory:_files -/'
          ;;
        duplicate|dup)
          _arguments \
            '--time[Output execution time]' \
            '(-h --help)'{-h,--help}'[Display help for command]' \
            '1:directory:_files -/'
          ;;
        touch|t)
          _arguments \
            '--force[Create parent directories if missing]' \
            '--dryrun[Preview operation effects without making changes]' \
            '--time[Output execution time]' \
            '(-h --help)'{-h,--help}'[Display help for command]' \
            '*:file:_files'
          ;;
        hash|h)
          _arguments \
            '(--md5 --sha256 --sha512 --sha1 --sha384 --sha224 --sha3-256 --blake2b512 --blake2s256)--md5[Use MD5 algorithm]' \
            '(--md5 --sha256 --sha512 --sha1 --sha384 --sha224 --sha3-256 --blake2b512 --blake2s256)--sha256[Use SHA-256 algorithm]' \
            '(--md5 --sha256 --sha512 --sha1 --sha384 --sha224 --sha3-256 --blake2b512 --blake2s256)--sha512[Use SHA-512 algorithm]' \
            '(--md5 --sha256 --sha512 --sha1 --sha384 --sha224 --sha3-256 --blake2b512 --blake2s256)--sha1[Use SHA-1 algorithm]' \
            '(--md5 --sha256 --sha512 --sha1 --sha384 --sha224 --sha3-256 --blake2b512 --blake2s256)--sha384[Use SHA-384 algorithm]' \
            '(--md5 --sha256 --sha512 --sha1 --sha384 --sha224 --sha3-256 --blake2b512 --blake2s256)--sha224[Use SHA-224 algorithm]' \
            '(--md5 --sha256 --sha512 --sha1 --sha384 --sha224 --sha3-256 --blake2b512 --blake2s256)--sha3-256[Use SHA3-256 algorithm]' \
            '(--md5 --sha256 --sha512 --sha1 --sha384 --sha224 --sha3-256 --blake2b512 --blake2s256)--blake2b512[Use BLAKE2b512 algorithm]' \
            '(--md5 --sha256 --sha512 --sha1 --sha384 --sha224 --sha3-256 --blake2b512 --blake2s256)--blake2s256[Use BLAKE2s256 algorithm]' \
            '--time[Output execution time]' \
            '(-h --help)'{-h,--help}'[Display help for command]' \
            '1:file:_files'
          ;;
        verify|vh)
          _arguments \
            '--hash[Expected hash value]:hash:' \
            '(--md5 --sha256 --sha512 --sha1 --sha384 --sha224 --sha3-256 --blake2b512 --blake2s256)--md5[Use MD5 algorithm]' \
            '(--md5 --sha256 --sha512 --sha1 --sha384 --sha224 --sha3-256 --blake2b512 --blake2s256)--sha256[Use SHA-256 algorithm]' \
            '(--md5 --sha256 --sha512 --sha1 --sha384 --sha224 --sha3-256 --blake2b512 --blake2s256)--sha512[Use SHA-512 algorithm]' \
            '(--md5 --sha256 --sha512 --sha1 --sha384 --sha224 --sha3-256 --blake2b512 --blake2s256)--sha1[Use SHA-1 algorithm]' \
            '(--md5 --sha256 --sha512 --sha1 --sha384 --sha224 --sha3-256 --blake2b512 --blake2s256)--sha384[Use SHA-384 algorithm]' \
            '(--md5 --sha256 --sha512 --sha1 --sha384 --sha224 --sha3-256 --blake2b512 --blake2s256)--sha224[Use SHA-224 algorithm]' \
            '(--md5 --sha256 --sha512 --sha1 --sha384 --sha224 --sha3-256 --blake2b512 --blake2s256)--sha3-256[Use SHA3-256 algorithm]' \
            '(--md5 --sha256 --sha512 --sha1 --sha384 --sha224 --sha3-256 --blake2b512 --blake2s256)--blake2b512[Use BLAKE2b512 algorithm]' \
            '(--md5 --sha256 --sha512 --sha1 --sha384 --sha224 --sha3-256 --blake2b512 --blake2s256)--blake2s256[Use BLAKE2s256 algorithm]' \
            '--time[Output execution time]' \
            '(-h --help)'{-h,--help}'[Display help for command]' \
            '1:file:_files'
          ;;
        rename|re)
          _arguments \
            '--dryrun[Preview operation effects without making changes]' \
            '--time[Output execution time]' \
            '(-h --help)'{-h,--help}'[Display help for command]' \
            '1:path:_files' \
            '2:new name:'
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
