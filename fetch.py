import subprocess, re,time,pathlib
def fetch(url,name):
 p=pathlib.Path('.cache',name)
 if not p.exists():
  time.sleep(.35)
  subprocess.run(['curl.exe','-fsSL','--retry','2','--max-time','25',url,'-o',str(p)],check=True)
 return p.read_text(encoding='latin1')
base='https://www.serebii.net/pokemonpokopia/favorites'
index=fetch(base+'.shtml','index')
for key in re.findall(r'/favorites/([a-z]+)\.shtml"><u>',index):
 try: fetch(base+'/'+key+'.shtml',key)
 except Exception: print(key)
fetch('https://raw.githubusercontent.com/PokeAPI/pokeapi/master/data/v2/csv/pokemon_species_names.csv','names.csv')
