/* Dish library, part 2 — more cuisines and more of the base types (pizza & flatbreads, grills, wraps, stir-fries…).
   Same format as data-dishes.js. */
window.DISHES_RAW.push(
// ======================= IRISH =======================
["Irish stew","ie","stew","win aut",2,"pc sc","lamb neck fillet 200, potatoes 250, onion 1, carrot 1, pearl barley 20, thyme 2, flat-leaf parsley 5, chicken stock 300","",""],
["Dublin coddle","ie","stew","win",1,"sc","pork sausages 3, smoked bacon 80, potatoes 250, onion 1, flat-leaf parsley 5, chicken stock 250, sourdough bread 80","",""],
["Bacon & cabbage with parsley sauce","ie","main","win aut",2,"pc","gammon 200@800, savoy cabbage 0.3, potatoes 250, butter 20, whole milk 150, plain flour, flat-leaf parsley 10","","Soak the gammon overnight if it's a salty one"],
["Irish seafood chowder & soda bread","ie","soup","aut win",2,"","smoked haddock 80, salmon fillet 60, mussels 120, potatoes 120, leek 0.5, smoked bacon 30, double cream 60, fish stock 300, dill 5, buttermilk 80, plain flour 90, bicarbonate of soda","",""],
["Beef & Guinness pie","ie","pie","win aut",2,"sc","beef chuck 220, beer 200, onion 1, carrot 1, mushrooms 80, puff pastry 120, beef stock 150, thyme 2, tomato purée, plain flour","","Make the filling the day before"],
["Pork chops with colcannon","ie","grill","aut win",1,"sv","pork loin 220, potatoes 250, kale 60, spring onion 2, butter 30, whole milk 60, apple 0.5","",""],

// ======================= BRITISH extras =======================
["Christmas turkey crown with all the trimmings","gb","roast feast","win",3,"","turkey crown 300@1800, pork sausages 2, smoked bacon 40, brussels sprouts 150, potatoes 300, parsnip 1, carrot 1, chestnuts 40, sage 3, onion 0.5, breadcrumbs 30, lingonberry jam 30, goose fat 30, chicken stock 150, plain flour","","Brine the crown overnight; peel the veg the day before"],
["Scotch eggs with piccalilli & leaves","gb","fried","spr sum",2,"","eggs 2.5, pork sausages 2, breadcrumbs 40, plain flour 20, rocket 40, chutney, vegetable oil","",""],
["Posh fish finger sandwich","gb","wrap fried","all",1,"","white fish fillet 150, panko 40, eggs 1, plain flour 20, sourdough bread 120, lettuce 0.25, capers, gherkins 20, mayonnaise, lemon 0.5","",""],
["Lamb chops, minted peas & Jersey royals","gb","grill","spr sum",1,"sv","lamb chops 250, new potatoes 250, peas 100, mint 10, butter 20","",""],
["Smoked haddock, poached egg & colcannon","gb","main","win spr",1,"","smoked haddock 180, eggs 1, potatoes 250, savoy cabbage 0.2, spring onion 2, butter 30, whole milk 60, chives 5","",""],
["Ham, egg & chips","gb","eggs","all",1,"","gammon 200, eggs 2, potatoes 300, peas 80, vegetable oil","",""],

// ======================= FRENCH extras =======================
["Tarte flambée (Flammkuchen)","fr","pizza","aut win spr",1,"mx","strong white flour 120, dried yeast, crème fraîche 80, smoked bacon 70, onion 1, nutmeg","",""],
["Pissaladière","fr","pizza","spr sum",2,"mx","strong white flour 120, dried yeast, onion 2.5, anchovies 20, olives 30, thyme 2, olive oil","","Cook the onions down for an hour — can be done the day before"],
["Galettes complètes","fr","eggs","all",1,"","buckwheat flour 80, eggs 2, cooked ham 60, gruyère 50, butter 20, lettuce 0.25, dijon mustard","",""],
["Salade lyonnaise","fr","salad","aut win spr",1,"","endive 1, smoked bacon 80, eggs 1, sourdough bread 50, dijon mustard, red wine vinegar, shallot 0.5","",""],
["Croque monsieur & green salad","fr","wrap eggs","all",1,"ov","sourdough bread 120, cooked ham 70, gruyère 60, butter 15, whole milk 100, plain flour, dijon mustard, nutmeg, lettuce 0.25","",""],
["Rack of lamb with gratin dauphinois","fr","roast pie","spr",2,"sv","lamb chops 250, potatoes 250, double cream 100, whole milk 50, garlic 2, rosemary 2, green beans 100, butter 15","",""],
["Poulet chasseur","fr","stew","aut",1,"","chicken legs 1, mushrooms 100, shallot 1, tomato 100, white wine 80, tarragon 3, chicken stock 100, butter 15, new potatoes 200","",""],
["Brandade de morue","fr","pie","win",2,"","salt cod 150, potatoes 200, garlic 2, whole milk 100, olive oil, baguette 0.3, flat-leaf parsley 5, lettuce 0.25","",""],
["Garbure","fr","soup","win",2,"","duck legs 0.5, white cabbage 0.25, potatoes 150, dried haricot beans 60, carrot 1, leek 0.5, turnip 0.5, smoked bacon 40, garlic 2, chicken stock 400, sourdough bread 60","",""],

// ======================= ITALIAN extras =======================
["Pizza bianca with potato & rosemary","it","pizza","aut win",2,"mx","00 flour 150, dried yeast, waxy potatoes 120, rosemary 2, mozzarella 80, parmesan 15, olive oil","","Make the dough the day before for a better crust"],
["Calzone with 'nduja & ricotta","it","pizza","all",2,"mx","00 flour 150, dried yeast, ricotta 80, mozzarella 80, 'nduja 40, chopped tomatoes 80, basil 5","",""],
["Sfincione (Palermo pizza)","it","pizza","win spr",2,"mx","strong white flour 150, dried yeast, chopped tomatoes 130, onion 1, anchovies 15, breadcrumbs 20, pecorino romano 30, dried oregano, olive oil","",""],
["Porchetta with salsa verde","it","roast","aut win",3,"","pork belly 300@1500, fennel seeds, rosemary 3, garlic 3, lemon 0.5, flat-leaf parsley 10, capers, anchovies, new potatoes 200, cavolo nero 80","","Season and dry the skin uncovered in the fridge overnight"],
["Panzanella with burrata","it","salad","sum",1,"cold","sourdough bread 120, tomato 250, cucumber 0.5, red onion 0.5, basil 10, capers, red wine vinegar, olive oil, burrata 100","",""],
["Courgette, mint & ricotta frittata","it","eggs","sum spr",1,"","eggs 3, courgette 1, mint 5, parmesan 25, ricotta 50, rocket 40, olive oil","",""],
["Pollo alla diavola","it","grill","sum spr",1,"","chicken legs 1.5, chilli flakes, lemon 1, rosemary 2, garlic 2, rocket 40, new potatoes 200, olive oil","",""],
["Polenta with sausage ragù","it","stew","aut win",1,"","polenta 80, pork sausages 2.5, chopped tomatoes 200, red wine 60, onion 0.5, fennel seeds, parmesan 30, butter 20, rosemary 2","",""],
["Fritto misto di mare","it","fried","sum",2,"","squid 100, raw prawns 100, white fish fillet 80, semolina 40, plain flour 30, lemon 1, vegetable oil, mayonnaise","",""],
["Spaghetti alla Nerano","it","pasta","sum",1,"","dried pasta 110, courgette 1.5, basil 10, parmesan 40, vegetable oil, butter 10","",""],
["Agnolotti del plin","it","pasta dumpling","aut win",3,"pm","fresh egg pasta 140, pork shoulder 60, beef chuck 60, savoy cabbage 0.1, parmesan 30, butter 30, sage 3, red wine 50","","Braise the meat for the filling the day before"],
["Bigoli in salsa","it","pasta","win",1,"","dried pasta 110, onion 1.5, anchovies 25, flat-leaf parsley 5, olive oil","",""],

// ======================= SPANISH extras =======================
["Coca de recapte","es","pizza","sum aut",2,"mx","strong white flour 130, dried yeast, red pepper 1, aubergine 0.5, onion 1, anchovies 15, olive oil","",""],
["Huevos rotos with jamón","es","eggs","all",1,"","potatoes 300, eggs 2, serrano ham 60, olive oil, smoked paprika, padrón peppers 80","",""],
["Secreto ibérico with mojo verde","es","grill","sum",1,"sv","pork shoulder 200, potatoes 250, green pepper 0.5, garlic 2, cumin seeds, sherry vinegar, olive oil, coriander 5","",""],
["Gambas al ajillo & pan con tomate","es","feast","all",1,"","raw prawns 200, garlic 5, dried chillies, olive oil, sourdough bread 120, tomato 120, flat-leaf parsley 5, dry sherry 30","",""],
["Bacalao a la vizcaína","es","stew","win",2,"","salt cod 180, red pepper 1.5, onion 1, chopped tomatoes 150, garlic 2, smoked paprika, potatoes 150, olive oil","",""],
["Croquetas de jamón & salad","es","fried","win aut",3,"","serrano ham 60, whole milk 250, plain flour 50, butter 40, eggs 1, breadcrumbs 50, lettuce 0.3, vegetable oil, nutmeg","","Make the béchamel the day before so it sets firm"],
["Lentejas con chorizo","es","stew","win aut",1,"pc","green lentils 90, chorizo 70, onion 0.5, carrot 1, red pepper 0.5, potatoes 100, garlic 2, smoked paprika, bay leaves, chicken stock 300, sourdough bread 60","",""],
["Pisto manchego with fried egg","es","stew eggs","sum",1,"","courgette 1, red pepper 1, green pepper 0.5, onion 1, tomato 300, eggs 1, olive oil, sourdough bread 80","",""],

// ======================= PORTUGUESE =======================
["Caldo verde","pt","soup","win aut",1,"","potatoes 200, kale 80, onion 0.5, garlic 2, chorizo 50, olive oil, chicken stock 350, sourdough bread 60","",""],
["Bacalhau à Brás","pt","eggs","all",1,"","salt cod 120, potatoes 200, onion 1, eggs 2, olives 20, flat-leaf parsley 5, vegetable oil","",""],
["Frango piri-piri","pt","grill","sum spr",1,"","chicken legs 1.5, red chilli 2, bird's eye chilli 2, garlic 3, lemon 1, paprika, red wine vinegar, olive oil, potatoes 250, lettuce 0.25, tomato 100","","Marinate overnight"],
["Arroz de marisco","pt","rice stew","sum aut",2,"","raw prawns 120, clams 120, mussels 100, monkfish 80, arborio rice 80, onion 0.5, tomato 150, garlic 2, white wine 60, coriander 10, fish stock 400, red pepper 0.5","",""],
["Carne de porco à alentejana","pt","stew","all",2,"","pork shoulder 200, clams 150, potatoes 200, garlic 3, paprika, white wine 100, coriander 10, olives 15, gherkins 20","","Marinate the pork in wine, garlic and paprika overnight"],
["Francesinha","pt","wrap","win",2,"","sourdough bread 120, sirloin steak 100, cooked ham 50, pork sausages 1, edam 80, eggs 1, beer 150, passata 100, potatoes 250, hot sauce, vegetable oil","",""],
["Sardinhas assadas","pt","grill","sum",1,"","sardines 250, new potatoes 250, green pepper 1, tomato 150, red onion 0.5, olive oil, sourdough bread 60","",""],

// ======================= GERMAN =======================
["Rinderrouladen with red cabbage","de","stew","win aut",2,"pc","beef topside 220, smoked bacon 40, gherkins 30, onion 1, dijon mustard, red wine 100, beef stock 200, red cabbage 0.25, apple 0.5, potatoes 250","","Red cabbage is better made the day before"],
["Sauerbraten","de","roast stew","win",3,"sc","beef topside 250@1000, red wine vinegar 60, red wine 100, onion 1, carrot 1, juniper berries, cloves, bay leaves, raisins 15, red cabbage 0.25, potatoes 250, plain flour","","Marinate the beef for 3–5 days"],
["Schweinshaxe with sauerkraut","de","roast","win",3,"","pork knuckle 1, sauerkraut 150, potatoes 250, beer 150, caraway seeds, onion 1, dijon mustard","","Simmer the knuckle the day before, roast to crackle on the day"],
["Currywurst & fries","de","grill fried","all",1,"","bratwurst 2, ketchup, curry powder, onion 0.5, potatoes 300, vegetable oil, paprika","",""],
["Maultaschen in Brühe","de","dumpling soup","win spr",3,"pm","fresh egg pasta 120, pork mince 80, spinach 60, onion 0.5, breadcrumbs 15, eggs 0.5, beef stock 400, chives 5, nutmeg","",""],
["Linsen mit Spätzle & Saitenwürstle","de","stew pasta","win aut",2,"","green lentils 80, smoked sausage 120, plain flour 100, eggs 1, carrot 1, celery 1, onion 0.5, smoked bacon 30, red wine vinegar, chicken stock 300","",""],
["Kartoffelsuppe mit Würstchen","de","soup","win aut",1,"","potatoes 250, carrot 1, leek 0.5, celeriac 0.1, smoked bacon 30, bratwurst 1, dried oregano, chicken stock 400, double cream 30, flat-leaf parsley 5","",""],
["Zwiebelkuchen","de","pie pizza","aut",2,"mx","strong white flour 120, dried yeast, onion 2, smoked bacon 50, crème fraîche 80, eggs 1, caraway seeds","",""],
["Königsberger Klopse","de","stew","win",2,"mg","pork mince 80, beef mince 80, onion 0.5, eggs 0.5, sourdough bread 30, anchovies 5, capers, lemon 0.5, double cream 40, chicken stock 300, potatoes 250, plain flour, butter 15","",""],
["Himmel und Erde with black pudding","de","main","aut win",1,"","morcilla 120, potatoes 250, apple 1, onion 1, butter 20","",""],

// ======================= AUSTRIAN extras =======================
["Tiroler Gröstl","at","eggs","aut win",1,"","potatoes 300, beef topside 100, onion 1, eggs 1, caraway seeds, butter 15, white cabbage 0.1, chives 5","","Boil the potatoes the day before"],
["Kaspressknödelsuppe","at","soup dumpling","win",2,"","sourdough bread 100, gruyère 50, eggs 1, whole milk 50, onion 0.5, chives 5, beef stock 450, butter 10","",""],
["Eierschwammerl with Semmelknödel","at","stew","sum aut",2,"","wild mushrooms 200, onion 0.5, double cream 100, flat-leaf parsley 10, dill 5, sourdough bread 120, eggs 1, whole milk 80, butter 20","",""],

// ======================= SWISS =======================
["Raclette night","ch","feast","win",1,"","raclette cheese 200, waxy potatoes 300, gherkins 40, prosciutto 50, cooked ham 50, red onion 0.5","",""],
["Cheese fondue","ch","feast","win",1,"","gruyère 120, raclette cheese 80, white wine 120, garlic 1, cornflour, baguette 0.5, waxy potatoes 150, gherkins 30","",""],
["Berner Rösti with bacon & eggs","ch","eggs","all",1,"","waxy potatoes 300, smoked bacon 60, onion 0.5, eggs 2, butter 25","","Boil the potatoes the day before and chill"],
["Zürcher Geschnetzeltes with rösti","ch","stew","all",2,"","veal escalope 180, mushrooms 100, shallot 1, white wine 80, double cream 80, beef stock 80, waxy potatoes 250, butter 25, flat-leaf parsley 5","","Boil the potatoes for rösti the day before"],
["Älplermagronen","ch","pasta pie","win",1,"","dried pasta 100, potatoes 120, gruyère 70, double cream 80, onion 1, apple 1, butter 15","",""],

// ======================= BELGIAN & DUTCH =======================
["Moules-frites","be","stew fried","aut win",1,"","mussels 500, shallot 1, celery 1, white wine 100, butter 20, flat-leaf parsley 5, potatoes 300, mayonnaise, vegetable oil","",""],
["Carbonade flamande","be","stew","win",2,"sc","beef chuck 220, onion 1.5, beer 250, sourdough bread 30, dijon mustard, dark brown sugar, thyme 2, bay leaves, beef stock 100, potatoes 300, vegetable oil","","Even better the next day"],
["Waterzooi","be","soup stew","win spr",2,"","chicken legs 1, leek 1, carrot 1, celery 1, potatoes 150, eggs 0.5, double cream 50, chicken stock 400, flat-leaf parsley 5","",""],
["Chicons au gratin","be","pie","win",1,"","endive 2.5, cooked ham 80, whole milk 200, butter 20, plain flour, gruyère 50, nutmeg, potatoes 200","",""],
["Boerenkool stamppot with rookworst","be","main","win",1,"","potatoes 300, kale 120, smoked sausage 150, smoked bacon 40, whole milk 50, butter 20, dijon mustard","",""],
["Erwtensoep","be","soup","win",2,"pc","split peas 100, smoked sausage 100, pork belly 80, celeriac 0.15, leek 0.5, carrot 1, onion 0.5, rye bread 60","","Even better the next day"],

// ======================= NORDIC =======================
["Swedish meatballs, lingonberries & mash","nd","main","win aut",2,"mg","beef mince 90, pork mince 70, onion 0.5, breadcrumbs 20, whole milk 100, eggs 0.5, allspice, double cream 50, beef stock 150, lingonberry jam 30, potatoes 250, butter 20, gherkins 30","",""],
["Lohikeitto (Finnish salmon soup)","nd","soup","win aut",1,"","salmon fillet 150, potatoes 150, leek 0.5, carrot 1, double cream 80, fish stock 350, dill 10, allspice, rye bread 60, butter 10","",""],
["Gravlax with dill potatoes","nd","salad","all",1,"cold","salmon fillet 150, dill 15, sugar, salt, new potatoes 250, dijon mustard, rye bread 50, cucumber 0.5","","Cure the salmon for 2–3 days"],
["Smørrebrød night","nd","wrap feast","spr sum",1,"cold","rye bread 150, eggs 1, raw prawns 80, mackerel 80, beetroot 1, radishes 50, dill 5, mayonnaise, cucumber 0.3, red onion 0.3, butter 20","",""],
["Pyttipanna","nd","eggs","all",1,"","potatoes 250, smoked sausage 100, onion 0.5, eggs 1, beetroot 1, butter 15, chives 5","",""],
["Fårikål","nd","stew","aut",1,"pc sc","lamb shoulder 250, white cabbage 0.3, black pepper, plain flour, potatoes 250","",""],

// ======================= CZECH & SLOVAK =======================
["Svíčková na smetaně","cz","stew roast","win aut",3,"sc","beef topside 220@900, carrot 1.5, parsnip 1, celeriac 0.15, onion 1, smoked bacon 30, double cream 80, allspice, bay leaves, juniper berries, lemon 0.25, lingonberry jam 30, strong white flour 120, dried yeast, eggs 0.5, whole milk 60","","Marinate the beef in the root veg overnight; make the bread dumplings ahead"],
["Guláš s knedlíky","cz","stew","win aut",2,"pc sc","beef shin 220, onion 2, paprika, caraway seeds, garlic 2, tomato purée, dried oregano, beer 150, strong white flour 120, dried yeast, eggs 0.5, whole milk 60","","Better made the day before"],
["Kulajda","cz","soup","aut",2,"","wild mushrooms 80, potatoes 150, dill 10, double cream 80, eggs 1, caraway seeds, red wine vinegar, butter 15, plain flour, rye bread 60","",""],
["Česnečka","cz","soup","win",1,"","garlic 5, potatoes 150, caraway seeds, dried oregano, edam 30, sourdough bread 80, chicken stock 400, eggs 1","",""],
["Roast duck with zelí & knedlíky","cz","roast","aut win",3,"","whole duck 0.5@1, caraway seeds, red cabbage 0.25, apple 0.5, onion 1, potatoes 250, plain flour 80, eggs 0.5","duck carcass 1, duck fat 150, cooked duck 300-150p","Dry the skin uncovered overnight"],
["Smažený sýr with tartare","cz","fried","all",1,"","edam 150, eggs 1, plain flour 20, breadcrumbs 50, new potatoes 250, mayonnaise, gherkins 20, vegetable oil, lemon 0.25","",""],
["Bryndzové halušky","cz","pasta dumpling","win aut",1,"","potatoes 200, plain flour 80, eggs 0.5, feta 80, smoked bacon 60, chives 5, crème fraîche 40","",""],
["Vepřo knedlo zelo","cz","roast","win",2,"","pork shoulder 250@1000, caraway seeds, onion 1, garlic 2, white cabbage 0.3, sugar, red wine vinegar, strong white flour 120, dried yeast, eggs 0.5, whole milk 60, beer 100","",""],
["Bramboráky with smoked bacon","cz","eggs fried","aut win",1,"","potatoes 300, eggs 1, plain flour 30, garlic 2, dried oregano, smoked bacon 50, crème fraîche 50, white cabbage 0.2","",""],

// ======================= HUNGARIAN =======================
["Gulyásleves","hu","soup","win aut",2,"pc","beef shin 200, potatoes 150, onion 1, carrot 1, parsnip 0.5, red pepper 0.5, tomato 80, paprika, caraway seeds, garlic 2, plain flour 30, eggs 0.25, sourdough bread 60","",""],
["Halászlé","hu","soup","aut win",2,"","white fish fillet 200, fish stock 400, onion 1, paprika, red pepper 0.5, tomato 80, green chilli 0.5, sourdough bread 60","",""],
["Töltött káposzta","hu","stew","win",3,"","savoy cabbage 0.25, sauerkraut 200, pork mince 150, arborio rice 30, onion 0.5, smoked bacon 40, smoked sausage 60, paprika, crème fraîche 50, sourdough bread 60","","Even better reheated the next day"],
["Lecsó with sausage & egg","hu","stew eggs","sum",1,"","green pepper 2, tomato 250, onion 1, smoked sausage 100, paprika, eggs 1, sourdough bread 80","",""],
["Lángos","hu","pizza fried","sum",1,"","strong white flour 120, dried yeast, potatoes 60, garlic 2, crème fraîche 50, edam 60, vegetable oil, cucumber 0.5","",""],
["Rakott krumpli","hu","pie","win",2,"","potatoes 300, eggs 1.5, smoked sausage 100, crème fraîche 100, butter 15, paprika","",""],
["Paprikás krumpli","hu","stew","win",1,"","potatoes 300, smoked sausage 100, onion 1, paprika, red pepper 0.5, tomato 60, caraway seeds, sourdough bread 60","",""],
["Hortobágyi palacsinta","hu","eggs","win",2,"","plain flour 60, eggs 1.5, whole milk 150, chicken thighs 150, onion 0.5, paprika, crème fraîche 60, red pepper 0.5","",""],

// ======================= POLISH =======================
["Żurek","pl","soup","win spr",2,"","rye flour 40, smoked sausage 100, smoked bacon 40, potatoes 120, eggs 1, garlic 2, dried oregano, bay leaves, allspice, horseradish sauce, chicken stock 400","","Start the sour rye starter 3–5 days ahead (or buy a bottle)"],
["Barszcz with uszka","pl","soup dumpling","win",3,"","beetroot 2, carrot 1, celeriac 0.1, onion 0.5, dried porcini 5, wild mushrooms 40, plain flour 60, eggs 0.25, garlic 1, allspice, bay leaves, red wine vinegar, beef stock 400","","Make the beet broth the day before — it deepens overnight"],
["Pierogi ruskie","pl","dumpling","all",2,"","plain flour 130, potatoes 150, quark 80, onion 1, smoked bacon 40, butter 20, crème fraîche 40, eggs 0.25","",""],
["Bigos","pl","stew","win aut",2,"sc","sauerkraut 200, white cabbage 0.2, pork shoulder 120, smoked sausage 100, smoked bacon 40, dried porcini 5, prunes 20, onion 1, red wine 80, tomato purée, juniper berries, allspice, bay leaves, rye bread 60","","Bigos improves over 2–3 days — make it ahead"],
["Kotlet schabowy with mizeria","pl","fried","all",1,"","pork loin 200, eggs 1, plain flour 20, breadcrumbs 50, new potatoes 250, cucumber 0.75, crème fraîche 50, dill 10, butter 15, vegetable oil","",""],
["Kopytka with wild mushroom sauce","pl","pasta dumpling","aut",1,"","potatoes 250, plain flour 70, eggs 0.5, wild mushrooms 120, onion 0.5, crème fraîche 60, dill 5, butter 20","",""],

// ======================= UKRAINIAN & RUSSIAN =======================
["Ukrainian borscht","ua","soup","win aut",2,"pc","beetroot 2, beef shin 150, white cabbage 0.15, potatoes 120, carrot 1, onion 0.5, tomato purée, garlic 2, dill 10, crème fraîche 40, red wine vinegar, rye bread 60","","Make it the day before — it's better"],
["Chicken Kyiv","ua","fried","all",2,"","chicken breast 200, butter 40, garlic 2, dill 5, flat-leaf parsley 5, eggs 1, plain flour 20, breadcrumbs 50, potatoes 250, vegetable oil","","Freeze the garlic butter a few hours ahead"],
["Beef stroganoff","ua","stew","all",1,"","beef fillet 180, mushrooms 120, onion 1, crème fraîche 80, dijon mustard, paprika, beef stock 100, gherkins 20, dill 5, basmati rice 70","",""],
["Pelmeni","ua","dumpling","win",3,"mg","plain flour 130, eggs 0.25, beef mince 70, pork mince 70, onion 0.5, crème fraîche 50, dill 5, butter 15","","Make a big batch and freeze — they cook from frozen"],
["Solyanka","ua","soup","win",2,"","smoked sausage 80, cooked ham 60, beef stock 400, onion 1, gherkins 50, olives 20, capers, tomato purée, lemon 0.25, crème fraîche 30, dill 5, rye bread 60","",""],

// ======================= BALKAN =======================
["Ćevapi with ajvar & lepinja","bk","grill wrap","sum",1,"mg","beef mince 120, lamb mince 60, garlic 2, bicarbonate of soda, burger buns 1.5, ajvar 50, onion 0.5, feta 40","","Mix the meat and rest it overnight"],
["Sarma","bk","stew","win",3,"","sauerkraut 200, pork mince 100, beef mince 60, arborio rice 30, smoked bacon 40, onion 0.5, paprika, bay leaves, tomato purée, potatoes 200","","Roll them the day before; better reheated"],
["Burek with yogurt","bk","pie","all",2,"","filo pastry 150, beef mince 120, onion 1, butter 30, greek yogurt 100","",""],
["Punjene paprike","bk","stew","sum aut",2,"","green pepper 2, pork mince 80, beef mince 60, arborio rice 30, onion 0.5, passata 200, paprika, crème fraîche 30, potatoes 200","",""],
["Đuveč with pork chops","bk","rice","sum aut",2,"ov","pork loin 200, basmati rice 60, aubergine 0.5, courgette 0.5, red pepper 1, tomato 150, onion 0.5, paprika","",""],

// ======================= GREEK extras =======================
["Paidakia with lemon potatoes","gr","grill","spr sum",1,"sv","lamb chops 280, potatoes 300, lemon 1, dried oregano, garlic 2, olive oil, feta 40, tomato 100, cucumber 0.3","",""],
["Gemista","gr","pie","sum aut",2,"ov","red pepper 1, tomato 300, arborio rice 40, onion 0.5, mint 5, flat-leaf parsley 5, pine nuts 10, potatoes 150, olive oil, feta 40","",""],
["Kotopoulo me hilopites","gr","stew pasta","win",2,"","chicken legs 1.2, chopped tomatoes 200, onion 1, cinnamon stick, allspice, red wine 80, orzo 80, pecorino romano 20","",""],
["Psari plaki","gr","pie","all",1,"ov","white fish fillet 180, tomato 200, onion 1, garlic 2, flat-leaf parsley 10, potatoes 200, olive oil, white wine 50","",""],

// ======================= GEORGIAN =======================
["Khachapuri adjaruli","ge","pizza eggs","all",2,"mx","strong white flour 130, dried yeast, whole milk 60, mozzarella 100, feta 60, eggs 1, butter 20","",""],
["Khinkali","ge","dumpling","all",3,"mg","plain flour 140, beef mince 80, pork mince 80, onion 0.5, coriander 10, chilli flakes, caraway seeds, black pepper","",""],
["Chakapuli","ge","stew","spr",2,"","lamb shoulder 220, tarragon 20, spring onion 4, coriander 15, dill 10, white wine 150, tkemali 40, green chilli 1, garlic 2, sourdough bread 80","",""],
["Chkmeruli","ge","roast","all",2,"","chicken legs 1.5, garlic 6, whole milk 100, double cream 100, butter 20, coriander 5, khmeli suneli, new potatoes 200, sourdough bread 80","",""],
["Lobio with mchadi","ge","stew","win",1,"","kidney beans 240, onion 1, walnuts 25, garlic 2, coriander 15, khmeli suneli, red wine vinegar, chilli flakes, polenta 70, gherkins 30","",""],
["Chashushuli","ge","stew","all",1,"","beef chuck 200, tomato 250, onion 1, green chilli 1, garlic 3, khmeli suneli, coriander 15, basil 5, sourdough bread 80","",""],
["Pkhali & badrijani night","ge","feast","sum aut",2,"cold","spinach 150, beetroot 1, walnuts 60, garlic 2, coriander 15, khmeli suneli, red wine vinegar, aubergine 1, pomegranate 0.5, sourdough bread 80","",""],
["Satsivi","ge","stew","win",2,"cold","chicken legs 1.2, walnuts 80, onion 1, garlic 3, khmeli suneli, coriander seeds, red wine vinegar, turmeric, chicken stock 250, polenta 60","","Served cold — make it the day before"],

// ======================= TURKISH extras =======================
["Pide with sucuk & egg","tr","pizza","all",2,"mx","strong white flour 130, dried yeast, chorizo 60, mozzarella 60, eggs 1, green pepper 0.5, tomato 60, butter 10","",""],
["Lamb döner at home","tr","wrap grill","all",2,"","lamb shoulder 180, greek yogurt 60, paprika, cumin seeds, pitta 2, white cabbage 0.1, red onion 0.5, tomato 80, cucumber 0.3, chilli flakes, sumac","","Marinate the lamb overnight"],
["Gözleme with spinach & feta","tr","pizza wrap","spr",1,"","plain flour 120, spinach 120, feta 80, onion 0.5, chilli flakes, butter 15, greek yogurt 50","",""],
["Menemen with sucuk","tr","eggs","sum",1,"","eggs 2, tomato 250, green pepper 1, chorizo 50, chilli flakes, butter 10, sourdough bread 80","",""],
["Hamsi tava","tr","fried","win",1,"","sardines 220, polenta 40, lemon 0.5, red onion 0.5, flat-leaf parsley 5, rocket 40, vegetable oil","",""],

// ======================= LEVANTINE extras =======================
["Fattoush with grilled chicken","me","salad","sum",1,"","chicken thighs 180, pitta 1, lettuce 0.5, tomato 120, cucumber 0.5, radishes 50, spring onion 2, mint 5, flat-leaf parsley 10, sumac, pomegranate molasses, lemon 0.5, olive oil","",""],
["Manakish with za'atar & halloumi","me","pizza","all",1,"mx","strong white flour 130, dried yeast, za'atar, olive oil, halloumi 60, mozzarella 40, tomato 100, cucumber 0.3, mint 5","",""],
["Falafel wraps","me","wrap fried","all",2,"","dried chickpeas 80, onion 0.3, garlic 1, coriander 10, flat-leaf parsley 10, cumin seeds, pitta 2, tahini, tomato 80, cucumber 0.3, lettuce 0.2, gherkins 20, vegetable oil","",""],
["Lamb fatteh","me","feast","win",1,"","lamb mince 120, chickpeas 120, pitta 1, greek yogurt 120, tahini, garlic 1, pine nuts 15, butter 15, cumin seeds, flat-leaf parsley 5","",""],
["Shish taouk with hummus","me","grill","sum",1,"","chicken breast 200, greek yogurt 50, garlic 2, lemon 0.5, paprika, tomato purée, pitta 1, hummus 80, lettuce 0.2, gherkins 20","","Marinate overnight"],
["Kofta bil tahini","me","pie","win",2,"","lamb mince 150, onion 0.5, flat-leaf parsley 10, potatoes 200, tahini, lemon 0.5, pine nuts 10, allspice","",""],

// ======================= PERSIAN extras =======================
["Tahchin","ir","rice pie","all",3,"","basmati rice 100, chicken thighs 150, greek yogurt 100, eggs 1, saffron, dried barberries 10, butter 20, onion 0.5","","Marinate the chicken in yogurt and saffron overnight"],
["Khoresh karafs","ir","stew","spr",2,"","lamb neck fillet 150, celery 3, mint 10, flat-leaf parsley 15, onion 1, turmeric, lemon 0.5, basmati rice 80, saffron, butter 15","",""],
["Kotlet","ir","fried","all",1,"","beef mince 130, potatoes 120, onion 0.5, eggs 0.5, turmeric, breadcrumbs 20, tomato 100, gherkins 20, pitta 1, vegetable oil","",""],

// ======================= MOROCCAN & MAGHREB extras =======================
["Méchoui lamb with cumin salt","ma","roast feast","spr sum",3,"","lamb shoulder 300@1500, butter 30, garlic 3, cumin seeds, paprika, couscous 60, flat-leaf parsley 10, lemon 0.5","",""],
["Kefta brochettes with khobz","ma","grill","sum",1,"","lamb mince 150, onion 0.5, coriander 5, flat-leaf parsley 5, cumin seeds, paprika, tomato 150, red onion 0.3, pitta 1, harissa","",""],
["Brik à l'oeuf","ma","fried","all",1,"","filo pastry 60, eggs 2, tinned tuna 60, capers, flat-leaf parsley 5, potatoes 100, harissa, lemon 0.5, vegetable oil","",""],
["Rfissa","ma","stew","win",3,"","chicken legs 1.2, green lentils 40, onion 1.5, fenugreek, ras el hanout, saffron, plain flour 120, butter 25, chicken stock 300","","Soak the lentils for a couple of hours"],
["Lablabi","ma","soup","win",1,"","chickpeas 240, garlic 3, cumin seeds, harissa, eggs 1, sourdough bread 80, capers, tinned tuna 50, lemon 0.5, olive oil, chicken stock 350","",""],

// ======================= CHINESE extras =======================
["Beef & broccoli","cn","wok","all",1,"","beef topside 160, broccoli 0.5, garlic 2, ginger 10, oyster sauce, soy sauce, shaoxing wine, cornflour, jasmine rice 80","",""],
["Tomato & egg stir-fry","cn","wok eggs","sum",1,"","eggs 3, tomato 250, spring onion 2, sugar, sesame oil, jasmine rice 80","",""],
["Gua bao with braised pork belly","cn","wrap","all",3,"mx","pork belly 180, plain flour 120, dried yeast, peanuts 15, preserved vegetable (ya cai) 15, coriander 5, soy sauce, dark soy sauce, shaoxing wine, star anise, sugar, cucumber 0.3","","Braise the belly the day before"],
["Sichuan hotpot night","cn","feast soup","win",2,"","beef topside 120, tofu 100, enoki 60, chinese leaf 0.25, glass noodles 40, raw prawns 80, doubanjiang, dried chillies, sichuan peppercorns, chicken stock 600, garlic 3, ginger 15, sesame oil, star anise, potatoes 100, shiitake 50","",""],
["Sweet & sour pork","cn","fried wok","all",2,"","pork shoulder 180, cornflour, eggs 0.5, pineapple 0.15, red pepper 0.5, green pepper 0.5, onion 0.5, ketchup, rice vinegar, sugar, jasmine rice 80, vegetable oil","",""],
["Cantonese roast duck with rice","cn","roast","all",3,"","whole duck 0.5@1, honey, chinese five spice, star anise, soy sauce, shaoxing wine, jasmine rice 80, pak choi 1, hoisin sauce","duck carcass 1, duck fat 150, cooked duck 300-150p","Dry the skin in the fridge overnight"],
["La zi ji (chongqing chilli chicken)","cn","fried wok","all",2,"","chicken thighs 200, dried chillies 15, sichuan peppercorns, garlic 2, ginger 10, spring onion 2, shaoxing wine, cornflour, soy sauce, jasmine rice 80, vegetable oil","",""],

// ======================= JAPANESE extras =======================
["Katsu sando","jp","wrap fried","all",1,"","pork loin 180, panko 40, eggs 1, plain flour 20, sourdough bread 100, white cabbage 0.15, tonkatsu sauce, kewpie mayo, dijon mustard, vegetable oil","",""],
["Omurice","jp","eggs rice","all",1,"","eggs 3, chicken thighs 100, sushi rice 80, onion 0.5, ketchup, butter 15, peas 30, beef stock 80","",""],
["Chicken nanban","jp","fried","all",1,"","chicken thighs 200, eggs 2, plain flour 20, rice vinegar, soy sauce, sugar, mirin, kewpie mayo, gherkins 20, onion 0.25, sushi rice 80, white cabbage 0.15, vegetable oil","",""],
["Hambāgu","jp","grill","all",1,"mg","beef mince 100, pork mince 60, onion 0.5, panko 20, whole milk 30, eggs 0.5, red wine 50, ketchup, worcestershire sauce, sushi rice 80, broccoli 0.25, butter 10","",""],
["Mizutaki (chicken hotpot)","jp","soup feast","win",1,"","chicken thighs 180, chinese leaf 0.25, tofu 100, shiitake 50, enoki 50, leek 0.5, kombu, soy sauce, lemon 0.5, rice vinegar, udon noodles 100, chicken stock 400","",""],
["Saba misoni","jp","stew","aut win",1,"","mackerel 180, miso, ginger 15, sake, mirin, sugar, sushi rice 80, spinach 80, sesame seeds","",""],
["Tebasaki (Nagoya wings)","jp","fried","all",1,"","chicken wings 350, potato starch 20, soy sauce, mirin, sake, sugar, garlic 1, ginger 5, sesame seeds, white pepper, sushi rice 80, cucumber 0.5, rice vinegar","",""],

// ======================= KOREAN =======================
["Kimchi jjigae","kr","stew soup","win aut",1,"","kimchi 200, pork belly 120, tofu 120, onion 0.5, spring onion 2, gochujang, gochugaru, garlic 2, dashi 300, sushi rice 80","",""],
["Sundubu jjigae","kr","stew soup","win",1,"","silken tofu 300, raw prawns 60, clams 100, eggs 1, kimchi 60, spring onion 2, garlic 2, gochugaru, dashi 250, sesame oil, sushi rice 80","",""],
["Bibimbap","kr","rice salad","all",2,"","sushi rice 90, beef mince 80, spinach 80, bean sprouts 60, carrot 1, shiitake 40, courgette 0.5, eggs 1, gochujang, sesame oil, soy sauce, garlic 2, sesame seeds","",""],
["Korean fried chicken","kr","fried","all",2,"","chicken wings 400, potato starch 30, plain flour 10, gochujang, honey, soy sauce, garlic 3, ginger 5, sesame seeds, daikon 80, rice vinegar, sugar, vegetable oil","","Pickle the radish (chicken-mu) the day before"],
["Bulgogi with ssam","kr","grill","all",1,"","sirloin steak 180, apple 0.25, onion 0.5, garlic 2, soy sauce, sesame oil, sugar, lettuce 0.5, sushi rice 80, kimchi 60, miso, gochujang, spring onion 2","","Marinate the beef overnight"],
["Galbi-jjim","kr","stew","win",3,"pc","beef short ribs 350, daikon 100, carrot 1, shiitake 40, chestnuts 30, soy sauce, sugar, garlic 3, ginger 10, apple 0.25, sesame oil, sushi rice 80","","Better made a day ahead — lift off the fat when cold"],
["Japchae","kr","pasta wok","all",2,"","glass noodles 80, beef topside 80, spinach 80, carrot 1, onion 0.5, shiitake 40, red pepper 0.5, eggs 1, soy sauce, sesame oil, sugar, sesame seeds, garlic 2","",""],
["Tteokbokki","kr","stew","win",1,"","korean rice cakes 250, gochujang, gochugaru, sugar, dashi 250, spring onion 2, eggs 1, white cabbage 0.1, mozzarella 40","",""],
["Jajangmyeon","kr","pasta","all",1,"","fresh ramen noodles 130, chunjang, pork belly 100, onion 1, courgette 0.5, potatoes 80, cucumber 0.3, potato starch, sugar, vegetable oil","",""],
["Mul naengmyeon","kr","pasta soup","sum",2,"cold","soba noodles 100, beef shin 100, cucumber 0.5, apple 0.25, eggs 1, daikon 60, rice vinegar, dijon mustard, sugar, kimchi 40","","Make the beef broth the day before and chill it"],
["Dakgalbi","kr","wok","all",1,"","chicken thighs 200, white cabbage 0.15, sweet potato 100, onion 0.5, korean rice cakes 80, gochujang, gochugaru, soy sauce, garlic 2, sugar, sushi rice 60, mozzarella 30","",""],
["Samgyetang","kr","soup","sum",2,"","poussin 1, glutinous rice 40, garlic 4, ginger 10, dates 10, spring onion 2, chestnuts 20","",""],
["Haemul pajeon","kr","eggs fried","all",1,"","plain flour 70, rice flour 20, eggs 1, spring onion 6, squid 60, raw prawns 60, soy sauce, rice vinegar, gochugaru, vegetable oil","",""],
["Jeyuk bokkeum","kr","wok","all",1,"","pork shoulder 180, onion 0.5, gochujang, gochugaru, soy sauce, sugar, garlic 2, ginger 5, spring onion 2, lettuce 0.4, sushi rice 80","",""],

// ======================= MALAYSIAN & SINGAPOREAN =======================
["Hainanese chicken rice","my","rice","all",2,"","chicken legs 1.5, jasmine rice 90, ginger 20, garlic 3, pandan leaves 5, spring onion 2, cucumber 0.3, red chilli 2, lime 0.5, sesame oil, soy sauce, dark soy sauce, chicken stock 200","",""],
["Nasi lemak","my","rice","all",2,"","jasmine rice 90, coconut milk 100, pandan leaves 5, eggs 1, peanuts 25, anchovies 15, cucumber 0.3, chicken legs 1, sambal oelek, shrimp paste, shallot 2, dried chillies, tamarind paste, sugar, ginger 10, lemongrass 1","",""],
["Char kway teow","my","pasta wok","all",1,"","rice noodles 150, raw prawns 80, chinese sausage 40, eggs 1, bean sprouts 60, garlic 2, chives 10, dark soy sauce, soy sauce, kecap manis, sambal oelek, vegetable oil","",""],
["Chicken satay with peanut sauce","my","grill","sum",1,"","chicken thighs 200, lemongrass 1, turmeric, coriander seeds, shallot 1, peanuts 40, coconut milk 60, kecap manis, tamarind paste, cucumber 0.5, red onion 0.3, jasmine rice 70","","Marinate overnight; soak the skewers"],
["Chilli crab with mantou","my","stew","sum",3,"","crab meat 200, red chilli 2, garlic 3, ginger 10, shallot 2, ketchup, sambal oelek, eggs 1, cornflour, sugar, baguette 0.5","",""],
["Mee goreng mamak","my","pasta wok","all",1,"","egg noodles 120, tofu 80, raw prawns 60, eggs 1, potatoes 60, pak choi 1, bean sprouts 50, tomato 60, kecap manis, ketchup, sambal oelek, garlic 2, lime 0.5, vegetable oil","",""],
["Roti canai with dal","my","stew","all",3,"","plain flour 120, ghee 20, eggs 0.5, sugar, red lentils 60, potatoes 80, curry leaves, mustard seeds, coconut milk 80, onion 0.5, curry powder, tomato 60","","Make the dough and rest it in oil overnight"],
["Bak kut teh","my","soup","win",2,"pc","pork ribs 300, garlic 6, white pepper, star anise, cinnamon stick, dried shiitake 10, soy sauce, dark soy sauce, jasmine rice 80, pak choi 1, aburaage 1","",""],

// ======================= INDONESIAN =======================
["Nasi goreng","id","rice wok","all",1,"","jasmine rice 90, chicken thighs 100, raw prawns 50, eggs 1, shallot 2, garlic 2, red chilli 1, shrimp paste, kecap manis, cucumber 0.3, tomato 60, fried shallots 10","","Cook the rice the day before"],
["Gado-gado","id","salad","sum",1,"","tempeh 80, tofu 80, eggs 1, new potatoes 120, green beans 80, bean sprouts 60, white cabbage 0.1, cucumber 0.3, peanuts 50, kecap manis, tamarind paste, red chilli 1, garlic 1, lime 0.5, palm sugar","",""],
["Soto ayam","id","soup","all",2,"","chicken legs 1, turmeric, lemongrass 1, lime leaves, galangal 15, garlic 2, shallot 2, macadamia nuts 10, glass noodles 40, bean sprouts 50, eggs 1, celery 1, fried shallots 10, lime 0.5, sambal oelek, chicken stock 400","",""],
["Ayam goreng with sambal","id","fried","all",1,"","chicken legs 1.5, turmeric, coriander seeds, garlic 2, shallot 2, galangal 15, lemongrass 1, lime leaves, sambal oelek, jasmine rice 80, cucumber 0.3, vegetable oil","","Simmer the chicken in the spice paste the day before, fry on the day"],
["Babi kecap","id","stew","all",1,"","pork belly 200, kecap manis, garlic 3, shallot 2, ginger 10, star anise, jasmine rice 80, pak choi 1","",""],
["Ikan bakar with sambal matah","id","grill","sum",1,"","whole fish 1, kecap manis, turmeric, garlic 2, shallot 2, lemongrass 1, lime leaves, bird's eye chilli 3, lime 1, jasmine rice 80, vegetable oil","",""],

// ======================= FILIPINO =======================
["Chicken adobo","ph","stew","all",1,"","chicken legs 1.5, rice vinegar 60, soy sauce, garlic 5, bay leaves, black pepper, jasmine rice 90","",""],
["Sinigang na baboy","ph","soup","all",1,"","pork ribs 250, tamarind paste, tomato 100, onion 0.5, daikon 80, green beans 60, okra 60, spinach 60, green chilli 1, fish sauce, jasmine rice 80","",""],
["Pork sisig","ph","grill","all",2,"","pork belly 200, onion 0.5, bird's eye chilli 2, lime 1, soy sauce, mayonnaise, eggs 1, jasmine rice 80, garlic 2","","Simmer the pork belly the day before, then grill and chop"],
["Pancit canton","ph","pasta wok","all",1,"","egg noodles 120, chicken thighs 100, raw prawns 60, white cabbage 0.15, carrot 1, green beans 40, onion 0.5, garlic 2, soy sauce, oyster sauce, lime 0.5, chicken stock 150","",""],
["Kare-kare","ph","stew","win",3,"pc","oxtail 300, peanut butter 50, rice flour 15, aubergine 0.5, green beans 80, pak choi 1, achiote, onion 0.5, garlic 2, shrimp paste, jasmine rice 80","","Braise the oxtail the day before"],
["Lumpia shanghai","ph","fried","all",2,"","spring roll wrappers 8, pork mince 140, carrot 0.5, onion 0.5, garlic 2, eggs 0.25, sweet chilli sauce, jasmine rice 80, vegetable oil","",""],
["Bistek tagalog","ph","stew","all",1,"","sirloin steak 180, soy sauce, lime 1, onion 1, garlic 2, jasmine rice 80","",""],

// ======================= BURMESE =======================
["Mohinga","mm","soup pasta","all",2,"","white fish fillet 150, rice noodles 100, lemongrass 1, ginger 10, garlic 2, shallot 2, turmeric, paprika, rice flour 20, chickpea flour 15, fish sauce, eggs 1, lime 0.5, coriander 5, fish stock 400","",""],
["Ohn no khao swè","mm","soup pasta","all",2,"","chicken thighs 150, egg noodles 110, coconut milk 200, chickpea flour 15, onion 0.5, garlic 2, ginger 10, turmeric, paprika, fish sauce, eggs 1, lime 0.5, fried shallots 10, chilli flakes, chicken stock 250","",""],
["Shan noodles","mm","pasta","all",1,"","rice noodles 110, chicken thighs 120, tomato 150, garlic 2, peanuts 20, soy sauce, chilli oil, preserved vegetable (ya cai) 15, spring onion 2","",""],
["Burmese pork belly curry","mm","stew","all",2,"","pork belly 200, onion 1, garlic 3, ginger 15, paprika, turmeric, fish sauce, shrimp paste, jasmine rice 80, tomato 80","",""],

// ======================= INDIAN extras =======================
["Kathi rolls","in","wrap","all",1,"","chicken thighs 180, greek yogurt 40, garam masala, eggs 1, plain flour 80, red onion 0.5, green chilli 1, coriander 5, lime 0.5, mint 5, ghee 10","","Marinate the chicken a few hours ahead"],
["Anda curry (egg curry)","in","stew eggs","all",1,"","eggs 3, onion 1, tomato 150, ginger 10, garlic 2, garam masala, turmeric, cumin seeds, coriander 5, basmati rice 80","",""],
["Chicken 65","in","fried","all",1,"","chicken thighs 200, greek yogurt 30, rice flour 20, cornflour, curry leaves, garlic 2, ginger 10, green chilli 2, lemon 0.5, red onion 0.3, vegetable oil, basmati rice 70","",""],
["Pav bhaji","in","wrap","win",1,"","potatoes 150, cauliflower 0.2, peas 50, red pepper 0.5, tomato 200, onion 1, butter 40, garam masala, lemon 0.5, coriander 5, burger buns 2","",""],
["Chole bhature","in","stew fried","all",2,"","dried chickpeas 90, onion 1, tomato 150, ginger 10, garlic 2, garam masala, plain flour 100, greek yogurt 40, vegetable oil, red onion 0.3, lemon 0.5","",""],
["Kerala beef fry with parotta","in","wok","all",2,"pc","beef chuck 200, desiccated coconut 30, curry leaves, onion 1, ginger 10, garlic 3, black pepper, fennel seeds, garam masala, vegetable oil, plain flour 80","","Pressure-cook the beef the day before, fry on the day"],
["Macher jhol (Bengali fish curry)","in","stew","all",1,"","white fish fillet 180, potatoes 100, mustard seeds, nigella seeds, turmeric, green chilli 2, tomato 80, basmati rice 80, coriander 5","",""],

// ======================= PAKISTANI =======================
["Chicken karahi","pk","stew","all",1,"","chicken thighs 220, tomato 250, ginger 15, garlic 3, green chilli 2, cumin seeds, coriander seeds, black pepper, ghee 20, coriander 10, naan 1","",""],
["Nihari","pk","stew","win",3,"pc sc","beef shin 250, onion 1, ginger 15, garlic 3, garam masala, fennel seeds, plain flour 15, ghee 25, lemon 0.5, green chilli 1, coriander 5, naan 1","","Slow-cook overnight, or pressure-cook for an hour"],
["Chapli kebab","pk","grill wrap","all",1,"mg","beef mince 160, tomato 80, onion 0.5, coriander seeds, pomegranate 0.25, green chilli 1, cornflour, eggs 0.5, naan 1, greek yogurt 50, mint 5, ghee 15","",""],
["Yakhni pulao","pk","rice","all",2,"","chicken legs 1.2, basmati rice 90, onion 1, garlic 2, ginger 10, cumin seeds, cardamom, cinnamon stick, cloves, bay leaves, black pepper, greek yogurt 60, chicken stock 250","",""],

// ======================= SRI LANKAN =======================
["Sri Lankan chicken curry","lk","stew","all",1,"","chicken thighs 200, curry powder, onion 0.5, garlic 2, ginger 10, curry leaves, cinnamon stick, pandan leaves 3, coconut milk 120, tomato 60, basmati rice 80","",""],
["Chicken kottu roti","lk","wok","all",2,"","plain flour 100, chicken thighs 120, eggs 1, leek 0.5, carrot 1, white cabbage 0.1, onion 0.5, curry powder, curry leaves, green chilli 1, soy sauce","",""],
["Black pork curry","lk","stew","all",2,"","pork shoulder 200, curry powder, tamarind paste, onion 0.5, garlic 2, ginger 10, curry leaves, cinnamon stick, pandan leaves 3, coconut milk 80, basmati rice 80","",""],
["Egg hoppers with pol sambol & dhal","lk","eggs","all",3,"","rice flour 100, coconut milk 100, dried yeast, eggs 1, desiccated coconut 30, red onion 0.3, chilli flakes, lime 0.5, dried shrimp 5, red lentils 50","","Mix the batter the night before to ferment"],
["Fish ambul thiyal","lk","stew","all",1,"","tuna 180, tamarind paste, black pepper, curry leaves, garlic 2, ginger 10, pandan leaves 3, basmati rice 80, green beans 80, coconut milk 50","",""],

// ======================= NEPALI & HIMALAYAN =======================
["Momos with tomato achar","np","dumpling","all",3,"","plain flour 120, chicken thighs 150, onion 0.5, ginger 10, garlic 2, coriander 10, sichuan peppercorns, tomato 150, sesame seeds 10, dried chillies","",""],
["Dal bhat tarkari","np","stew","all",2,"","urad dal 60, basmati rice 90, potatoes 120, cauliflower 0.25, spinach 80, garlic 2, ginger 10, cumin seeds, turmeric, tomato 80, ghee 15, lime 0.5","",""],
["Thukpa","np","soup pasta","win",1,"","egg noodles 100, chicken thighs 120, tomato 100, onion 0.5, garlic 2, ginger 10, pak choi 1, spring onion 2, cumin seeds, turmeric, sichuan peppercorns, chicken stock 450","",""],
["Chicken sekuwa","np","grill","sum",1,"","chicken thighs 200, greek yogurt 40, garlic 2, ginger 10, cumin seeds, chilli flakes, sichuan peppercorns, lemon 0.5, red onion 0.3, cucumber 0.3, basmati rice 60","","Marinate overnight"],

// ======================= THAI extras =======================
["Yum nuea (grilled beef salad)","th","salad grill","sum",1,"","sirloin steak 180, red onion 0.3, cucumber 0.3, cherry tomatoes 80, mint 5, coriander 5, lime 1, fish sauce, bird's eye chilli 2, glutinous rice 70, palm sugar","",""],
["Gai pad med mamuang (cashew chicken)","th","wok","all",1,"","chicken thighs 180, cashews 40, onion 0.5, spring onion 2, dried chillies, nam prik pao, oyster sauce, soy sauce, jasmine rice 80","",""],
["Moo ping with sticky rice","th","grill","all",1,"","pork shoulder 200, garlic 3, coriander 5, white pepper, palm sugar, fish sauce, oyster sauce, coconut milk 30, glutinous rice 80","","Marinate overnight"],
["Pla rad prik","th","fried","all",2,"","whole fish 1, tamarind paste, palm sugar, fish sauce, red chilli 2, garlic 3, shallot 2, thai basil 5, jasmine rice 80, cornflour, vegetable oil","",""],
["Kuay teow reua (boat noodles)","th","soup pasta","all",2,"","beef topside 100, rice noodles 100, bean sprouts 50, star anise, cinnamon stick, dark soy sauce, soy sauce, garlic 2, thai basil 5, beef stock 400, spinach 60, chilli flakes","",""],

// ======================= VIETNAMESE extras =======================
["Gỏi gà","vn","salad","sum",1,"","chicken breast 150, white cabbage 0.15, red onion 0.3, carrot 0.5, mint 5, coriander 5, peanuts 20, fish sauce, lime 1, sugar, bird's eye chilli 1, fried shallots 10, rice vinegar","",""],
["Cơm tấm sườn","vn","rice grill","all",2,"","pork loin 200, lemongrass 1, garlic 2, shallot 1, fish sauce, sugar, eggs 1, jasmine rice 80, cucumber 0.3, tomato 60, spring onion 2, lime 0.5, bird's eye chilli 1","","Marinate the chops overnight"],
["Bún bò xào","vn","salad pasta","sum",1,"","sirloin steak 150, rice noodles 90, lemongrass 1, garlic 2, lettuce 0.3, cucumber 0.3, bean sprouts 40, mint 5, coriander 5, peanuts 20, fried shallots 10, fish sauce, lime 1, sugar","",""],
["Thịt kho trứng","vn","stew","win",1,"","pork belly 200, eggs 2, sugar, fish sauce, shallot 2, garlic 2, black pepper, jasmine rice 80, preserved vegetable (ya cai) 20","","Even better the next day"],

// ======================= WEST AFRICAN =======================
["Jollof rice with chicken","wa","rice","all",2,"","basmati rice 90, chicken legs 1.2, red pepper 1, tomato 150, scotch bonnet 0.25, onion 1, tomato purée, curry powder, thyme 2, bay leaves, chicken stock 250, plantain 0.5, vegetable oil","",""],
["Suya with yaji","wa","grill","sum",1,"","sirloin steak 200, peanuts 40, ginger 5, paprika, dried chillies, onion 0.5, tomato 80, cucumber 0.3, stock cube 0.5","","Marinate a few hours ahead"],
["Red red with fried plantain","wa","stew","all",1,"","black-eyed beans 240, red palm oil 20, onion 1, tomato 150, scotch bonnet 0.25, ginger 10, garlic 2, plantain 1, vegetable oil","",""],
["Efo riro with eba","wa","stew","all",2,"","spinach 200, beef chuck 120, mackerel 60, red pepper 1, scotch bonnet 0.25, onion 1, red palm oil 25, dried shrimp 10, stock cube 0.5, cassava flour 100","",""],
["Chicken yassa","wa","stew","all",1,"","chicken legs 1.5, onion 2.5, lemon 1.5, dijon mustard, garlic 2, scotch bonnet 0.25, olives 20, bay leaves, basmati rice 80","","Marinate the chicken in lemon and onions overnight"],
["Thieboudienne","wa","rice","all",3,"","white fish fillet 180, basmati rice 90, tomato purée, onion 1, cassava 80, carrot 1, white cabbage 0.1, aubergine 0.3, scotch bonnet 0.25, flat-leaf parsley 10, garlic 3, tamarind paste, fish stock 300","",""],
["Light soup with goat & fufu","wa","soup","win",2,"pc","goat 200, tomato 200, onion 1, scotch bonnet 0.25, ginger 10, garlic 2, aubergine 0.3, cassava flour 100","",""],

// ======================= CENTRAL AFRICAN extras =======================
["Goat brochettes with fried plantain","caf","grill","sum",1,"","goat 200, onion 0.5, garlic 2, ginger 10, chilli flakes, stock cube 0.5, plantain 1, vegetable oil, tomato 80","","Marinate overnight"],
["Fumbwa","caf","stew","all",1,"","spinach 200, peanut butter 50, red palm oil 20, onion 1, tomato 100, mackerel 60, cassava flour 100","",""],

// ======================= ETHIOPIAN & EAST AFRICAN =======================
["Doro wat with injera","et","stew","win",3,"","chicken legs 1.5, onion 3, berbere, ghee 30, garlic 3, ginger 15, eggs 1, teff flour 100, lemon 0.5","","Mix the injera batter 2–3 days ahead to ferment"],
["Misir wat & gomen with injera","et","stew feast","all",2,"","red lentils 80, onion 1.5, berbere, garlic 2, ginger 10, ghee 15, spring greens 150, teff flour 100, tomato 60","","Mix the injera batter 2–3 days ahead to ferment"],
["Beef tibs","et","wok","all",1,"","sirloin steak 200, onion 1, green chilli 2, rosemary 2, ghee 20, berbere, garlic 2, teff flour 80","","Injera batter 2–3 days ahead (or serve with flatbread)"],
["Shiro","et","stew","all",1,"","chickpea flour 60, onion 1, garlic 2, berbere, tomato 100, ghee 15, teff flour 80","",""],
["Swahili beef pilau","et","rice","all",2,"","basmati rice 90, beef chuck 150, onion 1, garlic 2, ginger 10, cumin seeds, cardamom, cinnamon stick, cloves, black pepper, potatoes 100, tomato 100, red onion 0.3, coriander 5, beef stock 250","",""],
["Nyama choma with ugali & sukuma","et","grill","sum",1,"","goat 220, polenta 80, kale 150, onion 0.5, tomato 100, lime 0.5, green chilli 1","",""],

// ======================= SOUTHERN AFRICAN =======================
["Bobotie","za","pie","all",2,"","beef mince 150, onion 1, curry powder, turmeric, sourdough bread 30, whole milk 100, eggs 1, chutney, dried apricots 15, raisins 10, almonds 10, bay leaves, basmati rice 70","",""],
["Bunny chow","za","stew wrap","all",2,"","lamb shoulder 180, potatoes 120, onion 1, tomato 100, garam masala, curry leaves, garlic 2, ginger 10, sourdough bread 200, red onion 0.3, carrot 0.5","",""],
["Boerewors, pap & chakalaka","za","grill","sum",1,"","bratwurst 2, polenta 80, baked beans 120, red pepper 0.5, carrot 1, onion 0.5, curry powder, chilli flakes, tomato 80","",""],
["Cape Malay chicken curry","za","stew","all",1,"","chicken thighs 200, onion 1, tomato 100, potatoes 100, garam masala, turmeric, cinnamon stick, cardamom, garlic 2, ginger 10, basmati rice 80, chutney","",""],
["Lamb potjie","za","stew","win",2,"sc","lamb shoulder 220, potatoes 150, carrot 1, butternut squash 0.15, onion 1, red wine 100, mushrooms 60, thyme 2, beef stock 200","",""],

// ======================= AMERICAN =======================
["Chili con carne","us","stew","win aut",2,"pc sc","beef chuck 180, kidney beans 120, onion 1, red pepper 0.5, garlic 2, chipotle in adobo 15, cumin seeds, dried oregano, chopped tomatoes 200, dark chocolate 5, beef stock 150, mature cheddar 30, crème fraîche 30, basmati rice 70, lime 0.5","","Better the next day"],
["Smash burgers & fries","us","wrap grill","all",1,"mg","beef mince 170, burger buns 1, mature cheddar 30, onion 0.5, gherkins 20, lettuce 0.2, tomato 60, mayonnaise, ketchup, dijon mustard, potatoes 250, vegetable oil","",""],
["Buttermilk fried chicken & slaw","us","fried","all",2,"","chicken legs 1.5, buttermilk 150, plain flour 60, paprika, cajun seasoning, white cabbage 0.15, carrot 0.5, mayonnaise, honey, hot sauce, vegetable oil","","Soak the chicken in buttermilk overnight"],
["Gumbo","us","stew soup","win aut",3,"","chicken thighs 150, smoked sausage 100, raw prawns 80, onion 1, green pepper 1, celery 2, plain flour 30, okra 80, cajun seasoning, bay leaves, chicken stock 400, basmati rice 70, spring onion 2, vegetable oil","",""],
["Baked mac & cheese","us","pasta pie","win",1,"","dried pasta 110, mature cheddar 80, gruyère 30, whole milk 200, butter 20, plain flour, dijon mustard, breadcrumbs 20","",""],
["New England clam chowder","us","soup","win aut",2,"","clams 400, smoked bacon 50, potatoes 150, onion 0.5, celery 1, double cream 80, whole milk 150, thyme 2, butter 15, sourdough bread 100","",""],
["Pulled pork buns with slaw","us","roast wrap","sum",3,"sc pc","pork shoulder 250@1500, bbq sauce, smoked paprika, dark brown sugar, cajun seasoning, burger buns 1.5, white cabbage 0.15, red cabbage 0.1, carrot 0.5, mayonnaise, gherkins 20, red wine vinegar","","Rub the shoulder the night before"],
["Jambalaya","us","rice","all",2,"","chicken thighs 120, smoked sausage 80, raw prawns 80, basmati rice 80, onion 0.5, green pepper 0.5, celery 1, chopped tomatoes 130, cajun seasoning, chicken stock 250, spring onion 2","",""],
["Shrimp & grits","us","main","all",1,"","raw prawns 180, polenta 70, mature cheddar 40, smoked bacon 50, butter 20, garlic 2, spring onion 2, lemon 0.5, cajun seasoning, whole milk 150","",""],
["Philly cheesesteak","us","wrap","all",1,"","sirloin steak 180, burger buns 1.5, onion 1, green pepper 0.5, mushrooms 60, edam 60","",""],

// ======================= MEXICAN =======================
["Tacos al pastor","mx","wrap grill","all",2,"","pork shoulder 200, achiote, chipotle in adobo 15, pineapple 0.2, onion 0.5, garlic 2, orange 0.5, corn tortillas 4, coriander 10, lime 1","","Marinate overnight"],
["Cochinita pibil","mx","roast wrap","all",3,"sc","pork shoulder 250@1200, achiote, orange 1, lime 1, garlic 3, cumin seeds, red onion 1, scotch bonnet 0.25, corn tortillas 4","","Marinate overnight, then slow-cook"],
["Pozole rojo","mx","soup","win",2,"pc","pork shoulder 200, hominy 200, dried chillies 4, garlic 2, onion 0.5, dried oregano, white cabbage 0.1, radishes 40, lime 1, corn tortillas 2, chicken stock 400","",""],
["Chicken tinga tostadas","mx","wrap","all",1,"","chicken thighs 180, chipotle in adobo 20, tomato 150, onion 1, garlic 2, corn tortillas 3, black beans 100, avocado 0.5, feta 30, lettuce 0.2, crème fraîche 30","",""],
["Mole poblano with chicken","mx","stew","aut win",3,"","chicken legs 1.5, dried chillies 4, dark chocolate 15, almonds 15, sesame seeds 10, raisins 10, tomato 100, onion 0.5, garlic 2, cinnamon stick, cloves, corn tortillas 3, basmati rice 70, chicken stock 250","","Mole is better made 2–3 days ahead"],
["Enchiladas verdes","mx","pie","all",2,"","chicken thighs 150, tomatillos 200, jalapeño 1, onion 0.5, garlic 1, coriander 10, corn tortillas 4, crème fraîche 50, feta 40, black beans 100","",""],
["Chiles rellenos","mx","fried","sum aut",2,"","poblano peppers 2, mozzarella 100, eggs 2, plain flour 20, tomato 200, onion 0.5, garlic 1, basmati rice 70, vegetable oil","",""],
["Sopa de tortilla","mx","soup","all",1,"","tomato 200, onion 0.5, garlic 2, chipotle in adobo 10, dried chillies 1, chicken stock 400, corn tortillas 3, avocado 0.5, feta 30, crème fraîche 30, lime 0.5, chicken thighs 100, vegetable oil","",""],
["Baja fish tacos","mx","wrap fried","sum",1,"","white fish fillet 160, plain flour 40, beer 60, corn tortillas 4, white cabbage 0.1, lime 1, coriander 5, mayonnaise, chipotle in adobo 5, avocado 0.5, vegetable oil","",""],
["Carnitas with salsa verde","mx","wrap roast","all",3,"sc","pork shoulder 250@1200, orange 1, onion 1, garlic 3, cinnamon stick, bay leaves, corn tortillas 4, coriander 10, tomatillos 100, jalapeño 1, lime 1","",""],
["Huevos rancheros","mx","eggs","all",1,"","eggs 2, corn tortillas 2, pinto beans 150, tomato 150, jalapeño 1, onion 0.5, avocado 0.5, feta 30, coriander 5","",""],
["Birria tacos with consommé","mx","stew wrap","win",3,"pc","beef short ribs 300, dried chillies 4, chipotle in adobo 10, tomato 100, onion 1, garlic 3, cinnamon stick, cloves, cumin seeds, dried oregano, bay leaves, corn tortillas 4, mozzarella 50, coriander 5, lime 1","","Braise the day before; it's better"],

// ======================= CARIBBEAN =======================
["Jerk chicken with rice & peas","cb","grill","sum",2,"","chicken legs 1.5, scotch bonnet 0.5, spring onion 3, allspice, thyme 3, garlic 2, ginger 10, soy sauce, lime 1, dark brown sugar, basmati rice 80, kidney beans 100, coconut milk 80","","Marinate overnight (24h is better)"],
["Ackee & saltfish with fried dumplings","cb","main","all",2,"","ackee 200, salt cod 120, onion 0.5, red pepper 0.5, scotch bonnet 0.25, tomato 80, thyme 2, plantain 1, plain flour 80, vegetable oil","",""],
["Oxtail stew with butter beans","cb","stew","win",3,"pc sc","oxtail 400, butter beans 120, onion 1, carrot 1, scotch bonnet 0.25, allspice, thyme 3, garlic 3, ginger 10, dark brown sugar, soy sauce, tomato purée, basmati rice 80, kidney beans 80, coconut milk 80","","Marinate overnight; braise the day before"],
["Trinidad doubles","cb","wrap fried","all",2,"","plain flour 120, dried yeast, turmeric, chickpeas 200, cumin seeds, curry powder, garlic 2, cucumber 0.3, tamarind paste, scotch bonnet 0.25, coriander 10, vegetable oil","",""],
["Brown stew chicken","cb","stew","all",1,"","chicken legs 1.5, onion 1, red pepper 0.5, carrot 1, scotch bonnet 0.25, thyme 2, allspice, garlic 2, ginger 10, dark brown sugar, ketchup, soy sauce, basmati rice 80, kidney beans 80, coconut milk 60","","Marinate overnight"],
["Ropa vieja with black beans","cb","stew","all",2,"pc sc","beef shin 200, red pepper 1, green pepper 0.5, onion 1, garlic 3, chopped tomatoes 200, cumin seeds, dried oregano, olives 20, black beans 120, basmati rice 80, white wine 60, bay leaves","",""],

// ======================= PERUVIAN =======================
["Ceviche with sweet potato & corn","pe","salad","sum",1,"cold","white fish fillet 160, lime 3, red onion 0.5, ají amarillo paste, coriander 10, sweet potato 150, sweetcorn 1, garlic 1, ginger 5","",""],
["Lomo saltado","pe","wok","all",1,"","sirloin steak 180, red onion 1, tomato 150, ají amarillo paste, soy sauce, red wine vinegar, garlic 2, coriander 5, potatoes 250, basmati rice 60, vegetable oil","",""],
["Ají de gallina","pe","stew","win",2,"","chicken breast 180, ají amarillo paste, onion 1, garlic 2, sourdough bread 40, whole milk 150, walnuts 20, parmesan 20, eggs 1, olives 15, new potatoes 200, basmati rice 70","",""],
["Pollo a la brasa","pe","roast","all",2,"","whole chicken 0.5@1, cumin seeds, paprika, garlic 3, soy sauce, lime 1, dried oregano, potatoes 300, jalapeño 1, coriander 15, mayonnaise, feta 20, lettuce 0.25","chicken carcass 1, cooked chicken 700-350p","Marinate overnight"],
["Causa limeña with crab","pe","salad","sum",2,"cold","waxy potatoes 250, ají amarillo paste, lime 1, crab meat 80, avocado 0.5, mayonnaise, eggs 1, olives 15, red onion 0.25","",""],
["Arroz con pollo peruano","pe","rice","all",2,"","chicken legs 1.2, coriander 30, spinach 40, ají amarillo paste, onion 0.5, garlic 2, red pepper 0.5, peas 40, sweetcorn 0.5, basmati rice 90, beer 100, chicken stock 250","",""],
["Chupe de camarones","pe","soup","win",2,"","raw prawns 180, potatoes 150, sweetcorn 0.5, onion 0.5, garlic 2, ají amarillo paste, tomato 80, basmati rice 25, whole milk 100, eggs 1, feta 30, peas 30, dried oregano, fish stock 400","",""],

// ======================= SOUTH AMERICAN =======================
["Feijoada","sa","stew","win",3,"pc sc","black beans 200, smoked sausage 100, pork ribs 150, smoked bacon 60, pork shoulder 80, onion 1, garlic 3, bay leaves, orange 0.5, kale 80, basmati rice 80, cassava flour 30","",""],
["Moqueca baiana","sa","stew","all",1,"","white fish fillet 180, raw prawns 60, coconut milk 150, red palm oil 15, red pepper 1, tomato 150, onion 1, garlic 2, lime 1, coriander 10, basmati rice 80","",""],
["Asado with chimichurri","sa","grill feast","sum",2,"","beef short ribs 250, sirloin steak 150, chorizo 80, flat-leaf parsley 20, dried oregano, garlic 3, red wine vinegar, chilli flakes, olive oil, potatoes 200, tomato 100, red onion 0.3","",""],
["Milanesa napolitana","sa","fried pie","all",1,"","beef topside 180, eggs 1, breadcrumbs 50, plain flour 20, passata 80, cooked ham 40, mozzarella 60, potatoes 250, vegetable oil, dried oregano","",""],
["Empanadas salteñas","sa","pie","all",3,"","plain flour 120, butter 40, beef chuck 120, onion 1, spring onion 2, potatoes 60, eggs 0.5, cumin seeds, paprika, olives 15, chilli flakes","","Make the filling the day before so it sets"],
["Arepas reina pepiada","sa","wrap","all",1,"","masa harina 100, chicken breast 150, avocado 1, mayonnaise, lime 0.5, coriander 5, red onion 0.25, black beans 100, feta 30","",""],
["Ajiaco","sa","soup","win",2,"","chicken breast 150, potatoes 250, sweetcorn 1, capers, double cream 40, avocado 0.5, dried oregano, coriander 10, chicken stock 500, basmati rice 50","",""],
["Picanha with farofa & black beans","sa","grill","all",1,"sv","sirloin steak 220, cassava flour 40, butter 20, onion 0.5, smoked bacon 30, eggs 0.5, black beans 120, basmati rice 70, tomato 80, red onion 0.25","",""],

// ======================= ELSEWHERE =======================
["Uzbek plov","ww","rice","win aut",2,"","lamb shoulder 180, basmati rice 90, carrot 2, onion 1, garlic 4, cumin seeds, chickpeas 60, raisins 10, vegetable oil","",""],
["Kabuli pulao","ww","rice","all",3,"pc","lamb shank 1, basmati rice 90, carrot 1.5, raisins 20, almonds 15, cardamom, cumin seeds, onion 1, garam masala","",""],
);
