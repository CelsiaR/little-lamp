/* Stories 26–35: Babel, Burning bush, Gideon, Elijah & the widow, Fiery furnace, Josiah, Zacchaeus, Ten lepers, Widow's coins, Jesus welcomes children */
STORIES.push({
  id: "babel", part: "beginning", icon: "🗼", sticker: "🧱", short: "Tower of Babel",
  title: "The Tower of Babel", ref: "Genesis 11:1-9",
  blurb: "A proud tower, a big mix-up, and many new languages!",
  scenes: [
    { bg: "desert", it: [["👨🏾", 26, 64, 1.2, "bob"], ["👩🏾", 46, 66, 1.2, "bob", .3], ["👳🏾", 66, 64, 1.2, "bob", .6], ["💬", 46, 36, .8, "pulse"]], t: "After the flood, Noah’s family grew bigger and bigger. Everyone on earth spoke the same language." },
    { bg: "desert", it: [["🧱", 30, 70, .8, "pop"], ["🧱", 42, 70, .8, "pop", .3], ["🧱", 36, 58, .8, "pop", .6], ["🔥", 70, 66, .9, "pulse"], ["👨🏾", 82, 62, 1, "bob"]], t: "{G} had told people to spread out and fill the earth. But some proud people said: “Let’s stay together and build a big city!” They baked lots of bricks." },
    { bg: "desert", it: [["🗼", 50, 46, 2.4, "grow"], ["👨🏾", 18, 70, 1, "bob"], ["👳🏾", 82, 70, 1, "bob", .4], ["☁️", 70, 22, .8, "float"]], t: "“Let’s build a tower so tall that it reaches the sky! Then everyone will think we are great!” They were thinking about themselves, not about {G}." },
    { bg: "desert", it: [["🗼", 50, 46, 2.2, "float"], ["❓", 26, 40, .8, "shake"], ["❗", 74, 38, .8, "shake", .3], ["😕", 30, 66, 1, "shake"], ["😵", 70, 66, 1, "shake", .4]], t: "{G} was not pleased. So he mixed up their language. Suddenly people could not understand each other! “What did you say?” “Huh?”" },
    { bg: "dusk", it: [["🗼", 50, 48, 1.8, "float"], ["👨🏾", 16, 70, 1, "walkl"], ["👩🏾", 84, 70, 1, "walk", .3], ["👳🏾", 30, 80, .8, "walkl", .5]], t: "They could not work together anymore, so they stopped building. Families who spoke the same language moved away together." },
    { bg: "garden", it: [["🌍", 50, 44, 1.8, "spin"], ["💬", 24, 30, .7, "float"], ["💬", 76, 28, .7, "float", .5], ["❤️", 50, 72, .7, "pulse"]], t: "That is how people spread over the earth, speaking many languages. The city was called Babel. {G} wants us to be humble, not proud." }
  ],
  lesson: "{G} loves humble people. We should want to make {G}’s name great, not our own.",
  verse: ["{G} opposes the proud, but he gives kindness to the humble.", "James 4:6"],
  try: "When you do something well, say: “Thank you, {G}, for helping me.”",
  game: {
    type: "serve", name: "So Many Languages", bg: "desert", n: 10, from: ["👨🏾", "👩🏾", "👳🏾", "🧕🏾", "👦🏾", "👧🏾"], gift: "💬",
    prompt: "{G} gave the people new languages! Tap each person to hear them speak.",
    end: "Now people speak many languages all over the earth! In every language, we can praise {G}."
  },
  quiz: [
    ["What did the proud people want to build?", ["A big boat", "A very tall tower", "A temple"], 1],
    ["What did {G} do to stop them?", ["He mixed up their language", "He sent rain", "He sent lions"], 0],
    ["What does {G} want us to be?", ["Proud", "Famous", "Humble"], 2]
  ],
  study: {
    p: [
      "After the flood, {G} told Noah’s sons to “fill the earth” (Genesis 9:1). Yet in the land of Shinar, people united behind a different plan: “Come! Let us build a city for ourselves and a tower with its top in the heavens, and let us make a celebrated name for ourselves, so that we will not be scattered” (Genesis 11:4). Genesis 10 links Babel with Nimrod, a mighty hunter “in opposition to {G}.”",
      "Their project was not about architecture; it was about pride and independence from {G}. They used baked bricks and bitumen, the building materials of the Mesopotamian plain, to make a monument to themselves.",
      "{G} confused their language. Unable to understand one another, they abandoned the city and were scattered. The place was named Babel, meaning “confusion.” Language groups became the beginnings of the nations listed in Genesis 10.",
      "The account explains the origin of the world’s many languages and shows that human plans built on pride will not last. Centuries later, {G} would gather people of all languages into one united worship (Zephaniah 3:9; Revelation 7:9)."
    ],
    life: [
      ["Humility over fame", "Wanting to be noticed is natural, but making a “name for ourselves” can push {G} aside. Give credit to him."],
      ["Obey even when together", "A whole crowd agreed on something wrong. Being in the majority does not make a choice right."],
      ["Respect every language", "Our world’s many languages and cultures are part of human history; {G} welcomes people from all of them."]
    ],
    reflect: [
      "What modern “towers” do people build to make a name for themselves?",
      "How can we use our talents to honour {G} rather than ourselves?",
      "How does the unity of {G}’s worshippers today, across languages, reverse what happened at Babel?"
    ],
    together: [
      "How would you feel if suddenly nobody understood you?",
      "Can you say “thank you” in another language?",
      "What does it mean to be humble?"
    ]
  }
});

