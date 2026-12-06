/* New stories, part 1: Jacob & Esau, Ten Commandments, Twelve Spies, Balaam's Donkey, David & Jonathan, Abigail, Mount Carmel, Oil Jars */
STORIES.push({
  id: "jacob", part: "people", icon: "🤗", sticker: "🤗", short: "Jacob & Esau",
  title: "Jacob and Esau Make Peace", ref: "Genesis 25, 27 and 33",
  blurb: "Two brothers, a big quarrel, and a hug that ended it.",
  scenes: [
    { bg: "camp", it: [["👦🏾", 34, 64, 1.2, "jump"], ["👦🏾", 62, 64, 1.2, "bob", .4], ["🏹", 80, 46, .8, "sway"], ["⛺", 18, 52, .9, "float"]], t: "Isaac and Rebekah had twin boys. Esau loved to hunt outdoors. Jacob liked to stay near the tents." },
    { bg: "camp", it: [["🍲", 50, 52, 1.2, "pulse"], ["🧔🏾", 28, 64, 1.3, "shake"], ["👳🏾", 72, 64, 1.3, "bob", .3]], t: "One day Esau came home very hungry. Jacob had made red stew. Esau traded his special rights as the firstborn for one bowl of stew! He did not value what was precious." },
    { bg: "dusk", it: [["😠", 30, 40, .9, "shake"], ["🧔🏾", 30, 64, 1.3, "shake"], ["👳🏾", 72, 64, 1.2, "walk"], ["🐪", 88, 70, .9, "walk", .4]], t: "Later, Esau became very angry with Jacob. Jacob was afraid, so he went far away. The brothers did not see each other for twenty years." },
    { bg: "night", it: [["👳🏾", 50, 62, 1.4, "bob"], ["🙏🏾", 50, 34, .8, "pulse"], ["⭐", 22, 24, .5, "twinkle"], ["⭐", 80, 22, .5, "twinkle", .5]], t: "When it was time to go home, Jacob prayed: “Please, {G}, save me from my brother.” Then he sent Esau lots of gifts: goats, sheep, camels and cows." },
    { bg: "dawn", it: [["🧔🏾", 30, 62, 1.3, "walk"], ["👳🏾", 70, 62, 1.3, "walkl"], ["🐐", 14, 74, .7, "bob"], ["🐑", 86, 74, .7, "bob"]], t: "Jacob bowed down to the ground seven times as he came near his brother. What would Esau do?" },
    { bg: "garden", it: [["🤗", 50, 50, 1.6, "pulse"], ["❤️", 30, 32, .7, "float"], ["❤️", 70, 30, .6, "float", .5], ["🌸", 20, 78, .7, "sway"]], t: "Esau ran to meet Jacob, hugged him and kissed him, and they both cried! The brothers made peace at last." }
  ],
  lesson: "{G} is happy when we make peace with our brothers, sisters and friends.",
  verse: ["Happy are the peacemakers.", "Matthew 5:9"],
  try: "If you have quarrelled with someone, say sorry or give them a hug today.",
  game: {
    type: "sort", name: "Peacemaker Choices", bg: "garden",
    prompt: "Help Jacob and Esau! Put each choice in the right basket.",
    bins: [["🕊️", "Makes peace"], ["⚡", "Makes trouble"]],
    items: [["🤗", "Give a hug", 0], ["🙏🏾", "Say sorry", 0], ["🎁", "Share a gift", 0], ["😊", "Speak kindly", 0], ["😠", "Shout angrily", 1], ["👊🏾", "Hit back", 1], ["🙈", "Stop talking forever", 1], ["😤", "Stay grumpy", 1]],
    end: "You know how to be a peacemaker, just like Jacob and Esau at the end!"
  },
  quiz: [
    ["What did Esau trade for a bowl of stew?", ["His bow", "His rights as the firstborn son", "His camel"], 1],
    ["What did Jacob do before meeting Esau again?", ["He prayed and sent gifts", "He ran away again", "He hid in a cave"], 0],
    ["What did Esau do when he met Jacob?", ["He shouted at him", "He walked away", "He hugged him and they made peace"], 2]
  ],
  study: {
    p: [
      "Jacob and Esau struggled with each other even before birth (Genesis 25:22, 23). Esau grew into a skilled hunter; Jacob was a quiet man living in tents. Returning famished one day, Esau sold his birthright to Jacob for bread and lentil stew. The Bible says Esau “despised the birthright,” valuing an immediate craving above sacred things (Genesis 25:34; Hebrews 12:16).",
      "Later, when Jacob received the blessing from Isaac, Esau vowed to kill him. Rebekah sent Jacob away to her brother Laban in Haran, where he stayed some twenty years, married, and raised a large family.",
      "When {G} told Jacob to return home, he was terrified of meeting Esau, who was coming with 400 men. Jacob prayed humbly, reminding {G} of his promises, and sent waves of generous gifts ahead. As he approached, he bowed seven times (Genesis 32:9-12; 33:3).",
      "“Esau ran to meet him, and he embraced him and kissed him, and they burst into tears” (Genesis 33:4). Jacob said that seeing Esau’s face was like seeing the face of God, so welcome was his brother’s kindness. Humility, prayer and generosity opened the way to peace."
    ],
    life: [
      ["Value what is sacred", "Esau traded something precious for a moment’s appetite. Our friendship with {G} is worth more than any passing desire."],
      ["Take the first step", "Jacob did not wait for Esau. Making peace often begins with the person who humbly reaches out first (Matthew 5:23, 24)."],
      ["Pray, then act", "Jacob prayed and also prepared gifts. Prayer and practical effort go together when we want to heal a relationship."]
    ],
    reflect: [
      "What “bowls of stew” might tempt us to give up spiritual things?",
      "Why do you think Jacob’s humble approach softened Esau’s heart?",
      "Is there a relationship in your family that needs a first step toward peace?"
    ],
    together: [
      "Have you ever quarrelled with a brother, sister or friend? How did you make up?",
      "What gift could you give to make someone happy?",
      "Why does {G} love peacemakers?"
    ]
  }
});

