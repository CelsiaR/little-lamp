/* Stories 6–10: Joseph, Baby Moses, Red Sea, Manna, Jericho */
STORIES.push({
  id: "joseph", part: "people", icon: "🧥", sticker: "🧥", short: "Joseph",
  title: "Joseph Forgives His Brothers", ref: "Genesis 37 to 45",
  blurb: "A special robe, jealous brothers, and a big surprise in Egypt.",
  scenes: [
    { bg: "field", it: [["👦🏾", 50, 60, 1.4, "jump"], ["🧥", 50, 36, .9, "float"], ["👨🏾", 18, 68, 1, "shake"], ["🧔🏾", 82, 68, 1, "shake", .3]], t: "Jacob had twelve sons. He loved young Joseph very much and gave him a beautiful, long robe. Joseph’s older brothers became jealous." },
    { bg: "night", it: [["☀️", 30, 26, .9, "pulse"], ["🌙", 50, 22, .8, "float"], ["⭐", 66, 30, .4, "twinkle"], ["⭐", 76, 22, .4, "twinkle", .4], ["⭐", 86, 34, .4, "twinkle", .8], ["👦🏾", 50, 66, 1.3, "bob"]], t: "Joseph had dreams that showed his family bowing down to him. When he told his brothers, they became even more angry." },
    { bg: "desert", it: [["👦🏾", 36, 64, 1.2, "shake"], ["🐪", 60, 60, 1.4, "walk"], ["🐫", 82, 64, 1.2, "walk", .4], ["😢", 18, 38, .7, "float"]], t: "One day the brothers sold Joseph to traders going to Egypt. They told their father a wild animal had killed him. Jacob was very sad." },
    { bg: "night", it: [["🧑🏾", 50, 64, 1.4, "bob"], ["⛓️", 28, 70, .8, "sway"], ["✨", 66, 38, .7, "twinkle"], ["💛", 50, 38, .6, "pulse"]], t: "In Egypt, Joseph was put in prison, even though he had done nothing wrong. But {G} was with Joseph, and Joseph kept doing what was right." },
    { bg: "palace", it: [["🤴🏾", 30, 62, 1.4, "bob"], ["🧑🏾", 62, 64, 1.3, "bob", .4], ["🌾", 82, 40, .8, "sway"], ["🐄", 82, 72, .8, "bob"]], t: "{G} helped Joseph explain Pharaoh’s dreams: seven years of plenty of food, then seven years of hunger. Pharaoh put Joseph in charge of storing up food." },
    { bg: "palace", it: [["🧑🏾", 26, 62, 1.4, "bob"], ["👨🏾", 56, 66, 1, "bob", .3], ["🧔🏾", 72, 66, 1, "bob", .5], ["👳🏾", 88, 66, 1, "bob", .7], ["🌾", 40, 40, .7, "sway"]], t: "When the hungry years came, Joseph’s brothers came to Egypt to buy food. They did not know him. Joseph tested them and saw they were truly sorry." },
    { bg: "palace", it: [["🤗", 50, 44, 1.4, "pulse"], ["🧑🏾", 30, 68, 1.2, "jump"], ["👨🏾", 66, 68, 1.1, "jump", .3], ["❤️", 82, 34, .7, "pulse"]], t: "Joseph cried and said: “I am Joseph, your brother!” He forgave them, and the whole family came to live safely in Egypt." }
  ],
  lesson: "{G} helps us do right even when life is hard. And he wants us to forgive.",
  verse: ["Just as {G} freely forgave you, you must also forgive others.", "Colossians 3:13"],
  try: "If someone says sorry to you today, forgive them with a smile.",
  game: {
    type: "order", name: "Joseph’s Journey",
    prompt: "Put Joseph’s story in the right order!",
    items: [["🧥", "Joseph gets a special robe"], ["🐪", "He is sold to traders"], ["⛓️", "He is put in prison"], ["🤴🏾", "He explains Pharaoh’s dreams"], ["🌾", "He stores up food"], ["🤗", "He forgives his brothers"]],
    end: "Joseph stayed faithful, and {G} turned something bad into something good!"
  },
  quiz: [
    ["Why were Joseph’s brothers jealous?", ["He was taller", "Their father loved him and gave him a special robe", "He had more sheep"], 1],
    ["Where was Joseph taken?", ["Egypt", "Eden", "Nineveh"], 0],
    ["What did Joseph do when his brothers said sorry?", ["He sent them away", "He laughed at them", "He forgave them"], 2]
  ],
  study: {
    p: [
      "Joseph was Jacob’s firstborn son by his beloved wife Rachel. Jacob openly favoured him and gave him a long, striped robe. Joseph’s dreams, in which his brothers’ sheaves of grain and later the sun, moon and eleven stars bowed down to him, made his brothers hate him (Genesis 37:3-11).",
      "When Joseph was 17, his brothers seized him, threw him into a dry pit, and sold him to traders for 20 pieces of silver. In Egypt he served Potiphar faithfully, refused the advances of Potiphar’s wife, and was falsely accused and imprisoned. Through it all, “{G} was with Joseph” (Genesis 39:2, 21).",
      "{G} enabled Joseph to interpret the dreams of Pharaoh’s officials and then of Pharaoh himself. Joseph, now 30, became the food administrator of Egypt, storing grain during seven years of plenty.",
      "When famine struck, his brothers came to buy food. Joseph tested them and saw that they had changed; Judah even offered himself as a slave to protect Benjamin. Overcome, Joseph revealed himself: “Do not be upset… God has sent me ahead of you to preserve life” (Genesis 45:5). He forgave them completely and provided for the whole family."
    ],
    life: [
      ["Forgiveness heals families", "Joseph had every reason to take revenge. Instead he looked for real change and then forgave. Forgiving does not mean pretending nothing happened; it means letting go of the right to hurt back."],
      ["Integrity when unseen", "Joseph stayed clean and honest in a foreign land where no one from home was watching."],
      ["Bad times are not the end", "Years of slavery and prison prepared Joseph for a role that saved many lives. {G} can bring good out of painful seasons."]
    ],
    reflect: [
      "How could Jacob’s favouritism have been handled better? What can parents learn from it?",
      "What helped Joseph avoid becoming bitter during years of injustice?",
      "Is there someone you need to forgive? What would a first step look like?"
    ],
    together: [
      "How do you think Joseph felt when his brothers sold him?",
      "Why is it hard to forgive sometimes?",
      "What can we say when someone tells us they are sorry?"
    ]
  }
});