STORIES.push({
  id: "bush", part: "people", icon: "🔥", sticker: "🔥", short: "Burning Bush",
  title: "Moses and the Burning Bush", ref: "Exodus 3 and 4",
  blurb: "A bush on fire that does not burn up, and a big job for Moses.",
  scenes: [
    { bg: "hills", it: [["👴🏾", 40, 62, 1.4, "walk"], ["🐑", 62, 72, .8, "bob"], ["🐑", 76, 74, .8, "bob", .4], ["⛰️", 80, 38, 1.4, "float"]], t: "Moses grew up and left Egypt. For forty years he lived far away and took care of sheep for his father-in-law, Jethro." },
    { bg: "hills", it: [["🌿", 60, 60, 1.6, "sway"], ["🔥", 60, 48, 1.3, "pulse"], ["👴🏾", 26, 64, 1.2, "bob"], ["❓", 26, 40, .6, "float"]], t: "One day near Mount Horeb, Moses saw something amazing: a bush was on fire, but it did not burn up! “I must go and see this,” he said." },
    { bg: "light", it: [["🔥", 60, 48, 1.4, "pulse"], ["🌿", 60, 62, 1.4, "sway"], ["👴🏾", 28, 64, 1.2, "bob"], ["🩴", 28, 82, .6, "pop"]], t: "{G} called from the bush: “Moses! Take off your sandals, because you are standing on holy ground.” Moses covered his face." },
    { bg: "light", it: [["🔥", 66, 46, 1.2, "pulse"], ["👴🏾", 34, 62, 1.4, "bob"], ["🧱", 74, 72, .8, "float"], ["😟", 74, 60, .7, "float"]], t: "{G} said: “I have seen how my people suffer in Egypt. I am sending you to lead them out.” But Moses said: “Who am I to go?”" },
    { bg: "hills", it: [["👴🏾", 30, 62, 1.3, "bob"], ["🐍", 62, 72, 1, "sway"], ["✨", 62, 46, .8, "twinkle"]], t: "{G} promised: “I will be with you.” He even turned Moses’ staff into a snake and back again, to show Moses his power." },
    { bg: "desert", it: [["👴🏾", 36, 62, 1.3, "walk"], ["🧔🏾", 56, 62, 1.3, "walk", .3], ["🧱", 84, 64, .9, "float"], ["💪🏾", 46, 36, .8, "pulse"]], t: "Moses was still worried about speaking, so {G} sent his brother Aaron to help him. Together they went back to Egypt." }
  ],
  lesson: "When {G} gives us a job to do, he also gives us the help we need.",
  verse: ["I will be with you.", "Exodus 3:12"],
  try: "When something feels too hard, remember: {G} is with you. Ask him for help.",
  game: {
    type: "find", name: "Find the Burning Bush", bg: "hills", cells: 12,
    prompt: "Help Moses find the bush that is on fire but does not burn up!", hint: "Tap the bushes and rocks to look.",
    covers: ["🌿", "🌵", "🪨", "🌳"],
    targets: [["🔥", "The bush is on fire, but it does not burn up!"]],
    extras: ["🐑", "🦎", "🐐", "🦋"],
    end: "You found it! {G} spoke to Moses from the burning bush."
  },
  quiz: [
    ["What was strange about the bush?", ["It was blue", "It was on fire but did not burn up", "It could sing"], 1],
    ["Why did Moses take off his sandals?", ["He was standing on holy ground", "His feet were hot", "He wanted to run"], 0],
    ["Who did {G} send to help Moses?", ["Joseph", "Noah", "His brother Aaron"], 2]
  ],
  study: {
    p: [
      "At 40, Moses fled Egypt after taking his people’s side. For the next 40 years he lived as a shepherd in Midian, married Zipporah, and tended the flocks of his father-in-law Jethro (Exodus 2:15-22; Acts 7:23, 29, 30). The former prince of Egypt learned patience and humility in the wilderness.",
      "Near Horeb, “the mountain of the true God,” he saw a thornbush burning without being consumed. An angel represented {G} there. {G} told Moses to remove his sandals, for the ground was holy, and said: “I have certainly seen the affliction of my people… I will send you to Pharaoh” (Exodus 3:7, 10).",
      "Moses raised objection after objection: Who am I? What is your name? What if they do not believe me? I am slow of speech. {G} patiently answered each one. He promised, “I will be with you,” revealed his name and its meaning, gave Moses miraculous signs, and assigned Aaron as his spokesman.",
      "The man who once tried to free Israel in his own strength now went in {G}’s strength. Hebrews 11:27 says he “continued steadfast as seeing the One who is invisible.”"
    ],
    life: [
      ["Feeling not good enough", "Moses felt unqualified. {G} does not choose people because they are perfect but because they are willing; he supplies what is lacking."],
      ["Quiet years are useful", "Forty years with sheep prepared Moses to shepherd a nation. Ordinary seasons of life can be training."],
      ["Accept help", "{G} gave Moses a partner. Working with others is not weakness; it is wisdom."]
    ],
    reflect: [
      "Which of Moses’ objections sounds most like your own worries?",
      "How did {G} show patience with Moses? What does that teach you about him?",
      "Who is an “Aaron” in your life who helps you serve {G}?"
    ],
    together: [
      "What would you think if you saw a bush on fire that did not burn?",
      "What is something you feel too small to do?",
      "How can {G} help you be brave like Moses?"
    ]
  }
});

