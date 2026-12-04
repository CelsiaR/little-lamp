/* Stories 11–15: Ruth, Samuel, David, Solomon, Naaman */
STORIES.push({
  id: "ruth", part: "people", icon: "🌾", sticker: "🌾", short: "Ruth",
  title: "Ruth Stays with Naomi", ref: "Ruth 1 to 4",
  blurb: "A loyal daughter-in-law, a field of grain, and a happy ending.",
  scenes: [
    { bg: "camp", it: [["👵🏾", 40, 62, 1.4, "bob"], ["😢", 58, 40, .8, "float"], ["🧕🏾", 70, 66, 1.2, "bob", .4]], t: "Naomi lived in the land of Moab. Then her husband and both her sons died. Naomi was very sad, and she decided to go home to Israel." },
    { bg: "desert", it: [["👵🏾", 36, 64, 1.3, "walk"], ["🧕🏾", 56, 64, 1.3, "walk", .3], ["❤️", 46, 38, .8, "pulse"]], t: "Her daughter-in-law Ruth would not leave her. Ruth said: “Where you go, I will go. Your people will be my people, and your God will be my God.”" },
    { bg: "field", it: [["🧕🏾", 40, 62, 1.3, "bob"], ["🌾", 20, 72, 1, "sway"], ["🌾", 66, 74, 1, "sway", .4], ["🧺", 54, 78, .8, "float"]], t: "In Bethlehem, Ruth worked hard all day, picking up leftover grain in the fields so she and Naomi would have food." },
    { bg: "field", it: [["👳🏾", 66, 60, 1.4, "bob"], ["🧕🏾", 30, 64, 1.2, "bob", .3], ["🌾", 48, 74, 1, "sway"], ["💛", 48, 36, .6, "pulse"]], t: "The field belonged to Boaz, a kind man who loved {G}. He told his workers: “Let her gather, and leave extra grain for her!”" },
    { bg: "dawn", it: [["👳🏾", 30, 64, 1.3, "bob"], ["🧕🏾", 50, 64, 1.3, "bob", .3], ["👵🏾", 72, 64, 1.2, "jump"], ["👶🏾", 50, 42, .8, "float"]], t: "Boaz married Ruth, and they had a baby boy named Obed. Naomi was happy again! Later, King David and then Jesus were born in Ruth’s family line." }
  ],
  lesson: "{G} blesses people who are loyal and loving to their family.",
  verse: ["Your people will be my people, and your God my God.", "Ruth 1:16"],
  try: "Do something kind for an older person in your family today.",
  game: {
    type: "catch", name: "Gather the Grain", bg: "field", good: "🌾", n: 15,
    prompt: "Help Ruth gather the grain! Tap 15 bundles.",
    end: "Ruth worked hard, and Boaz was kind. Now Ruth and Naomi have plenty of food!"
  },
  quiz: [
    ["What did Ruth say to Naomi?", ["“Goodbye forever”", "“Your God will be my God”", "“I am going to Egypt”"], 1],
    ["What work did Ruth do in Bethlehem?", ["She gathered grain", "She caught fish", "She built houses"], 0],
    ["Who did Ruth marry?", ["Samson", "Isaac", "Boaz"], 2]
  ],
  study: {
    p: [
      "During a famine in the days of the Judges, Naomi’s family moved from Bethlehem to Moab. Her husband died, her sons married Moabite women, Orpah and Ruth, and then both sons died too. Naomi, bitter and grieving, decided to return home.",
      "Orpah turned back, but Ruth clung to Naomi with words that have echoed for three thousand years: “Where you go I will go… Your people will be my people, and your God my God” (Ruth 1:16). Ruth was choosing more than a mother-in-law; she was choosing to worship {G}.",
      "In Bethlehem, Ruth gleaned in the fields, using {G}’s law that let the poor gather leftovers. She “happened” to come to the field of Boaz, a relative of Naomi’s husband. Boaz noticed her hard work and her loyalty, and he made sure she gathered plenty.",
      "Following Naomi’s advice, Ruth asked Boaz to act as a repurchaser. Boaz honourably married her, and they had Obed, the grandfather of David. The women of Bethlehem told Naomi that Ruth was “better to you than seven sons” (Ruth 4:15)."
    ],
    life: [
      ["Loyal love", "Ruth stayed when leaving was easier. Steady, loyal love toward family, especially older or grieving relatives, is precious to {G}."],
      ["Honest hard work", "Ruth’s diligence earned respect. Faithful work, even humble work, is noticed."],
      ["{G} sees the outsider", "Ruth was a foreigner and a widow, yet {G} included her in the family line of the Messiah."]
    ],
    reflect: [
      "What did Ruth give up to stay with Naomi?",
      "Who in your family or congregation might need loyal support like Naomi did?",
      "How did {G}’s law about gleaning show his care for the poor? How can we show that care today?"
    ],
    together: [
      "Why do you think Ruth wanted to stay with Naomi?",
      "How can we help Paati, Thatha or another older person this week?",
      "How did Boaz show kindness?"
    ]
  }
});

