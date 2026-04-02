// ============================================================
// Sin Database — organized by the Ten Commandments
// ============================================================
// Reference helpers: each sin gets refs array with {type: "ccc"|"scripture", id: "2120"|"exodus 20:13", label: "CCC 2120"|"Ex 20:13"}
const SIN_DATABASE = [
  {
    number: 1,
    commandment: "I am the Lord thy God; thou shalt not have strange gods before Me",
    subtitle: "Faith, Hope, and Charity",
    sins: [
      { id: "1-doubt-faith", name: "Doubting or denying articles of faith", severity: "mortal", description: "Willfully questioning defined Church teachings", refs: [{type:"ccc",id:"2088",label:"CCC 2088"},{type:"scripture",id:"hebrews 11:6",label:"Heb 11:6"}] },
      { id: "1-superstition", name: "Superstition", severity: "venial", description: "Attributing magical power to objects or rituals outside the Faith", refs: [{type:"ccc",id:"2111",label:"CCC 2111"}] },
      { id: "1-sacrilege", name: "Sacrilege", severity: "mortal", description: "Profaning or treating unworthily the sacraments, sacred persons, places, or things", refs: [{type:"ccc",id:"2120",label:"CCC 2120"}] },
      { id: "1-idolatry", name: "Idolatry", severity: "mortal", description: "Giving to a creature the worship due to God alone", refs: [{type:"scripture",id:"exodus 20:3-5",label:"Ex 20:3-5"},{type:"ccc",id:"2112",label:"CCC 2112"}] },
      { id: "1-occult", name: "Involvement in the occult", severity: "mortal", description: "Fortune-telling, horoscopes, ouija boards, seances, witchcraft", refs: [{type:"scripture",id:"deuteronomy 18:10-12",label:"Dt 18:10-12"},{type:"ccc",id:"2116",label:"CCC 2116"}] },
      { id: "1-atheism", name: "Atheism or agnosticism", severity: "mortal", description: "Denying or deliberately remaining indifferent to God's existence", refs: [{type:"ccc",id:"2123",label:"CCC 2123-2128"},{type:"scripture",id:"romans 1:20",label:"Rom 1:20"}] },
      { id: "1-despair", name: "Despair of God's mercy", severity: "mortal", description: "Refusing to trust that God can or will forgive", refs: [{type:"ccc",id:"2091",label:"CCC 2091"}] },
      { id: "1-presumption", name: "Presumption", severity: "mortal", description: "Sinning freely while presuming God will forgive without repentance", refs: [{type:"ccc",id:"2092",label:"CCC 2092"}] },
      { id: "1-lukewarm", name: "Lukewarmness in the faith", severity: "venial", description: "Negligence in prayer, spiritual reading, or growth in holiness", refs: [{type:"scripture",id:"revelation 3:15-16",label:"Rev 3:15-16"},{type:"ccc",id:"2094",label:"CCC 2094"}] },
      { id: "1-neglect-prayer", name: "Neglecting daily prayer", severity: "venial", description: "Failing to maintain a prayer life", refs: [{type:"scripture",id:"1 thessalonians 5:17",label:"1 Thes 5:17"},{type:"ccc",id:"2098",label:"CCC 2098"}] },
      { id: "1-ingratitude", name: "Ingratitude toward God", severity: "venial", description: "Failing to thank God for His blessings", refs: [{type:"scripture",id:"1 thessalonians 5:18",label:"1 Thes 5:18"},{type:"ccc",id:"2094",label:"CCC 2094"}] },
    ]
  },
  {
    number: 2,
    commandment: "Thou shalt not take the name of the Lord thy God in vain",
    subtitle: "Reverence for God's Name",
    sins: [
      { id: "2-blasphemy", name: "Blasphemy", severity: "mortal", description: "Speaking against God with contempt, hatred, or defiance", refs: [{type:"ccc",id:"2148",label:"CCC 2148"},{type:"scripture",id:"leviticus 24:16",label:"Lev 24:16"}] },
      { id: "2-gods-name-vain", name: "Using God's name in vain", severity: "venial", description: "Carelessly or irreverently using God's name, Jesus, or the saints' names", refs: [{type:"scripture",id:"exodus 20:7",label:"Ex 20:7"},{type:"ccc",id:"2146",label:"CCC 2146"}] },
      { id: "2-cursing", name: "Cursing or swearing", severity: "venial", description: "Using profane or vulgar language", refs: [{type:"scripture",id:"ephesians 4:29",label:"Eph 4:29"},{type:"ccc",id:"2149",label:"CCC 2149"}] },
      { id: "2-perjury", name: "Perjury", severity: "mortal", description: "Lying under oath or breaking a solemn vow", refs: [{type:"scripture",id:"matthew 5:33-34",label:"Mt 5:33-34"},{type:"ccc",id:"2152",label:"CCC 2152"}] },
      { id: "2-broken-vows", name: "Breaking vows or promises to God", severity: "mortal", description: "Failing to fulfill vows made to God", refs: [{type:"scripture",id:"ecclesiastes 5:4-5",label:"Eccl 5:4-5"},{type:"ccc",id:"2101",label:"CCC 2101"}] },
      { id: "2-angry-god", name: "Speaking angrily at God", severity: "venial", description: "Directing frustration or anger irreverently toward God", refs: [{type:"ccc",id:"2094",label:"CCC 2094"}] },
    ]
  },
  {
    number: 3,
    commandment: "Remember thou keep holy the Lord's Day",
    subtitle: "Sundays and Holy Days",
    sins: [
      { id: "3-miss-mass", name: "Missing Sunday or Holy Day Mass without grave reason", severity: "mortal", description: "Deliberately skipping the obligation to attend Mass", refs: [{type:"ccc",id:"2181",label:"CCC 2181"},{type:"scripture",id:"hebrews 10:25",label:"Heb 10:25"}] },
      { id: "3-late-mass", name: "Arriving late or leaving Mass early", severity: "venial", description: "Without serious reason", refs: [{type:"ccc",id:"2180",label:"CCC 2180"}] },
      { id: "3-inattentive-mass", name: "Willful inattention at Mass", severity: "venial", description: "Deliberately not paying attention, texting, daydreaming", refs: [{type:"ccc",id:"2183",label:"CCC 2183"}] },
      { id: "3-unnecessary-work", name: "Unnecessary servile work on Sunday", severity: "venial", description: "Working without necessity on the Lord's Day", refs: [{type:"scripture",id:"exodus 20:8-10",label:"Ex 20:8-10"},{type:"ccc",id:"2185",label:"CCC 2185"}] },
      { id: "3-no-rest", name: "Failing to rest and spend time with family", severity: "venial", description: "Not observing Sunday as a day of rest", refs: [{type:"ccc",id:"2185",label:"CCC 2185"}] },
      { id: "3-communion-state", name: "Receiving Communion in state of mortal sin", severity: "mortal", description: "Taking the Eucharist without having confessed grave sin", refs: [{type:"scripture",id:"1 corinthians 11:27-29",label:"1 Cor 11:27-29"},{type:"ccc",id:"1385",label:"CCC 1385"}] },
    ]
  },
  {
    number: 4,
    commandment: "Honor thy father and thy mother",
    subtitle: "Obedience and Respect",
    sins: [
      { id: "4-disobedience", name: "Disobedience to parents or lawful superiors", severity: "venial", description: "Refusing reasonable requests or commands", refs: [{type:"scripture",id:"ephesians 6:1-3",label:"Eph 6:1-3"},{type:"ccc",id:"2216",label:"CCC 2216"}] },
      { id: "4-disrespect", name: "Disrespect toward parents", severity: "venial", description: "Speaking rudely, mocking, or showing contempt", refs: [{type:"scripture",id:"exodus 20:12",label:"Ex 20:12"},{type:"ccc",id:"2215",label:"CCC 2215"}] },
      { id: "4-neglect-parents", name: "Neglecting elderly or sick parents", severity: "mortal", description: "Failing to care for parents in their need", refs: [{type:"scripture",id:"1 timothy 5:8",label:"1 Tim 5:8"},{type:"ccc",id:"2218",label:"CCC 2218"}] },
      { id: "4-neglect-children", name: "Neglecting the spiritual education of children", severity: "mortal", description: "Failing to raise children in the Faith", refs: [{type:"scripture",id:"deuteronomy 6:6-7",label:"Dt 6:6-7"},{type:"ccc",id:"2221",label:"CCC 2221"}] },
      { id: "4-bad-example", name: "Giving bad example to children", severity: "venial", description: "Modeling sinful behavior for those under your care", refs: [{type:"ccc",id:"2223",label:"CCC 2223"}] },
      { id: "4-disrespect-authority", name: "Disrespect for legitimate authority", severity: "venial", description: "Contempt for civil or church leaders in their rightful roles", refs: [{type:"scripture",id:"romans 13:1-2",label:"Rom 13:1-2"},{type:"ccc",id:"2238",label:"CCC 2238"}] },
      { id: "4-ingratitude-parents", name: "Ingratitude toward parents", severity: "venial", description: "Taking parents' sacrifices for granted", refs: [{type:"scripture",id:"proverbs 23:22",label:"Prov 23:22"},{type:"ccc",id:"2215",label:"CCC 2215"}] },
    ]
  },
  {
    number: 5,
    commandment: "Thou shalt not kill",
    subtitle: "Respect for Human Life and Dignity",
    sins: [
      { id: "5-murder", name: "Murder or attempted murder", severity: "mortal", description: "Taking or attempting to take an innocent human life", refs: [{type:"scripture",id:"exodus 20:13",label:"Ex 20:13"},{type:"ccc",id:"2261",label:"CCC 2261"}] },
      { id: "5-abortion", name: "Procuring or assisting in abortion", severity: "mortal", description: "Incurs automatic excommunication", refs: [{type:"scripture",id:"jeremiah 1:5",label:"Jer 1:5"},{type:"ccc",id:"2270",label:"CCC 2270-2275"}] },
      { id: "5-euthanasia", name: "Euthanasia", severity: "mortal", description: "Deliberately ending the life of a sick or elderly person", refs: [{type:"ccc",id:"2277",label:"CCC 2277"}] },
      { id: "5-suicide-attempt", name: "Attempted suicide", severity: "mortal", description: "Attempting to take one's own life", refs: [{type:"ccc",id:"2280",label:"CCC 2280-2283"}] },
      { id: "5-anger", name: "Unjust anger", severity: "venial", description: "Excessive or unreasonable anger toward others", refs: [{type:"scripture",id:"matthew 5:22",label:"Mt 5:22"},{type:"ccc",id:"2302",label:"CCC 2302"}] },
      { id: "5-hatred", name: "Hatred", severity: "mortal", description: "Wishing evil upon another person", refs: [{type:"scripture",id:"1 john 3:15",label:"1 Jn 3:15"},{type:"ccc",id:"2303",label:"CCC 2303"}] },
      { id: "5-fighting", name: "Physical fighting or violence", severity: "venial", description: "Striking, hitting, or physically harming another", refs: [{type:"ccc",id:"2297",label:"CCC 2297"}] },
      { id: "5-verbal-abuse", name: "Verbal abuse or bullying", severity: "venial", description: "Deliberately cruel or demeaning speech", refs: [{type:"scripture",id:"ephesians 4:31",label:"Eph 4:31"},{type:"ccc",id:"2297",label:"CCC 2297"}] },
      { id: "5-scandal", name: "Scandal", severity: "mortal", description: "Leading others into sin by word or action", refs: [{type:"scripture",id:"matthew 18:6-7",label:"Mt 18:6-7"},{type:"ccc",id:"2284",label:"CCC 2284"}] },
      { id: "5-drug-abuse", name: "Drug abuse or excessive drinking", severity: "mortal", description: "Abusing substances that damage health or impair reason", refs: [{type:"scripture",id:"1 corinthians 6:19-20",label:"1 Cor 6:19-20"},{type:"ccc",id:"2291",label:"CCC 2291"}] },
      { id: "5-gluttony", name: "Gluttony", severity: "venial", description: "Excessive eating or drinking", refs: [{type:"scripture",id:"proverbs 23:20-21",label:"Prov 23:20-21"},{type:"ccc",id:"2290",label:"CCC 2290"}] },
      { id: "5-not-forgiving", name: "Refusing to forgive", severity: "venial", description: "Holding grudges, harboring resentment", refs: [{type:"scripture",id:"matthew 6:14-15",label:"Mt 6:14-15"},{type:"ccc",id:"2840",label:"CCC 2840"}] },
      { id: "5-reckless-driving", name: "Reckless endangerment", severity: "venial", description: "Reckless driving, dangerous behavior that risks others' lives", refs: [{type:"ccc",id:"2290",label:"CCC 2290"}] },
      { id: "5-neglect-health", name: "Serious neglect of health", severity: "venial", description: "Failing to take reasonable care of one's own body", refs: [{type:"scripture",id:"1 corinthians 6:19-20",label:"1 Cor 6:19-20"},{type:"ccc",id:"2288",label:"CCC 2288"}] },
    ]
  },
  {
    number: 6,
    commandment: "Thou shalt not commit adultery",
    subtitle: "Chastity and Purity of Life",
    sins: [
      { id: "6-adultery", name: "Adultery", severity: "mortal", description: "Sexual relations with someone other than one's spouse", refs: [{type:"scripture",id:"exodus 20:14",label:"Ex 20:14"},{type:"ccc",id:"2380",label:"CCC 2380"}] },
      { id: "6-fornication", name: "Fornication", severity: "mortal", description: "Sexual relations outside of marriage", refs: [{type:"scripture",id:"1 corinthians 6:18-20",label:"1 Cor 6:18-20"},{type:"ccc",id:"2353",label:"CCC 2353"}] },
      { id: "6-pornography", name: "Viewing pornography", severity: "mortal", description: "Deliberately viewing impure images or videos", refs: [{type:"scripture",id:"matthew 5:28",label:"Mt 5:28"},{type:"ccc",id:"2354",label:"CCC 2354"}] },
      { id: "6-masturbation", name: "Masturbation", severity: "mortal", description: "Self-abuse contrary to chastity", refs: [{type:"ccc",id:"2352",label:"CCC 2352"}] },
      { id: "6-contraception", name: "Use of artificial contraception", severity: "mortal", description: "Deliberately frustrating the procreative act", refs: [{type:"ccc",id:"2370",label:"CCC 2370"}] },
      { id: "6-homosexual-acts", name: "Homosexual acts", severity: "mortal", description: "Sexual acts between persons of the same sex", refs: [{type:"scripture",id:"romans 1:26-27",label:"Rom 1:26-27"},{type:"ccc",id:"2357",label:"CCC 2357"}] },
      { id: "6-immodesty", name: "Immodesty in dress or behavior", severity: "venial", description: "Dressing or acting provocatively to attract impure attention", refs: [{type:"scripture",id:"1 timothy 2:9",label:"1 Tim 2:9"},{type:"ccc",id:"2521",label:"CCC 2521"}] },
      { id: "6-impure-conversation", name: "Impure conversations or jokes", severity: "venial", description: "Engaging in or encouraging sexually crude talk", refs: [{type:"scripture",id:"ephesians 5:3-4",label:"Eph 5:3-4"},{type:"ccc",id:"2521",label:"CCC 2521"}] },
      { id: "6-cohabitation", name: "Cohabitation before marriage", severity: "mortal", description: "Living together as husband and wife outside of marriage", refs: [{type:"scripture",id:"hebrews 13:4",label:"Heb 13:4"},{type:"ccc",id:"2353",label:"CCC 2353"}] },
      { id: "6-impure-media", name: "Consuming impure media", severity: "venial", description: "Books, shows, music with gravely impure content", refs: [{type:"scripture",id:"philippians 4:8",label:"Phil 4:8"},{type:"ccc",id:"2354",label:"CCC 2354"}] },
    ]
  },
  {
    number: 7,
    commandment: "Thou shalt not steal",
    subtitle: "Justice and Honesty",
    sins: [
      { id: "7-theft", name: "Theft", severity: "mortal", description: "Taking what belongs to another (gravity depends on amount)", refs: [{type:"scripture",id:"exodus 20:15",label:"Ex 20:15"},{type:"ccc",id:"2408",label:"CCC 2408"}] },
      { id: "7-fraud", name: "Fraud or cheating", severity: "mortal", description: "Deceiving others for personal gain", refs: [{type:"scripture",id:"leviticus 19:11",label:"Lev 19:11"},{type:"ccc",id:"2409",label:"CCC 2409"}] },
      { id: "7-not-paying-debts", name: "Not paying debts", severity: "venial", description: "Refusing or neglecting to pay what is owed", refs: [{type:"scripture",id:"romans 13:7-8",label:"Rom 13:7-8"},{type:"ccc",id:"2411",label:"CCC 2411"}] },
      { id: "7-damaging-property", name: "Damaging others' property", severity: "venial", description: "Careless or deliberate destruction of what belongs to another", refs: [{type:"ccc",id:"2409",label:"CCC 2409"}] },
      { id: "7-not-restitution", name: "Failing to make restitution", severity: "mortal", description: "Not returning or compensating for stolen/damaged goods", refs: [{type:"scripture",id:"luke 19:8",label:"Lk 19:8"},{type:"ccc",id:"2412",label:"CCC 2412"}] },
      { id: "7-wasting", name: "Wasting money or resources", severity: "venial", description: "Squandering goods that could be used for good", refs: [{type:"ccc",id:"2405",label:"CCC 2405"}] },
      { id: "7-cheating-taxes", name: "Tax evasion or cheating", severity: "venial", description: "Deliberately underpaying just obligations", refs: [{type:"scripture",id:"matthew 22:21",label:"Mt 22:21"},{type:"ccc",id:"2436",label:"CCC 2436"}] },
      { id: "7-unfair-wages", name: "Paying unjust wages", severity: "mortal", description: "Depriving workers of fair compensation", refs: [{type:"scripture",id:"james 5:4",label:"Jas 5:4"},{type:"ccc",id:"2434",label:"CCC 2434"}] },
      { id: "7-piracy", name: "Piracy or intellectual theft", severity: "venial", description: "Stealing copyrighted or intellectual property", refs: [{type:"ccc",id:"2408",label:"CCC 2408"}] },
      { id: "7-neglect-poor", name: "Neglecting to help the poor", severity: "venial", description: "Failing in charity toward those in need when able to help", refs: [{type:"scripture",id:"matthew 25:41-43",label:"Mt 25:41-43"},{type:"ccc",id:"2447",label:"CCC 2447"}] },
    ]
  },
  {
    number: 8,
    commandment: "Thou shalt not bear false witness against thy neighbor",
    subtitle: "Truth and Good Name",
    sins: [
      { id: "8-lying", name: "Lying", severity: "venial", description: "Deliberately speaking falsehood", refs: [{type:"scripture",id:"exodus 20:16",label:"Ex 20:16"},{type:"ccc",id:"2482",label:"CCC 2482"}] },
      { id: "8-calumny", name: "Calumny (slander)", severity: "mortal", description: "Falsely damaging another's reputation", refs: [{type:"ccc",id:"2477",label:"CCC 2477"},{type:"scripture",id:"proverbs 11:9",label:"Prov 11:9"}] },
      { id: "8-detraction", name: "Detraction", severity: "venial", description: "Revealing another's faults without good reason", refs: [{type:"ccc",id:"2477",label:"CCC 2477"},{type:"scripture",id:"sirach 21:28",label:"Sir 21:28"}] },
      { id: "8-gossip", name: "Gossip", severity: "venial", description: "Idle talk about others' private affairs", refs: [{type:"scripture",id:"proverbs 16:28",label:"Prov 16:28"},{type:"ccc",id:"2477",label:"CCC 2477"}] },
      { id: "8-rash-judgment", name: "Rash judgment", severity: "venial", description: "Assuming the worst about another without evidence", refs: [{type:"scripture",id:"matthew 7:1-2",label:"Mt 7:1-2"},{type:"ccc",id:"2477",label:"CCC 2477"}] },
      { id: "8-flattery", name: "Flattery for manipulation", severity: "venial", description: "Insincere praise to gain favor or manipulate", refs: [{type:"scripture",id:"proverbs 26:28",label:"Prov 26:28"},{type:"ccc",id:"2480",label:"CCC 2480"}] },
      { id: "8-boasting", name: "Boasting", severity: "venial", description: "Exaggerating accomplishments out of pride", refs: [{type:"scripture",id:"proverbs 27:2",label:"Prov 27:2"},{type:"ccc",id:"2481",label:"CCC 2481"}] },
      { id: "8-breaking-confidence", name: "Breaking a confidence", severity: "venial", description: "Revealing secrets entrusted to you", refs: [{type:"scripture",id:"proverbs 11:13",label:"Prov 11:13"},{type:"ccc",id:"2489",label:"CCC 2489"}] },
      { id: "8-false-testimony", name: "False testimony or perjury", severity: "mortal", description: "Lying in a court of law or formal proceeding", refs: [{type:"scripture",id:"proverbs 19:5",label:"Prov 19:5"},{type:"ccc",id:"2476",label:"CCC 2476"}] },
    ]
  },
  {
    number: 9,
    commandment: "Thou shalt not covet thy neighbor's wife",
    subtitle: "Purity of Heart",
    sins: [
      { id: "9-lustful-thoughts", name: "Deliberate lustful thoughts", severity: "mortal", description: "Willfully entertaining impure thoughts about another", refs: [{type:"scripture",id:"matthew 5:28",label:"Mt 5:28"},{type:"ccc",id:"2528",label:"CCC 2528"}] },
      { id: "9-lustful-desires", name: "Lustful desires", severity: "mortal", description: "Deliberately desiring impure acts with another", refs: [{type:"ccc",id:"2529",label:"CCC 2529"}] },
      { id: "9-failure-custody", name: "Failure in custody of the eyes", severity: "venial", description: "Not guarding one's gaze from occasions of impurity", refs: [{type:"scripture",id:"job 31:1",label:"Job 31:1"},{type:"ccc",id:"2521",label:"CCC 2521"}] },
      { id: "9-romantic-jealousy", name: "Jealousy in relationships", severity: "venial", description: "Possessiveness or envy regarding romantic relationships", refs: [{type:"ccc",id:"2517",label:"CCC 2517"}] },
      { id: "9-impure-curiosity", name: "Impure curiosity", severity: "venial", description: "Seeking out impure content out of curiosity", refs: [{type:"ccc",id:"2521",label:"CCC 2521"}] },
    ]
  },
  {
    number: 10,
    commandment: "Thou shalt not covet thy neighbor's goods",
    subtitle: "Contentment and Generosity",
    sins: [
      { id: "10-envy", name: "Envy", severity: "venial", description: "Sadness at another's good fortune or possessions", refs: [{type:"scripture",id:"galatians 5:26",label:"Gal 5:26"},{type:"ccc",id:"2539",label:"CCC 2539"}] },
      { id: "10-greed", name: "Greed or avarice", severity: "venial", description: "Excessive desire for wealth or material goods", refs: [{type:"scripture",id:"1 timothy 6:10",label:"1 Tim 6:10"},{type:"ccc",id:"2536",label:"CCC 2536"}] },
      { id: "10-materialism", name: "Materialism", severity: "venial", description: "Placing excessive importance on worldly possessions", refs: [{type:"scripture",id:"matthew 6:19-21",label:"Mt 6:19-21"},{type:"ccc",id:"2536",label:"CCC 2536"}] },
      { id: "10-jealousy", name: "Jealousy of others' success", severity: "venial", description: "Resentment toward others for their achievements or gifts", refs: [{type:"scripture",id:"proverbs 14:30",label:"Prov 14:30"},{type:"ccc",id:"2539",label:"CCC 2539"}] },
      { id: "10-discontent", name: "Chronic discontent", severity: "venial", description: "Habitual ingratitude or unhappiness with God's providence", refs: [{type:"scripture",id:"philippians 4:11-12",label:"Phil 4:11-12"},{type:"ccc",id:"2547",label:"CCC 2547"}] },
      { id: "10-desire-unjust-gain", name: "Desiring unjust gain", severity: "mortal", description: "Wishing to acquire goods through immoral means", refs: [{type:"scripture",id:"exodus 20:17",label:"Ex 20:17"},{type:"ccc",id:"2534",label:"CCC 2534"}] },
    ]
  }
];