STORIES.push({
  id: "gideon", part: "people", icon: "📯", sticker: "🏺", short: "Gideon",
  title: "Gideon’s 300", ref: "Judges 6 and 7",
  blurb: "Horns, jars and torches: a small army and a big God!",
  scenes: [
    { bg: "field", it: [["🧔🏾", 40, 64, 1.4, "bob"], ["🌾", 64, 72, 1, "sway"], ["😟", 40, 38, .7, "float"], ["🐪", 86, 54, .9, "walk"]], t: "Enemies called the Midianites kept stealing Israel’s food. Gideon was hiding, quietly beating out his wheat so they would not find it." },
    { bg: "light", it: [["✨", 66, 40, 1.4, "glow"], ["🧔🏾", 36, 62, 1.4, "bob"], ["❓", 36, 36, .6, "float"]], t: "An angel came and said: “{G} is with you, you mighty warrior! Go and save Israel.” Gideon said: “But I am the least important one in my family!”" },
    { bg: "river", it: [["👨🏾", 20, 66, 1, "bob"], ["👳🏾", 36, 68, 1, "bob", .3], ["🧔🏾", 52, 66, 1, "bob", .6], ["💧", 70, 76, .7, "bob"], ["⬇️", 50, 36, .7, "float"]], t: "Gideon gathered 32,000 soldiers. But {G} said: “Too many! People might think they won by themselves.” {G} sent soldiers home until only 300 were left." },
    { bg: "night", it: [["📯", 26, 54, .9, "jump"], ["🏺", 50, 62, 1, "bob"], ["🔥", 50, 48, .7, "pulse"], ["📯", 74, 54, .9, "jump", .4]], t: "{G} gave them a plan. Each man got a horn and a big empty jar with a torch hidden inside. At night they surrounded the enemy camp." },
    { bg: "night", it: [["🔥", 20, 50, .9, "pulse"], ["🔥", 50, 44, .9, "pulse", .3], ["🔥", 80, 50, .9, "pulse", .6], ["📯", 34, 66, .9, "shake"], ["📯", 66, 66, .9, "shake", .3], ["🗣️", 50, 26, .8, "pulse"]], t: "Then they blew their horns, smashed their jars, held up their torches, and shouted: “For {G} and for Gideon!”" },
    { bg: "dawn", it: [["🧔🏾", 40, 62, 1.4, "jump"], ["🙌🏾", 64, 56, 1, "jump", .3], ["✨", 52, 30, .8, "twinkle"]], t: "The enemy soldiers were so confused that they ran away! Israel was free. Everyone knew that {G} had won the battle." }
  ],
  lesson: "{G}’s power is what matters, not how big or how many we are.",
  verse: ["Not by an army, nor by power, but by my spirit, says {G}.", "Zechariah 4:6"],
  try: "Before a test or a hard job, pray and trust {G} to help you.",
  game: {
    type: "pick", name: "Gideon’s Gear",
    prompt: "Get Gideon’s soldiers ready! Pick the 3 things {G} told them to carry.",
    items: [["📯", "Horn", true], ["🏺", "Empty jar", true], ["🔥", "Torch", true], ["🛡️", "Big shield", false, "Not this time! {G} had a different plan."], ["🐎", "War horse", false, "They went on foot, quietly in the night."], ["🏹", "Bow and arrows", false, "{G} fought for them. They did not need these."]],
    end: "Horns, jars and torches! With {G}, 300 was more than enough."
  },
  quiz: [
    ["How many soldiers did Gideon have at the end?", ["300", "32,000", "10"], 0],
    ["What was hidden inside the jars?", ["Water", "Bread", "Torches"], 2],
    ["Who really won the battle?", ["The Midianites", "{G}", "The horses"], 1]
  ],
  study: {
    p: [
      "For seven years the Midianites and their allies swept into Israel at harvest “as numerous as locusts,” stripping the land. When the angel found Gideon, he was threshing wheat secretly in a winepress. Greeted as a “mighty warrior,” Gideon responded with honest doubts and called his family “the least” in his tribe (Judges 6:12-15).",
      "Gideon first obeyed by tearing down his father’s altar to Baal, then asked {G} for reassurance with the fleece tests. {G} kindly gave the signs.",
      "Gideon mustered 32,000 men. {G} said it was too many, “lest Israel boast… ‘My own hand saved me.’” The fearful went home, leaving 10,000. At the water, only the 300 who lapped water from their hands were kept (Judges 7:2-7).",
      "At night the 300 surrounded the camp in three groups, each man with a horn and a large empty jar with a torch inside. At the signal they blew the horns, shattered the jars, raised the torches, and shouted, “The sword of {G} and of Gideon!” Panic swept the enemy camp, and they turned on one another and fled."
    ],
    life: [
      ["{G} uses the humble", "Gideon saw himself as small. {G} saw what he could become with divine help."],
      ["Credit goes to {G}", "{G} reduced the army so no one could boast. When things go well, remember who made it possible."],
      ["Obedience before victory", "Gideon’s first assignment was at home, removing false worship. Faithfulness in small things comes first."]
    ],
    reflect: [
      "Why do you think {G} was patient with Gideon’s requests for signs?",
      "In what situations are we tempted to trust in “numbers” such as money, popularity or ability?",
      "How can we keep giving {G} the credit when we succeed?"
    ],
    together: [
      "How do you think the 300 felt when the others went home?",
      "Why did {G} want only a small army?",
      "Let’s make a quiet “army march” and then shout together: “Thank you, {G}!”"
    ]
  }
});

STORIES.push({
  id: "widow", part: "kings", icon: "🏺", sticker: "🫓", short: "Elijah & the Widow",
  title: "Elijah and the Kind Widow", ref: "1 Kings 17",
  blurb: "A little flour, a little oil, and a big surprise every day.",
  scenes: [
    { bg: "desert", it: [["🧔🏾", 40, 62, 1.4, "bob"], ["☀️", 76, 24, 1, "pulse"], ["🌵", 80, 66, 1, "sway"]], t: "There was a long time with no rain. The land was dry, and people were hungry. But {G} took care of his prophet Elijah." },
    { bg: "river", it: [["🧔🏾", 30, 62, 1.3, "bob"], ["🐦‍⬛", 56, 32, .9, "fly"], ["🐦‍⬛", 76, 26, .8, "fly", .5], ["🍞", 56, 48, .6, "float"]], t: "First, {G} sent ravens to bring Elijah bread and meat every morning and evening. He drank water from a little stream." },
    { bg: "city", it: [["🧔🏾", 26, 62, 1.3, "bob"], ["🧕🏾", 58, 62, 1.3, "bob", .3], ["👦🏾", 76, 68, .9, "bob", .5], ["🪵", 50, 78, .7, "float"]], t: "When the stream dried up, {G} sent Elijah to a town called Zarephath. There he met a poor widow gathering sticks." },
    { bg: "city", it: [["🧕🏾", 40, 62, 1.4, "bob"], ["🏺", 64, 70, .8, "float"], ["🫒", 76, 70, .6, "float"], ["😢", 40, 36, .6, "float"]], t: "Elijah asked her for some bread. She said: “I only have a handful of flour and a little oil. I was going to make one last meal for my son and me.”" },
    { bg: "city", it: [["🧔🏾", 30, 62, 1.3, "bob"], ["🧕🏾", 58, 62, 1.3, "bob"], ["🫓", 58, 40, .7, "pop"], ["💛", 44, 32, .6, "pulse"]], t: "Elijah said: “Do not be afraid. Make me a little bread first. {G} says your flour and oil will not run out until the rain comes.”" },
    { bg: "dawn", it: [["🏺", 32, 66, 1, "glow"], ["🫒", 46, 68, .8, "glow", .3], ["🫓", 64, 60, .8, "pop"], ["👦🏾", 80, 64, 1, "jump"], ["✨", 40, 40, .7, "twinkle"]], t: "She trusted {G} and shared. And every single day there was still flour in the jar and oil in the jug! {G} took care of her family." }
  ],
  lesson: "When we put {G} first and share, he takes care of us.",
  verse: ["Keep on seeking first the Kingdom, and all these other things will be added to you.", "Matthew 6:33"],
  try: "Share something you like with someone today, even if it is a little.",
  game: {
    type: "serve", name: "Bread Every Day", bg: "city", n: 12, from: "🏺", gift: "🫓",
    prompt: "Every day the flour and oil were still there! Tap each jar to bake bread.",
    end: "Day after day there was bread! {G} kept his promise to the kind widow."
  },
  quiz: [
    ["Who brought food to Elijah at the stream?", ["Ravens", "Lions", "Fish"], 0],
    ["What did the widow have left?", ["Lots of rice", "A little flour and oil", "Nothing at all"], 1],
    ["What happened after she shared with Elijah?", ["Her flour ran out", "She moved away", "The flour and oil did not run out"], 2]
  ],
  study: {
    p: [
      "Elijah announced to wicked King Ahab that there would be no dew or rain except at his word, a drought that lasted about three and a half years (1 Kings 17:1; James 5:17). {G} then hid Elijah by the valley of Cherith, where ravens brought him bread and meat morning and evening.",
      "When the stream dried up, {G} sent him to Zarephath, a town in Sidon, the homeland of Ahab’s Baal-worshipping wife Jezebel. There Elijah met a widow gathering sticks. She had only a handful of flour and a little oil and was preparing a final meal for herself and her son before they died (1 Kings 17:12).",
      "Elijah’s request seems bold: make me a small round cake first. But it came with {G}’s promise: the flour and oil would not run out until the rain. In faith she obeyed, and the supply never failed.",
      "Later, when her son died, Elijah prayed and {G} brought the boy back to life, the first resurrection recorded in the Bible. The widow said: “Now I know that you are a man of God and that the word of {G} in your mouth is true” (1 Kings 17:24). Jesus mentioned her as a foreigner who was blessed for her faith (Luke 4:25, 26)."
    ],
    life: [
      ["Generosity in scarcity", "She gave when she had almost nothing. Generosity is measured by the heart, not the amount."],
      ["{G} provides day by day", "The jar did not suddenly overflow; there was always just enough. Trust grows one day at a time."],
      ["Faith outside our circle", "{G} blessed a non-Israelite widow. Faith and kindness are found in people of every background."]
    ],
    reflect: [
      "What would make it hard to give away part of your last meal?",
      "How has {G} provided for your family “one day at a time”?",
      "How does Matthew 6:33 apply to decisions about money and time?"
    ],
    together: [
      "What do you think the widow felt when she saw the flour was still there?",
      "What can you share this week?",
      "Let’s thank {G} for our food today."
    ]
  }
});

