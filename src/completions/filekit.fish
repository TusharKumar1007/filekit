# Fish shell completions for FileKit CLI

set -l _filekit_all_cmds info i tree findin open op reveal rvl clear cls delete del copy cp mkdir touch t move mv duplicate dup hash h verify vh rename re help

# Disable file completion until a subcommand is chosen
complete -c filekit -f

# Global flags
complete -c filekit -n "not __fish_seen_subcommand_from $_filekit_all_cmds" -s h -l help -d 'Display help for command'
complete -c filekit -n "not __fish_seen_subcommand_from $_filekit_all_cmds" -s V -l version -d 'Output the version number'

# Subcommands
complete -c filekit -n "not __fish_seen_subcommand_from $_filekit_all_cmds" -a info -d 'Display detailed metadata about a file'
complete -c filekit -n "not __fish_seen_subcommand_from $_filekit_all_cmds" -a tree -d 'Display directory contents in a tree structure'
complete -c filekit -n "not __fish_seen_subcommand_from $_filekit_all_cmds" -a findin -d 'Search for files using wildcard patterns'
complete -c filekit -n "not __fish_seen_subcommand_from $_filekit_all_cmds" -a open -d 'Open a file or folder with the default app'
complete -c filekit -n "not __fish_seen_subcommand_from $_filekit_all_cmds" -a reveal -d 'Reveal a file or folder in the file explorer'
complete -c filekit -n "not __fish_seen_subcommand_from $_filekit_all_cmds" -a clear -d 'Remove all contents from a directory'
complete -c filekit -n "not __fish_seen_subcommand_from $_filekit_all_cmds" -a delete -d 'Permanently delete a file or directory'
complete -c filekit -n "not __fish_seen_subcommand_from $_filekit_all_cmds" -a copy -d 'Copy a file or directory'
complete -c filekit -n "not __fish_seen_subcommand_from $_filekit_all_cmds" -a mkdir -d 'Create a new directory'
complete -c filekit -n "not __fish_seen_subcommand_from $_filekit_all_cmds" -a touch -d 'Create one or more empty files'
complete -c filekit -n "not __fish_seen_subcommand_from $_filekit_all_cmds" -a move -d 'Move a file or directory'
complete -c filekit -n "not __fish_seen_subcommand_from $_filekit_all_cmds" -a duplicate -d 'Scan a directory for duplicate files'
complete -c filekit -n "not __fish_seen_subcommand_from $_filekit_all_cmds" -a hash -d 'Generate a hash for a file'
complete -c filekit -n "not __fish_seen_subcommand_from $_filekit_all_cmds" -a verify -d 'Verify a file against an expected hash'
complete -c filekit -n "not __fish_seen_subcommand_from $_filekit_all_cmds" -a rename -d 'Rename a file or directory'
complete -c filekit -n "not __fish_seen_subcommand_from $_filekit_all_cmds" -a help -d 'Display help for a command'

# Enable path completions once a subcommand (other than help) is present
complete -c filekit -n '__fish_seen_subcommand_from info i open op reveal rvl delete del copy cp touch t move mv hash h verify vh rename re' -F
complete -c filekit -n '__fish_seen_subcommand_from tree findin clear cls mkdir duplicate dup' -a '(__fish_complete_directories)'

# help subcommand completions
complete -c filekit -n '__fish_seen_subcommand_from help' -a 'info tree findin open reveal clear delete copy mkdir touch move duplicate hash verify rename'

# Common --time and --help options
complete -c filekit -n '__fish_seen_subcommand_from info i tree findin open op reveal rvl clear cls delete del copy cp mkdir touch t move mv duplicate dup hash h verify vh rename re' -l time -d 'Output execution time'
complete -c filekit -n '__fish_seen_subcommand_from info i tree findin open op reveal rvl clear cls delete del copy cp mkdir touch t move mv duplicate dup hash h verify vh rename re' -s h -l help -d 'Display help for command'

# info
complete -c filekit -n '__fish_seen_subcommand_from info i' -l json -d 'Output in JSON format'
complete -c filekit -n '__fish_seen_subcommand_from info i' -l kb -d 'Output size in KB'
complete -c filekit -n '__fish_seen_subcommand_from info i' -l mb -d 'Output size in MB'
complete -c filekit -n '__fish_seen_subcommand_from info i' -l gb -d 'Output size in GB'

# tree / findin / clear / delete / copy / move path & depth options
complete -c filekit -n '__fish_seen_subcommand_from tree findin clear cls delete del copy cp move mv' -l apath -d 'Show absolute path after every item'
complete -c filekit -n '__fish_seen_subcommand_from tree findin clear cls delete del copy cp move mv' -l rpath -d 'Show relative path after every item'
complete -c filekit -n '__fish_seen_subcommand_from tree findin clear cls delete del copy cp move mv' -x -l depth -d 'Recurse to a specific depth'

# clear / delete
complete -c filekit -n '__fish_seen_subcommand_from clear cls delete del' -l yes -d 'Skip confirmation prompt'

# dryrun
complete -c filekit -n '__fish_seen_subcommand_from clear cls delete del copy cp mkdir touch t move mv rename re' -l dryrun -d 'Preview operation effects without making changes'

# copy / touch / move
complete -c filekit -n '__fish_seen_subcommand_from copy cp touch t move mv' -l force -d 'Overwrite existing target or build parent path'
complete -c filekit -n '__fish_seen_subcommand_from copy cp move mv' -r -l to -a '(__fish_complete_directories)' -d 'Destination directory path'

# hash / verify
complete -c filekit -n '__fish_seen_subcommand_from hash h verify vh' -l md5 -d 'Use MD5 algorithm'
complete -c filekit -n '__fish_seen_subcommand_from hash h verify vh' -l sha256 -d 'Use SHA-256 algorithm'
complete -c filekit -n '__fish_seen_subcommand_from hash h verify vh' -l sha512 -d 'Use SHA-512 algorithm'
complete -c filekit -n '__fish_seen_subcommand_from hash h verify vh' -l sha1 -d 'Use SHA-1 algorithm'
complete -c filekit -n '__fish_seen_subcommand_from hash h verify vh' -l sha384 -d 'Use SHA-384 algorithm'
complete -c filekit -n '__fish_seen_subcommand_from hash h verify vh' -l sha224 -d 'Use SHA-224 algorithm'
complete -c filekit -n '__fish_seen_subcommand_from hash h verify vh' -l sha3-256 -d 'Use SHA3-256 algorithm'
complete -c filekit -n '__fish_seen_subcommand_from hash h verify vh' -l blake2b512 -d 'Use BLAKE2b512 algorithm'
complete -c filekit -n '__fish_seen_subcommand_from hash h verify vh' -l blake2s256 -d 'Use BLAKE2s256 algorithm'
complete -c filekit -n '__fish_seen_subcommand_from verify vh' -x -l hash -d 'Expected hash value'
