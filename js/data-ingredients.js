/* Ingredient catalogue.
   Format: name | section | unit | pack | flags
   unit:  g, ml, pc, clove — dish quantities are written in this unit.
   pack:  "500 pack" = sold in 500-unit packs (blank = loose / by weight).
   flags (;-separated):
     P  store-cupboard staple, assumed in stock
     T  store-cupboard item you buy when a recipe needs it
     K  keeps well (not flagged as a leftover to use up)
     B  by-product (made by another dish); b:<per>=<fallback buy list>
     m:9-3  UK season (months, wraps round the year)
     w:150  average weight of one piece in grams
     a:alias,alias */
window.INGREDIENTS_TXT = `
# ---------- Fruit & veg
onion|veg|pc||K;w:150;a:onions,brown onion,yellow onion
red onion|veg|pc||K;w:150;a:red onions
shallot|veg|pc||K;w:40;a:shallots,banana shallot,thai shallots
garlic|veg|clove|10 bulb|K;w:5;a:garlic cloves,garlic clove
ginger|veg|g||K;a:fresh ginger,root ginger
spring onion|veg|pc|8 bunch|w:15;a:spring onions,scallions,scallion,negi,green onions
leek|veg|pc||m:9-4;w:250;a:leeks
carrot|veg|pc||K;w:100;a:carrots,baby carrots
celery|veg|pc|8 head|w:40;a:celery sticks,celery stick
potatoes|veg|g||K;a:potato,floury potatoes,maris piper,taro
waxy potatoes|veg|g|1000 bag|K;a:charlotte potatoes,salad potatoes
new potatoes|veg|g|750 bag|m:5-8;a:jersey royals
sweet potato|veg|g||K;a:sweet potatoes
celeriac|veg|pc||K;m:9-3;w:800
parsnip|veg|pc||m:10-3;w:150;a:parsnips
swede|veg|pc||K;m:10-3;w:700
turnip|veg|pc||m:10-3;w:150;a:turnips
beetroot|veg|pc||m:6-1;w:150
butternut squash|veg|pc||K;m:9-2;w:1000;a:squash,pumpkin,kabocha
jerusalem artichoke|veg|g||m:11-3;a:jerusalem artichokes
savoy cabbage|veg|pc||m:9-3;w:800;a:cabbage
white cabbage|veg|pc||K;w:900
red cabbage|veg|pc||K;m:9-2;w:900
hispi cabbage|veg|pc||m:5-10;w:600;a:pointed cabbage,sweetheart cabbage
chinese leaf|veg|pc||w:700;a:napa cabbage,chinese cabbage
pak choi|veg|pc|2 pack|w:120;a:bok choy,gai lan
cavolo nero|veg|g|200 bag|m:9-2
kale|veg|g|200 bag|m:9-3
spring greens|veg|g|250 bag|m:2-5;a:turnip greens
spinach|veg|g|200 bag|a:baby spinach,cassava leaves,bitterleaf,morning glory,kangkung,water spinach
chard|veg|g|200 bag|m:6-11;a:swiss chard,rainbow chard
watercress|veg|g|85 bag|m:4-9
rocket|veg|g|70 bag|a:arugula,salad leaves
lettuce|veg|pc||m:5-9;w:250;a:little gem,cos lettuce,romaine
cucumber|veg|pc||m:6-9;w:350
tomato|veg|g||m:6-9;a:tomatoes,vine tomatoes,ripe tomatoes
cherry tomatoes|veg|g|250 pack|m:6-9
aubergine|veg|pc||m:7-9;w:300;a:aubergines,eggplant
courgette|veg|pc||m:6-9;w:250;a:courgettes,zucchini
red pepper|veg|pc||m:7-9;w:180;a:red peppers,bell pepper,romano pepper
green pepper|veg|pc||m:7-9;w:160;a:green peppers,sivri pepper
padrón peppers|veg|g|150 pack|m:6-9;a:padron peppers,pimientos de padron
red chilli|veg|pc||w:15;a:red chillies,fresh chilli,chilli
green chilli|veg|pc||w:10;a:green chillies
bird's eye chilli|veg|pc||w:3;a:birds eye chilli,thai chilli,thai chillies,bird's eye chillies
scotch bonnet|veg|pc||w:10;a:habanero,scotch bonnets
mushrooms|veg|g|250 pack|a:chestnut mushrooms,button mushrooms
wild mushrooms|veg|g|200 pack|m:9-11;a:porcini,ceps,chanterelles,girolles,mixed wild mushrooms
shiitake|veg|g|150 pack|a:shiitake mushrooms,fresh shiitake
enoki|veg|g|150 pack|a:enoki mushrooms
asparagus|veg|g|250 bunch|m:4-6
broad beans|veg|g||m:6-8;a:fava beans,fresh broad beans
green beans|veg|g|200 pack|m:7-9;a:french beans,fine beans,long beans
fennel|veg|pc||m:6-10;w:250;a:fennel bulb
sweetcorn|veg|pc||m:8-9;a:corn on the cob
tenderstem broccoli|veg|g|200 pack|a:tenderstem,chinese broccoli
purple sprouting broccoli|veg|g|200 pack|m:2-4;a:cime di rapa,broccoli rabe,rapini
broccoli|veg|pc||w:350
cauliflower|veg|pc||w:700
brussels sprouts|veg|g|500 bag|m:10-2;a:sprouts
radishes|veg|g|200 bunch|m:4-9;a:radish
daikon|veg|g||m:10-3;a:mooli,white radish
bean sprouts|veg|g|300 bag|a:beansprouts
lemongrass|veg|pc|4 pack|w:20;a:lemongrass stalk,lemongrass stalks
galangal|veg|g|50 pack
lemon|veg|pc||K;w:100;a:lemons
lime|veg|pc||K;w:60;a:limes,calamansi
orange|veg|pc||K;w:180;a:oranges,bitter orange,seville orange
apple|veg|pc||K;m:8-2;w:150;a:apples,bramley apple,cooking apple
pomegranate|veg|pc||m:10-1;w:300;a:pomegranate seeds
plantain|veg|pc||w:250;a:plantains
okra|veg|g|200 pack
green papaya|veg|pc||w:600;a:papaya
pineapple|veg|pc||w:900
cherries|veg|g|300 pack|m:6-8
chestnuts|tins|g|180 pack|T;m:10-12;a:cooked chestnuts,vacuum-packed chestnuts

# ---------- Fresh herbs
coriander|herbs|g|30 pack|a:fresh coriander,cilantro,coriander leaves,coriander root
flat-leaf parsley|herbs|g|30 pack|a:parsley,flat leaf parsley,italian parsley
mint|herbs|g|30 pack|a:fresh mint,vietnamese mint
basil|herbs|g|30 pack|a:fresh basil,genovese basil
thai basil|herbs|g|30 pack|a:holy basil,scent leaf
dill|herbs|g|30 pack|a:fresh dill
chives|herbs|g|20 pack|a:garlic chives,chinese chives
tarragon|herbs|g|20 pack
rosemary|herbs|g|20 pack
thyme|herbs|g|20 pack|a:fresh thyme
sage|herbs|g|20 pack|a:fresh sage

# ---------- Meat
chicken thighs|meat|g|500 pack|a:chicken thigh,chicken thigh fillets,boneless chicken thighs,chicken thigh meat
chicken legs|meat|pc|4 pack|w:300;a:chicken leg,whole chicken legs,chicken drumsticks,bone-in chicken thighs
chicken breast|meat|g|300 pack|a:chicken breasts,chicken breast fillets
chicken wings|meat|g|500 pack|a:wings
whole chicken|meat|pc|1 bird|w:1600;a:chicken,roasting chicken
chicken carcass|meat|pc||B;b:1=chicken wings 600;a:chicken carcasses,chicken bones
cooked chicken|meat|g||B;b:150=chicken thighs 200;a:leftover chicken,leftover roast chicken,roast chicken meat
duck legs|meat|pc|2 pack|w:300;a:duck leg
duck breast|meat|pc|2 pack|w:200;a:duck breasts,magret
whole duck|meat|pc|1 bird|w:2200;a:duck
duck carcass|meat|pc||B;b:1=chicken wings 500
cooked duck|meat|g||B;b:150=duck legs 1;a:leftover duck,roast duck meat
beef mince|meat|g|500 pack|a:minced beef,ground beef
beef chuck|meat|g|500 pack|a:braising steak,stewing beef,diced beef,beef skirt,chuck steak
beef shin|meat|g||a:shin of beef,beef cheek,brisket
sirloin steak|meat|g||a:steak,ribeye,rib-eye,flank steak,bavette,thinly sliced beef,beef sirloin
beef fillet|meat|g||a:fillet steak,beef tenderloin
beef topside|meat|g||a:topside,silverside,tafelspitz,beef roasting joint,rump cap
beef bones|meat|g||a:marrow bones,beef marrow bones,veal bones
veal escalope|meat|g||a:veal escalopes,veal cutlet,pork escalope
veal shin|meat|g||a:osso buco,veal shank,diced veal,rose veal
lamb mince|meat|g|500 pack|a:minced lamb,ground lamb
lamb shoulder|meat|g||a:bone-in lamb shoulder,lamb shoulder joint
diced lamb|meat|g|400 pack|a:lamb leg,diced lamb shoulder,lamb neck chunks,mutton
lamb neck fillet|meat|g||a:lamb neck
lamb shank|meat|pc||w:450;a:lamb shanks
lamb chops|meat|g||a:lamb cutlets
cooked lamb|meat|g||B;b:150=lamb mince 150;a:leftover lamb,leftover roast lamb
goat|meat|g||a:goat meat,diced goat
rabbit|meat|g||a:rabbit pieces
venison|meat|g||m:10-3;a:diced venison,venison haunch
pheasant|meat|pc||m:10-1;w:900;a:pheasants
pork mince|meat|g|500 pack|a:minced pork,ground pork
pork belly|meat|g||a:pork belly slices,belly pork
pork shoulder|meat|g||a:pork collar,pork neck,pork butt,pork shoulder steaks
pork loin|meat|g||a:pork loin steaks,pork chops
pork tenderloin|meat|g||a:pork fillet
pork bones|meat|g||a:pork neck bones,pork back bones
pork trotters|meat|pc||w:500;a:pig's trotters,pork trotter
pork ribs|meat|g||a:spare ribs,pork spare ribs
char siu pork|meat|g||B;b:100=pork shoulder 130,hoisin sauce,honey;a:char siu,leftover char siu
pork sausages|meat|pc|6 pack|w:67;a:sausages,cumberland sausages
toulouse sausage|meat|g|400 pack|a:toulouse sausages
gammon|meat|g||a:gammon steak,ham
ham hock|meat|pc||w:1000;a:smoked ham hock

# ---------- Fish & seafood
white fish fillet|fish|g||a:cod,hake,haddock,pollock,cod fillet,hake fillet,white fish,catfish,bream fillet
whole fish|fish|pc||w:500;a:whole sea bass,sea bream,whole sea bream,tilapia,whole tilapia,sea bass
salmon fillet|fish|g||a:salmon
sushi-grade salmon|fish|g||a:sashimi salmon,sashimi-grade salmon
tuna|fish|g||a:sashimi tuna,tuna steak,sushi-grade tuna,tuna loin
smoked haddock|fish|g||a:undyed smoked haddock,smoked fish
mackerel|fish|g||m:5-10;a:mackerel fillets,saba
sardines|fish|g||m:6-9
black cod|fish|g||a:sablefish
monkfish|fish|g||a:monkfish tail
sole|fish|g||a:dover sole,lemon sole,plaice
mussels|fish|g|500 bag|m:9-4
clams|fish|g||a:vongole,palourdes
raw prawns|fish|g||a:king prawns,raw king prawns,prawns,shrimp
squid|fish|g||a:calamari,cuttlefish
octopus|fish|g||a:octopus tentacles
crab meat|fish|g|100 pack|m:4-11;a:crab,white crab meat,brown crab meat
squid ink|fish|g|8 sachet|T;a:cuttlefish ink

# ---------- Dairy & eggs
eggs|dairy|pc|6 box|K;w:55;a:egg,egg yolks,egg yolk,egg whites,large eggs
butter|dairy|g|250 block|P;K;a:unsalted butter,salted butter
double cream|dairy|ml|300 pot|a:cream,heavy cream,whipping cream,single cream
crème fraîche|dairy|ml|200 pot|a:creme fraiche,sour cream,smetana
whole milk|dairy|ml|1000 bottle|a:milk
greek yogurt|dairy|g|500 pot|a:yogurt,yoghurt,natural yogurt,greek yoghurt,jameed
parmesan|dairy|g|200 block|P;K;a:parmigiano reggiano,parmigiano,grana padano,kefalotyri
pecorino romano|dairy|g|200 block|K;a:pecorino
gruyère|dairy|g|200 block|K;a:gruyere,comté,comte,emmental,bergkäse,kasar
mozzarella|dairy|g|125 ball|a:fior di latte,buffalo mozzarella,suluguni,imeruli,oaxaca cheese
burrata|dairy|g|150 ball
ricotta|dairy|g|250 tub
ricotta salata|dairy|g|200 pack|K
feta|dairy|g|200 block|a:feta cheese,queso fresco,cotija,bryndza,sheep cheese
paneer|dairy|g|225 pack
reblochon|dairy|g|450 wheel
stilton|dairy|g|200 pack|a:blue cheese
mature cheddar|dairy|g|350 block|K;a:cheddar
quark|dairy|g|250 tub|a:topfen,curd cheese,twarog,turo,tvaroh,cottage cheese,farmer cheese

# ---------- Chilled & deli
guanciale|chilled|g|150 pack|a:cured pork cheek
pancetta|chilled|g|130 pack|a:pancetta cubes,lardons
smoked bacon|chilled|g|200 pack|a:streaky bacon,bacon,bacon lardons,smoked lardons
prosciutto|chilled|g|80 pack|a:parma ham,prosciutto crudo
serrano ham|chilled|g|80 pack|a:jamon,jamon serrano
chorizo|chilled|g|200 pack|a:cooking chorizo,chourico,sucuk
morcilla|chilled|g|200 pack|a:black pudding
'nduja|chilled|g|90 jar|a:nduja
tofu|chilled|g|400 block|a:firm tofu,tofu block
silken tofu|chilled|g|300 pack|a:soft tofu
fresh egg pasta|chilled|g|250 pack|a:fresh pasta,egg pasta,tagliatelle,pappardelle,lasagne sheets,fresh lasagne
fresh ramen noodles|chilled|g|300 pack|a:ramen noodles,fresh noodles
udon noodles|chilled|g|200 pack|a:udon,fresh udon
filo pastry|chilled|g|270 pack|a:filo,yufka
puff pastry|chilled|g|320 sheet|a:all-butter puff pastry
shortcrust pastry|chilled|g|320 pack
hummus|chilled|g|300 tub
chicken stock|chilled|ml|500 pot|a:fresh chicken stock,chicken broth
beef stock|chilled|ml|500 pot|a:beef broth,fresh beef stock
fish stock|chilled|ml|500 pot|a:fish broth
leftover risotto|chilled|g||B;b:250=arborio rice 80,parmesan 20,chicken stock 300

# ---------- Bakery
sourdough bread|bakery|g|800 loaf|a:sourdough,crusty bread,bread,country bread,semmel
baguette|bakery|pc||w:250;a:baguettes,banh mi rolls,petit pain,french stick
pitta|bakery|pc|6 pack|w:60;a:pitta bread,pita,flatbreads,flatbread,lavash,khobz,taboon bread,shrak
naan|bakery|pc|2 pack|w:130;a:naan bread

# ---------- Frozen
peas|frozen|g|900 bag|P;K;a:frozen peas,petits pois
dumpling wrappers|frozen|pc|40 pack|a:gyoza wrappers,wonton wrappers,jiaozi wrappers
aburaage|frozen|pc|4 pack|T;a:fried tofu pouches,inari
molokhia|frozen|g|400 pack|a:jute leaves,frozen molokhia

# ---------- Tins & jars
coconut milk|tins|ml|400 tin|T;a:coconut cream,tinned coconut milk
chopped tomatoes|tins|g|400 tin|T;a:tinned tomatoes,plum tomatoes,san marzano tomatoes,tinned plum tomatoes
passata|tins|g|500 carton|T
chickpeas|tins|g|400 tin|T;a:tinned chickpeas,garbanzos
cannellini beans|tins|g|400 tin|T;a:white beans,tinned white beans,haricot beans
borlotti beans|tins|g|400 tin|T;a:borlotti
butter beans|tins|g|400 tin|T;a:gigantes,lima beans,garrofo
kidney beans|tins|g|400 tin|T;a:red kidney beans
tinned sweetcorn|tins|g|200 tin|T;a:sweetcorn tin,creamed corn
bamboo shoots|tins|g|225 tin|T
tinned tuna|tins|g|160 tin|T;a:tuna in olive oil
peanut butter|tins|g|340 jar|T;a:smooth peanut butter,groundnut paste
olives|tins|g|200 jar|T;a:kalamata olives,green olives,black olives
preserved lemons|tins|pc|6 jar|T;a:preserved lemon
sauerkraut|tins|g|500 jar|T
duck fat|tins|g|320 jar|T;a:goose fat
tomato purée|tins|g||P;a:tomato paste,tomato puree,double concentrate
gherkins|tins|g||P;a:pickles,cornichons,pickled cucumbers,dill pickles
capers|tins|g||P
anchovies|tins|g|50 tin|P;a:anchovy,anchovy fillets
ghee|tins|g||P
stock cube|tins|pc||P;a:stock cubes,maggi,bouillon

# ---------- Rice, pasta, pulses & nuts
basmati rice|dry|g||P;a:rice,basmati,long-grain rice,idli rice
sushi rice|dry|g||P;a:japanese rice,short-grain rice,koshihikari
jasmine rice|dry|g||P;a:thai rice,thai fragrant rice
glutinous rice|world|g|1000 bag|T;a:sticky rice
bomba rice|dry|g|500 pack|T;a:paella rice,calasparra rice
arborio rice|dry|g|500 pack|T;a:risotto rice,carnaroli,vialone nano
dried pasta|dry|g|500 pack|T;a:spaghetti,bucatini,rigatoni,penne,paccheri,linguine,trofie,orecchiette,macaroni,ditalini,fideos,reshteh,fleckerl,tonnarelli,pasta
orzo|dry|g|500 pack|T;a:kritharaki,sehriye
couscous|dry|g|500 pack|P
bulgur wheat|dry|g|500 pack|P;a:bulgur,bulgar wheat
freekeh|dry|g|200 pack|T
pearl barley|dry|g|500 pack|T;a:barley
red lentils|dry|g|500 pack|P
green lentils|dry|g|500 pack|P;a:puy lentils,brown lentils
split peas|dry|g|500 pack|T;a:yellow split peas,chana dal,toor dal,green split peas
urad dal|dry|g|500 pack|T;a:black lentils,whole urad
dried chickpeas|dry|g|500 pack|P
dried haricot beans|dry|g|500 pack|T;a:dried white beans,fabes,lingot beans,dried cannellini beans
dried fava beans|dry|g|500 pack|T;a:dried broad beans,split fava beans
dried soybeans|dry|g|500 pack|P;a:soybeans,soya beans
prunes|dry|g|250 pack|T
dried apricots|dry|g|250 pack|T
dates|dry|g|250 pack|T;a:medjool dates
raisins|dry|g||P;a:sultanas,currants
walnuts|dry|g|150 pack|T
pine nuts|dry|g|100 pack|T
almonds|dry|g|200 pack|T;a:flaked almonds,ground almonds,blanched almonds
peanuts|dry|g|200 pack|T;a:roasted peanuts,raw peanuts
cashews|dry|g|200 pack|T;a:cashew nuts
pistachios|dry|g|150 pack|T
pumpkin seeds|dry|g|150 pack|T;a:pepitas,egusi,egusi seeds,melon seeds
sesame seeds|dry|g||P
dried porcini|dry|g|30 pack|T

# ---------- World foods
egg noodles|world|g|300 pack|T;a:dried egg noodles,wonton noodles,chow mein noodles,wheat noodles
rice noodles|world|g|400 pack|T;a:flat rice noodles,rice sticks,pho noodles,bun noodles,rice vermicelli,ho fun,wide rice noodles
glass noodles|world|g|200 pack|T;a:mung bean noodles,cellophane noodles,glass vermicelli,dangmyeon,sweet potato noodles
soba noodles|world|g|300 pack|T;a:soba
rice paper|world|pc|30 pack|T;a:rice paper wrappers
mochi|world|pc|8 pack|T;a:rice cakes,kirimochi
cassava flour|world|g|1000 bag|T;a:fufu flour,gari,fufu
red palm oil|world|ml|500 bottle|T;a:palm oil,palm nut cream
kashk|world|g|200 jar|T
miso|world|g||P;a:white miso,red miso,shiro miso,saikyo miso,doenjang
dashi|world|ml||P;a:dashi stock,dashi powder
kombu|world|g||P;a:kelp
katsuobushi|world|g||P;a:bonito flakes
nori|world|pc||P;a:nori sheets,seaweed
wakame|world|g||P
dried shiitake|world|g||P;a:dried shiitake mushrooms
dried shrimp|world|g||P;a:crayfish,ground crayfish,maldive fish
fried shallots|world|g||P;a:crispy shallots,crispy onions
pickled ginger|world|g||P;a:gari ginger,sushi ginger,beni shoga
wasabi|world|g||P
tahini|world|g||P;a:sesame paste,chinese sesame paste
nigari|world|g||P;a:magnesium chloride
kewpie mayo|world|g||P;a:kewpie,japanese mayonnaise
tonkatsu sauce|world|ml||P;a:bulldog sauce,okonomiyaki sauce
shrimp paste|world|g||P;a:belacan,kapi,mam tom,bagoong
nam prik pao|world|g||P;a:thai chilli jam,chilli jam
doubanjiang|world|g||P;a:chilli bean paste,toban djan,pixian doubanjiang
fermented black beans|world|g||P;a:douchi
preserved vegetable (ya cai)|world|g||P;a:ya cai,sui mi ya cai,zha cai,preserved mustard greens,pickled mustard greens
palm sugar|world|g||P;a:jaggery,coconut sugar
potato starch|world|g||P;a:katakuriko
panko|world|g||P;a:panko breadcrumbs
rice flour|world|g||P

# ---------- Baking
plain flour|baking|g||P;a:flour,all-purpose flour,tempura flour
00 flour|baking|g|1000 bag|P;a:tipo 00 flour,pasta flour,pizza flour
strong white flour|baking|g|1500 bag|P;a:bread flour
semolina|baking|g||P;a:semola rimacinata,semolina flour
chickpea flour|baking|g||P;a:gram flour,besan
cornflour|baking|g||P;a:cornstarch
breadcrumbs|baking|g||P;a:dried breadcrumbs
dried yeast|baking|g||P;a:yeast,instant yeast
baking powder|baking|g||P
bicarbonate of soda|baking|g||P;a:baking soda,kansui,baked soda
gelatine|baking|g||P;a:gelatin,leaf gelatine
sugar|baking|g||P;a:caster sugar,granulated sugar,icing sugar,rock sugar
dark brown sugar|baking|g||P;a:muscovado,brown sugar,soft brown sugar
honey|baking|g||P
desiccated coconut|baking|g||P;a:kerisik,grated coconut

# ---------- Spices
salt|spice|g||P;a:sea salt,flaky salt,maldon
black pepper|spice|g||P;a:pepper,black peppercorns
white pepper|spice|g||P;a:white peppercorns,penja pepper
sichuan peppercorns|spice|g||P;a:sichuan pepper
dried chillies|spice|g||P;a:dried red chillies,kashmiri chillies,kashmiri chilli,chiles de arbol,dried chilli
chilli flakes|spice|g||P;a:pul biber,aleppo pepper,urfa biber,red pepper flakes,shichimi,shichimi togarashi,chilli powder,cayenne,gochugaru,korean chilli flakes
smoked paprika|spice|g||P;a:pimenton,pimenton de la vera
paprika|spice|g||P;a:sweet paprika,hot paprika,hungarian paprika
cumin seeds|spice|g||P;a:cumin,ground cumin
coriander seeds|spice|g||P;a:ground coriander
turmeric|spice|g||P;a:ground turmeric
garam masala|spice|g||P
curry powder|spice|g||P;a:madras curry powder,japanese curry powder
fenugreek|spice|g||P;a:kasuri methi,fenugreek leaves,fenugreek seeds,dried fenugreek
fennel seeds|spice|g||P
mustard seeds|spice|g||P;a:black mustard seeds
cardamom|spice|g||P;a:cardamom pods,green cardamom,black cardamom
cloves|spice|g||P
cinnamon stick|spice|g||P;a:cinnamon,cassia,ground cinnamon,cinnamon sticks
star anise|spice|g||P
nutmeg|spice|g||P
allspice|spice|g||P;a:pimento
caraway seeds|spice|g||P;a:caraway
juniper berries|spice|g||P;a:juniper
saffron|spice|g||P
sumac|spice|g||P
za'atar|spice|g||P;a:zaatar
ras el hanout|spice|g||P
baharat|spice|g||P;a:seven spice,lebanese seven spice,7 spice
chinese five spice|spice|g||P;a:five spice
bay leaves|spice|g||P;a:bay leaf
dried oregano|spice|g||P;a:oregano,dried thyme,marjoram,dried marjoram
dried mint|spice|g||P
asafoetida|spice|g||P;a:hing
curry leaves|spice|g||P
lime leaves|spice|g||P;a:kaffir lime leaves,makrut lime leaves
dried limes|spice|g||P;a:loomi,limoo omani,black limes
dried barberries|spice|g||P;a:barberries,zereshk

# ---------- Oils, vinegars & sauces
soy sauce|sauce|ml||P;a:light soy sauce,shoyu,light soy
dark soy sauce|sauce|ml||P;a:dark soy
oyster sauce|sauce|ml||P
fish sauce|sauce|ml||P;a:nam pla,nuoc mam
hoisin sauce|sauce|ml||P;a:hoisin,sweet bean sauce,tianmian jiang
chinese black vinegar|sauce|ml||P;a:black vinegar,chinkiang vinegar
rice vinegar|sauce|ml||P;a:sushi vinegar,rice wine vinegar,cane vinegar
sherry vinegar|sauce|ml||P
red wine vinegar|sauce|ml||P;a:white wine vinegar,vinegar,cider vinegar
sesame oil|sauce|ml||P;a:toasted sesame oil
olive oil|sauce|ml||P;a:extra virgin olive oil,extra-virgin olive oil
vegetable oil|sauce|ml||P;a:neutral oil,groundnut oil,sunflower oil,rapeseed oil,oil
chilli oil|sauce|ml||P;a:chilli crisp,lao gan ma,rayu,la-yu
worcestershire sauce|sauce|ml||P;a:worcester sauce
dijon mustard|sauce|g||P;a:mustard,english mustard,karashi,wholegrain mustard
ketchup|sauce|ml||P;a:tomato ketchup
mayonnaise|sauce|g||P;a:mayo
pomegranate molasses|sauce|ml||P
harissa|sauce|g||P;a:rose harissa
tamarind paste|sauce|g||P;a:tamarind
horseradish sauce|sauce|g||P;a:horseradish,creamed horseradish
pumpkin seed oil|sauce|ml||T;a:kurbiskernol,styrian pumpkin seed oil

# ---------- Wine & cooking alcohol
shaoxing wine|alcohol|ml||P;a:shaoxing,chinese rice wine
sake|alcohol|ml||P;a:cooking sake
mirin|alcohol|ml||P
dry sherry|alcohol|ml||P;a:fino,fino sherry,sherry,oloroso
red wine|alcohol|ml|750 bottle|T
white wine|alcohol|ml|750 bottle|T;a:dry white wine,vermouth,cider
beer|alcohol|ml|500 bottle|T;a:ale,stout,lager,bitter
# ---------- Stocks & whole-animal by-products
fish bones|fish|g||a:fish heads,fish trimmings,fish carcass
fish frame|fish|pc||B;b:1=fish bones 500;a:fish frames,white fish frame

# ---------- Wider world
avocado|veg|pc||w:200;a:avocados
endive|veg|pc||m:10-4;w:120;a:chicory,witlof,chicons,frisée,frisee,curly endive
jalapeño|veg|pc||w:20;a:jalapeno,jalapenos,serrano chilli
poblano peppers|veg|pc||w:150;a:poblano,poblanos,anaheim peppers
cassava|veg|g||a:yuca,manioc
pandan leaves|frozen|g|50 pack|T;a:pandan,screwpine
spring roll wrappers|frozen|pc|20 pack|T;a:lumpia wrappers,spring roll pastry
kimchi|chilled|g|300 jar|a:napa kimchi
korean rice cakes|chilled|g|500 pack|a:tteok,garaetteok,rice cake sticks
tempeh|chilled|g|200 block
chinese sausage|chilled|g|200 pack|a:lap cheong,lap chong
smoked sausage|chilled|g|250 pack|a:kielbasa,andouille,krakowska,smoked kielbasa,saitenwurst
bratwurst|meat|pc|6 pack|w:90;a:frankfurters,wiener,bockwurst,boerewors,currywurst
pork knuckle|meat|pc||w:1000;a:schweinshaxe,ham knuckle
beef short ribs|meat|g||a:short ribs,galbi
oxtail|meat|g||a:ox tail
turkey crown|meat|g||a:turkey,turkey breast
salt cod|fish|g||a:bacalhau,saltfish,bacalao,baccala
raclette cheese|dairy|g|400 pack|a:raclette,vacherin
edam|dairy|g|250 block|K;a:gouda,eidam,hermelin
halloumi|dairy|g|225 block
buttermilk|dairy|ml|300 pot|a:kefir
burger buns|bakery|pc|4 pack|w:70;a:brioche buns,bread rolls,hoagie rolls,sub rolls,lepinja
rye bread|bakery|g|500 loaf|a:pumpernickel,rugbrod,dark rye bread
corn tortillas|bakery|pc|12 pack|w:30;a:tortillas,flour tortillas,taco shells,tostadas
black beans|tins|g|400 tin|T;a:turtle beans,frijoles negros
pinto beans|tins|g|400 tin|T;a:refried beans
black-eyed beans|tins|g|400 tin|T;a:black eyed peas,black-eyed peas,cowpeas,pigeon peas
baked beans|tins|g|415 tin|T
hominy|tins|g|400 tin|T;a:pozole corn,posole
ackee|tins|g|540 tin|T
tomatillos|tins|g|400 tin|T;a:tomatillo,salsa verde
chipotle in adobo|tins|g|200 tin|T;a:chipotle,chipotles,chipotle paste
ajvar|tins|g|350 jar|T
lingonberry jam|tins|g|300 jar|T;a:cranberry sauce,redcurrant jelly,lingonberries
chutney|sauce|g||P;a:mango chutney,apricot jam,fruit chutney
polenta|dry|g|500 pack|P;a:cornmeal,grits,maize meal,pap
quinoa|dry|g|500 pack|T
buckwheat flour|baking|g|500 pack|T;a:buckwheat,kasha,buckwheat groats,sarrasin
macadamia nuts|dry|g|100 pack|T;a:candlenuts,macadamias
masa harina|world|g|1000 bag|T;a:harina pan,precooked cornmeal,maize flour,masarepa
teff flour|world|g|1000 bag|T;a:injera,teff
gochujang|world|g|500 tub|T;a:korean chilli paste
chunjang|world|g|300 pack|T;a:korean black bean paste
kecap manis|sauce|ml||T;a:sweet soy sauce,ketjap manis
sambal oelek|sauce|g||T;a:sambal,sambal belacan
sweet chilli sauce|sauce|ml||P
hot sauce|sauce|ml||P;a:tabasco,sriracha,louisiana hot sauce,franks hot sauce
bbq sauce|sauce|ml||P;a:barbecue sauce
tkemali|sauce|ml||T;a:sour plum sauce
ají amarillo paste|world|g||T;a:aji amarillo
rye flour|baking|g||T;a:zurek starter,sour rye
dark chocolate|baking|g||P;a:mexican chocolate,chocolate
cajun seasoning|spice|g||T;a:creole seasoning
berbere|spice|g||T;a:berbere spice
khmeli suneli|spice|g||T;a:svanetian salt,blue fenugreek,utskho suneli
achiote|spice|g||T;a:annatto,achiote paste,recado rojo
cooked ham|chilled|g|120 pack|a:ham,sliced ham,jambon,honey roast ham
poussin|meat|pc|1 bird|w:500;a:spring chicken,cornish hen
nigella seeds|spice|g||P;a:kalonji,black onion seeds
`;
