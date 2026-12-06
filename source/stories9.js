/* New stories, part 3: Washing feet, Jesus is alive, Pentecost, Philip & the Ethiopian, Tabitha, Rhoda, Timothy, Shipwreck, A new world */
STORIES.push({
  id: "feet", part: "jesus", icon: "🦶🏾", sticker: "💧", short: "Washing Feet",
  title: "Jesus Washes His Friends’ Feet", ref: "John 13:1-17",
  blurb: "The greatest teacher did the humblest job, to show us how to love.",
  scenes: [
    { bg: "temple", it: [["🧔🏾", 50, 58, 1.4, "bob"], ["👨🏾", 22, 68, 1, "bob", .2], ["🧔🏾", 36, 70, 1, "bob", .4], ["👳🏾", 66, 70, 1, "bob", .6], ["👨🏾", 80, 68, 1, "bob", .8]], t: "On the last night before he died, Jesus had a special meal with his apostles in an upstairs room." },
    { bg: "desert", it: [["🦶🏾", 30, 72, .8, "bob"], ["🦶🏾", 46, 74, .8, "bob", .3], ["🦶🏾", 62, 72, .8, "bob", .6], ["🌫️", 50, 40, 1, "float"]], t: "People walked everywhere in sandals on dusty roads, so their feet got very dirty. Usually a servant washed the guests’ feet. But there was no servant there." },
    { bg: "temple", it: [["😤", 30, 42, .8, "shake"], ["😤", 70, 40, .8, "shake", .3], ["👑", 50, 30, .7, "float"], ["🧔🏾", 50, 66, 1.2, "bob"]], t: "Earlier, the apostles had been arguing about which one of them was the greatest. Nobody wanted to do the servant’s job." },
    { bg: "temple", it: [["🧔🏾", 40, 62, 1.4, "bob"], ["🪣", 60, 72, .9, "float"], ["💧", 60, 56, .6, "bob"], ["🦶🏾", 76, 74, .8, "bob"]], t: "Then Jesus got up, tied a towel around his waist, poured water into a basin, and began to wash his apostles’ feet, one by one!" },
    { bg: "temple", it: [["🧔🏾", 34, 62, 1.3, "shake"], ["🧔🏾", 66, 62, 1.3, "bob"], ["💬", 34, 34, .8, "pulse"]], t: "Peter said: “You will never wash my feet!” But Jesus explained, and Peter said: “Then wash my hands and my head too!”" },
    { bg: "dawn", it: [["🧔🏾", 50, 58, 1.4, "bob"], ["❤️", 50, 32, .9, "pulse"], ["🤝", 26, 64, .8, "pulse"], ["🤝", 74, 64, .8, "pulse", .3]], t: "Jesus said: “I set the example for you. Just as I did for you, you should also do for each other.” Being humble and serving others makes us truly great." }
  ],
  lesson: "Jesus showed us that real greatness means humbly serving others.",
  verse: ["I set the pattern for you, that just as I did to you, you should do also.", "John 13:15"],
  try: "Do a humble job today without being asked: tidy shoes, wash a cup, or help clean up.",
  game: {
    type: "serve", name: "Serve Like Jesus", bg: "temple", n: 12, from: "🦶🏾", gift: "💧",
    prompt: "Be humble like Jesus! Tap each dusty foot to wash it clean.",
    end: "All clean! Jesus taught us to serve each other with love."
  },
  quiz: [
    ["What job did Jesus do for his apostles?", ["Cooked their dinner", "Washed their feet", "Sang them a song"], 1],
    ["What were the apostles arguing about?", ["Who was the greatest", "Who was the tallest", "Who would eat first"], 0],
    ["What did Jesus want them to learn?", ["To have clean feet", "To be the boss", "To humbly serve each other"], 2]
  ],
  study: {
    p: [
      "On Nisan 14, 33 C.E., Jesus gathered with his apostles in a large upper room for the Passover. Knowing that “his hour had come,” he “loved them to the end” (John 13:1).",
      "Foot-washing was a menial task, normally done by a lowly servant. That evening, the apostles had again disputed about who was greatest (Luke 22:24). Jesus rose, laid aside his outer garments, tied a towel around himself, and began washing their feet.",
      "Peter protested, but Jesus said: “Unless I wash you, you have no part with me.” Peter then asked to be washed all over. Jesus explained that the lesson was not about ritual cleanliness but humility (John 13:8-10).",
      "“If I, the Lord and Teacher, washed your feet, you also should wash the feet of one another. For I set the pattern for you” (John 13:14, 15). That same night Jesus instituted the Memorial of his death, and gave a new commandment: “Love one another; just as I have loved you” (John 13:34)."
    ],
    life: [
      ["No job is beneath us", "If Jesus washed feet, we can do humble tasks gladly at home, at work, and in the congregation."],
      ["Serve without being asked", "No one assigned Jesus this task. Noticing needs and acting on them shows love."],
      ["Humility ends rivalry", "Arguing about status disappears when everyone wants to serve."]
    ],
    reflect: [
      "Why do you think Jesus chose such a practical, humble lesson on his last night?",
      "Which “humble tasks” do we tend to leave for others?",
      "How can parents model humble service for their children?"
    ],
    together: [
      "Why were the apostles’ feet so dirty?",
      "How do you think they felt when Jesus washed their feet?",
      "What humble job can you do for someone today?"
    ]
  }
});

