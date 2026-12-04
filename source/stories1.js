/* Stories 1–5: Creation, Eden, Noah, Abraham, Rebekah */
STORIES.push({
  id: "creation", part: "beginning", icon: "🌍", sticker: "🌍", short: "Creation",
  title: "{G} Creates the World", ref: "Genesis 1 and 2",
  blurb: "Light, sky, seas, plants, animals and people: watch {G} make it all!",
  scenes: [
    { bg: "space", it: [["✨", 50, 42, 2.2, "pulse"], ["✨", 22, 30, .6, "twinkle", .4], ["✨", 78, 60, .7, "twinkle", 1]], t: "Long, long ago, before there was a world, a sky or a single star, there was {G}. {G} has always lived. He is the Creator of everything." },
    { bg: "light", it: [["✨", 40, 44, 1.6, "glow"], ["🌟", 62, 40, 1.2, "glow", .6], ["✨", 20, 24, .6, "twinkle"], ["✨", 84, 28, .6, "twinkle", .8]], t: "Before anything else, {G} made his first Son in heaven. Later, this Son would come to earth as Jesus. {G} used his Son to help him make everything else. {G} also made many angels." },
    { bg: "deep", it: [["🌍", 50, 44, 2.2, "float"], ["⭐", 18, 26, .6, "twinkle"], ["⭐", 82, 22, .5, "twinkle", .7], ["🪐", 80, 64, .9, "float", .5]], t: "{G} made the heavens, with all the stars and planets. He made our earth too. At first the earth was dark, and deep water covered it everywhere." },
    { bg: "light", it: [["☀️", 50, 38, 1.5, "pulse"], ["🌊", 30, 76, 1, "bob"], ["🌊", 70, 78, 1, "bob", .6]], t: "Then {G} said: “Let there be light!” And there was light. {G} called the light Day and the darkness Night. That was the first creative day." },
    { bg: "sky", it: [["☁️", 28, 32, 1.2, "float"], ["☁️", 70, 26, 1, "float", .8], ["🌊", 50, 74, 1.3, "bob"]], t: "On the second creative day, {G} made the sky. He put some of the water up high in the clouds and left the rest down below as the sea." },
    { bg: "garden", it: [["🌱", 20, 74, .9, "grow"], ["🌳", 40, 62, 1.6, "grow", .3], ["🌻", 64, 74, .9, "grow", .6], ["🌴", 82, 62, 1.4, "grow", .9], ["🍇", 50, 80, .7, "grow", 1.2]], t: "On the third creative day, {G} made dry land rise out of the water. Then he covered it with grass, flowers, and trees full of tasty fruit." },
    { bg: "dusk", it: [["☀️", 26, 36, 1.4, "pulse"], ["🌙", 72, 30, 1.1, "float"], ["⭐", 54, 22, .5, "twinkle"], ["⭐", 88, 50, .5, "twinkle", .5], ["⭐", 60, 46, .4, "twinkle", 1]], t: "On the fourth creative day, {G} made the sun shine clearly by day, and the moon and stars by night. Now there were seasons, days and years." },
    { bg: "seaday", it: [["🐠", 26, 76, .9, "swim"], ["🐬", 62, 72, 1.1, "swim", .5], ["🐳", 84, 80, 1.2, "swim", 1], ["🐦", 30, 34, .8, "fly"], ["🦜", 66, 30, .8, "fly", .8]], t: "On the fifth creative day, {G} filled the seas with fish, dolphins and big whales. He filled the sky with birds that sing and fly." },
    { bg: "garden", it: [["🦁", 22, 70, 1.2, "bob"], ["🐘", 50, 66, 1.4, "bob", .4], ["🦒", 78, 60, 1.4, "sway"], ["🐇", 36, 82, .7, "jump"], ["🐑", 66, 82, .8, "bob", .7], ["🦋", 46, 36, .6, "fly"]], t: "On the sixth creative day, {G} made all the land animals: big ones and little ones, fast ones and slow ones, furry ones and funny ones!" },
    { bg: "eden", it: [["🌳", 18, 58, 1.6, "sway"], ["👨🏾", 42, 66, 1.4, "bob"], ["👩🏾", 62, 66, 1.4, "bob", .5], ["❤️", 52, 38, .7, "pulse"], ["🌸", 84, 76, .8, "sway"]], t: "Then {G} made the first man, Adam, from the dust of the ground. Later he made the first woman, Eve. He made people able to love, think, and talk with him." },
    { bg: "dawn", it: [["🌍", 50, 46, 1.8, "float"], ["✨", 26, 30, .8, "twinkle"], ["✨", 76, 34, .7, "twinkle", .6], ["🕊️", 76, 58, .8, "fly"]], t: "{G} looked at everything he had made, and it was very good! On the seventh day, {G} rested from making things on the earth. Thank you, {G}, for our beautiful world!" }
  ],
  lesson: "{G} made everything with love and wisdom. Every flower, animal and star shows us how wonderful he is.",
  verse: ["In the beginning {G} created the heavens and the earth.", "Genesis 1:1"],
  try: "Go outside and find three things {G} made. Say thank you for each one.",
  game: {
    type: "order", name: "Build the World", bg: "garden",
    prompt: "Build the world! Tap the creative days in the right order.",
    hint: "Start with what {G} made first.",
    items: [["💡", "Day 1: Light", 50, 30, 1, "pop"], ["☁️", "Day 2: Sky and sea", 22, 30, .9, "float"], ["🌳", "Day 3: Land and plants", 28, 66, 1.1, "grow"], ["☀️", "Day 4: Sun, moon and stars", 80, 26, .9, "pulse"], ["🐠", "Day 5: Fish and birds", 66, 74, .8, "swim"], ["🦁", "Day 6: Animals and people", 82, 62, 1, "bob"]],
    end: "That is how {G} made our beautiful world, one creative day at a time!"
  },
  quiz: [
    ["What did {G} make on the first creative day?", ["Animals", "Light", "Fish"], 1],
    ["What did {G} use to make the first man, Adam?", ["Dust of the ground", "Gold", "Water"], 0],
    ["What did {G} do on the seventh day?", ["He made the sun", "He made the whales", "He rested"], 2]
  ],
  study: {
    p: [
      "Before the universe existed, {G} was already there; he has no beginning (Psalm 90:2). The Bible says that the first thing he created was his Son, “the firstborn of all creation,” and that all other things were made through him (Colossians 1:15, 16). {G} also created millions of angels, who shouted for joy when he laid the foundation of the earth (Job 38:4-7).",
      "Genesis opens with a simple, majestic sentence: “In the beginning God created the heavens and the earth.” The earth was at first formless, dark and covered with water. Then, over six creative “days” (long periods of time, not 24-hour days), {G} prepared the earth step by step: light reached its surface; an expanse of sky separated the waters; dry land appeared and plants covered it; the sun, moon and stars became clearly visible; the seas and skies filled with fish and birds; and finally land animals and humans were made.",
      "Humans were different from the animals. Adam was formed from the dust of the ground, and Eve was made from his rib. They were made in {G}’s image, able to show love, justice and wisdom, and to have a friendship with their Creator. {G} gave them meaningful work: to fill the earth and care for it. When he was done, “God saw everything he had made, and look! it was very good” (Genesis 1:31).",
      "On the seventh day {G} rested from his creative work on the earth. The account teaches us that our world is not an accident. Every detail, from the water cycle to a child’s laugh, reflects a Designer who thinks and cares."
    ],
    life: [
      ["Be thankful every day", "Food, sunshine, rain and the people we love are gifts from the Creator. A habit of thanking {G} keeps the heart happy and humble."],
      ["Take care of creation", "{G} gave humans the job of caring for the earth. Not wasting water, not littering, and being gentle with animals all show respect for what he made."],
      ["Remember your worth", "You are made in {G}’s image. When you feel small or unimportant, remember that the One who made the stars made you on purpose."]
    ],
    reflect: [
      "Which part of creation makes you feel closest to {G}: the sky, the sea, animals or people? Why?",
      "How can seeing {G}’s wisdom in creation help us trust his advice in the Bible (Romans 1:20)?",
      "What is one practical way your family can take better care of the earth this week?"
    ],
    together: [
      "What was your favourite thing that {G} made in the story?",
      "If you could ask {G} one question about how he made animals, what would you ask?",
      "Let’s each say one thing we are thankful to {G} for today."
    ]
  }
});

