#!/bin/bash
set -euo pipefail
export COPYFILE_DISABLE=1
out="${1:-$PWD}"
mkdir -p "$out"
out="$(cd "$out" && pwd)"
cd "$(dirname "$0")/.."

version=1.0.0
revision="$(git rev-parse --short HEAD)"
if [[ -n "$(git status --porcelain)" ]]; then revision="$revision-local"; fi
package="zheye-media-$version-fnos-x86_64.fpk"
stage="$(mktemp -d)"
trap 'rm -rf "$stage"' EXIT
root="$stage/fpk"
mkdir -p "$root/app/ui/images" "$root/cmd" "$root/config" "$root/wizard"

npm run build -- --outDir "$stage/site"
mv "$stage/site" "$root/app/site"
CGO_ENABLED=0 GOOS=linux GOARCH=amd64 go build -trimpath \
  -ldflags "-s -w -X main.version=$version -X main.revision=$revision" \
  -o "$root/app/zheye-media" ./fnos/main.go
install -m 755 fnos/fnos-main "$root/cmd/main"
for event in install uninstall upgrade; do
  for phase in init callback; do
    hook="$root/cmd/${event}_${phase}"
    printf '#!/bin/bash\nexit 0\n' > "$hook"
    chmod 755 "$hook"
  done
  printf '[]\n' > "$root/wizard/$event"
done
printf '%s\n' '{"defaults":{"run-as":"package"},"username":"zheye-media","groupname":"zheye-media"}' > "$root/config/privilege"
printf '{}\n' > "$root/config/resource"
cp fnos/fnos-ui.json "$root/app/ui/config"
for size in 64 256; do
  sips -z "$size" "$size" public/logo-square.png --out "$root/app/ui/images/icon-$size.png" > /dev/null
done
cp "$root/app/ui/images/icon-64.png" "$root/ICON.PNG"
cp "$root/app/ui/images/icon-256.png" "$root/ICON_256.PNG"
(cd "$root/app" && tar -czf ../app.tgz zheye-media site ui)
cat > "$root/manifest" <<MANIFEST
appname = zheye-media
version = $version
display_name = 喆也传媒官网
desc = 喆也传媒官网与服务启动台
platform = x86
source = thirdparty
maintainer = zhexingtianxia
desktop_uidir = ui
desktop_applaunchname = zheye-media.Application
micro_app = true
checksum = $(md5 -q "$root/app.tgz")
MANIFEST
(cd "$root" && tar -czf "$stage/$package" app.tgz cmd config ICON.PNG ICON_256.PNG manifest wizard)
mv "$stage/$package" "$out/$package"
(cd "$out" && shasum -a 256 "$package" > "$package.sha256")
printf '%s\n' "$out/$package"
