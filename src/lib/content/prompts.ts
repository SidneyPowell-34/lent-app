import type { PillarType } from "@/lib/constants/pillars";

export interface DailyPrompt {
  day: number; // 1–46
  scripture: string; // e.g. "Matthew 6:6"
  text: string; // Scripture quote
  question: string; // Reflection question
}

// ============================================================
// PRAYER PROMPTS — 46 days of Lenten prayer reflections
// ============================================================
export const PRAYER_PROMPTS: DailyPrompt[] = [
  { day: 1, scripture: "Matthew 6:6", text: "But when you pray, go into your room, close the door and pray to your Father, who is unseen.", question: "What does it mean to pray in secret? How can you create more intentional space for prayer today?" },
  { day: 2, scripture: "Luke 18:1", text: "Then Jesus told his disciples a parable to show them that they should always pray and not give up.", question: "Is there a prayer you have grown weary of? What would it look like to persevere in it?" },
  { day: 3, scripture: "Philippians 4:6", text: "Do not be anxious about anything, but in every situation, by prayer and petition, with thanksgiving, present your requests to God.", question: "What anxiety can you surrender to God in prayer today?" },
  { day: 4, scripture: "1 Thessalonians 5:17", text: "Pray without ceasing.", question: "How can you bring prayer into ordinary moments of your day — commuting, cooking, waiting?" },
  { day: 5, scripture: "Psalm 46:10", text: "Be still, and know that I am God.", question: "When was the last time you sat in silence before God? What makes stillness difficult for you?" },
  { day: 6, scripture: "Romans 8:26", text: "The Spirit himself intercedes for us through wordless groans.", question: "Have you ever prayed when you didn't know what to say? How does it feel to know the Spirit prays with you?" },
  { day: 7, scripture: "Matthew 6:9", text: "This, then, is how you should pray: Our Father in heaven, hallowed be your name.", question: "Pray the Our Father slowly, word by word. Which phrase speaks most deeply to you today?" },
  { day: 8, scripture: "Psalm 63:1", text: "You, God, are my God, earnestly I seek you; I thirst for you, my whole being longs for you.", question: "Do you thirst for God? What fills that longing in your life right now?" },
  { day: 9, scripture: "Luke 11:9", text: "Ask and it will be given to you; seek and you will find; knock and the door will be opened to you.", question: "What are you asking God for this Lent? Have you brought this before Him honestly?" },
  { day: 10, scripture: "Isaiah 55:6", text: "Seek the Lord while he may be found; call on him while he is near.", question: "What has been keeping you from seeking God? What one step can you take toward Him today?" },
  { day: 11, scripture: "Psalm 23:1", text: "The Lord is my shepherd, I lack nothing.", question: "What do you lack that you've been seeking outside of God? How might He be enough?" },
  { day: 12, scripture: "John 15:7", text: "If you remain in me and my words remain in you, ask whatever you wish, and it will be done for you.", question: "What does it mean to 'remain in Christ'? How does your prayer life reflect that abiding?" },
  { day: 13, scripture: "Lamentations 3:41", text: "Let us lift up our hearts and our hands to God in heaven.", question: "Is your prayer more in your head than your heart? What would it look like to pray from the depths of your heart?" },
  { day: 14, scripture: "Matthew 26:41", text: "Watch and pray so that you will not fall into temptation. The spirit is willing, but the flesh is weak.", question: "Where are you most vulnerable to temptation right now? Bring that place to God in prayer." },
  { day: 15, scripture: "Psalm 139:1", text: "You have searched me, Lord, and you know me.", question: "God knows you completely — your struggles, your secrets, your hopes. What does it feel like to be fully known?" },
  { day: 16, scripture: "Acts 2:42", text: "They devoted themselves to the apostles' teaching and to fellowship, to the breaking of bread and to prayer.", question: "How is your personal prayer connected to the prayer of the Church — Mass, Liturgy of the Hours, the Rosary?" },
  { day: 17, scripture: "Psalm 51:10", text: "Create in me a pure heart, O God, and renew a steadfast spirit within me.", question: "What in your heart needs to be purified this Lent? Pray this verse as your own prayer today." },
  { day: 18, scripture: "Daniel 6:10", text: "Three times a day he got down on his knees and prayed, giving thanks to his God.", question: "Could you commit to three intentional prayer moments each day? Morning, midday, evening?" },
  { day: 19, scripture: "Matthew 18:20", text: "For where two or three gather in my name, there am I with them.", question: "Who can you invite to pray with you — even once — this Lent?" },
  { day: 20, scripture: "Psalm 27:14", text: "Wait for the Lord; be strong and take heart and wait for the Lord.", question: "Is there something you are waiting on God for? How do you pray while you wait?" },
  { day: 21, scripture: "1 Kings 19:12", text: "And after the fire came a gentle whisper.", question: "Do you listen in prayer, or mostly speak? Set a timer for five minutes of silent listening today." },
  { day: 22, scripture: "Luke 22:42", text: "Father, if you are willing, take this cup from me; yet not my will, but yours be done.", question: "Is there an area of your life where you need to pray 'not my will, but yours'?" },
  { day: 23, scripture: "Psalm 91:1", text: "Whoever dwells in the shelter of the Most High will rest in the shadow of the Almighty.", question: "Do you experience prayer as a shelter and a rest? What would it take to make it so?" },
  { day: 24, scripture: "Colossians 4:2", text: "Devote yourselves to prayer, being watchful and thankful.", question: "What are three specific things you are grateful to God for today? Spend time thanking Him." },
  { day: 25, scripture: "Psalm 119:147", text: "I rise before dawn and cry for help; I have put my hope in your word.", question: "Have you ever prayed in the early morning, before the day takes over? What might you discover?" },
  { day: 26, scripture: "James 5:16", text: "The prayer of a righteous person is powerful and effective.", question: "Do you believe your prayers make a difference? What prayer would you pray if you truly believed that?" },
  { day: 27, scripture: "Matthew 5:44", text: "But I tell you, love your enemies and pray for those who persecute you.", question: "Is there someone difficult in your life? Pray for them by name today." },
  { day: 28, scripture: "Psalm 34:18", text: "The Lord is close to the brokenhearted and saves those who are crushed in spirit.", question: "Bring your brokenness to God in prayer today. Where do you need His closeness?" },
  { day: 29, scripture: "Revelation 8:4", text: "The smoke of the incense, together with the prayers of God's people, went up before God.", question: "Your prayers ascend to God like incense. What prayer do you most want to rise before Him today?" },
  { day: 30, scripture: "Nehemiah 1:4", text: "For some days I mourned and fasted and prayed before the God of heaven.", question: "Is there something you grieve that you have not brought to God? Mourn it with Him in prayer." },
  { day: 31, scripture: "Psalm 5:3", text: "In the morning, Lord, you hear my voice; in the morning I lay my requests before you and wait expectantly.", question: "What does it look like to 'wait expectantly' after praying? How does expectancy change prayer?" },
  { day: 32, scripture: "Luke 6:12", text: "Jesus went out to a mountainside to pray, and spent the night praying to God.", question: "Where is your 'mountainside' — the place you go to be alone with God?" },
  { day: 33, scripture: "Ephesians 6:18", text: "And pray in the Spirit on all occasions with all kinds of prayers and requests.", question: "What kinds of prayer do you rarely practice — intercession, praise, adoration, repentance?" },
  { day: 34, scripture: "John 17:21", text: "That all of them may be one, Father, just as you are in me and I am in you.", question: "Pray for the unity of the Church, your parish, and your family today." },
  { day: 35, scripture: "Psalm 143:8", text: "Let the morning bring me word of your unfailing love, for I have put my trust in you.", question: "What is one way God has shown you unfailing love this Lent? Thank Him for it." },
  { day: 36, scripture: "Mark 1:35", text: "Very early in the morning, while it was still dark, Jesus got up, left the house and went off to a solitary place, where he prayed.", question: "Jesus prioritized prayer even in a season of intense ministry. What crowds out prayer in your life?" },
  { day: 37, scripture: "Isaiah 40:31", text: "But those who hope in the Lord will renew their strength. They will soar on wings like eagles.", question: "Are you weary? Bring your exhaustion to God and ask Him to renew you." },
  { day: 38, scripture: "Psalm 86:5", text: "You, Lord, are forgiving and good, abounding in love to all who call to you.", question: "Do you truly believe God is good and forgiving toward you? What might be blocking that belief?" },
  { day: 39, scripture: "Luke 23:34", text: "Jesus said, 'Father, forgive them, for they do not know what they are doing.'", question: "From the cross, Jesus prayed for His enemies. Is there someone you need to forgive and pray for?" },
  { day: 40, scripture: "Psalm 16:8", text: "I keep my eyes always on the Lord. With him at my right hand, I will not be shaken.", question: "As Holy Week approaches, how can you keep your eyes fixed on Christ through prayer?" },
  { day: 41, scripture: "Matthew 21:22", text: "If you believe, you will receive whatever you ask for in prayer.", question: "Palm Sunday: As Jesus enters Jerusalem, what do you want to lay before Him?" },
  { day: 42, scripture: "John 14:13", text: "And I will do whatever you ask in my name, so that the Father may be glorified in the Son.", question: "Holy Monday: What prayer could you place in Jesus's name today, for the glory of the Father?" },
  { day: 43, scripture: "Psalm 31:5", text: "Into your hands I commit my spirit; deliver me, Lord, my faithful God.", question: "Holy Tuesday: What do you need to surrender fully into God's hands?" },
  { day: 44, scripture: "1 Peter 4:7", text: "The end of all things is near. Therefore be alert and of sober mind so that you may pray.", question: "Holy Wednesday: Spend an extended time in prayer today. What does God want to say to you before the Triduum?" },
  { day: 45, scripture: "John 17:1", text: "Father, the hour has come. Glorify your Son, that your Son may glorify you.", question: "Holy Thursday: Jesus prayed in the upper room and in the garden. Where will you accompany Him in prayer tonight?" },
  { day: 46, scripture: "Psalm 22:1", text: "My God, my God, why have you forsaken me?", question: "Good Friday: Sit with the darkness and silence. What prayer can only be prayed in the shadow of the cross?" },
];

