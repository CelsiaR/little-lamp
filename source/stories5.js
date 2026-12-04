/* Stories 21–25: Storm, Feeding the crowd, Good Samaritan, Lost sheep, Jairus’ daughter */
STORIES.push({
  id: "storm", part: "jesus", icon: "⛵", sticker: "⛵", short: "Calming the Storm",
  title: "Jesus Calms the Storm", ref: "Mark 4:35-41",
  blurb: "Big waves, scared friends, and three words: “Hush! Be quiet!”",
  scenes: [
    { bg: "lake", it: [["⛵", 50, 62, 1.8, "rock"], ["😴", 60, 50, .7, "float"], ["🌤️", 24, 26, .9, "float"]], t: "One evening, Jesus and his disciples got into a boat to cross the Sea of Galilee. Jesus was tired, so he fell asleep on a cushion at the back of the boat." },
    { bg: "storm", it: [["⛵", 50, 58, 1.8, "rock"], ["🌊", 20, 70, 1.2, "bob"], ["🌊", 80, 72, 1.2, "bob", .4], ["⛈️", 30, 22, 1, "shake"]], t: "Suddenly a great windstorm came! Huge waves crashed into the boat, and it began to fill with water." },
    { bg: "storm", it: [["😨", 34, 46, 1.1, "shake"], ["😨", 62, 42, 1, "shake", .3], ["⛵", 50, 68, 1.6, "rock"]], t: "The disciples were very afraid. They woke Jesus up: “Teacher, don’t you care? We are going to die!”" },
    { bg: "storm", it: [["🧔🏾", 50, 54, 1.6, "bob"], ["✋🏾", 72, 36, .9, "pulse"], ["🌊", 20, 76, 1, "bob"]], t: "Jesus stood up and said to the wind and the sea: “Hush! Be quiet!”" },
    { bg: "lake", it: [["⛵", 50, 62, 1.8, "float"], ["☀️", 78, 22, .9, "pulse"], ["😌", 50, 40, .8, "float"]], t: "At once the wind stopped, and everything became completely calm. Jesus asked: “Why are you so afraid? Do you still have no faith?”" },
    { bg: "lake", it: [["😮", 34, 42, 1, "bob"], ["😮", 64, 40, .9, "bob", .4], ["✨", 50, 26, .8, "twinkle"], ["⛵", 50, 66, 1.4, "float"]], t: "The disciples were amazed: “Who is this? Even the wind and the sea obey him!”" }
  ],
  lesson: "{G} gave Jesus power over the storms. Soon, as King of {G}’s Kingdom, Jesus will take away everything that makes us afraid.",
  verse: ["Do not be afraid, for I am with you.", "Isaiah 41:10"],
  try: "When you feel afraid, remember that {G} is with you. Talk to him in prayer.",
  game: {
    type: "serve", name: "Calm the Fears", bg: "storm", n: 12, from: "😨", to: "😌",
    prompt: "The disciples are scared! Tap each one to remind them: Jesus is with us!",
    end: "Everyone is calm now! {G} and Jesus are stronger than any storm."
  },
  quiz: [
    ["What was Jesus doing when the storm started?", ["Sleeping", "Fishing", "Eating"], 0],
    ["What did Jesus say to the wind and the sea?", ["“Go faster!”", "“Hush! Be quiet!”", "“Help!”"], 1],
    ["What happened when Jesus spoke?", ["It snowed", "The boat sank", "The wind stopped and it became calm"], 2]
  ],
  study: {
    p: [
      "After a long day of teaching by the sea, Jesus said, “Let us cross to the other shore.” Exhausted, he fell asleep on a cushion in the stern. The Sea of Galilee lies about 200 metres below sea level, and sudden violent winds can rush down from the surrounding hills.",
      "A great windstorm broke out, and waves kept dashing into the boat until it was nearly swamped. Several of the disciples were experienced fishermen, yet they were terrified. They woke him: “Teacher, do you not care that we are about to perish?” (Mark 4:38).",
      "Jesus rebuked the wind and said to the sea: “Hush! Be quiet!” The wind abated, and “a great calm set in.” He then asked them: “Why are you so afraid? Do you not have any faith yet?” Filled with awe, they asked one another who he really was.",
      "This miracle gives a preview of what {G}’s Kingdom under Christ will do: bring lasting peace to the earth, including relief from natural disasters and from fear itself (Psalm 46:9; Revelation 21:4)."
    ],
    life: [
      ["Bring fears to {G}", "The disciples were right to go to Jesus, even if they spoke in panic. We can bring every worry to {G} in prayer (1 Peter 5:7)."],
      ["Faith grows through storms", "Their fear revealed weak faith, and the experience strengthened it. Trials can do the same for us."],
      ["Look ahead with hope", "Jesus’ power over nature assures us that the Kingdom’s promises are not wishful thinking."]
    ],
    reflect: [
      "Why do you think Jesus could sleep in the storm?",
      "What “storms” in life make you feel that {G} does not care? How does this account answer that feeling?",
      "How does this miracle strengthen your confidence in the promises of {G}’s Kingdom?"
    ],
    together: [
      "What do you do when a thunderstorm comes?",
      "How do you think the disciples felt when everything became calm?",
      "What is something that makes you afraid that we can pray about together?"
    ]
  }
});

