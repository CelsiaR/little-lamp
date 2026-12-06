/* New stories, part 2: Jeremiah, Daniel's vegetables, Nehemiah, Jesus' baptism, Walking on water, The lost son, Mary & Martha, Lazarus */
STORIES.push({
  id: "jeremiah", part: "kings", icon: "🪢", sticker: "🪢", short: "Jeremiah",
  title: "Jeremiah and the Kind Rescuer", ref: "Jeremiah 1 and 38",
  blurb: "A brave prophet in a muddy pit, and a kind man who pulled him out.",
  scenes: [
    { bg: "city", it: [["👦🏾", 50, 62, 1.3, "bob"], ["✨", 72, 36, .9, "twinkle"], ["💬", 30, 36, .8, "pulse"]], t: "When Jeremiah was a young man, {G} chose him to be a prophet. Jeremiah said: “I am just a boy!” {G} said: “Don’t be afraid. I am with you.”" },
    { bg: "city", it: [["🧔🏾", 30, 62, 1.4, "bob"], ["😠", 62, 56, .9, "shake"], ["😠", 78, 60, .9, "shake", .3]], t: "Jeremiah grew up and kept telling people {G}’s messages, even when they did not want to listen. Some powerful men became very angry with him." },
    { bg: "pit", it: [["🧔🏾", 50, 70, 1.3, "sink"], ["😢", 72, 46, .7, "float"]], t: "They threw Jeremiah into a deep, dark pit. There was no water at the bottom, only thick mud, and Jeremiah sank down into it." },
    { bg: "palace", it: [["🧔🏿", 34, 62, 1.4, "walk"], ["🤴🏾", 66, 60, 1.4, "bob", .3], ["💬", 34, 34, .8, "pulse"]], t: "A kind man named Ebed-melech from Ethiopia heard about it. He bravely went to the king: “Jeremiah will die in that pit! Please let me save him.”" },
    { bg: "city", it: [["🪢", 50, 40, 1.2, "sway"], ["👕", 30, 50, .7, "pop"], ["👕", 70, 50, .7, "pop", .3], ["🧔🏿", 50, 66, 1.2, "bob"]], t: "Ebed-melech took thirty men and some ropes. He even brought old rags so Jeremiah could put them under his arms and the ropes would not hurt him." },
    { bg: "dawn", it: [["🧔🏾", 40, 60, 1.3, "jump"], ["🧔🏿", 64, 62, 1.3, "bob"], ["❤️", 52, 34, .8, "pulse"]], t: "They pulled Jeremiah up out of the mud. He was safe! Later, {G} promised to protect Ebed-melech too, because he trusted in {G}." }
  ],
  lesson: "{G} is with us when we do what is right, and he loves people who are brave and kind to others.",
  verse: ["Do not be afraid, for I am with you to rescue you.", "Jeremiah 1:8"],
  try: "Be like Ebed-melech: help someone who is having a hard time.",
  game: {
    type: "journey", name: "Pull Jeremiah Up", mode: "lift", bg: "pit", n: 6, walker: "🧔🏾",
    action: "Pull the rope!", count: "Pulls",
    prompt: "Help Ebed-melech pull Jeremiah out of the muddy pit!",
    decor: [["🪢", 50, 14, 1, "sway"], ["🧔🏿", 84, 12, .9, "bob"]],
    end: "Jeremiah is safe! Kind Ebed-melech saved him."
  },
  quiz: [
    ["What did Jeremiah say when {G} chose him?", ["“I am just a boy!”", "“I am the best!”", "“No, thank you.”"], 0],
    ["Where did the angry men put Jeremiah?", ["In a boat", "In a tower", "In a muddy pit"], 2],
    ["Who rescued Jeremiah?", ["Ebed-melech", "Goliath", "Pharaoh"], 0]
  ],
  study: {
    p: [
      "{G} appointed Jeremiah as a prophet while he was young. Jeremiah protested, “I am only a boy,” but {G} answered: “Do not say, ‘I am only a boy’… Do not be afraid… for ‘I am with you to rescue you’” (Jeremiah 1:6-8). For some 40 years he delivered unpopular messages of warning to Judah.",
      "During the Babylonian siege, princes accused Jeremiah of weakening the soldiers’ morale. With weak King Zedekiah’s consent, they lowered him into a cistern with no water, only mire, and he sank into the mud, left to die (Jeremiah 38:4-6).",
      "Ebed-melech, an Ethiopian court official, heard of it. He went publicly to the king and spoke up. Given authority, he took 30 men, and thoughtfully brought worn-out rags for Jeremiah to place under his armpits so the ropes would not cut him (Jeremiah 38:11-13).",
      "{G} later sent Ebed-melech a personal message: when Jerusalem fell, he would be rescued, “because you have trusted in me” (Jeremiah 39:15-18). His courage and tenderness were noticed by {G}."
    ],
    life: [
      ["Young is not too young", "{G} answered Jeremiah’s fears with a promise: “I am with you.” Young people can serve {G} confidently."],
      ["Courage to speak up", "Ebed-melech risked his position to defend someone being mistreated."],
      ["Kindness in the details", "The rags show thoughtfulness. Real kindness considers how to help gently."]
    ],
    reflect: [
      "What made Jeremiah keep preaching for decades despite opposition?",
      "Who around us might be “in a pit,” and how could we help them gently?",
      "Why do you think {G} sent a special promise to Ebed-melech?"
    ],
    together: [
      "How do you think Jeremiah felt in the muddy pit?",
      "Why were the rags a kind idea?",
      "How can you help someone who is sad or in trouble?"
    ]
  }
});

