#!/usr/bin/env bash
# Jednorázově stáhne fotky ze starého WordPress webu do assets/img.
set -euo pipefail
mkdir -p "$(dirname "$0")/../assets/img"
cd "$(dirname "$0")/../assets/img"
base="https://pedikura-hradec.cz/wp-content/uploads"
while read -r name path; do
  [ -z "$name" ] && continue
  curl -fsSL --retry 3 -A "Mozilla/5.0" -o "$name" "$base/$path"
  echo "ok $name"
done <<'LIST'
logo.png 2023/03/Pedikura-logo.png
salon.jpg 2023/05/ee4e0435-a5fb-4e6e-930b-65c5b3ddfaeb_01_salon_A-1-1024x682.jpg
exterier.jpg 2023/05/cd679be7-8b7a-4c10-a152-14d308e6ef49_04_exterier_A-1024x682.jpg
vstup.jpg 2023/05/a64b032a-dc64-4fd4-a827-2b2a2aac59d9_03_zazemi_B-1024x682.jpg
cekarna.jpg 2023/05/d99cd1f9-3655-4d50-8921-32370c4acf8f_03_zazemi_A-1024x682.jpg
vzdelavani.jpg 2023/05/IMG_0178-1-768x1024.jpeg
sul.jpg 2023/05/www.pedikura-hradec.cz-_jpg.jpg-sul.jpg
krem.jpg 2023/05/www.pedikura-hradec.cz-_jpg.jpg-krem.jpg
recenze-1.jpg 2023/05/www.pedikura-hradec.cz_podekovani.jpg
recenze-2.jpg 2023/05/Dekuji-Vam.jpg
poukaz.jpg 2023/11/Darkovy-poukaz-1024x768.jpg
spa-1.jpg 2026/04/IMG_6932-1.jpeg
spa-2.jpg 2026/04/IMG_2671-1024x954.jpeg
oceneni.jpg 2023/05/oznaceni.pdf-1024x576.jpg
mobilni.jpg 2023/03/Vlastni-rozmery-10.5x14.8-cm-4-2.jpeg
cenik-salon.jpg 2024/12/Cenik-2025-pedikura-hradec-kralove.jpg
cenik-mobilni.jpg 2024/12/Cenik-2025-mobilni-pedikura-Hradec-Kralove.jpg
LIST
