#!/bin/sh

if ! command -v node >/dev/null 2>&1; then
    echo 'Install Node.js 22 or newer with npm and run SetupAndRun again.' >&2
    exit 1
fi

exec node "$(dirname "$0")/scripts/setup-and-run.mjs"