STORIES.push({
  id: "risen", part: "jesus", icon: "🌅", sticker: "🌄", short: "Jesus Is Alive!",
  title: "Jesus Gives His Life, and Is Raised!", ref: "Matthew 26 to 28; John 3:16",
  blurb: "The saddest day, and then the happiest news: Jesus is alive!",
  scenes: [
    { bg: "night", it: [["🧔🏾", 50, 62, 1.4, "bob"], ["🙏🏾", 50, 36, .8, "pulse"], ["🌳", 20, 60, 1.4, "sway"], ["🌳", 82, 62, 1.2, "sway", .4]], t: "After his last meal with his friends, Jesus prayed in a garden. He knew that soon he would give his life for all people." },
    { bg: "dusk", it: [["😠", 30, 44, .9, "shake"], ["😠", 70, 44, .9, "shake", .3], ["🧔🏾", 50, 66, 1.3, "bob"]], t: "Wicked men arrested Jesus, even though he had done nothing wrong. Jesus did not fight back. He let himself be taken." },
    { bg: "dusk", it: [["🌑", 50, 30, 1.2, "float"], ["😢", 30, 62, 1, "float"], ["😢", 70, 62, 1, "float", .4], ["❤️", 50, 66, .8, "pulse"]], t: "They put Jesus to death. The sky became dark, and his friends were very sad. Jesus gave his life because he loves us, so that we can live forever." },
    { bg: "hills", it: [["🪨", 60, 58, 1.8, "float"], ["🌸", 28, 72, .7, "sway"], ["🌿", 82, 74, .8, "sway"]], t: "His body was placed in a tomb cut in rock, and a big stone was rolled in front of it." },
    { bg: "dawn", it: [["🪨", 78, 66, 1.2, "float"], ["✨", 56, 44, 1.6, "glow"], ["🧕🏾", 24, 64, 1.1, "walk"], ["👩🏾", 38, 66, 1.1, "walk", .3]], t: "On the third day, women came early to the tomb. The stone was rolled away! An angel said: “He is not here. He has been raised up!”" },
    { bg: "dawn", it: [["🧔🏾", 50, 56, 1.4, "bob"], ["🙌🏾", 24, 62, 1, "jump"], ["🙌🏾", 76, 62, 1, "jump", .3], ["☀️", 80, 22, 1, "pulse"], ["❤️", 50, 30, .7, "pulse"]], t: "{G} brought Jesus back to life! Jesus appeared to his friends many times. They were so happy! Because of Jesus, we can have the hope of living forever." }
  ],
  lesson: "Jesus gave his life because he loves us, and {G} raised him up. Because of this, we can live forever.",
  verse: ["{G} loved the world so much that he gave his only-begotten Son, so that everyone exercising faith in him might have everlasting life.", "John 3:16"],
  try: "Thank {G} and Jesus in prayer tonight for their great love.",
  game: {
    type: "order", name: "The Greatest Gift",
    prompt: "Put the story in order: Jesus gives his life, and {G} raises him!",
    items: [["🙏🏾", "Jesus prays in the garden"], ["😠", "Jesus is arrested"], ["❤️", "Jesus gives his life for us"], ["🪨", "He is placed in a tomb"], ["✨", "An angel says: He is raised!"], ["🙌🏾", "Jesus visits his happy friends"]],
    end: "Jesus is alive! This is the greatest good news of all."
  },
  quiz: [
    ["Why did Jesus give his life?", ["Because he loves us", "Because he was tired", "Because he was angry"], 0],
    ["What did the women find on the third day?", ["A locked door", "A sleeping guard only", "The stone rolled away and an angel"], 2],
    ["Who raised Jesus back to life?", ["The disciples", "{G}", "The soldiers"], 1]
  ],
  study: {
    p: [
      "After instituting the Memorial of his death, Jesus prayed intensely in Gethsemane. He was betrayed by Judas, arrested, and put through illegal night trials. Though innocent, he did not resist; he could have called on more than twelve legions of angels (Matthew 26:53).",
      "On Nisan 14, Jesus was executed on a stake. As he died, darkness fell over the land. Jesus said that he came “to give his life as a ransom in exchange for many” (Matthew 20:28). His perfect life paid for what Adam lost, opening the way to everlasting life for all who exercise faith (John 3:16; Romans 6:23).",
      "Joseph of Arimathea laid Jesus’ body in a new tomb hewn in rock, and a large stone sealed it. On the third day, women came early and found the stone rolled away. An angel said: “He is not here, for he was raised up, just as he said” (Matthew 28:6).",
      "{G} raised Jesus as a mighty spirit. Over 40 days he appeared to his disciples, once to more than 500 at one time (1 Corinthians 15:6). Jesus asked his followers to remember his death: “Keep doing this in remembrance of me” (Luke 22:19). His resurrection guarantees that {G} can and will raise the dead."
    ],
    life: [
      ["The greatest love", "No one has greater love than to give his life for his friends (John 15:13). Remembering the ransom fills us with gratitude."],
      ["Gratitude leads to action", "Paul said Christ’s love “compels us” to live for him (2 Corinthians 5:14, 15)."],
      ["A sure hope", "Jesus’ resurrection is the guarantee of future resurrections and life forever."]
    ],
    reflect: [
      "How does knowing Jesus willingly gave his life affect how you see yourself?",
      "How can our family prepare our hearts for the yearly Memorial of Jesus’ death?",
      "What does Jesus’ resurrection mean to you personally?"
    ],
    together: [
      "Why did Jesus give his life?",
      "How did the women feel when the angel said Jesus was raised?",
      "What can we say to thank {G} and Jesus?"
    ]
  }
});