STORIES.push({
  id: "tencommands", part: "people", icon: "📜", sticker: "📜", short: "Ten Commandments",
  title: "{G} Gives the Ten Commandments", ref: "Exodus 19 and 20",
  blurb: "Thunder, a mountain, and ten loving laws written on stone.",
  scenes: [
    { bg: "hills", it: [["⛰️", 50, 42, 2.2, "float"], ["⛺", 20, 70, .9, "float"], ["⛺", 80, 72, .9, "float", .5], ["👨🏾", 36, 76, .8, "bob"], ["👩🏾", 64, 76, .8, "bob", .3]], t: "After {G} saved the Israelites from Egypt, they camped near Mount Sinai. {G} wanted them to be his special people." },
    { bg: "storm", it: [["⛰️", 50, 46, 2.2, "float"], ["⛈️", 30, 22, 1, "shake"], ["⛈️", 72, 20, .9, "shake", .3], ["📯", 50, 26, .7, "jump"], ["😮", 22, 74, .8, "bob"]], t: "On the third day there was thunder and lightning, and a thick cloud covered the mountain. A loud horn blew, and the whole mountain shook!" },
    { bg: "light", it: [["👴🏾", 50, 62, 1.5, "bob"], ["⛰️", 50, 40, 1.4, "float"], ["✨", 74, 30, .8, "twinkle"]], t: "Moses went up the mountain to talk with {G}. {G} gave him laws to help the people live in a good and happy way." },
    { bg: "light", it: [["📜", 36, 48, 1.4, "glow"], ["📜", 64, 48, 1.4, "glow", .4], ["❤️", 50, 26, .7, "pulse"]], t: "{G} wrote ten laws on two flat stones. They said: Worship only {G}. Respect his name. Honour your father and mother. Do not kill, steal, or tell lies about others. Do not be jealous of what others have." },
    { bg: "garden", it: [["👴🏾", 26, 62, 1.3, "bob"], ["👨🏾", 50, 66, 1, "jump"], ["👩🏾", 66, 66, 1, "jump", .3], ["👧🏾", 82, 70, .8, "jump", .5]], t: "The people said: “We will do everything {G} has said!” {G}’s laws showed how much he loved them and wanted them to be safe." },
    { bg: "dawn", it: [["❤️", 50, 44, 1.6, "pulse"], ["👦🏾", 30, 68, 1, "bob"], ["👵🏾", 70, 66, 1.1, "bob", .4]], t: "Jesus later said the two greatest laws are: love {G} with your whole heart, and love your neighbour as yourself." }
  ],
  lesson: "{G}’s laws are a gift of love. They protect us and help us live happily together.",
  verse: ["You must love {G} with your whole heart, and your neighbour as yourself.", "Matthew 22:37-39"],
  try: "Obey one of {G}’s loving rules today: tell the truth, share, or help your parents.",
  game: {
    type: "balloons", name: "Pop the Good Laws", bg: "sky", n: 8,
    prompt: "Pop the balloons that show {G}’s good laws!",
    good: ["Worship only God", "Honour your parents", "Tell the truth", "Do not steal", "Love your neighbour", "Be kind", "Respect God’s name", "Share, don’t be jealous"],
    bad: ["Tell lies", "Take what is not yours", "Disobey parents", "Be greedy"],
    end: "Wonderful! {G}’s laws help everyone live in peace."
  },
  quiz: [
    ["On which mountain did {G} give the laws?", ["Mount Sinai", "Mount Everest", "Mount Ararat"], 0],
    ["What were the Ten Commandments written on?", ["Paper", "A wall", "Two flat stones"], 2],
    ["What did Jesus say is the greatest law?", ["Eat your vegetables", "Love {G} with your whole heart", "Wake up early"], 1]
  ],
  study: {
    p: [
      "In the third month after leaving Egypt, Israel camped before Mount Sinai. {G} offered them a covenant: if they obeyed his voice, they would become his “special property out of all the peoples” (Exodus 19:5, 6). The people agreed.",
      "On the third day, thunder, lightning, a thick cloud and a very loud horn blast filled the camp with awe. The mountain smoked and trembled. Through an angel, {G} spoke the Ten Words: exclusive worship of him, no idols, respect for his name, a Sabbath rest, honour for parents, and prohibitions against murder, adultery, stealing, false witness and covetousness (Exodus 20:1-17; Galatians 3:19).",
      "Later {G} gave Moses the two stone tablets “written by the finger of God.” The Law covenant included over 600 laws that guided worship, health, justice and kindness to the poor and foreigners.",
      "Christians are not under the Mosaic Law, but its principles reveal {G}’s thinking. Jesus summarized it: love {G} with your whole heart, soul and mind, and love your neighbour as yourself (Matthew 22:37-40). Paul added that “love is the law’s fulfillment” (Romans 13:10)."
    ],
    life: [
      ["Rules can be loving", "Good parents set rules because they care. {G}’s commands are “not burdensome” (1 John 5:3); they protect us from harm."],
      ["The tenth law reaches the heart", "Coveting happens inside. {G} cares about our thoughts and desires, not just our actions."],
      ["Love sums it all up", "When unsure what to do, ask: what would show love for {G} and for others?"]
    ],
    reflect: [
      "Which of the Ten Commandments do you think is most needed in today’s world? Why?",
      "How does the command against covetousness protect our happiness?",
      "How can families explain rules to children so they see the love behind them?"
    ],
    together: [
      "Why do you think {G} gave his people rules?",
      "What is one rule in our home that keeps you safe?",
      "How can you show love to your neighbour today?"
    ]
  }
});