// ============================================================
// Prayer Library
// ============================================================
const PRAYERS = {
  preExamination: [
    {
      title: "Prayer to the Holy Spirit",
      text: "Come, Holy Spirit, fill the hearts of Thy faithful and enkindle in them the fire of Thy love. Send forth Thy Spirit and they shall be created, and Thou shalt renew the face of the earth.\n\nO God, Who didst instruct the hearts of the faithful by the light of the Holy Spirit, grant us in the same Spirit to be truly wise, and ever to rejoice in His consolation. Through Christ our Lord. Amen."
    },
    {
      title: "Psalm 139:23\u201324",
      text: "Search me, O God, and know my heart: prove me and know my thoughts. And see if there be in me the way of iniquity: and lead me in the eternal way."
    },
    {
      title: "Prayer of St. Augustine",
      text: "O Lord, the house of my soul is narrow; enlarge it, that Thou mayest enter in. It is ruinous; O repair it! It has that within which must offend Thy eyes; I confess and I know it. But who shall cleanse it? Or to whom should I cry, save Thee? Lord, cleanse me from my secret faults, and spare Thy servant from the power of the enemy. Amen."
    },
    {
      title: "Prayer of St. Ignatius for the Examen",
      text: "Lord, grant me the grace to see my sins clearly, to be truly sorry for them, and to know the depth of Thy mercy. Enlighten my understanding that I may perceive all the evil I have done and all the good I have failed to do. Give me the courage to confess my sins honestly and the resolve to amend my life. Through Christ our Lord. Amen."
    },
    {
      title: "Confiteor",
      text: "I confess to almighty God, and to you, my brothers and sisters, that I have greatly sinned, in my thoughts and in my words, in what I have done and in what I have failed to do, through my fault, through my fault, through my most grievous fault; therefore I ask blessed Mary ever-Virgin, all the Angels and Saints, and you, my brothers and sisters, to pray for me to the Lord our God."
    }
  ],
  actOfContrition: [
    {
      title: "Traditional Act of Contrition",
      text: "O my God, I am heartily sorry for having offended Thee, and I detest all my sins because I dread the loss of Heaven and the pains of Hell; but most of all because they offend Thee, my God, Who art all-good and deserving of all my love. I firmly resolve, with the help of Thy grace, to confess my sins, to do penance, and to amend my life. Amen."
    },
    {
      title: "Shorter Act of Contrition",
      text: "My God, I am sorry for my sins with all my heart. In choosing to do wrong and failing to do good, I have sinned against You whom I should love above all things. I firmly intend, with Your help, to do penance, to sin no more, and to avoid whatever leads me to sin. Our Savior Jesus Christ suffered and died for us. In His name, my God, have mercy. Amen."
    },
    {
      title: "Prayer of St. Francis de Sales",
      text: "O merciful God, I am sorry from my heart for all my sins. I am sorry because by sinning I have deserved Hell and lost Heaven. Above all I am sorry because my sins have offended Thee, Who art infinitely good. I firmly resolve, by the help of Thy grace, never to sin again, and to avoid the occasions of sin. Amen."
    },
    {
      title: "Psalm 51:1\u20134 (Miserere)",
      text: "Have mercy on me, O God, according to Thy great mercy. And according to the multitude of Thy tender mercies blot out my iniquity. Wash me yet more from my iniquity, and cleanse me from my sin. For I know my iniquity, and my sin is always before me. To Thee only have I sinned, and have done evil before Thee."
    },
    {
      title: "Act of Contrition (Modern)",
      text: "O my God, I am sorry for my sins because I have offended You. I know I should love You above all things. Help me to do penance, to do better, and to avoid anything that might lead me to sin. Amen."
    }
  ]
};

