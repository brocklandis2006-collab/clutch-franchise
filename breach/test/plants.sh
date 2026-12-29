#!/bin/bash
# plant.js on every core, added up. plants.sh matches seed
cd "$(dirname "$0")";n=${1:-60};c=$(nproc);k=$(((n+c-1)/c));t=$(mktemp -d);for i in $(seq 0 $((c-1)));do JSON=1 node plant.js $k ${2:-0} $((i*k)) >$t/$i& done;wait
node addup.js $t/*