// ============================================================
// FASTING PROMPTS — 46 days of Lenten fasting reflections
// ============================================================
export const FASTING_PROMPTS: DailyPrompt[] = [
  { day: 1, scripture: "Matthew 6:16", text: "When you fast, do not look somber as the hypocrites do.", question: "What is your attitude toward fasting? Is it a burden or an invitation?" },
  { day: 2, scripture: "Isaiah 58:6", text: "Is not this the kind of fasting I have chosen: to loose the chains of injustice?", question: "How does your fasting connect to freedom — your own and others'?" },
  { day: 3, scripture: "Joel 2:12", text: "Return to me with all your heart, with fasting and weeping and mourning.", question: "What has drifted in your heart that fasting might help bring back to God?" },
  { day: 4, scripture: "Luke 4:2", text: "For forty days he was tempted by the devil. He ate nothing during those days.", question: "Jesus fasted before His greatest work. What is the 'work' you are preparing for through fasting?" },
  { day: 5, scripture: "Daniel 10:3", text: "I ate no choice food; no meat or wine touched my lips; and I used no lotions at all until the three weeks were over.", question: "What comfort or pleasure can you fast from today that would redirect your attention to God?" },
  { day: 6, scripture: "Acts 13:3", text: "So after they had fasted and prayed, they placed their hands on them and sent them off.", question: "Fasting and prayer go together. Is your fasting connected to a specific prayer intention?" },
  { day: 7, scripture: "Matthew 9:15", text: "The time will come when the bridegroom will be taken from them; then they will fast.", question: "Lent is a season for the Bridegroom to be anticipated. How does fasting make you long for Christ?" },
  { day: 8, scripture: "1 Corinthians 9:27", text: "I strike a blow to my body and make it my slave so that after I have preached to others, I myself will not be disqualified.", question: "What does it mean to discipline your body for the sake of your soul?" },
  { day: 9, scripture: "Isaiah 58:7", text: "Is it not to share your food with the hungry and to provide the poor wanderer with shelter?", question: "When you fast from food, can you give what you save — money or food — to someone in need?" },
  { day: 10, scripture: "Romans 13:14", text: "Rather, clothe yourselves with the Lord Jesus Christ, and do not think about how to gratify the desires of the flesh.", question: "What desire of the flesh is most distracting you from God right now?" },
  { day: 11, scripture: "Psalm 69:10", text: "When I weep and fast, I must endure scorn.", question: "Is your fasting visible to others? How do you respond when it is? What does that reveal about your motives?" },
  { day: 12, scripture: "Matthew 6:17", text: "But when you fast, put oil on your head and wash your face.", question: "The fasting Christ calls us to is hidden and joyful. How can your fasting be a quiet gift to God?" },
  { day: 13, scripture: "Zechariah 7:5", text: "When you fasted and mourned in the fifth and seventh months for the past seventy years, was it really for me that you fasted?", question: "Who are you fasting for? Is it truly for God, or for appearance or habit?" },
  { day: 14, scripture: "Mark 9:29", text: "He replied, 'This kind can come out only by prayer and fasting.'", question: "Is there a stronghold in your life — a sin, an addiction, a fear — that might yield to fasting and prayer?" },
  { day: 15, scripture: "Galatians 5:24", text: "Those who belong to Christ Jesus have crucified the flesh with its passions and desires.", question: "What passion or desire is hardest to surrender? What would it look like to crucify it with Christ?" },
  { day: 16, scripture: "1 Peter 2:11", text: "Dear friends, I urge you, as foreigners and exiles, to abstain from sinful desires, which wage war against your soul.", question: "What 'sinful desire' are you most at war with? What does it feel like to fight it through fasting?" },
  { day: 17, scripture: "Isaiah 58:3", text: "Why have we fasted, they say, and you have not seen it?", question: "Have you ever fasted without experiencing God's response? What might He be teaching you through the silence?" },
  { day: 18, scripture: "Luke 2:37", text: "She never left the temple but worshiped night and day, fasting and praying.", question: "Anna's fast was a total life offering. What would it look like to offer more of your daily life to God?" },
  { day: 19, scripture: "Ezra 8:23", text: "So we fasted and petitioned our God about this, and he answered our prayer.", question: "Is there a specific petition that you feel called to fast for this Lent? Name it and fast for it today." },
  { day: 20, scripture: "Romans 8:13", text: "For if you live according to the flesh, you will die; but if by the Spirit you put to death the misdeeds of the body, you will live.", question: "What 'misdeed of the body' needs to be put to death this Lent?" },
  { day: 21, scripture: "Proverbs 25:16", text: "If you find honey, eat just enough— too much of it, and you will vomit.", question: "Where have you been indulging 'too much'? What would 'just enough' look like in that area?" },
  { day: 22, scripture: "Matthew 4:4", text: "Man shall not live on bread alone, but on every word that comes from the mouth of God.", question: "What is your 'bread' — the thing you fill yourself with most? Can Scripture feed you more deeply today?" },
  { day: 23, scripture: "Esther 4:16", text: "Fast for me. Do not eat or drink for three days, night or day.", question: "Esther fasted before a moment of great courage. What courageous act might your fasting be preparing you for?" },
  { day: 24, scripture: "Colossians 3:5", text: "Put to death, therefore, whatever belongs to your earthly nature: sexual immorality, impurity, lust, evil desires and greed.", question: "Which of these is most present in your life? Fast from it, even symbolically, today." },
  { day: 25, scripture: "Luke 21:34", text: "Be careful, or your hearts will be weighed down with carousing, drunkenness and the anxieties of life.", question: "What 'weight' is on your heart — pleasure, anxiety, distraction? How might fasting lift it?" },
  { day: 26, scripture: "Isaiah 58:8", text: "Then your light will break forth like the dawn, and your healing will quickly appear.", question: "What do you hope fasting will heal or illumine in you this Lent?" },
  { day: 27, scripture: "2 Samuel 12:22", text: "He answered, 'While the child was still alive, I fasted and wept.'", question: "David fasted out of deep longing and intercession. For whom or what do you fast with that depth today?" },
  { day: 28, scripture: "Philippians 4:11", text: "I have learned, in whatever state I am, to be content.", question: "Fasting teaches contentment. In what area of your life do you struggle to be content?" },
  { day: 29, scripture: "James 4:7", text: "Submit yourselves, then, to God. Resist the devil, and he will flee from you.", question: "How does fasting help you submit to God and resist the Enemy?" },
  { day: 30, scripture: "Micah 6:8", text: "He has shown you, O mortal, what is good. And what does the Lord require of you? To act justly and to love mercy and to walk humbly with your God.", question: "Does your fasting lead to acts of justice and mercy? How might it?" },
  { day: 31, scripture: "Luke 9:23", text: "Whoever wants to be my disciple must deny themselves and take up their cross daily and follow me.", question: "What does 'daily self-denial' look like for you — beyond just food?" },
  { day: 32, scripture: "John 6:35", text: "Then Jesus declared, 'I am the bread of life. Whoever comes to me will never go hungry.'", question: "Does Jesus satisfy your deepest hunger? What hunger drives you to Him?" },
  { day: 33, scripture: "Hebrews 12:1", text: "Let us throw off everything that hinders and the sin that so easily entangles.", question: "What 'entangles' you most easily? Can you fast from it today?" },
  { day: 34, scripture: "Ezekiel 16:49", text: "Now this was the sin of your sister Sodom: She and her daughters were arrogant, overfed and unconcerned.", question: "Pride, excess, and indifference — which of these is your greatest struggle?" },
  { day: 35, scripture: "2 Chronicles 7:14", text: "If my people, who are called by my name, will humble themselves and pray and seek my face and turn from their wicked ways, then I will hear from heaven.", question: "Fasting is an act of humility. In what way do you need to humble yourself before God?" },
  { day: 36, scripture: "Psalm 35:13", text: "I humbled myself with fasting.", question: "Where do you most need humility right now — at home, at work, in your heart?" },
  { day: 37, scripture: "Jonah 3:5", text: "The Ninevites believed God. A fast was proclaimed, and all of them, from the greatest to the least, put on sackcloth.", question: "The Ninevites fasted communally. How are you participating in the Church's communal fast this Lent?" },
  { day: 38, scripture: "Matthew 6:18", text: "Your Father, who sees what is done in secret, will reward you.", question: "The reward for secret fasting is God Himself. Is He enough for you?" },
  { day: 39, scripture: "Revelation 3:17", text: "You say, 'I am rich; I have acquired wealth and do not need a thing.' But you do not realize that you are wretched, pitiful, poor, blind and naked.", question: "What false security are you holding onto? What might fasting reveal about what you truly need?" },
  { day: 40, scripture: "Romans 12:1", text: "Offer your bodies as a living sacrifice, holy and pleasing to God — this is your true and proper worship.", question: "How does your fasting connect to worship? Is your body being offered to God?" },
  { day: 41, scripture: "Luke 19:5", text: "Zacchaeus, come down immediately. I must stay at your house today.", question: "Palm Sunday: Jesus sought out Zacchaeus. What have you discovered about yourself through this Lenten fast?" },
  { day: 42, scripture: "John 12:3", text: "Then Mary took about a pint of pure nard, an expensive perfume; she poured it on Jesus's feet.", question: "Holy Monday: Mary gave extravagantly. What extravagant sacrifice of self can you offer Christ this Holy Week?" },
  { day: 43, scripture: "Mark 14:8", text: "She did what she could. She poured perfume on my body beforehand to prepare for my burial.", question: "Holy Tuesday: She gave what she had. What do you have to give to Jesus in this final stretch?" },
  { day: 44, scripture: "Luke 22:19", text: "And he took bread, gave thanks and broke it, and gave it to them, saying, 'This is my body given for you; do this in remembrance of me.'", question: "Holy Wednesday: Jesus gave His body. What does your fasting say about your willingness to give yourself?" },
  { day: 45, scripture: "John 18:11", text: "Shall I not drink the cup the Father has given me?", question: "Holy Thursday: Jesus accepted the cup. Is there a suffering or sacrifice you have been resisting? Can you accept it today?" },
  { day: 46, scripture: "Luke 23:46", text: "Jesus called out with a loud voice, 'Father, into your hands I commit my spirit.'", question: "Good Friday: Complete surrender. Into whose hands are you holding your life back from God? Let it go." },
];

