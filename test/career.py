import sys;sys.dont_write_bytecode=True
from pw import S
vp=sys.argv[1];mode=sys.argv[2];s=S(vp);p=vp+mode
s.g.click(f'.tile:has-text("{"Owner" if mode=="gm" else "Head coach"}")');s.w(300);s.sh(p+'_new');s.g.click('.tgrid .tb1 >> nth=8' if mode=='gm' else '.tgrid .tb1 >> nth=1');s.g.click('.gobar .go');s.w(600);s.sh(p+'_tip');s.g.click('.mfoot .go');s.w(200)
if mode=='gm':
    for i in range(3): s.g.click('.spn .ofr button >> nth=0')
for t in ['Squad','Practice','Transfers' if mode=='gm' else 'Players','Compete','World','Office' if mode=='gm' else 'Career','Home']:
    s.g.click(f'.cnav button:has-text("{t}")');s.w(200);s.sh(p+'_'+t.lower())
for i in range(int(sys.argv[3]) if len(sys.argv)>3 else 6):
    lab=s.g.inner_text('.cbtn')
    if 'Decide' in lab: s.g.click('.mail.ask .mo2 button >> nth=0')
    elif 'Match' in lab:
        s.g.click('.cbtn');s.w(150);s.sh(p+'_md');s.g.click('.mfoot button:has-text("Simulate")');s.w(300);s.sh(p+'_res');s.g.click('.mfoot .go')
    else: s.g.click('.cbtn')
    s.w(150)
    while s.g.query_selector('.mback .mfoot .go'): s.g.click('.mback .mfoot .go');s.w(80)
s.sh(p+'_home2')
# anything wider than the screen?
for t in ['Squad','Practice','Compete','World','Home']:
    s.g.click(f'.cnav button:has-text("{t}")');s.w(80);o=s.ev("()=>{const b=document.querySelector('.cbody');return b.scrollWidth-b.clientWidth}")
    if o>1: print('wide',t,o)
s.end()
