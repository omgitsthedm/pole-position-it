#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
SRC_DIR="$ROOT_DIR/assets/icons/mdi-all"
OUT_FILE="$ROOT_DIR/assets/icons/mdi-sprite.svg"

if [[ ! -d "$SRC_DIR" ]]; then
  echo "Missing source icon directory: $SRC_DIR"
  exit 1
fi

ICON_IDS=()
while IFS= read -r icon_id; do
  [[ -n "$icon_id" ]] && ICON_IDS+=("$icon_id")
done < <(
  grep -Rho "#mdi-[a-z0-9-]*" "$ROOT_DIR" --include='*.html' --include='*.js' \
    | sed 's/^#//' \
    | sort -u
)

if [[ ${#ICON_IDS[@]} -eq 0 ]]; then
  echo "No mdi-* icon references found in HTML/JS."
  exit 1
fi

{
  echo '<svg xmlns="http://www.w3.org/2000/svg" style="display:none">'

  for id in "${ICON_IDS[@]}"; do
    name="${id#mdi-}"
    src="$SRC_DIR/$name.svg"

    if [[ ! -f "$src" ]]; then
      echo "Missing icon file: $src" >&2
      exit 1
    fi

    viewbox=$(grep -o 'viewBox="[^"]*"' "$src" | head -n 1 | sed 's/viewBox="//;s/"//')
    if [[ -z "$viewbox" ]]; then
      echo "Could not read viewBox from: $src" >&2
      exit 1
    fi

    inner=$(perl -0777 -ne 'if (/<svg\b[^>]*>(.*)<\/svg>/s) { print $1; }' "$src")
    if [[ -z "$inner" ]]; then
      echo "Could not parse SVG content from: $src" >&2
      exit 1
    fi

    printf '  <symbol id="%s" viewBox="%s">%s</symbol>\n' "$id" "$viewbox" "$inner"
  done

  echo '</svg>'
} > "$OUT_FILE"

echo "Built sprite: $OUT_FILE (${#ICON_IDS[@]} symbols)"
