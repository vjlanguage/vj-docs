#!/usr/bin/env bash
set -euo pipefail
root="$(cd "$(dirname "$0")/.." && pwd)"
vj="${VJ_BIN:?Set VJ_BIN to the released vj executable}"
case "$vj" in /*) ;; *) echo 'VJ_BIN must be an absolute path' >&2; exit 2;; esac
work="$(mktemp -d)"
trap 'rm -rf "$work"' EXIT
for example in types operators hello functions default-parameters variadic-parameters branches conditional loops values arrays structs methods interfaces enums generics nullable lambdas exceptions results strings json bytes files async url datetime environment crypto database http-listener; do
  case "$example" in
    types) expected=$'VJ\n42' ;;
    operators) expected=$'11\n5\n24\n2\n2' ;;
    hello) expected='Hello, VJ!' ;;
    functions) expected='42' ;;
    default-parameters) expected=$'Hello, VJ!\nHello, Ada!' ;;
    variadic-parameters) expected=$'0\n42' ;;
    values) expected=$'7\n4' ;;
    arrays) expected=$'4\n8' ;;
    structs) expected='7' ;;
    methods) expected='7' ;;
    interfaces) expected='Hello, VJ' ;;
    enums) expected='Hello, VJ!' ;;
    generics) expected='42' ;;
    nullable) expected='unknown' ;;
    lambdas) expected='42' ;;
    exceptions) expected=$'caught\ncleanup' ;;
    results) expected='division by zero' ;;
    branches) expected='positive' ;;
    conditional) expected='yes' ;;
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
    database) expected='VJ' ;;
    http-listener) expected='listening' ;;
  esac
  cp "$root/examples/$example.vj" "$work/$example.vj"
  output="$(cd "$work" && "$vj" run "$example.vj")"
  if [[ "$output" != "$expected" ]]; then
    printf '%s: expected %s, got %s\n' "$example" "$expected" "$output" >&2
    exit 1
  fi
  printf 'PASS %s\n' "$example"
done

cp -R "$root/examples/modules" "$work/modules"
output="$(cd "$work/modules" && "$vj" run main.vj)"
[[ "$output" == 'Hello, VJ!' ]] || { echo 'Unexpected module output' >&2; exit 1; }
printf 'PASS modules\n'

cp -R "$root/examples/reexports" "$work/reexports"
output="$(cd "$work/reexports" && "$vj" run main.vj)"
[[ "$output" == 'Hello, VJ!' ]] || { echo 'Unexpected re-export output' >&2; exit 1; }
printf 'PASS reexports\n'

cp "$root/examples/http-server.vj" "$work/http-server.vj"
(cd "$work" && exec "$vj" run http-server.vj) >"$work/http-server.log" 2>&1 &
server_pid=$!
trap 'kill "$server_pid" 2>/dev/null || true; wait "$server_pid" 2>/dev/null || true; rm -rf "$work"' EXIT
for attempt in {1..50}; do
  if output="$(curl -fsS --max-time 1 http://127.0.0.1:18080/ 2>/dev/null)"; then
    [[ "$output" == 'Hello, VJ!' ]] || { echo 'Unexpected HTTP response' >&2; exit 1; }
    printf 'PASS http-server\n'
    exit 0
  fi
  kill -0 "$server_pid" 2>/dev/null || { cat "$work/http-server.log" >&2; exit 1; }
  sleep 0.1
done
cat "$work/http-server.log" >&2
echo 'HTTP server did not respond' >&2
exit 1
