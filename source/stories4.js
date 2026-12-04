/* Stories 16–20: Esther, Daniel, Jonah, Jesus is born, Boy Jesus */
STORIES.push({
  id: "esther", part: "kings", icon: "👸🏾", sticker: "👸🏾", short: "Queen Esther",
  title: "Brave Queen Esther", ref: "Esther 2 to 8",
  blurb: "A brave queen speaks up to save her people.",
  scenes: [
    { bg: "city", it: [["👧🏾", 40, 64, 1.3, "bob"], ["👳🏾", 62, 62, 1.4, "bob", .3], ["💛", 51, 36, .6, "pulse"]], t: "Esther was a Jewish girl. Her mother and father had died, so her older cousin Mordecai raised her like his own daughter." },
    { bg: "palace", it: [["👸🏾", 40, 60, 1.5, "bob"], ["🤴🏾", 64, 60, 1.5, "bob", .4], ["👑", 40, 34, .7, "float"]], t: "King Ahasuerus of Persia chose Esther to be his queen. She was beautiful, and she was also humble and wise." },
    { bg: "palace", it: [["😠", 62, 44, 1, "shake"], ["🧔🏾", 62, 66, 1.3, "shake"], ["📜", 32, 62, .9, "float"]], t: "A proud man named Haman hated Mordecai. Haman tricked the king into making a law to destroy all the Jews!" },
    { bg: "palace", it: [["👸🏾", 40, 62, 1.4, "bob"], ["👳🏾", 66, 64, 1.2, "bob", .3], ["😟", 40, 36, .7, "float"]], t: "Mordecai said to Esther: “Maybe you became queen for a time like this.” But anyone who went to the king without being called could be put to death!" },
    { bg: "palace", it: [["👸🏾", 30, 62, 1.4, "walk"], ["🤴🏾", 72, 58, 1.5, "bob"], ["🙏🏾", 30, 36, .7, "pulse"], ["✨", 54, 40, .7, "twinkle"]], t: "Esther asked her people to fast and pray. Then she bravely went to the king. He held out his golden sceptre, and she was safe!" },
    { bg: "palace", it: [["👸🏾", 34, 62, 1.4, "jump"], ["🤴🏾", 62, 60, 1.4, "bob"], ["🎉", 50, 32, .9, "pulse"], ["❤️", 82, 40, .6, "pulse"]], t: "At a special dinner, Esther told the king about Haman’s wicked plan. The king stopped Haman, and {G}’s people were saved!" }
  ],
  lesson: "{G} helps us be brave to do what is right, even when we feel scared.",
  verse: ["Who knows whether it is for a time like this that you have become queen?", "Esther 4:14"],
  try: "Be brave today: say something kind to someone who needs a friend.",
  game: {
    type: "choose", name: "Brave Choices", bg: "palace",
    prompt: "Be brave and wise like Queen Esther!",
    rounds: [
      ["👸🏾", "Esther learns her people are in danger. What should she do first?", [["Hide and say nothing", false, "Esther chose to be brave."], ["Ask everyone to pray, and pray herself", true, "Yes! Esther and her people fasted and prayed."]]],
      ["🤴🏾", "Esther stands before the king. How should she speak?", [["Kindly and respectfully", true, "Esther was respectful and wise."], ["Shouting and angry", false, "Hmm. Esther was calm and wise."]]],
      ["🏫", "Someone at school is being teased. What would a brave person like Esther do?", [["Laugh along with the others", false, "Think again. Esther stood up for others."], ["Speak up kindly or tell a teacher", true, "That is real courage!"]]]
    ],
    end: "Brave and wise, just like Queen Esther!"
  },
  quiz: [
    ["Who raised Esther?", ["Her cousin Mordecai", "King Ahasuerus", "Haman"], 0],
    ["What did Esther and her people do before she went to the king?", ["They had a party", "They fasted and prayed", "They ran away"], 1],
    ["What happened at the end?", ["Esther went back home", "Haman became king", "{G}’s people were saved"], 2]
  ],
  study: {
    p: [
      "In the Persian capital of Shushan lived Mordecai, a Jew, who had raised his orphaned cousin Hadassah, also called Esther. When King Ahasuerus (Xerxes I) sought a new queen, Esther was chosen. On Mordecai’s advice she did not reveal her nationality.",
      "Haman, the king’s chief official, was enraged that Mordecai would not bow to him. He obtained a royal decree to annihilate all Jews in the empire on a single day. Mordecai urged Esther to plead with the king, adding: “Who knows whether it is for a time like this that you have attained to royal position?” (Esther 4:14).",
      "To appear before the king uninvited could mean death. Esther asked the Jews to fast for three days and resolved: “If I must perish, I will perish.” The king extended his golden sceptre. Rather than blurting out her request, she wisely invited the king and Haman to two banquets. At the second she exposed Haman’s plot.",
      "Haman was executed, Mordecai was promoted, and a new decree allowed the Jews to defend themselves. {G}’s name does not appear in the book of Esther, yet his protection of his people is unmistakable."
    ],
    life: [
      ["Courage with wisdom", "Esther was brave but not reckless. She prayed, planned, and chose her moment carefully."],
      ["Our position has a purpose", "Wherever we are, at school, at work or in the family, we may be there to help someone in a way only we can."],
      ["Modesty in success", "Esther stayed humble and kept listening to Mordecai even as a queen."]
    ],
    reflect: [
      "What did Esther risk, and what helped her overcome fear?",
      "How can we be courageous but still respectful when we need to speak up?",
      "How does the book of Esther show {G}’s care even though his name is not mentioned?"
    ],
    together: [
      "What made Esther brave?",
      "When is it hard for you to speak up?",
      "Who is someone we can pray for this week?"
    ]
  }
});

