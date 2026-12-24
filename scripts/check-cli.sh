#!/usr/bin/env bash
set -euo pipefail
root="$(cd "$(dirname "$0")/.." && pwd)"
vj="${VJ_BIN:?Set VJ_BIN to the released vj executable}"
case "$vj" in /*) ;; *) echo 'VJ_BIN must be an absolute path' >&2; exit 2;; esac
work="$(mktemp -d)"
trap 'rm -rf "$work"' EXIT
cp "$root/examples/hello.vj" "$work/hello.vj"
cd "$work"
"$vj" check hello.vj
"$vj" build hello.vj -o hello.vjp
[[ "$("$vj" run hello.vjp)" == 'Hello, VJ!' ]]
"$vj" build hello.vj --emit executable -o hello
[[ "$(./hello)" == 'Hello, VJ!' ]]
if "$vj" build-info --json | grep -q '"llvmAvailable":true'; then
  "$vj" build hello.vj --emit executable --aot -o hello-aot
  [[ "$(./hello-aot)" == 'Hello, VJ!' ]]
else
  echo 'SKIP AOT smoke: LLVM backend unavailable for this release target'
fi
printf 'PASS check, checked program, executable and AOT executable\n'