STORIES.push({
  id: "vegetables", part: "kings", icon: "🥕", sticker: "🥦", short: "Daniel’s Food",
  title: "Daniel Chooses Vegetables", ref: "Daniel 1",
  blurb: "Four young friends far from home who kept {G}’s laws, even at dinner.",
  scenes: [
    { bg: "palace", it: [["👦🏾", 24, 64, 1.1, "bob"], ["👦🏾", 40, 66, 1.1, "bob", .2], ["👦🏾", 56, 64, 1.1, "bob", .4], ["👦🏾", 72, 66, 1.1, "bob", .6], ["🤴🏾", 88, 58, 1.1, "bob"]], t: "King Nebuchadnezzar took some young men from Jerusalem to Babylon to train them for his palace. Among them were Daniel and his three friends." },
    { bg: "palace", it: [["🍖", 30, 56, 1, "pulse"], ["🍰", 50, 52, 1, "pulse", .3], ["🍷", 70, 56, .9, "pulse", .6], ["👦🏾", 50, 76, 1, "bob"]], t: "The king gave them fancy food and wine from his own table. But some of that food was against {G}’s law for his people." },
    { bg: "palace", it: [["👦🏾", 34, 62, 1.3, "bob"], ["🧔🏾", 66, 62, 1.3, "bob", .3], ["🙏🏾", 34, 36, .7, "pulse"]], t: "Daniel decided in his heart not to eat it. He politely asked the man in charge: “Please test us for ten days. Give us vegetables to eat and water to drink.”" },
    { bg: "garden", it: [["🥕", 26, 56, .9, "bob"], ["🥦", 42, 52, .9, "bob", .2], ["🍅", 58, 56, .9, "bob", .4], ["🥬", 74, 52, .9, "bob", .6], ["💧", 50, 74, .7, "bob"]], t: "For ten days, Daniel and his friends ate only vegetables and drank water." },
    { bg: "palace", it: [["😊", 24, 54, .9, "jump"], ["😊", 40, 58, .9, "jump", .2], ["😊", 56, 54, .9, "jump", .4], ["😊", 72, 58, .9, "jump", .6], ["💪🏾", 88, 44, .7, "pulse"]], t: "At the end, they looked healthier and stronger than all the others who ate the king’s food!" },
    { bg: "light", it: [["👦🏾", 30, 62, 1.1, "bob"], ["📜", 50, 40, 1, "glow"], ["💡", 70, 36, .8, "glow"], ["🤴🏾", 74, 64, 1.1, "bob"]], t: "{G} gave the four friends wisdom and understanding. The king found they were ten times wiser than all his wise men!" }
  ],
  lesson: "We can obey {G} wherever we are, and ask for what we need politely and wisely.",
  verse: ["Daniel resolved in his heart that he would not defile himself.", "Daniel 1:8"],
  try: "Eat your vegetables today, and thank {G} for good food!",
  game: {
    type: "sort", name: "Daniel’s Dinner", bg: "palace",
    prompt: "Sort the food! What did Daniel and his friends choose?",
    bins: [["🥗", "Daniel’s choice"], ["👑", "The king’s rich food"]],
    items: [["🥕", "Carrots", 0], ["🥦", "Broccoli", 0], ["🍅", "Tomatoes", 0], ["💧", "Water", 0], ["🍖", "King’s meat", 1], ["🍷", "King’s wine", 1], ["🍰", "Fancy cake", 1], ["🥬", "Greens", 0]],
    end: "Vegetables and water! Daniel and his friends were healthy, strong and wise."
  },
  quiz: [
    ["Where were Daniel and his friends taken?", ["Egypt", "Babylon", "Rome"], 1],
    ["What did Daniel ask to eat?", ["Vegetables and water", "Only cake", "The king’s meat"], 0],
    ["What happened after ten days?", ["They were sick", "They were sent home", "They looked healthier and stronger"], 2]
  ],
  study: {
    p: [
      "In 617 B.C.E., Nebuchadnezzar took young Israelites of royal and noble families to Babylon, including Daniel, Hananiah, Mishael and Azariah. They were given Babylonian names (Belteshazzar, Shadrach, Meshach and Abednego) and three years of training in the Chaldean language and learning (Daniel 1:3-7).",
      "They were assigned a daily portion of the king’s delicacies and wine. This food likely included meat unclean under the Mosaic Law or offered to idols. “Daniel resolved in his heart that he would not defile himself” (Daniel 1:8).",
      "Rather than rebel, Daniel tactfully asked the chief court official, who feared for his own life. Daniel then proposed a practical ten-day test with vegetables and water to the guardian. At the end, the four looked better and healthier than those eating the king’s food.",
      "{G} gave them knowledge and insight, and Daniel understanding of visions and dreams. When examined, the king found them “ten times better” than all his magic-practicing priests (Daniel 1:17-20)."
    ],
    life: [
      ["Decide ahead of time", "Daniel “resolved in his heart” before the pressure came. Decisions made in advance make it easier to stand firm."],
      ["Firm, but polite", "Daniel did not shout or sulk. He made a reasonable request and offered a test."],
      ["{G} blesses faithfulness", "Their loyalty in small things like food prepared them for bigger tests like the fiery furnace."]
    ],
    reflect: [
      "What situations at school or work test our loyalty to {G}’s standards?",
      "How can we make respectful requests when asked to do something against our conscience?",
      "What decisions could you “resolve in your heart” right now?"
    ],
    together: [
      "What is your favourite vegetable?",
      "Why did Daniel say no to the king’s food?",
      "How can you be polite when you need to say no?"
    ]
  }
});

