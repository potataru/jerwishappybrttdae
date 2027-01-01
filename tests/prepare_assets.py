"""Reproducible atlas extraction. Source archive is read-only input, not shipped."""
from pathlib import Path
from PIL import Image, ImageDraw
import shutil,json
ROOT=Path(__file__).resolve().parents[1]
SRC=ROOT.parent/'jervis-source'
used=['bedroom_day','common_room_overview','common_room_dialogue_day','greenhouse_overview_day','greenhouse_dialogue','stadium_overview','stadium_dialogue','library_overview','library_dialogue','courtyard_overview','courtyard_dialogue','great_hall_dialogue']
for name in used:shutil.copy2(SRC/f'assets/backgrounds/{name}.webp',ROOT/f'assets/backgrounds/{name}.webp')
for name in ['dialogue_window','speaker_nameplate','choice_button','choice_button_active','continue_arrow']:
 shutil.copy2(SRC/f'assets/ui/ui/{name}.png',ROOT/f'assets/ui/{name}.png')
for name in ['btn_settings','btn_map','btn_close','btn_back']:
 shutil.copy2(SRC/f'assets/ui/buttons_and_icons/{name}.png',ROOT/f'assets/ui/{name}.png')
for name,path in [('map','map/marauders_map.png'),('book','main_menu/main_menu_book.png')]:
 im=Image.open(SRC/f'assets/ui/{path}');im.thumbnail((1400,1600));im.save(ROOT/f'assets/ui/{name}.webp',quality=92)
sprites={'eli':'Элейн Тодд — игровой лист v0.5.png','izzy':'Изабелла Моррей — игровой лист v0.5.png','adi':'Аделин Эйвери — игровой лист v0.5.png','wendy':'Венди Виолет Гренуй — игровой лист v0.5.png','ses':'Сесилио Пирас — игровой лист v0.5.png','lina':'Лина Скотт — игровой лист v0.5.png','thea':'Ретея Хьюз — игровой лист v0.6.png'}
for id,file in sprites.items():
 im=Image.open(SRC/'legacy_art/02 Спрайты'/file).crop((0,0,96,128));im=im.crop(im.getbbox());im.save(ROOT/f'assets/sprites/{id}.png')
# Only the two top-row expressions used in this chapter; no speculative lower-row symbols.
portraits={'adi':'01_slytherin_girl_emotions.png','lina':'02_ravenclaw_girl_emotions.png','ses':'05_hufflepuff_boy_curly_v2_emotions.png','wendy':'06_hufflepuff_girl_blonde_emotions.png','thea':'07_hufflepuff_girl_pixie_emotions.png'}
for id,file in portraits.items():
 im=Image.open(SRC/'assets/emotion_sheets'/file)
 for col,emotion in enumerate(['neutral','smile']):
  frame=im.crop((col*512,0,(col+1)*512,512))
  # All exports share one fixed baseline/canvas, retaining scale between expressions.
  frame.save(ROOT/f'assets/portraits/{id}_{emotion}.png',optimize=True)
# Occlusion copies the real sofa's front edge. It is NOT a new seated pose.
bg=Image.open(SRC/'assets/backgrounds/common_room_overview.webp').convert('RGBA');mask=Image.new('L',bg.size);d=ImageDraw.Draw(mask)
d.polygon([(155,851),(191,868),(225,903),(258,940),(282,951),(324,952),(375,951),(391,980),(390,1012),(280,1077),(166,1021)],fill=255)
out=Image.new('RGBA',bg.size);out.paste(bg,(0,0),mask);out.save(ROOT/'assets/sprites/sofa_foreground.png',optimize=True)
audit={}
for p in (SRC/'assets/backgrounds').glob('*'):
 im=Image.open(p);audit[p.name]={'width':im.width,'height':im.height,'ratio':round(im.width/im.height,4)}
(ROOT/'docs/image-dimensions.json').write_text(json.dumps(audit,indent=2))