STORIES.push({
  id: "moses", part: "people", icon: "🧺", sticker: "🧺", short: "Baby Moses",
  title: "Baby Moses in a Basket", ref: "Exodus 1 and 2",
  blurb: "A brave mother, a watchful sister, and a basket floating on the Nile.",
  scenes: [
    { bg: "city", it: [["🤴🏾", 72, 60, 1.4, "shake"], ["🧱", 22, 72, .8, "float"], ["🧱", 34, 76, .7, "float", .3], ["😟", 26, 46, .8, "bob"]], t: "In Egypt, {G}’s people, the Israelites, had become slaves. Pharaoh was afraid of them, so he gave a very cruel order against their baby boys." },
    { bg: "nightcity", it: [["🧕🏾", 44, 64, 1.5, "bob"], ["👶🏾", 58, 56, .9, "float"], ["💛", 50, 34, .6, "pulse"]], t: "One mother, Jochebed, had a beautiful baby boy. She loved him so much! She hid him at home for three months." },
    { bg: "river", it: [["🧕🏾", 22, 60, 1.3, "bob"], ["🧺", 54, 78, 1.2, "bob"], ["👶🏾", 54, 70, .6, "bob"], ["🌾", 74, 74, 1, "sway"], ["🌾", 84, 70, 1.1, "sway", .5]], t: "Then she made a basket from papyrus reeds and covered it with tar so the water could not get in. She put her baby inside and placed it among the reeds of the Nile River." },
    { bg: "river", it: [["👧🏾", 24, 62, 1.2, "bob"], ["🌿", 38, 66, 1.1, "sway"], ["🧺", 66, 78, 1, "bob"], ["🌾", 82, 72, 1.1, "sway"], ["🐸", 88, 84, .5, "jump"]], t: "His big sister Miriam stood nearby, hiding and watching to see what would happen to her little brother." },
    { bg: "river", it: [["👸🏾", 34, 60, 1.4, "bob"], ["🧺", 60, 76, 1, "bob"], ["👶🏾", 60, 68, .6, "shake"], ["🌾", 84, 72, 1.1, "sway"]], t: "Pharaoh’s daughter came to the river to bathe and found the basket. The baby was crying, and she felt sorry for him." },
    { bg: "river", it: [["👧🏾", 24, 64, 1.1, "jump"], ["🧕🏾", 46, 64, 1.3, "bob"], ["👶🏾", 46, 50, .7, "float"], ["👸🏾", 74, 62, 1.3, "bob", .4], ["❤️", 60, 34, .6, "pulse"]], t: "Miriam bravely asked: “Shall I find a Hebrew woman to nurse the baby for you?” She ran and brought her own mother! The baby was named Moses, and {G} kept him safe." }
  ],
  lesson: "{G} cares for little ones. Families who trust {G} and help each other can be very brave.",
  verse: ["{G} is our safe place and our strength, a help that is easy to find in times of trouble.", "Psalm 46:1"],
  try: "Be a helper in your family today, just like Miriam.",
  game: {
    type: "find", name: "Hidden in the Reeds", bg: "river", cells: 12,
    prompt: "Where is the basket? Look among the reeds, and find Miriam too!", hint: "Tap the reeds to peek behind them.",
    covers: ["🌾", "🌿", "🌾", "🪴"],
    targets: [["🧺", "Baby Moses is safe!"], ["👧🏾", "Miriam is watching!"]],
    extras: ["🐸", "🦆", "🐟", "🐢"],
    end: "You found baby Moses! {G} was watching over him the whole time."
  },
  quiz: [
    ["Where did Moses’ mother put the basket?", ["In a tree", "Among the reeds of the Nile River", "In the palace"], 1],
    ["Who watched the basket from nearby?", ["His sister Miriam", "A lion", "Pharaoh"], 0],
    ["Who found baby Moses?", ["A fisherman", "Joseph", "Pharaoh’s daughter"], 2]
  ],
  study: {
    p: [
      "After Joseph’s death, the Israelites multiplied in Egypt. A new Pharaoh, afraid of their numbers, forced them into harsh slavery and ordered the Hebrew midwives to kill newborn boys. The midwives feared {G} and refused, so Pharaoh commanded that every newborn Hebrew boy be thrown into the Nile (Exodus 1:15-22).",
      "Jochebed and Amram, a Levite couple, had a son. “Seeing how beautiful he was,” and acting in faith rather than fear, they hid him for three months (Hebrews 11:23). When that was no longer possible, Jochebed made a papyrus ark, waterproofed it with bitumen and pitch, and placed it among the reeds at the river’s edge. Miriam stationed herself to watch.",
      "Pharaoh’s daughter found the child, recognised he was Hebrew, and felt compassion. Miriam stepped forward with a brilliant suggestion, and Jochebed was paid to nurse her own son. During those early years she undoubtedly taught him about {G}.",
      "Moses later “refused to be called the son of Pharaoh’s daughter,” choosing to stand with {G}’s people (Hebrews 11:24, 25). The faith of one family, under terrible pressure, helped prepare the man {G} would use to deliver Israel."
    ],
    life: [
      ["Early training matters", "Jochebed had only a few years with Moses, yet what she taught him lasted. Time spent teaching children about {G} is never wasted."],
      ["Courage in ordinary roles", "Miriam was a girl standing by a river, but her quick, brave words changed everything."],
      ["Do your part, then trust", "Jochebed made the best basket she could and then left the outcome in {G}’s hands."]
    ],
    reflect: [
      "What risks did Moses’ parents take, and what motivated them (Hebrews 11:23)?",
      "How can we teach young ones about {G} in the time we have with them each day?",
      "When have you done all you could and then had to trust {G} with the result?"
    ],
    together: [
      "How do you think Miriam felt while she was watching the basket?",
      "Who takes care of you, like Jochebed took care of Moses?",
      "What is a brave and helpful thing you could do this week?"
    ]
  }
});