STORIES.push({
  id: "pentecost", part: "church", icon: "🔥", sticker: "🔥", short: "Pentecost",
  title: "The Holy Spirit at Pentecost", ref: "Acts 2",
  blurb: "A rushing wind, little flames, and good news in many languages!",
  scenes: [
    { bg: "temple", it: [["🧔🏾", 30, 62, 1.1, "bob"], ["👩🏾", 46, 64, 1.1, "bob", .2], ["👨🏾", 62, 62, 1.1, "bob", .4], ["🧕🏾", 78, 64, 1.1, "bob", .6], ["🙏🏾", 50, 34, .8, "pulse"]], t: "After Jesus went back to heaven, about 120 of his disciples were together in Jerusalem, praying, just as he had told them." },
    { bg: "sky", it: [["💨", 30, 34, 1.2, "fly"], ["💨", 70, 30, 1, "fly", .4], ["🏠", 50, 64, 1.6, "shake"]], t: "Suddenly there was a noise from heaven like a strong rushing wind! It filled the whole house." },
    { bg: "light", it: [["🔥", 26, 36, .7, "pulse"], ["🔥", 50, 30, .7, "pulse", .2], ["🔥", 74, 36, .7, "pulse", .4], ["🧔🏾", 26, 62, 1.1, "bob"], ["👩🏾", 50, 64, 1.1, "bob"], ["👨🏾", 74, 62, 1.1, "bob"]], t: "Something like little flames of fire appeared over each disciple. {G} poured out his holy spirit, his powerful active force, on them." },
    { bg: "city", it: [["💬", 22, 34, .8, "pulse"], ["💬", 50, 28, .8, "pulse", .3], ["💬", 78, 34, .8, "pulse", .6], ["👳🏾", 22, 64, 1, "bob"], ["👩🏿", 50, 66, 1, "bob"], ["👨🏻", 78, 64, 1, "bob"]], t: "The disciples began to speak in many different languages! Visitors from many countries heard about {G}’s wonderful things in their own language." },
    { bg: "city", it: [["🧔🏾", 50, 56, 1.5, "bob"], ["📖", 26, 36, .8, "float"], ["👥", 74, 66, 1.3, "bob"]], t: "Peter stood up and told the crowd about Jesus: how {G} raised him from the dead." },
    { bg: "river", it: [["💧", 30, 70, .8, "bob"], ["💧", 50, 72, .8, "bob", .3], ["💧", 70, 70, .8, "bob", .6], ["🙌🏾", 50, 44, 1.2, "jump"], ["🌍", 82, 26, .8, "spin"]], t: "About 3,000 people believed and were baptized that very day! The good news about Jesus began spreading all over the world." }
  ],
  lesson: "{G}’s holy spirit gives his people power to share the good news with everyone.",
  verse: ["You will receive power when the holy spirit comes upon you, and you will be witnesses of me.", "Acts 1:8"],
  try: "Learn to say “God loves you” in another language, and say it to someone!",
  game: {
    type: "catch", name: "Catch the Little Flames", bg: "light", good: "🔥", n: 12,
    prompt: "{G}’s spirit came like little flames! Catch 12 flames.",
    end: "The disciples were filled with {G}’s spirit and shared the good news in many languages!"
  },
  quiz: [
    ["What sound filled the house at Pentecost?", ["A rushing wind", "A trumpet", "A lion’s roar"], 0],
    ["What appeared over each disciple?", ["A crown", "A bird", "Something like little flames"], 2],
    ["How many people were baptized that day?", ["12", "About 3,000", "1 million"], 1]
  ],
  study: {
    p: [
      "Before ascending to heaven, Jesus told his disciples to wait in Jerusalem for the holy spirit and then be witnesses “to the most distant part of the earth” (Acts 1:8). On the day of Pentecost, 33 C.E., about 120 disciples were gathered together.",
      "Suddenly a noise like a stiff breeze filled the house, tongues as if of fire appeared and rested on each of them, and they were filled with holy spirit, {G}’s active force, and began to speak in different languages (Acts 2:2-4).",
      "Jews and proselytes from many lands, in Jerusalem for the festival, were amazed to hear about “the magnificent things of God” in their own tongues. Peter explained that this fulfilled Joel’s prophecy, and he boldly preached that the Jesus they had executed was raised by {G} and made Lord and Christ (Acts 2:14-36).",
      "Cut to the heart, the people asked what to do. Peter replied: “Repent, and let each one of you be baptized.” About 3,000 were baptized that day. The Christian congregation was born, and the good news began to spread rapidly (Acts 2:37-41)."
    ],
    life: [
      ["The spirit empowers ordinary people", "Fishermen preached to thousands. {G}’s spirit can give us courage and ability too (Luke 11:13)."],
      ["The good news is for every language", "{G} is impartial. Every nation and tongue is welcome (Acts 10:34, 35)."],
      ["Wait and pray", "The disciples prayed together before the spirit came. Prayer prepares us for {G}’s blessing."]
    ],
    reflect: [
      "How does Pentecost show that the good news is meant for everyone?",
      "When have you felt {G}’s spirit helping you speak or act with courage?",
      "How can families pray for holy spirit before sharing their faith?"
    ],
    together: [
      "What would it be like to suddenly speak a new language?",
      "Why did {G} help the disciples speak many languages?",
      "How many languages can we say “hello” in?"
    ]
  }
});