STORIES.push({
  id: "nehemiah", part: "kings", icon: "🧱", sticker: "🧱", short: "Nehemiah",
  title: "Nehemiah Rebuilds the Walls", ref: "Nehemiah 1 to 6",
  blurb: "Everyone working together, praying together, and building fast!",
  scenes: [
    { bg: "palace", it: [["🧔🏾", 40, 62, 1.4, "bob"], ["🍷", 60, 50, .7, "float"], ["😢", 40, 34, .7, "float"], ["🤴🏾", 78, 60, 1.2, "bob"]], t: "Nehemiah served the king of Persia. One day he heard sad news: the walls of Jerusalem were broken down and the gates were burned." },
    { bg: "night", it: [["🧔🏾", 50, 64, 1.4, "bob"], ["🙏🏾", 50, 36, .8, "pulse"]], t: "Nehemiah was so sad that he prayed to {G} for many days. Then he bravely asked the king: “Please send me to rebuild the city.” The king said yes!" },
    { bg: "city", it: [["🧱", 24, 72, .8, "float"], ["🕳️", 40, 72, .8, "float"], ["🧱", 56, 72, .8, "float"], ["🕳️", 72, 72, .8, "float"], ["🧔🏾", 50, 52, 1.2, "bob"]], t: "In Jerusalem, Nehemiah looked at the broken walls at night. Then he said to the people: “Come, let’s rebuild!” Everyone said: “Let’s get up and build!”" },
    { bg: "city", it: [["👨🏾", 20, 64, 1, "jump"], ["👩🏾", 36, 66, 1, "jump", .2], ["👦🏾", 52, 68, .9, "jump", .4], ["👳🏾", 68, 64, 1, "jump", .6], ["🧱", 84, 66, .9, "pop"]], t: "Fathers, mothers, sons and daughters all worked together. Each family built the part of the wall near their own home." },
    { bg: "dusk", it: [["😠", 74, 40, .9, "shake"], ["😠", 86, 46, .8, "shake", .3], ["👨🏾", 30, 64, 1.1, "bob"], ["🙏🏾", 50, 36, .8, "pulse"]], t: "Some enemies laughed at them and tried to scare them. But Nehemiah prayed, and the people kept working and kept guard." },
    { bg: "dawn", it: [["🧱", 20, 66, .9, "pop"], ["🧱", 34, 66, .9, "pop", .2], ["🧱", 48, 66, .9, "pop", .4], ["🧱", 62, 66, .9, "pop", .6], ["🧱", 76, 66, .9, "pop", .8], ["🎉", 50, 34, 1, "pulse"]], t: "In just 52 days, the wall was finished! Even the enemies knew that {G} had helped them." }
  ],
  lesson: "When we pray and work together as a team, {G} helps us do great things.",
  verse: ["Two are better than one.", "Ecclesiastes 4:9"],
  try: "Work together with your family today: clean up, cook, or tidy as a team.",
  game: {
    type: "serve", name: "Fix the Wall", bg: "city", n: 12, from: "🕳️", to: "🧱",
    prompt: "Help Nehemiah’s team! Tap every hole in the wall to fill it with a brick.",
    end: "The wall is finished in 52 days! Teamwork with {G}’s help is amazing."
  },
  quiz: [
    ["What was broken in Jerusalem?", ["The walls and gates", "The temple roof", "The king’s palace"], 0],
    ["What did Nehemiah do first when he heard the sad news?", ["He ran away", "He prayed to {G}", "He went to sleep"], 1],
    ["How long did it take to rebuild the wall?", ["10 years", "1 day", "52 days"], 2]
  ],
  study: {
    p: [
      "Nehemiah was cupbearer to Persian King Artaxerxes, a position of great trust. When he learned that Jerusalem’s wall lay broken and its gates burned, he wept, fasted, and prayed for days (Nehemiah 1:4). When the king noticed his sad face, Nehemiah offered a quick silent prayer and asked to be sent to rebuild. The king agreed and provided timber and letters of safe conduct.",
      "After a quiet night inspection, Nehemiah urged the people, and they replied: “Let us get up and build.” Chapter 3 lists families, priests, goldsmiths, perfumers and even daughters each repairing a section, often near their own homes.",
      "Sanballat, Tobiah and others ridiculed, threatened and plotted. Nehemiah responded by praying and posting guards; builders worked with a weapon in one hand. He refused to be distracted by invitations designed to harm him: “I am doing a great work, and I cannot come down” (Nehemiah 6:3).",
      "The wall was completed in 52 days. “When all our enemies heard about it… they realized that this work had been done with the help of our God” (Nehemiah 6:16)."
    ],
    life: [
      ["Pray, then plan", "Nehemiah combined long prayer, quick silent prayer, and careful planning."],
      ["Everyone has a section", "Each family repaired the part near them. In a family or congregation, each person’s contribution matters."],
      ["Don’t come down", "Distractions and discouragement can stop good work. Staying focused honours {G}."]
    ],
    reflect: [
      "Which of Nehemiah’s qualities would most help you in a big project?",
      "What “section of the wall” could you take responsibility for at home or in your congregation?",
      "How can we answer ridicule calmly and keep going?"
    ],
    together: [
      "Why do you think everyone worked so hard?",
      "What job could you do to help our family team?",
      "How did Nehemiah show he trusted {G}?"
    ]
  }
});