STORIES.push({
  id: "redsea", part: "people", icon: "🌊", sticker: "🌊", short: "Red Sea",
  title: "Crossing the Red Sea", ref: "Exodus 13 and 14",
  blurb: "Walls of water and a path of dry ground right through the sea!",
  scenes: [
    { bg: "desert", it: [["☁️", 50, 30, 1.5, "float"], ["👴🏾", 30, 66, 1.3, "walk"], ["👨🏾", 50, 70, 1, "walk", .3], ["👩🏾", 64, 70, 1, "walk", .5], ["🐑", 80, 76, .7, "walk", .7]], t: "{G} used Moses to lead the Israelites out of Egypt. {G} went ahead of them in a pillar of cloud by day and a pillar of fire by night." },
    { bg: "desert", it: [["🐎", 14, 64, 1.2, "jump"], ["🐎", 30, 68, 1, "jump", .3], ["😨", 64, 58, .9, "shake"], ["😨", 78, 62, .9, "shake", .3], ["🌊", 92, 70, 1.3, "bob"]], t: "But Pharaoh changed his mind. He chased them with his soldiers and chariots. The Israelites were trapped by the Red Sea, and they were very afraid." },
    { bg: "seaday", it: [["👴🏾", 46, 58, 1.5, "bob"], ["✨", 62, 36, .8, "twinkle"], ["🔥", 16, 52, 1, "pulse"]], t: "Moses said: “Do not be afraid! Stand firm and see how {G} will save you.” Then Moses stretched out his hand over the sea." },
    { bg: "desert", it: [["🌊", 18, 50, 2.6, "bob"], ["🌊", 82, 50, 2.6, "bob", .5], ["💨", 50, 30, 1, "fly"]], t: "{G} sent a strong wind all night long. The sea split in two, with high walls of water on each side and dry ground in the middle!" },
    { bg: "desert", it: [["🌊", 10, 50, 2, "bob"], ["🌊", 90, 50, 2, "bob", .5], ["👨🏾", 34, 70, 1, "walk"], ["👩🏾", 50, 66, 1, "walk", .3], ["👦🏾", 62, 74, .8, "walk", .5], ["🐑", 44, 80, .6, "walk", .2]], t: "All the Israelites walked across on dry land: mothers, fathers, children and animals." },
    { bg: "seaday", it: [["🙌🏾", 36, 56, 1.2, "jump"], ["🎶", 60, 40, .9, "float"], ["👩🏾", 72, 64, 1.1, "jump", .4], ["🌊", 30, 84, 1, "bob"]], t: "When the Egyptian army followed, the water came back and covered them. The Israelites were safe! They sang a song to thank {G}." }
  ],
  lesson: "When we are afraid, we can trust {G}. He is stronger than any problem.",
  verse: ["Do not be afraid. Stand firm and see how {G} will save you.", "Exodus 14:13"],
  try: "When something scares you, say a short prayer: “Please help me, {G}.”",
  game: {
    type: "journey", name: "Walk Through the Sea", mode: "walk", bg: "desert", n: 6, walker: "👪",
    sea: "Stretch out your hand!", action: "Walk!", count: "Steps",
    prompt: "Help Moses open the sea, then lead the family safely across!",
    decor: [["👴🏾", 8, 58, .9, "bob"], ["⛺", 92, 62, .9, "float"]],
    end: "Everyone crossed safely on dry ground! {G} saved his people."
  },
  quiz: [
    ["What went ahead of the Israelites?", ["A pillar of cloud and fire", "A big bird", "A golden chariot"], 0],
    ["What did {G} use to make dry ground in the sea?", ["Big rocks", "A bridge", "A strong wind"], 2],
    ["What did the Israelites do when they were safe?", ["They went back to Egypt", "They sang to thank {G}", "They fell asleep"], 1]
  ],
  study: {
    p: [
      "After the tenth plague, Pharaoh let Israel go. {G} led them by a pillar of cloud by day and of fire by night, but deliberately had them camp by the sea, where they appeared trapped (Exodus 14:1-4). Pharaoh pursued with 600 choice chariots.",
      "Terrified, the people cried out and accused Moses. His answer is one of the great statements of faith in Scripture: “Do not be afraid. Stand firm and see the salvation of {G}… {G} will fight for you” (Exodus 14:13, 14).",
      "The pillar moved behind Israel, giving light to them and darkness to the Egyptians. Moses stretched out his hand, and {G} drove the sea back with a strong east wind all night. The waters stood as walls, and the Israelites, perhaps millions with their children and flocks, crossed on dry ground.",
      "When the Egyptians followed, their chariot wheels jammed, and the waters returned. Israel “began to fear {G} and to put faith in {G} and in Moses.” Moses and the people, with Miriam leading the women with tambourines, sang a song of victory (Exodus 15)."
    ],
    life: [
      ["Fear is real, and so is {G}", "The Israelites saw the army before they saw the escape. When problems seem to close in, remember that {G} can open a way we cannot see yet."],
      ["Stand firm", "Panic leads to poor choices. Calm, prayerful trust helps us wait for {G}’s direction."],
      ["Remember and give thanks", "Israel sang after their rescue. Recalling past help from {G} strengthens us for future trials."]
    ],
    reflect: [
      "Why might {G} have allowed Israel to feel trapped before rescuing them?",
      "What “Red Sea” situations do families face today, and how can we stand firm?",
      "How can we keep a record of the ways {G} has helped us, so we remember to thank him?"
    ],
    together: [
      "What would it be like to walk between two walls of water?",
      "What do you do when you feel scared?",
      "Let’s make up a short thank-you song to {G} together."
    ]
  }
});