STORIES.push({
  id: "feeding", part: "jesus", icon: "🍞", sticker: "🍞", short: "Feeding the Crowd",
  title: "Five Loaves and Two Fish", ref: "John 6:1-14",
  blurb: "One boy’s lunch, thousands of hungry people, and twelve baskets left over.",
  scenes: [
    { bg: "hills", it: [["🧔🏾", 50, 56, 1.5, "bob"], ["👨🏾", 20, 70, 1, "bob", .3], ["👩🏾", 34, 74, 1, "bob", .5], ["👦🏾", 70, 74, .9, "bob", .2], ["👵🏾", 84, 70, 1, "bob", .6]], t: "Big crowds followed Jesus to hear him teach. He talked to them for a long time about {G}’s Kingdom, and he healed people who were sick." },
    { bg: "dusk", it: [["😋", 26, 50, .9, "bob"], ["😋", 70, 48, .9, "bob", .4], ["🧔🏾", 48, 64, 1.4, "bob"]], t: "It got late, and the people were hungry. The disciples said: “Send them away to buy food.” Jesus said: “You give them something to eat.”" },
    { bg: "hills", it: [["👦🏾", 40, 62, 1.4, "bob"], ["🍞", 64, 54, .8, "float"], ["🐟", 74, 66, .7, "swim"], ["🧺", 60, 74, .8, "float"]], t: "A boy had five loaves of bread and two small fish. “But what are these among so many people?” asked Andrew." },
    { bg: "hills", it: [["🧔🏾", 50, 58, 1.5, "bob"], ["🙏🏾", 50, 32, .8, "pulse"], ["🍞", 30, 72, .7, "float"], ["🐟", 70, 72, .7, "float", .4]], t: "Jesus had the people sit down on the grass. He took the bread and the fish, and he thanked {G} for them." },
    { bg: "hills", it: [["🍞", 20, 56, .6, "pop"], ["🍞", 40, 50, .6, "pop", .3], ["🐟", 60, 56, .6, "pop", .6], ["🍞", 80, 50, .6, "pop", .9], ["😊", 30, 76, .8, "bob"], ["😊", 70, 76, .8, "bob", .4]], t: "The disciples gave out the food. Everyone ate until they were full: about 5,000 men, plus women and children!" },
    { bg: "hills", it: [["🧺", 20, 68, .9, "pop"], ["🧺", 40, 72, .9, "pop", .2], ["🧺", 60, 68, .9, "pop", .4], ["🧺", 80, 72, .9, "pop", .6], ["✨", 50, 36, .8, "twinkle"]], t: "Jesus said: “Gather up the leftover pieces so that nothing is wasted.” They filled 12 baskets!" }
  ],
  lesson: "Jesus cared about people’s needs. He thanked {G}, shared generously, and wasted nothing.",
  verse: ["Jesus took the loaves, and after giving thanks, he shared them out.", "John 6:11"],
  try: "Share something today, and thank {G} before your meal.",
  game: {
    type: "serve", name: "Share the Food", bg: "hills", n: 12, from: ["👨🏾", "👩🏾", "👦🏾", "👧🏾", "👴🏾", "👵🏾"], gift: "🍞",
    prompt: "Help the disciples share the food. Give bread to everyone!",
    end: "Everyone ate until they were full, and there were 12 baskets left over!"
  },
  quiz: [
    ["What did the boy have?", ["Ten cakes", "Five loaves and two fish", "A bag of rice"], 1],
    ["What did Jesus do before sharing the food?", ["He thanked {G}", "He sent everyone home", "He sold it"], 0],
    ["How many baskets of leftovers were there?", ["None", "One", "Twelve"], 2]
  ],
  study: {
    p: [
      "Shortly before the Passover, a large crowd followed Jesus to a mountainside near the Sea of Galilee because they saw the signs he performed. Jesus tested Philip by asking where they could buy bread for so many. Philip calculated that 200 denarii, about eight months’ wages, would not be enough (John 6:5-7).",
      "Andrew pointed out a boy with five barley loaves, the bread of the poor, and two small fish. Jesus had the people recline on the grass in groups. He took the loaves, gave thanks, and distributed them through the disciples, and likewise the fish, “as much as they wanted.”",
      "About 5,000 men ate, besides women and children. Afterward Jesus said: “Gather together the fragments left over, so that nothing is wasted.” The leftovers filled 12 baskets (John 6:12, 13).",
      "The miracle showed Jesus’ compassion and his power to provide, a preview of a time when “there will be an abundance of grain on the earth” (Psalm 72:16). Yet the next day Jesus urged the crowd not to work for food that perishes, but for the food that leads to everlasting life (John 6:27)."
    ],
    life: [
      ["Small gifts, big results", "A boy’s simple lunch became a meal for thousands. What we offer {G} may seem small, but he can use it."],
      ["Gratitude before meals", "Jesus gave thanks in front of everyone. Praying before meals teaches children that food is a gift."],
      ["Waste not", "Even with a miracle, Jesus cared about leftovers. Respecting {G}’s provisions includes not wasting them."]
    ],
    reflect: [
      "Why do you think Jesus asked Philip where to buy bread when he already knew what he would do?",
      "What “five loaves” do you have that you could offer to help others?",
      "How can this account deepen our trust that {G}’s Kingdom will end hunger?"
    ],
    together: [
      "How do you think the boy felt when his lunch fed everyone?",
      "What could you share with someone this week?",
      "Why is it important not to waste food?"
    ]
  }
});

