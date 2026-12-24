#!/usr/bin/env bash
set -euo pipefail

root="$(cd "$(dirname "$0")/.." && pwd)"
vj="${VJ_BIN:?Set VJ_BIN to the candidate vj executable}"
case "$vj" in /*) ;; *) echo 'VJ_BIN must be an absolute path' >&2; exit 2;; esac
work="$(mktemp -d)"
trap 'rm -rf "$work"' EXIT
modes=(executable)
if "$vj" build-info --json | grep -q '"llvmAvailable":true'; then
  modes+=(aot)
else
  echo 'SKIP AOT smoke: LLVM backend unavailable for this release target'
fi

check_parser() {
  local help
  help="$("$@" --help)"
  [[ "$help" == *'Usage:'* && "$help" == *'greet <name>'* ]] || { echo 'Missing parser help' >&2; exit 1; }
  if "$@" >/dev/null 2>&1; then
    echo 'Missing required argument was accepted' >&2
    exit 1
  fi
}

for source in "$root"/examples/development/*.vj; do
  example="$(basename "$source" .vj)"
  case "$example" in
    array-destructuring) expected=$'6\n2' ;;
    array-match-rest) expected='15' ;;
    command-line) expected='Hello, VJ!' ;;
    iteration-destructuring) expected='21' ;;
    objects) expected='VJ' ;;
    record-match) expected='' ;;
    string-iteration) expected='OK' ;;
    *) printf 'Missing expected output for %s\n' "$example" >&2; exit 1 ;;
  esac
  args=()
  if [[ "$example" == command-line ]]; then args=(VJ); fi
  cp "$source" "$work/$example.vj"
  cd "$work"
  output="$("$vj" run "$example.vj" -- "${args[@]}")"
  [[ "$output" == "$expected" ]] || { printf '%s source: unexpected output %q\n' "$example" "$output" >&2; exit 1; }
  if [[ "$example" == command-line ]]; then check_parser "$vj" run "$example.vj" --; fi
  "$vj" build "$example.vj" -o "$example.vjp" >&2
  output="$("$vj" run "$example.vjp" -- "${args[@]}")"
  [[ "$output" == "$expected" ]] || { printf '%s program: unexpected output %q\n' "$example" "$output" >&2; exit 1; }
  if [[ "$example" == command-line ]]; then check_parser "$vj" run "$example.vjp" --; fi
  for mode in "${modes[@]}"; do
    flags=(--emit executable)
    if [[ "$mode" == aot ]]; then flags+=(--aot); fi
    "$vj" build "$example.vj" "${flags[@]}" -o "$example-$mode" >&2
    output="$("./$example-$mode" "${args[@]}")"
    [[ "$output" == "$expected" ]] || { printf '%s %s: unexpected output %q\n' "$example" "$mode" "$output" >&2; exit 1; }
    if [[ "$example" == command-line ]]; then check_parser "./$example-$mode"; fi
  done
  printf 'PASS %s: source, program, %s\n' "$example" "${modes[*]}"
done