STORIES.push({
  id: "baptism", part: "jesus", icon: "🕊️", sticker: "🕊️", short: "Jesus’ Baptism",
  title: "Jesus Is Baptized", ref: "Matthew 3:13-17",
  blurb: "A river, a dove, and a voice from heaven: “This is my Son, whom I love.”",
  scenes: [
    { bg: "river", it: [["🧔🏾", 50, 60, 1.4, "bob"], ["👨🏾", 22, 68, 1, "bob", .3], ["👩🏾", 78, 68, 1, "bob", .6]], t: "Jesus’ cousin John was preaching by the Jordan River. He told people to stop doing bad things and come back to {G}. He baptized them in the water." },
    { bg: "river", it: [["🧔🏾", 30, 62, 1.3, "bob"], ["🧔🏾", 66, 62, 1.4, "walk"], ["💬", 30, 36, .7, "pulse"]], t: "When Jesus was about 30 years old, he came to John to be baptized. John said: “You should be baptizing me!” But Jesus wanted to show he would do his Father’s will." },
    { bg: "river", it: [["🧔🏾", 50, 72, 1.3, "sink"], ["💧", 34, 64, .6, "bob"], ["💧", 66, 64, .6, "bob", .3]], t: "John put Jesus all the way under the water, and Jesus came up out of the river." },
    { bg: "light", it: [["🕊️", 50, 30, 1.4, "fly"], ["🧔🏾", 50, 66, 1.4, "bob"], ["✨", 26, 40, .7, "twinkle"], ["✨", 74, 40, .7, "twinkle", .5]], t: "Then the heavens opened, and {G}’s spirit came down on Jesus like a dove!" },
    { bg: "light", it: [["💬", 50, 30, 1.2, "pulse"], ["🧔🏾", 50, 66, 1.4, "bob"], ["❤️", 74, 36, .7, "pulse"]], t: "A voice from heaven said: “This is my Son, the beloved, whom I have approved.” {G} was so happy with Jesus!" },
    { bg: "dawn", it: [["🧔🏾", 50, 62, 1.4, "walk"], ["📖", 26, 40, .8, "float"], ["🌍", 74, 36, .8, "spin"]], t: "Now Jesus began his special work: teaching people about {G}’s Kingdom and helping them everywhere he went." }
  ],
  lesson: "Jesus showed he wanted to do his Father’s will. When we love {G}, we can choose to serve him too.",
  verse: ["This is my Son, the beloved, whom I have approved.", "Matthew 3:17"],
  try: "Tell {G} in prayer one way you want to please him this week.",
  game: {
    type: "order", name: "At the Jordan River",
    prompt: "Put the story of Jesus’ baptism in order!",
    items: [["🗣️", "John preaches by the river"], ["🚶🏾", "Jesus comes to John"], ["💧", "Jesus is baptized"], ["🕊️", "The spirit comes like a dove"], ["💬", "{G} says: “This is my Son”"], ["📖", "Jesus starts teaching"]],
    end: "Beautiful! {G} was so happy with his Son."
  },
  quiz: [
    ["Who baptized Jesus?", ["Peter", "John", "Moses"], 1],
    ["What came down on Jesus like a dove?", ["{G}’s spirit", "A real eagle", "A cloud"], 0],
    ["What did the voice from heaven say?", ["“Go home”", "“Be quiet”", "“This is my Son, the beloved”"], 2]
  ],
  study: {
    p: [
      "John the Baptizer, Jesus’ relative, preached in the wilderness of Judea, urging repentance and baptizing people in the Jordan River as a sign of their repentance (Matthew 3:1-6).",
      "Jesus, about 30 years old, came from Galilee to be baptized. John objected, knowing Jesus had no sin to repent of. Jesus answered: “Let it be this time, for in that way it is suitable for us to carry out all that is righteous” (Matthew 3:15). His baptism symbolized presenting himself to do his Father’s will (Hebrews 10:7).",
      "As Jesus came up from the water, the heavens opened, and he saw {G}’s spirit descending like a dove. A voice declared: “This is my Son, the beloved, whom I have approved” (Matthew 3:16, 17). From that point Jesus became the Christ, the Anointed One.",
      "Jesus later commanded his followers to make disciples and baptize them (Matthew 28:19, 20). Christian baptism is a public symbol that a person has dedicated his or her life to {G}."
    ],
    life: [
      ["Baptism is a personal choice", "Jesus chose to come to John. Serving {G} is a decision made from the heart."],
      ["{G} expresses approval", "{G} told his Son he loved and approved of him. Parents can imitate this by telling children they are loved."],
      ["A beginning, not an end", "Baptism started Jesus’ ministry. Dedication to {G} leads to a life of service."]
    ],
    reflect: [
      "Why did Jesus get baptized even though he was sinless?",
      "How might hearing “I approve of you” have strengthened Jesus for the work ahead?",
      "What steps help a young person make their own decision to serve {G}?"
    ],
    together: [
      "Why do you think the spirit looked like a dove?",
      "How do you think Jesus felt when he heard his Father’s voice?",
      "What are some ways you can make {G} happy?"
    ]
  }
});