STORIES.push({
  id: "ethiopian", part: "church", icon: "🛞", sticker: "📖", short: "Philip & the Ethiopian",
  title: "Philip and the Ethiopian Official", ref: "Acts 8:26-40",
  blurb: "A chariot, a scroll, and a question: “Do you understand what you are reading?”",
  scenes: [
    { bg: "desert", it: [["🧔🏾", 40, 62, 1.4, "bob"], ["✨", 66, 36, 1.2, "glow"], ["🛤️", 50, 82, 1, "float"]], t: "An angel told the disciple Philip: “Go south to the desert road.” Philip did not know why, but he obeyed." },
    { bg: "desert", it: [["🐎", 30, 66, 1.3, "walk"], ["🛞", 54, 70, 1, "spin"], ["🧔🏿", 60, 54, 1.1, "bob"], ["📜", 74, 46, .8, "float"]], t: "On the road was a chariot. In it sat an important official from Ethiopia, who took care of his queen’s treasure. He was reading from a scroll of the prophet Isaiah." },
    { bg: "desert", it: [["🏃🏾", 34, 64, 1.3, "walk"], ["🧔🏿", 70, 56, 1.2, "bob"], ["💬", 50, 34, .8, "pulse"]], t: "{G}’s spirit said to Philip: “Go to that chariot.” Philip ran alongside and asked: “Do you understand what you are reading?”" },
    { bg: "desert", it: [["🧔🏾", 34, 60, 1.2, "bob"], ["🧔🏿", 64, 60, 1.2, "bob", .3], ["📜", 50, 40, 1, "glow"]], t: "The man said: “How could I, unless someone guides me?” He invited Philip to sit with him. Philip explained that Isaiah was talking about Jesus." },
    { bg: "river", it: [["💧", 50, 76, 1, "bob"], ["🧔🏿", 50, 62, 1.3, "bob"], ["🧔🏾", 30, 62, 1.1, "bob"], ["❓", 50, 34, .7, "float"]], t: "They came to some water. The official said: “Look, water! What stops me from being baptized?” So Philip baptized him." },
    { bg: "dawn", it: [["🐎", 66, 64, 1.3, "walk"], ["🧔🏿", 66, 46, 1, "jump"], ["😊", 40, 36, .9, "pulse"], ["🌍", 22, 30, .8, "spin"]], t: "The Ethiopian man went on his way full of joy, carrying the good news all the way home to Africa!" }
  ],
  lesson: "{G} wants everyone, from every land, to learn about him. We can help others understand the Bible.",
  verse: ["Do you actually know what you are reading?", "Acts 8:30"],
  try: "Read a Bible verse with someone today and talk about what it means.",
  game: {
    type: "journey", name: "Run to the Chariot", mode: "walk", bg: "desert", n: 6, walker: "🏃🏾",
    action: "Run!", count: "Steps",
    prompt: "Help Philip run to the chariot to explain the scroll!",
    decor: [["✨", 8, 40, .8, "twinkle"], ["🐎", 88, 60, 1, "bob"], ["📜", 92, 40, .7, "float"]],
    end: "Philip reached the chariot and helped the man understand {G}’s Word!"
  },
  quiz: [
    ["Where was the Ethiopian official from?", ["Egypt", "Ethiopia", "Greece"], 1],
    ["What was he reading?", ["A scroll of Isaiah", "A newspaper", "A letter from the king"], 0],
    ["What did he do after Philip explained about Jesus?", ["He went back to sleep", "He threw away the scroll", "He was baptized"], 2]
  ],
  study: {
    p: [
      "Philip the evangelizer had been preaching in Samaria when an angel directed him to the desert road from Jerusalem to Gaza (Acts 8:26). He went immediately.",
      "There he found a eunuch, a high official in charge of all the treasure of the Candace, queen of the Ethiopians. Returning from worship in Jerusalem, he was reading aloud from Isaiah in his chariot. Prompted by the spirit, Philip ran alongside and asked: “Do you actually know what you are reading?” He replied: “Really, how could I ever do so unless someone guided me?” (Acts 8:30, 31).",
      "The passage was Isaiah 53:7, 8, about one led like a sheep to the slaughter. Philip began with that scripture and declared to him the good news about Jesus.",
      "Seeing water, the official asked: “What prevents me from getting baptized?” Philip baptized him. Then the spirit led Philip away, and the man “went on his way rejoicing” (Acts 8:36-39). The good news was already reaching Africa."
    ],
    life: [
      ["Obey without knowing why", "Philip went before he knew the purpose. Obedience to {G} often comes before understanding."],
      ["Ask good questions", "Philip’s simple question opened a conversation. A kind question invites people to share."],
      ["Everyone needs a guide", "Even a well-educated official needed help. Humility to learn, and willingness to teach, both matter."]
    ],
    reflect: [
      "What can we learn from Philip’s quick obedience?",
      "How did the Ethiopian’s humility help him?",
      "What questions could you use to start a conversation about the Bible?"
    ],
    together: [
      "Why did Philip run?",
      "How do you think the man felt when he understood the scroll?",
      "Who helps you understand the Bible?"
    ]
  }
});

STORIES.push({
  id: "tabitha", part: "church", icon: "🪡", sticker: "👗", short: "Kind Tabitha",
  title: "Kind Tabitha", ref: "Acts 9:36-42",
  blurb: "A kind woman who sewed clothes for widows, and a wonderful surprise.",
  scenes: [
    { bg: "city", it: [["🧕🏾", 40, 62, 1.4, "bob"], ["🪡", 62, 48, .8, "sway"], ["👗", 70, 66, .8, "float"], ["🌊", 86, 76, .8, "bob"]], t: "In the seaside town of Joppa lived a disciple named Tabitha, also called Dorcas. She was always doing good things for others." },
    { bg: "city", it: [["👗", 30, 50, .9, "pop"], ["🧥", 50, 46, .9, "pop", .3], ["👗", 70, 50, .9, "pop", .6], ["👵🏾", 30, 72, 1, "jump"], ["👵🏾", 70, 72, 1, "jump", .4]], t: "Tabitha sewed beautiful robes and clothes for poor widows. They loved her very much." },
    { bg: "dusk", it: [["😢", 30, 52, .9, "float"], ["😢", 50, 46, .9, "float", .3], ["😢", 70, 52, .9, "float", .6], ["🛏️", 50, 74, 1.1, "float"]], t: "One day Tabitha got sick and died. Her friends were very sad. They sent two men to bring the apostle Peter quickly." },
    { bg: "temple", it: [["👵🏾", 26, 64, 1.1, "shake"], ["👗", 40, 48, .8, "float"], ["👵🏾", 74, 64, 1.1, "shake"], ["🧥", 60, 46, .8, "float"], ["🧔🏾", 50, 66, 1.3, "bob"]], t: "When Peter came, the widows were crying. They showed him all the clothes Tabitha had made for them." },
    { bg: "light", it: [["🧔🏾", 30, 62, 1.3, "bob"], ["🙏🏾", 30, 36, .7, "pulse"], ["🧕🏾", 64, 62, 1.3, "jump"], ["✨", 64, 36, .9, "glow"]], t: "Peter knelt and prayed. Then he said: “Tabitha, get up!” She opened her eyes and sat up!" },
    { bg: "dawn", it: [["🧕🏾", 50, 58, 1.4, "jump"], ["👵🏾", 24, 66, 1, "jump"], ["👵🏾", 76, 66, 1, "jump", .3], ["❤️", 50, 30, .8, "pulse"]], t: "Peter called the widows and showed them Tabitha alive! Everyone was so happy, and many people believed in {G}." }
  ],
  lesson: "{G} notices every kind thing we do for others, especially for people in need.",
  verse: ["{G} is not unrighteous so as to forget your work and the love you showed.", "Hebrews 6:10"],
  try: "Make or draw something for someone who would be happy to receive it.",
  game: {
    type: "serve", name: "Tabitha’s Gifts", bg: "city", n: 10, from: "👵🏾", gift: "👗",
    prompt: "Help Tabitha give warm clothes to all the widows!",
    end: "Everyone has new clothes! {G} loved Tabitha’s kindness."
  },
  quiz: [
    ["What did Tabitha make for the widows?", ["Bread", "Clothes", "Toys"], 1],
    ["Who came when Tabitha died?", ["The apostle Peter", "King David", "Moses"], 0],
    ["What happened after Peter prayed?", ["It rained", "Peter went home", "Tabitha came back to life"], 2]
  ],
  study: {
    p: [
      "In the port city of Joppa lived a disciple named Tabitha, which translated is Dorcas, meaning “gazelle.” She “abounded in good deeds and gifts of mercy” (Acts 9:36).",
      "She fell sick and died. Her body was washed and laid in an upper room. The disciples, hearing that Peter was nearby in Lydda, sent two men urging him to come without delay.",
      "When Peter arrived, “all the widows came to him weeping and showing the many inner and outer garments that Dorcas had made while she was with them” (Acts 9:39). Her life was summarized not by speeches but by practical kindness.",
      "Peter put everyone outside, knelt and prayed, and said: “Tabitha, rise!” She opened her eyes and sat up. Peter presented her alive to the holy ones and widows. The news spread throughout Joppa, “and many became believers in the Lord” (Acts 9:40-42)."
    ],
    life: [
      ["Use your skills for others", "Tabitha used sewing to serve. Every talent, cooking, fixing, drawing, can show love."],
      ["Kindness is remembered", "The widows held up her work. Our good deeds leave a lasting memory, and {G} remembers them too."],
      ["Care for the vulnerable", "Widows had few resources. True worship includes caring for those in need (James 1:27)."]
    ],
    reflect: [
      "What would people hold up to remember your kindness?",
      "What skill do you have that could help someone in need?",
      "How does this account comfort those grieving a kind loved one?"
    ],
    together: [
      "What did Tabitha like to do?",
      "Why were the widows crying?",
      "What could our family make for someone?"
    ]
  }
});

