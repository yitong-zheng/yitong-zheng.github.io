#!/usr/bin/env bash
set -euo pipefail

cd -- "$(dirname -- "${BASH_SOURCE[0]}")/.."
preview_dir="$PWD/local/preview"
preview_url=http://localhost:4000
mkdir -p -- "$preview_dir"

exec 9>"$preview_dir/build.lock"
flock 9

if [[ -f "$preview_dir/ruby-env.sh" ]]; then
  source "$preview_dir/ruby-env.sh"
fi

server_pid=""
server_args=(-r "$PWD/scripts/preview-media.rb" -run -e httpd -- --bind-address=127.0.0.1 --port=4000 "$preview_dir/site")
if [[ -s "$preview_dir/server.pid" ]]; then
  read -r server_pid < "$preview_dir/server.pid"
fi
if [[ ! "$server_pid" =~ ^[1-9][0-9]*$ ]] ||
   ! ps -p "$server_pid" -o args= | grep -Fq -- "${server_args[*]}"; then
  server_pid=""
  if curl --noproxy '*' --silent --max-time 2 --output /dev/null "$preview_url/"; then
    printf '端口 4000 已被其他服务占用。\n' >&2
    exit 1
  fi
fi

if [[ ! -x node_modules/.bin/uglifyjs ]]; then
  npm install
fi
npm run build:js
ruby -S bundle check >/dev/null || ruby -S bundle install

build_dir="$(mktemp -d "$preview_dir/site.XXXXXXXX")"
trap 'rm -rf -- "$build_dir" "$build_dir.link"' EXIT
if ! JEKYLL_ENV=development ruby -S bundle exec jekyll build \
    --config _config.yml,_config_docker.yml --baseurl "" --disable-disk-cache \
    --destination "$build_dir" >"$preview_dir/build.log" 2>&1; then
  tail -n 35 "$preview_dir/build.log" >&2
  exit 1
fi
test -s "$build_dir/index.html"

previous_build="$(readlink "$preview_dir/site" || true)"
ln -s -- "${build_dir##*/}" "$build_dir.link"
mv -Tf -- "$build_dir.link" "$preview_dir/site"
trap - EXIT
if [[ "$previous_build" =~ ^site\.[[:alnum:]]{8}$ ]]; then
  rm -rf -- "$preview_dir/$previous_build"
fi

if [[ -z "$server_pid" ]]; then
  # WEBrick serves byte ranges so the browser can seek in embedded videos.
  nohup ruby -S bundle exec ruby "${server_args[@]}" \
    9>&- </dev/null >"$preview_dir/server.log" 2>&1 &
  printf '%s\n' "$!" >"$preview_dir/server.pid"
fi

for attempt in {1..30}; do
  if curl --noproxy '*' --fail --silent --max-time 1 --output /dev/null "$preview_url/"; then
    printf '编译完成。请刷新 %s\n' "$preview_url"
    exit 0
  fi
  sleep 0.1
done

printf '网页已生成，但预览服务未能启动。\n' >&2
tail -n 15 "$preview_dir/server.log" >&2
exit 1