STORIES.push({
  id: "daniel", part: "kings", icon: "🦁", sticker: "🦁", short: "Daniel",
  title: "Daniel in the Lions’ Pit", ref: "Daniel 6",
  blurb: "Daniel kept praying, and {G} shut the lions’ mouths.",
  scenes: [
    { bg: "palace", it: [["🧔🏾", 40, 62, 1.4, "bob"], ["🤴🏾", 66, 60, 1.4, "bob", .4], ["🙏🏾", 40, 36, .7, "pulse"]], t: "Daniel loved {G} and prayed to him three times every day. King Darius liked Daniel very much and made him a top leader." },
    { bg: "palace", it: [["😠", 24, 56, .9, "shake"], ["😠", 40, 50, .9, "shake", .3], ["📜", 64, 56, 1, "float"], ["🦁", 82, 72, .9, "bob"]], t: "Other leaders were jealous. They tricked the king into making a law: for 30 days, pray only to the king. Anyone who broke it would be thrown to the lions!" },
    { bg: "city", it: [["🪟", 50, 40, 1.4, "float"], ["🧎🏾", 50, 68, 1.3, "bob"], ["✨", 72, 30, .6, "twinkle"]], t: "Daniel knew about the law. But he went home, opened his window toward Jerusalem, and prayed to {G}, just as he always did." },
    { bg: "night", it: [["🦁", 24, 70, 1.3, "bob"], ["🦁", 76, 72, 1.3, "bob", .5], ["🧔🏾", 50, 62, 1.3, "bob"]], t: "The men told the king. The king was very sad, but he could not change his law. Daniel was thrown into the lions’ pit." },
    { bg: "night", it: [["🤴🏾", 50, 60, 1.4, "shake"], ["🌙", 76, 24, .8, "float"], ["😟", 50, 34, .6, "float"]], t: "The king could not sleep all night. Early in the morning he ran to the pit and called: “Daniel! Was your God able to save you?”" },
    { bg: "dawn", it: [["🦁", 22, 72, 1.2, "float"], ["😴", 22, 52, .5, "float"], ["🦁", 78, 72, 1.2, "float", .4], ["🧔🏾", 50, 62, 1.4, "jump"], ["✨", 50, 34, .9, "glow"]], t: "“Yes! {G} sent his angel and shut the lions’ mouths!” Daniel was not hurt at all. The king told everyone to respect Daniel’s God." }
  ],
  lesson: "Keep praying to {G} every day. He listens, and he can protect us.",
  verse: ["Pray constantly.", "1 Thessalonians 5:17"],
  try: "Pray three times today: in the morning, at lunch, and before bed.",
  game: {
    type: "match", name: "Daniel’s Memory Game",
    prompt: "Find the matching pairs from Daniel’s story!",
    items: ["🦁", "🙏🏾", "🪟", "👑", "📜", "🌙"],
    end: "{G} protected Daniel because he kept on praying!"
  },
  quiz: [
    ["How often did Daniel pray?", ["Once a year", "Three times a day", "Never"], 1],
    ["What happened to Daniel because he prayed?", ["He was thrown into the lions’ pit", "He became king", "He went on a boat"], 0],
    ["Who shut the lions’ mouths?", ["The king", "Daniel’s friends", "{G}’s angel"], 2]
  ],
  study: {
    p: [
      "Daniel was by now an old man, having served faithfully in Babylon for decades. Under Darius the Mede he was one of three high officials and was about to be placed over the whole kingdom, because “an extraordinary spirit was in him” (Daniel 6:3).",
      "Jealous officials could find no fault in his work, so they targeted his worship. They persuaded the king to sign an irrevocable decree: for 30 days, anyone who petitioned any god or man other than the king would be thrown into the lions’ pit.",
      "Daniel did not hide and did not make a show. He went home and, with his roof chamber windows open toward Jerusalem, knelt and prayed three times a day, “as he had regularly done before this” (Daniel 6:10). His enemies reported him, and the distressed king was bound by his own law.",
      "After a sleepless night, Darius rushed to the pit. Daniel replied: “My God sent his angel and shut the mouth of the lions.” Darius then decreed that people throughout his realm should fear the God of Daniel, “the living God” (Daniel 6:22, 26)."
    ],
    life: [
      ["Routines protect faith", "Daniel’s habit of prayer was already in place before the test. Regular spiritual routines give strength when pressure comes."],
      ["Integrity silences critics", "His enemies could find no fault in his work. Being honest and hardworking honours {G}."],
      ["Loyalty without arrogance", "Daniel respected the king but obeyed {G} first, calmly and without rebellion."]
    ],
    reflect: [
      "Why didn’t Daniel just pray secretly for 30 days?",
      "What spiritual routines does your family have, and how could you strengthen them?",
      "How can we be respectful toward authorities while keeping {G} first (Acts 5:29)?"
    ],
    together: [
      "How do you think Daniel felt in the lions’ pit?",
      "When are the times we can pray during the day?",
      "What would you like to thank {G} for right now?"
    ]
  }
});