STORIES.push({
  id: "eden", part: "beginning", icon: "🌳", sticker: "🌳", short: "Garden of Eden",
  title: "The Garden of Eden", ref: "Genesis 2 and 3",
  blurb: "A beautiful garden, a sneaky snake, and a promise from {G}.",
  scenes: [
    { bg: "eden", it: [["🌳", 18, 58, 1.7, "sway"], ["🌴", 82, 56, 1.6, "sway", .5], ["🌸", 36, 80, .8, "sway"], ["🍇", 64, 80, .8, "bob"], ["🦋", 50, 34, .7, "fly"], ["👨🏾", 50, 66, 1.3, "bob"]], t: "{G} planted a beautiful garden called Eden. It had rivers, flowers and trees full of tasty fruit. {G} put Adam there to take care of it." },
    { bg: "garden", it: [["👨🏾", 50, 60, 1.3, "bob"], ["🦁", 20, 72, 1.1, "bob", .3], ["🐘", 80, 70, 1.3, "bob", .6], ["🦒", 30, 50, 1.2, "sway"], ["🦚", 74, 46, 1, "sway", .4]], t: "{G} brought the animals to Adam, and Adam gave every one a name. “You are a lion! You are an elephant! And you are a peacock!”" },
    { bg: "eden", it: [["👨🏾", 38, 64, 1.4, "bob"], ["👩🏾", 62, 64, 1.4, "bob", .5], ["❤️", 50, 36, .8, "pulse"], ["🌺", 16, 78, .8, "sway"], ["🌸", 84, 78, .8, "sway", .4]], t: "Then {G} made a wife for Adam. Her name was Eve. Adam was so happy! {G} told them to have children, fill the earth, and take care of it." },
    { bg: "eden", it: [["🌳", 50, 54, 2.2, "sway"], ["🍊", 42, 46, .5, "float"], ["🍊", 58, 50, .5, "float", .5], ["👨🏾", 20, 72, 1.1, "bob"], ["👩🏾", 80, 72, 1.1, "bob", .4]], t: "{G} said they could eat from every tree except one: the tree of the knowledge of good and bad. If they ate from it, they would die." },
    { bg: "garden", it: [["🐍", 30, 70, 1.2, "sway"], ["👩🏾", 62, 64, 1.3, "bob"], ["🍊", 46, 44, .6, "float"]], t: "One day a snake spoke to Eve. Satan, a bad angel, was using it. He told a lie: “You will not die.” Eve ate the fruit, and Adam ate it too." },
    { bg: "dusk", it: [["👨🏾", 40, 66, 1.2, "walkl"], ["👩🏾", 58, 66, 1.2, "walkl", .3], ["🌍", 50, 32, 1.2, "float"], ["✨", 30, 22, .6, "twinkle"], ["✨", 72, 26, .6, "twinkle", .6]], t: "Because they disobeyed, Adam and Eve had to leave the garden. They grew old and died. But {G} promised that one day the whole earth will be a beautiful paradise again!" }
  ],
  lesson: "{G} gives us so many good things, and his rules protect us. Obeying him shows that we love him.",
  verse: ["Good people will live on the earth forever.", "Psalm 37:29"],
  try: "Obey your parents with a happy heart today, even about something small.",
  game: {
    type: "find", name: "Name the Animals", bg: "eden", cells: 12,
    prompt: "Help Adam find the animals so he can name them!", hint: "Tap the bushes and trees to look behind them.",
    covers: ["🌿", "🌳", "🌴", "🌺"],
    targets: [["🦁", "Lion!"], ["🐘", "Elephant!"], ["🦒", "Giraffe!"], ["🐇", "Rabbit!"], ["🦚", "Peacock!"]],
    extras: ["🦋", "🐞", "🐝"],
    end: "Adam named every animal. {G} made each one special!"
  },
  quiz: [
    ["What was the name of {G}’s garden?", ["Egypt", "Eden", "Bethlehem"], 1],
    ["Who used the snake to tell Eve a lie?", ["Satan", "Adam", "An elephant"], 0],
    ["What has {G} promised for the earth?", ["It will be a paradise again", "It will disappear", "Nothing at all"], 0]
  ],
  study: {
    p: [
      "{G} planted a garden “in Eden, toward the east,” watered by a river that divided into four. It was full of trees “desirable to look at and good for food.” Adam was given work to cultivate it, and the privilege of naming the animals, which shows how much intelligence and trust {G} gave the first man.",
      "{G} made Eve and brought her to Adam, and the first marriage began. The couple had everything they needed. There was only one restriction: they must not eat from the tree of the knowledge of good and bad. This tree represented {G}’s right to decide what is good and bad for humans.",
      "Satan, a rebellious angel, used a serpent to speak to Eve. He called {G} a liar and suggested that {G} was holding something good back from her (Revelation 12:9). Eve was deceived and ate; Adam joined her deliberately. Sin entered the world, and with it imperfection and death (Romans 5:12). They were put out of the garden.",
      "Yet in the same chapter, {G} made the first promise of rescue: an offspring would one day crush the serpent (Genesis 3:15). The Bible later explains that {G}’s original purpose has not changed. The earth will become a paradise, filled with people who love him and live forever (Psalm 37:29; Revelation 21:3, 4)."
    ],
    life: [
      ["Boundaries are a gift", "{G}’s one law in Eden was not unkind; it protected a relationship. Family rules and {G}’s standards work the same way: they keep us safe and close."],
      ["Watch for half-truths", "Satan mixed a lie with a promise. When something tempting is offered with “you won’t get hurt,” stop and think about what {G} says."],
      ["Own your choices", "Adam blamed Eve and Eve blamed the serpent. Saying “I was wrong” is the first step to making things right."]
    ],
    reflect: [
      "Why do you think {G} gave Adam and Eve only one rule, when he could have given many?",
      "What lies does Satan still tell today about {G}, and how can we recognise them?",
      "How does the hope of a paradise earth affect the way you handle problems now?"
    ],
    together: [
      "If you could name a new animal, what would you call it?",
      "Why is it important to obey even when nobody is watching?",
      "What would you like to do first in the paradise {G} has promised?"
    ]
  }
});