STORIES.push({
  id: "samuel", part: "kings", icon: "👂🏾", sticker: "👂🏾", short: "Samuel",
  title: "Young Samuel Listens", ref: "1 Samuel 1 to 3",
  blurb: "A voice in the night: “Samuel!” Who is calling?",
  scenes: [
    { bg: "temple", it: [["🧕🏾", 36, 62, 1.4, "bob"], ["👦🏾", 58, 66, 1.1, "jump"], ["🙏🏾", 50, 36, .8, "pulse"]], t: "Hannah prayed and prayed for a baby. {G} gave her a son named Samuel! When he was still a little boy, she brought him to serve at {G}’s tabernacle, just as she had promised." },
    { bg: "temple", it: [["👴🏾", 66, 62, 1.4, "bob"], ["👦🏾", 36, 66, 1.1, "bob", .3], ["🧥", 22, 40, .8, "float"]], t: "Every year Hannah made Samuel a new little coat. Samuel helped the old priest Eli, and he grew up serving {G}." },
    { bg: "night", it: [["👦🏾", 40, 64, 1.3, "bob"], ["🛏️", 40, 78, 1, "float"], ["💬", 66, 34, .9, "pulse"]], t: "One night, as Samuel lay down, he heard a voice: “Samuel!” He ran to Eli: “Here I am!” But Eli said: “I did not call you. Go back to bed.”" },
    { bg: "night", it: [["👦🏾", 30, 64, 1.2, "jump"], ["👴🏾", 66, 64, 1.3, "bob"], ["💬", 48, 34, .8, "pulse"], ["❓", 82, 36, .7, "float"]], t: "It happened again, and then a third time. Then Eli understood: {G} was the one calling Samuel!" },
    { bg: "light", it: [["👦🏾", 50, 62, 1.5, "bob"], ["👂🏾", 30, 40, .8, "pulse"], ["✨", 70, 34, .8, "twinkle"]], t: "The next time, Samuel said: “Speak, for your servant is listening.” {G} gave Samuel a message. Samuel grew up to be a faithful prophet." }
  ],
  lesson: "Even children can serve {G} and listen to him.",
  verse: ["Speak, for your servant is listening.", "1 Samuel 3:10"],
  try: "Listen to a Bible story today, and tell someone one thing you learned.",
  game: {
    type: "choose", name: "Good Listener", bg: "night",
    prompt: "Be a good listener like Samuel!",
    rounds: [
      ["👦🏾", "Samuel hears his name in the night. What should he do?", [["Get up and go to see who is calling", true, "Yes! Samuel ran right away to answer."], ["Pull the blanket over his head", false, "Samuel did not ignore it. He got up!"]]],
      ["👴🏾", "Eli says: “If you hear it again, answer {G}.” What does Samuel say?", [["“Not now, I am sleeping.”", false, "Hmm. Samuel wanted to listen."], ["“Speak, for your servant is listening.”", true, "Samuel was ready to listen to {G}."]]],
      ["👩🏾", "Your mother is telling you something important. How can you listen like Samuel?", [["Look at her and listen carefully", true, "That is how good listeners listen!"], ["Keep playing with your toy", false, "Try again. Good listeners stop and pay attention."]]],
      ["📖", "How does {G} speak to us today?", [["Through a loud voice at night", false, "Today {G} speaks to us through his Word, the Bible."], ["Through the Bible", true, "Yes! When we read the Bible, we are listening to {G}."]]]
    ],
    end: "You listen just like Samuel!"
  },
  quiz: [
    ["Who was Samuel’s mother?", ["Hannah", "Ruth", "Sarah"], 0],
    ["Who did Samuel think was calling him?", ["His father", "Eli", "A lion"], 1],
    ["What did Samuel finally say?", ["“Leave me alone”", "“Who are you?”", "“Speak, for your servant is listening”"], 2]
  ],
  study: {
    p: [
      "Hannah, one of Elkanah’s two wives, was childless and was cruelly taunted by the other wife, Peninnah. At the tabernacle in Shiloh she poured out her heart to {G} so intensely that the high priest Eli thought she was drunk. She vowed that if {G} gave her a son, she would give him to {G}’s service (1 Samuel 1:10, 11).",
      "{G} answered. After Samuel was weaned, Hannah brought him to Shiloh. Each year she made him a small sleeveless coat. Meanwhile Eli’s own sons, Hophni and Phinehas, were corrupt priests, and Eli failed to correct them firmly.",
      "In those days “word from {G} was rare.” One night the boy Samuel heard his name called and ran to Eli three times. Eli finally realised what was happening and instructed him. When the call came again, Samuel answered, “Speak, for your servant is listening” (1 Samuel 3:10).",
      "The message was a hard one: judgment on Eli’s house. Samuel was afraid to tell it, but he told Eli everything. {G} was with Samuel as he grew, and “all Israel” knew he was a true prophet."
    ],
    life: [
      ["Children can choose {G}", "Samuel grew up surrounded by bad examples yet chose to serve faithfully. Young people are not too young to make {G} their friend."],
      ["Listening is a skill", "Samuel had to learn to recognise {G}’s voice. Regular, attentive Bible reading trains our ears today."],
      ["Courage to be honest", "Samuel told Eli the hard truth respectfully. Honesty, said kindly, is a form of love."]
    ],
    reflect: [
      "How did Hannah’s prayer and vow shape Samuel’s whole life?",
      "What distractions make it hard to “listen” when we read the Bible?",
      "How can parents help children feel that they too can serve {G} now, not just when they are older?"
    ],
    together: [
      "How do you think Samuel felt when he heard his name at night?",
      "What does a good listener do?",
      "What would you like to say to {G} in prayer tonight?"
    ]
  }
});