function randomPrayer(type) {
  const arr = PRAYERS[type];
  return arr[Math.floor(Math.random() * arr.length)];
}

// ============================================================
// Examen Flow State
// ============================================================
let examenState = {
  active: false,
  phase: 'prayer', // 'prayer' | 'question' | 'count' | 'summary'
  questions: [],
  currentIndex: 0,
  results: [],
  openingPrayer: null,
  closingPrayer: null,
  currentCount: 1,
  currentComment: ''
};

function startExamen() {
  examenState.active = true;
  examenState.phase = 'prayer';
  examenState.currentIndex = 0;
  examenState.results = [];
  examenState.currentCount = 1;
  examenState.currentComment = '';
  examenState.openingPrayer = randomPrayer('preExamination');
  examenState.closingPrayer = randomPrayer('actOfContrition');
  examenState.questions = SIN_DATABASE.flatMap(cmd =>
    cmd.sins.map(sin => ({ ...sin, commandment: cmd.commandment, cmdNumber: cmd.number }))
  );
  renderExamen();
  document.getElementById('examen-overlay').classList.remove('hidden');
}

function renderExamen() {
  const container = document.getElementById('examen-content');

  if (examenState.phase === 'prayer') {
    const p = examenState.openingPrayer;
    container.innerHTML = `
      <div class="examen-prayer-screen">
        <div class="examen-phase-label">Preparation</div>
        <h2 class="examen-prayer-title">${p.title}</h2>
        <blockquote class="examen-prayer-text">${p.text.replace(/\n/g, '<br>')}</blockquote>
        <button class="btn btn-primary examen-btn-continue" id="btn-examen-continue">Begin Examination</button>
      </div>
    `;
    document.getElementById('btn-examen-continue').onclick = () => {
      examenState.phase = 'question';
      renderExamen();
    };

  } else if (examenState.phase === 'question') {
    const q = examenState.questions[examenState.currentIndex];
    const total = examenState.questions.length;
    const progress = ((examenState.currentIndex) / total * 100).toFixed(1);

    container.innerHTML = `
      <div class="examen-question-screen">
        <div class="examen-progress">
          <div class="examen-progress-bar" style="width: ${progress}%"></div>
        </div>
        <div class="examen-progress-text">${examenState.currentIndex + 1} of ${total}</div>
        <div class="examen-commandment-label">
          <span class="commandment-number">${q.cmdNumber}</span>
          ${q.commandment}
        </div>
        <h2 class="examen-question">Have I committed the sin of ${q.name.toLowerCase()}?</h2>
        <p class="examen-question-desc">${q.description}${q.refs && q.refs.length ? ` <button class="btn-info" id="btn-examen-info" title="View references">i</button>` : ''}</p>
        <div class="examen-answer-buttons">
          <button class="btn examen-btn-yes" id="btn-examen-yes">Yes</button>
          <button class="btn examen-btn-no" id="btn-examen-no">No</button>
        </div>
        <div class="examen-skip">
          <button class="btn btn-secondary examen-btn-skip" id="btn-examen-skip">Skip to next commandment</button>
        </div>
      </div>
    `;
    document.getElementById('btn-examen-yes').onclick = () => {
      examenState.phase = 'count';
      examenState.currentCount = 1;
      examenState.currentComment = '';
      renderExamen();
    };
    document.getElementById('btn-examen-no').onclick = () => {
      advanceExamen();
    };
    document.getElementById('btn-examen-skip').onclick = () => {
      skipToNextCommandment();
    };
    const infoBtn = document.getElementById('btn-examen-info');
    if (infoBtn) {
      infoBtn.onclick = (e) => {
        e.stopPropagation();
        showReferencePopup(q.id);
      };
    }

  } else if (examenState.phase === 'count') {
    const q = examenState.questions[examenState.currentIndex];
    container.innerHTML = `
      <div class="examen-count-screen">
        <div class="examen-phase-label">${q.name}</div>
        <h2 class="examen-count-prompt">How many times?</h2>
        <div class="examen-count-control">
          <button class="count-btn examen-count-btn" id="btn-examen-dec">&#8722;</button>
          <span class="examen-count-display" id="examen-count-val">${examenState.currentCount}</span>
          <button class="count-btn examen-count-btn" id="btn-examen-inc">+</button>
        </div>
        <textarea class="examen-comment-input" id="examen-comment" rows="2" placeholder="Add a note (optional)...">${examenState.currentComment}</textarea>
        <button class="btn btn-primary examen-btn-continue" id="btn-examen-confirm">Next</button>
      </div>
    `;
    document.getElementById('btn-examen-dec').onclick = () => {
      examenState.currentCount = Math.max(1, examenState.currentCount - 1);
      document.getElementById('examen-count-val').textContent = examenState.currentCount;
    };
    document.getElementById('btn-examen-inc').onclick = () => {
      examenState.currentCount++;
      document.getElementById('examen-count-val').textContent = examenState.currentCount;
    };
    document.getElementById('examen-comment').oninput = (e) => {
      examenState.currentComment = e.target.value;
    };
    document.getElementById('btn-examen-confirm').onclick = () => {
      confirmExamenCount();
    };

  } else if (examenState.phase === 'summary') {
    const recorded = examenState.results;
    const p = examenState.closingPrayer;
    let summaryHtml = '';
    if (recorded.length === 0) {
      summaryHtml = '<p class="examen-summary-empty">No sins were recorded in this examination. Thanks be to God!</p>';
    } else {
      summaryHtml = '<div class="examen-summary-list">';
      for (const r of recorded) {
        summaryHtml += `<div class="examen-summary-item">
          <strong>${r.name}</strong> &mdash; ${r.count} time${r.count !== 1 ? 's' : ''}
          ${r.comment ? `<em>(${r.comment})</em>` : ''}
        </div>`;
      }
      summaryHtml += '</div>';
    }

    container.innerHTML = `
      <div class="examen-summary-screen">
        <div class="examen-phase-label">Examination Complete</div>
        ${summaryHtml}
        <h3 class="examen-prayer-title" style="margin-top: 20px;">${p.title}</h3>
        <blockquote class="examen-prayer-text">${p.text.replace(/\n/g, '<br>')}</blockquote>
        <button class="btn btn-primary examen-btn-continue" id="btn-examen-finish">Return to Examen</button>
      </div>
    `;
    document.getElementById('btn-examen-finish').onclick = finishExamen;
  }
}