STORIES.push({
  id: "walkwater", part: "jesus", icon: "🌊", sticker: "🌊", short: "Walking on Water",
  title: "Jesus Walks on the Water", ref: "Matthew 14:22-33",
  blurb: "Peter steps out of the boat. Keep your eyes on Jesus!",
  scenes: [
    { bg: "night", it: [["⛵", 50, 62, 1.6, "rock"], ["🌙", 76, 24, .8, "float"], ["🌊", 24, 74, 1, "bob"]], t: "After feeding the big crowd, Jesus sent his disciples ahead in a boat. He went up a mountain alone to pray." },
    { bg: "storm", it: [["⛵", 50, 60, 1.6, "rock"], ["🌊", 20, 70, 1.2, "bob"], ["🌊", 80, 72, 1.2, "bob", .4], ["😰", 50, 40, .8, "shake"]], t: "In the middle of the night, the wind was strong and the waves were big. The disciples rowed and rowed." },
    { bg: "storm", it: [["🧔🏾", 76, 56, 1.4, "float"], ["⛵", 30, 62, 1.4, "rock"], ["😱", 30, 40, .8, "shake"]], t: "Then they saw someone walking on top of the water! They were scared. But Jesus said: “Take courage! It is I. Do not be afraid.”" },
    { bg: "storm", it: [["🧔🏾", 70, 56, 1.3, "float"], ["🧔🏾", 40, 60, 1.2, "walk"], ["⛵", 18, 66, 1.1, "rock"]], t: "Peter said: “Lord, if it’s you, tell me to come to you.” Jesus said: “Come!” Peter stepped out and walked on the water toward Jesus!" },
    { bg: "storm", it: [["🧔🏾", 44, 72, 1.2, "sink"], ["🌊", 30, 74, 1.2, "bob"], ["🌬️", 70, 30, 1, "shake"], ["😨", 44, 48, .7, "shake"]], t: "But when Peter looked at the strong wind, he got scared and began to sink. “Lord, save me!” he cried." },
    { bg: "lake", it: [["🧔🏾", 40, 60, 1.3, "bob"], ["🤝", 54, 48, .9, "pulse"], ["⛵", 74, 64, 1.3, "float"], ["🙌🏾", 74, 40, .7, "jump"]], t: "Right away Jesus took his hand and pulled him up. When they got into the boat, the wind stopped. The disciples said: “You really are God’s Son!”" }
  ],
  lesson: "When we keep our eyes on Jesus and trust {G}, we can be brave, and if we start to sink, he helps us up.",
  verse: ["Take courage! It is I; do not be afraid.", "Matthew 14:27"],
  try: "When you feel worried, think of one promise of {G} and remember it.",
  game: {
    type: "journey", name: "Walk to Jesus", mode: "walk", bg: "storm", n: 7, walker: "🧔🏾",
    action: "Step out in faith!", count: "Steps",
    prompt: "Help Peter walk on the water to Jesus. Keep your eyes on Jesus!",
    decor: [["⛵", 7, 62, 1, "rock"], ["🧔🏾", 92, 54, 1.1, "float"], ["🌊", 40, 82, .8, "bob"], ["🌊", 66, 84, .8, "bob", .4]],
    end: "Peter reached Jesus! Keep your eyes on Jesus, and trust {G}."
  },
  quiz: [
    ["What was Jesus doing before he walked on the water?", ["Sleeping", "Praying on a mountain", "Fishing"], 1],
    ["Who stepped out of the boat?", ["Peter", "John", "Judas"], 0],
    ["Why did Peter start to sink?", ["He was too heavy", "He was tired", "He looked at the wind and got scared"], 2]
  ],
  study: {
    p: [
      "After feeding the 5,000, Jesus compelled his disciples to sail ahead while he dismissed the crowd and went up a mountain to pray alone. By the fourth watch of the night, between 3 and 6 a.m., the boat was many hundreds of metres from land, “hard-pressed by the waves, for the wind was against them” (Matthew 14:24).",
      "Jesus came walking on the sea. The terrified disciples thought it was an apparition. Jesus reassured them: “Take courage! It is I; do not be afraid.”",
      "Peter asked to come to him. Jesus said, “Come!” and Peter walked on the water. But “looking at the windstorm, he got afraid,” began to sink, and cried out. Jesus immediately caught him: “You with little faith, why did you give way to doubt?” (Matthew 14:29-31).",
      "When they climbed into the boat, the wind died down, and those in the boat did obeisance to him, saying: “You are really God’s Son.” Jesus is the one {G} appointed, and his power is real."
    ],
    life: [
      ["Focus determines faith", "Peter walked while looking at Jesus and sank while looking at the storm. What we dwell on affects our courage."],
      ["Cry out for help", "Peter’s three-word prayer, “Lord, save me!”, was answered immediately. Short prayers matter."],
      ["Doubt is not the end", "Jesus rescued Peter and then gently corrected him. Our weak moments can become lessons."]
    ],
    reflect: [
      "What “winds” make it hard to keep our focus on {G}’s promises?",
      "Why do you think Jesus allowed Peter to try, knowing he might sink?",
      "How has {G} lifted you up when you felt you were sinking?"
    ],
    together: [
      "Would you have stepped out of the boat like Peter?",
      "What did Peter say when he started to sink?",
      "What can you do when you feel scared?"
    ]
  }
});