STORIES.push({
  id: "spies", part: "people", icon: "🍇", sticker: "🍇", short: "Twelve Spies",
  title: "Joshua and Caleb’s Good Report", ref: "Numbers 13 and 14",
  blurb: "Giant grapes, scary giants, and two brave spies who trusted {G}.",
  scenes: [
    { bg: "desert", it: [["👴🏾", 50, 60, 1.3, "bob"], ["👨🏾", 20, 70, .9, "bob"], ["🧔🏾", 34, 72, .9, "bob", .2], ["👳🏾", 66, 72, .9, "bob", .4], ["👨🏾", 80, 70, .9, "bob", .6]], t: "{G} was taking the Israelites to a beautiful land called Canaan. Moses sent twelve men to spy out the land first." },
    { bg: "garden", it: [["🍇", 50, 44, 2, "sway"], ["🧔🏾", 28, 66, 1.1, "walk"], ["👨🏾", 72, 66, 1.1, "walk", .3], ["🍎", 16, 40, .6, "float"], ["🍯", 84, 40, .6, "float"]], t: "The land was wonderful! The fruit was huge. One bunch of grapes was so big that two men had to carry it on a pole!" },
    { bg: "city", it: [["🧔🏾", 66, 50, 2.4, "bob"], ["😨", 24, 66, .9, "shake"], ["😨", 38, 70, .9, "shake", .3], ["🧱", 86, 60, .9, "float"]], t: "But ten spies came back afraid. “The people there are giants! Their cities have strong walls. We look like grasshoppers next to them!”" },
    { bg: "desert", it: [["🧔🏾", 36, 62, 1.4, "jump"], ["👳🏾", 62, 62, 1.4, "jump", .3], ["💪🏾", 50, 34, .9, "pulse"]], t: "Only two spies, Joshua and Caleb, said: “{G} is with us. Do not be afraid! We can do it!”" },
    { bg: "dusk", it: [["😢", 26, 50, .9, "shake"], ["😠", 50, 46, .9, "shake", .3], ["😢", 74, 50, .9, "shake", .6], ["⛺", 50, 74, 1, "float"]], t: "The people believed the ten scared spies. They cried and complained against {G}. So {G} said they would have to wait forty years in the wilderness." },
    { bg: "dawn", it: [["🧔🏾", 34, 62, 1.3, "bob"], ["👳🏾", 60, 62, 1.3, "bob", .3], ["🍇", 80, 44, .9, "sway"], ["⭐", 50, 30, .8, "twinkle"]], t: "But Joshua and Caleb trusted {G} all the way. Many years later, they were the ones who walked into the beautiful land!" }
  ],
  lesson: "When we trust {G}, we don’t have to be afraid of giant problems.",
  verse: ["Be courageous and strong. Do not be afraid, for {G} is with you.", "Joshua 1:9"],
  try: "When you feel scared, say like Joshua and Caleb: “{G} is with me!”",
  game: {
    type: "journey", name: "Carry the Giant Grapes", mode: "walk", bg: "garden", n: 6, walker: "🍇",
    action: "Carry!", count: "Steps",
    prompt: "Help the spies carry the giant grapes back to the camp!",
    decor: [["🧔🏾", 6, 62, .9, "bob"], ["⛺", 92, 62, 1, "float"], ["🍎", 40, 30, .6, "float"], ["🍯", 64, 28, .6, "float", .4]],
    end: "Look at those grapes! {G} had a wonderful land ready for his people."
  },
  quiz: [
    ["How many spies did Moses send?", ["Two", "Twelve", "Forty"], 1],
    ["What did two men carry on a pole?", ["A giant bunch of grapes", "A big fish", "A sleeping lion"], 0],
    ["Which two spies trusted {G}?", ["Cain and Abel", "Peter and John", "Joshua and Caleb"], 2]
  ],
  study: {
    p: [
      "From the wilderness of Paran, Moses sent twelve chieftains, one from each tribe, to scout Canaan for 40 days. They returned with a cluster of grapes so large it was carried on a pole between two men, along with pomegranates and figs (Numbers 13:23).",
      "All agreed the land was “flowing with milk and honey.” But ten spies spread a bad report: the cities were fortified, and the Anakim were so tall “we seemed like grasshoppers” (Numbers 13:33). Fear spread through the camp; the people wept all night and wanted to choose a leader to take them back to Egypt.",
      "Joshua and Caleb tore their garments and pleaded: “If {G} is pleased with us, he will bring us into this land… Do not be afraid of the people of the land… {G} is with us” (Numbers 14:8, 9). The crowd talked of stoning them.",
      "{G} decreed that the faithless generation would wander 40 years, one year for each day of spying, and die in the wilderness. Only Joshua and Caleb, who “followed {G} wholeheartedly,” would enter. Forty-five years later, Caleb, aged 85, still said: “I am as strong today as I was then” (Joshua 14:10, 11)."
    ],
    life: [
      ["Same facts, different faith", "All twelve saw the same giants. Ten focused on the problem; two focused on {G}. Our viewpoint shapes our courage."],
      ["Fear spreads, so does faith", "One negative report infected a nation. What we say about challenges affects those around us."],
      ["Wholehearted loyalty lasts", "Caleb’s faith at 40 was still strong at 85. Steady trust in {G} is a lifelong blessing."]
    ],
    reflect: [
      "What “giants” do you face today, and which spies do you sound like when you talk about them?",
      "How can we encourage others instead of spreading fear?",
      "What does it mean to follow {G} “wholeheartedly”?"
    ],
    together: [
      "How big do you think those grapes were?",
      "Why were ten spies afraid?",
      "What helps you feel brave when something seems too big?"
    ]
  }
});