function advanceExamen() {
  examenState.currentIndex++;
  if (examenState.currentIndex >= examenState.questions.length) {
    examenState.phase = 'summary';
  } else {
    examenState.phase = 'question';
  }
  renderExamen();
}

function skipToNextCommandment() {
  const currentCmd = examenState.questions[examenState.currentIndex].cmdNumber;
  while (examenState.currentIndex < examenState.questions.length &&
         examenState.questions[examenState.currentIndex].cmdNumber === currentCmd) {
    examenState.currentIndex++;
  }
  if (examenState.currentIndex >= examenState.questions.length) {
    examenState.phase = 'summary';
  } else {
    examenState.phase = 'question';
  }
  renderExamen();
}

function confirmExamenCount() {
  const q = examenState.questions[examenState.currentIndex];
  const sinId = q.id;
  const count = examenState.currentCount;
  const comment = examenState.currentComment.trim();

  // Accumulate into entries
  if (!entries[sinId]) {
    entries[sinId] = { count: 0, comments: '', confessed: false, dateAdded: new Date().toISOString(), dateConfessed: null };
  }
  entries[sinId].count += count;
  entries[sinId].confessed = false;
  entries[sinId].dateConfessed = null;
  if (comment) {
    entries[sinId].comments = entries[sinId].comments
      ? entries[sinId].comments + '; ' + comment
      : comment;
  }
  if (!entries[sinId].dateAdded) entries[sinId].dateAdded = new Date().toISOString();

  // Track for summary
  examenState.results.push({ name: q.name, severity: q.severity, count, comment });

  // Save and advance
  saveEntries(entries);
  advanceExamen();
}