STORIES.push({
  id: "lostson", part: "jesus", icon: "🏠", sticker: "🫂", short: "The Lost Son",
  title: "The Son Who Came Home", ref: "Luke 15:11-32",
  blurb: "A boy who ran away, a hungry pig farm, and a father who ran to hug him.",
  scenes: [
    { bg: "garden", it: [["👴🏾", 30, 62, 1.3, "bob"], ["👦🏾", 56, 64, 1.2, "bob"], ["💰", 72, 50, .8, "pulse"], ["🏠", 84, 52, 1, "float"]], t: "Jesus told a story. A father had two sons. The younger son said: “Give me my share of your money now.” Then he went far away." },
    { bg: "nightcity", it: [["👦🏾", 50, 62, 1.3, "jump"], ["🎉", 30, 36, .8, "pulse"], ["🪙", 70, 40, .6, "fly"], ["🪙", 80, 52, .6, "fly", .4]], t: "In a far country, he wasted all his money on foolish parties. Soon he had nothing left." },
    { bg: "desert", it: [["🐖", 30, 70, 1.1, "bob"], ["🐖", 70, 72, 1.1, "bob", .4], ["👦🏾", 50, 60, 1.2, "shake"], ["😢", 50, 36, .7, "float"]], t: "There was no food in that land. He got a job feeding pigs. He was so hungry that he wanted to eat the pigs’ food!" },
    { bg: "dusk", it: [["👦🏾", 30, 64, 1.2, "walk"], ["💭", 50, 36, .9, "pulse"], ["🏠", 82, 56, 1.2, "float"]], t: "Then he thought: “My father’s workers have plenty to eat. I will go home and say: Father, I have sinned. I am not good enough to be your son. Let me be your worker.”" },
    { bg: "dawn", it: [["👴🏾", 64, 62, 1.3, "walkl"], ["👦🏾", 30, 64, 1.2, "walk"], ["❤️", 46, 34, .8, "pulse"]], t: "While he was still far away, his father saw him. The father felt so much love that he ran to his son and hugged and kissed him!" },
    { bg: "garden", it: [["🫂", 40, 56, 1.4, "pulse"], ["🎉", 70, 34, .9, "pulse"], ["🧥", 72, 62, .8, "pop"], ["💍", 84, 50, .6, "twinkle"]], t: "The father said: “Bring the best robe! Let’s have a feast! My son was lost, but now he is found!” This is how {G} feels when someone comes back to him." }
  ],
  lesson: "{G} is a loving Father. When we are sorry and come back to him, he welcomes us with open arms.",
  verse: ["He was lost and was found.", "Luke 15:32"],
  try: "If you did something wrong, tell your parents and {G} you’re sorry. They love you!",
  game: {
    type: "journey", name: "The Way Home", mode: "walk", bg: "dawn", n: 6, walker: "👦🏾",
    action: "Walk home!", count: "Steps",
    prompt: "Help the son walk home. His father is waiting with open arms!",
    decor: [["🐖", 6, 68, .8, "bob"], ["👴🏾", 92, 60, 1.1, "jump"], ["🏠", 84, 40, .9, "float"], ["❤️", 92, 36, .6, "pulse"]],
    end: "Home at last! The father hugged his son. {G} loves to welcome us back."
  },
  quiz: [
    ["What did the younger son do with his money?", ["He saved it", "He wasted it", "He gave it to the poor"], 1],
    ["What job did he get when he was hungry?", ["Feeding pigs", "Baking bread", "Fishing"], 0],
    ["What did the father do when he saw his son coming home?", ["He locked the door", "He was angry", "He ran and hugged him"], 2]
  ],
  study: {
    p: [
      "This is the third of three illustrations in Luke 15, told in response to the Pharisees’ complaint that Jesus welcomed sinners. A younger son asked for his inheritance early, an insulting request, and travelled to a distant country where he squandered it in “debauched living” (Luke 15:13).",
      "When famine struck, he hired himself out to feed swine, unclean animals for a Jew, and longed to eat their carob pods. “Coming to his senses,” he resolved to return and confess: “Father, I have sinned against heaven and against you. I am no longer worthy of being called your son” (Luke 15:17-19).",
      "“While he was still a long way off, his father caught sight of him and was moved with pity, and he ran and embraced him and tenderly kissed him.” The father called for the best robe, a ring, sandals and a feast, for “this son of mine was dead but has come to life; he was lost and was found” (Luke 15:20-24).",
      "The older son refused to join the celebration, resenting his father’s mercy. The father pleaded with him too. The illustration shows {G}’s eagerness to forgive repentant sinners, and invites us not to be like the resentful brother."
    ],
    life: [
      ["Coming to our senses", "Repentance begins with honest reflection. It is never too late to turn back to {G}."],
      ["{G} runs to meet us", "The father did not wait at the door. {G} is eager to forgive (Isaiah 55:7)."],
      ["Don’t be the older brother", "We should rejoice, not resent, when someone returns to {G}."]
    ],
    reflect: [
      "What does the father’s running tell you about how {G} feels toward the repentant?",
      "Do you identify more with the younger or the older son? Why?",
      "How can we welcome someone who returns to the congregation after a long time away?"
    ],
    together: [
      "How do you think the son felt walking home?",
      "Why did the father throw a party?",
      "What can you say to someone who says sorry to you?"
    ]
  }
});