STORIES.push({
  id: "rhoda", part: "church", icon: "🚪", sticker: "🚪", short: "Peter & Rhoda",
  title: "Peter at the Door, and Happy Rhoda", ref: "Acts 12:1-17",
  blurb: "An angel opens the prison, and a girl is so happy she forgets to open the door!",
  scenes: [
    { bg: "nightcity", it: [["🧔🏾", 50, 62, 1.3, "bob"], ["⛓️", 36, 66, .9, "sway"], ["⛓️", 64, 66, .9, "sway", .3], ["💂🏾", 20, 62, 1, "bob"], ["💂🏾", 80, 62, 1, "bob", .4]], t: "King Herod put the apostle Peter in prison. Peter was chained between two soldiers, with more guards at the door." },
    { bg: "temple", it: [["🙏🏾", 30, 56, 1, "pulse"], ["🙏🏾", 50, 52, 1, "pulse", .3], ["🙏🏾", 70, 56, 1, "pulse", .6], ["🏠", 50, 76, 1, "float"]], t: "Meanwhile, the disciples were praying hard for Peter at the house of Mary, the mother of Mark." },
    { bg: "light", it: [["✨", 60, 40, 1.6, "glow"], ["🧔🏾", 40, 62, 1.3, "bob"], ["⛓️", 40, 78, .8, "fall"]], t: "That night, an angel appeared and light shone in the cell. The angel said: “Get up quickly!” and the chains fell off Peter’s hands!" },
    { bg: "nightcity", it: [["✨", 36, 46, 1.2, "glow"], ["🧔🏾", 56, 62, 1.3, "walk"], ["🚪", 80, 56, 1.2, "float"]], t: "Peter followed the angel past the guards. The big iron gate opened by itself! Then the angel left, and Peter was free." },
    { bg: "nightcity", it: [["🚪", 40, 58, 1.4, "float"], ["👧🏾", 60, 62, 1.2, "jump"], ["🧔🏾", 22, 62, 1.1, "bob"], ["😃", 60, 36, .8, "pulse"]], t: "Peter knocked on the gate of Mary’s house. A servant girl named Rhoda came. When she heard Peter’s voice, she was so happy that she ran inside without opening the gate!" },
    { bg: "temple", it: [["👧🏾", 30, 62, 1.1, "jump"], ["😮", 56, 46, .9, "bob"], ["🧔🏾", 76, 62, 1.2, "bob"], ["🙌🏾", 50, 32, .8, "jump"]], t: "“Peter is at the gate!” The others said: “You are crazy!” But Peter kept knocking. When they opened it, they were amazed! {G} had answered their prayers." }
  ],
  lesson: "{G} hears the prayers of his people, sometimes in ways that surprise us!",
  verse: ["The supplication of a righteous man has a powerful effect.", "James 5:16"],
  try: "Pray for a friend or someone in the congregation by name today.",
  game: {
    type: "choose", name: "Open the Door, Rhoda!", bg: "nightcity",
    prompt: "Help Rhoda make good choices!",
    rounds: [
      ["🚪", "Someone is knocking at night. Rhoda hears Peter’s voice! What should she do first?", [["Run inside and leave him outside", false, "Oops, that is what Rhoda did, she was so excited!"], ["Open the gate and let Peter in", true, "Yes! Then everyone can see him."]]],
      ["🙏🏾", "Your friend is sick. What can you do, like the disciples did for Peter?", [["Pray to {G} for them", true, "{G} listens to our prayers for others."], ["Forget about them", false, "Think again. Friends pray for each other."]]],
      ["😮", "{G} answered the disciples’ prayers. How should we feel when {G} answers our prayers?", [["Thankful and happy", true, "Yes! Always say thank you to {G}."], ["Not interested", false, "Hmm. {G}’s answers are something to celebrate!"]]]
    ],
    end: "Great choices! Keep praying, and say thank you when {G} answers."
  },
  quiz: [
    ["Who put Peter in prison?", ["King Herod", "King David", "Pharaoh"], 0],
    ["Who freed Peter from prison?", ["The soldiers", "An angel", "Rhoda"], 1],
    ["What did Rhoda do when she heard Peter’s voice?", ["She screamed and hid", "She opened the gate quickly", "She ran inside without opening the gate"], 2]
  ],
  study: {
    p: [
      "King Herod Agrippa I executed the apostle James and, seeing that it pleased the Jews, arrested Peter too, intending to bring him out after the Passover. Peter was guarded by four shifts of four soldiers each. Meanwhile, “the congregation was praying intensely to God for him” (Acts 12:5).",
      "On the night before his trial, Peter was sleeping between two soldiers, bound with two chains. An angel appeared, light shone in the cell, and the angel struck Peter on the side: “Get up quickly!” The chains fell off. Peter followed, thinking he was seeing a vision, past two guard posts to the iron gate leading into the city, which opened by itself (Acts 12:7-10).",
      "Coming to his senses, Peter went to the home of Mary, John Mark’s mother, where many were praying. A servant girl named Rhoda recognized his voice and, out of joy, ran in without opening the gate. The disciples told her, “You are out of your mind,” then suggested it was “his angel.” Peter kept knocking, and when they opened, they were astonished (Acts 12:12-16).",
      "The account, with its touch of humour, shows that {G} answers prayers, sometimes more quickly and dramatically than even the people praying expect."
    ],
    life: [
      ["Pray intensely for others", "The congregation prayed earnestly for Peter. Our prayers for fellow believers matter."],
      ["Expect {G} to act", "The disciples were surprised by the answer they prayed for. Faith includes expecting {G} to respond."],
      ["Joy is beautiful", "Rhoda’s excitement is endearing. Happiness in {G}’s blessings is part of true worship."]
    ],
    reflect: [
      "Why do you think the disciples didn’t believe Rhoda at first?",
      "Whom can we pray for “intensely” this week?",
      "Have you ever been surprised by how {G} answered a prayer?"
    ],
    together: [
      "Why did Rhoda forget to open the gate?",
      "How did the disciples feel when they saw Peter?",
      "Who should we pray for tonight?"
    ]
  }
});

