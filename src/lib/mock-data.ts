
import type { Exam, Question, ExamSection } from './types';

const generalKnowledgeQuestions: Question[] = [
    {
      id: 'gk1',
      section: 'General Knowledge',
      questionText: 'Which planet is known as the Red Planet?',
      choices: ['Earth', 'Mars', 'Jupiter', 'Venus'],
      correctAnswer: 'Mars',
      allowReview: true,
      maxPlays: 0,
    },
    {
      id: 'gk2',
      section: 'General Knowledge',
      questionText: "Who wrote the play 'Romeo and Juliet'?",
      choices: ['Charles Dickens', 'William Shakespeare', 'Jane Austen', 'Mark Twain'],
      correctAnswer: 'William Shakespeare',
      allowReview: true,
      maxPlays: 0,
    },
    {
      id: 'gk3',
      section: 'General Knowledge',
      questionText: 'What is the capital city of Japan?',
      choices: ['Kyoto', 'Tokyo', 'Osaka', 'Nagoya'],
      correctAnswer: 'Tokyo',
      allowReview: true,
      maxPlays: 0,
    },
    {
      id: 'gk4',
      section: 'General Knowledge',
      questionText: 'What is the chemical symbol for water?',
      choices: ['O2', 'H2O', 'CO2', 'NaCl'],
      correctAnswer: 'H2O',
      allowReview: true,
      maxPlays: 0,
    },
    {
      id: 'gk5',
      section: 'General Knowledge',
      questionText: 'Which gas do plants absorb from the atmosphere during photosynthesis?',
      choices: ['Oxygen', 'Carbon Dioxide', 'Nitrogen', 'Hydrogen'],
      correctAnswer: 'Carbon Dioxide',
      allowReview: true,
      maxPlays: 0,
    },
    {
      id: 'gk6',
      section: 'General Knowledge',
      questionText: 'How many continents are there on Earth?',
      choices: ['5', '6', '7', '8'],
      correctAnswer: '7',
      allowReview: true,
      maxPlays: 0,
    },
    {
      id: 'gk7',
      section: 'General Knowledge',
      questionText: 'Which is the largest mammal in the world?',
      choices: ['African Elephant', 'Blue Whale', 'Giraffe', 'Whale Shark'],
      correctAnswer: 'Blue Whale',
      allowReview: true,
      maxPlays: 0,
    },
    {
      id: 'gk8',
      section: 'General Knowledge',
      questionText: 'Who was the first person to step on the moon?',
      choices: ['Buzz Aldrin', 'Neil Armstrong', 'Yuri Gagarin', 'Michael Collins'],
      correctAnswer: 'Neil Armstrong',
      allowReview: true,
      maxPlays: 0,
    },
    {
      id: 'gk9',
      section: 'General Knowledge',
      questionText: 'Which country invented paper?',
      choices: ['Egypt', 'China', 'Greece', 'India'],
      correctAnswer: 'China',
      allowReview: true,
      maxPlays: 0,
    },
    {
      id: 'gk10',
      section: 'General Knowledge',
      questionText: "In computing, what does 'CPU' stand for?",
      choices: ['Central Processing Unit', 'Computer Power Unit', 'Central Power Unit', 'Control Processing Unit'],
      correctAnswer: 'Central Processing Unit',
      allowReview: true,
      maxPlays: 0,
    },
];

