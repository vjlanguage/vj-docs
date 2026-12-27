#!/usr/bin/env bash
set -euo pipefail
root="$(cd "$(dirname "$0")/.." && pwd)"
vj="${VJ_BIN:?Set VJ_BIN to the qualified syntax-simplification compiler}"
case "$vj" in /*) ;; *) echo 'VJ_BIN must be absolute' >&2; exit 2;; esac
work="$(mktemp -d)"
trap 'rm -rf "$work"' EXIT
for source in "$root"/examples/preview/*.vj; do
  name="$(basename "$source" .vj)"
  "$vj" run --no-env "$source"
  "$vj" build --no-env "$source" --emit program -o "$work/$name.vjp"
  "$vj" run --no-env "$work/$name.vjp"
  printf 'PASS preview %s (source and private program)\n' "$name"
done