STORIES.push({
  id: "timothy", part: "church", icon: "📖", sticker: "📖", short: "Young Timothy",
  title: "Young Timothy Learns from His Family", ref: "Acts 16:1-5; 2 Timothy 1:5; 3:15",
  blurb: "A grandmother and a mother taught a boy to love {G}’s Word.",
  scenes: [
    { bg: "city", it: [["👵🏾", 26, 62, 1.3, "bob"], ["👩🏾", 50, 62, 1.3, "bob", .3], ["👦🏾", 72, 66, 1, "jump"], ["❤️", 50, 32, .7, "pulse"]], t: "In the town of Lystra lived a boy named Timothy with his mother, Eunice, and his grandmother, Lois. They both loved {G}." },
    { bg: "temple", it: [["📜", 50, 44, 1.4, "glow"], ["👵🏾", 26, 66, 1.2, "bob"], ["👦🏾", 72, 68, 1, "bob"]], t: "From the time Timothy was a little baby, his mother and grandmother taught him the holy writings. They read and talked about {G}’s Word every day." },
    { bg: "garden", it: [["👦🏾", 40, 62, 1.2, "bob"], ["🙏🏾", 40, 36, .7, "pulse"], ["🌱", 64, 72, .9, "grow"], ["🌳", 80, 60, 1.2, "grow", .5]], t: "Timothy grew up loving {G}. People in the congregation said good things about him because he was kind and faithful." },
    { bg: "desert", it: [["🧔🏾", 34, 62, 1.4, "bob"], ["👦🏾", 60, 64, 1.2, "jump"], ["💬", 34, 34, .7, "pulse"]], t: "When the apostle Paul visited, he saw what a fine young man Timothy was. Paul invited Timothy to travel with him and help in the preaching work!" },
    { bg: "seaday", it: [["⛵", 50, 64, 1.5, "rock"], ["🧔🏾", 40, 48, .8, "bob"], ["👦🏾", 58, 50, .8, "bob"], ["🌍", 80, 26, .8, "spin"]], t: "Timothy traveled to many cities with Paul. He helped and encouraged the congregations. Paul loved him like a son." },
    { bg: "dawn", it: [["📖", 50, 44, 1.4, "glow"], ["👦🏾", 30, 66, 1, "bob"], ["👧🏾", 70, 66, 1, "bob", .3], ["✨", 50, 24, .7, "twinkle"]], t: "Paul told Timothy: “Don’t let anyone look down on you because you are young. Be an example.” Young ones can be wonderful examples too!" }
  ],
  lesson: "What we learn from {G}’s Word at home helps us grow into strong and faithful servants of {G}.",
  verse: ["From infancy you have known the holy writings.", "2 Timothy 3:15"],
  try: "Ask Amma, Appa or someone in your family to read a Bible verse with you today.",
  game: {
    type: "pick", name: "Grow Strong Like Timothy",
    prompt: "What helped Timothy grow strong in faith? Pick the 5 good things!",
    items: [["📖", "Reading {G}’s Word", true], ["👵🏾", "Grandma Lois’ teaching", true], ["👩🏾", "Mother Eunice’s example", true], ["🙏🏾", "Praying every day", true], ["🧔🏾", "A good friend like Paul", true], ["📺", "Watching TV all day", false, "Fun sometimes, but it did not make Timothy strong in faith."], ["😤", "Grumbling", false, "Grumbling does not help us grow."]],
    end: "Just like Timothy, you can grow strong by learning {G}’s Word with your family!"
  },
  quiz: [
    ["Who taught Timothy about {G}?", ["His mother and grandmother", "A king", "Nobody"], 0],
    ["Since when did Timothy know the holy writings?", ["Since he was old", "Since he was a baby", "Since last week"], 1],
    ["Who invited Timothy to travel with him?", ["Moses", "Peter", "The apostle Paul"], 2]
  ],
  study: {
    p: [
      "Timothy grew up in Lystra in Asia Minor. His father was a Greek, apparently not a believer, but his mother, Eunice, and grandmother, Lois, had “sincere faith” (2 Timothy 1:5). From infancy, Timothy was taught the holy writings, the Hebrew Scriptures (2 Timothy 3:15).",
      "When Paul revisited Lystra about 50 C.E., Timothy was “well-reported on by the brothers in Lystra and Iconium” (Acts 16:2). Paul chose him as a travelling companion.",
      "Timothy served for many years with Paul, who sent him to strengthen congregations in Thessalonica, Corinth, Philippi and Ephesus. Paul wrote: “I have no one else with a disposition like his who will genuinely care for the things pertaining to you” (Philippians 2:20).",
      "Timothy may have been shy or had frequent health problems, yet Paul encouraged him: “Let no one look down on your youth. Instead, become an example to the faithful ones in speech, in conduct, in love, in faith, in chastity” (1 Timothy 4:12)."
    ],
    life: [
      ["Teaching starts early", "Lois and Eunice began “from infancy.” Even babies benefit from hearing {G}’s Word and seeing faith in action."],
      ["Faith can grow in a divided home", "Timothy’s father didn’t share the faith, yet Timothy flourished through his mother and grandmother."],
      ["Young people can be examples", "Paul did not wait for Timothy to be older. Youths can set a fine example now."]
    ],
    reflect: [
      "What did Lois and Eunice do that made such a lasting difference?",
      "How can grandparents and other relatives support a child’s faith?",
      "In what way can young ones in your family be an example right now?"
    ],
    together: [
      "Who teaches you about {G} at home?",
      "What is your favourite Bible story to read together?",
      "How can you be a good example like Timothy?"
    ]
  }
});