STORIES.push({
  id: "furnace", part: "kings", icon: "🔥", sticker: "🔥", short: "Fiery Furnace",
  title: "Three Brave Friends", ref: "Daniel 3",
  blurb: "Three friends who would not bow, and a fire that could not hurt them.",
  scenes: [
    { bg: "desert", it: [["@statue", 50, 44, 2.6, "float"], ["🤴🏾", 18, 66, 1.2, "bob"], ["🎺", 80, 60, .8, "jump"], ["🎶", 70, 30, .7, "float"]], t: "King Nebuchadnezzar made a giant golden statue. He said: “When the music plays, everyone must bow down to my statue!”" },
    { bg: "desert", it: [["🙇🏾", 20, 70, .9, "bob"], ["🙇🏾", 34, 72, .9, "bob", .2], ["👦🏾", 56, 64, 1.1, "bob"], ["👦🏾", 70, 64, 1.1, "bob", .3], ["👦🏾", 84, 64, 1.1, "bob", .6]], t: "The music played, and everyone bowed down. But three young friends, Shadrach, Meshach and Abednego, kept standing. They worshipped only {G}." },
    { bg: "palace", it: [["🤴🏾", 50, 56, 1.6, "shake"], ["😠", 50, 30, .8, "shake"], ["🔥", 82, 70, 1, "pulse"]], t: "The king was very angry. “Bow down, or you will be thrown into the burning furnace!” They answered: “Our God can save us. But even if he does not, we will not bow down.”" },
    { bg: "dusk", it: [["🔥", 30, 60, 1.4, "pulse"], ["🔥", 50, 54, 1.6, "pulse", .2], ["🔥", 70, 60, 1.4, "pulse", .4], ["🤴🏾", 88, 70, 1, "shake"]], t: "The king made the furnace seven times hotter, and the three friends were thrown in." },
    { bg: "dusk", it: [["🔥", 50, 56, 2.2, "pulse"], ["👦🏾", 34, 60, .9, "walk"], ["👦🏾", 48, 62, .9, "walk", .3], ["👦🏾", 62, 60, .9, "walk", .6], ["✨", 74, 52, 1, "glow"], ["😮", 88, 34, .8, "bob"]], t: "Then the king looked and said: “I see four men walking around in the fire, and they are not hurt! The fourth one looks like an angel!”" },
    { bg: "dawn", it: [["👦🏾", 34, 62, 1.2, "jump"], ["👦🏾", 50, 62, 1.2, "jump", .3], ["👦🏾", 66, 62, 1.2, "jump", .6], ["🤴🏾", 84, 64, 1.2, "bob"], ["🙌🏾", 50, 34, .8, "pulse"]], t: "The three friends walked out. Not one hair was burned, and they did not even smell like smoke! The king praised their God, who saves his servants." }
  ],
  lesson: "We worship only {G}, even when everyone else does something different.",
  verse: ["You must worship {G}, and to him alone you must render sacred service.", "Matthew 4:10"],
  try: "If friends want you to do something wrong, be brave and kindly say “No.”",
  game: {
    type: "choose", name: "Stand Strong", bg: "desert",
    prompt: "Be brave like the three friends!",
    rounds: [
      ["@statue", "The music plays and everyone bows to the statue. What do the three friends do?", [["Bow down so nobody is angry", false, "They loved {G} too much to do that."], ["Keep standing and worship only {G}", true, "Yes! They were loyal to {G}."]]],
      ["🤴🏾", "The angry king gives them one more chance. How do they answer?", [["“Our God can save us, but even if not, we will not bow.”", true, "Respectful, and very brave!"], ["They shout rude words at the king", false, "They stayed respectful, even to an angry king."]]],
      ["👫🏾", "Your friends say: “Let’s copy the answers. Everyone is doing it.” What can you do?", [["Kindly say no, and do your own work", true, "That is standing strong like Shadrach, Meshach and Abednego!"], ["Copy too, so you fit in", false, "Think again. {G} is happy when we are honest."]]]
    ],
    end: "You stood strong! {G} is with those who stay loyal to him."
  },
  quiz: [
    ["What did the king want everyone to do?", ["Sing a song", "Bow down to a golden statue", "Build a tower"], 1],
    ["How many people did the king see walking in the fire?", ["Four", "Two", "Three"], 0],
    ["What happened to the three friends?", ["They got burned", "They ran away", "They came out safe, without even smelling of smoke"], 2]
  ],
  study: {
    p: [
      "King Nebuchadnezzar set up a gold image about 27 metres tall on the plain of Dura and summoned all his officials. At the sound of the music, everyone was to bow down; anyone refusing would be thrown into a burning fiery furnace (Daniel 3:1-6).",
      "Shadrach, Meshach and Abednego, Daniel’s Hebrew companions, refused. Brought before the furious king, they did not argue or insult him. They said: “Our God whom we serve is able to rescue us… But even if he does not, let it be known to you, O king, that we will not serve your gods” (Daniel 3:17, 18). Their loyalty did not depend on being rescued.",
      "The furnace was heated seven times hotter; the soldiers who threw them in were killed by the flames. Yet the king saw four men walking unbound in the fire, the fourth looking “like a son of the gods,” an angel.",
      "They emerged with not a hair singed, their clothes unchanged, and no smell of fire. Nebuchadnezzar praised their God, who “sent his angel and rescued his servants” because they would not worship any god except their own."
    ],
    life: [
      ["“Even if not”", "Their faith did not depend on a guaranteed outcome. Loyalty to {G} is not a deal; it is love."],
      ["Respectful firmness", "They were firm without being rude. We can stand for our beliefs calmly and respectfully."],
      ["Peer pressure is real", "A whole crowd bowed. Choosing right when everyone else does wrong takes courage that {G} provides."]
    ],
    reflect: [
      "Why is “even if he does not” such a powerful statement of faith?",
      "What pressures do young people face today to “bow” to things that dishonour {G}?",
      "How can families prepare children in advance to say no respectfully?"
    ],
    together: [
      "How do you think the three friends felt when everyone else bowed?",
      "What could you say if friends ask you to do something wrong?",
      "Who are the friends who help you do what is right?"
    ]
  }
});