function finishExamen() {
  examenState.active = false;
  document.getElementById('examen-overlay').classList.add('hidden');
  renderCommandments(true);
  updateStats();
}

// ============================================================
// Google OAuth Config
// ============================================================
const GOOGLE_CREDS = {
  client_id: '',
  client_secret: '',
  redirect_uri: '' // Set dynamically based on OAuth listener port
};

const DRIVE_FILENAME = 'examination-of-conscience.json';

// ============================================================
// Tauri Store Abstraction (via invoke)
// ============================================================
const STORE_PATH = 'examination-data.json';
let storeRid = null;

async function invoke(cmd, args) {
  if (window.__TAURI__ && window.__TAURI__.core) {
    return window.__TAURI__.core.invoke(cmd, args);
  }
  throw new Error('Tauri API not available');
}

async function ensureStore() {
  if (storeRid !== null) return storeRid;
  storeRid = await invoke('plugin:store|load', { path: STORE_PATH });
  return storeRid;
}

async function storeGet(key, defaultVal) {
  try {
    const rid = await ensureStore();
    const [value, exists] = await invoke('plugin:store|get', { rid, key });
    if (!exists || value === null || value === undefined) return defaultVal;
    return value;
  } catch (e) {
    return defaultVal;
  }
}

async function storeSet(key, val) {
  const rid = await ensureStore();
  await invoke('plugin:store|set', { rid, key, value: val });
  await invoke('plugin:store|save', { rid });
}

// ============================================================
// App State
// ============================================================
let entries = {};
let isGoogleSignedIn = false;
let googleAccessToken = null;

// ============================================================
// Initialization
// ============================================================
// Detect mobile and set safe area padding
function applySafeArea() {
  const ua = navigator.userAgent.toLowerCase();
  if (ua.includes('android')) {
    // Android status bar is typically 24dp; on high-density screens this scales
    // Use 28px as a safe default that works across most devices
    document.documentElement.style.setProperty('--safe-area-top', '28px');
  } else if (ua.includes('iphone') || ua.includes('ipad')) {
    // iOS uses env(safe-area-inset-top) which we fall back to in CSS
    const safeTop = getComputedStyle(document.documentElement).getPropertyValue('env(safe-area-inset-top)');
    if (safeTop) {
      document.documentElement.style.setProperty('--safe-area-top', safeTop);
    }
  }
}

document.addEventListener('DOMContentLoaded', async () => {
  applySafeArea();
  try { await loadGoogleCredentials(); } catch (e) { console.error('Google creds:', e); }
  try { await loadReferences(); } catch (e) { console.error('References:', e); }
  try { await checkGoogleStatus(); } catch (e) { console.error('Google status:', e); }
  try { await loadAndRender(); } catch (e) { console.error('Load/render:', e); }
  // If loadAndRender failed, still render with empty data
  if (!document.querySelector('.commandment-section')) {
    entries = {};
    renderCommandments();
    updateStats();
  }
  bindGlobalEvents();
});

// Flush pending sync on app close / visibility change
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'hidden' && cacheDirty) {
    if (syncTimer) clearTimeout(syncTimer);
    persistCache();
  }
});

window.addEventListener('beforeunload', () => {
  if (cacheDirty) {
    if (syncTimer) clearTimeout(syncTimer);
    // Synchronous local save is already done in schedulePersist.
    // For Drive: fire and forget — the async call may or may not complete.
    // Local store is the source of truth on next launch; Drive syncs on next open.
    if (isGoogleSignedIn && googleAccessToken) {
      persistCache();
    }
  }
});

async function loadGoogleCredentials() {
  try {
    const resp = await fetch('google-credentials.json');
    const creds = await resp.json();
    GOOGLE_CREDS.client_id = creds.client_id || '';
    GOOGLE_CREDS.client_secret = creds.client_secret || '';
  } catch (e) {
    console.log('No google-credentials.json found, Google sync disabled');
  }
}

// ============================================================
// Data Layer — in-memory cache with background sync
// ============================================================
let cache = { entries: {}, lastConfessionDate: null };
let cacheDirty = false;
let syncTimer = null;
let syncInFlight = false;
const SYNC_DELAY_MS = 3000; // Sync 3 seconds after last change

async function loadData() {
  if (isGoogleSignedIn && googleAccessToken) {
    try {
      const data = await driveLoad();
      if (data) { cache = data; return cache; }
    } catch (e) {
      console.error('Drive load failed, falling back to local:', e);
    }
  }
  cache = {
    entries: await storeGet('entries', {}),
    lastConfessionDate: await storeGet('lastConfessionDate', null)
  };
  return cache;
}

function saveEntries(ent) {
  cache.entries = ent;
  schedulePersist();
}

function saveLastConfession(date) {
  cache.lastConfessionDate = date;
  schedulePersist();
}

function markAllConfessedData() {
  const now = new Date().toISOString();
  for (const key of Object.keys(cache.entries)) {
    if (cache.entries[key].count > 0 && !cache.entries[key].confessed) {
      cache.entries[key].confessed = true;
      cache.entries[key].dateConfessed = now;
    }
  }
  cache.lastConfessionDate = now;
  schedulePersist();
  return cache.entries;
}

function resetAllData() {
  cache = { entries: {}, lastConfessionDate: null };
  schedulePersist();
}

function schedulePersist() {
  cacheDirty = true;
  if (syncTimer) clearTimeout(syncTimer);
  syncTimer = setTimeout(() => persistCache(), SYNC_DELAY_MS);
  // Also save to local store immediately (fast, no network)
  storeSet('entries', cache.entries);
  storeSet('lastConfessionDate', cache.lastConfessionDate);
}

async function persistCache() {
  if (!cacheDirty || syncInFlight) return;
  cacheDirty = false;
  syncTimer = null;

  if (isGoogleSignedIn && googleAccessToken) {
    syncInFlight = true;
    setSyncStatus(true);
    try {
      await driveSave({ entries: cache.entries, lastConfessionDate: cache.lastConfessionDate });
      setSyncStatus(false);
    } catch (e) {
      console.error('Drive sync failed:', e);
      setSyncStatus(false);
      // Will retry on next change
      cacheDirty = true;
    }
    syncInFlight = false;
  }
}

// ============================================================
// Google Drive API (via fetch)
// ============================================================
async function driveFindFile() {
  const resp = await fetch(
    `https://www.googleapis.com/drive/v3/files?q=name='${DRIVE_FILENAME}' and trashed=false&spaces=drive&fields=files(id,name,modifiedTime)`,
    { headers: { Authorization: `Bearer ${googleAccessToken}` } }
  );
  if (!resp.ok) throw new Error(`Drive list failed: ${resp.status}`);
  const data = await resp.json();
  return data.files && data.files.length > 0 ? data.files[0] : null;
}

async function driveLoad() {
  const file = await driveFindFile();
  if (!file) return null;

  const resp = await fetch(
    `https://www.googleapis.com/drive/v3/files/${file.id}?alt=media`,
    { headers: { Authorization: `Bearer ${googleAccessToken}` } }
  );
  if (!resp.ok) throw new Error(`Drive download failed: ${resp.status}`);
  return await resp.json();
}

