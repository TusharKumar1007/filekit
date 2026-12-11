_filekit_completions() {
    local cur prev subcmd i
    cur="${COMP_WORDS[COMP_CWORD]}"
    prev=""
    if (( COMP_CWORD > 0 )); then
        prev="${COMP_WORDS[COMP_CWORD-1]}"
    fi

    local commands="info tree findin open reveal clear delete copy mkdir touch move duplicate hash verify help"
    local global_opts="-h --help -V --version"

    # Find the subcommand (first non-option word after filekit)
    subcmd=""
    for (( i = 1; i < COMP_CWORD; i++ )); do
        case "${COMP_WORDS[i]}" in
            -*) ;;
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

    if [[ "$subcmd" == "verify" && "$prev" == "--hash" ]]; then
        COMPREPLY=()
        return 0
    fi

    if [[ "$cur" == -* ]]; then
        local opts="-h --help"
        case "$subcmd" in
            info)
                opts="--json --kb --mb --gb --time $opts"
                ;;
            tree|findin)
                opts="--rpath --apath --time $opts"
                ;;
            clear|delete)
                opts="--yes --time $opts"
                ;;
            copy|touch|move)
                opts="--force --time $opts"
                ;;
            hash)
                opts="--sha256 --sha512 --md5 --time $opts"
                ;;
            verify)
                opts="--hash --sha256 --sha512 --md5 --time $opts"
                ;;
            open|reveal|mkdir|duplicate)
                opts="--time $opts"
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
            COMPREPLY=( $(compgen -W "info tree findin open reveal clear delete copy mkdir touch move duplicate hash verify" -- "$cur") )
            ;;
        *)
            # Defer path completion to readline (-o bashdefault -o default) so spaces,
            # quotes, brackets, and inputrc settings (e.g. case-insensitivity) work natively.
            COMPREPLY=()
            ;;
    esac
}

complete -o bashdefault -o default -F _filekit_completions filekit filekit.exe
