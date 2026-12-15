#!/bin/sh
# images/ доторх зургуудаас жижигрүүлсэн webp хувилбар (480, 960, 1600px) үүсгэнэ.
# Ажиллуулах: sh bin/images.sh   (ImageMagick шаардлагатай)
cd "$(dirname "$0")/.." || exit 1
find images -type f \( -iname '*.jpg' -o -iname '*.jpeg' -o -iname '*.png' -o -iname '*.webp' \) ! -path 'images/logo/*' |
while IFS= read -r src; do
  stem="assets/img/${src#images/}"; stem="${stem%.*}"
  mkdir -p "$(dirname "$stem")"
  for w in 480 960 1600; do
    out="$stem-$w.webp"
    [ "$out" -nt "$src" ] && continue
    magick "$src" -auto-orient -resize "${w}x>" -strip -quality 74 -define webp:method=6 "$out"
  done
done
