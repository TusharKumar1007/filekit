# Fish shell completions for FileKit CLI

# Disable file completion until a subcommand is chosen
complete -c filekit -f

# Global flags
complete -c filekit -n '__fish_use_subcommand' -s h -l help -d 'Display help for command'
complete -c filekit -n '__fish_use_subcommand' -s V -l version -d 'Output the version number'

# Subcommands
complete -c filekit -n '__fish_use_subcommand' -a info -d 'Display detailed metadata about a file'
complete -c filekit -n '__fish_use_subcommand' -a tree -d 'Display directory contents in a tree structure'
complete -c filekit -n '__fish_use_subcommand' -a findin -d 'Search for files using wildcard patterns'
complete -c filekit -n '__fish_use_subcommand' -a open -d 'Open a file or folder with the default app'
complete -c filekit -n '__fish_use_subcommand' -a reveal -d 'Reveal a file or folder in the file explorer'
complete -c filekit -n '__fish_use_subcommand' -a clear -d 'Remove all contents from a directory'
complete -c filekit -n '__fish_use_subcommand' -a delete -d 'Permanently delete a file or directory'
complete -c filekit -n '__fish_use_subcommand' -a copy -d 'Copy a file or directory'
complete -c filekit -n '__fish_use_subcommand' -a mkdir -d 'Create a new directory'
complete -c filekit -n '__fish_use_subcommand' -a touch -d 'Create one or more empty files'
complete -c filekit -n '__fish_use_subcommand' -a move -d 'Move a file or directory'
complete -c filekit -n '__fish_use_subcommand' -a duplicate -d 'Scan a directory for duplicate files'
complete -c filekit -n '__fish_use_subcommand' -a hash -d 'Generate a hash for a file'
complete -c filekit -n '__fish_use_subcommand' -a verify -d 'Verify a file against an expected hash'
complete -c filekit -n '__fish_use_subcommand' -a help -d 'Display help for a command'

# Enable path completions once a subcommand (other than help) is present
complete -c filekit -n '__fish_seen_subcommand_from info open reveal delete copy touch move hash verify' -F
complete -c filekit -n '__fish_seen_subcommand_from tree findin clear mkdir duplicate' -a '(__fish_complete_directories)'

# help subcommand completions
complete -c filekit -n '__fish_seen_subcommand_from help' -a 'info tree findin open reveal clear delete copy mkdir touch move duplicate hash verify'

# Common --time and --help options
complete -c filekit -n '__fish_seen_subcommand_from info tree findin open reveal clear delete copy mkdir touch move duplicate hash verify' -l time -d 'Output execution time'
complete -c filekit -n '__fish_seen_subcommand_from info tree findin open reveal clear delete copy mkdir touch move duplicate hash verify' -s h -l help -d 'Display help for command'

# info
complete -c filekit -n '__fish_seen_subcommand_from info' -l json -d 'Output in JSON format'
complete -c filekit -n '__fish_seen_subcommand_from info' -l kb -d 'Output size in KB'
complete -c filekit -n '__fish_seen_subcommand_from info' -l mb -d 'Output size in MB'
complete -c filekit -n '__fish_seen_subcommand_from info' -l gb -d 'Output size in GB'

# tree / findin
complete -c filekit -n '__fish_seen_subcommand_from tree findin' -l apath -d 'Show absolute path after every item'
complete -c filekit -n '__fish_seen_subcommand_from tree findin' -l rpath -d 'Show relative path after every item'

# clear / delete
complete -c filekit -n '__fish_seen_subcommand_from clear delete' -l yes -d 'Skip confirmation prompt'

# copy / touch / move
complete -c filekit -n '__fish_seen_subcommand_from copy touch move' -l force -d 'Overwrite existing target or build parent path'

# hash / verify
complete -c filekit -n '__fish_seen_subcommand_from hash verify' -l sha256 -d 'Use SHA-256 algorithm'
complete -c filekit -n '__fish_seen_subcommand_from hash verify' -l sha512 -d 'Use SHA-512 algorithm'
complete -c filekit -n '__fish_seen_subcommand_from hash verify' -l md5 -d 'Use MD5 algorithm'
complete -c filekit -n '__fish_seen_subcommand_from verify' -r -l hash -d 'Expected hash value'