STORIES.push({
  id: "manna", part: "people", icon: "🫓", sticker: "🫓", short: "Manna",
  title: "Bread from Heaven", ref: "Exodus 16",
  blurb: "Every morning, {G} sent sweet manna for his hungry people.",
  scenes: [
    { bg: "desert", it: [["😟", 30, 56, 1, "shake"], ["😟", 54, 60, 1, "shake", .3], ["😟", 76, 54, .9, "shake", .5], ["🏜️", 50, 80, 1, "float"]], t: "In the wilderness, there was no food to buy. The people grumbled: “We are hungry! We had food in Egypt!”" },
    { bg: "dusk", it: [["🐦", 22, 32, .7, "fly"], ["🐦", 46, 24, .6, "fly", .4], ["🐦", 70, 34, .7, "fly", .8], ["🐦", 84, 22, .5, "fly", 1.1], ["👴🏾", 50, 70, 1.2, "bob"]], t: "{G} said: “I will rain down bread from heaven for you.” That evening, birds called quail came, and the people had meat to eat." },
    { bg: "dawn", it: [["🫓", 20, 78, .5, "pop"], ["🫓", 36, 82, .5, "pop", .3], ["🫓", 52, 76, .5, "pop", .6], ["🫓", 68, 82, .5, "pop", .9], ["🫓", 84, 78, .5, "pop", 1.2], ["🤔", 50, 46, 1.2, "bob"]], t: "In the morning, the ground was covered with little white flakes. “What is it?” the people asked. They called it manna." },
    { bg: "camp", it: [["🧕🏾", 30, 62, 1.3, "bob"], ["🧺", 52, 74, .9, "float"], ["🫓", 52, 60, .6, "bob"], ["🍯", 76, 64, .8, "float"]], t: "Manna tasted like flat cakes made with honey. Each family gathered just enough for one day." },
    { bg: "camp", it: [["🪱", 30, 70, .7, "shake"], ["🫓", 30, 60, .6, "float"], ["🫓", 62, 64, .6, "float"], ["🫓", 74, 64, .6, "float", .3], ["⛺", 84, 48, .9, "float"]], t: "If someone kept extra, it got worms and smelled bad! But on the sixth day they gathered twice as much, and it stayed fresh for the Sabbath, their rest day." },
    { bg: "night", it: [["⛺", 30, 66, 1.2, "float"], ["⛺", 68, 68, 1, "float", .5], ["✨", 50, 34, .8, "twinkle"], ["🫓", 50, 54, .7, "glow"]], t: "For forty years, {G} fed his people with manna. He taught them to trust him every single day." }
  ],
  lesson: "{G} gives us what we need each day. We can be thankful and share, not greedy.",
  verse: ["Give us today our bread for this day.", "Matthew 6:11"],
  try: "Before you eat today, thank {G} for your food.",
  game: {
    type: "catch", name: "Gather the Manna", bg: "dawn", good: "🫓", n: 12,
    prompt: "Gather the manna! Tap 12 pieces before they reach the ground.",
    end: "Just enough for today! {G} gives us what we need, day by day."
  },
  quiz: [
    ["What was the bread from heaven called?", ["Manna", "Pizza", "Chapati"], 0],
    ["How much manna were they to gather each day?", ["As much as they could carry", "Just enough for that day", "None at all"], 1],
    ["How long did {G} feed them with manna?", ["One week", "Ten days", "Forty years"], 2]
  ],
  study: {
    p: [
      "Just a month after the Red Sea, the people grumbled against Moses and Aaron, longing for the “pots of meat” in Egypt. {G} responded with patience: quail in the evening, and in the morning a fine, flaky substance on the ground. “What is it?” they asked, in Hebrew man hu’, and it became known as manna (Exodus 16:13-15, 31).",
      "The instructions were a daily test of trust. Each person was to gather about an omer, roughly two litres. Whatever was hoarded bred worms and stank, except on the sixth day, when a double portion stayed fresh through the Sabbath.",
      "Manna was white like coriander seed and tasted like wafers made with honey. For 40 years it never failed, ending only when Israel ate the produce of Canaan (Joshua 5:12).",
      "Moses later explained the purpose: {G} let them hunger and fed them manna “to teach you that man does not live by bread alone but… by every word that comes from {G}’s mouth” (Deuteronomy 8:3). Jesus quoted these words, and he taught us to pray for our bread “for this day.”"
    ],
    life: [
      ["Contentment over hoarding", "Manna could not be stockpiled. Trusting {G} frees us from the constant anxiety of “never enough.”"],
      ["Spiritual food daily", "Our bodies need food every day; so does our faith. Even a few verses each morning are spiritual “manna.”"],
      ["Replace grumbling with gratitude", "The people complained before they asked. Thanking {G} first changes how we see our needs."]
    ],
    reflect: [
      "Why do you think {G} gave manna daily rather than all at once?",
      "In what areas of life are we tempted to hoard or worry about the future?",
      "How can your household make daily Bible reading as regular as daily meals?"
    ],
    together: [
      "What do you think manna tasted like?",
      "What is your favourite food that {G} has given us?",
      "Let’s say a thank-you prayer together before our next meal."
    ]
  }
});