STORIES.push({
  id: "marymartha", part: "jesus", icon: "🫖", sticker: "👂🏾", short: "Mary & Martha",
  title: "Mary and Martha", ref: "Luke 10:38-42",
  blurb: "One sister was busy in the kitchen. One sat and listened. What is most important?",
  scenes: [
    { bg: "city", it: [["🏠", 70, 52, 1.6, "float"], ["🧔🏾", 30, 62, 1.4, "walk"], ["😊", 54, 34, .7, "pulse"]], t: "Jesus had good friends in the village of Bethany: two sisters, Martha and Mary, and their brother Lazarus. One day Jesus came to visit them." },
    { bg: "temple", it: [["🧕🏾", 30, 60, 1.3, "shake"], ["🍲", 48, 66, .9, "pulse"], ["🫖", 60, 54, .8, "bob"], ["🍞", 70, 68, .7, "bob"]], t: "Martha was very busy. She was cooking and getting many things ready for her special guest." },
    { bg: "temple", it: [["🧔🏾", 60, 58, 1.4, "bob"], ["👩🏾", 34, 68, 1.2, "bob"], ["👂🏾", 34, 46, .7, "pulse"], ["📖", 50, 34, .7, "float"]], t: "But Mary sat down at Jesus’ feet and listened to everything he taught about {G}." },
    { bg: "temple", it: [["🧕🏾", 50, 60, 1.4, "shake"], ["😤", 50, 34, .8, "shake"], ["🧔🏾", 80, 60, 1.2, "bob"]], t: "Martha got upset. “Lord, don’t you care that my sister left me to do all the work? Tell her to help me!”" },
    { bg: "temple", it: [["🧔🏾", 50, 58, 1.4, "bob"], ["❤️", 50, 32, .8, "pulse"], ["🧕🏾", 24, 66, 1.1, "bob"], ["👩🏾", 78, 68, 1.1, "bob", .3]], t: "Jesus said kindly: “Martha, Martha, you are worried about so many things. Only a few things are needed, or just one. Mary has chosen the good part.”" },
    { bg: "dawn", it: [["📖", 50, 46, 1.4, "glow"], ["👂🏾", 30, 40, .8, "pulse"], ["🍲", 72, 66, .8, "float"]], t: "Jesus was not saying cooking is bad. He was teaching that learning about {G} is the most important thing of all." }
  ],
  lesson: "Learning about {G} is more important than being busy with many other things.",
  verse: ["Mary chose the good portion, and it will not be taken away from her.", "Luke 10:42"],
  try: "Put your toys or phone away and listen carefully during a Bible story today.",
  game: {
    type: "choose", name: "The Most Important Thing", bg: "temple",
    prompt: "Choose the good part, like Mary!",
    rounds: [
      ["🧔🏾", "Jesus is teaching in Martha’s house. What did Mary choose?", [["To sit and listen to Jesus", true, "Yes! Mary chose the good part."], ["To bake more bread", false, "That is what Martha was busy doing."]]],
      ["📖", "It’s family Bible time, but your favourite cartoon is on. What is the good part?", [["Join the Bible time", true, "Wise choice! Learning about {G} comes first."], ["Keep watching the cartoon", false, "Hmm. What would Mary choose?"]]],
      ["🫖", "Is it wrong to help in the kitchen?", [["No, helping is good, but learning about {G} is most important", true, "Exactly! Helping is kind, and listening to {G} is the most important."], ["Yes, never help", false, "No, helping is good! Jesus loved Martha too."]]]
    ],
    end: "You chose the good part! Listening to {G} is the most important thing."
  },
  quiz: [
    ["What was Martha busy doing?", ["Sleeping", "Getting food and many things ready", "Playing"], 1],
    ["What did Mary do?", ["She sat and listened to Jesus", "She went shopping", "She cooked"], 0],
    ["What did Jesus say Mary chose?", ["The wrong thing", "The biggest bread", "The good part"], 2]
  ],
  study: {
    p: [
      "Martha welcomed Jesus as a guest into her home in Bethany. Hospitality was important, and Martha wanted to provide well for him (Luke 10:38).",
      "Her sister Mary “sat down at the feet of the Lord and kept listening to what he was saying,” the posture of a disciple. Meanwhile Martha “was distracted with attending to many duties” (Luke 10:39, 40).",
      "Martha came and asked Jesus to tell Mary to help. Jesus answered tenderly, repeating her name: “Martha, Martha, you are anxious and disturbed about many things. A few things, though, are needed, or just one. For her part, Mary chose the good portion, and it will not be taken away from her” (Luke 10:41, 42).",
      "Jesus valued Martha’s hospitality and loved her deeply (John 11:5). But a simple meal would do; spiritual food was what mattered most. Later, it was Martha who made a powerful statement of faith in Jesus at the death of Lazarus (John 11:27)."
    ],
    life: [
      ["Simplify", "“A few things are needed, or just one.” Simpler meals and schedules leave more room for what lasts."],
      ["Busy is not always best", "Good activities can crowd out the most important one: listening to {G}."],
      ["Gentle correction", "Jesus corrected Martha with love, using her name twice. We can correct others kindly."]
    ],
    reflect: [
      "What “many things” distract you from spiritual activities?",
      "How could your family simplify to make more room for Bible reading?",
      "How does Jesus’ tone with Martha show us how to correct others?"
    ],
    together: [
      "What do you like to do when guests come to our home?",
      "Why did Jesus say Mary chose the good part?",
      "When is the best time for our family to listen to a Bible story?"
    ]
  }
});