STORIES.push({
  id: "noah", part: "beginning", icon: "@ark", sticker: "🌈", short: "Noah’s Ark",
  title: "Noah and the Big Ark", ref: "Genesis 6 to 9",
  blurb: "Build an ark, gather the animals two by two, and see {G}’s rainbow promise.",
  scenes: [
    { bg: "city", it: [["😠", 22, 52, .9, "shake"], ["😠", 78, 50, .9, "shake", .3], ["👴🏾", 50, 66, 1.4, "bob"], ["💛", 50, 40, .6, "pulse"]], t: "Many years after Eden, lots of people on earth became very bad and violent. But one man, Noah, loved {G} and did what was right." },
    { bg: "garden", it: [["@ark", 58, 60, 2.2, "grow"], ["👴🏾", 22, 68, 1.2, "bob"], ["🔨", 38, 50, .7, "rock"], ["🪵", 82, 78, .8, "float"]], t: "{G} told Noah: “I will bring a great flood. Build a big ark, a huge wooden boat, to save your family and the animals.”" },
    { bg: "garden", it: [["@ark", 56, 58, 2.4, "float"], ["👴🏾", 18, 70, 1.1, "bob"], ["👨🏾", 34, 76, .9, "jump"], ["😆", 84, 40, .8, "shake"], ["😆", 72, 30, .7, "shake", .4]], t: "Noah and his sons worked hard for many years. Noah also warned the people about the flood, but they laughed and would not listen." },
    { bg: "rain", it: [["@ark", 70, 56, 2.2, "float"], ["🦁", 18, 74, .9, "walk"], ["🦒", 32, 66, 1, "walk", .3], ["🐘", 46, 76, 1, "walk", .6], ["🐑", 22, 86, .6, "walk", .2], ["🐑", 36, 86, .6, "walk", .5]], t: "{G} brought the animals to the ark, two by two, and some by sevens. Noah’s family went inside, and {G} shut the door." },
    { bg: "flood", it: [["@ark", 50, 52, 2.4, "rock"], ["🌧️", 24, 22, .9, "float"], ["🌧️", 76, 24, .9, "float", .6]], t: "It rained for 40 days and 40 nights. Water covered even the mountains. But the ark floated safely, and everyone inside it was safe." },
    { bg: "rainbow", it: [["@ark", 30, 66, 1.8, "float"], ["🕊️", 72, 40, .9, "fly"], ["👴🏾", 60, 74, 1, "jump"], ["🐑", 80, 80, .7, "bob"]], t: "At last the water went down, and everyone came out! {G} put a rainbow in the sky as a promise: he will never again flood the whole earth." }
  ],
  lesson: "{G} protects people who obey him, even when others laugh at them.",
  verse: ["Noah did everything just as {G} had told him.", "Genesis 6:22"],
  try: "When your parents ask you to do something, do it right away, just like Noah.",
  game: {
    type: "match", name: "Two by Two", back: "@ark",
    prompt: "Bring the animals into the ark two by two! Find the matching pairs.",
    items: ["🦁", "🐘", "🦒", "🐑", "🦓", "🐪"],
    end: "All the animals are safe inside the ark!"
  },
  quiz: [
    ["How many people were saved in the ark?", ["2", "8", "100"], 1],
    ["How long did it rain?", ["1 day", "7 years", "40 days and 40 nights"], 2],
    ["What did {G} put in the sky as a promise?", ["A rainbow", "A big moon", "A cloud shaped like a boat"], 0]
  ],
  study: {
    p: [
      "By Noah’s day the earth was “filled with violence.” Rebel angels had come to earth and fathered violent sons called Nephilim, and human thinking had become “only bad, all the time” (Genesis 6:4, 5). {G} decided to bring an end to that wicked world, but he did not overlook the one family that stood out.",
      "Noah “walked with the true God.” {G} gave him detailed instructions for an ark about 133 metres long, with three decks, a door, and a window. Building it with hand tools took decades, while Noah also served as “a preacher of righteousness” (2 Peter 2:5). People ignored him, busy with eating, drinking and marrying, until the flood came (Matthew 24:38, 39).",
      "Noah obeyed in every detail. The animals came, his family of eight entered, and {G} shut the door. For 40 days and nights rain poured down until the waters covered the mountains. About a year later, Noah’s family stepped onto a cleansed earth. Noah’s first act was to worship {G}, and {G} made a covenant, sealed with the rainbow, never again to destroy all flesh with a flood.",
      "Jesus said that our time would be like Noah’s day. The account reminds us that {G} sees the faithful, keeps his word, and has the power to protect those who listen to him."
    ],
    life: [
      ["Obey in the details", "Noah did “just so.” Following {G}’s guidance carefully, even in small matters, builds the faith we will need for big tests."],
      ["Keep going when others mock", "Noah worked and preached for years with little response. Doing right does not depend on applause."],
      ["Protect the family", "The ark saved a family together. Daily worship, honest talk and shared goals are ways to build a spiritual “ark” at home."]
    ],
    reflect: [
      "Why do you think it took so much faith to build an ark when no flood had ever happened?",
      "In what ways is our world today similar to the world before the flood (Matthew 24:37-39)?",
      "What “distractions” could make us ignore {G}’s warnings, as people did in Noah’s day?"
    ],
    together: [
      "Which animal would you most like to help into the ark?",
      "How do you think Noah felt when people laughed at him?",
      "When you see a rainbow, what can it remind you about {G}?"
    ]
  }
});