STORIES.push({
  id: "donkey", part: "people", icon: "🫏", sticker: "🫏", short: "Balaam’s Donkey",
  title: "The Donkey That Talked", ref: "Numbers 22",
  blurb: "A stubborn man, an angel in the road, and a very surprising donkey!",
  scenes: [
    { bg: "palace", it: [["🤴🏾", 30, 60, 1.4, "bob"], ["💰", 50, 70, .8, "twinkle"], ["🧔🏾", 72, 62, 1.3, "bob", .3]], t: "King Balak was afraid of the Israelites. He offered a man named Balaam lots of money to say bad things against {G}’s people." },
    { bg: "hills", it: [["🫏", 50, 64, 1.5, "walk"], ["🧔🏾", 50, 48, .9, "walk"], ["💰", 80, 40, .6, "float"]], t: "{G} told Balaam not to curse his people. But Balaam wanted the money, so he got on his donkey and set off anyway." },
    { bg: "hills", it: [["✨", 70, 50, 1.6, "glow"], ["🫏", 36, 64, 1.4, "shake"], ["🧔🏾", 36, 48, .9, "shake"]], t: "Suddenly an angel stood in the road with a sword! The donkey could see the angel, but Balaam could not. The donkey turned into a field." },
    { bg: "hills", it: [["🫏", 44, 70, 1.4, "bob"], ["🧔🏾", 44, 50, 1, "shake"], ["😠", 66, 36, .8, "shake"], ["🧱", 80, 64, 1, "float"]], t: "Balaam hit the donkey. It happened again, and then a third time the donkey lay down. Balaam was very angry and hit her again." },
    { bg: "light", it: [["🫏", 50, 62, 1.6, "jump"], ["💬", 72, 36, 1, "pulse"], ["😮", 26, 40, .8, "bob"]], t: "Then {G} made the donkey talk! “What have I done to you? Why did you hit me three times?” Balaam was so surprised!" },
    { bg: "dawn", it: [["✨", 70, 46, 1.4, "glow"], ["🧔🏾", 34, 64, 1.3, "bob"], ["🫏", 52, 70, 1, "bob"], ["💛", 34, 38, .6, "pulse"]], t: "Then Balaam saw the angel too. In the end, instead of cursing Israel, Balaam could only say good things about them. Nobody can stop {G}’s blessings!" }
  ],
  lesson: "We should listen to {G} the first time, and never let money make us do wrong.",
  verse: ["Let your way of life be free of the love of money.", "Hebrews 13:5"],
  try: "Be kind to animals today. {G} cares about them too!",
  game: {
    type: "find", name: "What Does the Donkey See?", bg: "hills", cells: 12,
    prompt: "Balaam can’t see it, but the donkey can! Find the angel in the road.", hint: "Tap the bushes, trees and rocks.",
    covers: ["🌿", "🌳", "🪨", "🌵"],
    targets: [["✨", "The angel of {G}!"], ["🫏", "The wise donkey!"]],
    extras: ["🦋", "🐦", "🐇"],
    end: "You saw what the donkey saw! {G} protects his people."
  },
  quiz: [
    ["Why did Balaam want to curse Israel?", ["For money", "Because he was hungry", "For fun"], 0],
    ["Who could see the angel first?", ["Balaam", "The king", "The donkey"], 2],
    ["What surprising thing did the donkey do?", ["Fly", "Talk", "Sing a song"], 1]
  ],
  study: {
    p: [
      "As Israel camped on the plains of Moab, King Balak of Moab feared them. He hired Balaam, a diviner from Mesopotamia, to curse them. {G} told Balaam plainly: “You must not curse the people, for they are blessed” (Numbers 22:12).",
      "When Balak offered more honour and reward, Balaam asked again, hoping {G} would change his mind. 2 Peter 2:15 says Balaam “loved the reward of wrongdoing.” Allowed to go but warned to speak only {G}’s word, he set off.",
      "{G}’s angel stood in the road with a drawn sword. The donkey saw him and swerved three times, crushing Balaam’s foot against a wall and finally lying down. Balaam beat her each time. Then {G} opened the donkey’s mouth: “What have I done to you that you have struck me these three times?” (Numbers 22:28).",
      "Balaam’s eyes were opened. The angel said the donkey had saved his life. Though Balaam went on to Balak, every time he opened his mouth to curse, blessings came out instead (Numbers 23-24). Sadly, he later found another way to harm Israel, and he died in battle against them (Numbers 31:8, 16)."
    ],
    life: [
      ["Don’t ask again hoping for a different answer", "Balaam knew {G}’s will but kept looking for a loophole. When {G} has spoken clearly in the Bible, we accept it."],
      ["Greed blinds", "Balaam was less perceptive than his donkey. Love of money can make us blind to danger."],
      ["{G} cares for animals", "The angel rebuked Balaam for beating the donkey. Kindness to animals reflects {G}’s own care (Proverbs 12:10)."]
    ],
    reflect: [
      "In what ways might someone today look for loopholes in {G}’s counsel?",
      "Why do you think {G} used a donkey to correct Balaam?",
      "How can we keep greed from clouding our judgment?"
    ],
    together: [
      "What would you think if an animal started talking to you?",
      "Why was Balaam wrong to hit his donkey?",
      "How can we be kind to animals?"
    ]
  }
});