STORIES.push({
  id: "jonah", part: "kings", icon: "🐋", sticker: "🐋", short: "Jonah",
  title: "Jonah and the Big Fish", ref: "Jonah 1 to 4",
  blurb: "Jonah ran away, but {G} gave him a second chance.",
  scenes: [
    { bg: "city", it: [["👳🏾", 34, 62, 1.4, "bob"], ["🏙️", 72, 54, 1.4, "float"], ["💬", 50, 34, .8, "pulse"]], t: "{G} told the prophet Jonah: “Go to the big city of Nineveh. Warn the people to stop doing bad things.”" },
    { bg: "seaday", it: [["⛵", 56, 62, 1.6, "rock"], ["👳🏾", 52, 52, .8, "bob"], ["🐟", 26, 84, .5, "swim"]], t: "But Jonah did not want to go. He got on a ship sailing the opposite way, to Tarshish!" },
    { bg: "storm", it: [["⛵", 50, 58, 1.6, "rock"], ["⛈️", 26, 22, 1, "shake"], ["⛈️", 76, 26, .9, "shake", .4], ["😨", 50, 40, .7, "shake"]], t: "{G} sent a great storm. The ship was about to break apart. Jonah said: “It is my fault. Throw me into the sea, and it will become calm.”" },
    { bg: "under", it: [["🐋", 54, 52, 2.6, "swim"], ["👳🏾", 22, 34, .8, "sink"], ["🐠", 82, 80, .6, "swim", .5]], t: "The sailors threw Jonah into the sea, and the storm stopped. Then {G} sent a big fish to swallow Jonah!" },
    { bg: "under", it: [["🐋", 50, 54, 2.8, "float"], ["🙏🏾", 50, 54, .7, "pulse"], ["🫧", 30, 30, .6, "rise"], ["🫧", 70, 26, .5, "rise", .5]], t: "Inside the fish for three days and three nights, Jonah prayed to {G}. Then the fish spat Jonah out onto dry land!" },
    { bg: "city", it: [["👳🏾", 26, 62, 1.3, "bob"], ["👨🏾", 52, 66, 1.1, "bob", .3], ["👩🏾", 70, 66, 1.1, "bob", .5], ["❤️", 50, 36, .8, "pulse"]], t: "This time Jonah obeyed and went to Nineveh. The people listened and changed their ways, so {G} did not destroy them. {G} is merciful!" }
  ],
  lesson: "It is always best to obey {G}. And {G} is merciful; he gives people a second chance.",
  verse: ["{G} does not want anyone to be destroyed, but wants everyone to repent.", "2 Peter 3:9"],
  try: "If you make a mistake today, say sorry and try again.",
  game: {
    type: "choose", name: "Which Way, Jonah?", bg: "seaday",
    prompt: "Help Jonah make good choices!",
    rounds: [
      ["👳🏾", "{G} says: “Go to Nineveh.” Which way should Jonah go?", [["On a ship to Tarshish", false, "That is what Jonah did at first. It did not go well!"], ["To Nineveh, as {G} said", true, "Yes! Obeying is the best way."]]],
      ["🐋", "Jonah is inside the big fish. What should he do?", [["Pray to {G} and say sorry", true, "Jonah prayed, and {G} heard him."], ["Give up", false, "{G} gives second chances. Try again!"]]],
      ["🏙️", "The people of Nineveh are sorry for the bad things they did. What does {G} do?", [["Stays angry forever", false, "Not {G}! He is merciful."], ["Shows them mercy", true, "{G} loves to forgive people who change."]]]
    ],
    end: "{G} gives second chances. Let’s try to obey him the first time!"
  },
  quiz: [
    ["Where did {G} send Jonah?", ["Egypt", "Nineveh", "Bethlehem"], 1],
    ["How long was Jonah inside the big fish?", ["Three days and three nights", "One hour", "A whole year"], 0],
    ["What did the people of Nineveh do?", ["They chased Jonah away", "They built a ship", "They changed their bad ways"], 2]
  ],
  study: {
    p: [
      "Nineveh, capital of Assyria, was notorious for cruelty. When {G} commissioned Jonah to preach there, Jonah fled toward Tarshish, perhaps in Spain, in the opposite direction (Jonah 1:3).",
      "A violent storm threatened the ship. When lots revealed Jonah as the cause, he admitted that he was running from {G} and told the sailors to throw him overboard. Reluctantly they did, and the sea calmed. {G} appointed a great fish to swallow him. From inside it Jonah prayed a heartfelt prayer, ending: “Salvation belongs to {G}” (Jonah 2:9).",
      "Given a second chance, Jonah went to Nineveh and proclaimed: “Only 40 days more, and Nineveh will be overthrown.” From the king down, the people repented in sackcloth, and {G} spared the city.",
      "Jonah was angry. So {G} made a bottle-gourd plant grow to shade him, then let it wither. Jonah grieved over the plant, and {G} reasoned: should He not feel sorry for Nineveh, with more than 120,000 people who did not know right from wrong, and many animals as well? (Jonah 4:10, 11). Jesus later pointed to Jonah’s three days in the fish as a sign of his own resurrection (Matthew 12:40)."
    ],
    life: [
      ["You cannot outrun {G}", "Avoiding a hard assignment usually creates bigger storms. Facing it with prayer is better."],
      ["Second chances are real", "{G} did not discard Jonah. If we have made mistakes, {G} still wants to use us."],
      ["Share {G}’s mercy", "Jonah cared more about a plant than about people. {G} invites us to see others, even difficult people, as he does."]
    ],
    reflect: [
      "Why do you think Jonah ran away? Have you ever wanted to avoid something {G} asks?",
      "What does {G}’s question at the end of the book teach about his feelings for people?",
      "Are there people we find hard to show mercy to? How can we change that?"
    ],
    together: [
      "What would it be like inside a big fish?",
      "Why is it best to obey the first time?",
      "Can you think of a time someone gave you a second chance?"
    ]
  }
});