const questions: Question[] = [
  // Script and Vocabulary (~15 questions)
  {
    id: 'sv1',
    section: 'Script and Vocabulary',
    questionText: '「山」の正しい読み方はどれですか。',
    choices: ['やま', 'さん', 'かわ', 'もり'],
    correctAnswer: 'やま',
    allowReview: true,
    maxPlays: 0,
  },
  {
    id: 'sv2',
    section: 'Script and Vocabulary',
    questionText: 'これは（　）ですか。ーはい、そうです。',
    choices: ['なん', 'どこ', 'だれ', 'いつ'],
    correctAnswer: 'なん',
    allowReview: true,
    maxPlays: 0,
  },
  {
    id: 'sv3',
    section: 'Script and Vocabulary',
    questionText: '「学校」はどこですか。',
    choices: ['Gakkou', 'Gakkō', 'Gakko', 'Gakou'],
    correctAnswer: 'Gakkō',
    explanation: 'The correct romaji for 学校 is Gakkō, with a long "o" sound.',
    allowReview: true,
    maxPlays: 0,
  },
  { id: 'sv4', section: 'Script and Vocabulary', questionText: '「食べる」のます形は？', choices: ['食べます', '食べません', '食べました', '食べませんでした'], correctAnswer: '食べます', allowReview: true, maxPlays: 0 },
  { id: 'sv5', section: 'Script and Vocabulary', questionText: '「大きい」の反対の言葉は？', choices: ['小さい', '高い', '安い', '新しい'], correctAnswer: '小さい', allowReview: true, maxPlays: 0 },
  { id: 'sv6', section: 'Script and Vocabulary', questionText: '「月曜日」の次は？', choices: ['火曜日', '水曜日', '日曜日', '土曜日'], correctAnswer: '火曜日', allowReview: true, maxPlays: 0 },
  { id: 'sv7', section: 'Script and Vocabulary', questionText: '「見る」のて形は？', choices: ['見て', '見って', '見てて', '見'], correctAnswer: '見て', allowReview: true, maxPlays: 0 },
  { id: 'sv8', section: 'Script and Vocabulary', questionText: 'えんぴつで（　）を書きます。', choices: ['字', '絵', '歌', '本'], correctAnswer: '字', allowReview: true, maxPlays: 0 },
  { id: 'sv9', section: 'Script and Vocabulary', questionText: '「犬」は何ですか。', choices: ['Animal', 'Food', 'Place', 'Thing'], correctAnswer: 'Animal', allowReview: true, maxPlays: 0 },
  { id: 'sv10', section: 'Script and Vocabulary', questionText: '「読む」の可能形は？', choices: ['読める', '読まれる', '読ませる', '読ます'], correctAnswer: '読める', allowReview: true, maxPlays: 0 },
  { id: 'sv11', section: 'Script and Vocabulary', questionText: '「上手」の同義語は？', choices: ['得意', '下手', '苦手', '普通'], correctAnswer: '得意', allowReview: true, maxPlays: 0 },
  { id: 'sv12', section: 'Script and Vocabulary', questionText: '「一」の読み方は？', choices: ['いち', 'ひと', 'かず', 'はじめ'], correctAnswer: 'いち', allowReview: true, maxPlays: 0 },
  { id: 'sv13', section: 'Script and Vocabulary', questionText: '「静か」な場所が好きです。', choices: ['Quiet', 'Lively', 'Bright', 'Dark'], correctAnswer: 'Quiet', allowReview: true, maxPlays: 0 },
  { id: 'sv14', section: 'Script and Vocabulary', questionText: '「椅子」に座ってください。', choices: ['Chair', 'Table', 'Bed', 'Sofa'], correctAnswer: 'Chair', allowReview: true, maxPlays: 0 },
  { id: 'sv15', section: 'Script and Vocabulary', questionText: '「勉強」します。', choices: ['Study', 'Work', 'Play', 'Rest'], correctAnswer: 'Study', allowReview: true, maxPlays: 0 },
  
  // Conversation and Expression (~15 questions)
  {
    id: 'ce1',
    section: 'Conversation and Expression',
    questionText: 'A:「おはようございます。」 B:「（　）」',
    choices: ['おはようございます。', 'こんにちは。', 'さようなら。', 'おやすみなさい。'],
    correctAnswer: 'おはようございます。',
    allowReview: true,
    maxPlays: 0,
  },
  {
    id: 'ce2',
    section: 'Conversation and Expression',
    questionText: 'レストランで:「すみません、注文をお願いします。」店員:「はい、（　）。」',
    choices: ['どうぞ', 'ありがとう', 'ごめんなさい', 'また明日'],
    correctAnswer: 'どうぞ',
    allowReview: true,
    maxPlays: 0,
  },
  {
    id: 'ce3',
    section: 'Conversation and Expression',
    questionText: 'A:「お元気ですか。」 B:「はい、（　）です。」',
    choices: ['元気', '病気', '好き', '上手'],
    correctAnswer: '元気',
    allowReview: true,
    maxPlays: 0,
  },
  { id: 'ce4', section: 'Conversation and Expression', questionText: '電話で:「もしもし、田中さんですか。」', choices: ['はい、そうです。', 'いいえ、違います。', 'こんにちは。', 'ありがとう。'], correctAnswer: 'はい、そうです。', allowReview: true, maxPlays: 0 },
  { id: 'ce5', section: 'Conversation and Expression', questionText: 'A:「ありがとうございます。」 B:「（　）」', choices: ['どういたしまして。', 'ごめんなさい。', 'お願いします。', 'こちらこそ。'], correctAnswer: 'どういたしまして。', allowReview: true, maxPlays: 0 },
  { id: 'ce6', section: 'Conversation and Expression', questionText: '道を尋ねる時:「すみません、駅は（　）か。」', choices: ['どこです', 'なんですか', 'だれですか', 'いつですか'], correctAnswer: 'どこです', allowReview: true, maxPlays: 0 },
  { id: 'ce7', section: 'Conversation and Expression', questionText: 'お店で:「これ、ください。」', choices: ['はい、どうぞ。', 'いいえ、けっこうです。', 'わかりません。', 'そうですか。'], correctAnswer: 'はい、どうぞ。', allowReview: true, maxPlays: 0 },
  { id: 'ce8', section: 'Conversation and Expression', questionText: 'A:「はじめまして。」 B:「（　）。」', choices: ['はじめまして。どうぞよろしく。', 'さようなら。', 'また会いましょう。', 'お元気で。'], correctAnswer: 'はじめまして。どうぞよろしく。', allowReview: true, maxPlays: 0 },
  { id: 'ce9', section: 'Conversation and Expression', questionText: 'A:「ごめんなさい。」 B:「（　）。」', choices: ['いいえ、いいですよ。', 'はい、そうです。', 'ありがとう。', 'おめでとう。'], correctAnswer: 'いいえ、いいですよ。', allowReview: true, maxPlays: 0 },
  { id: 'ce10', section: 'Conversation and Expression', questionText: '家に入る時:「（　）。」', choices: ['おじゃまします。', 'ただいま。', 'いってきます。', 'おかえりなさい。'], correctAnswer: 'おじゃまします。', allowReview: true, maxPlays: 0 },
  { id: 'ce11', section: 'Conversation and Expression', questionText: '何かを勧められて断る時:「いいえ、（　）。」', choices: ['けっこうです。', 'ください。', 'お願いします。', '好きです。'], correctAnswer: 'けっこうです。', allowReview: true, maxPlays: 0 },
  { id: 'ce12', section: 'Conversation and Expression', questionText: '食事の前:「（　）。」', choices: ['いただきます。', 'ごちそうさまでした。', 'おいしいです。', 'おなかがすきました。'], correctAnswer: 'いただきます。', allowReview: true, maxPlays: 0 },
  { id: 'ce13', section: 'Conversation and Expression', questionText: 'A:「お先に失礼します。」 B:「（　）。」', choices: ['お疲れ様でした。', 'おはようございます。', 'おめでとうございます。', 'お大事に。'], correctAnswer: 'お疲れ様でした。', allowReview: true, maxPlays: 0 },
  { id: 'ce14', section: 'Conversation and Expression', questionText: 'A:「週末は何をしましたか。」 B:「映画を（　）。」', choices: ['見ました', '食べました', '読みました', '聞きました'], correctAnswer: '見ました', allowReview: true, maxPlays: 0 },
  { id: 'ce15', section: 'Conversation and Expression', questionText: '具合が悪そうな人に:「（　）か。」', choices: ['大丈夫です', 'どうしました', '何歳です', 'お名前は'], correctAnswer: '大丈夫です', allowReview: true, maxPlays: 0 },

  // Listening Comprehension (~15 questions)
  {
    id: 'lc1',
    section: 'Listening Comprehension',
    questionText: 'Listen to the announcement. Where should you go?',
    choices: ['Gate 5', 'Gate 15', 'Gate 50', 'Gate 55'],
    correctAnswer: 'Gate 15',
    audioUrl: 'https://storage.googleapis.com/stately-temp-files/1-1-he-would-not-take-any-money.mp3',
    allowReview: false,
    maxPlays: 2,
  },
  {
    id: 'lc2',
    section: 'Listening Comprehension',
    questionText: 'Listen to the conversation. What time will they meet?',
    choices: ['3:00 PM', '3:30 PM', '4:00 PM', '4:30 PM'],
    correctAnswer: '3:30 PM',
    audioUrl: 'https://storage.googleapis.com/stately-temp-files/1-1-he-would-not-take-any-money.mp3',
    allowReview: false,
    maxPlays: 2,
  },
  { id: 'lc3', section: 'Listening Comprehension', questionText: 'What did the woman order?', choices: ['Coffee', 'Tea', 'Juice', 'Water'], correctAnswer: 'Tea', audioUrl: 'https://storage.googleapis.com/stately-temp-files/1-1-he-would-not-take-any-money.mp3', allowReview: false, maxPlays: 2, },
  { id: 'lc4', section: 'Listening Comprehension', questionText: 'When is the party?', choices: ['Friday', 'Saturday', 'Sunday', 'Monday'], correctAnswer: 'Saturday', audioUrl: 'https://storage.googleapis.com/stately-temp-files/1-1-he-would-not-take-any-money.mp3', allowReview: false, maxPlays: 2, },
  { id: 'lc5', section: 'Listening Comprehension', questionText: 'Where did the man go on vacation?', choices: ['Mountain', 'Beach', 'City', 'Countryside'], correctAnswer: 'Beach', audioUrl: 'https://storage.googleapis.com/stately-temp-files/1-1-he-would-not-take-any-money.mp3', allowReview: false, maxPlays: 2, },
  { id: 'lc6', section: 'Listening Comprehension', questionText: 'What is the man looking for?', choices: ['His keys', 'His wallet', 'His phone', 'His glasses'], correctAnswer: 'His phone', audioUrl: 'https://storage.googleapis.com/stately-temp-files/1-1-he-would-not-take-any-money.mp3', allowReview: false, maxPlays: 2, },
  { id: 'lc7', section: 'Listening Comprehension', questionText: 'What does the woman want to buy?', choices: ['A red dress', 'A blue skirt', 'A white shirt', 'A black coat'], correctAnswer: 'A red dress', audioUrl: 'https://storage.googleapis.com/stately-temp-files/1-1-he-would-not-take-any-money.mp3', allowReview: false, maxPlays: 2, },
  { id: 'lc8', section: 'Listening Comprehension', questionText: 'What is the weather like?', choices: ['Sunny', 'Rainy', 'Cloudy', 'Snowy'], correctAnswer: 'Rainy', audioUrl: 'https://storage.googleapis.com/stately-temp-files/1-1-he-would-not-take-any-money.mp3', allowReview: false, maxPlays: 2, },
  { id: 'lc9', section: 'Listening Comprehension', questionText: 'What is the problem?', choices: ['The train is late.', 'The train is crowded.', 'The train is canceled.', 'The train is on the wrong platform.'], correctAnswer: 'The train is late.', audioUrl: 'https://storage.googleapis.com/stately-temp-files/1-1-he-would-not-take-any-money.mp3', allowReview: false, maxPlays: 2, },
  { id: 'lc10', section: 'Listening Comprehension', questionText: 'What is the man\'s job?', choices: ['Doctor', 'Teacher', 'Police officer', 'Chef'], correctAnswer: 'Teacher', audioUrl: 'https://storage.googleapis.com/stately-temp-files/1-1-he-would-not-take-any-money.mp3', allowReview: false, maxPlays: 2, },
  { id: 'lc11', section: 'Listening Comprehension', questionText: 'How much is the ticket?', choices: ['1000 yen', '1500 yen', '2000 yen', '2500 yen'], correctAnswer: '1500 yen', audioUrl: 'https://storage.googleapis.com/stately-temp-files/1-1-he-would-not-take-any-money.mp3', allowReview: false, maxPlays: 2, },
  { id: 'lc12', section: 'Listening Comprehension', questionText: 'What is the woman\'s hobby?', choices: ['Reading', 'Cooking', 'Gardening', 'Singing'], correctAnswer: 'Gardening', audioUrl: 'https://storage.googleapis.com/stately-temp-files/1-1-he-would-not-take-any-money.mp3', allowReview: false, maxPlays: 2, },
  { id: 'lc13', section: 'Listening Comprehension', questionText: 'When is the library closed?', choices: ['Monday', 'Tuesday', 'Wednesday', 'Sunday'], correctAnswer: 'Monday', audioUrl: 'https://storage.googleapis.com/stately-temp-files/1-1-he-would-not-take-any-money.mp3', allowReview: false, maxPlays: 2, },
  { id: 'lc14', section: 'Listening Comprehension', questionText: 'What did the man eat for breakfast?', choices: ['Toast and coffee', 'Rice and miso soup', 'Pancakes', 'Cereal'], correctAnswer: 'Toast and coffee', audioUrl: 'https://storage.googleapis.com/stately-temp-files/1-1-he-would-not-take-any-money.mp3', allowReview: false, maxPlays: 2, },
  { id: 'lc15', section: 'Listening Comprehension', questionText: 'Where are they going?', choices: ['To the park', 'To the museum', 'To the cinema', 'To the department store'], correctAnswer: 'To the museum', audioUrl: 'https://storage.googleapis.com/stately-temp-files/1-1-he-would-not-take-any-money.mp3', allowReview: false, maxPlays: 2, },

  // Reading Comprehension (~15 questions)
  {
    id: 'rc1',
    section: 'Reading Comprehension',
    questionText: '（文章）田中さんは毎朝6時に起きます。そして、公園を散歩します。質問：田中さんは朝、何をしますか。',
    choices: ['散歩します', '寝ます', 'テレビを見ます', '勉強します'],
    correctAnswer: '散歩します',
    allowReview: true,
    maxPlays: 0,
  },
  {
    id: 'rc2',
    section: 'Reading Comprehension',
    questionText: '（メール）件名：明日の会議。山田さん、明日の会議は午後2時からになりました。場所は第一会議室です。質問：会議は何時に始まりますか。',
    choices: ['午後2時', '午前10時', '午後3時', '午前9時'],
    correctAnswer: '午後2時',
    allowReview: true,
    maxPlays: 0,
  },
  { id: 'rc3', section: 'Reading Comprehension', questionText: '（広告）このラーメンは、野菜がたくさん入っていて、とてもおいしいです。一杯800円です。質問：このラーメンはいくらですか。', choices: ['800円', '700円', '900円', '1000円'], correctAnswer: '800円', allowReview: true, maxPlays: 0, },
  { id: 'rc4', section: 'Reading Comprehension', questionText: '（案内）図書館は月曜日が休みです。火曜日から日曜日まで、午前9時から午後7時まで開いています。質問：図書館はいつ休みですか。', choices: ['月曜日', '火曜日', '日曜日', '毎日'], correctAnswer: '月曜日', allowReview: true, maxPlays: 0, },
  { id: 'rc5', section: 'Reading Comprehension', questionText: '私の猫は白くて、小さいです。名前は「ユキ」です。毎日魚を食べます。質問：猫の名前は何ですか。', choices: ['ユキ', 'タマ', 'シロ', 'クロ'], correctAnswer: 'ユキ', allowReview: true, maxPlays: 0, },
  { id: 'rc6', section: 'Reading Comprehension', questionText: '今日は天気がいいから、洗濯をします。それから、友達と公園でテニスをします。質問：今日何をしますか。', choices: ['洗濯とテニス', '買い物と料理', '映画と食事', '仕事と勉強'], correctAnswer: '洗濯とテニス', allowReview: true, maxPlays: 0, },
  { id: 'rc7', section: 'Reading Comprehension', questionText: 'このバスは東京駅に行きますか。いいえ、このバスは銀座に行きます。東京駅に行くバスは、あそこの3番のバス停です。質問：東京駅に行くバスはどこから出ますか。', choices: ['3番のバス停', 'このバス停', '銀座', '東京駅'], correctAnswer: '3番のバス停', allowReview: true, maxPlays: 0, },
  { id: 'rc8', section: 'Reading Comprehension', questionText: '来週の土曜日、会社の旅行で京都へ行きます。新幹線で行きます。とても楽しみです。質問：いつ京都へ行きますか。', choices: ['来週の土曜日', '今週の土曜日', '来週の日曜日', '明日'], correctAnswer: '来週の土曜日', allowReview: true, maxPlays: 0, },
  { id: 'rc9', section: 'Reading Comprehension', questionText: '私は日本語のクラスで、たくさんの国の友達ができました。毎週、一緒に宿題をします。質問：クラスで何ができましたか。', choices: ['友達', '先生', '家族', '恋人'], correctAnswer: '友達', allowReview: true, maxPlays: 0, },
  { id: 'rc10', section: 'Reading Comprehension', questionText: 'このアパートは駅から歩いて5分で、とても便利です。でも、家賃が少し高いです。質問：このアパートの悪い点は何ですか。', choices: ['家賃が高い', '駅から遠い', '部屋が狭い', '便利じゃない'], correctAnswer: '家賃が高い', allowReview: true, maxPlays: 0, },
  { id: 'rc11', section: 'Reading Comprehension', questionText: 'デパートのセールは明日までです。全品20%オフです。ぜひお越しください。質問：セールはいつまでですか。', choices: ['明日まで', '今日まで', '来週まで', '一週間'], correctAnswer: '明日まで', allowReview: true, maxPlays: 0, },
  { id: 'rc12', section: 'Reading Comprehension', questionText: '風邪をひいたので、薬を飲んで、早く寝ます。明日は会社を休みます。質問：どうして会社を休みますか。', choices: ['風邪をひいたから', '旅行に行くから', '用事があるから', '元気だから'], correctAnswer: '風邪をひいたから', allowReview: true, maxPlays: 0, },
  { id: 'rc13', section: 'Reading Comprehension', questionText: '趣味は写真を撮ることです。休みの日は、カメラを持って、きれいな景色を探しに行きます。質問：この人の趣味は何ですか。', choices: ['写真を撮ること', '絵を描くこと', '本を読むこと', '音楽を聴くこと'], correctAnswer: '写真を撮ること', allowReview: true, maxPlays: 0, },
  { id: 'rc14', section: 'Reading Comprehension', questionText: 'この映画は、面白いですが、少し長いです。3時間ぐらいあります。質問：この映画はどうですか。', choices: ['面白くて、長い', 'つまらなくて、短い', '面白くて、短い', 'つまらなくて、長い'], correctAnswer: '面白くて、長い', allowReview: true, maxPlays: 0, },
  { id: 'rc15', section: 'Reading Comprehension', questionText: 'パーティーの食べ物は、ピザと寿司とサラダがあります。飲み物は、ジュースとお茶があります。質問：パーティーにない食べ物は何ですか。', choices: ['カレーライス', 'ピザ', '寿司', 'サラダ'], correctAnswer: 'カレーライス', allowReview: true, maxPlays: 0, },
  ...generalKnowledgeQuestions
];