// ============================================================
// ALMSGIVING PROMPTS — 46 days of Lenten charity reflections
// ============================================================
export const ALMSGIVING_PROMPTS: DailyPrompt[] = [
  { day: 1, scripture: "Matthew 6:3", text: "But when you give to the needy, do not let your left hand know what your right hand is doing.", question: "What secret act of generosity can you do today, with no recognition?" },
  { day: 2, scripture: "Luke 6:38", text: "Give, and it will be given to you. A good measure, pressed down, shaken together and running over, will be poured into your lap.", question: "Do you believe generosity leads to abundance? What fear keeps you from giving more?" },
  { day: 3, scripture: "Proverbs 19:17", text: "Whoever is kind to the poor lends to the Lord, and he will reward them for what they have done.", question: "When you give to the poor, you give to God. How does that change how you see the person before you?" },
  { day: 4, scripture: "1 John 3:17", text: "If anyone has material possessions and sees a brother or sister in need but has no pity on them, how can the love of God be in that person?", question: "Who in your community is in need that you have been ignoring? What is one step you can take?" },
  { day: 5, scripture: "2 Corinthians 9:7", text: "Each of you should give what you have decided in your heart to give, not reluctantly or under compulsion, for God loves a cheerful giver.", question: "Is your giving cheerful or grudging? What would make your giving more joyful?" },
  { day: 6, scripture: "Matthew 25:40", text: "Truly I tell you, whatever you did for one of the least of these brothers and sisters of mine, you did for me.", question: "Who is 'the least' in your life — the person easiest to overlook? How can you serve Christ in them today?" },
  { day: 7, scripture: "Proverbs 11:25", text: "A generous person will prosper; whoever refreshes others will be refreshed.", question: "Who in your life needs to be 'refreshed'? How can you be an instrument of that renewal?" },
  { day: 8, scripture: "Luke 3:11", text: "Anyone who has two shirts should share with the one who has none, and anyone who has food should do the same.", question: "What do you have two of — that another person has none of? What holds you back from sharing?" },
  { day: 9, scripture: "Acts 2:45", text: "They sold property and possessions to give to anyone who had need.", question: "The early Church gave radically. What would radical generosity look like in your life this Lent?" },
  { day: 10, scripture: "Isaiah 58:10", text: "And if you spend yourselves in behalf of the hungry and satisfy the needs of the oppressed, then your light will rise in the darkness.", question: "How does giving to others transform you? Where has generosity brought light into your own life?" },
  { day: 11, scripture: "Sirach 29:9", text: "Help the poor for the commandment's sake, and in their need do not send them away empty-handed.", question: "What commandment of love is calling you to give today? Is there someone you have turned away?" },
  { day: 12, scripture: "Deuteronomy 15:10", text: "Give generously to them and do so without a grudging heart; then because of this the Lord your God will bless you in all your work.", question: "What grudge or resentment makes it harder to give? Bring that to God today." },
  { day: 13, scripture: "James 2:14", text: "What good is it, my brothers and sisters, if someone claims to have faith but has no deeds?", question: "How does your faith show itself in concrete acts of charity? What deed can prove your faith today?" },
  { day: 14, scripture: "Luke 12:33", text: "Sell your possessions and give to the poor. Provide purses for yourselves that will not wear out, a treasure in heaven that will never fail.", question: "What possession holds too much of your heart? What would it look like to hold it more loosely?" },
  { day: 15, scripture: "Romans 12:8", text: "If it is to show mercy, do it cheerfully.", question: "Who needs your mercy today — not just your money, but your time, patience, and compassion?" },
  { day: 16, scripture: "Matthew 5:42", text: "Give to the one who asks you, and do not turn away from the one who wants to borrow from you.", question: "When was the last time you said 'no' to a request for help? What was behind that response?" },
  { day: 17, scripture: "Tobit 4:7", text: "Do not turn your face away from any of the poor, and God's face will not be turned away from you.", question: "How do you respond when you encounter someone in poverty on the street or online? What does that reveal?" },
  { day: 18, scripture: "Proverbs 22:9", text: "The generous will themselves be blessed, for they share their food with the poor.", question: "Have you ever eaten a meal with someone who is poor? What does table fellowship across socioeconomic lines offer?" },
  { day: 19, scripture: "Mark 12:43", text: "Calling his disciples to him, Jesus said, 'Truly I tell you, this poor widow has put more into the treasury than all the others.'", question: "God sees what others overlook. What small, hidden gift can you offer today that only God will see?" },
  { day: 20, scripture: "Galatians 6:2", text: "Carry each other's burdens, and in this way you will fulfill the law of Christ.", question: "Whose burden is too heavy right now? What is one concrete way you can help carry it?" },
  { day: 21, scripture: "Luke 14:13", text: "But when you give a banquet, invite the poor, the crippled, the lame, the blind.", question: "Who is excluded from your 'table' — your home, your friendships, your community? Who can you invite in?" },
  { day: 22, scripture: "Hebrews 13:16", text: "And do not forget to do good and to share with others, for with such sacrifices God is pleased.", question: "What act of doing good might you have been forgetting? How can you make sharing a regular habit?" },
  { day: 23, scripture: "1 Timothy 6:18", text: "Command them to do good, to be rich in good deeds, and to be generous and willing to share.", question: "What would it mean for you to be 'rich in good deeds'? What does that kind of wealth look like?" },
  { day: 24, scripture: "Ezekiel 16:49", text: "She and her daughters were arrogant, overfed and unconcerned; they did not help the poor and needy.", question: "Indifference to the poor is a serious sin. In what area of injustice do you need to become more concerned?" },
  { day: 25, scripture: "Luke 16:9", text: "I tell you, use worldly wealth to gain friends for yourselves, so that when it is gone, you will be welcomed into eternal dwellings.", question: "How is your money serving people, not just yourself?" },
  { day: 26, scripture: "Sirach 3:30", text: "Water quenches a flaming fire; almsgiving atones for sins.", question: "The Church has always connected giving to reconciliation and healing. How do you experience almsgiving as spiritual?" },
  { day: 27, scripture: "Matthew 19:21", text: "Jesus answered, 'If you want to be perfect, go, sell your possessions and give to the poor, and you will have treasure in heaven. Then come, follow me.'", question: "This is one of Jesus's most challenging calls. What possessions most hold you back from following Him freely?" },
  { day: 28, scripture: "Proverbs 28:27", text: "Those who give to the poor will lack nothing, but those who close their eyes to them receive many curses.", question: "What happens in you when you close your eyes to poverty? When you open them?" },
  { day: 29, scripture: "Psalm 112:9", text: "They have freely scattered their gifts to the poor, their righteousness endures forever.", question: "What gift — talent, resource, time — can you 'scatter freely' this week?" },
  { day: 30, scripture: "Romans 15:26", text: "For Macedonia and Achaia were pleased to make a contribution for the poor among the Lord's people in Jerusalem.", question: "Who are 'the poor among the Lord's people' in your community? How can you contribute to their flourishing?" },
  { day: 31, scripture: "Luke 19:8", text: "But Zacchaeus stood up and said to the Lord, 'Look, Lord! Here and now I give half of my possessions to the poor.'", question: "Zacchaeus's encounter with Jesus led to spontaneous generosity. How has meeting Christ changed your giving?" },
  { day: 32, scripture: "Job 31:16", text: "If I have denied the desires of the poor or let the eyes of the widow grow weary.", question: "Have you denied someone's need recently — not with malice, but with distraction? What can you do about it now?" },
  { day: 33, scripture: "Isaiah 61:1", text: "The Lord has anointed me to proclaim good news to the poor.", question: "You share in Christ's anointing. How are you proclaiming good news — in word or deed — to the poor?" },
  { day: 34, scripture: "Luke 10:33", text: "But a Samaritan, as he traveled, came where the man was; and when he saw him, he took pity on him.", question: "The Good Samaritan stopped when others passed by. Who is the 'wounded man on the road' in your life?" },
  { day: 35, scripture: "Proverbs 21:13", text: "Whoever shuts their ears to the cry of the poor will also cry out and not be answered.", question: "Are you listening to the cry of the poor — locally, globally, in your own neighborhood?" },
  { day: 36, scripture: "2 Corinthians 8:9", text: "For you know the grace of our Lord Jesus Christ, that though he was rich, yet for your sake he became poor, so that you through his poverty might become rich.", question: "Christ gave up the riches of heaven for you. How does that motivate your generosity?" },
  { day: 37, scripture: "Colossians 3:12", text: "Therefore, as God's chosen people, holy and dearly loved, clothe yourselves with compassion, kindness, humility, gentleness and patience.", question: "Which of these virtues — compassion, kindness, humility — is hardest for you to 'wear' in your giving?" },
  { day: 38, scripture: "Matthew 10:42", text: "And if anyone gives even a cup of cold water to one of these little ones who is my disciple, truly I tell you, that person will certainly not lose their reward.", question: "A cup of cold water — the smallest gift matters to God. What small act of love can you do today?" },
  { day: 39, scripture: "Tobit 12:8", text: "Prayer is good when accompanied by fasting, almsgiving, and righteousness.", question: "As Lent draws to a close, how have prayer, fasting, and almsgiving worked together in you this season?" },
  { day: 40, scripture: "Luke 21:3", text: "Truly I tell you, this poor widow has put in more than all the others.", question: "Have you given sacrificially this Lent, or only from surplus? What would it look like to give from your need?" },
  { day: 41, scripture: "John 12:6", text: "He did not say this because he cared about the poor but because he was a thief.", question: "Palm Sunday: Judas's concern was false. Examine your motives in giving. What drives your generosity?" },
  { day: 42, scripture: "Mark 11:17", text: "My house will be called a house of prayer for all nations.", question: "Holy Monday: Jesus cleared the Temple for those who were excluded. Who is excluded from the 'house' of your community?" },
  { day: 43, scripture: "Matthew 26:11", text: "The poor you will always have with you, but you will not always have me.", question: "Holy Tuesday: Jesus calls us to both love the poor and love Him. How do these two loves work together in you?" },
  { day: 44, scripture: "John 13:14", text: "Now that I, your Lord and Teacher, have washed your feet, you also should wash one another's feet.", question: "Holy Wednesday: Jesus serves the lowest. Who can you serve in a 'foot-washing' way today?" },
  { day: 45, scripture: "John 13:34", text: "A new command I give you: Love one another. As I have loved you, so you must love one another.", question: "Holy Thursday: Christ's love is self-emptying. How has this Lent taught you to love as He loves?" },
  { day: 46, scripture: "Luke 23:34", text: "Jesus said, 'Father, forgive them, for they do not know what they are doing.'", question: "Good Friday: From the cross, Jesus gave everything — including forgiveness. Who do you need to forgive as an act of 'giving'?" },
];

// ============================================================
// HELPERS
// ============================================================

const PROMPT_MAP: Record<PillarType, DailyPrompt[]> = {
  prayer: PRAYER_PROMPTS,
  fasting: FASTING_PROMPTS,
  almsgiving: ALMSGIVING_PROMPTS,
};

/**
 * Get the prompt for a specific day and pillar.
 * Clamps to valid range (1–46). Returns day 1 if outside Lent.
 */
export function getPrompt(pillar: PillarType, day: number): DailyPrompt {
  const prompts = PROMPT_MAP[pillar];
  const clamped = Math.max(1, Math.min(46, day));
  return prompts[clamped - 1];
}

/**
 * Get all prompts for a given pillar
 */
export function getAllPrompts(pillar: PillarType): DailyPrompt[] {
  return PROMPT_MAP[pillar];
}