STORIES.push({
  id: "jonathan", part: "kings", icon: "🏹", sticker: "🤝", short: "David & Jonathan",
  title: "David and Jonathan, Best Friends", ref: "1 Samuel 18 to 20",
  blurb: "A prince who gave his friend his robe, his bow and his loyal heart.",
  scenes: [
    { bg: "palace", it: [["👦🏾", 34, 62, 1.3, "bob"], ["🤴🏾", 64, 60, 1.4, "bob", .3], ["❤️", 50, 34, .8, "pulse"]], t: "After David beat Goliath, King Saul’s son Jonathan became David’s best friend. Jonathan loved David like himself." },
    { bg: "palace", it: [["🧥", 30, 46, .9, "pop"], ["⚔️", 46, 46, .8, "pop", .3], ["🏹", 62, 46, .8, "pop", .6], ["👦🏾", 50, 70, 1.2, "jump"]], t: "Jonathan gave David his own robe, his sword, his bow and his belt. It was his way of saying: “I am your friend forever.”" },
    { bg: "palace", it: [["🤴🏾", 50, 56, 1.6, "shake"], ["😠", 50, 30, .8, "shake"], ["🎶", 20, 70, .7, "float"]], t: "But King Saul became jealous of David, because everyone loved David. Saul even wanted to kill him!" },
    { bg: "field", it: [["🤴🏾", 34, 62, 1.3, "bob"], ["👦🏾", 64, 62, 1.3, "bob", .3], ["🤝", 50, 36, .9, "pulse"]], t: "Jonathan bravely spoke up to his father for David. Then he made a plan to warn David if he was in danger." },
    { bg: "field", it: [["🏹", 30, 50, 1, "sway"], ["➡️", 56, 40, .8, "fly"], ["🧒🏾", 76, 66, .9, "jump"], ["🪨", 86, 70, .8, "float"]], t: "Jonathan shot arrows far past a boy in a field. That was the secret sign: “David, you must run away to be safe!”" },
    { bg: "dusk", it: [["🤗", 50, 50, 1.5, "pulse"], ["😢", 28, 34, .7, "float"], ["😢", 72, 34, .7, "float", .4]], t: "David and Jonathan hugged and cried. They promised to be loyal friends and to care for each other’s families forever." }
  ],
  lesson: "A true friend is loyal, unselfish and brave. Best of all, a good friend helps us stay close to {G}.",
  verse: ["A true friend shows love at all times.", "Proverbs 17:17"],
  try: "Do something kind for a friend today without being asked.",
  game: {
    type: "match", name: "Gifts of Friendship", back: "🤝",
    prompt: "Match Jonathan’s gifts of friendship!",
    items: ["🧥", "⚔️", "🏹", "❤️", "👑", "🤗"],
    end: "Jonathan gave his best to his friend. That is true friendship!"
  },
  quiz: [
    ["Whose son was Jonathan?", ["King Saul’s", "Goliath’s", "Samuel’s"], 0],
    ["What did Jonathan give David?", ["A camel", "His robe, sword, bow and belt", "A golden cup"], 1],
    ["How did Jonathan warn David?", ["He sent a bird", "He wrote a letter", "He shot arrows as a secret sign"], 2]
  ],
  study: {
    p: [
      "After David defeated Goliath, “Jonathan and David became bound together in close friendship, and Jonathan began to love him as himself” (1 Samuel 18:1). Jonathan, the king’s heir, gave David his robe, garments, sword, bow and belt, an extraordinary gesture of humility and loyalty.",
      "Saul grew jealous as David’s fame increased, and several times tried to kill him. Jonathan spoke up for David, reminding his father of David’s loyalty, and for a time Saul relented (1 Samuel 19:4-6).",
      "When Saul’s hostility returned, the friends arranged a signal. Jonathan would shoot arrows and tell his attendant whether they lay near or beyond. The arrow “beyond you” meant David must flee. The two embraced and wept, and Jonathan said: “Go in peace… May {G} be between me and you and between my offspring and your offspring forever” (1 Samuel 20:42).",
      "Jonathan knew {G} had chosen David to be the next king. Rather than resenting this, he “strengthened David’s hand in God” (1 Samuel 23:16). Years later, David showed loyal love to Jonathan’s disabled son, Mephibosheth (2 Samuel 9)."
    ],
    life: [
      ["Friendship without jealousy", "Jonathan could have seen David as a rival. Instead he rejoiced in David’s blessings. True friends celebrate each other’s success."],
      ["Loyalty takes courage", "Jonathan risked his father’s anger to protect his friend."],
      ["Build each other up spiritually", "The best friendships strengthen our faith in {G}."]
    ],
    reflect: [
      "What made Jonathan’s friendship so unselfish?",
      "Who has strengthened your faith like Jonathan strengthened David’s?",
      "How can parents help children choose friends who love {G}?"
    ],
    together: [
      "Who is your best friend? What do you like about them?",
      "What gift could you give a friend to show you care?",
      "How can you be a good friend like Jonathan?"
    ]
  }
});