STORIES.push({
  id: "samaritan", part: "jesus", icon: "🩹", sticker: "🩹", short: "Good Samaritan",
  title: "The Good Samaritan", ref: "Luke 10:25-37",
  blurb: "Who is my neighbour? Jesus tells a story about real kindness.",
  scenes: [
    { bg: "city", it: [["🧔🏾", 34, 62, 1.4, "bob"], ["👳🏾", 66, 62, 1.3, "bob", .4], ["❓", 66, 36, .8, "float"]], t: "A man asked Jesus: “Who is my neighbour?” Jesus answered with a story." },
    { bg: "desert", it: [["🤕", 50, 68, 1.3, "shake"], ["🏜️", 80, 76, .9, "float"], ["🌵", 20, 70, 1, "sway"]], t: "A man was traveling on the road from Jerusalem to Jericho. Robbers attacked him, took his things, and left him lying hurt by the road." },
    { bg: "desert", it: [["🤕", 28, 70, 1, "shake"], ["👳🏾", 64, 64, 1.3, "walk"], ["🧔🏾", 84, 64, 1.2, "walk", .5]], t: "A priest came along. He saw the man, but he passed by on the other side. Then a Levite came, and he passed by too." },
    { bg: "desert", it: [["🤕", 34, 70, 1, "shake"], ["🧔🏾", 58, 62, 1.4, "bob"], ["🫏", 82, 66, 1.1, "bob"], ["❤️", 50, 38, .8, "pulse"]], t: "Then a Samaritan came. Samaritans and Jews did not usually get along. But when he saw the hurt man, he felt pity for him." },
    { bg: "dusk", it: [["🩹", 26, 50, .8, "pop"], ["🫒", 44, 46, .7, "pop", .3], ["🫏", 62, 66, 1.3, "walk"], ["🏠", 86, 58, 1.2, "float"], ["🪙", 80, 34, .6, "twinkle"]], t: "He bandaged the man’s wounds, put him on his own donkey, and took him to an inn. He even paid the innkeeper to look after him." },
    { bg: "city", it: [["🧔🏾", 40, 62, 1.4, "bob"], ["🤗", 64, 46, 1, "pulse"], ["❤️", 70, 70, .7, "pulse"]], t: "Jesus asked: “Who was a real neighbour to the hurt man?” The man said: “The one who was kind to him.” Jesus said: “Go and do the same.”" }
  ],
  lesson: "{G} wants us to be kind to everyone, even people who are different from us.",
  verse: ["Go and do the same.", "Luke 10:37"],
  try: "Help someone who needs it today, even someone you don’t know well.",
  game: {
    type: "choose", name: "Be a Good Neighbour", bg: "desert",
    prompt: "What would a good neighbour do?",
    rounds: [
      ["🤕", "You see a man hurt by the road. What would the good Samaritan do?", [["Walk past quickly", false, "That is what the priest and the Levite did."], ["Stop and help him", true, "Yes! He helped right away."]]],
      ["🧒🏾", "A new child at school looks different and sits alone. What can you do?", [["Say hello and invite them to play", true, "That is being a good neighbour!"], ["Stay away", false, "Jesus wants us to be kind to everyone."]]],
      ["👵🏾", "An old neighbour is carrying heavy bags. What can you do?", [["Pretend not to see", false, "Think again. How can you help?"], ["Offer to help carry them", true, "Kind hands make happy hearts!"]]]
    ],
    end: "You are a good neighbour! Jesus says: Go and do the same."
  },
  quiz: [
    ["Who passed by without helping?", ["A priest and a Levite", "Two children", "A king and a queen"], 0],
    ["Who stopped to help the hurt man?", ["A soldier", "A robber", "A Samaritan"], 2],
    ["What does Jesus want us to do?", ["Help only our friends", "Be kind to everyone", "Stay away from strangers"], 1]
  ],
  study: {
    p: [
      "A man versed in the Law asked Jesus what he must do to inherit everlasting life. He knew the answer: love {G} with your whole heart, and your neighbour as yourself. Then, “wanting to prove himself righteous,” he asked: “Who really is my neighbor?” (Luke 10:29).",
      "Jesus told of a man going down the steep, lonely road from Jerusalem to Jericho, who was robbed, stripped, beaten and left half-dead. A priest and then a Levite, both men who served at the temple, saw him and passed by on the opposite side.",
      "A Samaritan, someone Jews generally despised, was moved with pity. He bandaged the wounds, pouring on oil and wine, put the man on his own animal, brought him to an inn, and paid two denarii, promising to cover any further costs.",
      "Jesus turned the question around: not “Who is my neighbour?” but “Who acted as a neighbour?” The answer was obvious: “The one who acted mercifully.” Jesus said: “Go and do the same yourself” (Luke 10:36, 37)."
    ],
    life: [
      ["Love crosses lines", "The Samaritan helped someone from a group that disliked his own. True neighbourly love does not depend on race, nationality, language or status."],
      ["Busy is not an excuse", "The priest and Levite may have had reasons. Love makes time when someone is truly in need."],
      ["Practical kindness", "The Samaritan gave first aid, transport, money and follow-up. Love is shown in specific actions."]
    ],
    reflect: [
      "Why might Jesus have chosen a Samaritan, rather than a fellow Jew, as the hero?",
      "Who in our community might feel “passed by”? How could we help?",
      "Are there any prejudices, even small ones, that we need to root out?"
    ],
    together: [
      "Why didn’t the priest and the Levite stop?",
      "How can we be kind to someone who is different from us?",
      "What kind thing can our family do for a neighbour this week?"
    ]
  }
});