STORIES.push({
  id: "abraham", part: "people", icon: "⭐", sticker: "🌟", short: "Abraham",
  title: "Abraham, {G}’s Friend", ref: "Genesis 12, 15, 17 and 21",
  blurb: "Count the stars with Abraham and learn that {G} always keeps his promises.",
  scenes: [
    { bg: "city", it: [["👳🏾", 36, 64, 1.4, "bob"], ["🧕🏾", 60, 66, 1.3, "bob", .4], ["🏘️", 80, 52, 1.2, "float"]], t: "Abram lived in the big city of Ur. He loved {G}. One day {G} told him: “Leave your home and go to a land that I will show you.”" },
    { bg: "desert", it: [["👳🏾", 24, 66, 1.2, "walk"], ["🧕🏾", 40, 68, 1.1, "walk", .3], ["🐪", 62, 62, 1.4, "walk", .6], ["🐑", 80, 74, .8, "walk", .2], ["⛺", 86, 46, .9, "float"]], t: "Abram obeyed. He packed up his tents and animals and traveled with his wife, Sarai, all the way to the land of Canaan. They lived in tents." },
    { bg: "night", it: [["⭐", 18, 22, .5, "twinkle"], ["⭐", 34, 34, .4, "twinkle", .3], ["⭐", 52, 20, .6, "twinkle", .6], ["⭐", 70, 32, .4, "twinkle", .9], ["⭐", 86, 20, .5, "twinkle", .2], ["⭐", 60, 46, .35, "twinkle", 1.1], ["👳🏾", 40, 70, 1.3, "bob"]], t: "One night {G} said: “Look up at the sky and count the stars, if you can. Your family will be that many!”" },
    { bg: "night", it: [["👳🏾", 36, 66, 1.3, "bob"], ["🧕🏾", 60, 66, 1.3, "bob", .4], ["❤️", 48, 40, .7, "pulse"], ["⭐", 22, 24, .5, "twinkle"], ["⭐", 78, 22, .5, "twinkle", .5]], t: "Abram and Sarai were old, and they had no children. But Abram believed {G}. {G} changed his name to Abraham, which means “father of many.”" },
    { bg: "camp", it: [["👴🏾", 30, 64, 1.3, "bob"], ["👵🏾", 66, 64, 1.3, "bob", .3], ["👶🏾", 48, 46, 1, "jump"], ["⛺", 86, 52, 1, "float"]], t: "When Abraham was 100 years old, his wife Sarah had a baby boy named Isaac! Sarah laughed with joy. {G} always keeps his promises." },
    { bg: "camp", it: [["👳🏾", 40, 64, 1.4, "bob"], ["💛", 62, 40, .8, "pulse"], ["✨", 26, 34, .7, "twinkle"], ["✨", 76, 26, .6, "twinkle", .5]], t: "Abraham trusted {G} all his life. The Bible calls him “{G}’s friend.” You can be {G}’s friend too!" }
  ],
  lesson: "{G} always keeps his promises. We can trust him, just like Abraham did.",
  verse: ["Abraham put faith in {G}, and he came to be called {G}’s friend.", "James 2:23"],
  try: "Look at the stars tonight and thank {G} for keeping his promises.",
  game: {
    type: "serve", name: "Count the Stars", bg: "night", n: 20, from: "⭐", dim: true,
    prompt: "Can you count the stars? Tap each one to make it shine!",
    end: "You counted 20 stars! But the sky has more stars than anyone can count. {G} kept his promise to Abraham!"
  },
  quiz: [
    ["Which city did Abraham leave?", ["Egypt", "Ur", "Eden"], 1],
    ["What did {G} tell Abraham to try to count?", ["The stars", "His sheep", "His coins"], 0],
    ["What was the name of Abraham and Sarah’s son?", ["Noah", "Moses", "Isaac"], 2]
  ],
  study: {
    p: [
      "Abram lived in Ur of the Chaldeans, a wealthy city with comfortable homes. When {G} told him to leave, he went “although not knowing where he was going” (Hebrews 11:8). With Sarai, his father Terah and his nephew Lot, he journeyed hundreds of kilometres and spent the rest of his life living in tents.",
      "{G} promised that Abram’s offspring would become a great nation and that all the families of the earth would be blessed through him (Genesis 12:2, 3). Years passed and the couple remained childless. One night {G} took Abram outside: “Look up at the heavens and count the stars, if you are able… So your offspring will become.” Abram “put faith in {G}, and He counted it to him as righteousness” (Genesis 15:5, 6).",
      "When Abram was 99, {G} renamed him Abraham, “father of a crowd,” and Sarai became Sarah. A year later Isaac was born. Sarah, who had once laughed in disbelief, now laughed for joy (Genesis 21:6).",
      "Abraham’s faith was tested many times, yet he kept trusting. The Bible gives him a title few humans have ever received: “{G}’s friend” (James 2:23). That friendship is open to us as well."
    ],
    life: [
      ["Faith means acting", "Abraham’s trust showed in his steps: packing up, moving, waiting. Faith grows when we act on {G}’s promises, not just talk about them."],
      ["Waiting is part of trust", "Isaac came 25 years after the first promise. Delays do not mean {G} has forgotten."],
      ["Friendship needs time", "Abraham talked with {G} and listened. Daily prayer and Bible reading are how a friendship with {G} grows."]
    ],
    reflect: [
      "What comforts did Abraham and Sarah give up, and what did they gain?",
      "Which promise of {G} do you find hardest to wait for? How can Abraham’s example help?",
      "What does it mean to you personally to be called {G}’s friend?"
    ],
    together: [
      "How many stars do you think there are in the sky?",
      "What does it mean to keep a promise?",
      "What is one promise {G} has made that you are happy about?"
    ]
  }
});