async function driveSave(data) {
  const file = await driveFindFile();
  const content = JSON.stringify(data, null, 2);

  if (file) {
    const resp = await fetch(
      `https://www.googleapis.com/upload/drive/v3/files/${file.id}?uploadType=media`,
      {
        method: 'PATCH',
        headers: {
          Authorization: `Bearer ${googleAccessToken}`,
          'Content-Type': 'application/json'
        },
        body: content
      }
    );
    if (!resp.ok) throw new Error(`Drive update failed: ${resp.status}`);
  } else {
    const metadata = JSON.stringify({ name: DRIVE_FILENAME, mimeType: 'application/json' });
    const boundary = '---eoc-boundary---';
    const body = `--${boundary}\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n${metadata}\r\n--${boundary}\r\nContent-Type: application/json\r\n\r\n${content}\r\n--${boundary}--`;

    const resp = await fetch(
      'https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart',
      {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${googleAccessToken}`,
          'Content-Type': `multipart/related; boundary=${boundary}`
        },
        body
      }
    );
    if (!resp.ok) throw new Error(`Drive create failed: ${resp.status}`);
  }
}

// ============================================================
// Google OAuth (frontend-driven)
// ============================================================
async function googleSignIn() {
  if (!GOOGLE_CREDS.client_id) {
    return { success: false, error: 'No Google credentials configured. Please add google-credentials.json.' };
  }

  try {
    const port = await invoke('start_oauth_listener');
    const redirectUri = `http://localhost:${port}`;

    const authUrl = `https://accounts.google.com/o/oauth2/v2/auth?` +
      `client_id=${encodeURIComponent(GOOGLE_CREDS.client_id)}` +
      `&redirect_uri=${encodeURIComponent(redirectUri)}` +
      `&response_type=code` +
      `&scope=${encodeURIComponent('https://www.googleapis.com/auth/drive.file https://www.googleapis.com/auth/userinfo.email')}` +
      `&access_type=offline` +
      `&prompt=consent`;

    await invoke('open_url', { url: authUrl });

    // Poll for the OAuth callback
    let callbackPath = null;
    for (let i = 0; i < 120; i++) {
      await new Promise(r => setTimeout(r, 1000));
      callbackPath = await invoke('poll_oauth_callback');
      if (callbackPath) break;
    }

    if (!callbackPath) {
      return { success: false, error: 'OAuth timed out. Please try again.' };
    }

    const params = new URLSearchParams(callbackPath.split('?')[1] || '');
    const code = params.get('code');
    const error = params.get('error');

    if (error) return { success: false, error: `OAuth error: ${error}` };
    if (!code) return { success: false, error: 'No auth code received.' };

    // Exchange code for tokens
    const tokenResp = await fetch('https://oauth2.googleapis.com/token', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        code,
        client_id: GOOGLE_CREDS.client_id,
        client_secret: GOOGLE_CREDS.client_secret,
        redirect_uri: redirectUri,
        grant_type: 'authorization_code'
      })
    });

    if (!tokenResp.ok) {
      const err = await tokenResp.text();
      return { success: false, error: `Token exchange failed: ${err}` };
    }

    const tokens = await tokenResp.json();
    googleAccessToken = tokens.access_token;

    await storeSet('googleTokens', tokens);

    // Get user email
    const userResp = await fetch('https://www.googleapis.com/oauth2/v2/userinfo', {
      headers: { Authorization: `Bearer ${googleAccessToken}` }
    });
    const userInfo = await userResp.json();
    await storeSet('googleEmail', userInfo.email);

    // Migration: merge local data with Drive data
    const localEntries = await storeGet('entries', {});
    const localLastConfession = await storeGet('lastConfessionDate', null);
    const localData = { entries: localEntries, lastConfessionDate: localLastConfession };
    const hasLocalData = Object.values(localEntries).some(e => e.count > 0);

    if (hasLocalData) {
      const driveData = await driveLoad();
      if (driveData) {
        const merged = mergeData(localData, driveData);
        await driveSave(merged);
      } else {
        await driveSave(localData);
      }
      await storeSet('entries', {});
      await storeSet('lastConfessionDate', null);
    }

    return { success: true, email: userInfo.email };
  } catch (e) {
    return { success: false, error: e.message || String(e) };
  }
}

async function googleSignOut() {
  googleAccessToken = null;
  isGoogleSignedIn = false;
  await storeSet('googleTokens', null);
  await storeSet('googleEmail', null);
}

async function checkGoogleStatus() {
  const tokens = await storeGet('googleTokens', null);
  if (!tokens || !tokens.refresh_token) {
    isGoogleSignedIn = false;
    updateGoogleUI({ signedIn: false });
    return;
  }

  try {
    // Refresh the access token
    const refreshResp = await fetch('https://oauth2.googleapis.com/token', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        refresh_token: tokens.refresh_token,
        client_id: GOOGLE_CREDS.client_id,
        client_secret: GOOGLE_CREDS.client_secret,
        grant_type: 'refresh_token'
      })
    });

    if (!refreshResp.ok) {
      await storeSet('googleTokens', null);
      isGoogleSignedIn = false;
      updateGoogleUI({ signedIn: false });
      return;
    }

    const newTokens = await refreshResp.json();
    googleAccessToken = newTokens.access_token;
    tokens.access_token = newTokens.access_token;
    if (newTokens.refresh_token) tokens.refresh_token = newTokens.refresh_token;
    await storeSet('googleTokens', tokens);

    const email = await storeGet('googleEmail', 'Connected');
    isGoogleSignedIn = true;
    updateGoogleUI({ signedIn: true, email });
  } catch (e) {
    console.error('Token refresh failed:', e);
    isGoogleSignedIn = false;
    updateGoogleUI({ signedIn: false });
  }
}

function mergeData(local, remote) {
  const merged = { entries: {}, lastConfessionDate: null };
  const localEntries = (local && local.entries) || {};
  const remoteEntries = (remote && remote.entries) || {};
  const allKeys = new Set([...Object.keys(localEntries), ...Object.keys(remoteEntries)]);

  for (const key of allKeys) {
    const l = localEntries[key];
    const r = remoteEntries[key];

    if (!l) { merged.entries[key] = r; continue; }
    if (!r) { merged.entries[key] = l; continue; }

    const lDate = l.dateAdded ? new Date(l.dateAdded).getTime() : 0;
    const rDate = r.dateAdded ? new Date(r.dateAdded).getTime() : 0;
    const newer = lDate >= rDate ? l : r;

    merged.entries[key] = {
      count: Math.max(l.count || 0, r.count || 0),
      comments: newer.comments || l.comments || r.comments || '',
      confessed: l.confessed && r.confessed,
      dateAdded: new Date(Math.min(
        l.dateAdded ? new Date(l.dateAdded).getTime() : Infinity,
        r.dateAdded ? new Date(r.dateAdded).getTime() : Infinity
      )).toISOString(),
      dateConfessed: (l.confessed && r.confessed)
        ? (l.dateConfessed || r.dateConfessed) : null
    };
  }

  const localDate = local && local.lastConfessionDate ? new Date(local.lastConfessionDate).getTime() : 0;
  const remoteDate = remote && remote.lastConfessionDate ? new Date(remote.lastConfessionDate).getTime() : 0;
  if (localDate || remoteDate) {
    merged.lastConfessionDate = new Date(Math.max(localDate, remoteDate)).toISOString();
  }
  return merged;
}

// ============================================================
// Load & Render
// ============================================================
async function loadAndRender() {
  const data = await loadData();
  entries = data.entries || {};

  if (data.lastConfessionDate) {
    document.getElementById('last-confession-date').value = data.lastConfessionDate.split('T')[0];
  }

  renderCommandments();
  updateStats();
}

// ============================================================
// Google Auth UI
// ============================================================
function updateGoogleUI(status) {
  const signInBtn = document.getElementById('btn-google-signin');
  const signedInSection = document.getElementById('google-signed-in');
  const emailSpan = document.getElementById('google-email');
  const syncIndicator = document.getElementById('sync-status');

  if (status.signedIn) {
    signInBtn.classList.add('hidden');
    signedInSection.classList.remove('hidden');
    emailSpan.textContent = status.email || 'Connected';
    syncIndicator.classList.add('synced');
    syncIndicator.title = 'Synced to Google Drive';
  } else {
    signInBtn.classList.remove('hidden');
    signedInSection.classList.add('hidden');
    syncIndicator.classList.remove('synced');
  }
}

function setSyncStatus(syncing) {
  const indicator = document.getElementById('sync-status');
  if (syncing) {
    indicator.classList.remove('synced');
    indicator.classList.add('syncing');
    indicator.title = 'Syncing...';
  } else {
    indicator.classList.remove('syncing');
    indicator.classList.add('synced');
    indicator.title = 'Synced to Google Drive';
  }
}

// ============================================================
// Rendering
// ============================================================
function getOpenSections() {
  const open = new Set();
  document.querySelectorAll('.commandment-body.open').forEach(el => {
    const num = el.id.replace('cmd-body-', '');
    open.add(num);
  });
  return open;
}