STORIES.push({
  id: "abigail", part: "kings", icon: "🧺", sticker: "🕊️", short: "Abigail",
  title: "Wise Abigail Keeps the Peace", ref: "1 Samuel 25",
  blurb: "A rude husband, an angry David, and a wise woman who stopped a fight.",
  scenes: [
    { bg: "hills", it: [["🐑", 24, 72, .8, "bob"], ["🐑", 40, 74, .8, "bob", .3], ["🐑", 56, 72, .8, "bob", .6], ["🧔🏾", 78, 62, 1.3, "bob"]], t: "While David was hiding from Saul, his men protected the sheep of a rich man named Nabal. They kept the shepherds safe day and night." },
    { bg: "hills", it: [["🧔🏾", 64, 60, 1.4, "shake"], ["😤", 64, 34, .8, "shake"], ["👨🏾", 26, 64, 1.1, "bob"]], t: "When David politely asked Nabal for some food, Nabal was very rude: “Who is David? I won’t give him anything!”" },
    { bg: "dusk", it: [["👦🏾", 40, 62, 1.4, "walk"], ["⚔️", 60, 46, .9, "shake"], ["😠", 40, 34, .7, "shake"]], t: "David got very angry. He and his men took their swords and set off to punish Nabal. A big fight was coming!" },
    { bg: "hills", it: [["🧕🏾", 40, 62, 1.4, "walk"], ["🫏", 64, 66, 1.2, "walk", .3], ["🍞", 60, 46, .6, "bob"], ["🍇", 72, 44, .6, "bob", .3]], t: "Nabal’s wife, Abigail, heard what happened. She was wise and quick. She loaded donkeys with bread, raisins, fig cakes and meat, and hurried to meet David." },
    { bg: "hills", it: [["🧕🏾", 36, 66, 1.3, "bob"], ["👦🏾", 66, 62, 1.4, "bob"], ["💬", 36, 38, .8, "pulse"]], t: "Abigail bowed to David and said humbly: “Please forgive us. Don’t do something you will be sorry for later. {G} will take care of you.”" },
    { bg: "dawn", it: [["👦🏾", 60, 62, 1.4, "bob"], ["🧕🏾", 36, 62, 1.3, "bob"], ["🕊️", 50, 30, 1, "fly"]], t: "David said: “Thank you, Abigail! {G} sent you to stop me from doing wrong.” Her kind and wise words kept the peace." }
  ],
  lesson: "Kind, humble words can calm anger and keep the peace.",
  verse: ["A gentle answer turns away rage.", "Proverbs 15:1"],
  try: "If someone is upset today, answer them with gentle words.",
  game: {
    type: "pick", name: "Abigail’s Peace Gifts",
    prompt: "Help Abigail pack the donkeys! Pick the 5 good things she brought to make peace.",
    items: [["🍞", "Bread", true], ["🍇", "Raisins", true], ["🐑", "Sheep", true], ["🌾", "Roasted grain", true], ["💬", "Kind words", true], ["⚔️", "A sword", false, "No! Abigail came to make peace, not war."], ["😠", "Angry face", false, "Abigail was calm and humble."]],
    end: "Abigail’s gifts and gentle words stopped a fight. What a peacemaker!"
  },
  quiz: [
    ["Who was rude to David?", ["Nabal", "Jonathan", "Samuel"], 0],
    ["What did Abigail bring David?", ["Swords", "Food and gifts", "Nothing"], 1],
    ["What stopped David from doing something wrong?", ["A storm", "A lion", "Abigail’s wise and gentle words"], 2]
  ],
  study: {
    p: [
      "While fleeing from Saul, David and his men protected the flocks of Nabal, a wealthy man in Carmel. One of Nabal’s workers later said: “They were like a wall around us both night and day” (1 Samuel 25:16). At shearing time, a festive occasion, David respectfully asked for whatever provisions Nabal could spare.",
      "Nabal, whose name means “senseless,” insulted David’s messengers. David strapped on his sword with 400 men, vowing to wipe out Nabal’s household.",
      "A servant told Abigail, described as “discreet and beautiful.” Without telling her husband, she quickly loaded donkeys with 200 loaves, wine, five prepared sheep, roasted grain, raisin cakes and fig cakes. Meeting David, she bowed, took the blame on herself, and reminded him that {G} would make him king. She urged him not to burden his conscience with bloodguilt (1 Samuel 25:23-31).",
      "David blessed {G} and blessed her “sensibleness.” Ten days later {G} struck Nabal, and he died. David later married Abigail."
    ],
    life: [
      ["Peacemaking needs speed and wisdom", "Abigail acted quickly, prepared practical gifts, and chose her words carefully."],
      ["Humility defuses anger", "She did not argue about who was at fault; she sought peace. A humble apology can calm a storm."],
      ["Help others avoid regret", "Abigail reminded David of his future. Sometimes the kindest thing is to help a friend avoid a decision they’ll regret."]
    ],
    reflect: [
      "What qualities did Abigail show that we can imitate in family conflicts?",
      "How can we respond when someone near us is about to act in anger?",
      "Why did David see Abigail as sent by {G}?"
    ],
    together: [
      "What made David so angry?",
      "How did Abigail help?",
      "What gentle words can you say when someone is upset?"
    ]
  }
});

