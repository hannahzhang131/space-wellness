export type IngredientCombo = {
  slug: string;
  label: string;
  ingredients: string[];
  blurb: string;
  tip: string;
};

export type DishGuide = {
  slug: string;
  dish: string;
  query: string;
  blurb: string;
  tip: string;
};

export const ingredientCombos: IngredientCombo[] = [
  {
    slug: "chicken-and-rice",
    label: "chicken and rice",
    ingredients: ["chicken", "rice"],
    blurb:
      "Chicken and rice is the starting point for biryani, arroz con pollo, congee and fried rice. With an onion and some stock you already have most of a dinner.",
    tip: "Cook the rice in the pan juices or stock instead of plain water. It does most of the seasoning for you.",
  },
  {
    slug: "ground-beef-and-potatoes",
    label: "ground beef and potatoes",
    ingredients: ["ground beef", "potatoes"],
    blurb:
      "Ground beef and potatoes cover shepherd's pie, hash, skillet dinners and loaded baked potatoes. Both keep well, so this pairing shows up in a lot of end-of-week cooking.",
    tip: "Brown the beef hard and pour off most of the fat before adding potatoes, or the potatoes go soggy instead of crisp.",
  },
  {
    slug: "eggs-and-spinach",
    label: "eggs and spinach",
    ingredients: ["eggs", "spinach"],
    blurb:
      "Eggs and spinach make frittatas, shakshuka-style skillets, omelettes and savory muffins. A full bag of spinach cooks down to a handful, so use more than looks reasonable.",
    tip: "Squeeze cooked spinach dry before it goes into eggs. Extra water makes frittatas weep.",
  },
  {
    slug: "chicken-and-broccoli",
    label: "chicken and broccoli",
    ingredients: ["chicken", "broccoli"],
    blurb:
      "Chicken and broccoli is the classic stir-fry, sheet-pan and casserole combination. It takes sauces well, from garlic soy to creamy cheddar.",
    tip: "Roast or stir-fry the broccoli separately on high heat, then combine. Crowding it with the chicken steams it.",
  },
  {
    slug: "pasta-and-tomatoes",
    label: "pasta and tomatoes",
    ingredients: ["pasta", "tomatoes"],
    blurb:
      "Pasta and tomatoes gets you marinara, pomodoro, arrabbiata and baked pasta. Canned and fresh tomatoes both work; canned is often better out of season.",
    tip: "Finish the pasta in the sauce with a splash of pasta water so it clings instead of sliding off.",
  },
  {
    slug: "tuna-and-pasta",
    label: "tuna and pasta",
    ingredients: ["tuna", "pasta"],
    blurb:
      "Canned tuna and dry pasta are a pantry dinner: tuna pasta salad, tuna melt bake, or a quick lemon-caper spaghetti. Nothing here needs to be fresh.",
    tip: "Oil-packed tuna has more flavor than water-packed. Use some of the oil in the sauce.",
  },
  {
    slug: "salmon-and-asparagus",
    label: "salmon and asparagus",
    ingredients: ["salmon", "asparagus"],
    blurb:
      "Salmon and asparagus cook in about the same time, which makes them a natural sheet-pan or foil-packet dinner. Lemon, garlic and dill are the usual additions.",
    tip: "Snap off the woody asparagus ends where they break naturally. Thick spears can go in the oven a few minutes before the fish.",
  },
  {
    slug: "chickpeas-and-spinach",
    label: "chickpeas and spinach",
    ingredients: ["chickpeas", "spinach"],
    blurb:
      "Chickpeas and spinach show up in Spanish espinacas con garbanzos, Indian chana saag and quick curries. Canned chickpeas make it a 20-minute meal.",
    tip: "Fry the drained chickpeas in oil for a few minutes before adding liquid. They take on flavor much better.",
  },
  {
    slug: "sweet-potato-and-black-beans",
    label: "sweet potato and black beans",
    ingredients: ["sweet potato", "black beans"],
    blurb:
      "Sweet potato and black beans fill tacos, burrito bowls, chili and stuffed potatoes. It's a filling vegetarian base that is cheap and keeps for days.",
    tip: "Cut sweet potatoes into small, even cubes so they roast through before the outsides burn.",
  },
  {
    slug: "shrimp-and-garlic",
    label: "shrimp and garlic",
    ingredients: ["shrimp", "garlic"],
    blurb:
      "Shrimp and garlic means scampi, gambas al ajillo and garlic butter shrimp over pasta or rice. Shrimp cooks in a couple of minutes, so have everything else ready first.",
    tip: "Pull shrimp off the heat as soon as they curl into a C shape. An O shape means overcooked.",
  },
  {
    slug: "tofu-and-broccoli",
    label: "tofu and broccoli",
    ingredients: ["tofu", "broccoli"],
    blurb:
      "Tofu and broccoli is a go-to stir-fry and grain bowl pairing. Firm or extra-firm tofu holds its shape best.",
    tip: "Press the tofu for 15 minutes and toss it in cornstarch before frying for a crisp outside.",
  },
  {
    slug: "eggs-and-potatoes",
    label: "eggs and potatoes",
    ingredients: ["eggs", "potatoes"],
    blurb:
      "Eggs and potatoes make Spanish tortilla, breakfast hash, potato salad and baked egg skillets. Two of the cheapest staples, and they work for any meal.",
    tip: "Par-boil potato cubes for five minutes before frying. They crisp faster and cook through evenly.",
  },
  {
    slug: "ground-turkey-and-zucchini",
    label: "ground turkey and zucchini",
    ingredients: ["ground turkey", "zucchini"],
    blurb:
      "Ground turkey and zucchini go into skillets, stuffed zucchini boats, meatballs and lighter lasagna. Zucchini also keeps lean turkey from drying out.",
    tip: "Salt grated zucchini and squeeze out the water before mixing it into meatballs or patties.",
  },
  {
    slug: "bananas-and-oats",
    label: "bananas and oats",
    ingredients: ["bananas", "oats"],
    blurb:
      "Ripe bananas and oats make banana oat cookies, baked oatmeal, pancakes and breakfast bars, often with no added sugar. Spotty brown bananas work best.",
    tip: "Freeze overripe bananas in their skins. Thawed, they mash easily and are sweeter for baking.",
  },
  {
    slug: "cabbage-and-sausage",
    label: "cabbage and sausage",
    ingredients: ["cabbage", "sausage"],
    blurb:
      "Cabbage and sausage is a one-pan dinner found in German, Polish and Southern US cooking. Smoked sausage like kielbasa needs little else for flavor.",
    tip: "Let the cabbage brown in the sausage fat before adding any liquid. That caramelization is the flavor.",
  },
  {
    slug: "lentils-and-carrots",
    label: "lentils and carrots",
    ingredients: ["lentils", "carrots"],
    blurb:
      "Lentils and carrots make soups, dal, salads and shepherd's pie fillings. Red lentils cook down soft; green and brown lentils keep their shape.",
    tip: "Add salt and acidic ingredients like tomatoes or lemon after lentils are tender, or they can stay firm.",
  },
  {
    slug: "chicken-and-mushrooms",
    label: "chicken and mushrooms",
    ingredients: ["chicken", "mushrooms"],
    blurb:
      "Chicken and mushrooms are the base of chicken marsala, creamy mushroom chicken, stroganoff-style skillets and pot pie. Thighs stay juicier than breasts here.",
    tip: "Cook mushrooms in a dry hot pan until their water evaporates and they brown, then add butter.",
  },
  {
    slug: "pork-chops-and-apples",
    label: "pork chops and apples",
    ingredients: ["pork chops", "apples"],
    blurb:
      "Pork chops and apples is an autumn classic: pan-seared chops with sautéed apples, onions and a little cider or mustard.",
    tip: "Use firm apples like Granny Smith or Honeycrisp so they soften without turning to sauce.",
  },
  {
    slug: "rice-and-beans",
    label: "rice and beans",
    ingredients: ["rice", "beans"],
    blurb:
      "Rice and beans is one of the most widely cooked meals anywhere: Cuban moros, Louisiana red beans and rice, Mexican-style bowls. Together they make a complete protein.",
    tip: "Cook the rice in the bean liquid, or season with cumin, garlic and a bay leaf, so it isn't bland.",
  },
  {
    slug: "leftover-rice-and-eggs",
    label: "leftover rice and eggs",
    ingredients: ["rice", "eggs", "soy sauce"],
    blurb:
      "Day-old rice and eggs are exactly what fried rice wants. Fresh rice turns mushy; cold rice fries up in separate grains.",
    tip: "Break up clumps of cold rice with wet hands before it hits the pan.",
  },
  {
    slug: "bread-and-eggs",
    label: "bread and eggs",
    ingredients: ["bread", "eggs"],
    blurb:
      "Stale bread and eggs make French toast, strata, bread pudding and egg-in-a-hole. A good use for the end of a loaf.",
    tip: "Slightly dry bread soaks up custard without falling apart. Leave fresh slices out for an hour first.",
  },
  {
    slug: "cauliflower-and-cheese",
    label: "cauliflower and cheese",
    ingredients: ["cauliflower", "cheese"],
    blurb:
      "Cauliflower and cheese gets you cauliflower cheese, gratins, low-carb mac and cheese and roasted cauliflower with parmesan.",
    tip: "Drain boiled cauliflower well and let it steam dry before saucing, so the cheese sauce doesn't thin out.",
  },
  {
    slug: "ground-beef-and-rice",
    label: "ground beef and rice",
    ingredients: ["ground beef", "rice"],
    blurb:
      "Ground beef and rice make stuffed peppers, Korean beef bowls, taco rice and one-pot skillets. Inexpensive and easy to scale for a crowd.",
    tip: "Season the beef boldly. Rice dilutes flavor, so what tastes right in the pan alone will taste flat in the bowl.",
  },
  {
    slug: "zucchini-and-tomatoes",
    label: "zucchini and tomatoes",
    ingredients: ["zucchini", "tomatoes"],
    blurb:
      "Zucchini and tomatoes are the summer garden glut: ratatouille, tians, gratins and quick pasta sauces.",
    tip: "Salt sliced zucchini for 15 minutes and pat dry before baking so the dish isn't watery.",
  },
];

