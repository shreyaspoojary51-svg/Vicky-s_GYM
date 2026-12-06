#!/usr/bin/env bash
# Run a CI command. On failure, publish the tail of its output as a GitHub
# annotation and in the job summary so the cause is visible without log access.
#
# Usage: bash scripts/ci-step.sh "Step name" <command> [args...]
set -uo pipefail

name="$1"
shift

log="$(mktemp)"
"$@" 2>&1 | tee "$log"
status=${PIPESTATUS[0]}

if [ "$status" -ne 0 ]; then
  # Strip ANSI escapes, keep the last 60 lines.
  tail_output="$(sed -e 's/\x1b\[[0-9;]*[A-Za-z]//g' "$log" | tail -n 60)"

  # Annotation messages must encode %, CR and LF.
  encoded="$(printf '%s' "$tail_output" \
    | sed -e 's/%/%25/g' -e 's/\r/%0D/g' \
    | awk 'BEGIN { ORS = "%0A" } { print }')"
  echo "::error title=${name} failed (exit ${status})::${encoded}"

  if [ -n "${GITHUB_STEP_SUMMARY:-}" ]; then
    {
      echo "### ${name} failed (exit ${status})"
      echo ""
      echo '```text'
      printf '%s\n' "$tail_output"
      echo '```'
      echo ""
    } >> "$GITHUB_STEP_SUMMARY"
  fi
fi

rm -f "$log"
exit "$status"
