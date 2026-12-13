#!/usr/bin/env bash
set -euo pipefail
root="$(cd "$(dirname "$0")/.." && pwd)"
vj="${VJ_BIN:?Set VJ_BIN to the released vj executable}"
case "$vj" in /*) ;; *) echo 'VJ_BIN must be an absolute path' >&2; exit 2;; esac
work="$(mktemp -d)"
trap 'rm -rf "$work"' EXIT
for example in hello functions branches loops values structs strings json bytes files async url datetime environment crypto; do
  case "$example" in
    hello) expected='Hello, VJ!' ;;
    functions) expected='42' ;;
    values) expected=$'7\n4' ;;
    structs) expected='7' ;;
    branches) expected='positive' ;;
    loops) expected='6' ;;
    strings) expected='VJ LANGUAGE' ;;
    json) expected='VJ' ;;
    bytes) expected='2' ;;
    files) expected='Hello, file!' ;;
    async) expected='Hello, async VJ!' ;;
    url) expected='VJ' ;;
    datetime) expected='1970-01-01' ;;
    environment) expected='hello' ;;
    crypto) expected='2cf24dba5fb0a30e26e83b2ac5b9e29e1b161e5c1fa7425e73043362938b9824' ;;
  esac
  cp "$root/examples/$example.vj" "$work/$example.vj"
  output="$(cd "$work" && "$vj" run "$example.vj")"
  if [[ "$output" != "$expected" ]]; then
    printf '%s: expected %s, got %s\n' "$example" "$expected" "$output" >&2
    exit 1
  fi
  printf 'PASS %s\n' "$example"
done
