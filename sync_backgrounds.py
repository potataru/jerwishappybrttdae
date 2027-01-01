from pathlib import Path
import json,re
root=Path(__file__).parent
config=json.loads((root/'data/background-slots.json').read_text())
registry=root/'data/registry.js'
text=registry.read_text()
assignment='window.JERVIS.backgroundSlots = '+json.dumps(config,ensure_ascii=False,indent=2)+';'
text,n=re.subn(r'window\.JERVIS\.backgroundSlots = \{.*?\};',assignment,text,flags=re.S)
if n!=1:raise SystemExit('Expected one generated background slot block')
registry.write_text(text)