function renderCommandments(preserveOpen = false) {
  const openSections = preserveOpen ? getOpenSections() : new Set();
  const container = document.getElementById('commandments-container');
  container.innerHTML = '';

  for (const cmd of SIN_DATABASE) {
    const section = document.createElement('div');
    section.className = 'commandment-section';
    const isOpen = openSections.has(String(cmd.number));

    const activeSinCount = cmd.sins.reduce((sum, sin) => {
      const entry = entries[sin.id];
      return sum + ((entry && entry.count > 0 && !entry.confessed) ? 1 : 0);
    }, 0);

    section.innerHTML = `
      <div class="commandment-header" data-cmd="${cmd.number}">
        <span class="commandment-number">${cmd.number}</span>
        <span class="commandment-title">
          ${cmd.commandment}
          <span class="commandment-subtitle">${cmd.subtitle}</span>
        </span>
        ${activeSinCount > 0 ? `<span class="commandment-count has-sins">${activeSinCount}</span>` : ''}
        <span class="commandment-toggle${isOpen ? ' open' : ''}" data-cmd="${cmd.number}">&#9660;</span>
      </div>
      <div class="commandment-body${isOpen ? ' open' : ''}" id="cmd-body-${cmd.number}">
        ${cmd.sins.map(sin => renderSinRow(sin)).join('')}
      </div>
    `;

    container.appendChild(section);
  }

  bindSinEvents();
}

function renderSinRow(sin) {
  const entry = entries[sin.id] || { count: 0, comments: '', confessed: false };
  const isActive = entry.count > 0;
  const isConfessed = entry.confessed;
  const rowClass = isConfessed ? 'sin-row confessed' : (isActive ? 'sin-row active' : 'sin-row');

  return `
    <div class="${rowClass}" data-sin-id="${sin.id}">
      <span class="sin-severity ${sin.severity}">${sin.severity}</span>
      <div class="sin-info">
        <div class="sin-name">${sin.name}${sin.refs && sin.refs.length ? ` <button class="btn-info" data-sin-id="${sin.id}" title="View references">i</button>` : ''}</div>
        <div class="sin-description">${sin.description}</div>
        ${isActive ? `
        <div class="sin-comment-row">
          <textarea class="sin-comment-input" data-sin-id="${sin.id}" rows="1"
            placeholder="Add a note...">${entry.comments || ''}</textarea>
        </div>
        ` : ''}
      </div>
      <div class="sin-controls">
        <div class="count-control">
          <button class="count-btn" data-action="decrement" data-sin-id="${sin.id}">&#8722;</button>
          <span class="count-display ${isActive ? 'has-count' : ''}">${entry.count}</span>
          <button class="count-btn" data-action="increment" data-sin-id="${sin.id}">+</button>
        </div>
        ${isActive ? `
        <button class="btn-confess ${isConfessed ? 'is-confessed' : ''}" data-sin-id="${sin.id}">
          ${isConfessed ? '&#10003; Confessed' : 'Confess'}
        </button>
        ` : ''}
      </div>
    </div>
  `;
}

// ============================================================
// Event Binding
// ============================================================
function bindGlobalEvents() {
  // Commandment header toggles
  document.addEventListener('click', (e) => {
    const header = e.target.closest('.commandment-header');
    if (header) {
      const cmdNum = header.dataset.cmd;
      const body = document.getElementById(`cmd-body-${cmdNum}`);
      const toggle = header.querySelector('.commandment-toggle');
      body.classList.toggle('open');
      toggle.classList.toggle('open');
    }
  });

  // Expand / Collapse all
  document.getElementById('btn-expand-all').addEventListener('click', () => {
    document.querySelectorAll('.commandment-body').forEach(b => b.classList.add('open'));
    document.querySelectorAll('.commandment-toggle').forEach(t => t.classList.add('open'));
  });

  document.getElementById('btn-collapse-all').addEventListener('click', () => {
    document.querySelectorAll('.commandment-body').forEach(b => b.classList.remove('open'));
    document.querySelectorAll('.commandment-toggle').forEach(t => t.classList.remove('open'));
  });

  // Confession script modal
  document.getElementById('btn-confession-script').addEventListener('click', openScriptModal);
  document.getElementById('btn-close-modal').addEventListener('click', closeScriptModal);
  document.getElementById('btn-copy-script').addEventListener('click', copyScript);
  document.getElementById('btn-mark-confessed').addEventListener('click', markAllConfessed);

  // Reset modal
  document.getElementById('btn-reset').addEventListener('click', () => {
    document.getElementById('reset-modal').classList.remove('hidden');
  });
  document.getElementById('btn-close-reset').addEventListener('click', () => {
    document.getElementById('reset-modal').classList.add('hidden');
  });
  document.getElementById('btn-cancel-reset').addEventListener('click', () => {
    document.getElementById('reset-modal').classList.add('hidden');
  });
  document.getElementById('btn-confirm-reset').addEventListener('click', async () => {
    await resetAllData();
    entries = {};
    renderCommandments();
    updateStats();
    document.getElementById('reset-modal').classList.add('hidden');
  });

  // Google sign-in / sign-out
  document.getElementById('btn-google-signin').addEventListener('click', async () => {
    const btn = document.getElementById('btn-google-signin');
    btn.textContent = 'Signing in...';
    btn.disabled = true;
    const result = await googleSignIn();
    if (result.success) {
      isGoogleSignedIn = true;
      updateGoogleUI({ signedIn: true, email: result.email });
      await loadAndRender();
    } else {
      btn.textContent = 'Sign in with Google';
      btn.disabled = false;
      alert('Sign-in failed: ' + result.error);
    }
  });

  document.getElementById('btn-google-signout').addEventListener('click', async () => {
    await googleSignOut();
    updateGoogleUI({ signedIn: false });
    await loadAndRender();
  });

  // Begin Examen
  document.getElementById('btn-begin-examen').addEventListener('click', startExamen);
  document.getElementById('btn-exit-examen').addEventListener('click', finishExamen);

  // Close modals on backdrop click
  document.querySelectorAll('.modal-backdrop').forEach(backdrop => {
    backdrop.addEventListener('click', () => {
      backdrop.closest('.modal').classList.add('hidden');
    });
  });

  // Update script when date changes
  document.getElementById('last-confession-date').addEventListener('change', () => {
    saveLastConfession(new Date(document.getElementById('last-confession-date').value).toISOString());
    if (!document.getElementById('script-modal').classList.contains('hidden')) {
      generateScript();
    }
  });
}

function bindSinEvents() {
  // Info buttons
  document.querySelectorAll('.btn-info').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const sinId = btn.dataset.sinId;
      showReferencePopup(sinId);
    });
  });

  // Count buttons
  document.querySelectorAll('.count-btn').forEach(btn => {
    btn.addEventListener('click', async (e) => {
      e.stopPropagation();
      const sinId = btn.dataset.sinId;
      const action = btn.dataset.action;

      if (!entries[sinId]) {
        entries[sinId] = { count: 0, comments: '', confessed: false, dateAdded: new Date().toISOString(), dateConfessed: null };
      }

      if (action === 'increment') {
        entries[sinId].count++;
        entries[sinId].confessed = false;
        entries[sinId].dateConfessed = null;
        if (!entries[sinId].dateAdded) entries[sinId].dateAdded = new Date().toISOString();
      } else if (action === 'decrement') {
        entries[sinId].count = Math.max(0, entries[sinId].count - 1);
        if (entries[sinId].count === 0) {
          entries[sinId].comments = '';
          entries[sinId].confessed = false;
          entries[sinId].dateConfessed = null;
        }
      }

      await saveEntries(entries);
      renderCommandments(true);
      updateStats();
    });
  });

  // Comment inputs
  document.querySelectorAll('.sin-comment-input').forEach(input => {
    input.addEventListener('change', async () => {
      const sinId = input.dataset.sinId;
      if (entries[sinId]) {
        entries[sinId].comments = input.value;
        await saveEntries(entries);
      }
    });
  });

  // Individual confess buttons
  document.querySelectorAll('.btn-confess').forEach(btn => {
    btn.addEventListener('click', async (e) => {
      e.stopPropagation();
      const sinId = btn.dataset.sinId;
      if (entries[sinId]) {
        entries[sinId].confessed = !entries[sinId].confessed;
        entries[sinId].dateConfessed = entries[sinId].confessed ? new Date().toISOString() : null;
        await saveEntries(entries);
        renderCommandments(true);
        updateStats();
      }
    });
  });
}

// ============================================================
// Stats
// ============================================================
function updateStats() {
  let mortalCount = 0;
  let venialCount = 0;
  let confessedCount = 0;

  for (const cmd of SIN_DATABASE) {
    for (const sin of cmd.sins) {
      const entry = entries[sin.id];
      if (entry && entry.count > 0) {
        if (entry.confessed) {
          confessedCount++;
        } else if (sin.severity === 'mortal') {
          mortalCount++;
        } else {
          venialCount++;
        }
      }
    }
  }

  document.getElementById('stats-mortal').textContent = `${mortalCount} Mortal`;
  document.getElementById('stats-venial').textContent = `${venialCount} Venial`;
  document.getElementById('stats-confessed').textContent = `${confessedCount} Confessed`;
}