STORIES.push({
  id: "david", part: "kings", icon: "🪨", sticker: "🪨", short: "David & Goliath",
  title: "David and Goliath", ref: "1 Samuel 17",
  blurb: "A shepherd boy, five smooth stones, and great trust in {G}.",
  scenes: [
    { bg: "hills", it: [["👦🏾", 40, 62, 1.4, "bob"], ["🐑", 66, 70, .9, "bob", .3], ["🐑", 80, 74, .8, "bob", .6], ["🐑", 20, 76, .7, "bob", .2]], t: "David was a young shepherd boy. He took good care of his father’s sheep. Once, with {G}’s help, he saved a lamb from a lion, and another time from a bear!" },
    { bg: "hills", it: [["🧔🏾", 66, 52, 2.6, "bob"], ["🛡️", 80, 64, 1, "float"], ["⚔️", 50, 40, .8, "sway"], ["😟", 18, 70, .8, "shake"]], t: "The Philistine army came to fight Israel. Their champion, Goliath, was a giant almost three metres tall! Every day he shouted mean words against Israel and {G}." },
    { bg: "hills", it: [["😨", 22, 62, 1, "shake"], ["😨", 38, 66, 1, "shake", .3], ["👦🏾", 66, 62, 1.4, "jump"], ["💪🏾", 82, 40, .8, "pulse"]], t: "All the Israelite soldiers were afraid. But David said: “I will fight him! {G} will help me.”" },
    { bg: "river", it: [["👦🏾", 30, 60, 1.3, "bob"], ["🪨", 50, 80, .5, "pop"], ["🪨", 60, 82, .5, "pop", .3], ["🪨", 70, 80, .5, "pop", .6], ["🛡️", 84, 50, .8, "float"]], t: "King Saul gave David his armour, but it was too heavy. David took it off. He chose five smooth stones from a stream and took his sling." },
    { bg: "hills", it: [["🧔🏾", 72, 50, 2.6, "shake"], ["👦🏾", 26, 66, 1.2, "bob"], ["✨", 26, 40, .7, "twinkle"]], t: "Goliath laughed at him. David said: “You come with a sword, but I come in the name of {G}!”" },
    { bg: "hills", it: [["🪨", 48, 40, .5, "fly"], ["🧔🏾", 76, 62, 2.2, "fall"], ["👦🏾", 24, 66, 1.2, "jump"], ["🙌🏾", 46, 70, .9, "jump", .4]], t: "David swung his sling. One stone hit Goliath on his forehead, and the giant fell down! {G} gave Israel the victory." }
  ],
  lesson: "With {G}’s help, we can be brave, even when a problem looks as big as a giant.",
  verse: ["You come with a sword, but I come in the name of {G}.", "1 Samuel 17:45"],
  try: "Think of something hard you need to do. Ask {G} to help you be brave.",
  game: {
    type: "pick", name: "Get Ready, David!",
    prompt: "Help David get ready! Pick the 5 smooth stones and his trust in {G}.",
    items: [["🪨", "Smooth stone", true], ["🪨", "Smooth stone", true], ["🪨", "Smooth stone", true], ["🪨", "Smooth stone", true], ["🪨", "Smooth stone", true], ["🙏🏾", "Trust in {G}", true], ["🛡️", "Heavy armour", false, "Too heavy! David did not need it."], ["⚔️", "Big sword", false, "David trusted {G} instead of a sword."], ["👑", "King’s crown", false, "Not today! David was just a shepherd boy."]],
    end: "David is ready! It is not how big you are; it is how much you trust {G}."
  },
  quiz: [
    ["What was David’s job?", ["Fisherman", "Shepherd", "King’s cook"], 1],
    ["How many stones did David choose?", ["Five", "One", "Twenty"], 0],
    ["Who did David trust to help him?", ["Goliath", "His big sword", "{G}"], 2]
  ],
  study: {
    p: [
      "The armies of Israel and the Philistines faced each other across the Valley of Elah. For 40 days, morning and evening, Goliath of Gath, about 2.9 metres tall and in heavy bronze armour, challenged Israel to send one man to fight him. King Saul and his soldiers “were terrified” (1 Samuel 17:11).",
      "David, the youngest son of Jesse, arrived with food for his brothers. Hearing Goliath taunt “the battle lines of the living God,” he volunteered. His reasoning was simple: {G}, who had rescued him from a lion and a bear while he guarded his father’s flock, would rescue him from this Philistine.",
      "David tried on Saul’s armour but could not walk in it. He went with his staff, his sling, and five smooth stones. To Goliath he declared: “You are coming against me with a sword and a spear… but I am coming against you with the name of {G}… so that all the earth will know that there exists a God in Israel” (1 Samuel 17:45, 46).",
      "One stone struck Goliath’s forehead, and he fell. David’s courage came not from confidence in himself but from his relationship with {G}, built in the quiet years in the fields."
    ],
    life: [
      ["Faith is built in private", "David’s trust grew while caring for sheep, long before Goliath. Small daily experiences with {G} prepare us for big challenges."],
      ["Be yourself", "Saul’s armour did not fit. {G} can use us as we are, with the abilities we have."],
      ["Defend {G}’s name", "David was moved because {G} was being mocked. Our courage can come from love for {G}, not a desire to look brave."]
    ],
    reflect: [
      "What “giants” do young people and families face today?",
      "How had David’s experiences with the lion and the bear prepared him?",
      "When have you relied on your own “armour” instead of on {G}?"
    ],
    together: [
      "How do you think the soldiers felt when they saw Goliath?",
      "What is something that feels as big as a giant to you?",
      "How can {G} help you be brave?"
    ]
  }
});

