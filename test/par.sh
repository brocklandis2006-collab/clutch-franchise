#!/bin/bash
# all maps, N matches each, two at a time
cd "$(dirname "$0")/.."; for m in saltworks harbor frostline neon monsoon foundry belvedere gate14 laststop midway; do echo $m; done | xargs -P2 -I{} sh -c "node test/eng.js $1 0 {} > /tmp/par_{}.txt"; for m in saltworks harbor frostline neon monsoon foundry belvedere gate14 laststop midway; do head -1 /tmp/par_$m.txt; sed -n 3p /tmp/par_$m.txt; done