// ============================================================
// Confession Script
// ============================================================
function openScriptModal() {
  document.getElementById('script-modal').classList.remove('hidden');
  generateScript();
}

function closeScriptModal() {
  document.getElementById('script-modal').classList.add('hidden');
}

function generateScript() {
  const output = document.getElementById('script-output');
  const lastDate = document.getElementById('last-confession-date').value;

  let timeSince = '___';
  if (lastDate) {
    const last = new Date(lastDate);
    const now = new Date();
    const diffDays = Math.floor((now - last) / (1000 * 60 * 60 * 24));
    if (diffDays < 7) {
      timeSince = `${diffDays} day${diffDays !== 1 ? 's' : ''}`;
    } else if (diffDays < 30) {
      const weeks = Math.floor(diffDays / 7);
      timeSince = `${weeks} week${weeks !== 1 ? 's' : ''}`;
    } else {
      const months = Math.floor(diffDays / 30);
      timeSince = `${months} month${months !== 1 ? 's' : ''}`;
    }
  }

  const mortalSins = [];
  const venialSins = [];

  for (const cmd of SIN_DATABASE) {
    for (const sin of cmd.sins) {
      const entry = entries[sin.id];
      if (entry && entry.count > 0 && !entry.confessed) {
        const item = {
          name: sin.name,
          severity: sin.severity,
          count: entry.count,
          comments: entry.comments || '',
          commandment: cmd.number
        };
        if (sin.severity === 'mortal') {
          mortalSins.push(item);
        } else {
          venialSins.push(item);
        }
      }
    }
  }

  if (mortalSins.length === 0 && venialSins.length === 0) {
    output.innerHTML = '<p style="text-align:center; color: var(--confessed-green); font-style: italic; padding: 20px;">No unconfessed sins recorded. Your conscience is clear, or you have not yet begun your examination.</p>';
    return;
  }

  let html = '';

  // Opening
  html += `<div class="script-section-header">Make the Sign of the Cross</div>\n`;
  html += `<p class="script-rubric">Priest: In the name of the Father, and of the Son, and of the Holy Spirit. Amen.</p>\n`;
  html += `<p class="script-rubric">Priest: May God, who has enlightened every heart, help you to know your sins and trust in His mercy.</p>\n`;
  html += `<p><strong>You:</strong> Amen.</p>\n`;

  html += `<div class="script-divider"></div>\n`;

  // Confession of sins
  html += `<div class="script-section-header">Confess Your Sins</div>\n`;
  html += `<p><strong>You:</strong> Bless me, Father, for I have sinned. It has been <strong>${timeSince}</strong> since my last confession. These are my sins:</p>\n`;

  if (mortalSins.length > 0) {
    html += `<div class="script-subsection">Mortal Sins:</div>\n`;
    for (const sin of mortalSins) {
      html += `<div class="script-sin-line">`;
      html += `<span class="mortal-marker">&#9679;</span> `;
      html += `<strong>${sin.name}</strong>`;
      html += ` &mdash; ${sin.count} time${sin.count !== 1 ? 's' : ''}`;
      if (sin.comments) {
        html += ` <em>(${sin.comments})</em>`;
      }
      html += `</div>\n`;
    }
  }

  if (venialSins.length > 0) {
    html += `<div class="script-subsection">Venial Sins:</div>\n`;
    for (const sin of venialSins) {
      html += `<div class="script-sin-line">`;
      html += `<span class="venial-marker">&#9675;</span> `;
      html += `<strong>${sin.name}</strong>`;
      html += ` &mdash; ${sin.count} time${sin.count !== 1 ? 's' : ''}`;
      if (sin.comments) {
        html += ` <em>(${sin.comments})</em>`;
      }
      html += `</div>\n`;
    }
  }

  html += `<p style="margin-top: 12px;"><strong>You:</strong> For these and all my sins, I am truly sorry.</p>\n`;

  html += `<div class="script-divider"></div>\n`;

  // Counsel and penance
  html += `<div class="script-section-header">Counsel &amp; Penance</div>\n`;
  html += `<p class="script-rubric">The priest may offer spiritual counsel and will assign a penance.</p>\n`;

  html += `<div class="script-divider"></div>\n`;

  // Act of Contrition (randomly selected)
  const aoc = randomPrayer('actOfContrition');
  html += `<div class="script-section-header">Act of Contrition</div>\n`;
  html += `<p class="script-rubric">The priest will ask you to make an Act of Contrition:</p>\n`;
  html += `<p class="script-rubric" style="font-size: 0.8rem;"><em>${aoc.title}</em></p>\n`;
  html += `<blockquote class="script-prayer">${aoc.text}</blockquote>\n`;

  html += `<div class="script-divider"></div>\n`;

  // Absolution
  html += `<div class="script-section-header">Absolution</div>\n`;
  html += `<p class="script-rubric">The priest will extend his hands and pray the prayer of absolution:</p>\n`;
  html += `<p class="script-rubric"><em>God, the Father of mercies, through the death and resurrection of His Son has reconciled the world to Himself and sent the Holy Spirit among us for the forgiveness of sins; through the ministry of the Church may God give you pardon and peace, and I absolve you from your sins in the name of the Father, and of the Son, and of the Holy Spirit.</em></p>\n`;
  html += `<p><strong>You:</strong> Amen.</p>\n`;

  html += `<div class="script-divider"></div>\n`;

  // Dismissal
  html += `<div class="script-section-header">Dismissal</div>\n`;
  html += `<p class="script-rubric">Priest: The Lord has freed you from your sins. Go in peace.</p>\n`;
  html += `<p><strong>You:</strong> Thanks be to God.</p>\n`;
  html += `<p class="script-rubric" style="margin-top: 8px;"><em>Remember to complete your assigned penance as soon as possible.</em></p>\n`;

  output.innerHTML = html;
}

function copyScript() {
  const output = document.getElementById('script-output');
  const text = output.innerText;
  navigator.clipboard.writeText(text).then(() => {
    const btn = document.getElementById('btn-copy-script');
    const orig = btn.textContent;
    btn.textContent = 'Copied!';
    setTimeout(() => { btn.textContent = orig; }, 1500);
  });
}

// ============================================================
// Reference Popup
// ============================================================
// Pre-fetched references loaded at startup
let REFERENCES = {};

async function loadReferences() {
  try {
    const resp = await fetch('references.json');
    REFERENCES = await resp.json();
  } catch (e) {
    console.error('Failed to load references.json:', e);
  }
}

function findSinById(sinId) {
  for (const cmd of SIN_DATABASE) {
    for (const sin of cmd.sins) {
      if (sin.id === sinId) return sin;
    }
  }
  return null;
}

function showReferencePopup(sinId) {
  const sin = findSinById(sinId);
  if (!sin || !sin.refs || !sin.refs.length) return;

  const popup = document.getElementById('ref-popup');
  const overlay = document.getElementById('ref-overlay');
  const title = document.getElementById('ref-popup-title');
  const body = document.getElementById('ref-popup-body');

  title.textContent = sin.name;

  const html = sin.refs.map(ref => {
    const key = `${ref.type}:${ref.id}`;
    const data = REFERENCES[key];

    if (!data || data.error) {
      return `<div class="ref-entry ref-error"><strong>${ref.label}</strong><p>Reference not available.</p></div>`;
    }

    if (ref.type === 'scripture') {
      return `<div class="ref-entry ref-scripture">
        <div class="ref-label">&#128214; ${ref.label} <span class="ref-translation">(${data.translation || 'Douay-Rheims'})</span></div>
        <blockquote class="ref-text">${data.text}</blockquote>
      </div>`;
    } else {
      return `<div class="ref-entry ref-ccc">
        <div class="ref-label">&#9769; ${ref.label} <span class="ref-translation">(Catechism of the Catholic Church)</span></div>
        <blockquote class="ref-text">${data.text}</blockquote>
      </div>`;
    }
  }).join('');

  body.innerHTML = html;
  popup.classList.remove('hidden');
  overlay.classList.remove('hidden');

  document.getElementById('btn-close-ref').onclick = closeRefPopup;
  overlay.onclick = closeRefPopup;
}

function closeRefPopup() {
  document.getElementById('ref-popup').classList.add('hidden');
  document.getElementById('ref-overlay').classList.add('hidden');
}

async function markAllConfessed() {
  const updatedEntries = await markAllConfessedData();
  entries = updatedEntries;

  const dateInput = document.getElementById('last-confession-date');
  dateInput.value = new Date().toISOString().split('T')[0];

  renderCommandments(true);
  updateStats();
  closeScriptModal();
}