STORIES.push({
  id: "carmel", part: "kings", icon: "🔥", sticker: "🔥", short: "Mount Carmel",
  title: "Fire from Heaven on Mount Carmel", ref: "1 Kings 18",
  blurb: "Who is the true God? A contest on a mountain gives the answer!",
  scenes: [
    { bg: "hills", it: [["🧔🏾", 30, 62, 1.4, "bob"], ["👥", 66, 66, 1.4, "bob", .3], ["⛰️", 74, 36, 1.2, "float"]], t: "The people of Israel had started worshipping a false god called Baal. The prophet Elijah called everyone to Mount Carmel." },
    { bg: "hills", it: [["🧔🏾", 50, 60, 1.5, "bob"], ["❓", 50, 30, .9, "pulse"]], t: "Elijah said: “Choose today! If {G} is the true God, follow him. If Baal is, follow Baal. The God who answers with fire is the true God!”" },
    { bg: "hills", it: [["🙌🏾", 30, 62, 1, "jump"], ["🙌🏾", 50, 66, 1, "jump", .3], ["🙌🏾", 70, 62, 1, "jump", .6], ["🪵", 50, 80, 1, "float"], ["😴", 84, 32, .7, "float"]], t: "The prophets of Baal danced and shouted all day: “O Baal, answer us!” But nothing happened. No one answered." },
    { bg: "hills", it: [["🪨", 30, 72, .8, "pop"], ["🪨", 44, 74, .8, "pop", .2], ["🪨", 58, 72, .8, "pop", .4], ["🪵", 50, 62, 1, "float"], ["💧", 66, 46, .7, "bob"], ["💧", 76, 50, .6, "bob", .3]], t: "Then Elijah built an altar with twelve stones. He had the people pour water all over it three times, until even the ditch was full of water!" },
    { bg: "light", it: [["🔥", 50, 54, 2.4, "pulse"], ["🧔🏾", 20, 66, 1.1, "bob"], ["🙏🏾", 20, 40, .7, "pulse"]], t: "Elijah prayed a short prayer: “Answer me, {G}, so these people will know that you are the true God.” Fire came down from heaven and burned up everything, even the water!" },
    { bg: "dawn", it: [["🙇🏾", 30, 68, 1, "bob"], ["🙇🏾", 50, 70, 1, "bob", .3], ["🙇🏾", 70, 68, 1, "bob", .6], ["🌧️", 74, 26, 1, "float"]], t: "All the people bowed down and said: “{G} is the true God!” Soon after, the rain that had stopped for so long came again." }
  ],
  lesson: "There is only one true God, and he answers the prayers of those who love him.",
  verse: ["{G} is near to all those calling on him.", "Psalm 145:18"],
  try: "Say a short, sincere prayer like Elijah today. {G} is listening.",
  game: {
    type: "serve", name: "Build Elijah’s Altar", bg: "hills", n: 12, from: "🪨", gift: "💧",
    prompt: "Help Elijah! Tap each of the 12 stones to pour water on the altar.",
    end: "Then fire fell from heaven and burned it all up! {G} answered Elijah’s prayer."
  },
  quiz: [
    ["What false god were people worshipping?", ["Baal", "Dagon", "Zeus"], 0],
    ["What did Elijah pour on his altar?", ["Oil", "Sand", "Lots of water"], 2],
    ["How did {G} answer Elijah’s prayer?", ["With fire from heaven", "With snow", "He did not answer"], 0]
  ],
  study: {
    p: [
      "After three and a half years of drought, Elijah challenged King Ahab to gather all Israel and 450 prophets of Baal to Mount Carmel. To the people he said: “How long will you be limping between two opinions? If {G} is the true God, go follow him; but if Baal is, go follow him” (1 Kings 18:21).",
      "The test was simple: each side would prepare a bull on an altar without fire, and the God who answered by fire was the true God. From morning to noon the Baal prophets called out. Elijah mocked them: perhaps their god was busy or asleep. They cut themselves and raved until evening, “but there was no voice, and no one answering.”",
      "Elijah repaired {G}’s altar with twelve stones, one for each tribe, dug a trench, and had water poured over the offering three times. Then he prayed a brief, earnest prayer. Fire from {G} consumed the offering, the wood, the stones, the dust and the water in the trench (1 Kings 18:36-38).",
      "The people fell on their faces crying: “{G} is the true God!” Elijah then prayed persistently for rain, and a downpour ended the drought. James 5:17 reminds us that Elijah “was a man with feelings like ours,” yet his prayers were powerful."
    ],
    life: [
      ["Don’t limp between two opinions", "We cannot serve {G} halfway. Wholehearted choice brings peace."],
      ["Prayer, not performance", "Baal’s prophets shouted for hours; Elijah prayed a few sincere sentences. {G} values heartfelt prayer, not show."],
      ["Ordinary people, real faith", "Elijah had ordinary feelings, even fear, as the next chapter shows. {G} uses imperfect people who trust him."]
    ],
    reflect: [
      "In what ways can people today “limp between two opinions” about worship?",
      "What does Elijah’s short prayer teach about how {G} hears us?",
      "How does this account strengthen confidence that {G} is real and active?"
    ],
    together: [
      "Why did Elijah pour water on the altar?",
      "How do you think the people felt when they saw the fire?",
      "Let’s say a short prayer together, like Elijah."
    ]
  }
});

