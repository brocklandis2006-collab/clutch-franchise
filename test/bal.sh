#!/bin/bash
# T win per map and overall, N matches each: test/bal.sh N maps...
cd "$(dirname "$0")/.."; N=$1; shift; M=${@:-$(node -e 'const E=require("./test/load.js")("MAPS");console.log(E.MAPS.map(m=>m.id).join(" "))')}
echo $M | tr ' ' '\n' | xargs -P2 -I{} sh -c "node test/eng.js $N 0 {} | head -1" | sort