STORIES.push({
  id: "josiah", part: "kings", icon: "📜", sticker: "👑", short: "Boy King Josiah",
  title: "Josiah, the Boy King", ref: "2 Kings 22 and 23; 2 Chronicles 34",
  blurb: "An eight-year-old king who loved {G} and found a lost book.",
  scenes: [
    { bg: "palace", it: [["🤴🏾", 50, 60, 1.2, "jump"], ["👑", 50, 36, .8, "float"], ["🎉", 24, 30, .7, "pulse"]], t: "Josiah became king of Judah when he was only eight years old! Many kings before him had done bad things, but Josiah wanted to please {G}." },
    { bg: "temple", it: [["🤴🏾", 50, 60, 1.3, "bob"], ["🙏🏾", 50, 34, .8, "pulse"], ["✨", 74, 40, .6, "twinkle"]], t: "When he was a teenager, Josiah began to search for {G} with all his heart." },
    { bg: "city", it: [["🤴🏾", 30, 62, 1.3, "bob"], ["🔨", 56, 54, .8, "rock"], ["@statue", 76, 62, 1.2, "fall"]], t: "He cleaned the land of false gods and idols. He wanted everyone to worship only the true God." },
    { bg: "temple", it: [["🔨", 30, 50, .8, "rock"], ["🧱", 50, 70, .8, "pop"], ["🧹", 70, 60, .8, "sway"], ["👨🏾", 20, 68, 1, "bob"], ["👳🏾", 82, 70, 1, "bob", .4]], t: "Then Josiah had workers repair {G}’s temple. While they worked, the high priest found something special: a book of {G}’s law, written long ago by Moses!" },
    { bg: "palace", it: [["📜", 50, 44, 1.4, "glow"], ["🤴🏾", 30, 64, 1.3, "shake"], ["😢", 30, 36, .6, "float"]], t: "The book was read to King Josiah. He was very sad, because the people had not been obeying {G}’s law for a long time." },
    { bg: "temple", it: [["🤴🏾", 50, 56, 1.4, "bob"], ["📜", 50, 30, .8, "float"], ["👨🏾", 20, 70, .9, "bob"], ["👩🏾", 36, 72, .9, "bob", .3], ["👦🏾", 66, 72, .8, "bob", .5], ["🧕🏾", 82, 70, .9, "bob", .2]], t: "Josiah read {G}’s law to all the people, and they promised to obey it. Josiah served {G} faithfully for the rest of his life." }
  ],
  lesson: "Young people can love {G} and his Word with all their heart.",
  verse: ["Remember your Grand Creator in the days of your youth.", "Ecclesiastes 12:1"],
  try: "Read or listen to one Bible verse today and tell someone what it means.",
  game: {
    type: "match", name: "King Josiah’s Memory Game",
    prompt: "Find the matching pairs from Josiah’s story!",
    items: ["👑", "📜", "🔨", "🧹", "🙏🏾", "🧱"],
    end: "Well done! Josiah loved {G}’s Word, and so can you."
  },
  quiz: [
    ["How old was Josiah when he became king?", ["8", "30", "80"], 0],
    ["What was found in the temple?", ["A golden crown", "A treasure chest", "A book of {G}’s law"], 2],
    ["What did Josiah do after he heard {G}’s law?", ["He hid the book", "He read it to all the people", "He forgot about it"], 1]
  ],
  study: {
    p: [
      "Josiah’s grandfather Manasseh and father Amon had filled Judah with idolatry. Josiah became king at eight after his father’s assassination. In the eighth year of his reign, at about 16, “while he was still a boy, he started to search for the God of David his forefather” (2 Chronicles 34:3).",
      "At about 20 he began a vigorous campaign to cleanse Judah and Jerusalem of high places, sacred poles and idols. At 26 he ordered repairs to the temple, which had been neglected for years.",
      "During the work, High Priest Hilkiah found “the book of the law of {G} given through Moses.” When it was read, Josiah ripped his garments in grief, realising how far the nation had strayed. He sent to the prophetess Huldah to inquire of {G} (2 Kings 22:8-20).",
      "Josiah gathered all the people, read the book to them, and made a covenant to obey it. He then held a Passover unlike any since the days of Samuel. 2 Kings 23:25 says there was no king like him who returned to {G} with all his heart, soul and strength."
    ],
    life: [
      ["Your background does not decide your future", "Josiah came from a family of bad examples, yet chose {G}. Young ones can make their own good choices."],
      ["Let the Word move you", "Josiah did not just hear the law; it changed him. Bible reading should touch the heart and lead to action."],
      ["Start young", "Josiah’s search began as a teenager. The earlier we build a friendship with {G}, the stronger it grows."]
    ],
    reflect: [
      "What helped Josiah choose differently from his father and grandfather?",
      "When did a Bible passage last move you to make a change?",
      "How can we help young ones in our family love reading {G}’s Word?"
    ],
    together: [
      "Would you like to be a king or queen at eight years old? What would you do?",
      "Why was Josiah sad when he heard the book?",
      "What is your favourite Bible verse?"
    ]
  }
});