STORIES.push({
  id: "oiljars", part: "kings", icon: "🫒", sticker: "🏺", short: "Elisha & the Oil",
  title: "Elisha and the Never-Ending Oil", ref: "2 Kings 4:1-7",
  blurb: "Borrow every jar you can find, and watch {G} fill them all!",
  scenes: [
    { bg: "city", it: [["🧕🏾", 40, 62, 1.4, "shake"], ["👦🏾", 62, 68, 1, "bob"], ["👦🏾", 76, 68, 1, "bob", .3], ["😢", 40, 34, .7, "float"]], t: "A widow whose husband had loved {G} came crying to the prophet Elisha. She owed money, and the man she owed wanted to take her two sons as slaves!" },
    { bg: "city", it: [["🧔🏾", 30, 62, 1.4, "bob"], ["🧕🏾", 62, 62, 1.3, "bob"], ["🫒", 62, 40, .7, "pulse"]], t: "Elisha asked: “What do you have in your house?” She said: “Nothing, except one small jar of oil.”" },
    { bg: "city", it: [["👦🏾", 30, 64, 1.1, "walk"], ["🏺", 46, 72, .8, "pop"], ["🏺", 58, 74, .8, "pop", .3], ["🏺", 70, 72, .8, "pop", .6], ["👦🏾", 84, 64, 1.1, "walkl"]], t: "Elisha said: “Go and borrow empty jars from all your neighbours. Not just a few!” Her sons ran from house to house, collecting jars." },
    { bg: "nightcity", it: [["🧕🏾", 30, 62, 1.3, "bob"], ["🫒", 46, 50, .7, "bob"], ["🏺", 60, 70, .8, "glow"], ["🏺", 74, 70, .8, "glow", .3], ["🏺", 88, 70, .8, "glow", .6]], t: "Then she shut the door and began to pour her little bit of oil into the empty jars. It kept on flowing! Jar after jar was filled." },
    { bg: "nightcity", it: [["🏺", 20, 70, .8, "glow"], ["🏺", 36, 70, .8, "glow"], ["🏺", 52, 70, .8, "glow"], ["🏺", 68, 70, .8, "glow"], ["👦🏾", 84, 62, 1, "shake"]], t: "“Bring me another jar,” she said. Her son answered: “There are no more!” And then the oil stopped." },
    { bg: "dawn", it: [["🧕🏾", 36, 62, 1.3, "jump"], ["🪙", 60, 46, .7, "pop"], ["🪙", 70, 50, .7, "pop", .3], ["👦🏾", 72, 68, 1, "jump"], ["❤️", 50, 30, .7, "pulse"]], t: "Elisha told her: “Sell the oil and pay what you owe. Then you and your sons can live on the rest.” {G} took care of her family!" }
  ],
  lesson: "{G} cares for families in need, and he can do a lot with a little.",
  verse: ["Throw all your anxiety on him, because he cares for you.", "1 Peter 5:7"],
  try: "Help someone in your family who is worried. Tell them {G} cares.",
  game: {
    type: "catch", name: "Fill the Jars", bg: "nightcity", good: "🫒", n: 14,
    prompt: "The oil keeps flowing! Catch 14 drops of oil to fill the jars.",
    end: "Every jar is full! {G} gave the widow more than enough."
  },
  quiz: [
    ["What did the widow have in her house?", ["A little jar of oil", "A bag of gold", "Lots of bread"], 0],
    ["What did Elisha tell her to borrow?", ["Money", "Empty jars", "A donkey"], 1],
    ["When did the oil stop flowing?", ["After one jar", "Never", "When there were no more empty jars"], 2]
  ],
  study: {
    p: [
      "The widow of one of “the sons of the prophets” came to Elisha in distress. Her husband had feared {G}, but now a creditor was coming to take her two children as slaves to pay his debt (2 Kings 4:1).",
      "Elisha asked what she had. Only a small jar of oil. He told her to borrow vessels from all her neighbours, “not just a few,” then shut the door behind her and her sons and pour oil into all of them.",
      "The oil flowed until every vessel was full. When she asked for another, her son said there were none left, and the oil stopped. The miracle was measured by her faith and effort in collecting jars.",
      "Elisha instructed her to sell the oil, pay her debt, and live on the remainder with her sons (2 Kings 4:7). {G}, who calls himself “a father of fatherless children and a protector of widows” (Psalm 68:5), provided for her family."
    ],
    life: [
      ["Start with what you have", "Elisha did not begin with what she lacked. {G} often blesses the little we offer."],
      ["Effort shows faith", "Borrowing many jars took work and trust. Faith acts on {G}’s word."],
      ["{G} sees the vulnerable", "This family was at risk of losing everything. {G} notices widows, orphans and the poor, and we can too."]
    ],
    reflect: [
      "Why do you think the oil stopped exactly when the jars ran out?",
      "What “small jar” do you have that {G} could use?",
      "How can our family support widows or single parents around us?"
    ],
    together: [
      "How many jars do you think the sons collected?",
      "What would you do if you were one of the sons?",
      "Who can we help this week?"
    ]
  }
});
