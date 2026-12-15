import html,csv,json,re,pathlib
cache=pathlib.Path('.cache')
names={int(n):v for n,l,v,_ in list(csv.reader((cache/'names.csv').open(encoding='utf8')))[1:] if l=='4'}
labels='方塊 乾淨 繽紛 複雜 構築 容器 可愛 電子產品 運動 布料 垃圾 聚會 玻璃 團體活動 堅硬 療癒 文字 食物造型 泥土 火焰 大自然 水域 奢華 金屬 微風 吵鬧 海洋 遊樂空間 花朵 交通工具 圓形 尖銳 閃亮 細長 柔軟 旋轉 陰森 石頭 奇特 符號 觀賞 搖晃 木製'.split()
cats={};mons={};items={}
pairs=re.findall(r'/favorites/([a-z]+)\.shtml"><u>([^<]+)',(cache/'index').read_text(encoding='latin1'))
assert len(pairs)==len(labels)
for (key,en),cn in zip(pairs,labels):
 if not (cache/key).exists(): print('missing',key);continue
 s=(cache/key).read_text(encoding='latin1').split('<h1>')[-1].split('</main>')[0]
 cats[key]=[cn,en]
 for id,name in re.findall(r'/items/([^"/]+)\.shtml"><u>([^<]+)',s):
  items.setdefault(id,[html.unescape(name),[]])[1].append(key)
 for id,img,num,name in re.findall(r'/pokedex/([^"/]+)\.shtml"><img src="/pokemonpokopia/pokemon/small/((\d+)[^"]*)\.png"[^>]*>.*?/pokedex/[^"/]+\.shtml"><u>([^<]+)',s,re.S):
  mons.setdefault(img,[names.get(int(num),name),html.unescape(name),id,[]])[3].append(key)
 a=s.count('/pokemon/small/');b=sum(key in m[3] for m in mons.values())
 print(key,s.count('height="64"'),sum(key in i[1] for i in items.values()),a,b)
print(len(mons),len(items),[(k,m[1]) for k,m in mons.items() if '-' in k])
if len(cats)==len(labels) and len(mons)>200:
 pathlib.Path('data.json').write_text(json.dumps([cats,mons,items],ensure_ascii=False),encoding='utf8')