STORIES.push({
  id: "zacchaeus", part: "jesus", icon: "🌳", sticker: "🪙", short: "Zacchaeus",
  title: "Zacchaeus Climbs a Tree", ref: "Luke 19:1-10",
  blurb: "A short man, a tall tree, and a heart that changed.",
  scenes: [
    { bg: "city", it: [["🧔🏾", 50, 64, 1, "bob"], ["💰", 70, 66, .8, "float"], ["🪙", 30, 70, .6, "twinkle"]], t: "In the city of Jericho lived a rich man named Zacchaeus. He was a tax collector, and he had cheated people to get their money." },
    { bg: "city", it: [["👨🏾", 26, 64, 1.3, "bob"], ["👩🏾", 42, 64, 1.3, "bob", .3], ["👳🏾", 58, 64, 1.3, "bob", .5], ["🧔🏾", 82, 72, .8, "jump"]], t: "One day Jesus came to Jericho. Zacchaeus wanted to see him, but there was a big crowd, and Zacchaeus was very short!" },
    { bg: "hills", it: [["🌳", 50, 52, 2.4, "sway"], ["🧔🏾", 52, 38, .8, "bob"], ["😊", 70, 30, .6, "float"]], t: "So he ran ahead and climbed up a tree to see Jesus as he passed by." },
    { bg: "hills", it: [["🌳", 66, 52, 2.2, "sway"], ["🧔🏾", 68, 38, .7, "bob"], ["🧔🏾", 30, 64, 1.4, "bob"], ["💬", 44, 36, .7, "pulse"]], t: "When Jesus reached the tree, he looked up and said: “Zacchaeus, hurry and come down! Today I am going to stay at your house.”" },
    { bg: "city", it: [["🏠", 74, 56, 1.4, "float"], ["🧔🏾", 30, 64, 1.3, "jump"], ["😠", 50, 34, .7, "shake"], ["❤️", 30, 38, .6, "pulse"]], t: "Zacchaeus was so happy! But some people grumbled: “Jesus is visiting a sinner!”" },
    { bg: "dawn", it: [["🧔🏾", 40, 62, 1.4, "bob"], ["🪙", 62, 46, .7, "pop"], ["🪙", 72, 52, .7, "pop", .3], ["🪙", 82, 46, .7, "pop", .6], ["😊", 68, 72, .9, "bob"]], t: "Zacchaeus said: “I will give half of what I own to the poor. And if I cheated anyone, I will pay them back four times as much!” Jesus was very happy." }
  ],
  lesson: "Anyone can change and do what is right. Jesus helps people who want to change.",
  verse: ["The Son of man came to seek and to save what was lost.", "Luke 19:10"],
  try: "If you did something wrong, make it right today: say sorry or give it back.",
  game: {
    type: "serve", name: "Make It Right", bg: "city", n: 8, from: ["👨🏾", "👩🏾", "👴🏾", "👵🏾", "👳🏾", "🧕🏾"], gift: "🪙",
    prompt: "Help Zacchaeus pay everyone back! Tap each person to give them their money.",
    end: "Zacchaeus made it right with everyone! His heart had really changed."
  },
  quiz: [
    ["Why did Zacchaeus climb a tree?", ["To pick fruit", "He was short and wanted to see Jesus", "To hide"], 1],
    ["What did Jesus say to Zacchaeus?", ["“Today I am going to stay at your house”", "“Go away”", "“Stay in the tree”"], 0],
    ["How much did Zacchaeus give back to people he cheated?", ["Nothing", "The same amount", "Four times as much"], 2]
  ],
  study: {
    p: [
      "Jericho was a wealthy trade city, and Zacchaeus was a chief tax collector there. Tax collectors worked for Rome and often extorted more than was due, so the Jews despised them. Zacchaeus was rich and was regarded as a sinner (Luke 19:2, 7).",
      "Being short and blocked by the crowd, he ran ahead and climbed a sycamore tree, a ladder-like fig-mulberry with low branches. It was an undignified act for a wealthy official, which shows how much he wanted to see Jesus.",
      "Jesus stopped, called him by name, and invited himself to his house. Zacchaeus hurried down and received him joyfully, while the crowd muttered. Then Zacchaeus stood and announced that he would give half his belongings to the poor and restore fourfold anything he had extorted, more than the Law required (Exodus 22:1; Leviticus 6:5).",
      "Jesus declared: “Today salvation has come to this house… For the Son of man came to seek and to save what was lost” (Luke 19:9, 10). Zacchaeus’s repentance was proved by action, not just words."
    ],
    life: [
      ["Real change shows", "Zacchaeus did not just feel sorry; he paid people back. True repentance includes making things right where we can."],
      ["Don’t write people off", "The crowd saw a sinner; Jesus saw someone who could change. Give others room to grow."],
      ["Eagerness is rewarded", "Zacchaeus put in effort to see Jesus. Effort to learn about {G} is never wasted."]
    ],
    reflect: [
      "What did it cost Zacchaeus, socially and financially, to change?",
      "Is there anything I need to “restore” to someone?",
      "How can we treat people with a bad reputation the way Jesus did?"
    ],
    together: [
      "Have you ever climbed a tree? Why did Zacchaeus climb one?",
      "How do you think the people felt when Zacchaeus gave back their money?",
      "What can we do when we have taken something that is not ours?"
    ]
  }
});

