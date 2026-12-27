import sys;sys.dont_write_bytecode=True
from pw import S
for v in 'dpu':
    s=S(v);s.w(3500);s.sh('m'+v);s.g.click('.tile.hot');s.w(300);s.sh('q'+v);s.end()
