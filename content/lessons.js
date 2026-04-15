/* lessons.js — All lesson content for A1–C1.
   Simple language, IELTS-aligned (Listening, Reading, Writing, Speaking, Vocab, Grammar). */

const LESSONS = {
  A1: [
    {
      id: 'A1-1',
      title: 'Greetings and Hello',
      goal: 'Say hello and introduce yourself.',
      explain: 'When we meet someone, we say "Hello" or "Hi". Then we say our name.',
      examples: ['Hello, I am Maria.', 'Hi, my name is John.', 'Good morning! I am Anna.'],
      vocab: [
        {word:'Hello', meaning:'A friendly word to greet someone.'},
        {word:'Name', meaning:'What people call you.'},
        {word:'Good morning', meaning:'A greeting in the morning.'}
      ],
      grammar: 'Use "I am" + your name. Example: I am Maria.',
      reading: {
        text: 'Hello! My name is Anna. I am from Spain. I am 55 years old. I am happy to learn English.',
        questions: [
          {q:'What is her name?', options:['Maria','Anna','Sara'], answer:1},
          {q:'Where is she from?', options:['Italy','France','Spain'], answer:2},
          {q:'How old is she?', options:['45','55','65'], answer:1}
        ]
      },
      listening: {
        script: '"Hello, my name is Tom. I am from England. Nice to meet you."',
        instruction: 'Read this out loud slowly. Then read it again faster.'
      },
      writing: {
        prompt: 'Write 2 sentences. Say your name and where you are from.',
        example: 'Hello, I am Maria. I am from Greece.'
      },
      speaking: {
        prompt: 'Stand up. Say "Hello, my name is ___. I am from ___." 3 times out loud.'
      },
      errors: [
        {bad:'Hello, I Maria.', good:'Hello, I am Maria.', tip:'Always use "am" after I.'},
        {bad:'My name Anna.', good:'My name is Anna.', tip:'Use "is" with name.'}
      ],
      quiz: [
        {q:'How do we say hello in the morning?', options:['Good night','Good morning','Goodbye'], answer:1},
        {q:'Pick the correct sentence:', options:['I am happy.','I happy.','Am I happy.'], answer:0},
        {q:'What word means "what people call you"?', options:['Age','Name','City'], answer:1}
      ],
      homework: {
        speaking: 'Say hello and introduce yourself to a family member out loud.',
        writing: 'Write 3 sentences about you (name, country, age).',
        reading: 'Read the paragraph above 3 times.',
        listening: 'Listen to someone say hello in English (TV, video, phone).'
      }
    },
    {
      id: 'A1-2',
      title: 'Numbers 1 to 20',
      goal: 'Count and say numbers 1 to 20.',
      explain: 'Numbers help us tell time, age, and prices. Learn 1 to 20 first.',
      examples: ['one, two, three, four, five', 'six, seven, eight, nine, ten', 'I am 60 years old.'],
      vocab: [
        {word:'One', meaning:'The number 1.'},
        {word:'Ten', meaning:'The number 10.'},
        {word:'Twenty', meaning:'The number 20.'}
      ],
      grammar: 'Use numbers with "I have" or "I am". Example: I have two cats. I am 60 years old.',
      reading: {
        text: 'I have two children. My son is twenty years old. My daughter is fifteen. I have one dog and three cats.',
        questions: [
          {q:'How many children?', options:['One','Two','Three'], answer:1},
          {q:'How old is the son?', options:['15','20','25'], answer:1},
          {q:'How many cats?', options:['One','Two','Three'], answer:2}
        ]
      },
      listening: {
        script: '"I have one sister. She is twelve years old. We live with two cats."',
        instruction: 'Read out loud. Count slowly: one, two, three...'
      },
      writing: {
        prompt: 'Write the numbers 1 to 10 in words.',
        example: 'one, two, three, four, five, six, seven, eight, nine, ten'
      },
      speaking: {
        prompt: 'Count out loud from 1 to 20. Then count from 20 to 1.'
      },
      errors: [
        {bad:'I have two cat.', good:'I have two cats.', tip:'Add "s" for more than one.'},
        {bad:'I am twenty year old.', good:'I am twenty years old.', tip:'Use "years" for age.'}
      ],
      quiz: [
        {q:'What is 5 + 5?', options:['eight','ten','twelve'], answer:1},
        {q:'Pick the correct sentence:', options:['I have 3 cat.','I have 3 cats.','I has 3 cats.'], answer:1},
        {q:'How do we write 12?', options:['twelve','twenty','two'], answer:0}
      ],
      homework: {
        speaking: 'Count 1 to 20 out loud 3 times.',
        writing: 'Write your phone number in words.',
        reading: 'Read prices in a shop or on TV in English.',
        listening: 'Listen to numbers in a song or video.'
      }
    },
    {
      id: 'A1-3',
      title: 'My Family',
      goal: 'Talk about your family.',
      explain: 'Family words: mother, father, sister, brother, son, daughter, husband, wife.',
      examples: ['I have one sister.', 'My mother is kind.', 'This is my husband.'],
      vocab: [
        {word:'Mother', meaning:'Your mom.'},
        {word:'Father', meaning:'Your dad.'},
        {word:'Husband', meaning:'A married man.'},
        {word:'Wife', meaning:'A married woman.'}
      ],
      grammar: 'Use "my" before family words. Example: my mother, my son.',
      reading: {
        text: 'My family is small. I have one husband and two children. My son is John. My daughter is Lisa. We live in a small house. We are happy together.',
        questions: [
          {q:'How many children?', options:['One','Two','Three'], answer:1},
          {q:'What is the daughter\'s name?', options:['Anna','Lisa','Mary'], answer:1},
          {q:'Where do they live?', options:['Big house','Small house','Hotel'], answer:1}
        ]
      },
      listening: {
        script: '"This is my family. My husband is Mark. My daughter is Sara."',
        instruction: 'Read it slowly. Then say it about your own family.'
      },
      writing: {
        prompt: 'Write 4 sentences about your family.',
        example: 'I have one husband. His name is Tom. I have two children. We are happy.'
      },
      speaking: {
        prompt: 'Tell a person (or mirror): "My family has ___ people. I have ___."'
      },
      errors: [
        {bad:'I have a sons.', good:'I have a son.', tip:'Use "a" with one. Use "two" without "a".'},
        {bad:'My mother are kind.', good:'My mother is kind.', tip:'Use "is" with one person.'}
      ],
      quiz: [
        {q:'A married woman is a:', options:['sister','wife','mother'], answer:1},
        {q:'Pick correct sentence:', options:['My son is happy.','My son are happy.','My son be happy.'], answer:0},
        {q:'Father means:', options:['mom','dad','brother'], answer:1}
      ],
      homework: {
        speaking: 'Describe your family out loud in 4 sentences.',
        writing: 'Draw a family tree and write each name.',
        reading: 'Read your sentences to a family member.',
        listening: 'Listen to a family conversation in English.'
      }
    }
  ],

  A2: [
    {
      id: 'A2-1',
      title: 'Daily Routines',
      goal: 'Talk about what you do every day.',
      explain: 'Use Present Simple to talk about routines. Example: I wake up at 7. I eat breakfast.',
      examples: ['I wake up at 7 a.m.', 'I drink coffee.', 'I go for a walk in the morning.'],
      vocab: [
        {word:'Wake up', meaning:'Stop sleeping.'},
        {word:'Breakfast', meaning:'The first meal of the day.'},
        {word:'Routine', meaning:'Things you do every day.'}
      ],
      grammar: 'Present Simple: I + verb. Example: I eat. I work. I sleep.',
      reading: {
        text: 'Every morning, Maria wakes up at 6 a.m. She drinks tea and eats toast. Then she walks in the park for 30 minutes. After that, she reads the news. She goes to bed at 10 p.m.',
        questions: [
          {q:'What time does she wake up?', options:['5 a.m.','6 a.m.','7 a.m.'], answer:1},
          {q:'What does she drink?', options:['Coffee','Tea','Juice'], answer:1},
          {q:'How long does she walk?', options:['10 min','30 min','1 hour'], answer:1}
        ]
      },
      listening: {
        script: '"In the morning I have breakfast. Then I walk to the shop. In the evening I read a book."',
        instruction: 'Read out loud. Notice the order: morning, then, evening.'
      },
      writing: {
        prompt: 'Write 5 sentences about your daily routine.',
        example: 'I wake up at 7. I eat breakfast. I clean the house. I cook lunch. I sleep at 10.'
      },
      speaking: {
        prompt: 'Describe your day from morning to night, out loud.'
      },
      errors: [
        {bad:'I waking up at 7.', good:'I wake up at 7.', tip:'Use simple verb for routines.'},
        {bad:'She drink tea.', good:'She drinks tea.', tip:'Add "s" with he/she/it.'}
      ],
      quiz: [
        {q:'Pick the correct sentence:', options:['She eats breakfast.','She eat breakfast.','She eating breakfast.'], answer:0},
        {q:'When do we have breakfast?', options:['Morning','Night','Evening'], answer:0},
        {q:'Routine means:', options:['New things','Daily things','Strange things'], answer:1}
      ],
      homework: {
        speaking: 'Tell someone your daily routine in English.',
        writing: 'Write a list of 8 things you do every day.',
        reading: 'Read your list out loud 2 times.',
        listening: 'Watch a 2-minute morning routine video in English.'
      }
    },
    {
      id: 'A2-2',
      title: 'Food and Drinks',
      goal: 'Order food and talk about meals.',
      explain: 'Use "I would like" to order food politely. Example: I would like a coffee, please.',
      examples: ['I would like some bread.', 'Can I have water, please?', 'I do not eat meat.'],
      vocab: [
        {word:'Hungry', meaning:'You want to eat.'},
        {word:'Thirsty', meaning:'You want to drink.'},
        {word:'Order', meaning:'Ask for food in a restaurant.'}
      ],
      grammar: 'Polite request: "I would like" + food. Or: "Can I have" + food + "please".',
      reading: {
        text: 'Maria is in a café. She is hungry. She orders a sandwich and a cup of tea. The waiter brings her food in 5 minutes. The sandwich is fresh and the tea is hot. She is happy.',
        questions: [
          {q:'Where is Maria?', options:['Home','Café','Park'], answer:1},
          {q:'What does she order?', options:['Pizza','Soup','Sandwich and tea'], answer:2},
          {q:'How is the food?', options:['Cold','Fresh','Bad'], answer:1}
        ]
      },
      listening: {
        script: '"Hello! I would like a coffee and a piece of cake, please. Thank you very much."',
        instruction: 'Practice this in front of a mirror as if you are in a café.'
      },
      writing: {
        prompt: 'Write what you ate today (breakfast, lunch, dinner).',
        example: 'For breakfast I ate eggs. For lunch I had soup. For dinner I cooked rice.'
      },
      speaking: {
        prompt: 'Pretend to order at a café. Say what you want politely.'
      },
      errors: [
        {bad:'I want coffee.', good:'I would like a coffee, please.', tip:'Be polite in restaurants.'},
        {bad:'Give me water.', good:'Can I have water, please?', tip:'Use "Can I have... please?"'}
      ],
      quiz: [
        {q:'Polite way to ask for food:', options:['Give me!','I would like, please.','Bring food.'], answer:1},
        {q:'Hungry means:', options:['Want to eat','Want to sleep','Want to walk'], answer:0},
        {q:'Pick correct order:', options:['Water me give.','I water want.','Can I have water, please?'], answer:2}
      ],
      homework: {
        speaking: 'Order an imaginary meal out loud, politely.',
        writing: 'Write a small menu in English (5 foods, 5 drinks).',
        reading: 'Read a menu in English (online or at a café).',
        listening: 'Watch someone order food in English on YouTube.'
      }
    },
    {
      id: 'A2-3',
      title: 'The Weather',
      goal: 'Talk about the weather today.',
      explain: 'Use "It is" + weather word. Example: It is sunny today.',
      examples: ['It is sunny.', 'It is cold.', 'It is raining.'],
      vocab: [
        {word:'Sunny', meaning:'The sun is out.'},
        {word:'Rainy', meaning:'It is raining.'},
        {word:'Cold', meaning:'Low temperature.'}
      ],
      grammar: 'Use "It is" + weather word. For rain/snow: "It is raining" / "It is snowing".',
      reading: {
        text: 'Today is a beautiful day. The sky is blue. It is sunny and warm. Maria opens the window and feels the fresh air. She drinks her tea on the balcony. She is very happy with this weather.',
        questions: [
          {q:'How is the weather?', options:['Cold and rainy','Sunny and warm','Cloudy'], answer:1},
          {q:'What does Maria open?', options:['Door','Window','Book'], answer:1},
          {q:'Where does she drink tea?', options:['Kitchen','Balcony','Bed'], answer:1}
        ]
      },
      listening: {
        script: '"Good morning. Today it is sunny but a little cold. The temperature is 15 degrees."',
        instruction: 'Read like a weather reporter on TV.'
      },
      writing: {
        prompt: 'Write 3 sentences about the weather today and yesterday.',
        example: 'Today it is sunny. Yesterday it was rainy. Tomorrow will be cloudy.'
      },
      speaking: {
        prompt: 'Look outside. Say 3 sentences about the weather out loud.'
      },
      errors: [
        {bad:'Is sunny today.', good:'It is sunny today.', tip:'Always start with "It".'},
        {bad:'It is rain.', good:'It is raining.', tip:'Use "raining" with "is".'}
      ],
      quiz: [
        {q:'Pick correct sentence:', options:['It sunny.','It is sunny.','Sunny is.'], answer:1},
        {q:'When water falls from sky:', options:['Rainy','Sunny','Hot'], answer:0},
        {q:'Cold means:', options:['Low temperature','High temperature','Wet'], answer:0}
      ],
      homework: {
        speaking: 'Each day this week, say the weather out loud in English.',
        writing: 'Write the weather for 7 days.',
        reading: 'Read a weather forecast online in English.',
        listening: 'Watch a 1-minute weather report in English.'
      }
    }
  ],

  B1: [
    {
      id: 'B1-1',
      title: 'Sharing Opinions',
      goal: 'Say what you think and give reasons.',
      explain: 'Use phrases like "I think...", "In my opinion...", "I believe..." to share ideas.',
      examples: ['I think reading is important.', 'In my opinion, exercise is good for health.', 'I believe family is everything.'],
      vocab: [
        {word:'Opinion', meaning:'What you think about something.'},
        {word:'Believe', meaning:'Think something is true.'},
        {word:'Reason', meaning:'Why you think this.'}
      ],
      grammar: 'Opinion + because + reason. Example: I think coffee is good because it gives me energy.',
      reading: {
        text: 'Many people believe that walking is the best exercise. It is free, easy, and good for your heart. In my opinion, walking 30 minutes a day can change your life. You feel better, you sleep better, and you meet people in the park.',
        questions: [
          {q:'What is the main idea?', options:['Walking is bad','Walking is the best exercise','Running is best'], answer:1},
          {q:'How long should you walk?', options:['10 min','30 min','2 hours'], answer:1},
          {q:'What is one benefit?', options:['You feel worse','Better sleep','Costs money'], answer:1}
        ]
      },
      listening: {
        script: '"In my opinion, learning a new language is wonderful because it opens many doors and teaches you about other cultures."',
        instruction: 'Repeat this sentence 3 times. Try to use the word "because".'
      },
      writing: {
        prompt: 'Write 5 sentences with your opinion on a topic you like (food, music, family, travel).',
        example: 'I think Greek food is the best because it is fresh and healthy. In my opinion, family meals are very important...'
      },
      speaking: {
        prompt: 'Speak for 1 minute about something you like. Use "I think" and "because".'
      },
      errors: [
        {bad:'I think is good.', good:'I think it is good.', tip:'Use "it is", not just "is".'},
        {bad:'I am think coffee good.', good:'I think coffee is good.', tip:'No "am" with "think".'}
      ],
      quiz: [
        {q:'Pick the opinion phrase:', options:['How are you?','I think...','Where is...'], answer:1},
        {q:'"Because" connects:', options:['Two names','Idea and reason','Two questions'], answer:1},
        {q:'Pick correct sentence:', options:['I believe she is kind.','I believe she are kind.','I believing she kind.'], answer:0}
      ],
      homework: {
        speaking: 'Tell someone your opinion on a topic, in English, with one reason.',
        writing: 'Write a short opinion paragraph (5–7 sentences).',
        reading: 'Read one opinion article in simple English (e.g. on BBC Learning English).',
        listening: 'Listen to a 2-minute opinion clip in English.'
      }
    },
    {
      id: 'B1-2',
      title: 'Telling a Story (Past Tense)',
      goal: 'Tell a short story about the past.',
      explain: 'Use Past Simple: verb + ed (regular). Or special words: went, ate, saw.',
      examples: ['Yesterday I went to the market.', 'Last week I cooked a big meal.', 'I saw my friend on Monday.'],
      vocab: [
        {word:'Yesterday', meaning:'The day before today.'},
        {word:'Last week', meaning:'The week before this one.'},
        {word:'Ago', meaning:'In the past. Example: 2 days ago.'}
      ],
      grammar: 'Past Simple: regular verbs add "ed" (walked, cooked). Irregular: go→went, eat→ate, see→saw.',
      reading: {
        text: 'Last Sunday, I visited my sister. We cooked a big lunch together. I made a salad and she made fish. After lunch, we walked in the park. The weather was sunny. We talked for hours and laughed a lot. It was a wonderful day.',
        questions: [
          {q:'When did this happen?', options:['Today','Last Sunday','Tomorrow'], answer:1},
          {q:'Who made the fish?', options:['I','Sister','Both'], answer:1},
          {q:'What did they do after lunch?', options:['Slept','Walked in park','Watched TV'], answer:1}
        ]
      },
      listening: {
        script: '"Yesterday I went shopping. I bought bread, milk, and apples. Then I came home and made tea."',
        instruction: 'Tell a similar story about your yesterday, out loud.'
      },
      writing: {
        prompt: 'Write a short story (6 sentences) about your last weekend.',
        example: 'Last Saturday I cleaned the house. Then I cooked lunch. In the afternoon I called my friend...'
      },
      speaking: {
        prompt: 'Tell a story about something nice that happened last week.'
      },
      errors: [
        {bad:'Yesterday I go to shop.', good:'Yesterday I went to the shop.', tip:'Use "went" for past.'},
        {bad:'I eated bread.', good:'I ate bread.', tip:'"Eat" becomes "ate" in past.'}
      ],
      quiz: [
        {q:'Past of "go" is:', options:['goed','went','gone'], answer:1},
        {q:'Past of "cook" is:', options:['cookd','cooked','cooks'], answer:1},
        {q:'Pick correct sentence:', options:['I saw my friend.','I see my friend yesterday.','I seed my friend.'], answer:0}
      ],
      homework: {
        speaking: 'Tell your day yesterday out loud in English.',
        writing: 'Write 8 sentences about a memory from your life.',
        reading: 'Read a short English story (children\'s book is great).',
        listening: 'Watch a short English story video.'
      }
    },
    {
      id: 'B1-3',
      title: 'Making Plans (Future)',
      goal: 'Talk about future plans.',
      explain: 'Use "going to" for plans. Use "will" for decisions you make now.',
      examples: ['I am going to visit my mother on Sunday.', 'I will call you tomorrow.', 'We are going to travel in summer.'],
      vocab: [
        {word:'Plan', meaning:'Something you decide to do in the future.'},
        {word:'Tomorrow', meaning:'The day after today.'},
        {word:'Next week', meaning:'The week after this one.'}
      ],
      grammar: 'Future plans: am/is/are + going to + verb. Example: I am going to cook.',
      reading: {
        text: 'Next month, my daughter is going to get married. The wedding will be in a small church near the sea. We are going to invite 50 people. I will wear a blue dress. After the wedding, my husband and I are going to travel to Italy for one week.',
        questions: [
          {q:'What is happening next month?', options:['Birthday','Wedding','Funeral'], answer:1},
          {q:'How many guests?', options:['15','50','500'], answer:1},
          {q:'Where will they travel?', options:['France','Spain','Italy'], answer:2}
        ]
      },
      listening: {
        script: '"This weekend I am going to visit a friend. We will have lunch together and talk for many hours."',
        instruction: 'Read out loud. Then talk about your own weekend plans.'
      },
      writing: {
        prompt: 'Write 5 sentences about your plans for next week.',
        example: 'On Monday I am going to clean. On Tuesday I will visit my friend...'
      },
      speaking: {
        prompt: 'Tell someone (or yourself) your plans for tomorrow and the weekend.'
      },
      errors: [
        {bad:'I will to call you.', good:'I will call you.', tip:'No "to" after "will".'},
        {bad:'I am go to travel.', good:'I am going to travel.', tip:'Use "going to" + verb.'}
      ],
      quiz: [
        {q:'Pick the correct future:', options:['I going travel.','I am going to travel.','I am travel.'], answer:1},
        {q:'For a quick decision now:', options:['will','was','were'], answer:0},
        {q:'Tomorrow is:', options:['Yesterday','Today','Day after today'], answer:2}
      ],
      homework: {
        speaking: 'Say 5 plans for next week out loud.',
        writing: 'Write a weekly plan for next week.',
        reading: 'Read a short article about someone\'s travel plans.',
        listening: 'Listen to a podcast clip about future plans.'
      }
    }
  ],

  B2: [
    {
      id: 'B2-1',
      title: 'Comparing Things',
      goal: 'Compare two or more things clearly.',
      explain: 'Short word + er: bigger, faster. Long word: more important, more beautiful.',
      examples: ['My new house is bigger than the old one.', 'Italian food is more popular than Greek food in some places.', 'This book is the most interesting I have read.'],
      vocab: [
        {word:'Compare', meaning:'Look at differences between two things.'},
        {word:'Better', meaning:'More good.'},
        {word:'Worse', meaning:'More bad.'}
      ],
      grammar: 'Comparative: -er + than (taller than). Superlative: the + -est (the tallest). Long words: more / the most.',
      reading: {
        text: 'Living in the countryside is very different from living in the city. The city is busier and noisier, but it has more shops and restaurants. The countryside is quieter and the air is cleaner. In my opinion, life in the countryside is more relaxing, but the city offers more opportunities for work.',
        questions: [
          {q:'What is the main idea?', options:['City is better','Countryside is better','City and countryside are different'], answer:2},
          {q:'Which is quieter?', options:['City','Countryside','Both same'], answer:1},
          {q:'Which has more jobs?', options:['City','Countryside','Same'], answer:0}
        ]
      },
      listening: {
        script: '"In my view, summer is more enjoyable than winter, but winter holidays are the best of all because the family is together."',
        instruction: 'Read with feeling. Notice the comparisons.'
      },
      writing: {
        prompt: 'Write a paragraph (6 sentences) comparing two things you know well (two cities, two foods, two seasons).',
        example: 'I live in Athens, but my sister lives in Thessaloniki. Athens is bigger and has more museums. However, Thessaloniki is closer to the sea...'
      },
      speaking: {
        prompt: 'Speak for 2 minutes comparing two things. Use "more", "than", "the most".'
      },
      errors: [
        {bad:'This is more bigger.', good:'This is bigger.', tip:'Don\'t use "more" with -er.'},
        {bad:'She is the most tall.', good:'She is the tallest.', tip:'Short words use -est, not "the most".'}
      ],
      quiz: [
        {q:'Comparative of "good":', options:['gooder','more good','better'], answer:2},
        {q:'Superlative of "beautiful":', options:['beautifulest','the most beautiful','more beautiful'], answer:1},
        {q:'Pick correct sentence:', options:['He is taller than me.','He is more tall than me.','He is tallest than me.'], answer:0}
      ],
      homework: {
        speaking: 'Compare 3 pairs of things out loud (2 minutes).',
        writing: 'Write a 200-word essay comparing two cities or two foods.',
        reading: 'Read a comparison review online.',
        listening: 'Watch a comparison video in English.'
      }
    },
    {
      id: 'B2-2',
      title: 'Giving Advice',
      goal: 'Give advice politely and clearly.',
      explain: 'Use "should", "could", "I recommend", "If I were you...".',
      examples: ['You should drink more water.', 'You could try yoga.', 'If I were you, I would rest.'],
      vocab: [
        {word:'Advice', meaning:'Suggestion to help someone.'},
        {word:'Recommend', meaning:'Suggest something good.'},
        {word:'Suggestion', meaning:'An idea to try.'}
      ],
      grammar: 'You + should + verb (no "to"). Example: You should sleep more. Avoid "should to".',
      reading: {
        text: 'Many people feel tired in the morning. If you have this problem, here is some advice. First, you should go to bed at the same time each night. Second, you could avoid coffee in the evening. Finally, I recommend a short walk in the morning. These small changes can make a big difference.',
        questions: [
          {q:'What is the article about?', options:['Cooking','Tiredness','Exercise only'], answer:1},
          {q:'When should you avoid coffee?', options:['Morning','Lunch','Evening'], answer:2},
          {q:'What is one piece of advice?', options:['Sleep less','Walk in morning','Drink more coffee'], answer:1}
        ]
      },
      listening: {
        script: '"If I were you, I would take a break and have some tea. You should also try to relax and not worry too much."',
        instruction: 'Read with a kind tone, like advice to a friend.'
      },
      writing: {
        prompt: 'Write 5 pieces of advice for a friend who cannot sleep.',
        example: '1. You should turn off your phone. 2. You could read a book. 3. I recommend chamomile tea...'
      },
      speaking: {
        prompt: 'Pretend a friend has a problem. Give 3 pieces of advice out loud.'
      },
      errors: [
        {bad:'You should to rest.', good:'You should rest.', tip:'No "to" after "should".'},
        {bad:'I recommend you eating fruit.', good:'I recommend that you eat fruit.', tip:'Use "that you eat".'}
      ],
      quiz: [
        {q:'Pick correct advice:', options:['You should drink water.','You should to drink water.','You drink should water.'], answer:0},
        {q:'"If I were you" gives:', options:['A question','Advice','A complaint'], answer:1},
        {q:'Recommend means:', options:['Forbid','Suggest','Refuse'], answer:1}
      ],
      homework: {
        speaking: 'Give 5 pieces of advice on health out loud.',
        writing: 'Write an "advice letter" to a friend (10 sentences).',
        reading: 'Read an advice column in English.',
        listening: 'Watch a 3-minute advice video in English.'
      }
    },
    {
      id: 'B2-3',
      title: 'Describing Experiences',
      goal: 'Describe an experience using detail.',
      explain: 'Use Present Perfect: have + past participle. Example: I have visited Paris.',
      examples: ['I have lived here for 30 years.', 'She has never tried sushi.', 'We have been married since 1990.'],
      vocab: [
        {word:'Experience', meaning:'Something you have done or felt.'},
        {word:'Ever', meaning:'At any time in your life.'},
        {word:'Never', meaning:'Not at any time.'}
      ],
      grammar: 'Present Perfect: have/has + past participle. Use for life experiences and unfinished time.',
      reading: {
        text: 'I have lived in three different countries in my life. I was born in Greece, then I moved to Germany for ten years, and now I live in Spain. I have learned three languages, and I have made friends from all over the world. Travel has changed my life.',
        questions: [
          {q:'How many countries?', options:['Two','Three','Four'], answer:1},
          {q:'Where was she born?', options:['Germany','Spain','Greece'], answer:2},
          {q:'How many languages?', options:['One','Two','Three'], answer:2}
        ]
      },
      listening: {
        script: '"I have travelled to many countries, but I have never been to Japan. It is a dream of mine."',
        instruction: 'Read out loud. Notice "have travelled" and "have never been".'
      },
      writing: {
        prompt: 'Write 6 sentences about your life experiences using Present Perfect.',
        example: 'I have lived in Athens for 40 years. I have raised two children. I have travelled to five countries...'
      },
      speaking: {
        prompt: 'Speak for 2 minutes about your life experiences.'
      },
      errors: [
        {bad:'I have went to Paris.', good:'I have been to Paris.', tip:'Use "been" for visits.'},
        {bad:'She have a child.', good:'She has a child.', tip:'Use "has" with she/he/it.'}
      ],
      quiz: [
        {q:'Past participle of "see":', options:['saw','seen','sawn'], answer:1},
        {q:'Pick correct sentence:', options:['I have ever tried sushi.','Have you ever tried sushi?','I has tried sushi.'], answer:1},
        {q:'"Never" means:', options:['Always','Sometimes','Not at any time'], answer:2}
      ],
      homework: {
        speaking: 'Tell someone 5 experiences from your life in English.',
        writing: 'Write a short biography (10 sentences) using Present Perfect.',
        reading: 'Read an interview with a famous person in English.',
        listening: 'Watch a 5-minute interview in English.'
      }
    }
  ],

  C1: [
    {
      id: 'C1-1',
      title: 'Discussing Abstract Topics',
      goal: 'Express complex ideas about abstract topics.',
      explain: 'Use linking words: however, although, despite, on the other hand, furthermore.',
      examples: ['Although technology helps us, it can also isolate us.', 'Despite the difficulties, she succeeded.', 'Furthermore, education shapes our values.'],
      vocab: [
        {word:'Abstract', meaning:'Not physical — like ideas or feelings.'},
        {word:'However', meaning:'But (used to show contrast).'},
        {word:'Furthermore', meaning:'Also; in addition.'}
      ],
      grammar: 'Use linking words to connect ideas: however, although, despite + noun, on the other hand.',
      reading: {
        text: 'Although technology has made our lives easier, it has also created new problems. People spend hours staring at screens and forget the value of face-to-face conversation. However, technology is not the enemy. The real challenge is learning to use it wisely. Furthermore, we must teach younger generations to balance the digital and the real world.',
        questions: [
          {q:'What is the main idea?', options:['Technology is bad','We need to use technology wisely','Technology is perfect'], answer:1},
          {q:'What is one problem?', options:['Too many books','Too much screen time','Not enough phones'], answer:1},
          {q:'Who must learn balance?', options:['Only adults','Only children','Younger generations'], answer:2}
        ]
      },
      listening: {
        script: '"Although globalization has many benefits, it has also led to the loss of local cultures. Furthermore, smaller communities often struggle to preserve their traditions in a fast-changing world."',
        instruction: 'Read carefully. Then summarize the idea in your own words out loud.'
      },
      writing: {
        prompt: 'Write a 200-word essay on this topic: "Is technology good or bad for society?" Use linking words.',
        example: 'Technology has changed the world dramatically. Although it has many advantages, such as faster communication, it also has disadvantages. However...'
      },
      speaking: {
        prompt: 'Speak for 3 minutes giving your opinion on technology and society. Use linking words.'
      },
      errors: [
        {bad:'Although it is hard, but I will try.', good:'Although it is hard, I will try.', tip:'Don\'t use "but" with "although".'},
        {bad:'Despite of the rain, we went out.', good:'Despite the rain, we went out.', tip:'No "of" after "despite".'}
      ],
      quiz: [
        {q:'Pick the correct sentence:', options:['Despite of cold, I went.','Despite the cold, I went.','Despite cold of, I went.'], answer:1},
        {q:'"However" is used to:', options:['Add','Show contrast','Repeat'], answer:1},
        {q:'"Furthermore" means:', options:['But','In addition','Therefore'], answer:1}
      ],
      homework: {
        speaking: 'Discuss an abstract topic for 3 minutes (love, freedom, technology).',
        writing: 'Write a 250-word essay on a topic you care about.',
        reading: 'Read an opinion article in The Guardian or BBC.',
        listening: 'Watch a TED talk (10 minutes) in English.'
      }
    },
    {
      id: 'C1-2',
      title: 'Persuasive Writing',
      goal: 'Convince someone of your point of view.',
      explain: 'Strong opening, clear arguments, examples, strong closing. Use evidence.',
      examples: ['It is essential that we protect our environment.', 'There is no doubt that exercise improves mental health.', 'We must act now.'],
      vocab: [
        {word:'Persuade', meaning:'Convince someone to agree.'},
        {word:'Evidence', meaning:'Facts that prove something.'},
        {word:'Argument', meaning:'A reason you give to support an idea.'}
      ],
      grammar: 'Use strong modal verbs: must, should, need to. Use formal language and avoid contractions.',
      reading: {
        text: 'There is no doubt that reading is one of the most valuable habits a person can develop. Firstly, reading expands vocabulary and improves writing skills. Secondly, it reduces stress and helps us relax. Most importantly, reading exposes us to new ideas and cultures, making us more open-minded. For these reasons, everyone should make time for reading every day.',
        questions: [
          {q:'What is the writer trying to do?', options:['Sell a book','Persuade us to read','Describe a story'], answer:1},
          {q:'How many reasons are given?', options:['One','Two','Three'], answer:2},
          {q:'What is the most important reason?', options:['Vocabulary','Less stress','Open-mindedness'], answer:2}
        ]
      },
      listening: {
        script: '"We must take action to protect our planet. The evidence is clear, the time is now, and our children deserve a healthy future."',
        instruction: 'Read with strong, confident tone — like a speech.'
      },
      writing: {
        prompt: 'Write a 250-word persuasive essay: "Why everyone should learn a second language."',
        example: 'In today\'s connected world, learning a second language is no longer a luxury — it is essential. Firstly, it opens career opportunities...'
      },
      speaking: {
        prompt: 'Give a 3-minute persuasive speech on a topic you feel strongly about.'
      },
      errors: [
        {bad:'I think maybe we should kind of try.', good:'We must try.', tip:'Be confident and direct in persuasive writing.'},
        {bad:'It\'s very very important.', good:'It is essential.', tip:'Use stronger words instead of repeating.'}
      ],
      quiz: [
        {q:'Persuasive language is:', options:['Weak and unsure','Strong and confident','Random'], answer:1},
        {q:'Pick the strongest sentence:', options:['Maybe we could try.','We should consider.','We must act now.'], answer:2},
        {q:'Evidence means:', options:['Opinion','Fact that proves','Question'], answer:1}
      ],
      homework: {
        speaking: 'Record yourself giving a 3-minute persuasive speech.',
        writing: 'Write a 300-word persuasive letter to a newspaper.',
        reading: 'Read an editorial in an English newspaper.',
        listening: 'Watch a famous persuasive speech (e.g. on YouTube).'
      }
    },
    {
      id: 'C1-3',
      title: 'Fluency and Natural Speech',
      goal: 'Speak smoothly and naturally for several minutes.',
      explain: 'Use connectors (well, you know, actually, by the way) and don\'t pause too long. Practice thinking in English.',
      examples: ['Well, that\'s an interesting question.', 'Actually, I had a similar experience.', 'By the way, have you heard the news?'],
      vocab: [
        {word:'Fluency', meaning:'Speaking smoothly without long pauses.'},
        {word:'Connector', meaning:'A word that links ideas in speech.'},
        {word:'Natural', meaning:'Not stiff — like a real conversation.'}
      ],
      grammar: 'Mix tenses naturally. Use idioms and natural fillers. Avoid translating word-by-word.',
      reading: {
        text: 'Well, learning to speak fluently takes time. You know, many people get stuck because they want to be perfect. Actually, the secret is to keep talking, even when you make mistakes. By the way, the best speakers are not the ones who never fail — they are the ones who never stop practicing.',
        questions: [
          {q:'Main idea?', options:['Be perfect','Keep practicing','Stop talking'], answer:1},
          {q:'Why do people get stuck?', options:['Too lazy','Want to be perfect','No teacher'], answer:1},
          {q:'Best speakers:', options:['Never fail','Never practice','Never stop practicing'], answer:2}
        ]
      },
      listening: {
        script: '"You know, I think the most beautiful thing about learning a language is that, well, it never really ends. Actually, every day you discover something new."',
        instruction: 'Read with natural pauses, like real talk. Use the fillers.'
      },
      writing: {
        prompt: 'Write a dialogue (10 lines) between two people having a natural conversation.',
        example: 'A: Hi! How are you doing? B: Oh, you know, busy as always. How about you? A: Actually, I\'ve been thinking about traveling...'
      },
      speaking: {
        prompt: 'Speak for 5 minutes about your life. Use natural connectors. Don\'t worry about mistakes.'
      },
      errors: [
        {bad:'I am thinking think it good.', good:'I think it is good.', tip:'Don\'t over-translate. Keep it simple.'},
        {bad:'(Long silence between every word)', good:'Keep speaking with light pauses.', tip:'Fluency = flow. Use fillers like "well..." if you need time.'}
      ],
      quiz: [
        {q:'Fluency means:', options:['Perfect grammar','Speaking smoothly','Speaking loudly'], answer:1},
        {q:'A connector word:', options:['Well','Cat','Run'], answer:0},
        {q:'Best advice:', options:['Stop when wrong','Keep practicing','Speak slowly always'], answer:1}
      ],
      homework: {
        speaking: 'Record yourself speaking for 5 minutes on any topic. Listen back.',
        writing: 'Write a 1-page conversation in natural English.',
        reading: 'Read a short story out loud — focus on rhythm.',
        listening: 'Watch a movie scene in English without subtitles.'
      }
    }
  ]
};

// Helper to get all lessons in order
const ALL_LESSONS_ORDERED = [];
['A1','A2','B1','B2','C1'].forEach(level => {
  LESSONS[level].forEach(lesson => {
    ALL_LESSONS_ORDERED.push({...lesson, level});
  });
});