STORIES.push({
  id: "solomon", part: "kings", icon: "👑", sticker: "👑", short: "Solomon",
  title: "Solomon Asks for Wisdom", ref: "1 Kings 3 to 10",
  blurb: "If you could ask {G} for anything, what would you ask for?",
  scenes: [
    { bg: "palace", it: [["🤴🏾", 50, 60, 1.6, "bob"], ["👑", 50, 34, .8, "float"]], t: "David’s son Solomon became king of Israel. He was young, and he loved {G}." },
    { bg: "night", it: [["🤴🏾", 46, 66, 1.3, "bob"], ["😴", 66, 52, .7, "float"], ["✨", 50, 30, 1, "glow"]], t: "One night {G} spoke to Solomon in a dream: “Ask what you want me to give you.”" },
    { bg: "night", it: [["🤴🏾", 46, 64, 1.4, "bob"], ["💡", 66, 36, .9, "glow"], ["❤️", 30, 36, .7, "pulse"]], t: "Solomon did not ask for riches or a long life. He asked: “Give me an obedient heart, so I can tell good from bad and judge your people well.”" },
    { bg: "palace", it: [["🤴🏾", 50, 58, 1.5, "jump"], ["💎", 24, 70, .8, "twinkle"], ["💰", 76, 70, .9, "bob"], ["✨", 34, 34, .6, "twinkle"], ["✨", 70, 30, .6, "twinkle", .5]], t: "{G} was pleased. He gave Solomon great wisdom, and he gave him riches and honour too!" },
    { bg: "palace", it: [["🤴🏾", 50, 50, 1.4, "bob"], ["👩🏾", 24, 66, 1.2, "shake"], ["👩🏾", 76, 66, 1.2, "shake", .3], ["👶🏾", 50, 74, .8, "float"]], t: "Two women came with one baby. Each said: “He is mine!” Wise Solomon found the real mother: she was the one who loved the baby so much that she would give him away to keep him safe." },
    { bg: "temple", it: [["🏛️", 50, 50, 1.8, "float"], ["👸🏾", 24, 68, 1.1, "bob"], ["🐪", 80, 68, 1.1, "bob", .4]], t: "Solomon built a beautiful temple for worshipping {G}. People came from far away, even a queen, to hear his wisdom." }
  ],
  lesson: "{G} gives wisdom to those who ask. Wisdom helps us make good choices.",
  verse: ["If you need wisdom, keep asking {G}, and he will give it to you generously.", "James 1:5"],
  try: "Before you make a choice today, stop and think: “What would make {G} happy?”",
  game: {
    type: "choose", name: "Wise Choices", bg: "palace",
    prompt: "Make wise choices like Solomon!",
    rounds: [
      ["🤴🏾", "{G} says: “Ask for anything.” What should Solomon ask for?", [["A mountain of gold", false, "Solomon asked for something better than gold."], ["Wisdom to do what is right", true, "Yes! That made {G} happy."], ["A thousand toys", false, "Hmm, think again!"]]],
      ["🧸", "Your little brother wants to play with your toy. What is the wise thing to do?", [["Share it or take turns", true, "Wise and kind!"], ["Grab it and run", false, "That would make everyone sad."]]],
      ["🍬", "A friend says: “Let’s eat the sweets before dinner. Nobody will know.” What is wise?", [["Eat them quickly", false, "{G} always sees. Try again!"], ["Wait and ask Amma or Appa", true, "Wise people obey even when no one is watching."]]],
      ["📖", "Where can we find wisdom, just like Solomon?", [["From {G}, in the Bible", true, "Yes! The book of Proverbs is full of wise sayings."], ["From a cartoon", false, "Real wisdom comes from {G}."]]]
    ],
    end: "You made wise choices! {G} gives wisdom to anyone who asks him."
  },
  quiz: [
    ["What did Solomon ask {G} for?", ["Lots of money", "A wise and obedient heart", "A long life"], 1],
    ["What else did {G} give Solomon?", ["Riches and honour", "A big ship", "Nothing"], 0],
    ["What did Solomon build for {G}?", ["A tower", "A zoo", "A temple"], 2]
  ],
  study: {
    p: [
      "When Solomon became king, he was young and keenly aware of his inexperience. At Gibeon, {G} appeared to him in a dream and invited him to ask for anything. Solomon called himself “just a little boy” and asked for “an obedient heart to judge your people, to discern between good and bad” (1 Kings 3:7, 9).",
      "{G} was pleased that Solomon had not asked for long life, riches, or the death of his enemies. He gave him a “wise and understanding heart,” and also the riches and glory he had not requested.",
      "Soon after, two women came before him, each claiming the same baby. Solomon ordered that the child be cut in two, knowing the true mother’s love would reveal itself. One woman cried out to let the other have the child rather than see him harmed. Solomon gave the baby to her, and all Israel saw that {G}’s wisdom was in him (1 Kings 3:16-28).",
      "Solomon built a magnificent temple, and the queen of Sheba travelled from far away to test his wisdom. Sadly, in later life he let foreign wives turn his heart to other gods. His story shows that wisdom must be kept, not just received (1 Kings 11:4)."
    ],
    life: [
      ["Ask for the right things", "Solomon’s request reveals his priorities. What we pray for shows what we value most."],
      ["Wisdom is practical", "Solomon’s judgement solved a real problem between real people. Bible wisdom helps with everyday decisions about money, friends and family."],
      ["Stay faithful to the end", "Even a wise person can drift. Daily choices keep our hearts loyal to {G}."]
    ],
    reflect: [
      "If {G} offered you anything, what would you ask for, honestly?",
      "How do the book of Proverbs and James 1:5 help us get wisdom today?",
      "What influences could slowly turn a heart away from {G}, as happened to Solomon?"
    ],
    together: [
      "What is wisdom? Can you think of a wise choice you made?",
      "Why do you think {G} liked Solomon’s answer so much?",
      "Let’s read one proverb together and talk about what it means."
    ]
  }
});

