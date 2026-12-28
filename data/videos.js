// Видео по уровням: от мультиков к настоящей бизнес-речи. id — код ролика YouTube.
// words — сколько слов написать о просмотренном.
window.VIDEO_LEVELS = [
  { id:"A1", title:"Мультики и первые деньги", art:"🐷", words:8,  tip:"Смотри 5 минут. Лови отдельные слова." },
  { id:"A2", title:"Саморазвитие простыми словами", art:"🐶", words:15, tip:"Смотри серию. Пойми, что произошло." },
  { id:"B1", title:"Привычки и саморазвитие", art:"🎧", words:30, tip:"Включи английские субтитры." },
  { id:"B2", title:"Саморазвитие и TED", art:"🎤", words:45, tip:"Саморазвитие. Сначала без субтитров, потом с ними." },
  { id:"C1", title:"Твои: бизнес и AI", art:"🚀", words:60, tip:"Быстрая живая речь. Смотри кусками по 3–5 минут." }
];

window.VIDEOS = [
  ["9K3AQ6WgjaE","A1","Let's Do The Laundry, Peppa","Peppa Pig"],
  ["-woL98f2Khc","A1","Visiting The Great Barrier Reef!","Peppa Pig"],
  ["XfDyf5T4sxs","A1","In The Future","Peppa Pig"],
  ["WR9_nsLyaEY","A1","Let's Learn English: Welcome!","VOA Learning English"],
  ["aSIQVzqnoCw","A2","The Big Vet Rescue!","Peppa Pig"],
  ["61fSXCbzF1M","A2","Bluey: full episodes","Bluey"],
  ["aP-qKaig84M","A2","Bluey: seasons 1–3","Bluey"],
  ["9DXq7SRkD54","B1","6 Minute English: Business & Work","BBC Learning English"],
  ["m9LyXOBmQvo","B1","6 Minute English: Business & Work 2","BBC Learning English"],
  ["iNRqZNXsB8k","B1","Building rapport with others","BBC Learning English"],
  ["eHJnEHyyN1Y","B2","6 Tips on Being a Successful Entrepreneur","TED"],
  ["DdlTvyQl5ws","B2","Yes, You Can Be an Entrepreneur Too","TED"],
  ["Z1-LPzMpElU","B2","How to Build a Startup Company from the Heart","TEDx Talks"],
  ["ybZp0Fi-Hws","B2","Life Crisis? Start a Business","TEDx Talks"],
  ["8dObzEQeJRM","C1","Create Viral UGC Videos on Autopilot","Massimo Seq"],
  ["_oGCq22oSG8","C1","The Best AI Business To Start At Night","Jordan Welch"],
  ["fImRoihJLNc","C1","Easiest Way To Start AI Dropshipping","Mikey Again"],
  ["HtBK_JQBQ4A","C1","How I'd Start Shopify Dropshipping with $0","Ac Hampton"],
  ["vOBKA8n15vg","C1","How To Make $10,000/Month With Higgsfield","Iman Gadzhi"],
  ["fl3yT0d3TXY","C1","Claude Code Workflow For AI Organic Dropshipping","Mani"],
  ["e7UyHqqS8gI","C1","Jet Shopping w/ $20,000,000 Budget","Iman Gadzhi Unscripted"],
  ["svOKoo3CY0c","C1","I Finally Bought a $3,200,000 Private Jet","fxalexg"],
  ["lweoM_2y29U","C1","Meet The 24 Year Old That Makes $300,000/Day","Jordan Welch"],
  ["ehTNe1qVBn8","C1","How Freelance Brand Scaling Made Me A Millionaire","roasbrez"],
  ["Dw43BROthew","C1","A glimpse in my life making 300k/month","Brez"],
  ["srAVxzWyhzI","C1","I Bought My Dream Car at 19","Ryan Mikols"]
].map(([id, level, title, channel]) => ({ id, level, title, channel }));