const getQuestionsBySection = (section: ExamSection, count: number) => {
    return questions.filter(q => q.section === section).slice(0, count);
}

export const sampleExamsForSeeding: Omit<Exam, 'id'>[] = [
  {
    title: "Test Exam 01",
    status: 'active',
    questions: getQuestionsBySection('General Knowledge', 10),
  },
  {
    title: "JFT-Basic Full Practice Exam",
    status: 'active',
    questions: [
        ...getQuestionsBySection('Script and Vocabulary', 5),
        ...getQuestionsBySection('Conversation and Expression', 5),
        ...getQuestionsBySection('Listening Comprehension', 5),
        ...getQuestionsBySection('Reading Comprehension', 5),
    ],
  },
  {
    title: "JFT-Basic Vocabulary Review",
    status: 'archived',
    questions: getQuestionsBySection('Script and Vocabulary', 10),
  },
  {
    title: "JFT-Basic Listening Practice",
    status: 'active',
    questions: getQuestionsBySection('Listening Comprehension', 10),
  },
  {
    title: "JFT-Basic Reading Practice",
    status: 'active',
    questions: getQuestionsBySection('Reading Comprehension', 10),
  },
];

export const SECTIONS_ORDER: ExamSection[] = [
  'Script and Vocabulary',
  'Conversation and Expression',
  'Listening Comprehension',
  'Reading Comprehension',
  'General Knowledge',
];

// This is a mock function, in a real app you would fetch this from a database
export const getExamById = (id: string): Exam | undefined => {
  const allExams: Exam[] = sampleExamsForSeeding.map((e, i) => ({...e, id: `sample-${i}`}));
  const mockExam = allExams.find(e => e.id === id);
  if (mockExam) {
    return mockExam;
  }
  return undefined;
};

    