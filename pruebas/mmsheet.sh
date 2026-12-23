cd /home/claude/tests; timeout 150 python3 -P menus2.py file:///home/claude/work/pub/menu.html ${1:-menu}
python3 -P - <<'P'
from PIL import Image
o=Image.new('RGB',(390+8+1280,844))
o.paste(Image.open('/home/claude/work/menus/m_menu_p.png').convert('RGB'),(0,0));o.paste(Image.open('/home/claude/work/menus/m_menu_d.png').convert('RGB'),(398,0));o.save('/home/claude/work/menus/mm.png')
P