STORIES.push({
  id: "lepers", part: "jesus", icon: "🙏🏾", sticker: "💌", short: "Ten Lepers",
  title: "The One Who Said Thank You", ref: "Luke 17:11-19",
  blurb: "Ten men were healed. How many came back to say thank you?",
  scenes: [
    { bg: "hills", it: [["😷", 20, 64, .9, "shake"], ["😷", 34, 68, .9, "shake", .2], ["😷", 48, 64, .9, "shake", .4], ["😷", 62, 68, .9, "shake", .6], ["😷", 76, 64, .9, "shake", .8]], t: "Ten men had a terrible skin disease called leprosy. They had to live far away from their families." },
    { bg: "hills", it: [["😷", 24, 62, 1, "bob"], ["😷", 38, 66, 1, "bob", .3], ["🧔🏾", 78, 62, 1.4, "bob"], ["💬", 34, 36, .8, "pulse"]], t: "When they saw Jesus, they stood far away and shouted: “Jesus, Teacher, please help us!”" },
    { bg: "desert", it: [["🧔🏾", 30, 62, 1.4, "bob"], ["😷", 60, 66, .9, "walk"], ["😷", 74, 68, .9, "walk", .3], ["😷", 88, 66, .9, "walk", .6]], t: "Jesus said: “Go and show yourselves to the priests.” So they went." },
    { bg: "desert", it: [["😃", 22, 64, .9, "jump"], ["😃", 38, 66, .9, "jump", .2], ["😃", 54, 64, .9, "jump", .4], ["😃", 70, 66, .9, "jump", .6], ["😃", 86, 64, .9, "jump", .8], ["✨", 54, 34, .9, "twinkle"]], t: "On the way, they looked at their skin. It was clean! All ten were healed!" },
    { bg: "hills", it: [["🙇🏾", 44, 66, 1.3, "bob"], ["🧔🏾", 68, 60, 1.4, "bob"], ["🙌🏾", 30, 36, .8, "jump"], ["💛", 56, 36, .7, "pulse"]], t: "One man ran back, praising {G} with a loud voice. He bowed at Jesus’ feet and said: “Thank you!” He was a Samaritan." },
    { bg: "hills", it: [["🧔🏾", 50, 60, 1.4, "bob"], ["❓", 30, 34, .8, "float"], ["🙏🏾", 72, 40, .8, "pulse"]], t: "Jesus asked: “Weren’t all ten made clean? Where are the other nine?” Then he told the thankful man: “Get up and go. Your faith has made you well.”" }
  ],
  lesson: "{G} loves a thankful heart. Let’s always remember to say thank you.",
  verse: ["Show yourselves thankful.", "Colossians 3:15"],
  try: "Say “thank you” to three people today, and thank {G} in your prayer.",
  game: {
    type: "serve", name: "Healed!", bg: "hills", n: 10, from: "😷", to: "😃",
    prompt: "Jesus healed all ten men! Tap each one to see him healed.",
    end: "All ten were healed, but only one came back to say thank you. Let’s always say thank you!"
  },
  quiz: [
    ["How many men did Jesus heal?", ["Ten", "One", "Five"], 0],
    ["How many came back to say thank you?", ["All ten", "Nine", "Only one"], 2],
    ["What does {G} love to see in us?", ["A grumbling heart", "A thankful heart", "A proud heart"], 1]
  ],
  study: {
    p: [
      "On his way to Jerusalem, travelling between Samaria and Galilee, Jesus was met by ten lepers. The Law required them to keep their distance, so they raised their voices: “Jesus, Instructor, have mercy on us!” (Luke 17:13).",
      "Jesus told them to show themselves to the priests, which the Law required for anyone declared clean. They set out before seeing any change, an act of faith, and on the way they were healed.",
      "Only one turned back, glorifying {G} with a loud voice, and fell on his face at Jesus’ feet, thanking him. He was a Samaritan, a foreigner to the Jews. Jesus asked: “Were not ten cleansed? Where, then, are the other nine?” (Luke 17:17, 18).",
      "The nine were not condemned for going to the priests; they had obeyed. But they missed the opportunity to express gratitude. Jesus commended the one man’s faith."
    ],
    life: [
      ["Gratitude takes effort", "Turning back cost the Samaritan time. Saying thank you, writing a note, or praying in thanks is a choice we make."],
      ["Thank {G} specifically", "The man gave glory to {G}. Naming specific blessings in prayer keeps us from taking them for granted."],
      ["Outsiders can teach us", "The foreigner was the grateful one. Good qualities are found in people we may not expect."]
    ],
    reflect: [
      "Why do you think nine did not come back? Could we be like them?",
      "What blessing have you received recently that you have not thanked {G} for?",
      "How can families make gratitude a daily habit?"
    ],
    together: [
      "How do you think the man felt when he saw he was healed?",
      "Who can we say thank you to today?",
      "Let’s each name three things we are thankful to {G} for."
    ]
  }
});

STORIES.push({
  id: "coins", part: "jesus", icon: "🪙", sticker: "🪙", short: "Widow’s Coins",
  title: "The Widow’s Two Little Coins", ref: "Mark 12:41-44",
  blurb: "Rich people gave a lot. A poor widow gave two tiny coins. Who gave more?",
  scenes: [
    { bg: "temple", it: [["🧔🏾", 30, 60, 1.4, "bob"], ["🏛️", 70, 50, 1.4, "float"], ["👀", 30, 36, .6, "float"]], t: "One day Jesus sat in the temple, watching people put money into the donation boxes." },
    { bg: "temple", it: [["🤵🏾", 40, 62, 1.3, "bob"], ["💰", 62, 60, 1, "jump"], ["🪙", 56, 40, .6, "pop"], ["🪙", 68, 44, .6, "pop", .3], ["🪙", 76, 38, .6, "pop", .6]], t: "Rich people came and put in lots and lots of coins. Clink, clink, clink!" },
    { bg: "temple", it: [["👵🏾", 44, 64, 1.4, "bob"], ["🪙", 62, 50, .5, "pop"], ["🪙", 70, 50, .5, "pop", .3], ["💛", 44, 36, .6, "pulse"]], t: "Then a poor widow came. Quietly, she put in two very small coins. They were worth almost nothing." },
    { bg: "temple", it: [["🧔🏾", 50, 60, 1.4, "bob"], ["👨🏾", 26, 68, 1, "bob", .3], ["👳🏾", 74, 68, 1, "bob", .5], ["💬", 50, 34, .8, "pulse"]], t: "Jesus called his disciples and said: “This poor widow put in more than all the others!”" },
    { bg: "temple", it: [["👵🏾", 50, 60, 1.4, "bob"], ["❤️", 50, 34, 1, "pulse"], ["✨", 26, 40, .6, "twinkle"], ["✨", 74, 40, .6, "twinkle", .5]], t: "“The others gave what they had left over. But she gave everything she had, because she loved {G}.” {G} sees our heart." }
  ],
  lesson: "{G} does not look at how big our gift is. He looks at how much love is in our heart.",
  verse: ["{G} loves a cheerful giver.", "2 Corinthians 9:7"],
  try: "Give something to {G} or others with a happy heart: your time, your help, or a kind word.",
  game: {
    type: "pick", name: "Gifts from the Heart",
    prompt: "What gifts can you give to {G} and others? Pick the 5 gifts from the heart!",
    items: [["❤️", "Love", true], ["🙏🏾", "Prayers", true], ["🤗", "Kindness", true], ["⏰", "Time to help", true], ["😊", "A happy smile", true], ["😤", "Grumbling", false, "Grumbling is not a gift! Try again."], ["🙈", "Showing off", false, "Jesus liked quiet giving, not showing off."]],
    end: "Wonderful gifts! {G} loves a cheerful giver."
  },
  quiz: [
    ["How many coins did the widow give?", ["Two small coins", "A big bag of gold", "Ten coins"], 0],
    ["Who did Jesus say gave the most?", ["The rich men", "The priests", "The poor widow"], 2],
    ["What does {G} look at when we give?", ["How big the gift is", "Our heart", "Our clothes"], 1]
  ],
  study: {
    p: [
      "In the temple’s Court of the Women stood treasury chests where worshippers placed contributions. Jesus sat down opposite and watched. Many rich people were dropping in many coins (Mark 12:41).",
      "Then a poor widow put in two small coins (lepta), the smallest coins in circulation, together worth only a tiny fraction of a day’s wage. No one else would have noticed.",
      "Jesus called his disciples and said: “Truly I say to you that this poor widow put in more than all the others… they all put in out of their surplus, but she, out of her want, put in all she had, her whole living” (Mark 12:43, 44).",
      "Just before this, Jesus had warned against scribes who “devour the houses of widows” while making long prayers for show (Mark 12:40). The contrast is striking: showy religion versus quiet, wholehearted devotion that {G} sees and values."
    ],
    life: [
      ["Value is measured by the heart", "{G} does not compare amounts. A child’s small gift given with love matters to him."],
      ["Quiet giving", "The widow did not announce her gift. Giving without seeking praise pleases {G} (Matthew 6:3, 4)."],
      ["Everyone can give", "Time, kindness, help and encouragement are gifts anyone can offer, regardless of money."]
    ],
    reflect: [
      "Why do you think Jesus took the time to point out this widow?",
      "What can I give to {G} and to others that costs me something?",
      "How can we teach children that giving is about love, not amount?"
    ],
    together: [
      "Why did Jesus say the widow gave more?",
      "What can you give that does not cost money?",
      "How do you feel when you give a gift to someone?"
    ]
  }
});

