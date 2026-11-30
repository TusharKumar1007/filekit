_filekit_completions() {
    local cur="${COMP_WORDS[COMP_CWORD]}"

    local commands="info tree findin open reveal clear delete copy mkdir touch move duplicate hash verify --hash --sha256 --sha512 --md5 -h --help -V --version"

    COMPREPLY=( $(compgen -W "$commands" -- "$cur") )
}

complete -F _filekit_completions filekit