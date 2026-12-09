#!/bin/zsh
# Cover-crops every assets/raw/<name>.png to its slot size and writes assets/img/<name>.jpg.
# 01-hero.png is the crowd photo (copied from 01-hero-crowd.png). Slot 16 is a real photo of Marta, cropped by hand.
# Slots 17-21 are real photos cropped by hand from assets/real/ and are not handled here.
# Usage: tools/process-images.sh   (run from the site folder; needs macOS sips)
set -e
cd "$(dirname "$0")/.."
mkdir -p assets/img
typeset -A SIZE
SIZE=(
  01-hero 2400x1600  02-pill-hair 800x360  03-pill-tools 800x360  04-services 1400x1400
  05-cat-cuts 1400x1400  06-cat-colour 1400x1400  07-cat-styling 1400x1400  08-cat-care 1400x1400
  09-work-layers 1200x1600  10-work-balayage 1600x1200  11-work-bob 1200x1600  12-work-curls 1400x1400
  13-work-mens 1200x1600  14-work-updo 1600x1200  15-work-copper 1200x1600
  22-visit-consult 1400x1750  23-visit-wash 1400x1750  24-visit-cut 1400x1750
  25-visit-finish 1400x1750  26-band 2400x1200  27-share 1200x630
)
for name in ${(ko)SIZE}; do
  src="assets/raw/$name.png"; [[ -f $src ]] || { echo "missing  $name"; continue; }
  tw=${SIZE[$name]%x*}; th=${SIZE[$name]#*x}
  w=$(sips -g pixelWidth "$src" | awk '/pixelWidth/{print $2}'); h=$(sips -g pixelHeight "$src" | awk '/pixelHeight/{print $2}')
  # scale so the image covers the target, then centre-crop
  if (( w * th > h * tw )); then nh=$th; nw=$(( (w * th + h - 1) / h )); else nw=$tw; nh=$(( (h * tw + w - 1) / w )); fi
  tmp=$(mktemp -t slot).png
  sips -z $nh $nw "$src" --out "$tmp" >/dev/null
  sips -c $th $tw "$tmp" >/dev/null
  sips -s format jpeg -s formatOptions 78 "$tmp" --out "assets/img/$name.jpg" >/dev/null
  rm -f "$tmp"
  echo "ok       $name  ${tw}x${th}  $(( $(stat -f%z "assets/img/$name.jpg") / 1024 )) KB"
done