STORIES.push({
  id: "naaman", part: "kings", icon: "💧", sticker: "✨", short: "Naaman",
  title: "Naaman and the Little Girl", ref: "2 Kings 5",
  blurb: "A brave little girl, a proud army chief, and seven dips in the river.",
  scenes: [
    { bg: "city", it: [["👳🏾", 50, 60, 1.6, "bob"], ["🛡️", 76, 66, .9, "float"], ["😟", 28, 40, .7, "float"]], t: "Naaman was the army chief of Syria. He was brave and important, but he had a terrible skin disease called leprosy." },
    { bg: "city", it: [["👧🏾", 34, 64, 1.2, "jump"], ["🧕🏾", 62, 62, 1.4, "bob"], ["💬", 46, 38, .8, "pulse"]], t: "A little Israelite girl worked in Naaman’s house. She told his wife: “If only my master would go to the prophet Elisha in Israel. He would heal him!”" },
    { bg: "desert", it: [["🐎", 30, 64, 1.3, "jump"], ["👳🏾", 52, 62, 1.3, "walk"], ["🐎", 74, 66, 1.1, "jump", .4]], t: "So Naaman went to Israel with horses and chariots. Elisha sent a messenger to say: “Go and dip yourself seven times in the Jordan River.”" },
    { bg: "river", it: [["😠", 50, 40, 1, "shake"], ["👳🏾", 50, 64, 1.4, "shake"], ["🧔🏾", 78, 66, 1, "bob"]], t: "Naaman got angry: “Our rivers at home are better than this!” But his servants said: “It is such a simple thing. Why not try?”" },
    { bg: "river", it: [["👳🏾", 50, 72, 1.3, "sink"], ["💧", 30, 60, .6, "bob"], ["💧", 70, 62, .6, "bob", .4], ["✨", 50, 40, .8, "twinkle"]], t: "So Naaman dipped in the Jordan River: one, two, three, four, five, six, seven times! His skin became clean and smooth, like a little child’s!" },
    { bg: "dawn", it: [["👳🏾", 40, 62, 1.4, "jump"], ["👧🏾", 64, 64, 1.1, "jump", .3], ["✨", 50, 34, .9, "glow"]], t: "Naaman said: “Now I know there is no God in all the earth except in Israel!” And it all began with a little girl’s brave words." }
  ],
  lesson: "Even a child can tell others about {G}. And {G} blesses people who are humble and obey.",
  verse: ["Out of the mouths of children, {G} has brought forth praise.", "Matthew 21:16"],
  try: "Tell a friend or a relative one thing you love about {G}.",
  game: {
    type: "journey", name: "Seven Dips", mode: "dip", bg: "river", n: 7, walker: "👳🏾",
    action: "Dip!", count: "Dips",
    prompt: "Help Naaman obey Elisha. Dip in the Jordan River 7 times!",
    decor: [["👧🏾", 14, 60, .9, "jump"], ["🌿", 86, 64, 1, "sway"]],
    end: "Seven dips, and Naaman is healed! It all started with one brave little girl."
  },
  quiz: [
    ["Who told Naaman’s wife about the prophet Elisha?", ["A little girl", "A king", "A camel driver"], 0],
    ["How many times did Naaman dip in the river?", ["Three", "Ten", "Seven"], 2],
    ["Which river did Naaman dip in?", ["The Nile", "The Jordan", "The Ganges"], 1]
  ],
  study: {
    p: [
      "Naaman, commander of the Syrian army, was “a great man” highly esteemed by his king, but he was a leper. In his household served a young Israelite girl, taken captive in a raid. Far from home and probably separated from her family, she still spoke with confidence about {G}’s prophet: “If only my lord would go to the prophet in Samaria! He would cure him of his leprosy” (2 Kings 5:3).",
      "Naaman travelled to Israel with silver, gold and garments. Elisha did not even come out to meet him; he simply sent word to bathe seven times in the Jordan. Offended, Naaman stormed off: were not the rivers of Damascus better?",
      "His servants reasoned with him gently: if the prophet had asked something difficult, would he not have done it? Humbled, Naaman went down and dipped seven times, “and his flesh became like the flesh of a little boy” (2 Kings 5:14).",
      "Naaman returned to Elisha declaring, “Now I know that there is no God anywhere in the earth but in Israel,” and he resolved to worship only {G}. Jesus later mentioned Naaman as an example of a foreigner who received {G}’s favour (Luke 4:27)."
    ],
    life: [
      ["Speak up, whatever your age", "The girl had no status, yet her words changed a powerful man’s life. Children’s simple faith can open hearts."],
      ["Pride can block blessings", "Naaman almost missed his healing because the instruction seemed too simple. Humility helps us accept {G}’s way."],
      ["Listen to good advice", "Naaman’s servants spoke respectfully and reasonably. Being willing to listen to others can save us from mistakes."]
    ],
    reflect: [
      "What do you imagine the little girl’s life was like? Why didn’t she become bitter?",
      "Why might the simple instruction have offended Naaman?",
      "Which simple counsel from the Bible do we sometimes resist?"
    ],
    together: [
      "How was the little girl brave?",
      "Who could you tell about {G} this week?",
      "Why do you think Elisha said to dip seven times?"
    ]
  }
});