STORIES.push({
  id: "children", part: "jesus", icon: "🧒🏾", sticker: "🤗", short: "Jesus & Children",
  title: "Jesus Loves the Children", ref: "Mark 10:13-16",
  blurb: "Jesus always had time for little ones, and he has time for you!",
  scenes: [
    { bg: "hills", it: [["🧔🏾", 70, 58, 1.5, "bob"], ["👩🏾", 24, 64, 1.2, "walk"], ["👧🏾", 36, 70, .9, "walk", .3], ["👦🏾", 46, 72, .8, "walk", .5]], t: "Parents brought their little children to Jesus. They wanted Jesus to put his hands on them and bless them." },
    { bg: "hills", it: [["🧔🏾", 50, 58, 1.4, "shake"], ["✋🏾", 50, 34, .8, "shake"], ["👧🏾", 20, 70, .9, "bob"], ["👦🏾", 82, 70, .9, "bob", .4]], t: "But the disciples said: “Go away! Jesus is too busy for children.”" },
    { bg: "hills", it: [["🧔🏾", 60, 58, 1.5, "bob"], ["😠", 34, 36, .6, "float"], ["💬", 60, 32, .8, "pulse"]], t: "Jesus was not happy with his disciples. He said: “Let the children come to me! Do not stop them.”" },
    { bg: "garden", it: [["🧔🏾", 50, 56, 1.5, "bob"], ["👧🏾", 30, 70, 1, "jump"], ["👦🏾", 70, 70, 1, "jump", .3], ["🧒🏾", 50, 78, .8, "jump", .5], ["❤️", 50, 30, .8, "pulse"]], t: "Jesus took the children in his arms. He put his hands on them and blessed them. The children felt so loved!" },
    { bg: "dawn", it: [["🧔🏾", 30, 58, 1.4, "bob"], ["👨🏾", 62, 66, 1, "bob", .3], ["👳🏾", 78, 66, 1, "bob", .5], ["🧒🏾", 46, 70, .8, "jump"]], t: "Jesus told the grown-ups: “You should be humble and trusting like these little children.”" }
  ],
  lesson: "Jesus loves children, and {G} cares about you very much.",
  verse: ["Let the young children come to me; do not try to stop them.", "Mark 10:14"],
  try: "Tell Jesus’ Father, {G}, about your day in prayer tonight. He loves to listen to you.",
  game: {
    type: "journey", name: "Come to Jesus", mode: "walk", bg: "garden", n: 5, walker: "🧒🏾",
    action: "Run to Jesus!", count: "Steps",
    prompt: "The children want to see Jesus! Help them run to him.",
    decor: [["👩🏾", 8, 62, .9, "bob"], ["🧔🏾", 92, 58, 1.2, "bob"], ["❤️", 92, 36, .6, "pulse"], ["🌸", 40, 82, .6, "sway"]],
    end: "Jesus hugged the children and blessed them. He loves you too!"
  },
  quiz: [
    ["Who did the parents bring to Jesus?", ["Their sheep", "Their little children", "Their friends from work"], 1],
    ["What did the disciples try to do?", ["Send the children away", "Give them food", "Sing a song"], 0],
    ["What did Jesus do with the children?", ["He sent them home", "He told them to be quiet", "He hugged and blessed them"], 2]
  ],
  study: {
    p: [
      "Late in his ministry, people began bringing young children, even infants (Luke 18:15), to Jesus so that he would touch them. The disciples rebuked them, perhaps thinking Jesus had more important matters to attend to.",
      "Mark alone records Jesus’ emotion: he “was indignant.” He said: “Let the young children come to me; do not try to stop them, for the Kingdom of God belongs to such ones” (Mark 10:14).",
      "Jesus then made a point for the adults: whoever does not receive the Kingdom like a young child will not enter it. Children are typically teachable, trusting and humble, qualities {G} values.",
      "“And he took the children into his arms and began blessing them, laying his hands on them” (Mark 10:16). The Son of God, carrying the weight of his approaching death, made time to hold little ones."
    ],
    life: [
      ["Children matter", "Jesus’ indignation shows how much he valued children. Their questions, feelings and faith deserve our time."],
      ["Learn from children", "Their trust and teachability are qualities adults should imitate."],
      ["Show warm affection", "Jesus used touch and blessing. Warm, appropriate affection helps children feel secure and loved."]
    ],
    reflect: [
      "Why might the disciples have thought children were a distraction?",
      "Which childlike quality do you most need to recover?",
      "How can busy grown-ups make the children around them feel welcome, as Jesus did?"
    ],
    together: [
      "How do you think the children felt when Jesus hugged them?",
      "Why did Jesus get upset with the disciples?",
      "What would you like to tell Jesus if you could meet him?"
    ]
  }
});