STORIES.push({
  id: "lazarus", part: "jesus", icon: "🌅", sticker: "🌅", short: "Lazarus",
  title: "Lazarus, Come Out!", ref: "John 11",
  blurb: "Jesus cried with his friends, and then he showed {G}’s amazing power.",
  scenes: [
    { bg: "city", it: [["🧕🏾", 30, 60, 1.2, "shake"], ["👩🏾", 50, 62, 1.2, "shake", .3], ["🧔🏾", 72, 70, 1, "float"], ["🤒", 72, 46, .7, "float"]], t: "Jesus’ dear friend Lazarus became very sick. His sisters, Martha and Mary, sent a message: “Lord, the one you love is sick.”" },
    { bg: "dusk", it: [["🧕🏾", 40, 62, 1.3, "bob"], ["🧔🏾", 66, 60, 1.4, "walk"], ["😢", 40, 34, .7, "float"]], t: "By the time Jesus arrived, Lazarus had died, four days before. Martha ran to meet Jesus. Jesus told her: “Your brother will rise.”" },
    { bg: "dusk", it: [["🧔🏾", 50, 60, 1.4, "bob"], ["😢", 50, 34, .9, "float"], ["👩🏾", 24, 66, 1.1, "shake"], ["👨🏾", 78, 66, 1, "shake", .3]], t: "When Jesus saw Mary and all their friends crying, he was very sad too, and Jesus cried. Everyone could see how much he loved Lazarus." },
    { bg: "hills", it: [["🪨", 64, 58, 1.8, "float"], ["🧔🏾", 28, 62, 1.4, "bob"], ["🙏🏾", 28, 36, .7, "pulse"]], t: "They went to the cave where Lazarus was buried. Jesus said: “Take away the stone.” Then he prayed to his Father." },
    { bg: "light", it: [["🪨", 76, 64, 1.4, "fall"], ["🧔🏾", 30, 62, 1.4, "bob"], ["💬", 30, 34, .8, "pulse"], ["✨", 64, 44, 1.2, "glow"]], t: "Jesus called out loudly: “Lazarus, come out!” And Lazarus came out of the cave, alive!" },
    { bg: "dawn", it: [["🤗", 50, 50, 1.6, "pulse"], ["🧕🏾", 24, 66, 1.1, "jump"], ["👩🏾", 76, 66, 1.1, "jump", .3], ["❤️", 50, 28, .7, "pulse"]], t: "Martha and Mary were so happy! Jesus showed that {G} has the power to bring people back to life. One day, he will do this for many people we love." }
  ],
  lesson: "Jesus feels sad with us when we are sad. And {G} has promised to bring our loved ones back to life.",
  verse: ["I am the resurrection and the life.", "John 11:25"],
  try: "If a friend is sad, sit with them and be kind, just like Jesus did.",
  game: {
    type: "serve", name: "Comfort the Sad Friends", bg: "dusk", n: 10, from: "😢", to: "🤗",
    prompt: "Many friends are crying. Tap each one to comfort them with a hug, like Jesus did.",
    end: "Everyone feels comforted! And Lazarus came back to life. {G}’s promise is real."
  },
  quiz: [
    ["Who were Lazarus’ sisters?", ["Martha and Mary", "Ruth and Naomi", "Sarah and Rebekah"], 0],
    ["What did Jesus do when he saw his friends crying?", ["He laughed", "He went home", "He cried too"], 2],
    ["What did Jesus say at the cave?", ["“Lazarus, come out!”", "“Goodbye, Lazarus”", "“Close the cave”"], 0]
  ],
  study: {
    p: [
      "Lazarus of Bethany, brother of Martha and Mary, fell sick. The sisters sent word: “Lord, see! the one you have affection for is sick.” Jesus waited two days, then told his disciples that Lazarus had “fallen asleep” and he was going to awaken him. They misunderstood; Jesus then said plainly, “Lazarus has died” (John 11:3, 11-14).",
      "When Jesus arrived, Lazarus had been in the tomb four days. Martha said, “I know he will rise in the resurrection on the last day.” Jesus answered: “I am the resurrection and the life.” Martha responded with a beautiful confession: “I have believed that you are the Christ the Son of God” (John 11:24-27).",
      "Seeing Mary and the others weeping, Jesus “groaned within himself and became troubled,” and “Jesus gave way to tears” (John 11:33, 35). Though he knew he would raise Lazarus, he shared their grief.",
      "At the tomb, after the stone was rolled away, Jesus prayed aloud and then cried: “Lazarus, come on out!” The man came out, bound in burial wrappings. Jesus said: “Free him and let him go.” This miracle gives a preview of the resurrection Jesus promised, when “all those in the memorial tombs will hear his voice and come out” (John 5:28, 29)."
    ],
    life: [
      ["Grief is not weakness", "Jesus wept. It is natural and right to feel sorrow when we lose someone."],
      ["Comfort with presence", "Jesus came, listened, and shared tears. Being there can comfort more than many words (Romans 12:15)."],
      ["Hope is real", "Death is compared to sleep. The resurrection hope gives real comfort (1 Thessalonians 4:13)."]
    ],
    reflect: [
      "What does Jesus’ weeping tell you about how he and his Father feel about our pain?",
      "How can you comfort someone who is grieving this month?",
      "Whom are you eager to welcome back in the resurrection?"
    ],
    together: [
      "Why did Jesus cry?",
      "How did Martha and Mary feel when Lazarus came out?",
      "How can we comfort someone who is sad?"
    ]
  }
});