STORIES.push({
  id: "lostsheep", part: "jesus", icon: "🐑", sticker: "🐑", short: "The Lost Sheep",
  title: "The Lost Sheep", ref: "Luke 15:1-7",
  blurb: "100 sheep, one gets lost, and a shepherd who never gives up.",
  scenes: [
    { bg: "hills", it: [["🧔🏾", 30, 60, 1.4, "bob"], ["🐑", 54, 70, .8, "bob"], ["🐑", 66, 74, .8, "bob", .3], ["🐑", 78, 70, .8, "bob", .6], ["🐑", 88, 76, .7, "bob", .2]], t: "Jesus told a story about a shepherd who had 100 sheep. He knew every one of them, and he loved them all." },
    { bg: "hills", it: [["🐑", 84, 40, .6, "walk"], ["❓", 84, 26, .5, "float"], ["🐑", 30, 72, .8, "bob"], ["🐑", 46, 74, .8, "bob", .4]], t: "One day, one little sheep wandered away and got lost. Now there were only 99!" },
    { bg: "dusk", it: [["🧔🏾", 40, 62, 1.4, "walk"], ["🪨", 70, 70, 1, "float"], ["🌵", 84, 60, 1.1, "sway"], ["🔍", 56, 36, .8, "sway"]], t: "The shepherd left the 99 safe together and went looking for the lost one. He searched over hills and around rocks." },
    { bg: "dusk", it: [["🧔🏾", 50, 62, 1.5, "bob"], ["🐑", 50, 42, .8, "bob"], ["❤️", 72, 34, .7, "pulse"]], t: "At last he found it! He put the sheep on his shoulders and carried it home, full of joy." },
    { bg: "garden", it: [["🎉", 50, 30, 1, "pulse"], ["🧔🏾", 30, 64, 1.3, "jump"], ["👨🏾", 56, 66, 1.1, "jump", .3], ["👩🏾", 74, 66, 1.1, "jump", .5], ["🐑", 44, 78, .7, "bob"]], t: "He called his friends: “Be happy with me! I have found my lost sheep!”" },
    { bg: "light", it: [["🐑", 50, 54, 1.4, "float"], ["✨", 28, 36, .8, "twinkle"], ["✨", 72, 32, .8, "twinkle", .5], ["❤️", 50, 30, .8, "pulse"]], t: "Jesus said there is great joy in heaven when one person who went the wrong way comes back to {G}. Every one of us is precious to {G}." }
  ],
  lesson: "Every single person is precious to {G}. He cares about you!",
  verse: ["There will be more joy in heaven over one sinner who repents.", "Luke 15:7"],
  try: "Tell a friend: “You are special to {G}.”",
  game: {
    type: "find", name: "Find the Lost Sheep", bg: "hills", cells: 16,
    prompt: "Help the shepherd find the one lost sheep!", hint: "Tap the trees, bushes and rocks to look behind them.",
    covers: ["🌳", "🪨", "🌿", "🌵"],
    targets: [["🐑", "Found the lost sheep!"]],
    extras: ["🦋", "🐇", "🐦", "🦎"],
    end: "Found it! The shepherd is so happy. You are precious to {G} too."
  },
  quiz: [
    ["How many sheep did the shepherd have?", ["10", "100", "1,000"], 1],
    ["What did the shepherd do when one sheep was lost?", ["He looked for it until he found it", "He forgot about it", "He bought a new one"], 0],
    ["How does {G} feel when someone comes back to him?", ["Angry", "Bored", "Full of joy"], 2]
  ],
  study: {
    p: [
      "Tax collectors and sinners kept drawing near to listen to Jesus, and the Pharisees and scribes grumbled: “This man welcomes sinners and eats with them” (Luke 15:2). In reply Jesus told three illustrations: a lost sheep, a lost coin, and a lost son.",
      "In the first, a man with 100 sheep loses one. He leaves the 99 in the wilderness and goes after the lost one “until he finds it.” Then he puts it on his shoulders and rejoices, calling friends and neighbours to rejoice with him.",
      "Jesus applied it: “There will be more joy in heaven over one sinner who repents than over 99 righteous ones who have no need of repentance” (Luke 15:7). The religious leaders saw such people as beyond help; {G} sees them as precious and worth searching for.",
      "Jesus elsewhere called himself “the fine shepherd” who knows his sheep and lays down his life for them (John 10:11, 14). {G} still lovingly seeks out those who have drifted away."
    ],
    life: [
      ["Each one counts", "The shepherd did not say “99 is enough.” {G}’s love is personal; no one is just a number to him."],
      ["Welcome those who return", "The friends rejoiced with the shepherd. When someone comes back to {G}, warmth, not judgment, is the right response."],
      ["Go after the one", "Is there a friend or relative who has drifted? A kind visit or message may be just what they need."]
    ],
    reflect: [
      "How did this illustration answer the Pharisees’ complaint?",
      "Have you ever felt like the lost sheep? What helped you?",
      "Who might appreciate a kind visit, call or message from you this week?"
    ],
    together: [
      "How do you think the little sheep felt when it was lost?",
      "How did the shepherd feel when he found it?",
      "Who is someone we can show love to who might feel left out?"
    ]
  }
});