STORIES.push({
  id: "shipwreck", part: "church", icon: "⛵", sticker: "🏝️", short: "Paul’s Shipwreck",
  title: "Paul and the Great Shipwreck", ref: "Acts 27 and 28",
  blurb: "A terrible storm, a promise from {G}, and everyone safe on an island!",
  scenes: [
    { bg: "seaday", it: [["⛵", 50, 62, 1.8, "rock"], ["🧔🏾", 50, 46, .8, "bob"], ["💂🏾", 64, 48, .7, "bob"]], t: "The apostle Paul was a prisoner on a big ship sailing to Rome, with 276 people on board." },
    { bg: "storm", it: [["⛵", 50, 60, 1.8, "rock"], ["⛈️", 26, 22, 1, "shake"], ["⛈️", 74, 20, 1, "shake", .3], ["🌊", 20, 76, 1.2, "bob"], ["🌊", 80, 78, 1.2, "bob", .5]], t: "A terrible storm came. For many days they could not see the sun or the stars. Everyone thought they would die." },
    { bg: "storm", it: [["🧔🏾", 50, 60, 1.5, "bob"], ["✨", 74, 36, 1, "glow"], ["💬", 30, 34, .8, "pulse"]], t: "But Paul stood up and said: “Take courage! An angel of {G} told me: not one of you will die. Only the ship will be lost.”" },
    { bg: "storm", it: [["🍞", 30, 60, .9, "pop"], ["🙏🏾", 50, 44, .9, "pulse"], ["😊", 70, 60, .9, "bob"], ["⛵", 50, 76, 1.2, "rock"]], t: "Paul took some bread, thanked {G} in front of everyone, and began to eat. Then everyone felt encouraged and ate too." },
    { bg: "seaday", it: [["🪵", 30, 72, .9, "bob"], ["🏊🏾", 44, 70, .9, "swim"], ["🪵", 60, 74, .9, "bob", .3], ["🏊🏾", 74, 72, .9, "swim", .4], ["🏝️", 84, 46, 1.4, "float"]], t: "The ship hit a sandbar and broke apart! Some people swam, and others held on to planks and pieces of the ship." },
    { bg: "dawn", it: [["🔥", 50, 64, 1.2, "pulse"], ["🏝️", 76, 40, 1.2, "float"], ["😊", 26, 56, .9, "jump"], ["😊", 70, 62, .9, "jump", .3], ["🧔🏾", 40, 62, 1.1, "bob"]], t: "Everyone reached the island of Malta safely, all 276 people! The kind islanders made a fire to warm them. {G} kept his promise." }
  ],
  lesson: "{G} keeps his promises, even in the biggest storms of life.",
  verse: ["Take courage, for I believe God that it will be exactly as it has been told to me.", "Acts 27:25"],
  try: "Encourage someone today who looks worried. Tell them about a promise of {G}.",
  game: {
    type: "serve", name: "Everyone to Shore!", bg: "seaday", n: 12, from: "🏊🏾", gift: "🪵",
    prompt: "The ship broke apart! Tap each person to give them a plank to float to the island.",
    end: "All 276 people reached the island safely! {G} kept his promise."
  },
  quiz: [
    ["Where was Paul’s ship going?", ["Rome", "Egypt", "Nineveh"], 0],
    ["Who told Paul that everyone would be safe?", ["The captain", "A fisherman", "An angel of {G}"], 2],
    ["What happened at the end?", ["Everyone reached the island safely", "Only Paul was saved", "They went back home"], 0]
  ],
  study: {
    p: [
      "Paul, appealing to Caesar, was sent to Rome as a prisoner under the centurion Julius, travelling with Luke and Aristarchus. Paul warned that sailing late in the season would bring loss, but the pilot and owner prevailed (Acts 27:9-11).",
      "A tempestuous wind called Euraquilo struck, and for many days neither sun nor stars appeared. “All hope of our being saved began to fade” (Acts 27:20). Paul stood up and told them an angel of {G} had appeared to him: there would be no loss of life, only of the ship.",
      "On the fourteenth night, Paul urged everyone to eat, took bread, gave thanks to {G} before them all, and began eating. “So they all became cheerful” and ate too. There were 276 people on board (Acts 27:33-37).",
      "At daybreak they ran the ship aground on a sandbar, and it broke apart. Some swam; others floated on planks. “And so all were brought safely to land” on Malta, where the islanders showed “extraordinary human kindness” (Acts 27:44; 28:2)."
    ],
    life: [
      ["Calm faith encourages others", "One man’s trust in {G} cheered a whole ship of frightened people."],
      ["Give thanks publicly", "Paul prayed before eating in front of strangers. Small acts of faith can be a strong witness."],
      ["Kindness from unexpected places", "The islanders showed great kindness. We can show the same to people in trouble."]
    ],
    reflect: [
      "What helped Paul stay calm when “all hope began to fade”?",
      "How can our faith encourage others during community crises?",
      "When have strangers shown you “extraordinary kindness”?"
    ],
    together: [
      "How do you think the people felt during the storm?",
      "What did Paul do before he ate?",
      "How can we cheer up someone who is worried?"
    ]
  }
});