STORIES.push({
  id: "rebekah", part: "people", icon: "🐫", sticker: "🐫", short: "Rebekah",
  title: "Kind Rebekah at the Well", ref: "Genesis 24",
  blurb: "Ten thirsty camels and one very kind girl.",
  scenes: [
    { bg: "camp", it: [["👴🏾", 30, 64, 1.3, "bob"], ["🧔🏾", 56, 66, 1.3, "bob", .4], ["🐪", 82, 62, 1.3, "bob", .7]], t: "Abraham wanted a good wife for his son Isaac, a woman who loved {G}. He sent his trusted servant on a long trip with ten camels." },
    { bg: "desert", it: [["🧎🏾", 36, 68, 1.3, "bob"], ["🐪", 72, 62, 1.3, "bob"], ["🐫", 86, 70, 1.1, "bob", .5], ["🏺", 18, 76, .8, "float"], ["✨", 40, 36, .7, "twinkle"]], t: "At a well, the servant prayed: “Please, {G}, let the right girl offer water to me and to my camels too.”" },
    { bg: "desert", it: [["🧕🏾", 40, 64, 1.4, "walk"], ["🏺", 56, 50, .7, "bob"], ["🧔🏾", 76, 66, 1.3, "bob"]], t: "Before he finished praying, a girl named Rebekah came with her water jar. She gave him a drink and said: “I will bring water for your camels too!”" },
    { bg: "desert", it: [["🧕🏾", 22, 64, 1.2, "jump"], ["🐪", 50, 62, 1.2, "bob"], ["🐫", 70, 66, 1.1, "bob", .3], ["🐪", 88, 60, 1, "bob", .6], ["💧", 36, 46, .6, "bob"], ["💧", 60, 42, .5, "bob", .4]], t: "Ten thirsty camels drink a lot of water! Rebekah ran back and forth to the well again and again until all the camels had enough." },
    { bg: "dawn", it: [["🧕🏾", 40, 64, 1.4, "bob"], ["👳🏾", 62, 64, 1.4, "bob", .5], ["❤️", 51, 38, .7, "pulse"], ["🐪", 86, 66, 1, "bob"]], t: "The servant thanked {G}. Rebekah agreed to go and marry Isaac. Isaac loved her very much." }
  ],
  lesson: "{G} loves it when we are kind and helpful, even more than people ask us to be.",
  verse: ["There is more happiness in giving than there is in receiving.", "Acts 20:35"],
  try: "Help someone today without being asked: carry something, share, or set the table.",
  game: {
    type: "serve", name: "Water the Camels", bg: "desert", n: 10, from: "🐫", gift: "💧",
    prompt: "Help Rebekah give water to all 10 thirsty camels!",
    end: "All 10 camels are happy! Rebekah was kind and worked hard, even though no one asked her to."
  },
  quiz: [
    ["How many camels did the servant bring?", ["2", "10", "50"], 1],
    ["What did Rebekah offer to do?", ["Give gold", "Bake bread", "Bring water for the man and his camels"], 2],
    ["Who did Rebekah marry?", ["Isaac", "Noah", "Adam"], 0]
  ],
  study: {
    p: [
      "Abraham did not want Isaac to marry a Canaanite woman who did not worship {G}. So he sent his oldest servant to his relatives in Mesopotamia, a journey of about 800 kilometres, with ten camels loaded with gifts.",
      "Arriving at a well near the city of Nahor in the evening, the servant prayed for a specific sign: a young woman who would not only give him a drink but also offer to water his camels. A thirsty camel can drink a great deal, so this was no small task (Genesis 24:12-14).",
      "Before he finished praying, Rebekah arrived. She quickly gave him a drink and said, “I will also draw water for your camels until they finish drinking.” She “kept running back to the well,” again and again. Her kindness was generous, energetic and freely given.",
      "When the servant explained his mission, Rebekah’s family recognised {G}’s hand. Asked if she would go, Rebekah answered simply, “I am willing to go.” Isaac loved her and was comforted after his mother’s death (Genesis 24:58, 67)."
    ],
    life: [
      ["Go the extra mile", "Rebekah did more than was asked. Small, generous acts at home, at work or at school make others feel valued."],
      ["Pray about decisions", "The servant asked {G} for guidance before acting. Big and small choices go better when we pray first."],
      ["Character matters most", "The servant looked for kindness and faith, not wealth or looks. These qualities are what make a good friend and a good partner."]
    ],
    reflect: [
      "What does Rebekah’s willingness to “keep running” tell you about her character?",
      "How can we show hospitality to strangers today?",
      "Rebekah made a big decision quickly. What helped her be so sure?"
    ],
    together: [
      "Why do you think the camels were so thirsty?",
      "What is a kind thing you can do for someone in our family today?",
      "How do you feel when someone helps you without being asked?"
    ]
  }
});