STORIES.push({
  id: "jairus", part: "jesus", icon: "👧🏾", sticker: "🌅", short: "Jairus’ Daughter",
  title: "“Little Girl, Get Up!”", ref: "Mark 5:21-43",
  blurb: "A worried father, a sad house, and a wonderful surprise.",
  scenes: [
    { bg: "city", it: [["🧔🏾", 34, 62, 1.4, "bob"], ["👧🏾", 64, 64, 1.1, "bob"], ["🤒", 64, 40, .8, "float"]], t: "Jairus was an important man in his town. His only daughter was 12 years old, and she became very, very sick." },
    { bg: "lake", it: [["🧎🏾", 36, 66, 1.3, "bob"], ["🧔🏾", 62, 60, 1.5, "bob"], ["🙏🏾", 36, 40, .7, "pulse"]], t: "Jairus ran to Jesus and fell at his feet: “Please come! My little girl is dying.” Jesus went with him." },
    { bg: "city", it: [["😢", 30, 44, .9, "float"], ["🧔🏾", 30, 66, 1.3, "shake"], ["🧔🏾", 64, 62, 1.5, "bob", .3], ["💛", 64, 36, .6, "pulse"]], t: "On the way, a messenger came: “Your daughter has died.” But Jesus said to Jairus: “Do not be afraid. Just have faith.”" },
    { bg: "nightcity", it: [["😭", 22, 56, .9, "shake"], ["😭", 80, 52, .9, "shake", .4], ["🧔🏾", 50, 62, 1.5, "bob"]], t: "At the house, people were crying loudly. Jesus said: “Stop crying. The child is not dead; she is sleeping.” They laughed at him." },
    { bg: "light", it: [["👧🏾", 50, 60, 1.4, "jump"], ["✨", 30, 36, .8, "twinkle"], ["✨", 72, 34, .8, "twinkle", .5]], t: "Jesus took the girl by the hand and said: “Little girl, I say to you, get up!” Right away she got up and began to walk around!" },
    { bg: "dawn", it: [["👧🏾", 50, 64, 1.2, "jump"], ["🧔🏾", 28, 62, 1.3, "jump", .3], ["👩🏾", 72, 62, 1.3, "jump", .5], ["🍞", 50, 40, .7, "pop"], ["❤️", 80, 32, .6, "pulse"]], t: "Her parents were filled with joy! Jesus said: “Give her something to eat.” Jesus showed what he will do in the future: bring people who have died back to life." }
  ],
  lesson: "Jesus showed that {G} can bring people back to life. One day, Jesus will bring back many who have died.",
  verse: ["The time is coming when all who are in the graves will hear Jesus’ voice and come out.", "John 5:28, 29"],
  try: "Think of someone you miss. Remember {G}’s promise that we can see loved ones again.",
  game: {
    type: "order", name: "Jairus’ Story",
    prompt: "Put Jairus’ story in the right order!",
    items: [["🤒", "The girl becomes very sick"], ["🧎🏾", "Jairus begs Jesus to come"], ["😢", "News: she has died"], ["💛", "Jesus says: “Just have faith”"], ["✨", "“Little girl, get up!”"], ["🍞", "She eats and is well"]],
    end: "Jesus gave this family their daughter back. {G}’s promise of the resurrection is real!"
  },
  quiz: [
    ["How old was Jairus’ daughter?", ["3", "12", "20"], 1],
    ["What did Jesus tell Jairus?", ["“Do not be afraid. Just have faith.”", "“Go home.”", "“It is too late.”"], 0],
    ["What did Jesus say to the girl?", ["“Go back to sleep”", "“Goodbye”", "“Little girl, get up!”"], 2]
  ],
  study: {
    p: [
      "Jairus, a presiding officer of the synagogue, came through the crowd and fell at Jesus’ feet, begging him to come and lay his hands on his 12-year-old daughter, who was close to death. On the way, Jesus stopped to heal a woman who had suffered from a flow of blood for 12 years.",
      "Then messengers arrived: “Your daughter died! Why bother the Teacher any longer?” Jesus overheard and said to Jairus: “Have no fear, only exercise faith” (Mark 5:35, 36). He took only Peter, James and John, together with the parents, into the house.",
      "Inside was a commotion of weeping and wailing. When Jesus said, “The child has not died but is sleeping,” they laughed at him. He put them out, took the child’s hand, and said in Aramaic, “Talitha cumi,” meaning, “Little girl, I say to you, get up!” Immediately she rose and walked. Jesus told them to give her something to eat.",
      "Jesus often compared death to sleep (John 11:11-14). His resurrections were a preview of the future he promised: “All those in the memorial tombs will hear his voice and come out” (John 5:28, 29). This hope brings real comfort to those who have lost loved ones."
    ],
    life: [
      ["Faith in grief", "Jairus had to keep trusting after receiving the worst news. Jesus’ words, “only exercise faith,” still speak to grieving families."],
      ["Death is like sleep", "The Bible teaches that the dead are not suffering; they are as if asleep, awaiting the resurrection (Ecclesiastes 9:5, 10)."],
      ["Jesus is tender", "He took the girl by the hand and thought of her need for food. His care is gentle and practical."]
    ],
    reflect: [
      "How might Jairus have felt during the delay on the way to his house?",
      "How does the comparison of death to sleep comfort those who are grieving?",
      "Whom are you looking forward to welcoming back in the resurrection?"
    ],
    together: [
      "How do you think the girl’s parents felt when she got up?",
      "What did Jesus say to the girl?",
      "Who would you like to see again when {G} brings people back to life?"
    ]
  }
});