STORIES.push({
  id: "jesusborn", part: "jesus", icon: "👶🏾", sticker: "👶🏾", short: "Jesus Is Born",
  title: "Jesus Is Born", ref: "Luke 1 and 2",
  blurb: "Angels bring good news to shepherds at night.",
  scenes: [
    { bg: "light", it: [["✨", 66, 36, 1.4, "glow"], ["🧕🏾", 38, 62, 1.5, "bob"]], t: "An angel named Gabriel came to a young woman named Mary. He said: “You will have a baby boy. He will be called the Son of God. Name him Jesus.”" },
    { bg: "desert", it: [["🫏", 40, 64, 1.4, "walk"], ["🧕🏾", 40, 50, .9, "bob"], ["👳🏾", 66, 64, 1.3, "walk", .3]], t: "Mary married Joseph. The ruler ordered everyone to register in their family’s hometown, so they made the long trip to Bethlehem." },
    { bg: "nightcity", it: [["🏘️", 70, 56, 1.4, "float"], ["🧕🏾", 30, 64, 1.2, "bob"], ["👳🏾", 46, 64, 1.2, "bob", .3], ["🐄", 84, 76, .8, "bob"]], t: "Bethlehem was very crowded. There was no room for them in the lodging place, so they stayed where the animals were kept." },
    { bg: "nightcity", it: [["👶🏾", 50, 62, 1.2, "float"], ["🌾", 50, 76, 1.3, "float"], ["🧕🏾", 28, 62, 1.2, "bob"], ["🐑", 76, 74, .8, "bob"], ["💛", 50, 38, .6, "pulse"]], t: "There, Jesus was born! Mary wrapped him in cloth and laid him in a manger, a feeding box for animals." },
    { bg: "nightfield", it: [["🧔🏾", 30, 66, 1.2, "shake"], ["🐑", 52, 74, .8, "bob"], ["🐑", 66, 76, .7, "bob", .4], ["✨", 60, 28, 1.3, "glow"], ["✨", 30, 30, .7, "twinkle"], ["✨", 84, 36, .6, "twinkle", .5]], t: "That night, shepherds were watching their sheep in the fields. An angel appeared: “Good news! The Saviour has been born in Bethlehem!” Many angels praised {G}." },
    { bg: "nightcity", it: [["🧔🏾", 26, 64, 1.2, "walk"], ["🐑", 40, 74, .7, "walk", .3], ["👶🏾", 66, 64, 1, "float"], ["🧕🏾", 82, 62, 1.1, "bob"], ["✨", 66, 40, .7, "twinkle"]], t: "The shepherds hurried to Bethlehem and found baby Jesus, just as the angel had said. Then they told everyone the good news!" }
  ],
  lesson: "Jesus is {G}’s Son. {G} sent him to the earth because he loves us so much.",
  verse: ["{G} loved the world so much that he gave his only-begotten Son.", "John 3:16"],
  try: "Tell someone the good news: {G} sent Jesus because he loves us.",
  game: {
    type: "journey", name: "Hurry to Bethlehem", mode: "walk", bg: "nightfield", n: 6, walker: "🧔🏾",
    action: "Hurry!", count: "Steps",
    prompt: "Help the shepherds hurry to Bethlehem to see baby Jesus!",
    decor: [["🐑", 8, 70, .7, "bob"], ["🏘️", 90, 60, 1.2, "float"], ["✨", 30, 28, .8, "twinkle"], ["✨", 64, 22, .7, "twinkle", .5]],
    end: "The shepherds found baby Jesus, just as the angel said!"
  },
  quiz: [
    ["Who told Mary she would have a baby?", ["A shepherd", "The angel Gabriel", "King Herod"], 1],
    ["In which town was Jesus born?", ["Bethlehem", "Nineveh", "Jericho"], 0],
    ["Where did Mary lay baby Jesus?", ["In a palace bed", "In a basket on a river", "In a manger"], 2]
  ],
  study: {
    p: [
      "The angel Gabriel was sent to Nazareth to a virgin named Mary, engaged to Joseph. He told her she would conceive by holy spirit, {G}’s active force, and give birth to a son who would be called “Son of the Most High,” and who would rule as King forever (Luke 1:31-35). Mary humbly replied: “Look! {G}’s slave girl! May it happen to me according to your declaration.”",
      "A decree from Caesar Augustus required everyone to register in their own city. Joseph, of David’s family line, travelled with the pregnant Mary about 150 kilometres to Bethlehem, fulfilling the prophecy of Micah 5:2. There was no room in the lodging place, and when Jesus was born, Mary laid him in a manger.",
      "Shepherds living out of doors and keeping watch over their flocks by night were the first to hear (Luke 2:8). That detail suggests a season warmer than December, when flocks would usually be sheltered. An angel announced “good news of a great joy,” and a multitude of angels praised {G}: “Glory in the heights above to God, and on earth peace among men of goodwill.”",
      "The shepherds went quickly, found the baby just as described, and spread the message. Mary “began to preserve all these sayings, drawing conclusions in her heart” (Luke 2:19)."
    ],
    life: [
      ["Humble willingness", "Mary accepted an assignment that would bring her both joy and difficulty. Being willing is more important than being important."],
      ["{G} values the humble", "The first announcement went not to kings but to ordinary shepherds working the night shift."],
      ["Share good news", "The shepherds could not keep it to themselves. Good news about {G} and his Kingdom is meant to be shared."]
    ],
    reflect: [
      "What does Mary’s reply to Gabriel teach about humility?",
      "Why might {G} have chosen shepherds to hear the news first?",
      "Like Mary, how can we “preserve” and think deeply about what we learn from {G}’s Word?"
    ],
    together: [
      "How do you think the shepherds felt when they saw the angels?",
      "Why did {G} send Jesus to the earth?",
      "Who can we tell about Jesus this week?"
    ]
  }
});

