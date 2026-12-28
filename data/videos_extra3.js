// Присланные ссылки и ролики тех же авторов. Каждая ссылка проверена при добавлении.
window.VIDEOS.push(...[
["4Mfai39K-Kk", "C1", "A day in my life (trader edition)", "Nii"],
["gctAe3Ih3jQ", "C1", "Bought my 4th dream car at 22", "gav"],
["N0hWQVyxQgE", "C1", "New Age, Same Hunger", "Damii Onakoya"],
["C7S-_CmVawM", "C1", "How to print money in Q4 with AI dropshipping", "Romas Ecom"],
["Sa6l2T4nJj8", "C1", "the part of building a business nobody talks about", "gav"],
["WbzhPY_jyYo", "C1", "i took all of my employees on vacation!", "gav"],
["oA5_TlkY7dw", "C1", "spent $132,567 in tokyo, japan!", "gav"],
["kRlxAPPh3yI", "C1", "Your Image is your Currency.", "Damii Onakoya"],
["cNStuyq99dA", "C1", "The Legacy Runs Deep.", "Damii Onakoya"],
["xUmrs43kcFI", "C1", "Business is Business.", "Damii Onakoya"],
["JQTqVFidZZU", "C1", "Don’t Lose Your Spark.", "Damii Onakoya"],
["gn_KxIvRnVE", "C1", "A Curious Man is Dangerous.", "Damii Onakoya"],
["gJEv1pDDMtk", "C1", "Becoming a More Polished Man", "Damii Onakoya"],
["o_iAW7nLRb4", "C1", "The Industry Can't Strip My Light", "Damii Onakoya"],
["Qfi7qU1Td4c", "C1", "Big City, Big Dreams", "Damii Onakoya"],
["ML0VhBxhBOs", "C1", "Craving Peace.", "Damii Onakoya"],
["nhnXtOUTM9E", "C1", "Self Aware.", "Damii Onakoya"],
["F55Y_2nnh4M", "C1", "Life is Art", "Damii Onakoya"],
["xVVnEDRHdjA", "C1", "A Month of Execution.", "Damii Onakoya"],
["sqyAFxgEwVQ", "C1", "Crew Work", "Damii Onakoya"],
["-UKpyoQp5e4", "C1", "God Kept This Mission Alive", "Damii Onakoya"],
["2ry41J7d7z8", "C1", "My Spirit is Free..", "Damii Onakoya"],
["wvCjH0bjLqg", "C1", "Keep Dreaming", "Damii Onakoya"],
["xfdA2F_9ISk", "C1", "Back To the Basics.", "Damii Onakoya"],
["UrYC3IsXZIE", "C1", "Simply Push Through.", "Damii Onakoya"],
["JWEwPHrstVI", "C1", "Progress Over Perfection.", "Damii Onakoya"],
["gmkTbA5LwYo", "C1", "Only Legends Break Molds.", "Damii Onakoya"],
["RMJG85gwyTQ", "C1", "how i made $500k PROFIT in 11 months with AI dropshipping (full…", "Romas Ecom"],
["ScF0pi6FSLQ", "C1", "how to literally print money while you sleep with AI dropshipping…", "Romas Ecom"],
["6U_bQdE0ehM", "C1", "the ENTIRE google ads algorithm explained in 24 mins", "Romas Ecom"],
["j_bAPw0kN6w", "C1", "how i made $260k/mo dropshipping products nobody talks about (store…", "Romas Ecom"],
["jVT5ibQh2bc", "C1", "how to ACTUALLY go from zero to $1k per day dropshipping (copy me)", "Romas Ecom"],
["38_lbaq9s-Q", "C1", "how i made $80,000 in 7 DAYS dropshipping (case study + product…", "Romas Ecom"],
["m1WVgQ7Xkqw", "C1", "how my store made $1.1M dropshipping on autopilot (full case study)", "Romas Ecom"],
["o8xofw0jV0A", "C1", "how i made $256k in 30 days dropshipping (case study + product reveal)", "Romas Ecom"]
].map(([id, level, title, channel]) => ({ id, level, title, channel })));
// присланные по ссылкам показываются первыми
["4Mfai39K-Kk", "gctAe3Ih3jQ", "N0hWQVyxQgE", "C7S-_CmVawM"].reverse().forEach(id => {
  const i = VIDEOS.findIndex(v => v.id === id);
  if (i >= 0) VIDEOS.unshift(...VIDEOS.splice(i, 1));
});
window.VIDEOS.push(...[
["02k-12z1jc8", "C1", "I'm Only 21 Once, So I'm Doing Everything", "Omari"],
["2vA0O6CbGHk", "C1", "6 Minutes of Being 21 in New York City", "Omari"],
["Wvx2xSCzn0Y", "C1", "becoming who i want to be in nyc..", "Omari"],
["dK3RZNBTz-8", "C1", "21 in NYC… Life Is Getting Unreal.", "Omari"],
["OSz6BmtFTSA", "C1", "Building My Life in NYC at 21...", "Omari"],
["WOwjo2EDAUo", "C1", "72 Hours in NYC...", "Omari"],
["pixJn7d435o", "C1", "1 Year Changed My Life...(My Testimony)", "Omari"]
].map(([id, level, title, channel]) => ({ id, level, title, channel })));
{ const i = VIDEOS.findIndex(v => v.id === "02k-12z1jc8"); VIDEOS.unshift(...VIDEOS.splice(i, 1)); }
window.VIDEOS.push(...[
["dJ_BWYlPx7E", "C1", "Marlon's Complete Guide On How To Glow Up in 2026", "lonelydesires"],
["VS7F1E7wlPs", "C1", "Burberry Invited Me To Their Biggest Fashion Show", "Marlon Lundgren Garcia"],
["yNJlqNqawoc", "C1", "Trying The Most VIRAL Food In Japan!", "Marlon Lundgren Garcia"],
["RGusF1FcNdQ", "C1", "48 Hours In Japan With CORE!", "Marlon Lundgren Garcia"],
["pltql0rHrcw", "C1", "MY CUSTOM 1 OF 1 $250,000 MERCEDES AMG 63S!", "Marlon Lundgren Garcia"],
["PhdPCdARgao", "C1", "I Ran A Marathon Untrained!", "Marlon Lundgren Garcia"],
["C_y88O4VTsc", "C1", "I Built My DREAM Room", "Marlon Lundgren Garcia"],
["BJWRkHj2etU", "C1", "I Walked For Kai Cenat’s New Brand VIVET", "Marlon Lundgren Garcia"],
["8Q906cverYo", "C1", "A Day In The Life As A Nike “Athlete”!", "Marlon Lundgren Garcia"],
["q7FufA7rLsQ", "C1", "I Tried The Oldest Vs Newest Gym In Greece!", "Marlon Lundgren Garcia"],
["-mXf39R6wKI", "C1", "I Tried Germany’s BIGGEST Celebrities Favorite Foods!", "Marlon Lundgren Garcia"],
["zLTVad-v9tc", "C1", "I Ran 10 Miles With The Worlds Best Athlete Arda Saatci!", "Marlon Lundgren Garcia"],
["c85irXQ2BtM", "C1", "My Journey To Sidemen Charity Match", "Marlon Lundgren Garcia"],
["6Is2t8BqqVw", "C1", "I Trained With A Chelsea Football Player!", "Marlon Lundgren Garcia"],
["wj8dZhKTATs", "C1", "UFC INVITED ME TO", "Marlon Lundgren Garcia"],
["yHlZ8ra8nMs", "C1", "The Aftermath Of The Most Dangerous Gym In The World", "Marlon Lundgren Garcia"]
].map(([id, level, title, channel]) => ({ id, level, title, channel })));
["VS7F1E7wlPs","dJ_BWYlPx7E"].forEach(id => { const i = VIDEOS.findIndex(v => v.id === id); if (i >= 0) VIDEOS.unshift(...VIDEOS.splice(i, 1)); });
window.VIDEOS.push(...[
["Y79Gs2-h7XY", "C1", "POV: My First Trip to Dubai at 22 Making $100K/m", "Zak Burgers"],
["V_GPbXcxfLk", "C1", "Realistic Day of A Multi-Millionaire In The South of France", "Julian Petroulas"],
["qovWX2N03_Q", "C1", "I’m Making $100K a Month at 22. Here’s What I Learned", "Zak Burgers"],
["e5Ng-YMkk3U", "C1", "Nobody Tells You This About Your First $10K Month", "Zak Burgers"],
["m6KvT55KWwM", "C1", "POV: My First Business Trip to the US at 22 Making $100K/Month", "Zak Burgers"],
["XxkKhigylbg", "C1", "I Built a 7-Figure Agency at 22 - Here’s What My Life Looks Like", "Zak Burgers"],
["y4HInCn1ijY", "C1", "How to Improve Your Ecom Store's Trustpilot Score", "Zak Burgers"],
["TrnzSTGivLQ", "C1", "pov: you are 7fig business owner recharging in your grandma's village", "Zak Burgers"],
["8jZ0KkhgmjQ", "C1", "The Most Valuable Ecom Email Marketing Training You'll Ever Watch", "Zak Burgers"],
["OPxwWe1uyWE", "C1", "How To UnF*ck Your Ecom Store's Margins With Email Marketing", "Zak Burgers"],
["vToqhDWWNWw", "C1", "Why Your Ecom Customers Never Buy Again (And How to Fix It)", "Zak Burgers"],
["_xgJOQL9VOo", "C1", "How to Design High Converting Ecom Emails in Figma (Step by Step)", "Zak Burgers"],
["LG2ae84RZDM", "C1", "How to Upload Your Email Designs From Figma to Klaviyo (Step by Step)", "Zak Burgers"],
["mXzO3wo0fTU", "C1", "How to Create a High Converting Pop up Form for Your Ecom Brand (Full ", "Zak Burgers"],
["Lnr5-GaoShM", "C1", "How I Went From Being Lost and Broke to Working With Daniel Dalen (My ", "Zak Burgers"],
["OrSrlq_RI7s", "C1", "This is How We Scale Subscription Based Product Ecom Brands to $1M+", "Zak Burgers"],
["fFgQjlwuRIQ", "C1", "How to Prevent Shopify Payout Bans for Your Ecom Brand Using Email", "Zak Burgers"],
["krZ9Uz6T5nQ", "C1", "Email Campaigns are Boring As F*ck, But They Print me $200K/mo", "Zak Burgers"],
["Yz3j0d3z_10", "C1", "I Get 60%+ Open Rates - Give Me 6 Minutes And You Will Too", "Zak Burgers"],
["zpPhj8B3M1g", "C1", "The New R3tarded Way To Do Email Marketing in 2026", "Zak Burgers"],
["lMuwsE6xbRM", "C1", "you are not where you want to be", "Zak Burgers"],
["S2GavOLVdXY", "C1", "Taking a Private Jet to Meet Drake", "Julian Petroulas"],
["-afydJJ_z4A", "C1", "24h In The Life of a Multi-Millionaire (Singapore)", "Julian Petroulas"],
["ELGzePFU6x8", "C1", "How A Multi-Millionaire Travels To Singapore", "Julian Petroulas"],
["ezjNnhZ3gfI", "C1", "Day In The Life of a Millionaire in The Middle East", "Julian Petroulas"]
].map(([id, level, title, channel]) => ({ id, level, title, channel })));
["V_GPbXcxfLk","Y79Gs2-h7XY"].forEach(id => { const i = VIDEOS.findIndex(v => v.id === id); if (i >= 0) VIDEOS.unshift(...VIDEOS.splice(i, 1)); });
window.VIDEOS.unshift({ id: "OdCoRGyqnVs", level: "C1", title: "POV: it's 3am in Dubai and you're craving McDonalds", channel: "ItsDanielFx" });
window.VIDEOS.unshift({ id: "HlGOW-jfXUo", level: "C1", title: "POV: The Life You Imagined Is Finally Real", channel: "Azarel Cobos" });
window.VIDEOS.push(...[
["FhKJ1NZQYKU", "C1", "You’re Capable of So Much More Than You Think", "Azarel Cobos"],
["FndgipS4ffI", "C1", "pov: a Weekend In Dubai After Getting Rich", "Azarel Cobos"],
["CqZcYZ3QuKs", "C1", "Arm Day & Advice You Need To Hear", "Azarel Cobos"],
["NyY10K_oUOw", "C1", "pov: a Weekend In Dubai After Getting Rich", "Azarel Cobos"],
["1FL_523Ncbc", "C1", "pov: Halloween In Dubai After Getting Rich", "Azarel Cobos"],
["TWEMF6fX7j8", "C1", "Your Life Won’t Change Until You Change This", "Azarel Cobos"],
["dRLF4N0DJBk", "C1", "This Is What Summer Is Supposed To Feel Like", "Azarel Cobos"],
["7_Ay5Uj2IlA", "C1", "What a $100,000 Weekend in Mykonos Looks Like", "Azarel Cobos"],
["eMZDs2AP5wU", "C1", "I Didn’t Expect Italy to Be Like This", "Azarel Cobos"],
["PdX2mWZ43vg", "C1", "How The Law of Attraction Actually Made Me Rich", "Azarel Cobos"],
["V5nIRynzjD0", "C1", "How By Simply Believing In My Self Got Me Rich", "Azarel Cobos"],
["qr4SH5HvnwI", "C1", "This Is Why I Came to Europe", "Azarel Cobos"]
].map(([id, level, title, channel]) => ({ id, level, title, channel })));