export const dishGuides: DishGuide[] = [
  {
    slug: "lasagna",
    dish: "lasagna",
    query: "lasagna",
    blurb:
      "A classic meat lasagna needs pasta sheets, a meat sauce, a ricotta or béchamel layer and plenty of cheese. It's a long shopping list, so it helps to check it against what you already have.",
    tip: "No-boil noodles save a step, but add a little extra sauce since they absorb liquid as they bake.",
  },
  {
    slug: "chicken-curry",
    dish: "chicken curry",
    query: "chicken curry",
    blurb:
      "Most chicken curries share a base of onion, garlic, ginger, tomatoes and a spice blend, then go creamy with coconut milk or yogurt. The spices are where shopping lists differ most.",
    tip: "Toast ground spices in oil for 30 seconds before adding liquid. Raw spices taste dusty.",
  },
  {
    slug: "banana-bread",
    dish: "banana bread",
    query: "banana bread",
    blurb:
      "Banana bread needs very ripe bananas, flour, sugar, eggs, butter or oil, and baking soda. You probably have most of it already.",
    tip: "Use bananas with lots of brown spots. Yellow bananas make a dry, bland loaf.",
  },
  {
    slug: "chili",
    dish: "chili",
    query: "chili",
    blurb:
      "Chili starts with ground beef or beans, onions, tomatoes and chili powder, then varies a lot by region. A big pot freezes well.",
    tip: "Let chili simmer at least 45 minutes; the flavor improves even more the next day.",
  },
  {
    slug: "beef-stew",
    dish: "beef stew",
    query: "beef stew",
    blurb:
      "Beef stew needs a tough, cheap cut like chuck, root vegetables, stock and time. Most of the list is basic produce.",
    tip: "Brown the beef in small batches. A crowded pot steams the meat grey instead of searing it.",
  },
  {
    slug: "pad-thai",
    dish: "pad thai",
    query: "pad thai",
    blurb:
      "Pad thai needs rice noodles, tamarind, fish sauce, palm or brown sugar, eggs, bean sprouts and peanuts. A few items may need an Asian grocery or the international aisle.",
    tip: "Soak rice noodles in warm water rather than boiling them so they finish cooking in the wok without breaking.",
  },
  {
    slug: "carbonara",
    dish: "carbonara",
    query: "carbonara",
    blurb:
      "Real carbonara is just pasta, eggs, cured pork (guanciale or pancetta), pecorino and black pepper. No cream.",
    tip: "Take the pan off the heat before adding the egg mixture so it turns silky instead of scrambling.",
  },
  {
    slug: "shepherds-pie",
    dish: "shepherd's pie",
    query: "shepherds pie",
    blurb:
      "Shepherd's pie is lamb (cottage pie uses beef) in gravy with vegetables, topped with mashed potatoes and baked.",
    tip: "Let the filling cool slightly before topping so the mash sits on top instead of sinking.",
  },
  {
    slug: "chicken-noodle-soup",
    dish: "chicken noodle soup",
    query: "chicken noodle soup",
    blurb:
      "Chicken noodle soup needs chicken, carrots, celery, onion, stock and egg noodles. A cheap, short list.",
    tip: "Cook noodles separately if you plan to have leftovers. Stored in the soup, they turn soft overnight.",
  },
  {
    slug: "guacamole",
    dish: "guacamole",
    query: "guacamole",
    blurb:
      "Guacamole is ripe avocados, lime, salt, onion, cilantro and chili. Ripeness of the avocados matters more than any recipe.",
    tip: "A ripe avocado yields to gentle pressure near the stem. Rock-hard ones need two to four days.",
  },
  {
    slug: "pancakes",
    dish: "pancakes",
    query: "pancakes",
    blurb:
      "Pancakes need flour, milk, eggs, baking powder, sugar and butter. Almost always a no-shopping breakfast.",
    tip: "Leave some lumps in the batter. Overmixing makes pancakes tough and flat.",
  },
  {
    slug: "fried-rice",
    dish: "fried rice",
    query: "fried rice",
    blurb:
      "Fried rice is built for leftovers: cold cooked rice, eggs, soy sauce, scallions and whatever vegetables or protein you have.",
    tip: "Use rice cooked at least a day ahead. Fresh rice clumps and turns mushy.",
  },
  {
    slug: "tacos",
    dish: "tacos",
    query: "tacos",
    blurb:
      "Tacos need tortillas, a filling like seasoned beef, chicken or beans, and toppings: onion, cilantro, lime, salsa, cheese.",
    tip: "Warm corn tortillas in a dry pan until spotted and pliable, then keep them wrapped in a towel.",
  },
  {
    slug: "meatballs",
    dish: "meatballs",
    query: "meatballs",
    blurb:
      "Meatballs need ground meat, breadcrumbs, egg, garlic, parmesan and herbs, plus a sauce to finish them in.",
    tip: "Soak the breadcrumbs in milk first. It keeps meatballs tender instead of dense.",
  },
  {
    slug: "mac-and-cheese",
    dish: "mac and cheese",
    query: "mac and cheese",
    blurb:
      "Homemade mac and cheese needs pasta, butter, flour, milk and a good melting cheese like sharp cheddar.",
    tip: "Grate cheese from a block. Pre-shredded cheese has anti-caking agents that make sauce grainy.",
  },
  {
    slug: "french-onion-soup",
    dish: "French onion soup",
    query: "french onion soup",
    blurb:
      "French onion soup is a lot of onions, beef stock, butter, a little wine, crusty bread and Gruyère. Short list, long cooking.",
    tip: "Caramelizing onions properly takes 45 minutes or more. Recipes promising 10 minutes are wrong.",
  },
  {
    slug: "chicken-alfredo",
    dish: "chicken alfredo",
    query: "chicken alfredo",
    blurb:
      "Chicken alfredo is fettuccine in a butter, cream and parmesan sauce with sliced chicken.",
    tip: "Use real Parmigiano-Reggiano and add it off the heat so the sauce stays smooth.",
  },
  {
    slug: "vegetable-stir-fry",
    dish: "vegetable stir fry",
    query: "vegetable stir fry",
    blurb:
      "A vegetable stir fry needs mixed vegetables, garlic, ginger and a simple sauce of soy, a little sugar and cornstarch.",
    tip: "Cut everything before you turn on the heat. Stir-frying moves too fast to chop as you go.",
  },
  {
    slug: "enchiladas",
    dish: "enchiladas",
    query: "enchiladas",
    blurb:
      "Enchiladas are tortillas rolled around a filling, covered in red or green sauce and cheese, then baked.",
    tip: "Dip corn tortillas in warm sauce or fry briefly before rolling so they don't crack.",
  },
  {
    slug: "risotto",
    dish: "risotto",
    query: "risotto",
    blurb:
      "Risotto needs arborio or carnaroli rice, stock, onion, white wine, butter and parmesan. Regular long-grain rice won't work.",
    tip: "Keep the stock warm in a separate pot. Cold stock stalls the cooking every time you add it.",
  },
  {
    slug: "brownies",
    dish: "brownies",
    query: "brownies",
    blurb:
      "Brownies need butter, sugar, eggs, flour and chocolate or cocoa powder. Most are one-bowl recipes.",
    tip: "Pull brownies when a toothpick shows moist crumbs. They keep cooking in the hot pan.",
  },
  {
    slug: "quiche",
    dish: "quiche",
    query: "quiche",
    blurb:
      "Quiche is a pie crust filled with eggs, cream or milk, cheese and fillings like bacon, spinach or leeks.",
    tip: "Blind-bake the crust before filling it to avoid a soggy bottom.",
  },
  {
    slug: "minestrone",
    dish: "minestrone",
    query: "minestrone",
    blurb:
      "Minestrone is a flexible Italian vegetable soup with beans, small pasta, tomatoes and whatever vegetables are in season.",
    tip: "Drop a parmesan rind into the pot while it simmers for a much deeper flavor.",
  },
  {
    slug: "butter-chicken",
    dish: "butter chicken",
    query: "butter chicken",
    blurb:
      "Butter chicken is marinated chicken in a mild tomato, butter and cream sauce with garam masala and fenugreek.",
    tip: "Marinate the chicken in yogurt and spices for at least an hour, or overnight, for tender meat.",
  },
];

export function getCombo(slug: string): IngredientCombo | undefined {
  return ingredientCombos.find((c) => c.slug === slug);
}

export function getDishGuide(slug: string): DishGuide | undefined {
  return dishGuides.find((d) => d.slug === slug);
}

function neighbors<T extends { slug: string }>(list: T[], slug: string, count: number): T[] {
  const i = list.findIndex((item) => item.slug === slug);
  if (i < 0) return list.slice(0, count);
  const out: T[] = [];
  for (let step = 1; out.length < count && step < list.length; step++) {
    out.push(list[(i + step) % list.length]);
  }
  return out;
}

export function relatedCombos(slug: string, count = 6): IngredientCombo[] {
  return neighbors(ingredientCombos, slug, count);
}

export function relatedDishes(slug: string, count = 6): DishGuide[] {
  return neighbors(dishGuides, slug, count);
}

export function capitalize(text: string): string {
  return text.charAt(0).toUpperCase() + text.slice(1);
}