STORIES.push({
  id: "paradise", part: "church", icon: "🌈", sticker: "🌈", short: "A New World",
  title: "{G}’s Promise: A Beautiful New World", ref: "Revelation 21:1-5; Isaiah 11:6-9",
  blurb: "No more tears, no more sickness, and lions and lambs as friends!",
  scenes: [
    { bg: "dusk", it: [["😢", 26, 48, .9, "float"], ["🤒", 50, 44, .9, "float", .3], ["😠", 74, 48, .9, "shake"], ["🌍", 50, 72, 1.2, "float"]], t: "Today, people get sick, people fight, and sometimes we lose people we love. That makes {G} sad too. But {G} has made a wonderful promise." },
    { bg: "light", it: [["👑", 50, 34, 1.3, "glow"], ["🧔🏾", 50, 62, 1.3, "bob"], ["✨", 26, 40, .7, "twinkle"], ["✨", 74, 40, .7, "twinkle", .5]], t: "{G}’s Kingdom, with Jesus as King, will rule over the whole earth. It will get rid of everything bad." },
    { bg: "rainbow", it: [["🌍", 50, 46, 1.6, "spin"], ["🌳", 22, 66, 1.2, "grow"], ["🌸", 40, 76, .8, "grow", .3], ["🌴", 78, 64, 1.2, "grow", .6]], t: "The whole earth will become a beautiful paradise, like the garden of Eden, full of flowers, fruit trees and clean rivers." },
    { bg: "garden", it: [["🦁", 30, 64, 1.3, "bob"], ["🐑", 54, 68, 1, "bob", .3], ["🧒🏾", 74, 62, 1, "jump"], ["🐻", 16, 72, .9, "bob", .5], ["🐄", 88, 72, .9, "bob", .6]], t: "Animals will be friends! The lion and the lamb will lie down together, and a little child will lead them." },
    { bg: "eden", it: [["😊", 26, 50, 1, "jump"], ["👴🏾", 44, 64, 1.1, "jump", .2], ["👵🏾", 62, 64, 1.1, "jump", .4], ["💪🏾", 80, 48, .8, "pulse"]], t: "{G} will wipe out every tear from our eyes. Nobody will be sick, nobody will grow old and weak, and there will be no more death!" },
    { bg: "dawn", it: [["🤗", 50, 52, 1.5, "pulse"], ["👨‍👩‍👧", 24, 68, 1.1, "bob"], ["❤️", 76, 34, .8, "pulse"], ["🌈", 76, 66, 1, "float"]], t: "Even loved ones who have died will be brought back to life, and we can hug them again! {G} says: “Look! I am making all things new.”" }
  ],
  lesson: "{G} has promised a beautiful new world where everyone will be happy forever, and {G} always keeps his promises.",
  verse: ["He will wipe out every tear from their eyes, and death will be no more.", "Revelation 21:4"],
  try: "Draw a picture of what you want to do first in the new world, and show your family!",
  game: {
    type: "balloons", name: "Life in Paradise", bg: "rainbow", n: 8,
    prompt: "Pop the balloons that show what life will be like in {G}’s new world!",
    good: ["No more tears", "Friendly lions", "Everyone healthy", "Loved ones come back", "Peace everywhere", "Beautiful gardens", "Living forever", "Lots of good food"],
    bad: ["Sickness", "Fighting", "Being sad", "Growing old"],
    end: "What a beautiful promise! {G} will make all things new."
  },
  quiz: [
    ["Who will be King of {G}’s Kingdom?", ["Jesus", "Pharaoh", "Goliath"], 0],
    ["How will animals be in the new world?", ["Scary", "Friendly and peaceful", "All gone"], 1],
    ["What will {G} wipe away from our eyes?", ["Dust", "Sleep", "Every tear"], 2]
  ],
  study: {
    p: [
      "The Bible’s final book closes the story that began in Genesis. What was lost in Eden, a perfect home and life without death, will be restored. Revelation 21:3, 4 says: “The tent of God is with mankind… He will wipe out every tear from their eyes, and death will be no more, neither will mourning nor outcry nor pain be anymore. The former things have passed away.”",
      "This hope rests on {G}’s Kingdom, the government Jesus taught us to pray for (Matthew 6:9, 10). Daniel 2:44 foretold that this Kingdom will crush all human governments and stand forever.",
      "Isaiah painted the scene: the wolf dwelling with the lamb, the lion eating straw like the bull, and “a little boy will lead them.” No one will be sick (Isaiah 33:24), people will build houses and enjoy them (Isaiah 65:21, 22), and “the righteous will possess the earth, and they will live forever on it” (Psalm 37:29).",
      "The resurrection will bring back billions, both righteous and unrighteous (Acts 24:15). The One sitting on the throne says: “Look! I am making all things new… These words are faithful and true” (Revelation 21:5)."
    ],
    life: [
      ["Hope helps us endure", "A clear picture of the future helps us cope with sickness, loss and injustice now."],
      ["Live like citizens now", "If we want to live in a peaceful world, we can practise peace, kindness and honesty today."],
      ["Share the hope", "This good news is for everyone. Jesus said it would be preached in all the inhabited earth (Matthew 24:14)."]
    ],
    reflect: [
      "Which promise about the new world means the most to you personally?",
      "How does this hope change the way you handle a difficult situation today?",
      "How can families keep the hope of paradise vivid for children?"
    ],
    together: [
      "Which animal would you like to play with in paradise?",
      "Who would you like to see again when {G} brings people back to life?",
      "What will you do first in the new world?"
    ]
  }
});