STORIES.push({
  id: "jericho", part: "people", icon: "📯", sticker: "🧱", short: "Jericho",
  title: "The Walls of Jericho", ref: "Joshua 2 and 6",
  blurb: "March, blow the horns, shout, and watch the walls fall down!",
  scenes: [
    { bg: "city", it: [["🧱", 22, 58, 1, "float"], ["🧱", 38, 56, 1, "float", .3], ["🧱", 54, 58, 1, "float", .6], ["🧕🏾", 74, 62, 1.3, "bob"]], t: "Jericho was a city with big, high walls. Inside lived a woman named Rahab. She had heard about {G}, and she believed in him." },
    { bg: "nightcity", it: [["🧕🏾", 36, 60, 1.3, "bob"], ["👳🏾", 60, 64, 1, "bob", .3], ["🧔🏾", 74, 64, 1, "bob", .5], ["🧶", 50, 36, .8, "sway"]], t: "Rahab hid two Israelite spies on her roof. She asked them to save her family. They told her: “Tie this red cord in your window.”" },
    { bg: "desert", it: [["👳🏾", 30, 64, 1.2, "walk"], ["📯", 46, 48, .8, "jump"], ["👳🏾", 62, 66, 1.1, "walk", .4], ["🧱", 84, 58, 1.2, "float"]], t: "{G} told Joshua: “March around the city once a day for six days. The priests will carry the Ark of the Covenant and blow their horns.”" },
    { bg: "desert", it: [["📯", 30, 44, 1, "jump"], ["📯", 70, 44, 1, "jump", .3], ["🗣️", 50, 64, 1.3, "pulse"]], t: "“On the seventh day, march around seven times. Then blow the horns, and everyone shout!”" },
    { bg: "city", it: [["🧱", 22, 70, 1, "fall"], ["🧱", 40, 72, 1, "fall", .2], ["🧱", 58, 70, 1, "fall", .4], ["🧶", 78, 46, .8, "sway"], ["🧕🏾", 78, 64, 1.1, "bob"]], t: "The people obeyed. They shouted, and the walls of Jericho fell down flat! But the house with Rahab’s red cord stayed safe." },
    { bg: "dawn", it: [["🧕🏾", 40, 62, 1.4, "jump"], ["👪", 64, 66, 1.3, "bob", .4], ["❤️", 52, 36, .7, "pulse"]], t: "Rahab and her family were saved because she trusted {G}." }
  ],
  lesson: "When {G} tells us to do something, it is always best to obey, even if we don’t understand why.",
  verse: ["By faith the walls of Jericho fell down.", "Hebrews 11:30"],
  try: "Listen carefully to instructions today and follow them all the way to the end.",
  game: {
    type: "journey", name: "March Around Jericho", mode: "laps", bg: "desert", n: 7, walker: "👳🏾",
    action: "March around!", final: "Shout!", count: "Laps",
    prompt: "It is the seventh day! March around Jericho 7 times, then shout!",
    decor: [["🧱", 38, 46, 1, "float", 0, "wall"], ["🧱", 52, 42, 1, "float", .2, "wall"], ["🧱", 64, 48, 1, "float", .4, "wall"], ["🏘️", 50, 58, 1.3, "float", .3, "wall"], ["📯", 16, 22, .6, "jump"]],
    end: "The walls fell flat! {G} blesses those who obey him."
  },
  quiz: [
    ["How many times did they march around on the seventh day?", ["Once", "Three times", "Seven times"], 2],
    ["What did Rahab tie in her window?", ["A red cord", "A flag", "A bell"], 0],
    ["What happened when the people shouted?", ["It began to rain", "The walls fell down", "Everyone fell asleep"], 1]
  ],
  study: {
    p: [
      "Before Israel crossed the Jordan, Joshua sent two spies to Jericho. Rahab, a prostitute, hid them under stalks of flax on her roof. She had heard how {G} dried up the Red Sea, and she said that their God is “God in the heavens above and on the earth below” (Joshua 2:11). She asked for mercy for her family, and the spies told her to tie a scarlet cord in her window.",
      "{G}’s battle plan was unusual: no siege ramps, no battering rams. For six days the army and seven priests with rams’ horns, followed by the Ark of the Covenant, marched once around the city in silence. On the seventh day they circled seven times, the horns sounded, and the people shouted.",
      "The wall fell flat, yet Rahab’s household was spared. Rahab is listed among the examples of faith in Hebrews 11 and is commended in James 2:25 for her actions. She became an ancestor of King David and of Jesus (Matthew 1:5).",
      "The account shows that victory came through obedience and faith, not military strength."
    ],
    life: [
      ["Obey when it seems strange", "Marching in silence must have felt odd. {G}’s ways may not always make sense to us at first, but they work."],
      ["Anyone can change", "Rahab’s past did not stop {G} from accepting her. People of any background can come to {G}."],
      ["Faith protects a family", "Rahab thought about her parents and siblings. Our faith and choices can be a blessing to our whole family."]
    ],
    reflect: [
      "What did Rahab risk by hiding the spies? What does that show about her faith?",
      "Why might {G} have chosen such an unusual way to take Jericho?",
      "Which of {G}’s instructions today might seem unusual to others but brings real protection?"
    ],
    together: [
      "Why do you think {G} told them to be quiet while they marched?",
      "How did Rahab help the spies?",
      "Let’s practise following instructions all the way: can you do three things I ask, in order?"
    ]
  }
});
