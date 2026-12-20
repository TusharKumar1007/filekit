_filekit_completions() {
    local cur prev subcmd i
    cur="${COMP_WORDS[COMP_CWORD]}"
    prev=""
    if (( COMP_CWORD > 0 )); then
        prev="${COMP_WORDS[COMP_CWORD-1]}"
    fi

    local commands="info tree findin open reveal clear delete copy mkdir touch move duplicate hash verify rename help"
    local global_opts="-h --help -V --version"
    local hash_opts="--md5 --sha256 --sha512 --sha1 --sha384 --sha224 --sha3-256 --blake2b512 --blake2s256"

    # Find the subcommand (first non-option word after filekit)
    subcmd=""
    for (( i = 1; i < COMP_CWORD; i++ )); do
        case "${COMP_WORDS[i]}" in
            --hash|--depth|--to)
                ((i++))
                ;;
            -*)
                ;;
            *)
                subcmd="${COMP_WORDS[i]}"
                break
                ;;
        esac
    done

    if [[ -z "$subcmd" ]]; then
        if [[ "$cur" == -* ]]; then
            COMPREPLY=( $(compgen -W "$global_opts" -- "$cur") )
        else
            COMPREPLY=( $(compgen -W "$commands" -- "$cur") )
        fi
        return 0
    fi

    # Options that expect a non-path value
    case "$prev" in
        --hash|--depth)
            COMPREPLY=()
            return 0
            ;;
        --to)
            # Defer destination path completion to readline
            COMPREPLY=()
            return 0
            ;;
    esac

    if [[ "$cur" == -* ]]; then
        local opts="-h --help"
        case "$subcmd" in
            info|i)
                opts="--json --kb --mb --gb --time $opts"
                ;;
            tree|findin)
                opts="--apath --rpath --depth --time $opts"
                ;;
            clear|cls|delete|del)
                opts="--yes --dryrun --apath --rpath --depth --time $opts"
                ;;
            copy|cp|move|mv)
                opts="--to --force --dryrun --apath --rpath --depth --time $opts"
                ;;
            mkdir|rename|re)
                opts="--dryrun --time $opts"
                ;;
            touch|t)
                opts="--force --dryrun --time $opts"
                ;;
            open|op|reveal|rvl|duplicate|dup)
                opts="--time $opts"
                ;;
            hash|h)
                opts="$hash_opts --time $opts"
                ;;
            verify|vh)
                opts="--hash $hash_opts --time $opts"
                ;;
            help)
                opts=""
                ;;
        esac
        COMPREPLY=( $(compgen -W "$opts" -- "$cur") )
        return 0
    fi

    case "$subcmd" in
        help)
            COMPREPLY=( $(compgen -W "info tree findin open reveal clear delete copy mkdir touch move duplicate hash verify rename" -- "$cur") )
            ;;
        *)
            # Defer path completion to readline (-o bashdefault -o default) so spaces,
            # quotes, brackets, and inputrc settings (e.g. case-insensitivity) work natively.
            COMPREPLY=()
            ;;
    esac
}

complete -o bashdefault -o default -F _filekit_completions filekit filekit.exe