STORIES.push({
  id: "boyjesus", part: "jesus", icon: "📜", sticker: "📜", short: "Boy Jesus",
  title: "Young Jesus in the Temple", ref: "Luke 2:41-52",
  blurb: "Mary and Joseph search for three days. Where is Jesus?",
  scenes: [
    { bg: "desert", it: [["👦🏾", 30, 66, 1.1, "walk"], ["🧕🏾", 50, 64, 1.3, "walk", .3], ["👳🏾", 70, 64, 1.3, "walk", .5], ["🫏", 88, 70, .9, "walk"]], t: "When Jesus was 12 years old, his family traveled to Jerusalem for the Passover festival, as they did every year." },
    { bg: "dusk", it: [["🧕🏾", 38, 64, 1.3, "shake"], ["👳🏾", 60, 64, 1.3, "shake", .3], ["😟", 50, 36, .8, "float"], ["❓", 76, 38, .7, "float"]], t: "On the way home, Mary and Joseph thought Jesus was with their relatives. But after a whole day, they could not find him anywhere!" },
    { bg: "city", it: [["🔍", 50, 36, 1, "sway"], ["🧕🏾", 30, 64, 1.2, "walk"], ["👳🏾", 66, 64, 1.2, "walkl", .3]], t: "They hurried back to Jerusalem and looked for him for three days." },
    { bg: "temple", it: [["👦🏾", 50, 64, 1.2, "bob"], ["👴🏾", 24, 62, 1.2, "bob", .3], ["👴🏾", 78, 62, 1.2, "bob", .6], ["📜", 50, 40, .8, "float"]], t: "At last they found him in the temple, sitting with the teachers, listening and asking questions. Everyone was amazed at how well he understood!" },
    { bg: "temple", it: [["🧕🏾", 34, 62, 1.4, "bob"], ["👦🏾", 60, 66, 1.1, "bob", .4], ["💬", 48, 36, .7, "pulse"]], t: "Mary said: “We were so worried!” Jesus answered: “Did you not know that I must be in the house of my Father?”" },
    { bg: "hills", it: [["👦🏾", 50, 64, 1.3, "jump"], ["🧕🏾", 28, 64, 1.2, "bob"], ["👳🏾", 74, 64, 1.2, "bob", .4], ["❤️", 50, 36, .7, "pulse"]], t: "Jesus went home with them and kept obeying his parents. He grew wiser and taller, and {G} and people loved him more and more." }
  ],
  lesson: "Jesus loved learning about his Father, and he obeyed his parents. We can do the same!",
  verse: ["Jesus kept growing in wisdom and in size, and in favour with {G} and people.", "Luke 2:52"],
  try: "Ask a grown-up one question about {G} today.",
  game: {
    type: "find", name: "Where Is Jesus?", bg: "city", cells: 12,
    prompt: "Help Mary and Joseph look for Jesus! Lift the houses, trees and jars.",
    covers: ["🏠", "🏘️", "🌳", "🏺"],
    targets: [["👦🏾", "Found him! Jesus is in the temple, learning."]],
    extras: ["🐐", "🐈", "🕊️", "🐓"],
    end: "Jesus was in his Father’s house, learning about {G}!"
  },
  quiz: [
    ["How old was Jesus when he stayed in the temple?", ["5", "30", "12"], 2],
    ["Where did Mary and Joseph find Jesus?", ["In the temple", "At the market", "On a boat"], 0],
    ["What did Jesus do after they found him?", ["He ran away again", "He went home and obeyed his parents", "He stayed in Jerusalem"], 1]
  ],
  study: {
    p: [
      "Every year Joseph and Mary travelled to Jerusalem for the Passover, a journey of several days from Nazareth, often in a large caravan of relatives and friends. When Jesus was 12, they went as usual.",
      "Starting home, they assumed he was among their companions. After a day’s journey they realised he was missing and returned. After three days they found him in the temple, “sitting in the midst of the teachers, listening to them and questioning them.” All were astonished at his understanding and answers (Luke 2:46, 47).",
      "Mary expressed their anxiety. Jesus’ reply, “Did you not know that I must be in the house of my Father?”, shows that even as a boy he was aware of his special relationship with {G}. Yet he did not use that to set himself above his parents.",
      "“He went down with them and came to Nazareth, and he continued subject to them” (Luke 2:51). The perfect Son of God respected imperfect parents. The account closes by saying he kept progressing in wisdom and physical growth and in favour with {G} and men."
    ],
    life: [
      ["Curiosity about {G} is good", "Jesus listened and asked questions. Encourage children to bring their questions about {G} and the Bible."],
      ["Respect at home", "Jesus was perfect, yet he obeyed his parents. Respectful obedience is a mark of spiritual maturity, not weakness."],
      ["Growth is balanced", "Jesus grew in wisdom, in body, and in his relationships with {G} and people. All these areas matter."]
    ],
    reflect: [
      "What does this account teach about the importance of family worship and spiritual events?",
      "How can parents make it easy for young ones to ask questions about faith?",
      "In which of the four areas of Luke 2:52 would you like to grow this year?"
    ],
    together: [
      "How do you think Mary and Joseph felt while they were searching?",
      "What question would you like to ask about {G}?",
      "What is one way you can obey your parents happily this week?"
    ]
  }
});
