const dataSet = {};
const dataSetVersion = "tierlist"; 
dataSet[dataSetVersion] = {};

const CLASS_FILTER_KEYS = ["def", "supp", "heal", "dbf", "atk", "tec", "spd", "dest"];
const RARITY_FILTER_KEYS = ["p", "e", "ph", "r", "ex", "u", "b", "a", "g", "y"];

dataSet[dataSetVersion].options = [
  { name: "Filter Pure Fes", key: "p", tooltip: "Check this to remove Pure Fes Characters" },
  { name: "Filter Epics", key: "e", tooltip: "Check this to remove Epic Characters" },
  { name: "Filter Relics & Genics", key: "r", tooltip: "Check this to remove Relic and Genic Characters." },
  { name: "Filter Phantasm Fes", key: "ph", tooltip: "Check this to remove Phantasm Fes Characters." },
  { name: "Filter ExFes", key: "ex", tooltip: "Check this to remove Extended Fes Characters." },
  { name: "Filter Battle Pass Characters", key: "b", tooltip: "Check this to remove Battle Pass Characters." },
  { name: "Filter Ultra Fes", key: "u", tooltip: "Check this to Sfes/Ufes Characters" },
  { name: "Filter Fes", key: "a", tooltip: "Check this to remove A-Fes Characters." },
  { name: "Filter General Characters", key: "g", tooltip: "Check this to remove characters from the General pool (L1s)." },
  { name: "Filter Yukkuris", key: "y", tooltip: "Check this to remove Yukkuris." },
  { name: "Filter Atk Units", key: "atk", tooltip: "Check this to remove Atk Units." },
  { name: "Filter Def Units", key: "def", tooltip: "Check this to remove Def Units." },
  { name: "Filter Spd Units", key: "spd", tooltip: "Check this to remove Spd Units." },
  { name: "Filter Heal Units", key: "heal", tooltip: "Check this to remove Heal Units." },
  { name: "Filter Supp Units", key: "supp", tooltip: "Check this to remove Support Units." },
  { name: "Filter Dbf Units", key: "dbf", tooltip: "Check this to remove Debuff Units." },
  { name: "Filter Dest Units", key: "dest", tooltip: "Check this to remove Dest Units." },
  { name: "Filter Tec Units", key: "tec", tooltip: "Check this to remove Tec Units." }
];

dataSet[dataSetVersion].characterData = [
  { name: "L1 Reimu", img: "l1 reimu.webp", tier: "Dummy", opts: { g: true, def: true } },
  
  // start of EX
  { 
    name: "D8 Alice", 
    img: "d8 alice.webp", 
    tier: "PH", 
    opts: { p: true, tec: true },
    explanation: {
      pros: [
        "Obscenely high damage everywhere best aoe spellcard in the game best g3 damage in the game with great wide killers literally what do you want me to say",
        "Extremely great buffs literally has every yin buff in the game leading to perfect synergy with basically every yin unit while also reducing enemy barriers by 3 for 3 turns so they're always full broken basically with her p0 anom breaks",
        "Simply has great utility in basically all aspects therefore with negative p issues and good acc "
      ],
      cons: [
        "is $300"
      ],
      mixed: [
        "Innate AoE buffs are kinda lackluster and she kinda wants more yin atk there. She is basically 1 yin atk away from killing everything at all times but this is obviously an easy fix",
        "Nerfs the party so she doesn't pair as well with mv kasen / mv patchouli (genuinely who cares)",
        "Doesn't have agi anomalies so if for whatever reason you can't use her for damage she can have trouble outspeeding other units (genuinely who cares)"
      ],
      extra: [
        "TLDR she solos everything that doesn't go out of its way to nerf her into the ground"
      ],
      dates: [
        "Last updated 29/9/2026"
      ]
    }
  },
  { 
    name: "L0o Satori", 
    img: "lo satori.webp", 
    tier: "PH", 
    opts: { p: true, dbf: true },
    explanation: {
      pros: [
        "+ Scintillating Party Damage Amplification between her broken Permanent Defense Down, Domain Expansion Skill, and Superb Breaking that makes everyone's numbers quickly multiply by the dozen thanks to the way they interact with each other.",
        "+ Hilariously strong damage across the board complemented not just by amazing killer range (and her Crit Mods) but also by her amazing AoE and Anomaly buffs",
        "+ Even outside of her amazing breaks, her utility is essentially unparalleled between her basically giving the party negative P buffs letting her be free to run pure buffing cards like Ice Sword to make everyone's innate buffs even stronger."
      ],
      boons: [
        "Infinite self barriers makes her invulnerable vs. any 1 enemy"
      ],
      cons: [
        "- Party support outside aoe is literally 0 (be honest when is this an issue if you use one aoe per gauge)"
      ],
      nitpick: [
        "? Skill set up for perma def down is weird, you either ignore her second skill on inflict until g2 or you full send everything and lose out on the second gauge of breaks",
        "? Unlike the other top tiers in this tier, she doesnt buff everyone, a lot of her power is for yang units only"
      ],
      extra: [
        "her actual use will largely be as a l0g gengetsu but in just yang comps, which works quite well. In general she will run out of things to complain about lol? How funny",
        "Solos 5 ele ex (infinite barrier lmao)"
      ]
    }
  },
  { 
    name: "A16æ Okina", 
    img: "a16ae okina.webp", 
    tier: "PH", 
    opts: { tec: true, ph: true },
    explanation: {
      pros: [
        "Insane practical damage boosted by 50% Damage to Res, Atk Anoms with 7/7 Early Breaks makes this unit effectively a Yang Froyo with an amazing skillset that allows her to retain gimmick for her gauge 3.",
        "Agility is in a good range for both supporting units as a Gengbot (especially since her targets are Yang Hard units) and to function as a nuker with a higher agi supporter"
      ],
      mixed: [
        "Fitting a gengbot role herself is hard for her due to lack of additional agi and the overall low buffs outside of Yang Hard but as a damage unit this doesnt ever matter and it moreso benefits her usage of atk anoms much more."
      ],
      cons: [
        "Has precisely zero acc in her kit which doesnt affect her breaker role as she has sure-hit but it sure as hell hurts her damage role lol",
        "Damage is cleanly cleaved into three thanks to being dual scaling where she has next to no scaling buffs for last gauge which can make her lw damage end up mid despite the atrociously high calc number kinda like smiko"
      ]
    }
  },
  { 
    name: "Ce1# Sakuya", 
    img: "ce1# sakuya.webp", 
    tier: "PH", 
    opts: { dbf: true, e: true },
    explanation: {
      pros: [
        "Broken supportive gimmick - perma 3 yang def down with good res damage potential makes her universally powerful for basically any good yang unit",
        "Has accuracy to back her up with actually hitting things (mentioned because NN fucking hates nysen)",
        "Literally similar utility to nysen and better support matchup to back her up"
      ],
      mixed: [
        "No party sp and her aoe killer range is deceivingly high (parapres) so she's more or less in a supportive role (which will be explained in a bit)."
      ],
      cons: [
        "Her most immediate problem is that she's a mono blind unit in the game of ZERO yang blind units compatible for her, so her ability to support weaker units is basically nonexistent. Supporting her is kind of an issue since her blind inflict is also paired with her perma def down. For her supportive role, this isn't a problem for stronger instant break units that do not care about said restrictions like PH Okina, C3 Yuyuko. Not as much of an issue if more good yang blinds appear but I won't count on it. ",
        "Her agi is actually slow for supporting any modern high agility/slicing units which would require her self fast to outspeed them which would impede on her other gimmicks that makes her especially stand out and her overall buffs are still pretty low so she still needs someone to self sustain their buffs (but not as much glaringly immediate as nysen). This isn't a problem if she hits anti however, so all is good, just make her a nuker whenever possible since it's a more comfortable role."
      ],
      extra: [
        "Note: This unit is SO overtuned it's boring kit design. If you noticed with the amount of mentions in this, she copied everything from nysen's kit and removed most of the flaws and that's just very lazy. However her and nysen makes up to -11 yang def down per turn which is very funny so we're forgiving her (this is bias from a specific person)"
      ],
      dates: [
        "Last updated 1/1/2027"
      ]
    }
  },
  { 
    name: "L0r Byakuren", 
    img: "l0r byakuren.webp", 
    tier: "EX", 
    opts: { p: true, def: true },
    explanation: {
      pros: [
        "John damage with 60% dmg to eff + res, atk anom, insane sk3 scale, self sufficient buffs all round and wide range of anti, aoe def down bis that makes her usable everywhere",
        "Insane acc replenishment girl is NOT missing 😭, also good sp which basically makes any 4 para breakers usable for her "
      ],
      boons: [
        "7/4 break albeit really slow + no good overflow so this is more situational for supporting yang hard units who are notoriously slower anyways"
      ],
      mixed: [
        "She doesn't actually provide the atk anom herself so she will need support still",
        "Reliance on a yang gengbot is somewhat high"
      ],
      dates: [
        "Last updated 30/10/2026"
      ]
    }
  },
  { 
    name: "C3>> Toyohime", 
    img: "c3 toyohime.webp", 
    tier: "EX", 
    opts: { e: true, tec: true },
    explanation: {
      pros: [
        "Extreme amounts of breaks, anoms broken, and high speed+agi anoms to compliment all while having negative p requirements for such roles",
        "Due to the above, her ability to adapt to stages is incredibly high as she can utilize any card to compliment her above average buffs. Giving her perfect coverage when used as the driver in comps",
        "Despite this immense utility, she makes no other sacrifices, boasting great killer and great damage. The combination of having amazing util and amazing damage means she really only needs a supportive anchor in cases where shes driven"
      ],
      boons: [
        "Silly res nuking, sometimes it can be better to buff her last gauge instead of vice versa in case of gimmick hell like acc down"
      ],
      mixed: [
        "Notably lacking true t1 crit. Due to the above pros, she has means to avoid this as a weakness, but it needs to be addressed"
      ],
      nitpick: [
        "Somehow has P issues if you're 3p boosting with her AoE and using a damaging card which can be annoying for some duos",
        "Gimmicks could be better but being this good already with those gimmicks means she only scales that much better with decent teammates (not hard)",
        "Freeze Vulnerable (NOT A BIG DEAL IN PRACTICE)",
        "No anomaly interaction on shots (lol)"
      ],
      extra: [
        "Usage: Like with all these EX++ (outside geng) Characters she can both be the driver and be driven (1/3 and 3/3). Use her in any case as relevant tbh, we are all used to geng clones but #better by now.",
        "Solos 5 ele ex (really lucky coverage)"
      ]
    }
  },
  { 
    name: "Cz1# Marisa", 
    img: "cz2 marisa.webp", 
    tier: "EX", 
    opts: { atk: true, e: true },
    explanation: {
      pros: [
        "Incredible double damage skill forces a lot of comps that shouldnt \"work\"",
        "Great support with a focus on crit in combination with her stored power compliment her other pros",
        "Broken Killer Range, Big Damage. Aoe is basically ekari lw (prerein) thanks to stored power, with all these attributes she is quite obvious in her gameplan (Cheese buffs and damage)"
      ],
      mixed: [
        "Although she has qol issues, such as party freeze, in practice she can brute force any problem in exchange for freedoms in your other units.",
        "Acc is kinda schizo - Lacks Party Acc Buffs"
      ],
      nitpick: [
        "Primary killers on ST are kinda whack (but it doesnt matter much cause of her raw dmg!)",
        "Stored Power lasting only 2 turns which can make t3 nuking ever so slightly suboptimal"
      ],
      cons: [
        "Unlike everyone else in EX++, she doesn't have 7 aoe break—only 6/3. Leading to worse solo performance and more reliance on breakers to do her thing. That said, she has fast overflow, so this isn't actually that big a deal provided you have a breaker of some kind for her."
      ],
      extra: [
        "Has nn bias because nn loves the color red so her secondary killer is bluemu secondary killer but better????",
        "DS Solo Count: IDK a lot"
      ]
    }
  },
  { 
    name: "Ce9# Remilia", 
    img: "ce9# remilia.webp", 
    tier: "EX", 
    opts: { e: true, supp: true },
    explanation: {
      pros: [
        "Yang 7/4 Poison breaker with double self fast, immense amount of party sp, support literally covers everything you want as a slice yang unit (acc/crit atk/yang atk/agi) BY BULK and she also has a conveniently good skill matchup to toggle between 2 gauges as usual.",
        "If that's not enough, NN decides that all of her attacks have good anti (human/youkai/god/servant) with decent res damage for someone who doesn't have dmg to res up. Which means she also works as a nuker when paired with a more specialized supporter breaker for her (Bl4 being the best one)"
      ],
      mixed: [
        "Her breaks aren't exactly early so she cannot do two roles at once",
        "As mentioned, she doesn't have damage to res so her performance as a nuker is more or less not as great as specialized nukers of the same tier due to the reliance in more specialized supporters or other yang gengs in general that we don't have because she is one.",
        "Doesn't really have debuffs in LW and the only thing that separates her from Cs2 is literally just that.",
        "Can't support if they don't have poison inflict in skill lmao."
      ],
      extra: [
        "Note: Guys what's wrong with these 2 New years, they're literally just upgraded versions of the last New Years, these are lazy kit designs. But overall, she does have the gengbot job for yang (finally) and surely she can help the stupid yang poison to work now with her fucking perfect supportive kit."
      ],
      dates: [
        "Last updated 1/1/2027"
      ]
    }
  },
  { 
    name: "Cs2# Satori", 
    img: "cs2 satori.webp", 
    tier: "EX", 
    opts: { e: true, supp: true },
    explanation: {
      pros: [
        "7 breaks 1 turn, with four on spell. In combination with amazing p up for cards and amazing combination of t1 buffs means she can outpace gengetsu in cases",
        "Her card options are amazing especially helped by her over abundance of p up, letting her do every role outside of aoe damage perfectly with not one major gap",
        "One of the best buff cheesers on the last gauge despite not having anom buffing, -4 yin def 45% wood anyone?"
      ],
      cons: [
        "Her aoe damage is lacking in general, with questionable killers and even on killer the base damage is quite low for that role (as we compare aoe damage without t2 buffs since t2 buffs is what keeps aoe spell nuking relevant)"
      ],
      nitpick: [
        "Breaks are Late and locked to 3p",
        "Lacks Acc Between Gauges",
        "For universal notes, while her base damage still isnt high enough to cheese out things at cap (like most of the tier) her buff cheesing for the last gauge is also much better, so she wont run into fraud issues where she just fails a last gauge kill in a duo comp (like nyfishi for example)"
      ],
      extra: [
        "Usage: Look at the first pro listed, she is gengetsu effectively. The main realistic con is that her inflict skill is on her p skill and she needs 3p, but she has enough tools to get around that (p from anoms, another p skill), so while that may break some synergies if it works it will work better than gengetsu, crazy"
      ]
    }
  },
  { 
    name: "L0o Koishi", 
    img: "lo koishi.webp", 
    tier: "EX", 
    opts: { p: true, dest: true },
    explanation: {
      pros: [
        "Obviously High Damage with Great Killers Across the Board",
        "Her raw buffing is noteable, as if she is used to drive someone else the person being driven wont have much issue",
        "High raw breaks (8/5 is quite huge, Geng-tier) combined with fast breaking is generally great and works well with both archetypes she tries to be"
      ],
      cons: [
        "$300 who doesn’t solo everything",
        "Despite the above, the buffs she needs for her own minimum requirements are still lacking, much like logwako, especially due to her lack of accuracy and lack of any practical buffing last gauge outside ability. Due to these reasons she is highly inconsistent at both those roles (1/3 and 3/3) which can lead to her damage quickly frauding out (especially on Gauge 3)",
        "Lacking Innate Debuffs especially doesn't help with her last gauge problem. As her damage is actually below average for modern l0s. Still high, but not high enough to make 3 crit yang atk and def work (if that, she can run into p issues as well)"
      ],
      nitpick: [
        "AoE Spell, while it should be fine for most content, can do a bit less damage than one would expect"
      ],
      extra: [
        "You know, for a unit trying to be many things at once like lootori, she somehow misses? Lootori gets by because her numbers are frankly just higher and she does more with less (big focus on agi and crit help, and def down), in addition has agi anoms for more consistency overall.",
        "noteable pairings:\nif you like running shrine maiden training, use nysen. nysen saves a lot of units with this sorta \"build\" (see: exyuuka) and will basically get around all these issues. NOT FREEZE IMMUNE DO NOT USE LOOTORI WITH HER"
      ]
    }
  },
  { 
    name: "L80 Kasen", 
    img: "kassy.webp", 
    tier: "EX", 
    opts: { r: true, atk: true },
    explanation: {
      pros: [
        "Doubles Party Damage Almost Unconditionally while providing Amazing Party Crit Support in tandem with Good Yin Support from PraeCards making her Support Very Good",
        "High Damage to Res, Fast Overflow, Attack Anomalies and INSANE 100% -4 DEF CARD Basically ensures her damage is consistently great even off killer",
        "Consistently High Party P Utility to Ensure her Stored Power Works"
      ],
      boons: [
        "Super Good Sticks (made for her lol)"
      ],
      mixed: [
        "Bad Accuracy Support/Sustainability Between Gauges",
        "AoE Spellcard's Cap Damage is worse than most other EX tiers making it subject to fraud out more in higher-difficulty content (but this is rare)"
      ],
      cons: [
        "Lacking Strong Killers can lead to her being somewhat shafted in higher difficulty content where she doesn't hit killer, notably in her AoE"
      ],
      nitpick: [
        "ST Doesn't break the anomalies it inflicts",
        "Not Freeze/Para Immune",
        "Doesn't have 7+ breaks on any gauge like the rest of EX (But has overflow and anom infliction on a non major p skill so it can work"
      ],
      extra: [
        "NOTABLE PAIRINGS (Not included in tiering): ??? EVeryone? Esp in conjunction with Gengetsu lol",
        "Solos 4 ele ex"
      ]
    }
  },
  { 
    name: "F1 Marisa", 
    img: "f1 mors.webp", 
    tier: "EX", 
    opts: { e: true, dest: true },
    explanation: {
      pros: [
        "High Damage Across the Board Complemented by Great Killers and 4 NLM lines on her Last Word",
        "7/4 Breaks (Enabled by having a seperate primary P and burn inflict skill) in addition to her innate support + great card option allows her to be used as a geng-type breaker/supporter (requires shill due to her innate slow speed making her prefer to be a aoe nuke going last. but she still has said flexibility and it works!)",
        "Unconditionally doubles the party's damage for 3 turns, greatly increasing her flexibility and supportive capabilities."
      ],
      mixed: [
        "AoE Spellcard is VERY Subject to Fraud Out at any Given Moment due to a combination of being reliant on Damage to Eff, Subpar line 1 killers (while lacking NLM lines outside line 6) and generally being reliant on heavy outside support (@) and it can still fail even when given proper support."
      ],
      nitpick: [
        "All her stuns besides LW are cucked by RNG",
        "Not Freeze Immune"
      ],
      cons: [
        "AoE Spell Elements are Disjointed from the rest of her kit (further making more of her power in her aoe)",
        "Expounding on her first con, she has very low innate utility outside of breaking and, worse, has no innate Yin Def Down, making even her Last Word not a sure-kill in situations where she can't properly get her Last Word set up due to lacking consistent buffs between gauges in such a way that lets her keep her damage (unlike, say, L80 Kasen)",
        "Just really wants gengetsu/cs2/bunnyo outside them she is reliant on stuff like mima with buffing cards and its just not the same"
      ],
      extra: [
        "@@@@@@@@@@@@@ or mima or nursen i guess....@@@@@@",
        "Basically third best unit if you pair with gengetsu or etc (@@@@@)",
        "NOTABLE PAIRINGS (Not included in tiering): Gengetsu, cs2, bunnyohime... after that, anyone tbh."
      ]
    }
  },
  { 
    name: "L80 Yukari", 
    img: "l80 yukari.webp", 
    tier: "EX", 
    opts: { r: true, atk: true },
    explanation: {
      pros: [
        "Straight-Up Universal Damage with Great Killers Across the Board Backed Up by Great Cards (Ikaruga) and Great Dmg to Res. Basically the best G3 Nuke in the game when you realize her Anthology Card is also her AoE's BIS and she can stack up 4 Yin Atk II for the last gauge while not losing out on her damage.",
        "Very High Buff Counts on All Gauges to Support said Damage, along with being easy to support thanks to having low Agility (Also giving her Rank II Skills more value by giving them an actual Rank I platform to multiply off of)"
      ],
      mixed: [
        "Wants more Yin Atk/Def on Last Word to maximize its damage"
      ],
      nitpick: [
        "2t Gimmicks are Kinda Annoying but Mostly Savable"
      ],
      cons: [
        "Lacks Utility outside of Party P (Self Acc, bad breaks) so she is essentially just a very big damage bot."
      ]
    }
  },
  // start of SS
  { 
    name: "L10.1 Flandre", 
    img: "l10.1 flandre.webp", 
    tier: "SS", 
    opts: { atk: true, e: true },
    explanation: {
      pros: [
        "Thanks to very high damage complimented further by 70% damage to res her nukes are incredibly versatile and reliable on killer. She is one the best g3 nukes in the game on killer lmao.",
        "Scintillating Crit Buffs and high overall raw buffs her kit in synergy with D cards with gives her a good supportive niche that complements her damage in tandem with her decent innate Util"
      ],
      mixed: [
        "Will tend to want more Yin Atk Buffs in Practice",
        "Killers, while not bad, will tend to leave more to be desired and her high innate Crit Acc will lead to much Damage Variance outside Killer",
        "Having a Quick skill on a Party P skill will lead to whatever damage she has on the gauge it's used on to be usually ass and the Quick is essentially a debuff"
      ]
    }
  },
  { 
    name: "C3< Megumu", 
    img: "fall megumu.webp", 
    tier: "SS", 
    opts: { e: true, dest: true },
    explanation: {
      pros: [
        "Universal Damage with 50% Dmg to Res (again), good anti range, no outspeeding mechanic and 3T gimmick makes it extremely convenient for her to fulfill the damage role.",
        "She has consistent offensive buffs with really good NLM in her nuking spell which makes it truly universal even with (some) anti change scenarios"
      ],
      boons: [
        "Similar to Mayumi, for some reasons has both Freeze and Poison break that doesn't change anything from her usage."
      ],
      nitpick: [
        "Her SC2 genuinely has no use despite also being an AoE spell"
      ],
      mixed: [
        "Her Rank 2 gimmicks aren't really impactful for her use case but it's generally fine with just the base stuffs and you can utilize this to manage skills at will)",
        "Kinda lack scaling buffs which hurts her damage role a bit"
      ],
      cons: [
        "No Def Down, No Accuracy, No Utility (6/3 breaks anyone? would be EX EASILY with 7), not really doing anything much else other than nuking and it might hinder her G3 nuke without assistance"
      ],
      dates: [
        "Last updated 13/11/2026"
      ]
    }
  },
  { 
    name: "Lm1 Maribel (Yumemi)", 
    img: "lm1 yumemi.webp", 
    tier: "SS", 
    opts: { r: true, atk: true },
    explanation: {
      pros: [
        "Universal damage unit with damage to res, insane self sufficient buffs (reaching 10 yang atk + crit atk g1/g2) thanks to atk anoms + perma buffing and further amplified by early anomaly breaking in her AoE and def down in her BiS for LW.",
        "Due to her self sufficient buffs, her more preferred supporter only needs to give agi + acc so any 7/4 units work, even yin units such as bl4, froyo."
      ],
      mixed: [
        "Skill 2 has self 3 perma agi which is a condition that needs to be worked around. If using it in turn 1, you're locked behind a supporter that can outspeed via agi anoms or self fast and you'll lose out on the early freeze break. If using it in turn 2, you would want a supporter that can cover her buffs for g1 still. HOWEVER her skills 2 (and 3) are pretty disposable all things considered so this shouldn't be that bad a problem."
      ],
      cons: [
        "Has next to no accuracy in her entire kit. Also lacks Agility buffs",
        "AoE killer is uhm... kinda mediocre with only 2 usable tags. That's it. This might pose to be a really big problem for her later on because this aoe killer is really not that good."
      ],
      extra: [
        "Just use yumors, reso counts as 2 people, acc + agi support every turn, self fast 3 skills, and def + crit def down in sk3... yikes",
        "Also this tier is very theoretical based on her numbers because her damage calcs are awesome (her AoE is basically l0 tier) and her buffs are great in spite of her kit being... itself. Stay tuned for any potential updates."
      ],
      dates: [
        "Last updated 20/11/2026"
      ]
    }
  },
  {
    name: "C5= Keine",
    img: "c5= keine.webp",
    tier: "SS",
    opts: { tec: true, e: true },
    explanation: {
      pros: [
        "70% Damage to Res, literally fb by herself and low agi makes it really easy for her to be usable as an AoE nuker",
        "Good Killer in LW and Malice card + %Ele Dmg Up gimmick spells certain death to G3",
        "A lot of barrier support and breaks a lot as utility",
        "Excessive anomaly inflict actually helps her if the stage is either Burn or Freeze immune (which is a problem for most techs), effectively making her a 7/4 fast break nuker (in such situations"
      ],
      nitpick: [
        "Her AoE anomaly break is actually a bit later than the usual tech epic so there might be a problem with her role"
      ],
      cons: [
        "Ass AoE killers accompanied by really low buff count (w/ self fast turn 1) makes nuking fairly undesirable but it's her support's job to set her up (preferably one with self fast and large buff counts + sp, i.e villainflan, nursen, cs2)",
        "Her supportive breaker role is basically nonexistent, don't use her for this (unless your aoe nuker has plenty of buffs in that case then... why are you using her)"
      ],
      extra: [
        "Note: NN was bored and made the first 11/11 breaker (even if it's more like 14/8). We need to test her because this is very similar to liveflan lol"
      ],
      dates: [
        "Last updated 14/12/2026"
      ]
    }
  },
  { 
    name: "Cb3# Reisen", 
    img: "cb3 reisen.webp", 
    tier: "SS", 
    opts: { e: true, dbf: true },
    explanation: {
      pros: [
        "Perma def down and 4 break aoe + 3 inflict from skill is usually THE recipe for success and something most units want if they can afford it",
        "Noticeably high damage at cap on all attacks, complimented by great killer and debuffs",
        "Sanmu level res nuking",
        "While unconventional, her utility from her aoe is good."
      ],
      cons: [
        "slow breaking and quick spam on her p and inflict skill prevent her from abusing her base aoe damage, requiring new comp ideas to do that",
        "utter lack of t1 buffs entirely bottleneck this unit, as the ways to counteract this are to pair with better units (such as cz2, which isn't considered in this tier list) or to...not do that and lose. The lack of t1 buffs largely kills her fb into perma def down abuse (something lootori avoids by having the perfect buffs for that situation) and in general really destroys the unit, usually forcing her to trio, that said this has been proven to be supplemented overtime as more players trade their broken units for more specialized ones like exyuuka, abusing nysens broken amount of damage amp to mind the gap.",
        "Double quick and high speed tier make using her aoe for damage living hell requiring very specific units to fix"
      ],
      extra: [
        "usage: imma be so fr guys this character is ex++ with a character liek cz2 backing her and then if you suddenly dont use cz2 youre kinda fucked. HOWEVER what Reisen really excels at is simply obscene damage amp. for chars who generally have sufficient self buffs (like Ex Yuuka) hence she has a non-negligible amount of duos and practical use.",
        "note: 50% AGI sync is slightly overrated, modern units typically have more damage from their atk side than their scaling side thanks to rank ii attack being spammed on everyone's last gauge, so while nice it isnt like \"oh youre buffing 2/3rds of the damage thats op\""
      ]
    }
  },
  { 
    name: "Lr1 Renko (Gengetsu)", 
    img: "SPOILER_gengetsu.webp", 
    tier: "SS", 
    opts: { r: true, tec: true },
    explanation: {
      pros: [
        "Incredible Buffs AND Card Freedoms giving her a swiss army knife-esque kit",
        "All of that support complimented by incredible breaking, paired with agi anoms",
        "Generally good nuking ability for last word, solid amounts of all buffs for the nuking turn, strong ST Spellcard, incredible buff cheesing due to def down, card options, and buffs",
        "Similar to prime mvmu, abusing all those freedoms allows her to effectively \"out util\" any bad situation. Where as others would get utterly destroyed by a burn immune enemy, geng would just util bullshit her way through if needed"
      ],
      cons: [
        "Completely falls apart whenever she is in a stage that inflicts anoms that aren't burn/blind rendering her kit entirely worthless as she cannot do her one job in such stages (not uncommon). Her base kit is still EX on content that gives her Blind/Burn anoms but because she offers nothing beyond her geng-ing (unlike C8>> Toyohime, who has the same anomaly problems but has high damage) it's borderline misinformation to still put her in EX.",
        "Below questionable AoE spellcard killer, completely shafting her to just that role"
      ],
      nitpick: [
        "shit p0 killers (but it doesnt matter much!)",
        "ST doesn't break the anoms it inflicts"
      ],
      extra: [
        "If yin = true, use gengetsu, accept no substitute.",
        "Many many characters require gengetsu to exist simply due to her ability to break debuff AND fix their flaws with her buffs AND still nuke in effective content. Just spam aoe spells and save her own burn skill for second gauge.",
        "Solos 4 Ele EX"
      ]
    }
  },
  { 
    name: "L10.1 Remilia", 
    img: "l10.1 remilia.webp", 
    tier: "SS", 
    opts: { e: true, tec: true },
    explanation: {
      pros: [
        "Superb Breaking Skills cement her as a powerful and versatile breaker",
        "High Access to Raw Buffs (Crit Acc Anyone?) throughout her kit plus Fast AoE Breaks also synergizes her role as a Damage Dealer with High, reliable damage on killer"
      ],
      mixed: [
        "She will want slightly more Buffs and P throughout her kit to cement her damage overall",
        "Killers, though not bad, do leave a lot to be desired and she will have extreme damage variance outside of killer content.",
        "Double Forced Quick is a double edged sword with this kit as it can help her util but the aforementioned issues can also make things very awkward"
      ],
      cons: [
        "Completely lacking innate Acc buffs hurts her roles as both a damage dealer and a supporter"
      ]
    }
  },
  { 
    name: "C3< Mayumi", 
    img: "fall mayumi.webp", 
    tier: "SS", 
    opts: { e: true, spd: true },
    explanation: {
      pros: [
        "Great Damage with 75% Damage to Res, good anti range, no agi anom with self fast and most of all, all of her gimmicks being 3T making it really easy to use her as your usual nuker",
        "Can slot debuff cards for her LW thanks to 80% Sharp 3T!! (holy powercreep)"
      ],
      boons: [
        "For some reasons, she breaks both Poison and Freeze, this isn't exactly useful but it exists"
      ],
      mixed: [
        "Is a Freeze unit with only 6/3 breaks so it's noticeably harder for you to pair her with (even if she is this high)",
        "LW Hits the entire game but her AoE is a lot more niche (still around 220 though)"
      ],
      cons: [
        "She lacks Yang Atk + Crit Atk after using her skills and her buffs are noticeably low in Gauge 2 and 3, making it more dependent on her teammate's buffs.",
        "In general she lacks a utility role (looks at 6/3 breaks)."
      ],
      dates: [
        "Last updated 6/11/2026"
      ]
    }
  },
  { 
    name: "C5> Miko", 
    img: "c5 miko.webp", 
    tier: "SS", 
    opts: { dest: true, e: true },
    explanation: {
      pros: [
        "Second highest damage in the game lw, CURRENT HIGHEST ON AOE FULL KILLER (until lootori gets her bis anyways)",
        "Damage is complimented by her having a surprisingly solid buff count throughout her kit avoiding the large issues logwako and looshi (aoe) have. Making her absurd damage very practical",
        "In addition to her buffing, which is pretty solid for herself and very above average for party, she has proper 4 break aoe and 3 inflict, allowing her to be used both as the damage bot in teams like an l0 and the supportive unit for poison comps",
        "Lw nlm lets her hit above nyshi...off killer...what"
      ],
      cons: [
        "AoE p0 killers are lacking for her to reach said damage bot peaks, this can be mitigated by attempting to abuse the nlm. But it is a flaw that inhibits her use cases as the damage bot like she wants to do",
        "Due to the lack of def down and lack of acc, the most common means of shafting, she can very much \"fraud out\" in a similar vain to how f1mors was perceived after release...only...worse. to the point of being an issue.",
        "worst theme in the game?"
      ],
      extra: [
        "Tldr: a unit with such silly rank ii, scaling, and raw damage gets to keep their raw neutral damage. However, it's only 7mil. A lot to be sure! But not...silly like her eff dmg is.",
        "The final con is a genuine concern to remember before calling her undertiered, no other character in ex has to deal with both of these issues and they become very prominent very quickly unless the stage is designed to do neither def up nor acc shaft. These issues CAN be fixed by much easier than normal though, due to the sheer damage output. To the point something silly like mv ran can work if 5 actions can work."
      ]
    }
  },
  {
    name: "C3≦ Yuyuko",
    img: "c3lte yuyuko.webp",
    tier: "SS",
    opts: { tec: true, e: true },
    explanation: {
      pros: [
        "7/7 Breaks on an AoE with Low P Cost, that Breaks Almost Instantly, across 3 Different Anomalies is the Key Secret to Success that lets her Instantly Enable Damage throughout Both AoE Gauges. Further supported by Double Quick + Agility Anoms to Solidify her Breaking Role",
        "High Dmg to Res Pairs Excellently with her Self Buffs and Def Down II on her Last Word to Capitulate on her Damage Role giving her an Excellent Niche there as well"
      ],
      cons: [
        "Lackluster Killers pose a Massive Threat to her Damage Role, Preventing her from being a Universal Damaging Option in spite of her Dmg to Res as her Killer Range on her Last Word and AoE range from Unimpressive to Bad Respectively"
      ],
      mixed: [
        "Support Role holds her back from being a True Gengetsu as her Buffing is Lacking for EX, mostly due to Self Yin Atk on Boost (While 2t Yin II + Dmg to Eff Up is Underwhelming for the Tier). Additionally, her P is Selfish, further hampering her from being a true Gengetsu with Universal Support"
      ]
    }
  },
  { 
    name: "C3 Yuyuko", 
    img: "beach yuyu.webp", 
    tier: "SS", 
    opts: { dest: true, e: true },
    explanation: {
      pros: [
        "Extremely Powerful Spellcard and LW Damage, Supported by High Crit Acc and Dmg to Eff and Res",
        "Atk Anomalies + Innate Abilities Support Herself and the Party",
        "AoE Spellcard Damage supported by Quick Breaks"
      ],
      mixed: [
        "Reliant on Story Cards or Teammates to Debuff for Ideal Damage",
        "Debuffs Evasion instead of Buffing Acc which tends to hurt in practice",
        "Noticeable Killer Bottleneck, reliant on Crit Acc"
      ],
      cons: [
        "Support & Buffs could be better. Often lacks Scaling Support and lacks the support of other SS tier units."
      ],
      extra: [
        "NOTABLE PAIRINGS (Not included in tiering): Mv Reimu, Susak/Sushimyon, L80 Yuyuko (Duh!), C3 Cirno, Mugetsu"
      ]
    }
  },
  {
    name: "C8<< Flandre",
    img: "c8 flandre.webp",
    tier: "SS",
    opts: { supp: true, e: true },
    explanation: {
      pros: [
        "Incredibly high buff cheese complementing the modern efes support p buffing and 4 inflict opens to her an extremely wide range of options. Realistically speaking, making her one of the actually perfect units. ",
        "Decently wide killer range supports her damage output particularly on her Last Word/G3 damage which is great thanks to def down on her card and aforementioned high buffs while res dmg is good enough across the board."
      ],
      mixed: [
        "Only has AoE anom inflict on her skill meaning her personal breaking ability is quite bad"
      ],
      cons: [
        "The weird self quick and reflect anoms do sort of counteract the versatility gained from her spread. Quite often she will be without a proper geng to contribute to her aside from specifically bl4 especially with her interesting reflect anoms. However, this is not weighed against her in this case. As realistically speaking it can be worked around thanks to how many modern tech units fill the role and flandre's 'fixing of them.' aka the con is a so and so"
      ],
      nitpick: [
        "AoE damage is a little worse than usual for modern efes but it is still generally high enough (375k res vs expected 450k). This can be somewhat compensated when her AoE has a bis as it currently doesnt have a 100% card. "
      ]
    }
  },
  { 
    name: "C5> Saki", 
    img: "c5 saki.webp", 
    tier: "SS", 
    opts: { atk: true, e: true },
    explanation: {
      pros: [
        "Great Damage Across her Entire Kit propelled by her Buffs and Cards, along with her High Scalings and Great Last Word Killers",
        "One of the Best Raw Yang Supporters in the Entire Game due to her Rank IIs and Effects, Further Complementing her Damage"
      ],
      mixed: [
        "Sources of Damage are Cleanly Divided into 3 as a Dual Scaling Unit, requiring Yang Def and Agi Buffs to Truly Maximize her Damage. Unfortunately, this is unrealistic at best in spite of her Anomaly Buffs, and her Support for Either of the two is Lackluster for her Tier",
        "Really wants more Crit Atk Buffs to maximize damage",
        "AoE's p0 Killer isn't Amazing, leading to Worse Consistency in Stages where she Doesn't Hit its Killer"

      ],
      cons: [
        "Generally just Lacks Utility. Having 6/3 Breaks with 0 Overflow while having Spd Anomalies makes her Pairings Very Very Annoying Unless you have Someone Breaking for her (Nysen). Due to her Late Breaks, her AoE Damage Largely can't have its Damage Maximized, Especially with the amount of Support it Needs."
      ],
      extra: [
        "Would be EX if she had 7/4 Breaks like Smiko. Generally just really wants more Scaling/Crit Buffs and as soon as that's provided her stages just die. Due to her Yang Buffs her Damage Floor is Very High regardless."
      ]
    }
  },
  {
    name: "C3>> Yorihime",
    img: "c3 yorihime.webp",
    tier: "SS",
    opts: { e: true, dest: true },
    explanation: {
      pros: [
        "AoE Nuke + LW Nuke gives her a pretty straightforward gameplan",
        "Good Gimmicks pair well to make her AoE nuke viable."
      ],
      cons: [
        "Utility is Below Average for her tier in terms of Breaks, P, and especially Acc which she has 0 of.",
        "Really wants more Yin Atk and Crit Atk buffs to maximize dmg output. Also completely lacks def down."
      ],
      extra: [
        "Ultimately this character is a very generic AoE nuke unit. Lacks the crazy dmg to res or util like her sister, ending up good but still kinda mid."
      ]
    }
  },
  // start of S
  { 
    name: "Cf1# Koishi", 
    img: "cf1 koishi.webp", 
    tier: "S", 
    opts: { e: true, tec: true },
    explanation: {
      pros: [
        "Amazing lw damage provided proper play, with great aoe spell damage.",
        "Above roles are complimented by her extremely fast break and otherwise solid utilities, most noteably party poison spam.",
        "Overall good buffing"
      ],
      mixed: [
        "Two quick skills making using her for her great damage and between gauge buffs a NIGHTMARE, but its really only an issue past the first gauge in some combos."
      ],
      cons: [
        "She is lacking in universal damage outside of her metal element content as her damage is largely gated behind her 45% dmg to eff (not an issue for lw, is an issue for aoe). aka, dmg to eff issues",
        "Lower than wanted t1 buffs, but it isn't bad just..lower than what is wanted in this tier and given what she gives.",
        "Lacks Def Down on LW, and her LW damage tends to suffer greatly for it"
      ],
      extra: [
        "You use her as a gap filler seemingly? Her usage is hard to judge because she is prone to frauding out at any given opportunity. She is an example of a unit who is too min maxed, with barely enough of everything to get the job done...yet if there is any resistance to her she sort of dies? I will be looking into out of ele preformance overtime as her util would ordinarily stop that from happening. usually more raw damage (cz2) or over abundance of util (exmamizou, mvmu, etc) would prevent such issues but they don't here. give me time please"
      ]
    }
  },
  { 
    name: "LS.1 Marisa", 
    img: "ls.1 marisa.webp", 
    tier: "S", 
    opts: { e: true, def: true },
    explanation: {
      pros: [
        "Very good buffs per gauge paired with atk anoms and sufficient scaling, 40% damage to res and being insanely slow that makes it super easy to use her as damage dealer.",
        "5CD +3 Party Barriers (3T)!"
      ],
      mixed: [
        "Gimmick isn't that strong practically in DS but it doesn't matter too much for her."
      ],
      cons: [
        "Cannot inflict anomalies in skills in which she is required to be paired with a 7/7 breaker and random self-fast in S3 that further restricts her pairing",
        "%crit def down is basically unusable in DS and is not worth much overall",
        "Ass anti that hurts her damage role"
      ],
      dates: [
        "Last updated 30/11/2026"
      ]
    }
  },
  { 
    name: "L0g Kanako", 
    img: "lg kanako.webp", 
    tier: "S", 
    opts: { p: true, def: true },
    explanation: {
      pros: [
        "Nuking everything with Utterly Stupid Damage on everything she has is her main use. Anything she touches tends to die w/ proper support (not hard to do)",
        "Good Acc Utility + Decent Barrier + P Util on her AoE"
      ],
      boons: [
        "Immortal vs. 1 unit"
      ],
      mixed: [
        "Reliant on Story Cards or Teammates for Debuffs to properly capitalize on said damage, though her Domain Expansion remedies this a good bit"
      ],
      cons: [
        "300$ unit that doesnt solo everything",
        "Amazingly subpar buffs and breaks on her own, though going last will tend to mended these problems."
      ],
      nitpick: [
        "Impossible to consistency check with due to the nature of her rarity"
      ],
      extra: [
        "Essentially Yang Cstroos that trades buffs for damage. Essentially, you pair her with Nysen and stages very quickly fall apart.",
        "You play this unit like you do whitenae, a fiddle, just how nn played you into purchase",
        "NOTABLE PAIRINGS (Not included in tiering): !!!!!NYSEN!!!!!, Ex Mamizou, Mugetsu, Ekari, Ex Kutaka, Susak, Anyone that breaks before her in general"
      ]
    }
  },
  { 
    name: "A6æ Rumia", 
    img: "phfes rumia.webp", 
    tier: "S", 
    opts: { dest: true, ph: true },
    explanation: {
      pros: [
        "L0g-Tier Damage Numbers across the Board complemented both by High Natural Crit Counts",
        "Aforementioned Damage Numbers are Supported by Good T1 Buffs and Great Rank II's, along with the ever-useful 50% Light -3 Def Down D-Cards",
        "All this with basically Negative P issues allowing her to Spam Damage + Breaks + Debuffs without running out of Gas"
      ],
      boons: [
        "Immortal vs. 1 Enemy"
      ],
      mixed: [
        "Will want more Crit Acc Support to utilize her NLM (Crit) Lines",
        "7/4 Breaking Spellcard is on the Spellcard with Worse Damage and Buffs (sc2) which is not optimal"
      ],
      cons: [
        "Lacks Innate Accuracy Entirely (outside X-Change which isn't considered) putting a Damper on her Kit",
        "Basically Lacks Utility outside Party P mostly due to being confined to basically 6/3 Breaks which is really behind for the tier."
      ],
      extra: [
        "*Note: X-Change Swap-Ins are NOT considered for her tier.",
        "ExRumia pairing/X-Change is only really useful for EBR. For more info, check the FAQ"
      ]
    }
  },
  { 
    name: "L80 Aya", 
    img: "l80 aya.webp", 
    tier: "S", 
    opts: { r: true, spd: true },
    explanation: {
      pros: [
        "7 t1 breaks and -2 cd reduce contribute to helping her be a useful overall utility tool",
        "High Yang/Agi Buff Counts Stats across her Kit, further complemented by her Anthology card allows her to utilize her damage role",
        "Great Damage through her kit allows her to contribute as a nuker and a util bot"
      ],
      mixed: [
        "AoE killer is somewhat below average for her tier, limiting use further",
        "Lacks party Acc outside of her Sk2 (8cd) which can make pairing/card use a bit annoying",
        "Generally needs more Crit Atk while lacking Debuffs on her LW. This + Acc Issues can make her consistency questionable without certain pairings",
        "7/3 breaks with late breaks really holds back her potential utility due to simply being suboptimal and missing a lot of damage if she goes first (very common)",
        "Generally just lacks the Rank II damage amplification other characters in this tier have. Party Dmg to Eff is quite possibly the least useful offensive Rank II buff as far as this tierlist is concerned, effectively making her only buff Agi II on her Last Word"
      ],
      cons: [
        "Res damage for her is a genuine concern, mostly on her AoE which tends to fraud out like nyfishi but worse",
        "Extremely held back by her skills. Requires an extraneous unit to maximize her first skill's use (as she has 3p breaks but can't get to 3p unless she uses her first skill twice) which can make for suboptimal play. Further, the Quick on her 3rd skill (her main P skill) is more or less a debuff due to the above flaws. While her buffing skill is on an 8 turn cooldown skill. This makes her optimal use very very limited without proper teammates and can make her fraud out very quickly."
      ],
      extra: [
        "Usage: This character is lowkey high SS with 150 luck / a party P unit or someone like NYsen, however she is saddled by 100000 micro issues. Performance is similar to nyfishi but worse, where she can very quickly make stages fall apart with proper pairings but has a tendency to stop working the instant a stage has a res enemy or any acc requirements at all. Not to say she is bad, but fixing her issues requires a lot of careful play and she's not as simple a unit as someone like nyfishi while having lower highs. Still, her kit IS real, even when it doesn't agree with herself, and it can really shred stages in the right hands. Recommended pairings: again nyfishi, psaki, smiko (watch for acc), etc."
      ]
    }
  },
  { 
    name: "A16& Okina", 
    img: "a16& okina.webp", 
    tier: "S", 
    opts: { tec: true, ex: true },
    explanation: {
      pros: [
        "7/7 Breaker is obviously very good and lets her pair with many characters effectively, especially with having actually good P economy",
        "Further, she has great killers and damage further enabled by her quick breaks and good buffs making her overall very useful on the part of carrying her weight"
      ],
      mixed: [
        "Disjointed LW and Element Elements",
        "Generally lacks Crit Atk"
      ],
      cons: [
        "Her buffs are a little too selfish locking her from her true role as a Yang-Getsu. This is the only problem keeping her from SS but can be remedied by better cards similar to ExEika, all while lacking innate debuffs",
        "Due to lacking Debuffs (and Crit Atk) her G3 performance is also suboptimal not letting her be used like a true Froyo clone"
      ],
      extra: [
        "Expounding on her con, her self agi II is basically the limiting edict here as it makes it excruciatingly difficult to save her sk3 in a way such that her agi II is saved for g3. So her LW damage is projected to be rather mid in current content due to having to go first and not having innate debuffs.",
        "Why the fuck are you small"
      ]
    }
  },
  { 
    name: "L0g Suwako", 
    img: "lg suwako.webp", 
    tier: "S", 
    opts: { p: true, atk: true },
    explanation: {
      pros: [
        "Simply Amazing Damage Potential Everywhere",
        "Good Support and Utility - Domain Expansion and Buffs are quite useful"
      ],
      cons: [
        "$300 unit that doesn't solo everything",
        "Shoots Herself in the foot with Agility*",
        "Needs Better Dual Scaling & Crit Buffs to achieve aforementioned damage potential.",
        "Terrible AoE Killers & Worse AoE Breaks make her use very difficult."
      ],
      nitpick: [
        "Ultra Long AoE"
      ],
      extra: [
        "*While Agi Anoms help this unit with Acc Issues, it completely shoots her in the foot in terms of breaks. Since she will go first most of the time, her AoE will have abysmal damage 99% of the time even on killer and eff because of her speed. Which makes her fail at like her only real usecase over mamizou (WHOS FREE AND EASY TO MLB)",
        "NOTABLE PAIRINGS (Not included in tiering): Cz2, Sanmu, anyone who breaks before her. (Ex Mamizou)"
      ]
    }
  },
  { 
    name: "A17& Eika", 
    img: "a17& eika.webp", 
    tier: "S", 
    opts: { tec: true, ex: true },
    explanation: {
      pros: [
        "Great Inflicting + Breaking Ability like the C3 Cirno, but even better since she can break 7 without needing to pop both skills.",
        "Good Support Across her Kit"
      ],
      mixed: [
        "High Damage tends to be restricted by Suboptimal KIllers"
      ],
      cons: [
        "While she has many universal qualities, her p economy is quite bad, requiring the unit she is supporting or the stage in play to fix this issue",
        "Wants more Crit Atk"
      ],
      extra: [
        "She basically wants to be the geng to the freeze and para yin units (all two of them) but unfortunately, she runs into a few issues here and there. she does the job but dont expect too much (funnily enough she buffs mv kasen better than geng)",
        "Mid SS Performance with the Luck P Buff"
      ]
    }
  },
  { 
  name: "LS.1 Reimu", 
  img: "ls.1 reimu.webp", 
  tier: "S", 
  opts: { e: true, heal: true },
  explanation: {
    pros: [
      "Good buffs per gauge paired with atk anoms, 60% damage to res and being insanely slow that makes it super easy to use her as a damage dealer (what the deja vu)",
      "Stun Utility!"
    ],
    mixed: [
      "Gimmick isn't impactful in DS but innate kit is strong enough to mitigate the problem.",
      "Lower damage ceiling but again, generally sufficient damage."
    ],
    cons: [
      "Cannot inflict anomalies in skills in which she is required to be paired with a 7/7 breaker and random self-fast in S3 that further restricts her pairing",
      "Ass anti that hurts her damage role but her line 6 hits quite a lot which resembles Shecc/Nursen"
    ],
    dates: [
      "Last updated 30/11/2026"
    ]
  }
},
{
  name: "C5> Hecatia",
  img: "spring hecatia.webp",
  tier: "S",
  opts: { e: true, atk: true },
  explanation: {
    pros: [
      "Consistent Yang/Crit Support complemented by Innate Self-Sustainability through Spd Anoms ",
      "Great LW Damage is complemented by Innate Debuffs + Access to Barrier Status D-Cards"
    ],
    mixed: [
      "AoE Spellcard is Held Back by Bad p0 killers (damage drastically rises against Humans) and 5/2 Breaks. This can also come into confliction with her Spd Anoms since if nobody is outspeeding her then her AoE just kinda does nothing because it's 2 breaks (lol).",
      "Passable into buff remove but could be better (2 crit atk on AoE is kinda... lol)"
    ],
    cons: [
      "Tends to Lack Utility outside of Party P and Anomaly Infliction. Similarly lacks Party Agi outside of Sk2"
    ],
    nitpick: [
      "Not Freeze Immune",
    ]
  }
},
{ 
  name: "Laa1 Marisa", 
  img: "laa1 marisa.webp", 
  tier: "S", 
  opts: { tec: true, e: true },
  explanation: {
    pros: [
      "7/7 multi-anom breaker with average support capability supported by her self fast + skill distribution",
      "Decent Anti Range with okay damage, paired with a lot of Yang DEF Debuffs for G3"
    ],
    cons: [
      "She has close to zero buffs in G3, mediocre buffs and the spread out triple self fast skill setup makes it rather difficult to utilize her damage role",
      "Her Rank II is terrible, Yukkuri Sync is not good for DS standards"
    ],
    dates: [
      "Last updated 30/10/2026"
    ]
  }
},
{ 
    name: "C3∫ Reisen", 
    img: "C3integral reisen supp.webp", 
    tier: "S", 
    opts: { supp: true, e: true },
    explanation: {
      pros: [
        "Great support combined with excellent niches and self quick. high amounts of acc and p support make for great pairings",
        "Good breaking enabling her to not be useless gauge 1",
        "Great lw nuking, with good last gauge buffs"
      ],
      mixed: [
        "Support is ultimately harder to make perfect value out of usually as it's placement is awkward (looking at you crit)"
      ],
      cons: [
        "relies on aoe for most of her value which does sort of die off-killer, but without it she is still rather above average",
        "ultimately, usually just a last word nuke. While overall solid when using her for aoe nuking the quick messes with her and when using her for actual support she tends to struggle getting breaks in. Which means she struggles to have a role outside trios"
      ],
      nitpick: [
        "Below Average Gimmick Skill CD",
        "Wants her last line's dual scaling set up for max damage output",
        "Weak to Paralyze"
      ],
      extra: [
        "NOTABLE PAIRINGS (Not included in tiering): Cstroos, Gengetsu, Ex Sakuya, Mima, Works well in conjunction with Yukata Komachi lol"
      ]
    }
  },
  { 
    name: "C3 Tewi", 
    img: "c3 tewi.webp", 
    tier: "S", 
    opts: { e: true, supp: true },
    explanation: {
      pros: [
        "high buffs between gauges helps her between gauge performance a lot. Making it reach the expected minimum for this tier.",
        "Rather solid damage with a high damage last word compliments these buffs although they can fall behind modern minimums. However this is notably made more realistic due to having 3t gimmicks on both of her skills so she can use them for all 3 gauges without worrying about saving them..",
        "High Acc and P Utility, with 2 Party P from her Skills to allow for Team Flexibility"
      ],
      mixed: [
        "Has No Innate Def Down BUT the 3t Gimmicks let her use Finest Day for her Last Word. But even so, having no innate def down puts her behind other nukes who generally preform better in modern content despite her amazing buff cheese"
      ],
      cons: [
        "Lacking crit attack, large portion of that good between gauge buffs is behind what one would expect",
        "Due to having average (6/3) break utility. A lot of her qualities are wasted in both self damage and pairings. Being extremely limited in options for covering this utility and those she can buff. Similar to other characters like nyshi"
      ],
      extra: [
        "A vanilla unit with a weirdly low floor given she can't be supportive. Nysen would be an obvious pairing but even with her tewi doesn't have minimum damage for modern stages. Definitely would be ex of not for the 6/3 breaks. Additionally. Could go up a lot with a normal damage card. 50% normal bullet +4'crit helps a lot for her damage role"
      ]
    }
  },
  { 
    name: "A9.4& Sakuya", 
    img: "a9.4& sakuya.webp", 
    tier: "S", 
    opts: { atk: true, ex: true },
    explanation: {
      pros: [
        "Very High Damage Output with a Very Potent AoE Spellcard",
        "Solid Breaking Capability",
        "Great Party Crit & Agi Support with Innate Abilities and Cards, Stun Utility on Last Word"
      ],
      mixed: [
        "Could use more innate Yin Atk Buffs, however as a Yin Atk unit, she has many powerful card options.",
        "89% of her damage is line 1 while her gensokyo killers are lines 2 and 5. if she does not hit killers on line 1, her damage will be miserable even if hitting other lines.",
        "Can't take consistent advantage of her excessive Crit Acc Buffs Leading To Tedious Testing"
      ],
      cons: [
        "Spellcard 2 Lacks Good Effects, Breaks or Damage",
        "Significant P Issues"
      ],
      extra: [
        "Actually usable without gengetsu thanks to kasen d card + crazy overflow great job ex sakuya"
      ]
    }
  },
  { 
    name: "C5= Kaguya", 
    img: "c35= kaguya.webp", 
    tier: "S", 
    opts: { dest: true, e: true },
    explanation: {
      pros: [
        "Actually has achievable and very high damage thanks to wide killers, good ability to take advantage of -3 def, 50% light and generally going last along with having a high dmg floor and good crit acc",
        "Great Yin/Crit Buffs between All Gauges makes her High Damage Actually Achievable while Providing Good Party Support in All Aspects. Further complemented by Party P and Acc Util for Consistency Buffing"
      ],
      mixed: [
        "AoE Damage is Extremely Hit or Miss. Calc Numbers, while Extremely High, are Inflated by Damage to Eff and Reliance on her p0 Killer Range which isn't the Greatest. So Res/Neutral Enemies, Even those she hits Killer on or Especially those who she doesn't, will tend to just... live.",
        "Kaguya decided she's a special girl and, instead of having 1.5 Self P and 0.5 Party P, she is instead 1.4/0.6. This is a flaw because it means she can't get to 3p by herself with her only real duo partner (A6ae Rumia) unless she burns her 2nd skill which hurts her Gauge 2/3. This translates into most other duo partners (with the obvious exception of Cs2 and L80 Kasen, though those clash with her Freeze application so be aware) which generally makes her AoE less consistent as it's not 3p generally.",
        "Poor Innate Breaks Supplanted by Random Fire Inline on AoE that she doesn't Break"
      ],
      cons: [
        "Generally lacks Utility as a Damage Bot, but doesn't have the Universal/Consistent Damage to Warrant a Higher Placement due to the Above Issues"
      ],
      extra: [
        "You can think of her as Ex Kosuzu that trades consistent AoE damage for more util and ease of use. (Kosuzu will tend to be more realistically usable due to killers and pairing)"
      ]
    }
  },
  { 
  name: "A14.5& Mamizou", 
  img: "A15.5& Mamizou.webp", 
  tier: "S", 
  opts: { dbf: true, ex: true },
  explanation: {
    pros: [
      "High damage spells complimented by good killer, average lw nuke effectively carried by defense down patching all damage inconsistency",
      "Just spams breaks from her spells",
      "Support from her kit is quite good, particularly good for buff remove stages and further compliments her ability to be a support/buff bot",
      "Killer is perfect overlap, leading to her being very reliable"
    ],
    mixed: [
      "Unlike other units around her, she is p hungry and wants to spam boosts, leading to poor card usability without sacrifice."
    ],
    cons: [
      "Amazing buffing is spread throughout spells not as concentrated on skills (admits to having amazing support)",
      "Utility outside breaking is very bad (admits to having atleast decent breaking utility)",
      "LONGEST AOE ANIM (sc2) LITERALLY 22.5 SECONDS"
    ],
    extra: [
      "Listen guys im trying to be unbiased but its getting to a point where im sounding biased against her. Her weaknesses arent even weaknesses we put for some of these other units. To top it all off, she has amazing off ele content performance in a no poison immune stage as a breaker supporter debuffer potentially nuker etc. Basically another mvmors/gengetsu who has nuking aoe like what?? her first aoe hits 1mil easily no bis rn!!",
      "NOTABLE PAIRINGS (Not included in tiering): Any yang unit who isn't Earth"
    ]
  }
},
  { 
    name: "A13& Seiga", 
    img: "a13& seiga.webp", 
    tier: "S", 
    opts: { dest: true, ex: true },
    explanation: {
      pros: [
        "High Damage Across the Board complemented by Ikaruga and Good Killer",
        "7 AoE break made even better by having good buffs through her kit. 2 Party Crit Acc II gives her 4 NLM lines and helps party damage significantly."
      ],
      mixed: [
        "Buff Counts are good but she would like better buffs between gauges (particularly in agility)"
      ],
      cons: [
        "Accuracy and SP issues do hurt her consistency, ruining her breaking niche"
      ],
      extra: [
        "Gets a lot from the P Luck Buff"
      ]
    }
  },
  { 
    name: "C3≥ Nitori", 
    img: "mech nitori.webp", 
    tier: "S", 
    opts: { supp: true, e: true },
    explanation: {
      pros: [
        "Buffs all Relevant Stats Well across her Kit, mostly on her Spells. Additionally boasts good Acc util for all 3 gauges."
      ],
      mixed: [
        "Great LW and AoE Damage is held back by her Subpar Killers.",
        "Her 2nd AoE (the one that buffs acc) is very useless in terms of damage",
        "Having Sk3 being reserved entirely for g3, and then having all her major buffs on a single skill can make practical use a bit problematic in regards to saving her skills between gauges. Essentially used on a gauge-by-gauge basis"
      ],
      cons: [
        "Entirely lacking Debuffs expedites all these issues so much more in terms of practical use"
      ],
      extra: [
        "Essentially this character just doesn’t have enough of anything to be higher. Breaks, buffs, etc all basically just passing marks but she is basically kinda just a yang version of Chimata with worse killer and card options. Run sanshoku card on her Last Word (50% body -2 yang def)"
      ]
    }
  },
  { 
    name: "C3 Sakuya", 
    img: "c3 sakuya2.webp", 
    tier: "S", 
    opts: { supp: true, e: true },
    explanation: {
      pros: [
        "Powerful Last Word Complemented by Dmg to Eff and Res"
      ],
      mixed: [
        "Util and Support, while having a good start, befuddled due to having below average breaks (5 late) for her tier while wanting to conserve her skill 2 for the second/third gauge.",
        "All this is exemplified by lacking Yang Atk and Agility buffs between gauges which you would expect better from for her tier."
      ],
      cons: [
        "Lacking Youkai Killer with Subpar AoE killers hurts her Gauge 1/2 Perfomance"
      ],
      nitpick: [
        "LW Doesn't break Poison"
      ],
      extra: [
        "Ex in swimsuit just due to her sheer versatility in support and damage. However swimsuit as a niche has very little standing and the rest of her kit isn't really aging that well tbh she is mostly still SS due to technicality",
        "NOTABLE PAIRINGS (Not included in tiering): Again, basically any yang unit that isn't metal. Ideally someone who can cover her lackluster AoE nuke. Doesn't mesh with Ex Mamizou quite as well as you'd like but can still work."
      ]
    }
  },
  { 
    name: "C3< Chimata", 
    img: "fall chimata.webp", 
    tier: "S", 
    opts: { supp: true, e: true },
    explanation: {
      pros: [
        "Great damage across the board",
        "Overall good buffs most notably for dual scaling"
      ],
      mixed: [
        "Killer bottleneck similar to sprae as human/god isn’t good enough for full consistency"
      ],
      cons: [
        "Lacks innate Accuracy"
      ],
      nitpick: [
        "Kinda wants more offensive buffs",
        "Weak to Paralyze"
      ],
      extra: [
        "expounding on the first ?; not only does she have killer issue but when used as the unit to absorb buffs (her better role if aligned), she seriously just runs out of yin attack and crit attack too fast. supplemented by cards somewhat, but its why shes here. In theory she works but she ends up unable to push her damage far enough.",
        "Notable teammates: L80 Kasen, C3int Reisen, Gengetsu, C8<< Kokoro, F1 Marisa",
      ]
    }
  },
  { 
    name: "Ce9 Remilia", 
    img: "ce9 remilia.webp", 
    tier: "S", 
    opts: { e: true, atk: true },
    explanation: {
      pros: [
        "Spams Yin Buffs & Rank II Buffs for the Party, further complemented by Cards",
        "Amazing Damage across the board Complemented by Killers and Dmg to Eff and Res"
      ],
      mixed: [
        "No Atk Anoms (Booo) Leading to post buff remove issues a lot of the time",
        "Reliant on Cards or Teammates for Debuffs"
      ],
      cons: [
        "Terrible Breaking Potential"
      ],
      nitpick: [
        "Susceptible to Paralyze/Stun"
      ],
      extra: [
        "BUT has card options and stalling options to actually be able to use non gengetsu options like ex piece (what)",
        "NOTABLE PAIRINGS (Not included in tiering): Gengetsu, F1 Marisa, Sprae, again just anyone who breaks before her)"
      ]
    }
  },
  { 
    name: "C3 Narumi", 
    img: "c3 narumi.webp", 
    tier: "S", 
    opts: { atk: true, e: true },
    explanation: {
      pros: [
        "High LW Damage with Decent Buffs for it and Decent Killers making up most of her tier"
      ],
      mixed: [
        "Utility and Buffs, whilst not necessarily bad, are underwhelming for her tier and can lead to consistency issues when not paired with units like Cz2",
        "Also held back by Dmg to Eff issues"
      ],
      cons: [
        "Let down by lacking good AoE killers and Def Down (Run the Sanshoku card on her Last Word)"
      ]
    }
  },
  { 
    name: "C3< Nitori", 
    img: "fall nitori.webp", 
    tier: "S", 
    opts: { tec: true, e: true },
    explanation: {
      pros: [
        "High Damage Output across All Spells, supported by Good Buffs + Being Slow makes her Easy to Support",
        "Breaking 4 sets of Anomalies Instantly on her AoE + Inflicting 4 on Skill lets her pair with almost any Yin unit"
      ],
      mixed: [
        "Killer Range is not as wide as you would like which can limit her use, though she should generally always kill water weak enemies",
        "Self Charge is somewhat cringe for her breaking role but not the worst thing in the world",
        "Needs more Yin Def & Crit Atk between gauges"
      ],
      cons: [
        "Wants more debuffs to maximize damage"
      ]
    }
  },
  { 
    name: "C3~ Yoshika", 
    img: "c3~ yoshika.webp", 
    tier: "S", 
    opts: { dest: true, e: true },
    explanation: {
      pros: [
        "High Damage Across the Board complemented by access to Def Down cards good killers and NLM",
        "Good Support Across the Board, especially with that Sync skill. Complemented further by good P gain."
      ],
      mixed: [
        "Skill 1's Party Charge is ultra niche and probably not good a lot of the time HOWEVER that skill is entirely disposable and using it is up to your own discretion (but it is needed for acc/agi buffs so kinda an L)"
      ],
      cons: [
        "Low T1 Buffs Overall"
      ],
      extra: [
        "Side note: her kit agrees with herself and the role shes doing way better than most units below her, hence her placement. which was quite surprising given party charge nonsense (dont use the skill). and while she is forced to be poison because shes not the fastest thing alive with unavoidable agi anoms and highest agi stat you can realistically plan around her in trios (or run cs2 +5sp)"
      ]
    }
  },
  { 
    name: "A16æ Eternity", 
    img: "a16ae eternity.webp", 
    tier: "S", 
    opts: { heal: true, ph: true },
    explanation: {
      pros: [
        "Great Debuffing Ability leads to Consistent Gauge 3 Performance, Allowing her to Capitalize on her High Damage and Great Dmg to Eff and Res",
        "Good Utility Mostly Found in her 7/4 Break + Quick and High Accuracy Support"
      ],
      mixed: [
        "Lacks Barrier Restoration Abilities meaning her Utility isn't as Good as it could be",
        "Slow Innate Agility will make her Gauge 2 Breaks mostly go to Waste, tying her to that role as a breaker for only 1 Gauge"
      ],
      cons: [
        "Tragic Killer Range hurts her Damage Role Immensely, leading her to rely on Raw Damage and Debuffs",
        "Essentially has ZERO buffs for any Gauge besides Some Crit on her AoE (Which is mostly wasted due to her aforementioned Bad Killers) which kills her Damage Role even more"
      ],
      extra: [
        "70% of this Character's Utility is found in her X-Change which is not counted for her tier. For reference, with X-Change she would likely be EX and have one of the highest Damage in the game. However as is rn she's kinda just a better version of C3 Wakasagihime, where it looks like she should have buffs + debuffs + util but fails in everything but debuffs. Atrocious in-between performance + bad killer range makes her unsuitable both as a supporter and an attacker unless practically babied enough to warrant just using her EX counterpart as a switch-in, leaving her overall extremely mid."
      ]
    }
  },
  {
    name: "C8>> Yuuma",
    img: "c8 yuuma.webp",
    tier: "S",
    opts: { dbf: true, e: true },
    explanation: {
      pros: [
        "High damage across her kit complemented by great killers and great base damage letting her damage scale well with proper support",
        "Good debuffing abilities complement said damage notably for Gauge 3 while she herself has reasonable P sustainability meaning she effectively just needs help in buffs/breaking"
      ],
      boons: [
        "Absorbs P from all anoms (lets her be usable kinda anywhere without being insta shafted)"
      ],
      cons: [
        "Lacks buffs/accuracy on her own making her dependent on a geng to do things but otherwise has a very reasonable kit",
        "Do note however she is dual scaling which, while that does help her calc numbers, makes properly supporting her a lot harder because she doesn't really buff her dual scaling and her calc numbers are unrealistic therefore"
      ],
      dates: [
        "Last updated 29/9/2026"
      ]
    }
  },
  {
    name: "Cf1 Sanae",
    img: "cf1 sanae.webp",
    tier: "S",
    opts: { spd: true, e: true },
    explanation: {
      pros: [
        "Extremely High Last Word damage with killer that hits basically 90% of the game",
        "High Agility Support throughout her Kit"
      ],
      boon: [
        "90% of her AoE damage is in P0 which makes saving SP/not having to use skill 1 an advantage for her"
      ],
      mixed: [
        "Self fast on inflict and Self P is still a detriment on her accuracy support even if it doesn't hurt her as much",
        "Lacks Youkai Killer on her AoE (still hits a lot of characters)"
      ],
      cons: [
        "Generally just lacks buffs throughout Gauges 2-3 making her AoE inconsistent while her LW lacks Def Down while she herself is rather difficult to properly support and make the most of."
      ]
    }
  },
  {
    name: "Cf1 Reimu",
    img: "cf1 reimu.webp",
    tier: "S",
    opts: { tec: true, e: true },
    explanation: {
      pros: [
        "Extremely High Damage to Res that she can Support makes her and her party have Decently Practical Damage on Res",
        "7/7 Breaks make her value skyrocket"
      ],
      mixed: [
        "Though her Damage is still High she Lacks p0 Killer Across her Entire Kit which does hurt her quite a bit",
        "Can't act as a Geng despite having 7/7 breaks due to generally lacking good buffs and having low util outside of breaking so in practice she still kinda needs to be carried"
      ],
      cons: [
        "Generally lacks t1 buffs across all 3 gauges, made even worse thanks to having double quick and high innate agi"
      ],
      extra: [
        "Usage: Do not ever even THINK of using this unit without an amazingly competent AoE damage unit because she will just fucking die immediately she genuinely does nothing of value outside of having an upgraded version of eextewi skill but somehow worse util like what are we doing"
      ]
    }
  },
  // start of A tier
  { 
    name: "L0g Sanae", 
    img: "fake ass sanae.webp", 
    tier: "A", 
    opts: { p: true, heal: true },
    explanation: {
      pros: [
        "Good Nuking AoE (despite lacking p0 killer) and Last Word that features Innate Debuffs. Further supported thanks to her myriad of inline buffs.",
        "Consistent Yang Support letting her not be entirely useless while doing your teams damage (her one job)",
        "Decent Barrier Restore, Party P, and Unbind Utility"
      ],
      mixed: [
        "Crit and Dual Scaling Support tends to be Flaccid in Practice due Mid-Size Numbers",
        "Her only Rank II Damage Amp is her Domain Expansion which itself isn't even that good",
        "Party Anomaly Cleanse can be Annoying",
        "Pretty Questionable killer placement leads to inconsistent damage (at times)"
      ],
      cons: [
        "Bad Innate Accuracy and Breaking Ability makes her already bad Consistency Problems even worse."
      ],
      extra: [
        "In terms of Cost:Potency, which isn't reflected in this tierlist, she is at the bottom."
      ]
    }
  },
  {
    name: "A16.3& Kosuzu",
    img: "a16.3& kosuzu.webp",
    tier: "A",
    opts: { atk: true, ex: true },
    explanation: {
      pros: [
        "+++++++ Hype moments, aura, and a whole lotta shilling",
        "Great Killers and Amazing Card Options lead to Amazing Damage Output across All Five Spellcards",
        "Capitalizes off of Good Self Buffing and Decent Utility"
      ],
      cons: [
        "Usually Limited to just Water Enemies as she is entirely Water",
        "Lacks Good Breaks and Support. Very reliant on Gengetsu to get away with all she does."
      ],
      boons: [
        "Good Stall Ability"
      ],
      mixed: [
        "Can't use Crit Acc Buffs while wanting more Crit Atk buffs"
      ],
      extra: [
        "@@@@@@@ Gengetsu moments, aura, and a whole lot of gengetsu",
        "Kosuzu is genuinely amazing in the content she can perform in. The issue is mostly consistency as she has a 0 in some aspects and is ultra-reliant on gengetsu to get away with what she does, preventing an uptier.",
        "She is easily the meta water unit. Only reason she is A is because we do look past the moments when her breaking and buffs are carried. Still, having those moments at all is ridiculous. Hence her placement.",
      ]
    }
  },
  { 
    name: "C3 Yukari", 
    img: "c3 yukari.webp", 
    tier: "A", 
    opts: { heal: true, e: true },
    explanation: {
      pros: [
        "High Yang/Crit Support across All Gauges supported by Good Innate Accuracy",
        "Good Unbind/Party P Utility, along with some Party P",
        "Very High Damage across her AoE Spellcards"
      ],
      mixed: [
        "Party Anomaly Cleanse can be annoying"
      ],
      cons: [
        "Lacks AoE Anomaly Infliction on Skill making her require a Yang Breaker/Gengetsu type unit to Duo",
        "Despite having Good Killers and Innate Debuffs her LW tends to hold her back because of being mismatched between AoE and Last Word elements while having... really not that high innate damage on top of lacking Rank II innate damage amplification outside of 1 Party Yang Atk II on her Last Word "
      ]
    }
  },
  {
    name: "C3 Sekibanki",
    img: "sekibanki.webp",
    tier: "A",
    opts: { spd: true, e: true },
    explanation: {
      pros: [
        "Great & Speedy Debuffs & Support, very P Sufficient",
        "Good Utility Overall"
      ],
      cons: [
        "High Damage Output Restricted to Weak Killer Range, Heavily Supported by Swimsuit Enemy Content",
        "Lacks Innate Yang Atk and Crit Atk Buffs"
      ],
      boons: [
        "Very High Damage to Resisted Elements allow for more Universal Use (When hitting niche killers, doesn't help much when not)",
        "Very Abusable Crit Mods"
      ],
      nitpicks: [
        "Weirdly unable to solo moon ex"
      ]
    }
  },
  {
    name: "C3 Sanae",
    img: "C3 Sanae.webp",
    tier: "A",
    opts: { dbf: true, e: true },
    explanation: {
      pros: [
        "Decent Killers (Almost the same as C3 Sakuya but worse) + p0 Human Swimsuit on AoE Killer",
        "Breaking is Good",
        "Debuffing combined with perma def down is very very good."
      ],
      cons: [
        "No Acc Up or Eva Down",
        "Agility Buffs are Weirdly Selfish",
        "No Yang or Crit Atk Buffs OR Crit Def Debuffs lol"
      ],
      nitpicks: [
        "Very Trio Reliant"
      ],
      mixed: [
        "Some Dmg to Eff Issues",
        "HALF HER DEBUFFS ARE USELESS"
      ]
    }
  },
  {
    name: "C3 Alice",
    img: "C3 Alice.webp",
    tier: "A",
    opts: { dbf: true, e: true },
    explanation: {
      pros: [
        "Great defense down, 20% raw enemy def down works on fb as well (does not work between gauges) and having def down on aoe lw and a saveable skill has always been useful for hybrid debuffers",
        "Amazing killer, which complements her pretty good raw damage. Aoe killer is much lower however."
      ],
      cons: [
        "Entirely ruined by her absence of buffs. Being only +3 agi on skill. Ruining her damage use cases. Meaning both her damage side and her debuff side are unreliable."
      ],
      mixed: [
        "Despite this high damage, her debuffs in comparison to other debuffs units are low. So when used for the hybrid debuff+nuke role, she might not be able to debuff the required amount for the middle gauges",
      ],
      extra: [
        "In comparison to the better efes debuff unit and the 300$ unit in the room. Nysen has everything BUT buffs. That is why she's so good and why she works. You can fix ONLY lacking buffs with enough effort. So long as that is ALL you lack. Can't stress that enough. Lootori doesn't even lack buffs for the middle gauges. And both of them have amazing utility perma def down nonsense etc. Alice, with none of these additional pros, means she has little usecase and remains a standard stat blob for nn to test a new mechanic that is hilariously underpowered. 20% def down is...2 Perma down...assuming 10 def...lmao"
      ]
    }
  },
  {
    name: "Ce1 Flandre",
    img: "C3 prae2.webp",
    tier: "A",
    opts: { e: true, spd: true },
    explanation: {
      pros: [
        "High damage complimented by good support",
        "Amazing t1 buffs, so good other units around her can spam p up and not worry"
      ],
      cons: [
        "As a pure support she lacks breaks",
        "Generally lacking in last gauge, not enough debuffs to kill herself and shafted to helping allies"
      ],
      nitpicks: [
        "Susceptable to Paralyze"
      ],
      mixed: [
        "Killer bottle neck, human god swimsuit is not good enough especially with her unreliable performance even on killer",
        "Units who can get around her quick spam and enable her damage usage are very very very few"
      ],
      extra: [
        "Her entire kit tries to be a master of everything while pairing with her sister which isnt doable due to her lack of breaks (making quick spam bad) and too much quick spam (which makes her damage role bad) so she is good at nothing in practice, ruining her"
      ]
    }
  },
  {
    name: "C3' Urumi",
    img: "c3' urumi.webp",
    tier: "A",
    opts: { atk: true, e: true },
    explanation: {
      pros: [
        "Good focus on yang attack while really only being reliant on it for her damage.",
        "Complimenting her specialization she has quite great damage"
      ],
      cons: [
        "Largely lacks most of the utility and support to be useful in other roles, and due to the above, isn't particularly consistent in her own damage role either."
      ],
      mixed: [
        "Largely falls short in the realistic damage side, due to low scale buffs  low crit attack buffs"
      ]
    }
  },
  { 
    name: "C5> Zanmu", 
    img: "spring zanmu.webp", 
    tier: "A", 
    opts: { e: true, spd: true },
    explanation: {
      pros: [
        "Wide Killer Range, High Dmg, even slight aoe nuking",
        "Just stupid reliable as a yang gengetsu (almost, but not quite) equal, which is by far her best role (she is flexible enough to play the other ones)",
        "Stupidly consistent support and breaking in addition to unique card options (flexibility) and unique pros+util (more flexibility)",
        "Huge dmg to Res complements said buffs and damage (the even more flexibility in question)"
      ],
      mixed: [
        "Wants more debuffs through cards",
        "Very Late Breaks hurt AoE SC Damage if used as the nuke"
      ],
      cons: [
        "Generally lacking in buffs and debuffs found in her kit, similar to mvmu without debuffs",
        "Lacking utility to compliment her remaining versatility forcing other good options (example: needs to pair with unit who already doesnt lack p because no party p, also needs acc because no party acc between gauges, etc. Just less freedom compared to gengetsu)"
      ],
      nitpick: [
        "should have been Mamizou"
      ],
      extra: [
        "NOTABLE PAIRINGS (Not included in tiering): Cz2. She is Cz2's real girlfriend."
      ]
    }
  },
  {
    name: "C5= Yuuka",
    img: "c5= yuuka.webp",
    tier: "A",
    opts: { dbf: true, e: true },
    explanation: {
      pros: [
        "Perm Yin Def Down being permanently usable always, easy-to-utilize skill matchups that assists her LW damage",
        "Really good damage in LW which is further supported by the bulk debuffs in skill and Damage to Res + Killer"
      ],
      cons: [
        "The usual Debuff having absolutely zero buffs makes her role of AoE nuking super gutted, AoE primary killer is also really bad so with that paired, she can't really nuke as well as Shecc/Nursen/Flutemu with the same issues (can still nuke in prim anti with decent support)."
      ],
      mixed: [
        "Can stun but... her stuns aren't exactly reliable outside of LW which is still good utility but inconsistent so it just exists (as if you'll ever use this outside of ds120/ebr)",
        "Isn't immune to paralyze herself (lol)",
        "Yin freeze... no one is yin freeze (oh I wonder). She doesn't need to use skill 1 but in that case, she would need a 7/7 breaker"
      ],
      dates: [
        "Last updated 7/12/2026"
      ]
    }
  },
  {
    name: "C3' Nemuno",
    img: "c3' nemuno.webp",
    tier: "A",
    opts: { e: true, dest: true },
    explanation: {
      pros: [
        "Decent Crit Buffs throughout her Kit Complemented by her Rank IIs",
        "Super High Damage on Killer"
      ],
      cons: [
        "Lacks Accuracy Buffs on AoEs and Debuffs so Everything Above is 100x Worse. G3's Buffs fall off a Cliff."
      ],
      boons: [
        "Has her P and Anom Inflict Skill Seperated making her MUCH better for Duos. This is combined with Competent Buff Counts on Gauge 1+2 makes her actually not bad for Duos.",
        "Has Full Anom Immunity (lol)"
      ],
      mixed: [
        "AoE Benefits Very Little from Crit Acc II Meaning there's 0 Damage Amp and her AoE Damage Falls off a Cliff Unless you hit Niche Killers"
      ]
    }
  },
  {
    name: "C3≦ Komachi",
    img: "C3less than or equal to Komachi.webp",
    tier: "A",
    opts: { supp: true, e: true },
    explanation: {
      pros: [
        "Extremely Good Support, up to 1.3k Yin Atk stat for free almost lol"
      ],
      boons: [
        "Great Raw Damage",
        "Weirdly realistic as she has proven herself to be"
      ],
      cons: [
        "Terrible Killers",
        "Terrible Breaks, Mid Util (Where Party Barr????)"
      ],
      extra: [
        "Kinda @"
      ]
    }
  },
  {
    name: "C3≦ Hisami",
    img: "c3lte hisami.webp",
    tier: "A",
    opts: { spd: true, e: true },
    explanation: {
      pros: [
        "High Damage Output on her Last Word, Further Supported by Good Buff & Support Counts Throughout her Kit"
      ],
      cons: [
        "Simply Doesn't Have the Buffs/Universal Damage to Warrant a Higher Placement on top of being rather Awkward to use while having a generic Dmg to Eff Slop Kit"
      ],
      mixed: [
        "AoE Killers... and damage are a little lower than where you'd Want them to be",
        "She is a 6/4/7 Breaker with 2 AoE Burn on her First Skill + Quick which can make Effectively Pairing with her Awkward as you really want to Outspeed her to make the most of her kit"
      ],
      boons: [
        "High Accuracy Support throughout her Kit"
      ]
    }
  },
  {
    name: "C3∫ Yachie",
    img: "c3int yachie.webp",
    tier: "A",
    opts: { spd: true, e: true },
    explanation: {
      pros: [
        "Kit's Practicality is Saved by High Damage to Res, Innate Def Down, and Seperated Inflict and P Skills making her duos far more viable",
        "Functions as a great Dest Support thanks to her Crit Acc buffing and otherwise decent utility (party 1.2p)"
      ],
      cons: [
        "Bad p0 AoE killers do hold her back quite significantly",
        "Just has no Accuracy or Crit Atk throughout her kit exasperating all her problems"
      ],
      boons: [
        "LW Breaks 7",
        "Has party unbind and CD reduce as well... for some reason"
      ],
      mixed: [
        "Generally doesn't have enough buffs for full consistency between all gauges, notably being a problem for her last word despite having def down.",
        "Notably numbers-locked as her raw damage just isn't high enough, especially as she doesn't benefit at all from her Crit Acc II or crit acc at all, making her highly reliant on outside support"
      ]
    }
  },
  { 
    name: "Laa1 Sakuya", 
    img: "laa1 sakuya.webp", 
    tier: "A", 
    opts: { atk: true, e: true },
    explanation: {
      pros: [
        "Great Damage with Good Killers throughout her kit, complemented by Good Overflow",
        "Decent Utility in All Aspects"
      ],
      mixed: [
        "Support/Buffs are somewhat Below Average for her Tier. Notably lacking in Agility buffs (which she requires a lot of for her LW)",
        "Has P issues which hurt her damage/breaking roles a good deal"
      ],
      cons: [
        "Lacking Def Down exacerbates all these issues"
      ],
      nitpick: [
        "Gimmicks are Very Mid"
      ],
      extra: [
        "This character’s kit is rather generic and she is basically the epitome of S. Decent in all aspects without true flaws but lacks anything to be higher.",
        "Note: Counts as 2 units for Yukkuri and Genic skills"
      ]
    }
  },
  { 
    name: "Lm1 Maribel (Mugetsu)", 
    img: "mugetsu.webp", 
    tier: "A", 
    opts: { spd: true, r: true },
    explanation: {
      pros: [
        "High-Damaging Last Word with Early Breaks and Debuffs",
        "Powerful Yang and Crit Support throughout all Gauges thanks to her Kit and Card Options",
        "Generally Great Party P and Breaking Utility (7/4) also supported by having Good Debuffs on All Attacks"
      ],
      mixed: [
        "In general, she will tend to struggle if you burn her skills early as her last word buffing isnt very helpful at enabling her own nuking",
        "Niche Resonance limits pairing and doesn't give as much Damage Amplification vs. Modern Rank II-Era Buffs"
      ],
      cons: [
        "Having Bad Self Anomaly Infliction is a genuine concern now as it can really limit her pairings, especially seeing as her AoE lacks a Poison Break thus hurting her role as a Universal Yang Buffer",
        "Horrible AoE Spellcard Damage"
      ],
      nitpick: [
        "Can't Quite take advantage of her Excessive Crit Acc Buffs",
        "Needs to use extremely rare and tedious to grind cards to get her Ekari tier support (not accounting tediousness of cards into tiering it is just annoying)",
        "Not Freeze/Para Immune"
      ]
    }
  },
  { 
    name: "L80 Kokoro", 
    img: "l80 kokoro.webp", 
    tier: "A", 
    opts: { r: true, atk: true },
    explanation: {
      pros: [
        "Great Damage Output Across the Board",
        "Good Utility (7 AoE Breaks), Good Self Buffs"
      ],
      mixed: [
        "Killers are Passable but flawed (similar to Sprae)",
        "Tends to have Weirdly Selfish Buffs"
      ],
      cons: [
        "Wants more Innate Debuffs (UNLESS YOU PULL HER BANNER CARD, WHICH CAN REMEDY THAT)"
      ]
    }
  },
  {
    name: "L80 Nue",
    img: "l80 nue.webp",
    tier: "A",
    opts: { r: true, spd: true },
    explanation: {
      pros: [
        "Good G3 + LW killers when used with her anthology card similar to L80 Kokoro"
      ],
      cons: [
        "AoE spellcard tends to fall flat even with the Star/Light +4 Crit card as even with the double sync as they are just not that useful for her realistic damage due to bad numbers, made infinitely worse due to having 0—yes ZERO supports. The closest one that works is Mugetsu but Mugetsu basically doesn’t have a Rank II so that falls flat due to aforementioned bad realistic AoE damage"
      ],
      mixed: [
        "Good buff cheese for herself when paired with proper cards—however they are almost all selfish, hurting her supporting role",
        "Has next to no util meaning she doesn’t really have a role as a supporter despite her speed"
      ],
      extra: [
        "All in all her kit is still quite good even if it’s 2025 kit philosophy and if she was poison most of these could easily be fixed and she could be above shecc but the combination of all these issues makes her unrealistic at best. Too bad Yang/Blind is basically extinct"
      ]
    }
  },
  {
    name: "L80 Ran",
    img: "l80 ran.webp",
    tier: "A",
    opts: { r: true, def: true },
    explanation: {
      pros: [
        "100% Stored Power to Double Damage for the Party is always good to have",
        "7 Poison break + quick",
        "For this tier, last word is quite fantastic raw damage wise. Being the new highest f2p nuke on full killer."
      ],
      cons: [
        "The lack of buffs noteably harms her aoe resulting in it being largely useless, both for breaks and damage, despite its relatively great base damage at cap",
        "Slowest unit in the game despite 4 break aoe."
      ],
      mixed: [
        "Entire kit, while having damage (especially lw) generally lacks so many buffs she is incapable of matching majority of units even with stored power (just like mv patchy)"
      ],
      extra: [
        "This character would be in low B maybe C if it wasn’t for the stored power. ",
        "Usage: This character like EX++ for EBR purposes but is soo generic in terms of DS. Her AoE is just dead and she’s meant to break 7 on turn 1 but she also needs to pop all skills to make it worth it (buffs wise and her quick). Her t2 LW damage dies instantly without skill 2 which is a major problem because even with stored power it’s not that great thanks to eff dmg issues and lacking every single buff all at once every gauge. ",
        "You either run nysen + 5sp bot or die trying (or just..idk...hit eff+killer on the easiest ebl in the game (seriously) or have all these ignored and become a 120 bot)"
      ]
    }
  },
  {
    name: "L80 Remilia",
    img: "l80 remi.webp",
    tier: "A",
    opts: { atk: true, r: true },
    explanation: {
      pros: [
        "AoE Spellcard and Last Word are capable of Nuking thanks to high damage floors pairing with her new buffs. Gauge 3 is especially practical now due to 6 lines of killer and innate def down, all supported by good damage to Eff and Res along with Atk Anoms that lets it all actually usable. (Also Prae Cards for her AoE making her buffs between gauges actually great)",
        "AoE Spellcard breaks 3 types of anomalies with good overflow (what) making her duos actually practical"
      ],
      cons: [
        "Generally has very bad killers meaning the practicality of her kit, even with her buffs, is tenantive",
        "Elemental Spread is Disjointed",
        "Effectively 0 Util outside of randomly breaking 7 burn on a single enemy on her AoE making her just a weirdly practical damage bot. Further supplanted by having her Burn Inflict be tied to her Def Down II skill which you really don't want to waste"
      ]
    }
  },
  {
    name: "A7& Yuyuko",
    img: "a7& yuyuko.webp",
    tier: "A",
    opts: { supp: true, ex: true },
    explanation: {
      pros: [
        "Great Consistent Yin Support throughout her kit, backed up highly with the existence of the FWaN card making her act like a mini Cs2 for Yin Hard units",
        "Good additional Utility throughout her Kit"
      ],
      cons: [
        "Genuinely held back by her killers in spite of having high damage with said killers"
      ],
      nitpicks: [
        "No dmg to eff/res is kinda lol but it doesn't reallly matter"
      ],
      mixed: [
        "Will want much more P and Crit Atk to maximize her breaking and damage, which is fine for trios but prevents her from going higher"
      ]
    }
  },
  { 
    name: "A8& Eirin", 
    img: "a8& eirin.webp", 
    tier: "A", 
    opts: { ex: true, tec: true },
    explanation: {
      pros: [
        "Has 7/7 Breaks like any competent Tec unit with a great amount of Agi to necessitate it."
      ],
      mixed: [
        "While her killers are AWESOME, her damage tends to be very bad. She is too fast to be used as a nuker 99% of the time. Low scaling and doesn't even have Dmg to Eff or Res"
      ],
      cons: [
        "In addition to having subpar damage her support is also pretty bad, mostly on gauge 2. So she tends to die there as she generally has nothing to work with on that gauge."
      ],
      dates: [
        "Last updated 21/12/2026"
      ]
    }
  },
  {
    name: "A9& Yuuka",
    img: "a9& yuuka.webp",
    tier: "A",
    opts: { dest: true, ex: true },
    explanation: {
      pros: [
        "LW Damage is Quite Good even on Neutral with Good Killers",
        "Overall Decent Buffs/Util across her kit. 7 AoE Poison Breaks are obviously good, even if she's usually going last"
      ],
      cons: [
        "AoE Damage can be very Hit or Miss."
      ],
      mixed: [
        "Randomly Selfish Buffs make her annoying for team support"
      ],
      extra: [
        "I already know theres gonna be a lot of questions on this, but basically any role she tries to fulfill will usually fail.",
        "Aoe breaks -> not enough support or speed usually",
        "damage -> lol what aoe damage",
        "Her kit is yang mv kokoro if it was just worse because she fails on everything kokoro uses to just skate by. However when paired with the right people (and with new cards) she can go off hence her being raised."
      ]
    }
  },
  {
    name: "A12.5& Hatate",
    img: "a12.5& hatate.webp",
    tier: "A",
    opts: { dest: true, ex: true },
    explanation: {
      pros: [
        "STUPID Damage Potential, even on Wood Res, 4 NLM Lines"
      ],
      cons: [
        "Generally Lacks Utility"
      ],
      mixed: [
        "While Support is Overall Passable, requires a significant helping hand in most buffs (most notably crit)",
        "Killers are Below Average at Best"
      ],
      extra: [
        "She is used as a joker card; you throw her into any stage to nuke and she doesn't do much else.",
        "That nuke is great though"
      ]
    }
  },
  { 
    name: "A16& Satono", 
    img: "a16& satono.webp", 
    tier: "A", 
    opts: { ex: true, spd: true },
    explanation: {
      pros: [
        "Wide Killer Range and Good Buff Counts on All Gauges give her a Good Damage Floor on her AoE and Last Word, not Lacking in any Major Count",
        "Good Acc and Barrier sustainability leads to Good Consistentcy/Buffs throughout Performance to Back Up her Damage Role"
      ],
      boons: [
        "Immortal vs. 1 unit"
      ],
      mixed: [
        "Below Average Support, mostly for Crit Atk, along with a Bad Skill 3 Gimmick hold back her role as anything but a Damage Bot",
        "P Issues can hold back her AoE",
        "6/3 (Average) Breaks that are Late (No Overflow) on her Quick skill basically means you either ignore her First Skill or pair her with Someone who can Outspeed Her and Break for Her to maximize her damage. Thankfully her First Skill is largely ignorable if pairing with a 7/7 breaker who breaks on their own but this can limit team comps nonetheless."
      ],
      cons: [
        "Low Def Down, even with her BIS, which can hurt her Damage due to Late Breaks and Mediocre Gauge 2 Buffs",
        "AoE only has Youkai Killer on 1 Line, with an overall low Damage Ceiling even with Full Overlap. This plus her reliance on Dmg to Eff and Mid G2 Buffs hurts her Damage Role as her AoE will sometimes just... fail."
      ]
    }
  },
  { 
    name: "A16.8& Kasen", 
    img: "a16.8& kasen.webp", 
    tier: "A", 
    opts: { ex: true, dest: true },
    explanation: {
      pros: [
        "As of writing, the highest damage of any exfes across both lw and aoe supported by 3t damage buffs like ex kosuzu and decent-ish buffs between gauges thanks to mv shion ds card (tldr good damage role for a) also has  a debuff card for her last word"
      ],
      mixed: [
        "Similar to Gun Nemuno her rank I buffs aren't actually that good. mostly on g2. really needs to be carried to work.",
        "Killer range is kinda mediocre and her base crit acc isn't great either which can limit use"
      ],
      cons: [
        "Has zero burn inflict on her skills meaning she can't even really be carried by cs2 requiring her to pair with a 7/7 like froyo, live remi, or yuyukata. In general she has 0 utility role."
      ],
      extra: [
        "Very low A. Subject to drop at first signs of failure due to having very low utility or support and generally being overly reliant on 3 units."
      ],
      dates: [
        "Last updated 6/11/2026"
      ]
    }
  },
  {
    name: "F1.-5 Sanae",
    img: "f1.-5 sanae.webp",
    tier: "A",
    opts: { supp: true, b: true },
    explanation: {
      pros: [
        "Great Yang Hard Support especially post Koapatchy D-Card (her LW has 11 Yang Atk lol)",
        "High Damage across her AoE and Last Word"
      ],
      cons: [
        "Having Disjointed Elements across her AoE and Last Word with very few innate debuffs limits her a lot.",
        "Needs more Crit Attack Buffs to Maximize Use"
      ],
      mixed: [
        "Lacking Youkai on the Primary Lines of her Attacks Limits her overall universality",
        "Utility is somewhat below average aside from Barrier Support. Notably being very P-Needy."
      ]
    }
  },
  {
    name: "D8.-5 Flandre",
    img: "d8.-5 flandre 1.webp",
    tier: "A",
    opts: { dest: true, b: true },
    explanation: {
      pros: [
        "Great Damage Across the Board, Further Amplified by Great Card Access",
        "Capitalizes off Good Self Buffing and Utility"
      ],
      cons: [
        "Completely Incapable of Breaking Burn",
        "Usually Limited to just Water Enemies as she is entirely Water"
      ],
      mixed: [
        "Tends to Want more Yin Atk"
      ],
      extra: [
        "@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@",
        "Because EX Kosuzu was so good we needed a second one"
      ]
    }
  },
  {
    name: "F1;4 Marisa",
    img: "f1;4 marisa.webp",
    tier: "A",
    opts: { dest: true, b: true },
    explanation: {
      pros: [
        "High Damage Across her Kit now supported by Real Element Consistency",
        "Good Yin and Crit Buffing Throughout her Kit lets her keep her damage between gauges"
      ],
      boons: [
        "Skill 3 is Effectively Disposable allowing for freedom of use"
      ],
      mixed: [
        "Support is Below Average Throughout her Kit",
        "Killers are also Below Average"
      ],
      cons: [
        "Has P and Acc Issues and Lacks Def Down"
      ],
      extra: [
        "ANOTHER generic slop BP unit effectively tethered to Cs2 that's just kinda average in everything but has no real notable quirks... great. Like every other bp unit except for Flandre, she's very low A and only here due to working with cs2. That said, her calcs and crit sustainability are genuinely good, so not a meme"
      ]
    }
  },
  {
    name: "B3 Shinmyoumaru",
    img: "b5 shinmy.webp",
    tier: "A",
    opts: { tec: true, u: true },
    explanation: {
      pros: [
        "7 Breaks across 2 gauges is huge util, complemented by high enough Agi",
        "Good Yang Support throughout her Kit"
      ],
      cons: [
        "Reaaally needs P support to actually have those aforementioned breaks and wants more acc overall"
      ],
      mixed: [
        "Good Damage is held back by subpar killers"
      ],
      extra: [
        "Not included in tiering, but actual use may prove difficult as there are few actual characters that work with her. Yang units with Party P that go after her with good AoEs are few and far between. Pink Flan, Ekari, Mv Sanae might work if you can get around the anomaly difference. Sadly Yang/Blind is an extremely underdeveloped archetype where the only characters are Gunko (no party p, is spd, bad killer) and mugetsu (is spd, bad killer). And freaki ig "
      ]
    }
  },
  { 
    name: "Lr Aya", 
    img: "zenki.webp", 
    tier: "A", 
    opts: { tec: true, u: true },
    explanation: {
      pros: [
        "Obscene Damage Across both her AoE and Last Word supported by Good Killers and a Shiny New BIS, along with having good self-sustainability.",
        "Spamming Debuffs across her kit makes her valuable on all 3 gauges supported by Fast AoE Breaks and Praecards. New D-Card helps her support too.",
        "Good Utility throughout her Kit"
      ],
      mixed: [
        "Killers, while Numerically Wide, are somewhat Unconventional in use. Would like to have Youkai Killer for Full Consistency, as her damage very quickly falls off killer.",
        "Being disjointed between Wood on AoE and Earth on her LW makes only one usable at a time, usually having her AoE being more valuable while her LW often can't be used to its full potential. Still, it has much use outside of just damage so it's okay.",
        "Breaks are just average (5/3) combined with not having innate 3p meaning you NEED to pair her with a burn inflictor with some party P rather than having her act as a psuedo-geng."
      ],
      cons: [
        "On top of the above issues, really needs more Yin and Crit Atk to maximize her damage.",
        "Res damage is honestly not great and she lacks a lot of the buffs to make up for it usually."
      ],
      extra: [
        "Very underrated character especially post rein and d-cards. A bit limited by killers (@@@) and pairings but otherwise tends to destroys stages that she hits killer on lol."
      ]
    }
  },
  {
    name: "T5 Rin",
    img: "t5 orin.webp",
    tier: "A",
    opts: { atk: true, u: true },
    explanation: {
      pros: [
        "High damage output on aoe and last word, further complemented by perfect praecard access making her easily coast by on killer",
        "Good buff counts across all gauges making her easy to support with someone like cs2# satori making her bona-fide A"
      ],
      cons: [
        "Doesn't really have a notable util/support role to speak of while her damage numbers aren't enough to warrant an uptier"
      ]
    }
  },
  // start of B tier
  {
    name: "C3 Kagerou",
    img: "c3 kagerou.webp",
    tier: "B",
    opts: { atk: true, e: true },
    explanation: {
      pros: [
        "High Supportive Capabilities Throughout her Kit, being Especially Consistent in the Yang Atk Aspect while keeping up Good Crit Buffs as Well",
        "7/4 Breaker that agrees with its role (i.e. agi scaling + quick) lets her actually be a good Yang Driver Between Comps",
        "High-Damaging AoE Spellcards and Last Word lets her be more than just a support bot"
      ],
      mixed: [
        "Will have P Issues Between Gauges making her breaking and damaging roles less consistent"
      ],
      cons: [
        "Solo LW with bad Gauge 3 Support Again so everything goes in the gutter",
      ],
      extra: [
        "Perhaps the best Solo LW with potential to be decent in trios as a mini freeze-getsu but seems to have problems with p and maybe non-eff damage. Being Freeze is almost a con in and of itself due to lacking proper pairings making her support less universal but i guess have fun in your c3 yuyuko comps. Would be high SS with an AoE LW like Villain. Sad."
      ]
    }
  },
  { 
    name: "C3 Cirno", 
    img: "C3 cirno.webp", 
    tier: "B", 
    opts: { spd: true, e: true },
    explanation: {
      pros: [
        "Two freeze inflict skills, basically confirms her role as a great breaker",
        "Buffing between gauges is extremely useful"
      ],
      mixed: [
        "Damage on killer all around her kit is very good but it's limited to swimsuit and fairy content",
        "Last gauge buffing specifically tends to cause her to suffer"
      ],
      cons: [
        "for her role of a spam breaker, she runs into heavy p issues. Which makes her weirdly want another freeze breaker to break for her in her perfect content",
        "killer is still niche",
        "no instant fb or overflow or...anything. units she supports will really want that"
      ],
      extra: [
        "is c3 yuyuko shill pairing. another thousand buffs to yuyucoco!!!! she really is pretty average outside of that though and pairing with coco is uh...certainly not something in high demand. still, shes good at it + isnt ass at everything else so go off"
      ]
    }
  },
  {
    name: "C3 Miyoi",
    img: "c3 miyoi.webp",
    tier: "B",
    opts: { tec: true, e: true },
    explanation: {
      pros: [
        "Between Rank II Abilities, Regular Buffs, and Crit Debuffs, Great Party Support & Util",
        "Good Anomaly Breaking Ability",
        "Damage is now actually good post rebirth! Though only on swimsuit stages. Damage everywhere else is still bad."
      ],
      cons: [
        "Very Soupy Elements",
        "Card Reliant for Yang Debuffs"
      ],
      nitpick: [
        "Lacks Innate Crit Extention"
      ],
      extra: [
        "++++ Makes me feel lesbian"
      ]
    }
  },
  {
    name: "C3 Satori",
    img: "c3 satori.webp",
    tier: "B",
    opts: { def: true, e: true },
    explanation: {
      pros: [
        "Actually Good Damage thanks to Buffs and Rein, Excellent AoE Spellcard Nuke, Realistic Use Benefit",
        "Overall Decent Yang Buffs"
      ],
      mixed: [
        "Lacks Util or a Role outside being a Glorified Damage Bot"
      ],
      cons: [
        "Extremely Bad Breaking Ability",
        "Lacks Crit Atk or Good Support outside Yang Atk II"
      ],
      nitpick: [
        "ST Anim is unreasonably long"
      ]
    }
  },
  {
    name: "C3 Joon",
    img: "c3 joon.webp",
    tier: "B",
    opts: { tec: true, e: true },
    explanation: {
      pros: [
        "Very High Utility, between Breaking, P, and Debuffing"
      ],
      mixed: [
        "Middling Damage Support Outside P and Acc (requires extends)"
      ],
      cons: [
        "Severe Killer & Dmg to Eff Bottleneck limits damage and versatility"
      ],
      extra: [
        "Util unit when Util..",
        "Solo Clears 4 Ele Ex",
        "Note that while her support does seem crazy at a first glance things like her crazy party p aren't very necessary nowadays as most modern units are p sufficient and what other stuff she has can be replaced by lots of better people."
      ]
    }
  },
  {
    name: "C3 Reimu",
    img: "c3 reimu.webp",
    tier: "B",
    opts: { spd: true, e: true },
    explanation: {
      pros: [
        "Self Sufficient in Yang & Agility Buffs Especially",
        "Extremely Strong AoE Spellcard Damage, Decent LW Damage",
        "Great Debuffs and Utility, reasonably good support."
      ],
      cons: [
        "Lacks AoE Anomaly Breaks",
        "Lacks Crit Atk"
      ],
      mixed: [
        "Considerable Dmg to Eff Issues"
      ],
      extra: [
        "@ except it's c3 cirno"
      ]
    }
  },
  {
    name: "C3 Marisa",
    img: "c3 marisa.webp",
    tier: "B",
    opts: { supp: true, e: true },
    explanation: {
      pros: [
        "Very strong support, especially for yang. High Utility",
        "Thanks to rein and buff spam, her practical damage is quite good on heavily biased stages"
      ],
      cons: [
        "Poor Breaking Ability",
        "Terrible Killers Limit Use",
        "Dual Scaling Issues"
      ]
    }
  },
  {
    name: "C3 Youmu",
    img: "youmu.webp",
    tier: "B",
    opts: { tec: true, e: true },
    explanation: {
      pros: [
        "Yang Debuffs Everywhere makes her a great Yang Puzzle Piece",
        "Good Support and Anomaly Breaking gives her a more flexible role"
      ],
      boons: [
        "Very Abusable Crit Mods"
      ],
      mixed: [
        "High Damage Potential tied to middling killers & Crit RNG, leading to High Inconsistency"
      ],
      cons: [
        "Poor Elemental Distribution hurts Damage and Breaking"
      ],
      nitpick: [
        "RNG Anom Infl. on her LW",
        "AoE Breaking is a bit fucked",
        "Mid/Low SS on Swimsuit stages, low A-High B everywhere else"
      ],
      extra: [
        "(Former) QUEEN OF C3 DS STAGES"
      ]
    }
  },
  {
    name: "C3 Kyouko",
    img: "C3 (perhaps) Kyouko.webp",
    tier: "B",
    opts: { dest: true, e: true },
    explanation: {
      pros: [
        "Party 2 Crit II",
        "High Damage Potential, AoE can nuke"
      ],
      mixed: [
        "Buffs Could be Better"
      ],
      cons: [
        "Breaking Ability Lags Behind",
        "Befuddled by Dmg to Eff Issues and Poor Killers"
      ],
      nitpick: [
        "Nullify Anoms instead of literally anything useful"
      ],
      extra: [
        "@@@@"
      ]
    }
  },
  {
    name: "Cz1 Marisa",
    img: "cz1 marisa.webp",
    tier: "B",
    opts: { spd: true, e: true },
    explanation: {
      pros: [
        "High Damage Across her kit Supported by Good Debuffing Utility.",
        "High Self-Sufficiency in terms of Self Buffs, P, Barriers, Acc, means that though she is mismatched (Yang unit who targets yin, being yin/burn is unfortunate) she can generally be left to do her own thing."
      ],
      cons: [
        "4 Solo Spellcards mean that she can't AoE break at all, and can't do AoE damage at all. Because of this, she is the most prone to being unfavored in a stage and she is required to either go last or to bring an additional burn breaker with her.",
        "Party Support and Util in terms of Atk/Agi/Crit buffs is quite poor overall"
      ],
      nitpick: [
        "Slightly P Needy",
        "RNG in her self Barr"
      ],
      extra: [
        "@",
        "Solo clears 4 ele ex",
        "DS Solo Count: 13",
        "NOTABLE PAIRINGS (Not included in tiering): Mv Reimu, Gengetsu, Anyone who covers an AoE nuke that she lacks (C3 Yuyuko)"
      ]
    }
  },
  {
    name: "C5> Koishi",
    img: "PANK KOOSH.webp",
    tier: "B",
    opts: { dest: true, e: true },
    explanation: {
      pros: [
        "Stored Power can give the party 75% more damage, complimenting her personal damage as well",
        "Great Stun Utility",
        "Good Anomaly Breaks"
      ],
      mixed: [
        "She buffs Yang Def as a Slice unit while having very slow Agility buffing",
        "Effectively Mono Earth & Mixed Elements"
      ],
      cons: [
        "Poor Killers, Spellcard Damage tends to be Ass (ST Card is decent but that AoE...)",
        "Terrible Consistency & Buff Issues - She is a Resource Sink",
        "Lacks Accuracy & Crit Accuracy outside of Crit Acc II. Lacks debuffs at all."
      ],
      nitpick: [
        "Looks meh"
      ],
      extra: [
        "All her buff and consistency issues RUIN all practice stuff"
      ]
    }
  },
  {
    name: "C5> Flandre",
    img: "flanny.webp",
    tier: "B",
    opts: { dest: true, e: true },
    explanation: {
      pros: [
        "Self Sustainable with Buffs",
        "High Damage Potential on Last Word and AoE"
      ],
      cons: [
        "AoE damage will be very inconsistent due to refusing to commit to being either Fire or Wood",
        "No Accuracy",
        "Poor Killers, needs help in Crit Accuracy"
      ],
      extra: [
        "@@"
      ]
    }
  },
  {
    name: "C5> Eiki",
    img: "spring eiki.webp",
    tier: "B",
    opts: { e: true, tec: true },
    explanation: {
      pros: [
        "Good enough Buffs and Support",
        "Good Utility and Breaking",
        "Dmg to Eff and Res contributes to very high damage when hitting killer"
      ],
      cons: [
        "Lackluster Killers; Nigh unusable outside of God content",
        "Lacks Crit Atk and Rank I Buffs in General"
      ],
      boons: [
        "AoE SC having p0 killer and anomaly break helps a lot"
      ],
      nitpicks: [
        "Card reliant for def down"
      ],
      mixed: [
        "Mixed bullet type can lead to easily being shafted"
      ],
      extra: [
        "----- AWFUL theme",
        "Against God: LW > L0g Sanae",
        "When not against god: Damage < Lr Nitori",
      ]
    }
  },
  {
    name: "C3' Seiga",
    img: "C3' Seiga.webp",
    tier: "B",
    opts: { e: true, tec: true },
    explanation: {
      pros: [
        "Valuable and unique gimmicks",
        "Blatantly overpowered breaking ability"
      ],
      cons: [
        "Generally lacks Rank I buffs to a sad degree.",
        "Lacks Def Down I on LW causing rank ii def down to feel worse. Lacks buffs in general, limiting her use.",
        "The Worst, and I mean the worst Dmg to Eff issues in the game. Almost completely unusable outside of killing SPECIFICALLY the water enemy, which completely ruins majority of her viability"
      ],
      nitpicks: [
        "Spellcard Animations are just so so slow"
      ],
      mixed: [
        "Can't use Crit Acc/Eva buffs",
        "Killers hit more than you'd expect but are too unconventional to be useful 90% of the time. While her damage potential is high she is very inconsistent in this manner."
      ],
      extra: [
        "Seiga is a unit that *should* have most aspects of a competent kit. But in practice she is basically just a breaker. A good breaker, but still.",
      ]
    }
  },
  {
    name: "C3' Junko",
    img: "C3' Junko.webp",
    tier: "B",
    opts: { spd: true, e: true },
    explanation: {
      pros: [
        "Hilarious damage for being fully neutral. AoE has very very high damage potential."
      ],
      cons: [
        "Shitty breaking is not complemented by her speed!",
        "Set up is so horrendously bad"
      ],
      nitpicks: [
        "Junko is yet again ruining her personality for the sake of \"haha bunny mommy\""
      ],
      mixed: [
        "Damage has huge variance due to dedicating most of her kit to RNG Crits while she lacks consistently good killers outside EBL content",
        "Support is not useless, but very underwhelming.",
        "(use mugetsu)"
      ],
      extra: [
        "Her mega neutral nuke is the only thing keeping her in A since we value neutral damage a lot. This character needs a looot of support to actually work though. Her AoE is also quite good on killer but less reliable."
      ]
    }
  },
  {
    name: "C3≦ Clownpiece",
    img: "C3less than or equal to Clownpiece.webp",
    tier: "B",
    opts: { dbf: true, e: true },
    explanation: {
      pros: [
        "Burn + Good Perma + Def Down II Abilities are very good",
        "Stupid AoE Damage Potential"
      ],
      mixed: [
        "Wants more Innate Def Down I to Capitalize on said debuffs",
        "So Many Evasion Debuffs and Crit Acc Up instead of being more useful"
      ],
      cons: [
        "Extremely Bad Killers",
        "Needs and Wants More Buffs and Support"
      ],
      nitpick: [
        "8-Head"
      ],
      extra: [
        "@@@",
        "Unironically this unit is god tier at 5sp. Pop her skill 1, switch to cs2, win. This is just tiering her the same as everyone else but really this unit can be a lot higher with that technicality. "
      ]
    }
  },
  {
    name: "Cb3# Youmu",
    img: "cb3 youmu.webp",
    tier: "B",
    opts: { dest: true, e: true },
    explanation: {
      pros: [
        "One of the best killer in the game and l0g level damage on a last word with proper play.",
        "Good support, letting her be both a supportive unit and a nuker"
      ],
      mixed: [
        "Unlike the other full st spell unit, her aoe anoms are just limited to skill, which automatically forces trios (unlike cz1)",
        "Lacking on important buffs she wants to have for a pure supportive role (accuracy)"
      ],
      cons: [
        "Back to the lack of an aoe spell, she has the exact same flaws that cz1 had without any of the additional utility that cz1 abused (burn + def down) to make up for that, trading it for damage"
      ],
      extra: [
        "She is basically just Cz1 that trades in all the utility for... more damage... which Cz1 wasn't lacking in to begin with"
      ]
    }
  },
  {
    name: "Cf1# Reimu",
    img: "ny reimu.webp",
    tier: "B",
    opts: { spd: true, e: true },
    explanation: {
      pros: [
        "Very high, yet weirdly unreliable last word nuking.",
        "Attack anoms help a lot for her damage consistency in achieving her heights."
      ],
      cons: [
        "While her last word works fine, her aoe is especially lacking in killer. With some of the worst killer for a nuking aoe in the game and lacking the raw damage to make it nuke outside of killer content. She has all other facets of a strong aoe nuke role, but this is her massive flaw keeping her in the lower tiers."
      ],
      mixed: [
        "Is yin, poison, extremely fast, and with selfish agi. Making her very difficult to play around in general. Even beyond normal tiering standard."
      ],
      extra: [
        "Remember everyone, a lastword will probably kill even if it hits 17mil or 3mil. But if your aoe isnt solid you will suffer in the current era.",
        "Earlier unreliable was used to describe her lw, this is due to her last word having high innate crit acc and her having high crit acc buffs without being 100% at cap. Meaning one must be quite good at ensuring she has no issues with crit acc.",
        "Her only time shes duod was with maidkasa in the easiest stage in 2 years in a 5 action comp and youre telling me her ass is supposed to contend with cz2 yikes."
      ]
    }
  },
  {
    name: "L10.1 Marisa",
    img: "idol_marisa.webp",
    tier: "B",
    opts: { atk: true, e: true },
    explanation: {
      pros: [
        "Great buffs to self and party ",
        "When biased, damage is quite useful and consistent if barely just enough"
      ],
      mixed: [
        "Breaking ability is very questionable ",
        "Nuking ability is high but very hard to obtain",
        "Killers are very restrictive "
      ],
      cons: [
        "Poor accuracy placement",
        "Lacks defense down and Damage to effective weighted"
      ]
    }
  },
  {
    name: "L10.1 Youmu",
    img: "l10.1 Youmu.webp",
    tier: "B",
    opts: { spd: true, e: true },
    explanation: {
      pros: [
        "Decent Effects + Cards",
        "High Damage Potential"
      ],
      boons: [
        "Self 2 Bind Cleanse on LW-Pre Eff"
      ],
      mixed: [
        "Rather Mid ability to restore on buff cleanse",
        "Acc is tied to long CD skill and is 2t"
      ],
      cons: [
        "Dmg to Eff Issues",
        "Unimpressive Killers",
        "Extremely Bad AoE"
      ],
      nitpick: [
        "That fucking sound effect that i HATE",
        "Bad Gimmick"
      ],
      extra: [
        "Overall she is extremely bottlenecked by killer, no utility to speak of to make it worth it either."
      ]
    }
  },
  {
    name: "L10.1 Sakuya",
    img: "l10.1 Sakuya.webp",
    tier: "B",
    opts: { e: true, dest: true },
    explanation: {
      pros: [
        "Big Last Word Damage supported by Damage to Eff and Res",
        "Great Crit Sustainability & Support"
      ],
      cons: [
        "Lacks Acc and P Sustainability",
        "Awful Buff Cleanse Restoration, Poor Breaking, and Bad p0 AoE Spellcard Killers make using her between gauges very challenging"
      ],
      boons: [
        "4 Para Inflict on Skill makes Pairing with her Much more Realistic"
      ]
    }
  },
  {
    name: "L10.1 Reimu",
    img: "idol_reimu.webp",
    tier: "B",
    opts: { e: true, tec: true },
    explanation: {
      pros: [
        "High Damage Across her AoE and Last Word backed up by NEW BISES FOR HER LW!! With her LW Being complimented with Good Yang Attack Buffs and a Versatile Def Down Skill",
        "Good Utility (Mostly Fast Breaking, Acc and P) with basically negative P issues for herself allowing herself to spam her attacks without concern for herself."
      ],
      cons: [
        "Lacks Crit Atk and Yang Attack throughout Gauges",
        "AoE Spellcard Killers are very narrow limiting her use severely"
      ],
      boons: [
        "Great Stall Ability"
      ]
    }
  },
  {
    name: "F1 Koishi",
    img: "f1 koishi.webp",
    tier: "B",
    opts: { tec: true, e: true },
    explanation: {
      pros: [
        "Wide Killer Range, Good Last Word & AoE Spellcard Damage",
        "Great Anomaly Breaks, lots of poison application.",
        "Great Self Setup"
      ],
      cons: [
        "Extremely Selfish, Lacks Good Support or Util",
        "Lacks crit buffs and p (she needs to boost a lot for her spellcards)",
        "Content mismatches often, wants to be in metal because harder to replace but lw becomes useless and vise versa in wood. Rendering half her \"kit\" useless at anytime."
      ],
      boons: [
        "Fast Anims"
      ],
      nitpicks: [
        "Primarily scales off Yang Def with a small Yang Def stat",
        "Her LW Poison Application has RNG"
      ],
      mixed: [
        "Questionable Skill Setup - While Quick helps with Breaks, it tends to hurt AoE nuking (even with that overflow)"
      ]
    }
  },
  {
    name: "Lm1 Maribel - Mima",
    img: "lm1 mima.webp",
    tier: "B",
    opts: { r: true, dest: true },
    explanation: {
      pros: [
        "High-Damaging Last Word supported by Attack Anomalies that she does a good job of Inflicting on Herself",
        "Good Party Crit Support, can turn anyone into a Dest unit thanks to her Resonance"
      ],
      mixed: [
        "Tends to be locked to only working against Moon Weak enemies due to Reliance on Damage to Eff"
      ],
      cons: [
        "Bad AoE Spellcard Damage Consistency is a real concern especially as it deadass needs Yang Attack buffs to optimize its damage???",
        "Support between Gauges is just bad. Has next to no Agility buffs, low Yin Attack buffs, and doesn't even have good Crit Attack buffs outside of Gauge 1",
        "Lacks Utility, especially seeing as she has Accuracy Problems between Gauges (outside of Last Word)"
      ],
      nitpicks: [
        "mid?",
        "? Not Freeze or Paralyze Immune"
      ],
      extra: [
        "@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@",
      ]
    }
  },
  {
    name: "L80 Patchouli",
    img: "l80 patchy.webp",
    tier: "B",
    opts: { def: true, r: true },
    explanation: {
      pros: [
        "Party Double Damage on Last Skill highly valuable and well-complemented by barrier restore"
      ],
      cons: [
        "Poor Elemental Spread limits use further",
        "Aside from her third skill, tends to lack party buffs and support overall throughout her kit"
      ],
      mixed: [
        "Absurd LW damage is tied to bad innate killers and lacking debuffs, thus making its actual use very limited"
      ],
      nitpick: [
        "Extremely Long Last Word"
      ],
      extra: [
        "Make Yuri Fanfic of your Enemies as Pregnant, Highest DMG In the Game (at the time) What did NN Mean by this?"
      ]
    }
  },
  {
    name: "L80 Miko",
    img: "l80 miko.webp",
    tier: "B",
    opts: { tec: true, r: true },
    explanation: {
      pros: [
        "++++++++ Hype moments and aura (said twice for dramatic effect)",
        "Great Killers, Nuking is quite good",
        "Party 2 Crit II is quite good, st crit def ii is more situational but fine",
        "Super Good Breaking From Skills/Aoe/Lw",
        "Dmg to eff and res"
      ],
      cons: [
        "Awful AoE Killers",
        "Lacking in typical yang buffs and debuffs",
        "Elements and bullet types (yes multiple) are horrendous"
      ],
      boons: [
        "Fairy Killer p0 on AoE (EB memes)",
        "90% Of lw is p0, so much of her lw trolling is okay"
      ],
      extra: [
        "SS for EB, low A everything else",
        "The gimmicky mid tier filled with hype moments and aura"
      ]
    }
  },
  {
    name: "L80 Kanako",
    img: "l80 kanako.webp",
    tier: "B",
    opts: { tec: true, r: true },
    explanation: {
      pros: [
        "Access to 7 Breaks + Quick + Able to break Multiple Types of Anomalies Immediately Skyrockets her Modern Usefulness as a Supporter",
        "Further Supplanted by Great Support and Buffs thanks to having amazing Anomaly Buffs and Great Support thanks to Rebirth and Anthology Card, along with her new Crit II on her Last Word",
        "All supplanted to help make her Last Word genuinely good in tandem with innate def down"
      ],
      cons: [
        "AoE Spellcard Damage still has no damage due to lacking p0 killer and ultimately leads to her remaining B",
        "Extremely Inconsistent Elements tend to limit her use severely"
      ],
      nitpick: [
        "Awful just abysmal spirit power economy"
      ]
    }
  },
  {
    name: "L80 Satori",
    img: "l80 satori.webp",
    tier: "B",
    opts: { dest: true, r: true },
    explanation: {
      pros: [
        "Genuinely Good Last Word Damage Supported by Dmg to Eff and Res, Atk Anoms and New Crit II along with Innate Def Down and Good Killers + Crit Acc"
      ],
      cons: [
        "AoE Spellcard Boasts High Theoretical Damage, Supported by Overflow and new P0 Killers, however its p0 Yin on an Otherwise Yang Unit makes it Excessively Difficult to Support in its Consistency. Further, the killer range itself it gains from Re2.0 is Lackluster, further making her damage role questionable",
        "Aside from Crit II on her Last Word, and Overflow on 2 Anomalies on her AoE, generally lacks Support and Utility through her Kit"
      ],
      mixed: [
        "Buffing Ability is simply Average, notably lacking on Agi between Gauges even with her 2.0 giving it Agi on her AoE"
      ]
    }
  },
  {
    name: "L80 Yuyuko",
    img: "mv yuyu.webp",
    tier: "B",
    opts: { tec: true, r: true },
    explanation: {
      pros: [
        "Wood Weakness Inflict is the crux of her tier allowing for basically anyone (herself included) to handle Gauge 3 without issue",
        "Good debuffing abilities complement her gauge 3 performance even further "
      ],
      cons: [
        "Buffing abilities are very behind standard, especially as a dual scaling unit. She simply can’t keep up with what she needs for consistent damage.",
        "Low damage ceilings in general (mostly on her aoe), low utility outside party Acc on boost lead to her having next to no presence outside gauge 3."
      ],
      mixed: [
        "Killer range is average at best and bad at worst as it is mostly carried by parallel presence killer"
      ]
    }
  },
  {
    name: "L80 Sanae",
    img: "Mv sanae.webp",
    tier: "B",
    opts: { atk: true, r: true },
    explanation: {
      pros: [
        "High Damage across her AoE Spellcard and Last Word, supported by Card Options and Fast Overflow",
        "Good Buffing and Utility Between Gauges, notably moreso with the new D card"
      ],
      cons: [
        "Elemental Disjointment between her AoE Spellcard and Last Word will hurt her, and as her LW is mixed Dual Element with non-negligible weight on her Laser lines means she can't take full advantage of the Barrier Status card hurting her in Duos",
        "Lacking Support for her Dual Scaling Buffs will drag her performance down. Will also want more Crit Attack Buffs"
      ],
      mixed: [
        "AoE Spellcard misses Youkai killer which can quickly make her damage fall off"
      ]
    }
  },
  { 
    name: "L80 Reimu", 
    img: "mv reimu.webp", 
    tier: "B", 
    opts: { r: true, spd: true },
    explanation: {
      pros: [
        "Last Word + AoE Damage are Consistently High, supported by Mvmu's Ample Debuffs",
        "D Sk2's Yang Def Down is Disposable allowing for Ease of Use, while her Sk1 has High Utility for All Gauges (yes party poison is util.) "
      ],
      cons: [
        "AoE Spell Targets Yin which can make pairing her difficult in modern stages (especially as she is Yang/Burn) seeing how modern stages tend to overnerf one of the defs",
        "Though Atk Anoms certainly help, she really tends to lack Yang/Crit Atk and even Agility between gauges as her Solo Buffs are quite mid. This can make her performance content where you don't hit both LW and AoE Eff (Sun/Star) fall off very quickly.",
        "This in general leads to her having a hard time in modern stages where she can't just out-util stages anymore because not only does she have bad innate buffs and support, but simply lacks Damage Amplification overall."
      ],
      nitpick: [
        "Lmao Eva II",
        "Poison Anoms are 1t and she is susceptible to para/freeze"
      ],
      extra: [
        "DS Solo Count: 18"
      ]
    }
  },
  {
    name: "A7& Yukari",
    img: "a7& yukari.webp",
    tier: "B",
    opts: { tec: true, ex: true },
    explanation: {
      pros: [
        "7/7 breaking ability with multiple options for anomaly breaking is obviously very strong and enables many comps"
      ],
      cons: [
        "Basically has 0 buffs throughout her kit and almost all of what she does have is selfish basically killing her tier instantly as, even with her amazing killer range, she is mixed and cannot buff herself to support it at all. Ruining both her damage role and her support role being somehow worse than EXPiece. So she is effectively just a breaker."
      ],
      mixed: [
        "Has P issues between gauges unless the stage inflicts anomalies that she gains P from which can limit said breaking niche"
      ]
    }
  },
  {
    name: "A8& Tewi",
    img: "a8& tewi.webp",
    tier: "B",
    opts: { dest: true, ex: true },
    explanation: {
      pros: [
        "Extreme damage to res is always appreciated "
      ],
      cons: [
        "Downright bad party buffs",
        "Below average utility in general",
        "Ultimately, she is an elemental soup. And since her damage isn't high enough at base without a great deal of help to make things work out with her damage to res, her damage will run into issue. She wants to be used in an earth stage in geng memes, but no promises."
      ],
      mixed: [
        "Her own personal buffing isn't ideal, but not bad"
      ]
    }
  },
  {
    name: "A10& Shizuha",
    img: "a10& shizuha.webp",
    tier: "B",
    opts: { dest: true, ex: true },
    explanation: {
      pros: [
        "Rather Good LW Nuke with Great Killers",
        "Great Buffing Throughout All Gauges, Further Amplified by Cards"
      ],
      cons: [
        "Low Innate Util",
        "No Debuffs"
      ],
      mixed: [
        "AoE Damage can leave more to be desires due to Average-ish Killers - Would Work w/ Atk Anoms but it's tenative. A lot of optimal use is in this aoe. HOWEVER on killer it is very good.",
        "Party Paralyze can be Annoying"
      ]
    }
  },
  {
    name: "A11& Kisume",
    img: "a11& kisume.webp",
    tier: "B",
    opts: { dbf: true, ex: true },
    explanation: {
      pros: [
        "Great Yin and Crit Debuffing Abilities throughout her Kit for High Damage Amplification, made More Versatile with a Seperated Quick Skill from her P and Anom Inflict Skill",
        "Reasonable Damage Supplanted by Good Killers and High Dmg to Res"
      ],
      boons: [
        "Actually Buffs Accuracy (Weirdly Rare for Dbf Units)"
      ],
      cons: [
        "Has Zero Buffs in her Kit leading to Heavy Reliance on Teammates"
      ]
    }
  },
  {
    name: "A12& Nazrin",
    img: "a12& nazrin.webp",
    tier: "B",
    opts: { atk: true, ex: true },
    explanation: {
      pros: [
        "Good Killers and Damage Across the Board",
        "Good Buffs throughout her Kit"
      ],
      cons: [
        "Lacks Agi Buffs",
        "Extremely Reliant on Dmg to Eff as her numbers tend to die without it (see seigun)"
      ],
      mixed: [
        "Breaking could be Better",
        "Reliant on Cards for Def Down",
        "AoE killers aren't bad but could be better"
      ]
    }
  },
  {
    name: "A12& Shou",
    img: "a12& shou.webp",
    tier: "B",
    opts: { spd: true, ex: true },
    explanation: {
      pros: [
        "Buffs All Relevant Stats without Huge Gaps, making her relatively easy to use"
      ],
      cons: [
        "Lacks Debuffs so her damage is quite limited (RHP's -1 def down only gets you so far)"
      ],
      mixed: [
        "Killers tend to be Unconventional for Consistent Use in Practice despite High Damage making her use more limited",
        "Tends to want more of Everything despite having good enough floors - most notably Yin Atk and Def"
      ]
    }
  },
  {
    name: "A15& Seiran",
    img: "a15& Seiran.webp",
    tier: "B",
    opts: { dest: true, ex: true },
    explanation: {
      pros: [
        "Very Good LW Damage with Killers that hit more than one would expect",
        "Overall Good Buffs"
      ],
      cons: [
        "Very Inconsistent AoE Damage",
        "Lacks Def Down or Accuracy"
      ],
      nitpicks: [
        "Bad P Economy"
      ],
      mixed: [
        "Breaks are a bit below Average",
        "Killers are still Very Unconventional and Inconsistent aside from God"
      ]
    }
  },
  {
    name: "A15& Clownpiece",
    img: "a16& clownpiss.webp",
    tier: "B",
    opts: { tec: true, ex: true },
    explanation: {
      pros: [
        "Killers hit more than you'd expect",
        "Exceptional Breaking Ability",
        "Actually Great Supportive Ability and debuffing somehow"
      ],
      cons: [
        "Tends to Fall Short in terms of Personal Damage due to low base power and dual setup issues",
        "No sources of Acc"
      ],
      mixed: [
        "She is mini-gengetsu in terms of breaking and support/util, HOWEVER as she lacks spd anoms she will require careful agi manipulation (for ds100) and/or stalling (for 120). This isn't too hard with Prae Cards and you can generally make it work however it might make some situations more difficult to work with than they should be"
      ],
      extra: [
        "Similar use to C8<< Kokoro wherein she has the gengetsu-esque util/support but falls short in terms of damage. Kokoro is still more realistically better but because we anti bias solo LW's (because those don't tend to work in practice) here she is."
      ]
    }
  },
  {
    name: "A15.3& Doremy",
    img: "a15.3& doremy.webp",
    tier: "B",
    opts: { def: true, ex: true },
    explanation: {
      pros: [
        "Overall Good Damage with Good Killers across the Board",
        "Good Overall Buffing Throughout her Kit makes said damage actually achievable, decent overall support/util in addition"
      ],
      cons: [
        "Extremely Disjointed Elements kills her practical immensely really ruining her."
      ],
      nitpicks: [
        "Evil Self Yin Atk on AoE"
      ]
    }
  },
  {
    name: "A16& Mai",
    img: "a16& smai.webp",
    tier: "B",
    opts: { tec: true, ex: true },
    explanation: {
      pros: [
        "7 Breaks is probably her best use",
        "Overall Decent Buffs throughout her Kit"
      ],
      cons: [
        "Lacks Good Killers"
      ],
      mixed: [
        "Largely Saddled by Self Buffs & Crit Acc buffs instead of being more useful. Bring someone who has lots of Barr Restore"
      ]
    }
  },
  {
    name: "A17& Flandre",
    img: "a17& flan.webp",
    tier: "B",
    opts: { heal: true, ex: true },
    explanation: {
      pros: [
        "Buffing & Breaking are good enough to be a strength",
        "Damage is extremely good on killer, notably capable of AoE Spell nuking"
      ],
      cons: [
        "Dual Scaling Issues (in other words, she is so unrealistic for her strengths it is considered a flaw)",
        "Extremely Selfish",
        "Unimpressive Killer Range"
      ],
      mixed: [
        "Despite her role, at last gauge she is like...not as good as every other gauge (save skills and @!)",
        "Notable; she has shown issues with damage to effective scaling in the past"
      ],
      nitpick: [
        "Not in WBaWC"
      ]
    }
  },
  {
    name: "A17.5& Kutaka",
    img: "a17.5& kutaka.webp",
    tier: "B",
    opts: { spd: true, ex: true },
    explanation: {
      pros: [
        "Very High Damage Potential, including extremely high res nuking akin to zanmu",
        "Good Support Across the Board"
      ],
      cons: [
        "No Instant Self 3p?? And Late Breaks Immediately hurts consistent usability",
        "Lackluster killers geniunely hold her back"
      ],
      mixed: [
        "Disjointed LW and Spellcard Elements can be a nuisance to deal with",
        "Reliant on Cards for Debuffs"
      ],
      extra: [
        "Note: ASSUMING you save up the dolls to get her to 150 luck for the bonus 1.0P on debut... Mid-High S?? Genuinely saves a lot of her practicals lmao just watch for AoE damage because off killer... yikes"
      ]
    }
  },
  {
    name: "A17.5& Yuuma",
    img: "a17.5& yuuma.webp",
    tier: "B",
    opts: { dest: true, ex: true },
    explanation: {
      pros: [
        "Good Last Word Damage, NLM lines are very easy to reach thanks to Party Crit Acc II (a large part of her use)"
      ],
      cons: [
        "Lacks Utility outside of 6 AoE Breaks (though she is going last), lacks Debuffs"
      ],
      boons: [
        "Absorbing P against All Anomalies lets her not be immediately shafted in any stage",
        "Immortal vs. Devils (lol)"
      ],
      mixed: [
        "AoE Killers are very Subpar (the Crit Acc II doesn't save it, at least not in a way that's deemed consistent enough for us right now based on calcs. Though this can be revisited and checked in practice.) Given her Agi, her AoE nuke should be her biggest role but until further experimentation it doesn't seem consistent enough to raise. Though again this can be revisited.",
        "Generally needs more buffs and support throughout her kit"
      ],
      extra: [
        "That's her 1st passive so she unlocks it at level 1 -> Immortal in vs l1 koa/E9 Remi. solos E9 Remi."
      ]
    }
  },
  {
    name: "A18& Misumaru",
    img: "a18& misumaru.webp",
    tier: "B",
    opts: { dbf: true, ex: true },
    explanation: {
      pros: [
        "Good Debuffing across Both Yin and Yang like B3 Eiki, usable on two gauges kinda like A12 Kogasa"
      ],
      cons: [
        "Lacks useful/tangible Offensive Buffs or Util outside of Debuffing "
      ],
      boons: [
        "Has guaranteed Stun on her AoE"
      ],
      mixed: [
        "Somewhat Subpar killers hold back her LW Damage"
      ]
    }
  },
  {
    name: "D8.-5 Marisa",
    img: "d8.-5 marisa.webp",
    tier: "B",
    opts: { atk: true, b: true },
    explanation: {
      pros: [
        "7/5 breaks with decent agi stats and agi anoms lets her act almost like a miniature Gengetsu",
        "Decent support throughout her kit, especially with access to praecard"
      ],
      cons: [
        "Somewhat low damage further hampered by extremely bad killers and a mediocre gimmick"
      ]
    }
  },
  {
    name: "E1;4 Sakuya",
    img: "e1.-5 sakuya.webp",
    tier: "B",
    opts: { dest: true, b: true },
    explanation: {
      pros: [
        "High Damage with a great Killer range backed up with an AoE nuke",
        "Good Buffs & Util to sustain her performance throughout her kit"
      ],
      cons: [
        "Generally just doesn't have the numbers or def down to be higher."
      ],
      extra: [
        "Very similar to wuika where shes better than the original, has good stuff in her kit (even if very formulaic) but entirely held back by numbers which would let her be s probably"
      ]
    }
  },
 {
    name: "R2.-5 Yuyuko",
    img: "r2.-5 yuyuko.webp",
    tier: "B",
    opts: { spd: true, b: true },
    explanation: {
      pros: [
        "Being Blessed with Atk Anoms, Good Killers, and Dmg to Res means she has actually achievable and good consistent damage across the board",
        "Overall Decent Support/Util"
      ],
      cons: [
        "Lacks Def Down"
      ],
      mixed: [
        "Self Anoms are only 2t",
        "Rainbow LW hurts a LW with a mediocre damage ceiling even more BUT it's fine because of dmg to res and having a good enough damage floor",
        "Breaks are So-So (Only 4 breaks at a time BUT it's 4 breaks on 2 gauges and she breaks 2 anomalies so it could be worse)"
      ]
    }
  },
  {
    name: "W1;4 Suika",
    img: "w1.-4 suika.webp",
    tier: "B",
    opts: { dest: true, b: true },
    explanation: {
      pros: [
        "Damage is higher than the original W1",
        "Buffs are also higher than the original"
      ],
      cons: [
        "Utility is just mid"
      ],
      mixed: [
        "Damage variance is still high as her p0 killers are still poop butt"
      ]
    }
  },
  {
    name: "F1;4 Koishi",
    img: "f1;4 koishi.webp",
    tier: "B",
    opts: { tec: true, b: true },
    explanation: {
      pros: [
        "Good Utility throughout her Kit, most notably Acc on AoE and 7/3 Breaks in her AoE (with 2p breaks making them actually usable by herself)",
        "Good Yang Atk and Def Buffs throughout her Kit (however her Agi usually won’t let her outspeed so her Yang Support is somewhat lacking)",
        "Competent Damage throughout her kit, abuser of Barrier Status Card, damage doesn’t fraud out immediately off eff. Fast breaks also enable AoE nuking."
      ],
      cons: [
        "AoE Killer leaves a lot to be desired even if not technically bad numerically speaking, killers in general are very heavily carried by Parallel Presence killer in her Last Word which is a known unstable range.",
        "Needs a good deal of Crit Atk and P to maximize her usage"
      ]
    }
  },
  {
    name: "D8;9 Yuyuko",
    img: "d8;9 yuyuko.webp",
    tier: "B",
    opts: { atk: true, b: true },
    explanation: {
      pros: [
        "Decently High Damage across her AoE and Last Word supported by Wide Killers",
        "Decent Buffs and Util throughout her Kit"
      ],
      mixed: [
        "AoE and Last Word can never hit 10 yin attack because her p0 has self -1 yin atk for some reason",
        "Found Presence Killer is not p0 on her AoE which can lead to large damage inconsistency unless she is already hitting secondary killers"
      ],
      cons: [
        "Though she follows A tier philosophy and kit metrics, generally just lacks the numbers to be higher, similar to the other battle pass units"
      ],
      extra: [
        "Usage: Her AoE is 75% of her value as it has found pres much like bp flan, plus it can break. Note this AoE is very backloaded and the Found pres is only on line 6"
      ]
    }
  },
  {
    name: "S2.-5 Satori",
    img: "s2.-5 satori.webp",
    tier: "B",
    opts: { heal: true, b: true },
    explanation: {
      pros: [
        "Atk Anoms and decent buffs allows her to have buffs coverage consistently through gauges, making her damage consistent to use"
      ],
      cons: [
        "No Anom inflict outside of LW (which is ass)",
        "Her damage is still low"
      ]
    }
  },
  {
    name: "B3 Raiko",
    img: "b5 raiko.webp",
    tier: "B",
    opts: { tec: true, u: true },
    explanation: {
      pros: [
        "Breaking is Good",
        "Buffs are Decent"
      ],
      cons: [
        "Poor Killers & Low Damage"
      ],
      boons: [
        "Sure-Hit on AoE break lines"
      ]
    }
  },
  {
    name: "B3 Seiran",
    img: "b3 seiran.webp",
    tier: "B",
    opts: { spd: true, u: true },
    explanation: {
      pros: [
        "Great Damage Across the Board with Good Killers",
        "Good Breaking, Debuffing, and Utility throughout her kit."
      ],
      cons: [
        "Noticeably more selfish than a lot of units of this tier, though augmented by Card Options."
      ],
      mixed: [
        "Can be reliant on damage to Eff, leading to Inconsistent Damage"
      ]
    }
  },
  {
    name: "Lr Ibaraki-Douji's Arm",
    img: "Lr Armpdn supp.webp",
    tier: "B",
    opts: { supp: true, u: true },
    explanation: {
      pros: [
        "Good Reliable Damage Complemented by Damage to Res and Good Killers",
        "Good Breaking",
        "Good Yin Support across her Kit, Atk Anomalies help her even more"
      ],
      cons: [
        "AoE Spell has worse (but not bad) innate killers, and even if she hits full killer it still isn't great in the damage department"
      ],
      nitpicks: [
        "Vulnerable to Burn",
        "Looks at me funny PART 2"
      ],
      mixed: [
        "Stuns aren't Guaranteed",
        "Noticeable Damage Ceilings limit Damage Potential",
        "Reliant on Cards for Debuffs"
      ]
    }
  },
  {
    name: "A12 Kogasa",
    img: "A12 Kogasa.webp",
    tier: "B",
    opts: { dbf: true, a: true },
    explanation: {
      pros: [
        "Very Competent Yin Def Down Debuffer",
        "Very Good Damage Potential on LW and AoE",
        "Decent Breaking",
        "Useful Across Multiple Gauges (Not limited to G3 like almost every other Dbf Unit)"
      ],
      cons: [
        "Lacks Atk Buffs"
      ],
      mixed: [
        "Decently High Damage held back by Restrictive Innate Killers (Albeit with Full Overlap)"
      ]
    }
  },
  {
    name: "A13 Seiga",
    img: "seiga.webp",
    tier: "B",
    opts: { dest: true, a: true },
    explanation: {
      pros: [
        "Amazing support and self buffs",
        "Incredible debuffs especially for a last gauge situation ",
        "Access to incredible cards that can completely change her role granting her flexibility ",
        "Great and reliable damage across the board",
        "Good breaking ability"
      ],
      cons: [
        "Requires additional accuracy ",
        "Tends to require help with spirit power despite Self 3p as her recovery is bad. AoE spell has a lot of damage/util so you'd like to spam it.",
        "Support is befuddled by buff remove being extremely common"
      ],
      nitpicks: [
        "Can't use her in yt thumbnails"
      ],
      mixed: [
        "Killers, while not that bad, tend to be on the inconsistent side ",
        "Boost scaling AOE spell makes her p problems more prevalent"
      ],
      extra: [
        "Best A-Verse & Fes. Solos star & water ex. Don't let her rarity fool you, she is a good sfes disguised as a fes"
      ]
    }
  },
  {
    name: "L1a Keine",
    img: "L1a keine atk.webp",
    tier: "B",
    opts: { atk: true, g: true },
    explanation: {
      pros: [
        "Very High Damage Output w/ Great killers across LW and AoE and Rebirth"
      ],
      cons: [
        "Completely and utterly reliant on cards. Innate support dies instantly without Praecard.",
        "No Anomaly Interactions Whatsoever, including lacking AoE anom breaks completely"
      ],
      boons: [
        "Has Party Acc (real)"
      ],
      extra: [
        "@"
      ]
    }
  },
  // start of C
  {
    name: "C3 Kogasa",
    img: "c3 kogasa.webp",
    tier: "C",
    opts: { atk: true, e: true },
    explanation: {
      pros: [
        "Very High Damage Potential within Swimsuit/Metal Content",
        "Very Fast Self Setup via Skills",
        "Good Breaking Ability"
      ],
      mixed: [
        "Party Acc is locked to her Gimmick Skill with long CD",
        "Saddled by Lacking Overflow & RNG Inlines"
      ],
      cons: [
        "Extreme Killer & Dmg to Eff Bottleneck Kills her Versatility",
        "Low Support, Low Utility, No Debuffs, and Lacks Buff Extentions",
        "Generally Ass AoE Spellcard Damage and Low Gauge 2 Buffs/Support make her effectively only usable for 1 gauge without heavy support."
      ]
    }
  },
  {
    name: "C3 Mystia",
    img: "C3 (perhaps) Mystia.webp",
    tier: "C",
    opts: { spd: true, e: true },
    explanation: {
      pros: [
        "Good overall Utility and Yin Buffing throughout her kit supported by 7 breaks and Great Card Options",
        "Both AoE spellcards feature high damage supported by 35% increased dmg to Eff and Res. Her damage and breaking skills now additionally have actual functionability within herself thanks to her new P restoration ability."
      ],
      mixed: [
        "Said damage is limited to subpar killers and held back by slow breaks while her innate spellcard buffs are below average. Supporting her is difficult without Cs2# Satori due to her extreme speed, notably having her Quick (which her Party Acc is tied to) being effectively a debuff",
        "Lacks Crit Atk between Gauges",
        "7/3 breaks makes her G2 subject to fraud out at any given moment"
      ],
      cons: [
        "Solo Last Word immediately kills her performance in any given stage. HOWEVER it can run praecard (aoe -3 def) and kill any singular unit while providing good party buffs so not horrendously unusable"
      ],
      extra: [
        "(She would be S if she had an AoE LW)",
        "Notes are assumed with new JP Buffs"
      ]
    }
  },
  {
    name: "C3 Koishi",
    img: "c3 koishi.webp",
    tier: "C",
    opts: { atk: true, e: true },
    explanation: {
      pros: [
        "Great Party Support, 5t party Agi II is lol, low skill cooldown is especially amazing",
        "Self Sustainable in Buffs"
      ],
      mixed: [
        "Soupy Elements",
        "High Damage Variance (thanks to bad killer placement",
        "As a Yang Unit, Debuffs Yin Def"
      ],
      cons: [
        "Overly reliant on Damage to Eff & Meh Killers",
        "Low Damage Ceiling she literally doesn't even have scaling on her p0 LW",
        "As a pure support, she will struggle due to lacking a lot of good qualities (party acc, other util) and as a mixture of all three roles she faces consistency issues thanks to low damage"
      ],
      nitpick: [
        "Her LW is so stupidly long it sucks for use, even when she DOES have use"
      ]
    }
  },
  {
    name: "C3 Wakasagihime",
    img: "C3 wakasagihime.webp",
    tier: "C",
    opts: { heal: true, e: true },
    explanation: {
      pros: [
        "Decent Yang Debuffing thanks to Rank II on LW Stacking well with innate Rank I's + Scales Well with Cards",
        "High Acc Buffs + 2 Unbinds + Barrier Restore + 2 Party Yang Atk II are the majority of her use outside debuffing"
      ],
      boons: [],
      mixed: [
        "AoE and LW Damage can be Surprisingly Practical, but it is mostly held back due to low innate Yang Atk buffs and poor Killers + Dmg to Eff Issues",
        "Does not have enough of anything in her kit to have a proper niche besides maybe Debuffing, see below for more info"
      ],
      cons: [
        "Being essentially Mono Water w/ poor innate Anomaly Breaks holds her back significantly"
      ],
      extra: [
        "Like Miyoi, makes me feel lesbian",
        "Ultimately unable to rise to B due to not committing to anything. Generally is lacking the atk buffs + Yang debuffs to properly go up. Wants more scaling to do proper damage. Wants more breaking (and a bit more P) to properly have util. She is simply mid-grades across the board and lacks swimsuit content to compensate"
      ]
    }
  },
  {
    name: "C3 Tenshi",
    img: "tenshi.webp",
    tier: "C",
    opts: { dest: true, e: true },
    explanation: {
      pros: [
        "High, Semi-Universal Damage Potential with Gensokyo Killers & Damage to Res",
        "Usable Yang & Crit Support Across her Kit"
      ],
      mixed: [
        "Inconsistent Crit Rate from Lower Base Crit Acc & Lacking Consistent Crit Acc Buffs (No Atk Anoms)",
        "AoE runs into consistency issues",
        "Below Average Breaking Ability between being Effectively Mono-Water and having low Anomaly Breaks"
      ],
      cons: [
        "Self Setup is slow (no atk anoms), very susceptable to Buff Cleanse (no atk anoms). Very needy for support.",
        "Lacks Accuracy or Debuffs and is very reliant on them to achieve her damaage."
      ],
      nitpick: [
        "Usefulness heavily hampered in killer nerf content"
      ]
    }
  },
  {
    name: "C3 Miko",
    img: "C3 Miko.webp",
    tier: "C",
    opts: { spd: true, e: true },
    explanation: {
      pros: [
        "Good Killers & Damage",
        "Good Support for Buff Remove"
      ],
      boons: [
        "Minmaxed AF stats "
      ],
      mixed: [
        "Support is also Mixed so",
        "Can’t use her Crit Acc Stuff",
        "Mixed Bullet Type but High p0 Weight"
      ],
      cons: [
        "Dmg to Eff Issues",
        "Lacks Crit Atk",
        "Mixed",
        "Poor Breaking Ability"
      ],
      extra: [
        "@"
      ]
    }
  },
  {
    name: "C3 Byakuren",
    img: "c3 byakuren.jfif",
    tier: "C",
    opts: { dest: true, e: true },
    explanation: {
      pros: [
        "Very High Damage Potential, Especially on Last Word & Solo Target Spellcard",
        "Great Self Buffing Ability To Scaling and Attack.",
        "Guaranteed AoE Stun"
      ],
      boons: [
        "Great Stalling Ability"
      ],
      cons: [
        "Poor Killers, Dmg to Eff Issues, and (some) Crit Acc Issues Hamper Usefulness Immediately. Completely lacks Swimsuit Killer.",
        "Lacks Debuffs and Accuracy"
      ]
    }
  },
  {
    name: "C3 Kasen",
    img: "c3 kasen seal.webp",
    tier: "C",
    opts: { supp: true, e: true },
    explanation: {
      pros: [
        "Good Crit/Agi Supportive Capabilities and Utility."
      ],
      mixed: [
        "Damage is Ultra Reliant on Swimsuit Content and Hitting Sun Eff Content",
        "Somehow lacks Yang Support on her own"
      ],
      cons: [
        "Role as a breaker and damage dealer is held back significantly by lacking Innate P restoration"
      ]
    }
  },
  {
    name: "C3< Aya",
    img: "autumn aya.webp",
    tier: "C",
    opts: { atk: true, e: true },
    explanation: {
      pros: [
        "Great scaling and damage potential on lw",
        "Niche debuffing but can be useful (unlike some units)"
      ],
      boons: [
        "Dmg to Res unit!!"
      ],
      mixed: [
        "Her Gimmick is Niche"
      ],
      cons: [
        "What is that killer (its like gengetsu and mugetsu not that its particularly bad or useless)",
        "Awful breaking and utility"
      ],
      nitpick: [
        "WHAT ARE THOSE \"BUFFS\" LMAOOOOOO"
      ],
      extra: [
        "@"
      ]
    }
  },
  {
    name: "C8<< Kokoro",
    img: "C8lessthanlessthan Kokoro.webp",
    tier: "C",
    opts: { tec: true, e: true },
    explanation: {
      pros: [
        "Behold the TRUE secret hidden gengetsu clone who is actually able to replace gengetsu*",
        "Actually good breaking ability. 7 aoe breaks with 1p Break (She's not Bp Remi but it's still decent)",
        "Decent Supportive Abilities"
      ],
      boons: [
        "The SURPERIOR Chunni Design. I'm sorry Koishi fans she just is."
      ],
      mixed: [
        "Killer Range isn't Bad but isn't Super Amazing"
      ],
      cons: [
        "Solo LW instantly kills her"
      ],
      extra: [
        "THE (former) VILLAIN OF C TIER",
        "RED for Gengetsu for she is the true gengetsu powercreep",
        "she would be SS with an AOE Lw. Maybe low ex due to awful lw killer and awful lw pre effs. She is hilariously underseated due to her st lw. more than ex kosuzu is underseated due to needing gengetsu. In general theyll have the same buffing agi checks breaking etc. For usual play. HOWEVER, her aoe spell p0 is quite bad for what a st lw needs and she is noticeably worse than gengetsu for the nuking turn in duos giving her inconsistency. still, hilariously underseated. if our tierlist didnt hate st lws, shed be high A (aka, if we didnt anti bias her bc of st lw)"
      ]
    }
  },
  {
    name: "C5= Mokou",
    img: "c5 mokou.webp",
    tier: "C",
    opts: { atk: true, e: true },
    explanation: {
      pros: [
        "She has the mv sanae skill but better (Free 50% Dmg Up)",
        "Breaking is Decent",
        "Praecard Beneficiary"
      ],
      cons: [
        "Disjointed LW bullet types",
        "Shit Killers cull usefulness immediately, extreme killer bottleneck",
        "Awful support, pretty much just agi scattered everywhere."
      ],
      nitpicks: [
        "THAT EVIL 70% FREEZE INLINE THAT I HATE"
      ]
    }
  },
  {
    name: "C3∫ Sagume",
    img: "C3integral sagume.webp",
    tier: "C",
    opts: { heal: true, e: true },
    explanation: {
      pros: [
        "Competent Damage Output w/ Good Killers; AoE SC can nuke"
      ],
      mixed: [
        "While she has 6 AoE Anom Breaks, said breaks are late",
        "While her Self Buffing is Decent, her Support is Garbage"
      ],
      cons: [
        "Lacks Crit Atk or Acc",
        "Solo LW, without even 4 AoE spellcards, immediately renders her dead in the water"
      ],
      nitpick: [
        "i hate ebr shill i hate ebr shill i hate ebr shill i hate ebr shill i hate ebr shill i hate ebr shill",
        "I don't like her sneakers"
      ]
    }
  },
  {
    name: "C3~ Tsukasa",
    img: "c3~ tsukasa.webp",
    tier: "C",
    opts: { spd: true, e: true },
    explanation: {
      pros: [
        "Last gauge nuking is quite practical due to high amount of buff cheesing, complimented by ikagura"
      ],
      mixed: [
        "Role as spam breaker is present, but she doesn't have p to make use of it as a proper strength",
        "high damage to res is present but it's not high enough to be a consistent nuke there"
      ],
      cons: [
        "bad killer further ruining preformance",
        "bad support especially between gauges due to few saveable skills and bad aoe pre eff"
      ],
      extra: [
        "this unit is such a cluster fuck of design, and the exact reason why i hate modern nn, because they will think 300% slice (and lower base damage than rednae) makes things justified enough to ensure everything she does isn't practical"
      ]
    }
  },
  {
    name: "F1 Sanae",
    img: "f1 sanae.webp",
    tier: "C",
    opts: { supp: true, e: true },
    explanation: {
      pros: [
        "Stupid High LW Damage, Complemented by Ikaruga",
        "Great Yin Support"
      ],
      mixed: [
        "Skills are Difficult to use, especially with breaks. Party Acc is locked to her Gimmick Skill with long CD. P skill inflicts unbreakable anomalies unless you use her Last Word.",
        "RNG Anomaly Inflicts tend to be annoying for Consistency"
      ],
      cons: [
        "Only source of Acc and Party Acc is her Gimmick Skill",
        "Soupy Elements & Weird Inflicts - AoE Poison on Skill but only breaks Paralyze AoE. Therefore Breaks are Ass",
        "Lacks Spellcard Damage",
        "Lacking in own scaling support + Low Scaling Stats"
      ],
      nitpick: [
        "Where poison break on shot",
        "Extremely awful animations"
      ]
    }
  },
  {
    name: "F1 Reimu",
    img: "f1 reimu.webp",
    tier: "C",
    opts: { atk: true, e: true },
    explanation: {
      pros: [
        "High Damage Potential on Last Word and Solo-Targeting Spellcard with Amazing Killer Range",
        "Amazing Yin Debuff Potential, allows her to act as a debuff unit that lets her go through almost all Yin Def Up Buffs (Up to -9 Def Down)",
        "Great Self-Buffs, with Amazing Card Options to complement her Support Even More"
      ],
      mixed: [
        "Inconsistent Damage due to High Crit Variance and being Restricted to Sun-Weak Enemies",
        "While she does have trouble setting up her Dual Scaling, she isn't very reliant on it for damage"
      ],
      cons: [
        "Skill Paralyze is Solo-Inflict and she has overall Poor Breaking. ",
        "AoE Damage tends to die quickly"
      ],
      nitpick: [
        "Very Card-Reliant for Proper Support",
        "Reimu only is made or broken by her"
      ],
      extra: [
        "@@"
      ]
    }
  },
  {
    name: "Lr1 Renko (Shinki)",
    img: "lr1 shinki.webp",
    tier: "C",
    opts: { atk: true, r: true },
    explanation: {
      pros: [
        "Good Acc/P/Break Util throughout her kit"
      ],
      cons: [
        "Bad AoE spell killer limits use overall. Further exemplified by having mismatched p0 element with her Last Word"
      ],
      mixed: [
        "High LW Damage tied to excessive reliance on Damage to Eff, while lacking innate debuffs",
        "Outside of Yang Atk, her Support is lackluster in that she has few party Crit/Agility buffs"
      ]
    }
  },
  {
    name: "L80 Sakuya",
    img: "l80 sakuya.webp",
    tier: "C",
    opts: { dbf: true, r: true },
    explanation: {
      pros: [
        "Great Killers on All of Her Attacks giving her a Decent Damage Floor",
        "Good Yang Debuffing Notably with Anthology + Re2.0 Buffs letting her Amplify Gauge 3 Damage a Lot"
      ],
      cons: [
        "Lacks Utility, notably in regards to having no AoE Anomaly Breaks"
      ],
      mixed: [
        "Severely Lacks Buffs outside of her Atk Anomalies",
        "Personal Damage Caps are notably Below Average"
      ]
    }
  },
  {
    name: "L80 Shion",
    img: "l80 shion.webp",
    tier: "C",
    opts: { dest: true, r: true },
    explanation: {
      pros: [
        "Great Breaking Ability",
        "Good AoE Spell Nuking Ability"
      ],
      boons: [
        "2nd Best Solo LW In the Game"
      ],
      mixed: [
        "Is Very Reliant on Cards for Support as her Innate Support is Not Good"
      ],
      cons: [
        "Generally lacks Utility outside Breaks",
        "Solo LW Immediately Culls Usefulness"
      ],
      extra: [
        "PRACTICALLY SPEAKING this character could be in high B low A. Her AoE nukes are very good (with overflow and good buffs) however because we anti-bias st-lws (for our own reasons, see FAQ) she is hard-capped at C. However in trio performance she can outperform even some A tiers"
      ]
    }
  },
  {
    name: "L80 Nitori",
    img: "l80 nitori.webp",
    tier: "C",
    opts: { spd: true, r: true },
    explanation: {
      pros: [
        "Good T1 Support",
        "Good Damage Potential"
      ],
      cons: [
        "Mixed Yin/Yang hurts her in Practice",
        "Lacks Utility and Breaks and lacks Good Debuffs. 0 Acc in her Entire Kit",
        "Saddled by Poor Killers and Dmg to Eff Issues"
      ]
    }
  },
  {
    name: "L80 Reisen",
    img: "Mv rei.webp",
    tier: "C",
    opts: { atk: true, r: true },
    explanation: {
      pros: [
        "Ultra-Wide Killers on LW and ST Attack, High Damage Potential",
        "Good Party Yin Atk Sustainability"
      ],
      mixed: [
        "Disjointed Elements"
      ],
      cons: [
        "Lacks Utility",
        "Dual Scaling Issues",
        "Aoe Lacks Breaks or Competres Killers to Survive"
      ]
    }
  },
  {
    name: "L80 Youmu",
    img: "l80 youmu.webp",
    tier: "C",
    opts: { supp: true, r: true },
    explanation: {
      pros: [
        "With Rank IIs, Anthology Buffs, Atk Anoms, Dmg to Eff and Res and Innate Debuffs, her Last Word is Actually Usable for Damage",
        "Decent Yang Support with the Rank II Addition"
      ],
      cons: [
        "Supportive Capabilities for Crit, Scaling, and Yin in any Substantive way is Subpar at Best",
        "AoE Spellcard has Poor Breaks, No Damage and No Support making her effectively Dead outside of her Skills and Last Word"
      ]
    }
  },
  {
    name: "L80 Byakuren",
    img: "l80 byakuren spd.webp",
    tier: "C",
    opts: { tec: true, r: true },
    explanation: {
      pros: [
        "Debuffs AND poison are a great combo",
        "Great killer, hyg+pp"
      ],
      mixed: [
        "Dmg to res unit yet still cant kill higher difficulty content on res (her dmg ceiling is unimpressive)",
        "No Atk Anoms"
      ],
      cons: [
        "AoE Spell is Ass",
        "ass buffs like actually 0 yang or crit in whole kit",
        "elemental & bullet type spread is awful",
        "30% dmg to res is quickly outpaced by other better rank ii buffs in this tier"
      ]
    }
  },
  {
    name: "L80 Alice",
    img: "l80 alice.webp",
    tier: "C",
    opts: { atk: true, r: true },
    explanation: {
      pros: [
        "Rank IIs, Innate Debuffs, Atk Anoms, Dmg to Eff and Res and Good Innate Killers make her Last Word Actually Usable"
      ],
      mixed: [
        "AoE Spellcard Damage is restricted to Horrendous Killer",
        "Utility isn't Great outside of Party P and Minor Barrier Support"
      ],
      cons: [
        "Has no ability to AoE Break Whatsoever",
        "Even with her Recent Buffs she has a hard time keeping up with Buffing her Scalings and Yin Attack for herself, let alone for Support"
      ],
      extra: [
        "Shes an EBR yin hard buffer now"
      ]
    }
  },
  {
    name: "L80 Junko",
    img: "l80 junko.webp",
    tier: "C",
    opts: { tec: true, r: true },
    explanation: {
      pros: [
        "Fully Neutral Last Word with Wide Killer Range means she can nuke anyone she isn’t nerfed against****** (In theory)",
        "Amazing Anomaly Breaks, Best Pure Breaker in the Game. Good overall Utility"
      ],
      cons: [
        "Poor AoE Spellcard Damage",
        "Mixed Elemental Breaks and Damage type",
        "Lacking in party buffs and crit atk",
        "Due to having to balance so many buffs, damage tends to be extremely polarizing in practice."
      ],
      boons: [
        "AoE SC has good overflow"
      ],
      nitpick: [
        "Only Accuracy Gain is from AoE Spellcard",
        "Very Useless Gimmick",
        "Misses Para Pres p0"
      ],
      extra: [
        "Functions similar to Expiece in practice. Amazing util as a breaker and while her killers are wide she is very much a buff sink and will require heavy effort to get use out of (mostlly only afforded in 120s.) If you can set up that nuke though, and she hits killers, that no ele dmg is no joke."
      ]
    }
  },
  {
    name: "L80 Parsee",
    img: "l80 parsee.webp",
    tier: "C",
    opts: { dbf: true, r: true },
    explanation: {
      pros: [
        "Has Crit Def Down in Droves",
        "Has Youkai Killer on her LW"
      ],
      cons: [
        "Though she technically has 7 breaks those breaks are only really there on both inflict skills. You either use both to fb 1 gauge and then insta die for g2 or you are lukewarm on both gauges.",
        "Terrible Spellcard Killers",
        "Completely lacks Yin Def Down (Outside of Anthology Card) and Most Buffs"
      ],
      extra: [
        "*This character dedicates her entire kit to Crit Def Down which is ultimately less useful than most other buffs/debuffs"
      ]
    }
  },
  {
    name: "L80 Okina",
    img: "l80 okina.webp",
    tier: "C",
    opts: { heal: true, r: true },
    explanation: {
      pros: [
        "Overall good Utility and Support"
      ],
      cons: [
        "Last Word Damage gutted due to lacking Debuffs, Breaks or Good Killers or Scaling",
        "Unfocused, Rainbow Elements",
        "Her Buff is only 15% more dmg. It kinda sucks considering modern units throw around 50% and 100% and she has 15"
      ],
      mixed: [
        "Needy for Crit Atk, P & Buffs",
        "Great AoE Spellcard Nuke is tied to Relatively Meager Killers"
      ]
    }
  },
  {
    name: "L80 Meiling",
    img: "meimei.webp",
    tier: "C",
    opts: { tec: true, r: true },
    explanation: {
      pros: [
        "Good Support and Utility throughout her Kit",
        "AoE Spellcard has High Damage (complemented by Early Breaks)"
      ],
      cons: [
        "Held back by very Subpar Killers and Extremely Disjointed Elements and Bullet TYPES (Plural!)",
        "Almost Completely lacks Buffs for her Dual Scaling which makes up a lot of her Damage"
      ],
      mixed: [
        "Needs to Graze Buffing Anomalies for Accuracy on her AoE"
      ]
    }
  },
  {
    name: "L80 Kaguya",
    img: "l80 kaguya.webp",
    tier: "C",
    opts: { tec: true, r: true },
    explanation: {
      pros: [
        "Moon Weakness Inflict is an obviously amazing ability that can trivialize any gauge with a decent pairing."
      ],
      cons: [
        "Skill Distribution disagrees with itself, making it difficult to save skills in any particular way to make her usable across more than just Gauge 3",
        "Damage is Cosmetic at best, even when hitting eff + killer (she has wide killers) AND having a 50% light -3 def down card it is just very low. AoE damage is worthless with late breaks"
      ],
      mixed: [
        "Lacking any kind of substantial buff/debuff with any quantifiable use, aside from perhaps 2 def down on skill. Though not 0."
      ],
      extra: [
        "Eirin x Kaguya is the best ship in Touhou DO NOT @ ME",
        "Solo clears 4 ele ex"
      ]
    }
  },
  {
    name: "A6& Rumia",
    img: "a6& rumia.webp",
    tier: "C",
    opts: { dest: true, ex: true },
    explanation: {
      pros: [
        "High Utility Unit with Great Card Options and Spammable Party Support",
        "Good Breaking Ability"
      ],
      cons: [
        "Entirely Mono-Moon, or has No-Element Lines on Spellcard",
        "Low Spellcard Damage"
      ],
      mixed: [
        "High Last Word Damage tied to Poor Killers and Low Innate Crit Acc"
      ],
      extra: [
        "Stop trying to use this unit like Mima. She is not Mima. She is more similar to Lr Flandre if anything. EX Sakuya is Mima."
      ]
    }
  },
  {
    name: "A6& Cirno",
    img: "a6& cirno.webp",
    tier: "C",
    opts: { dbf: true, ex: true },
    explanation: {
      pros: [
        "7 Yin Def Down on LW + 2 Def Down II are easily her best use making her a decent last gauge debuffer"
      ],
      boons: [
        "Permanent Evasion Down is a decent, if niche, tool for Consistency Support"
      ],
      cons: [
        "Lacks Buffs to Support Herself or the Party outside Debuffing",
        "Doesn't break Freeze on her AoE and then her Perma Eva Down is on her Freeze Inflict Skill so you either bring a freeze breaker or you're fucked",
        "Disjointed Elements, Bad Killers, and Low Scalings completely kill her damage (lower than EX Medi, btw) and performance outside gauge 3 leaving her to only be useful for debuffing a single gauge"
      ]
    }
  },
  {
    name: "A6& Koakuma",
    img: "a6& koa.webp",
    tier: "C",
    opts: { supp: true, ex: true },
    explanation: {
      pros: [
        "Human Youkai Killers + Good Dmg",
        "Fast Self Setup, great for buff cleanse"
      ],
      cons: [
        "Acc Issues"
      ],
      boons: [
        "Surprisingly decent Spellcard Damage sometimes."
      ],
      mixed: [
        "Poor support compared to other support options. While her SC effs are fine, her Skills are super ass",
        "3 Bullet types on her LW SAVED BY HIHWAM...and ikagura",
        "P Refund kinda sucks"
      ],
      nitpick: [
        "Weird Face",
        "Self cd reduce...exfes moment",
        "Her Skill 2 does crit eva down when she already does crit acc up instead of doing anything useful like WHAT"
      ],
      extra: [
        "Holy @@@@@@@@@"
      ]
    }
  },
  {
    name: "A9& Medicine",
    img: "a9& medicine.webp",
    tier: "C",
    opts: { dbf: true, ex: true },
    explanation: {
      pros: [
        "Rather good debuffing abilities all in all, with 2 seperate debuffing skills, burn, def down II and good debuffing on her AoE"
      ],
      cons: [
        "Generally just has no real buffs or util to speak of",
        "Passive 1 Works Against Her (She can't break her own poison) making consistent farms essentially go to hell"
      ],
      mixed: [
        "Atk Debuffs are worse than useless (as characters who have atk critmods want those high) especially bad since she has 0 innate def down on her last word because of it",
        "Damage is genuinely not bad, but it is held back by bad killers, lacking buffs, mixed bullet types and generally just having very weak damage ceilings."
      ],
      dates: [
        "Last updated 30/9/2026"
      ]
    }
  },
  {
    name: "A12.8& Daiyousei",
    img: "a12.3& dai.webp",
    tier: "C",
    opts: { dest: true, ex: true },
    explanation: {
      pros: [
        "Hilarious nuking ability thanks to dest gimmicks."
      ],
      mixed: [
        "In general outside of the crit ii and party agi her buffs are simply lacking",
        "Killers are decent but not particularly great (she is dest so she can get away with it but she needs crit acc support)",
        "Essentially Mono Moon while being dmg to eff"
      ],
      cons: [
        "Shit Breaks"
      ],
      extra: [
        "we are not raising this unit, everyone who wants this unit raised should really revaluate our standards at what exdai actually does in a comp. she is a worse version of c3 kyouko. plain and simple. enjoy your c3 cirno tho!!"
      ]
    }
  },
  {
    name: "A13& Futo",
    img: "a13& futo.webp",
    tier: "C",
    opts: { heal: true, ex: true },
    explanation: {
      pros: [
        "Great Barr Support Skill, Infinite Barriers for 3 Turns"
      ],
      cons: [
        "Breaks Lag Behind"
      ],
      boons: [
        "Has Fairy Killer"
      ],
      mixed: [
        "Really wants more Buffs Overall",
        "Killers and Damage are overall so-so. Saved by high dmg to res. (AoE p0 killers are bald)"
      ],
      nitpick: [
        "No Burn Break on LW",
        "Acc on Boost is SELF"
      ]
    }
  },
  {
    name: "A14.5& Sumireko",
    img: "a14.5& sumireko.webp",
    tier: "C",
    opts: { dest: true, ex: true },
    explanation: {
      pros: [
        "Has Aura",
        "Good Killers, Very good damage on lw solid damage elsewhere",
        "Good Self Sustainability + light but effective debuffing"
      ],
      boons: [
        "Good Stall Ability"
      ],
      mixed: [
        "Mixed Bullet Type LW, but high weight on p0 so it’s fine. (also runs 50% earth -2 yang def anyways)"
      ],
      cons: [
        "AoE tends to leave a lot to be desired",
        "Very Very Lackluster Support"
      ],
      nitpick: [
        "Can’t cycle her Yang Atk II"
      ],
      extra: [
        "NOT locked to dmg to eff like you might expect"
      ]
    }
  },
  {
    name: "A16& Aunn",
    img: "a16& aunn def.webp",
    tier: "C",
    opts: { def: true, ex: true },
    explanation: {
      pros: [
        "Solid enough killer",
        "Support on paper is quite passable albeit split, no buffing yang units with party p no breaking while buffing yin. Still passable"
      ],
      mixed: [
        "Utility is too split to be effective",
        "Support is too split to be effective"
      ],
      cons: [
        "Set up is still bad as she is reliant on things she can not buff for her damage",
        "Versatility is greatly hindered by being fully mixed and unlike exkosuzu not having the benefits of both, just the weaknesses.*"
      ],
      nitpick: [
        "Keeps causing drama"
      ],
      extra: [
        "What does she do, she has like 6/10 in everything and 6/10 doesnt cut it",
        "* From earlier, Exkosuzu doesnt have this treatment as she buffs her attack, she will get the yin she needs in yang times and vise versa as well as has def down to help. Additionally, prae card makes her really good just in general as it perfectly buffs what exkosuzu wants besides crit.\nAunn meanwhile has none of that despite requiring it. Awesome design nn",
        "Here lies the 8th coming of hibis hopes and dreams, for this is the 8th unit they have been hyped for just to be utterly unusable"
      ]
    }
  },
  {
    name: "A19& Sanae",
    img: "a19& sanae dbf.webp",
    tier: "C",
    opts: { dbf: true, ex: true },
    explanation: {
      pros: [
        "Youkai Killer",
        "Good Breaking Ability"
      ],
      mixed: [
        "Crit Def II Down will be hard to utilize, almost no point over Crit Atk II Up",
        "Debuffs Eva instead of buffing Acc"
      ],
      cons: [
        "Divided Bullet Type Last Word",
        "Next to no self buffs aside from Agi, Lacks P (She wants P as a breaker)",
        "Low Innate Yang Def Down"
      ]
    }
  },
  {
    name: "D8.-5 Remilia",
    img: "d8.-5 remilia.webp",
    tier: "C",
    opts: { tec: true, b: true },
    explanation: {
      pros: [
        "Amazing Breaking Ability, 7 Breaks between 2 Gauges"
      ],
      boons: [
        "Competent Solo LW thanks to Good Killers (Found Pres is nice for EBR)"
      ],
      cons: [
        "P issues limit use as a breaker",
        "Solo LW immediately hurts her practical use",
        "AoE Dmg is very sad"
      ]
    }
  },
  {
    name: "W2.-5 Suwako",
    img: "w1.-5 suwako.webp",
    tier: "C",
    opts: { dbf: true, b: true },
    explanation: {
      pros: [
        "Overall Good Debuffing Abilities, usable between multiple gauges"
      ],
      mixed: [
        "Good Damage held back by Restrictive Killers"
      ],
      cons: [
        "Lacks Buffs"
      ],
      nitpick: [
        "Party SP Skill in the same skill as debuff skill"
      ],
      extra: [
        "A12 Kogasa, the 2nd verse. However she is worse in just about every aspect, making her a lot more inconsistent in practice than Kogasa."
      ]
    }
  },
  {
    name: "H5;7 Yuuka",
    img: "h5;7 yuuka.webp",
    tier: "C",
    opts: { tec: true, b: true },
    explanation: {
      pros: [
        "Good Buffs across her Kit",
        "Good Damage across her kit with good killers complemented by 50% dmg to Res",
        "Good Breaking Ability"
      ],
      cons: [
        "Solo Last Word"
      ],
      nitpick: [
        "Lacks 3p"
      ],
      extra: [
        "---------- worst design in the entire game, ever",
        "Like C3 Mystia she would be S with an AoE LW"
      ]
    }
  },
  {
    name: "L25ws Yukari",
    img: "l25ws medikari.webp",
    tier: "C",
    opts: { dbf: true, b: true },
    explanation: {
      pros: [
        "Decent Damage Output on her Last Word",
        "Decent Utility and Debuffing for her Tier"
      ],
      cons: [
        "AoE damage is dead",
        "Lacks Offensive Buffs, doesn't specialize in anything. Tends to be capped by numbers severely."
      ]
    }
  },
  {
    name: "D8.-5 Youmu",
    img: "d8.-5 youmu.webp",
    tier: "C",
    opts: { atk: true, b: true },
    explanation: {
      pros: [
        "High Agi Buffs and has 4 AoE Burn"
      ],
      cons: [
        "Basically has no other kinds of buffs",
        "Doesn't work well as an AoE Nuke also in part because she likes to debuff herself???"
      ],
      dates: [
        "Last updated 21/12/2026"
      ]
    }
  },
  {
    name: "B2 Junko",
    img: "b2 junko.webp",
    tier: "C",
    opts: { atk: true, u: true },
    explanation: {
      pros: [
        "Extremely Wide Killer Range",
        "Neutral Damage means she can kill anyone she isn't nerfed against",
        "Can Break Any Anomaly",
        "Yin Atk unit = Praecard Abuser"
      ],
      mixed: [
        "She is entirely neutral (except for shots)"
      ],
      cons: [
        "Needs help in breaks and setting up and in P. Very hard to use in practice",
        "Low Spellcard Damage",
        "Her weird blind passive. This would normally be a / but this really causes more grief than good so it's here."
      ]
    }
  },
  {
    name: "B5 Lunasa",
    img: "b5 lunasa.webp",
    tier: "C",
    opts: { atk: true, u: true },
    explanation: {
      pros: [
        "Solid Self Sustainability and Support",
        "Decent Breaks"
      ],
      cons: [
        "Poor Killers",
        "Yang Atk Gain is after Spellcards Finish"
      ],
      extra: [
        "Good for Wood EX"
      ]
    }
  },
  {
    name: "B3 Ringo",
    img: "b3 ringo.webp",
    tier: "C",
    opts: { tec: true, u: true },
    explanation: {
      pros: [
        "High Damage Potential"
      ],
      mixed: [
        "Large Parts of her Kit being dedicated to Enemy Atk Down is useless at best"
      ],
      cons: [
        "Rng & Mediocre Breaks",
        "Party Paralyze can be Very Annoying",
        "Another dual scaling unit that can't set it up"
      ]
    }
  },
  {
    name: "B3 Yatsuhashi",
    img: "b3 yatsuhashi.webp",
    tier: "C",
    opts: { supp: true, u: true },
    explanation: {
      pros: [
        "Useful Support in All Aspects"
      ],
      mixed: [
        "Unfocused, Rainbow Elements"
      ],
      cons: [
        "Poor Damage, Poor Killers"
      ]
    }
  },
  {
    name: "B3 Hecatia",
    img: "b3 hecatia.webp",
    tier: "C",
    opts: { supp: true, u: true },
    explanation: {
      pros: [
        "Good Yin Support, Debuffs & Utility",
        "High Damage Potential"
      ],
      mixed: [
        "Middling Killers & Random Yang Lines Limit Use & Damage",
        "Optimizing Yin Support can be annoying"
      ],
      cons: [
        "Dual Scaling Issues, trash stat distribution",
        "Unfocused, Subpar Breaks",
        "Low Spellcard Damage"
      ]
    }
  },
  {
    name: "B3 Eiki",
    img: "b3 eiki.webp",
    tier: "C",
    opts: { dbf: true, u: true },
    explanation: {
      pros: [
        "Exceptional Yin-Yang Debuffs. Able to get -10 Def down on both Turn 1 and more with Poison",
        "Decent Breaks"
      ],
      mixed: [
        "Acc on Boost is Self"
      ],
      cons: [
        "Lacks Damage and Buffs overall"
      ],
      extra: [
        "Best pure Rank I debuffer in the game."
      ]
    }
  },
  {
    name: "B3 Reimu",
    img: "b3 reimu.webp",
    tier: "C",
    opts: { tec: true, u: true },
    explanation: {
      pros: [
        "High Damage Output on Last Word and Spellcards",
        "Decent Self Sustainability"
      ],
      mixed: [
        "No Killers on p0 of Last Word",
        "Needs Help with Dual Scaling"
      ],
      cons: [
        "Poor Breaks in Modern Era"
      ],
      extra: [
        "She gets Acc and Crit Atk in her rebirth."
      ]
    }
  },
  {
    name: "B3 Toyohime",
    img: "b3 toyohime.webp",
    tier: "C",
    opts: { heal: true, u: true },
    explanation: {
      pros: [
        "Decent Support",
        "Self Sufficient in Yang"
      ],
      cons: [
        "Poor AoE Breaks"
      ],
      mixed: [
        "Could Use more Debuffs, however has access to Beach Shansoku Geidontei",
        "Decently High Damage Potential, but mostly locked behind hitting her more middling killers as well"
      ],
      nitpick: [
        "Yang Hard Scaler with Relatively Tiny Yang Def Stat"
      ]
    }
  },
  {
    name: "B3 Sagume",
    img: "b3 sagume.webp",
    tier: "C",
    opts: { supp: true, u: true },
    explanation: {
      pros: [
        "High Potential Last Word Damage, Decent AoE Spellcard Damage Potential",
        "Decent Overall Support"
      ],
      cons: [
        "Has Difficulties Setting up her Dual Scaling Alone",
        "RNG Unbreakable Blind Inflict can be Very Annoying"
      ],
      mixed: [
        "Somewhat Soupy Breaks",
        "Somewhat Middling and Unfocused Support compared to other Support Options"
      ]
    }
  },
  {
    name: "Lr Kokoro",
    img: "kokoro.webp",
    tier: "C",
    opts: { dest: true, u: true },
    explanation: {
      pros: [
        "Good Party Yin & Crit Support & Setup",
        "Decent Utility & Sustainability",
        "Average Killers but High Crit Accuracy"
      ],
      cons: [
        "Needs some Agi Support",
        "Despite her above average buffs, she needs a jumpstart to get going usually. Which is a major issue."
      ],
      mixed: [
        "Self Sustainable with Accuracy but Inline-Based",
        "Somewhat soupy, but decent anomaly breaks"
      ],
      extra: [
        "\"Can you solo star ex 8p? that's what i thought.\" < done by mo"
      ]
    }
  },
  {
    name: "Lr Flandre",
    img: "Nishita flan.webp",
    tier: "C",
    opts: { spd: true, u: true },
    explanation: {
      pros: [
        "High-Solid buff counts of all major stats, Good Dest Support",
        "Good Anomaly Breaks",
        "Versatile Yin Debuff on skill"
      ],
      cons: [
        "While she has solid damage potential, she faces so much Killer Bottleneck"
      ],
      mixed: [
        "Soup-y Elements"
      ],
      nitpick: [
        "LW Stun is only 90%"
      ],
      extra: [
        "Util Unit when Util...."
      ]
    }
  },
  {
    name: "E1 Koakuma",
    img: "e1 koakuma.webp",
    tier: "C",
    opts: { heal: true, u: true },
    explanation: {
      pros: [
        "Great Damage All Around",
        "Good Debuffing Ability"
      ],
      cons: [
        "Overall Lacks Support to be Useful, has to juggle way too many buffs to be even remotely consistent on top of lacking breaks and having relatively subpar util",
        "RNG Inflicts Freeze she doesn’t immediately break on AoE inlines",
        "Lacks AoE Anomaly Breaks on her Spellcard"
      ],
      boons: [
        "Good Overflow"
      ],
      mixed: [
        "Party Anom Cleanse may be Annoying"
      ],
      nitpick: [
        "No bis in modern day (yikes)"
      ],
      extra: [
        "@"
      ]
    }
  },
  {
    name: "E1 Flandre (Prae)",
    img: "e1 flan (prae).webp",
    tier: "C",
    opts: { atk: true, u: true },
    explanation: {
      pros: [
        "Incredible Damage Potential on Last Word & ST Spellcard",
        "Extremely Fast & Self Sufficient Self Setup",
        "Decent AoE Breaking Ability"
      ],
      cons: [
        "Tends to Lack Utility outside of Breaking."
      ],
      mixed: [
        "Could use more innate Slice Scaling Support",
        "Low Innate Support Offset by Amazing Card Options",
        "AoE Damage tends to be Mediocre at Best and Can't reach 3p turn 1 without outside support"
      ],
      extra: [
        "It's literally prae"
      ]
    }
  },
  {
    name: "E9 Remilia",
    img: "e9 remilia.webp",
    tier: "C",
    opts: { dest: true, u: true },
    explanation: {
      pros: [
        "Great Damage Output, Especially on Last Word, complemented by Damage to Res",
        "Decent Yin & Crit Support, Somewhat Self Sustainable"
      ],
      mixed: [
        "Could use more Yin Def Buffs, Needs Support in General"
      ],
      cons: [
        "Inflicts AoE Anomalies she doesn't break on AoE",
        "AoE Spellcard lacks breaks, lacks AoE Anomaly Breaks in general"
      ],
      nitpick: [
        "RNG Self Barr"
      ]
    }
  },
  {
    name: "H5 Mystia",
    img: "h5 mystia.webp",
    tier: "C",
    opts: { dest: true, u: true },
    explanation: {
      pros: [
        "Good Nuke Potential",
        "Good Break Potential"
      ],
      mixed: [
        "Weird and Flawed Support & Self Setup, Carried by Cards",
        "Stun util is cucked by RNG"
      ],
      cons: [
        "Bad Killers",
        "NEGATIVE DMG TO RES??"
      ],
      extra: [
        "She got rebirth btw",
        "I have no idea what this unit is tyring to be"
      ]
    }
  },
  {
    name: "H5 Yuuka",
    img: "h5 yuuka.webp",
    tier: "C",
    opts: { tec: true, u: true },
    explanation: {
      pros: [
        "Decent Damage Output, Decent Killer Range",
        "Decent Breaking Ability",
        "Decent Support"
      ],
      cons: [
        "Everything she offers is very replaceable and what she does do tends to be disappointing.",
        "Needs to graze offensive anomalies for accuracy."
      ],
      nitpick: [
        "Supposed to be a good breaker but often isn't."
      ]
    }
  },
  {
    name: "H5 Keine",
    img: "h5 keine.webp",
    tier: "C",
    opts: { supp: true, u: true },
    explanation: {
      pros: [
        "Fantastic Yin & Crit Support Everywhere, Especially with the Fishing without a Net card",
        "Short Skill Cooldowns make for ease of use"
      ],
      cons: [
        "Unfocused Elements",
        "Bad Killers"
      ],
      nitpick: [
        "Recent \"Buffs\" hurt in practice (do not upgrade her skill 3)"
      ]
    }
  },
  {
    name: "H5 Momoyo",
    img: "h5 momoyo 2.webp",
    tier: "C",
    opts: { atk: true, u: true },
    explanation: {
      pros: [
        "Massive Damage to Res + Youkai Killer + High Scaling makes her AoE nuke genuinely great on fb* (This is called Foreshadowing)",
        "Good Yin buffs throughout her kit, notably having consistent Yin Attack throughout every gauge along with Party Dmg to Res being appreciated"
      ],
      mixed: [
        "Will want more Yin Def and Crit Atk throughout gauges",
        "Util-Wise she is lacking aside from Party Acc on Skill and some minor Party P and Breaks"
      ],
      cons: [
        "------ Her biggest and most egregious con is that her perfectly good kit is completely shoveled by the fact that all her important damaging lines have the Piercing effect. This means she basically has no Last Word and her AoE can't do damage off full break. She can't even take advantage of Permanent Defense Down. So she is basically just being tiered like a Solo Last Word unit."
      ]
    }
  },
  {
    name: "H5 Letty",
    img: "h5 letty.webp",
    tier: "C",
    opts: { def: true, u: true },
    explanation: {
      pros: [
        "Good Consistent Last Word backed by Innate Def Down and Youkai Killer",
        "Amazing Party Barrier Support, further backed by good Yang buffs through her Kit, leading her to fill a good niche for those who want to Graze often for buffs."
      ],
      cons: [
        "Lacks Crit Atk or P throughout her kit limiting her to only really be useful for one gauge.",
        "AoE Spellcard does almost no damage and doesn't have any notable utility meaning she is effectively only useful for one turn."
      ]
    }
  },
  {
    name: "Lr Tenshi",
    img: "lr tenshi.webp",
    tier: "C",
    opts: { dbf: true, u: true },
    explanation: {
      pros: [
        "Decent Debuffing Ability, Mostly for Crit Def Down"
      ],
      mixed: [
        "Good Killer Range with Extremely Poor Damage Ceiling",
        "Debuff Placement in Skills are Difficult to Use"
      ],
      cons: [
        "Generally Lacks Support or Buffs"
      ]
    }
  },
  {
    name: "S5 Koishi",
    img: "S5 Koishi.webp",
    tier: "C",
    opts: { supp: true, u: true },
    explanation: {
      pros: [
        "Party Buffs are Good",
        "Good Killers",
        "Instantly breaks burn on both AoEs (good overflow)"
      ],
      boons: [
        "Fast AoE Anims",
        "Actually Competent ST LW"
      ],
      mixed: [
        "AoEs can do damage... but it's her secondary killers (not bad killers but not good!)",
        "Again very niche and essentially useless gimmick"
      ],
      cons: [
        "Deplorable Breaking",
        "Mixed Bullet Type LW",
        "ST LW"
      ],
      nitpick: [
        "Mid Ass Stats"
      ]
    }
  },
  {
    name: "T5 Byakuren",
    img: "t5 byakuren.webp",
    tier: "C",
    opts: { spd: true, u: true },
    explanation: {
      pros: [
        "Stupid Damage Potential with Rebirth and BIS",
        "Good Utility throughout her Kit"
      ],
      cons: [
        "Needs many more Yang and Crit atk buffs to properly capitalize on her damage all while lacking Debuffs"
      ],
      mixed: [
        "High Damage is held back by Subpar Killers and reliance on Effective Damage",
        "AoE spell has low damage and breaks are slightly RNG"
      ]
    }
  },
  {
    name: "T5 Mokou",
    img: "t5 mokou.webp",
    tier: "C",
    opts: { tec: true, u: true },
    explanation: {
      pros: [
        "Great Breaking Ability, fast breaks on 2 anomalies with up to 7 breaks, basically the third st lw gengetsu",
        "Good Supporting Ability"
      ],
      boons: [
        "Competent LW on killer"
      ],
      cons: [
        "Solo Last Word",
        "Bald Killers"
      ],
      extra: [
        "Because d8.-5 Remi was so good we needed a second one",
        "Also because c8<< Kokoro was so good we needed an sfes version of her"
      ]
    }
  },
  {
    name: "W1 Suika",
    img: "watermelon.webp",
    tier: "C",
    opts: { dest: true, u: true },
    explanation: {
      pros: [
        "Great Support & Utility, guaranteed AoE Stun",
        "Good Yin and Crit buffs, Decently high Damage potential"
      ],
      cons: [
        "Doesn't buff Agi",
        "Has Acc Issues",
        "Reliant on Damage to Eff"
      ],
      mixed: [
        "Soupy, Mediocre Breaks",
        "Odd Killer Range but High Crit Accuracy. Leads to high damage variance though if not hitting p0 killers.",
        "She buffs Yin Def as a Slice Unit???"
      ],
      nitpick: [
        "While we dont hold it against her in her tiering she doesnt do anything to modern stages who spam a ton of effects (def up crit def up) so she feels very underpowered"
      ]
    }
  },
  {
    name: "W2 Kanako",
    img: "lolinako.webp",
    tier: "C",
    opts: { supp: true, u: true },
    explanation: {
      pros: [
        "Great Support Everywhere, Particularly for Yang",
        "Solid Debuffs"
      ],
      cons: [
        "Below Mid Anomaly Breaks",
        "Lacks Good Killers. Damage sucks even if killers are hit.",
        "Last Word has 4 Elements"
      ],
      boons: [
        "Debuffs are on Sure-Hit Lines"
      ],
      mixed: [
        "Overly Tied to Wood"
      ]
    }
  },
  {
    name: "W5 Yuugi",
    img: "yuugi.webp",
    tier: "C",
    opts: { tec: true, u: true },
    explanation: {
      pros: [
        "Good Damage Potential on Last Word and AoE, complemented by quick breaks on her AoE",
        "Decent Yin & Crit Support Across her Kit",
        "Yin Debuffs Everywhere, making her a good Option for Yin Teams"
      ],
      cons: [
        "Yin Debuffs after Spellcards Finish limit Personal Damage",
        "Extremely dependent on Damage to Eff. Immediately dies against Non-Wood Enemies."
      ],
      nitpicks: [
        "Evasion down + no acc = IM SUFFERING STOOOP IT BURNNS",
        "Who Will Wuse Wuugi Win Wenty Wenty Wive"
      ],
      mixed: [
        "Soupy Elements & Mediocre Breaks limit Utility and Damage",
        "Needs P Support",
        "Debuffs Evasion instead of buffing Accuracy leading to Inconsistent Damage and Breaks"
      ],
      extra: [
        "@@@"
      ]
    }
  },
  {
    name: "W3 Parsee",
    img: "w3 parsee.webp",
    tier: "C",
    opts: { tec: true, u: true },
    explanation: {
      pros: [
        "Respectable Killer Range",
        "Good Party Yin Support, Generally Self Sufficient"
      ],
      mixed: [
        "Could use more Crit Buffs"
      ],
      cons: [
        "Aside from her Last Word, only Breaks 1 Anomaly at a Time, particularly, her AoE breaks only Freeze",
        "AWFUL damage ceiling"
      ]
    }
  },
  {
    name: "W5 Kasen",
    img: "not kasen.webp",
    tier: "C",
    opts: { spd: true, u: true },
    explanation: {
      pros: [
        "Spammable Buffs Across the Board",
        "Good Killers back up High Damage Output"
      ],
      mixed: [
        "Damage is Gutted by Reliance on Dmg to Eff and Late Debuffs"
      ],
      cons: [
        "Lacks Good Breaks or Util ",
        "Low Spellcard Damags"
      ],
      nitpick: [
        "Looks at me funny",
        "No BIS in Modern Day"
      ],
      extra: [
        "@@"
      ]
    }
  },
  {
    name: "Y5 Futo",
    img: "y5 futo.webp",
    tier: "C",
    opts: { atk: true, u: true },
    explanation: {
      pros: [
        "Overall Good Self Sustainable Buffs (Also she can abuse Summer Monster)"
      ],
      mixed: [
        "Niche Damage - lacks good killers"
      ],
      cons: [
        "Almost All her Buffs are Selfish"
      ]
    }
  },
  {
    name: "Z3 Satori",
    img: "z3 satori.webp",
    tier: "C",
    opts: { supp: true, u: true },
    explanation: {
      pros: [
        "Good Damage Potential on Last Word with Great Slicing and Youkai Killers ",
        "Great Party Yin Support",
        "Damage to Res makes her much more Universal"
      ],
      cons: [
        "Somewhat Low Accuracy Gain, Low Accuracy Support",
        "Lacks Quick and has a low Agility Stat, giving her a noticeable Damage Ceiling and not allowing her to get her Party Buffs out Quickly "
      ],
      mixed: [
        "Rainbow Last Word (though alleviated by heavily weight on lines 1 and 6, and high dmg to res)",
        "AoE spell, even with its good killer, still kinda sucks for dmg"
      ],
      extra: [
        "@ (accuracy and buff problems from aoe)",
        "Her low agi stat is a benefit still, dont worry, you use her as a aoe spell and lw nuke"
      ]
    }
  },
  {
    name: "A6 Reimu",
    img: "a6 reimu.webp",
    tier: "C",
    opts: { atk: true, a: true },
    explanation: {
      pros: [
        "Decent Damage Output, Very High AoE Spellcard Damage",
        "Decent Self Sustainability"
      ],
      mixed: [
        "Bad p0 killer in Last Word"
      ],
      cons: [
        "Very Dated Breaks, Next to No Anomaly Interaction",
        "Middling Support"
      ],
      extra: [
        "Any character can do impressive things https://www.youtube.com/watch?v=Jnn-wgfBX3w&t=5s",
        "Probably the best 100 Luck farmer"
      ]
    }
  },
  {
    name: "A6 Marisa",
    img: "a6 marisa.webp",
    tier: "C",
    opts: { spd: true, a: true },
    explanation: {
      pros: [
        "Like A6 Reimu, big dmg potential on AoE (But less)",
        "Decent Self Setup"
      ],
      mixed: [
        "Bad p0 Last Word Killer"
      ],
      cons: [
        "Useless ST Spell",
        "Bad Breaks",
        "Middling Support"
      ],
      extra: [
        "Your standard victim of powercreep with dated damage, breaks and support",
        "However her AOE SC, Like Reimu (Though lower) is big dmg"
      ]
    }
  },
  {
    name: "A6 Rumia",
    img: "a6 rumia.webp",
    tier: "C",
    opts: { dest: true, a: true },
    explanation: {
      pros: [
        "Decent Breaking Ability",
        "p0 AoE killer means she can actuallly spell nuke. LW nuke potential is similarly not bad. Now both made better with 2.0 buffs leading to actually usable damage!!!"
      ],
      boons: [
        "Deadass has one of the best stat spreads in the game"
      ],
      mixed: [
        "Acc is reliant on Inlines",
        "Debuffs lots of Crit but nothing for Yin Def",
        "Tends to have Damage Variance due to low innate Crit Acc and Poor Killers."
      ],
      cons: [
        "Requires Outside Support through Cards and Team Members"
      ]
    }
  },
  {
    name: "A6 Koakuma",
    img: "a6 koakuma.webp",
    tier: "C",
    opts: { supp: true, a: true },
    explanation: {
      pros: [
        "Great Yin and P Support for the Party"
      ],
      mixed: [
        "Good Damage tied to Bad Killers"
      ],
      cons: [
        "Lacks Breaks"
      ],
      nitpick: [
        "Extremely long animations"
      ],
      extra: [
        "Lowkey underrated? Her util/support is quite good in combo with cards and she's not completely useless damage-wise either."
      ]
    }
  },
  {
    name: "A6 Sunny",
    img: "a6 sunny.webp",
    tier: "C",
    opts: { dbf: true, a: true },
    explanation: {
      pros: [
        "Solid Skills for Debuffing and Support on Low Cooldowns",
        "Very Notable Stun Utility, Guaranteed on Last Word and ST SC"
      ],
      mixed: [
        "Decent though mildly dated breaks, nearly entirely mono-sun"
      ],
      cons: [
        "Low Damage"
      ],
      extra: [
        "Note: With more developed boxes and units with Bind Cleanse, Stun Utility can fall off."
      ]
    }
  },
  {
    name: "A7 Ran",
    img: "a7 ran.webp",
    tier: "C",
    opts: { supp: true, a: true },
    explanation: {
      pros: [
        "Lots of Acc, Agi & P Support"
      ],
      boons: [
        "Her FS is very fast (useful in low dmg req speed purple farms like drop stage)"
      ],
      mixed: [
        "Not Particularly Ample in Yin Def or Atk, or Crit Atk support",
        "Pretty questionable Anom Interactions, but her Elemental Layout is solid"
      ],
      cons: [
        "Unimpressive Killers + Low Scalings = Really Bad Damage"
      ],
      extra: [
        "Most useful in Vs. L1 Eiki"
      ]
    }
  },
  {
    name: "A6 Tenshi",
    img: "tenshi scar.webp",
    tier: "C",
    opts: { atk: true, a: true },
    explanation: {
      pros: [
        "Great Last Word w/ Wide Killers and Debuff Access",
        "Notably Sufficient in Yin Def & Crit Atk Buffs, along with good P sustainability and having 3 AoE breaks."
      ],
      cons: [
        "AoE Spellcard suffers due to lacking Good Killers and being Earth instead of Metal like her Last Word. This also further hurts her breaks (also because her skill is solo inflict)",
        "Lacks Innate Yin Atk Buffs. Tends to have pretty lackluster innate support."
      ]
    }
  },
  {
    name: "A7 Luna",
    img: "A7 Luna.webp",
    tier: "C",
    opts: { dbf: true, a: true },
    explanation: {
      pros: [
        "Can have -10 Yang Def Down in 1 Turn",
        "Party 1.2p on Skill + Barrier Restore is actually quite decent for the tier albeit may be lacking practical application"
      ],
      mixed: [
        "Has few buffs, though not 0",
        "Target Focus Up is Very Niche and requires Careful Use"
      ],
      cons: [
        "Poor Breaking",
        "Damage is so so so bad"
      ],
      nitpick: [
        "Luna stole the Precious Def"
      ],
      extra: [
        "Your Mouth Look Like A Chestnut"
      ]
    }
  },
  {
    name: "A8 Star",
    img: "A7 Star.webp",
    tier: "C",
    opts: { dbf: true, a: true },
    explanation: {
      pros: [
        "Good Yang Debuffing throughout her Kit, backed up slightly by AoE Res Def Down (only 1.1x damage though)",
        "Decent Breaking and Acc Support"
      ],
      boons: [
        "Freeze and Paralyze Immune"
      ],
      mixed: [
        "High AoE and LW Damage limited by Bad Killers"
      ],
      cons: [
        "Low Buffs limit her severely"
      ]
    }
  },
  {
    name: "A10.3 Ringo",
    img: "A10.3 Ringo.webp",
    tier: "C",
    opts: { heal: true, a: true },
    explanation: {
      pros: [
        "Decent Anomaly Breaks (Albiet lacking the speed to use them)",
        "Decent Party Buffs/Util"
      ],
      mixed: [
        "Mono Moon",
        "No Party Barr or P thus can’t climb enough to reach B",
        "Killers are So So"
      ],
      cons: [
        "Lacks Crit Atk or Def Down"
      ]
    }
  },
  {
    name: "A13 Futo",
    img: "A13 Futo.webp",
    tier: "C",
    opts: { heal: true, a: true },
    explanation: {
      pros: [
        "Boat",
        "Good Support Util & Debuffs",
        "Damage is Decent"
      ],
      mixed: [
        "Killers are usable but not that good. Has p0 AoE anti but is secondary LW"
      ],
      cons: [
        "Horrendous LW Distribution (Use normal dmg up)",
        "Inflicts Burn she doesn't Break"
      ],
      nitpick: [
        "Can't use Crit Acc Buffs"
      ]
    }
  },
  {
    name: "A19 Ran",
    img: "A9 Ran.webp",
    tier: "C",
    opts: { spd: true, a: true },
    explanation: {
      pros: [
        "Good Killer Range",
        "High AoE Damage Potential",
        "Decent Support"
      ],
      mixed: [
        "Needs Support Too",
        "2 Self Quicks are Weird"
      ],
      cons: [
        "Incapable of AoE Breaking",
        "Dual Scaling Issues",
        "Lacks Accuracy"
      ],
      nitpick: [
        "WHY IS THIS UNIT NOT DEF"
      ]
    }
  },
  // D tier
  {
    name: "C3 Shion",
    img: "shion.webp",
    tier: "D",
    opts: { supp: true, e: true },
    explanation: {
      pros: [
        "Breaking is good"
      ],
      mixed: [
        "Buffs are like... ok but lags behind in comparison to every other supp unit",
        "She is like W2 Suwako where she is trying to be dbf and supp at the same time annd fails at both"
      ],
      cons: [
        "Not only are her killers shit but she has no killers p0 at all. Reliant on crit acc memes to do dmg. Her hard scaling isn't even good.",
        "Divided Bullet Types and ELements on her LW"
      ],
      extra: [
        "Aa! Damegami-sama!"
      ]
    }
  },
  {
    name: "C3 Remilia",
    img: "c3 remilia.webp",
    tier: "D",
    opts: { def: true, e: true },
    explanation: {
      pros: [
        "High Damage Potential",
        "Great Breaking Capability"
      ],
      boons: [
        "Her stat distribution is very minmaxed"
      ],
      mixed: [
        "Killers are a Mixed Bag"
      ],
      cons: [
        "Lacking in Atk Self Setup or Support",
        "No Accuracy in her Kit",
        "Often times nerfed or lacks places for use in content"
      ],
      nitpick: [
        "Bis isn't a bis for no reason"
      ]
    }
  },
  {
    name: "C3 Flandre",
    img: "c3 flandre.webp",
    tier: "D",
    opts: { dbf: true, e: true },
    explanation: {
      pros: [
        "Breaking Ability is quite good, has 7 aoe anom breaks."
      ],
      mixed: [
        "Unimpressive, very mixed Killers",
        "Self Setup and Debuffs are pretty underwhelming",
        "Quite a lot of RNG in her Kit, including only 80% Stun on LW",
        "Can't break the anomalies she reflects"
      ],
      cons: [
        "Her Yin Def II Down is ST for no reason",
        "Lacks Quick",
        "You either debuff or you break, no in between with this unit thanks to how her skills work. Kind of defeats her entire point"
      ]
    }
  },
  {
    name: "C3 Kokoro",
    img: "c3 kokoro.webp",
    tier: "D",
    opts: { dbf: true, e: true },
    explanation: {
      pros: [
        "Does C3 Hecatia's Job but Better (She debuffs good)",
        "Breaks are decent"
      ],
      mixed: [
        "Kit is filled with lots of useless garbage (atk debuffs)"
      ],
      cons: [
        "No damage to speak of. Bad killers and abysmal scaling.",
        "Lacks Support or Util"
      ]
    }
  },
  {
    name: "C3 Hecatia",
    img: "c3 hecatia.webp",
    tier: "D",
    opts: { dbf: true, e: true },
    explanation: {
      pros: [
        "Decently High Debuffs in All Aspects"
      ],
      mixed: [
        "Recent Yang Def II Debuff \"Buff\" Mostly Hurts in Practice (Good for EB though)"
      ],
      cons: [
        "Poor Killer Range",
        "Lacking in Offensive Self Setup or Support"
      ],
      extra: [
        "Temporarily carried by Swimsuit Killer stages."
      ]
    }
  },
  {
    name: "C8<< Koishi",
    img: "C8lessthanlessthan Koishi.webp",
    tier: "D",
    opts: { spd: true, e: true },
    explanation: {
      pros: [
        "Decent Supporting Ability"
      ],
      boons: [
        "Extremely Good Solo LW"
      ],
      mixed: [
        "Misses out on Breaks/AoE Damage if she wants to maximize Support due to the nature of her kit design",
        "Disjointed Elemental Spread"
      ],
      cons: [
        "In general, lacks Agi I or II buffs",
        "Extremely Bad Killers and Solo LW immediately culls usability"
      ]
    }
  },
  {
    name: "C3< Alice",
    img: "autumn alice.webp",
    tier: "D",
    opts: { heal: true, e: true },
    explanation: {
      pros: [
        "Actually helpful utility"
      ],
      mixed: [
        "Lacking in ways to extend utility",
        "Yin def II down is hard to use (is a heal type btw)"
      ],
      cons: [
        "What is that killer lmfao",
        "Can't Set Up Dual Scaling",
        "Requires killer for damage",
        "Breaks are Worse than half of D tier"
      ]
    }
  },
  {
    name: "C3≥ Hina",
    img: "mech hina.webp",
    tier: "D",
    opts: { atk: true, e: true },
    explanation: {
      pros: [
        "4 Breaks are decent for her tier ig"
      ],
      mixed: [
        "Niche Damage - Can nuke but on subpar Killers"
      ],
      cons: [
        "Very selfish buffs overall",
        "Solo LW."
      ],
      extra: [
        "Go watch gurrenn lagann it’s a great anime"
      ]
    }
  },
  {
    name: "C3∫ Ran",
    img: "c3int ran.webp",
    tier: "D",
    opts: { dest: true, e: true },
    explanation: {
      pros: [
        "The Best STLW in the Game backed by a High-Damaging AoE Spellcard making for consistent damage"
      ],
      mixed: [
        "High Buff Counts throughout her Kit, also further supplanted by High Acc Support. However she is rather slow so the buffs aren't as good as they would like to be (aka her skills)",
        "Leans into Acc Support too much while leaving out space for other kinds of Util or Buffs (Nursen Issue)"
      ],
      cons: [
        "Earth AoE (the bad one) has 7 breaks while the Metal AoE (the good one) doesn't even have anomaly infliction tethering her to require a good breaker or pair of breakers",
        "Solo Last Word without debuffs so she loses a lot of her potential kit immediately"
      ]
    }
  },
  {
    name: "L80 Flandre",
    img: "l80 flandre.webp",
    tier: "D",
    opts: { def: true, r: true },
    explanation: {
      pros: [
        "Decent Self Setup with Def Down on Last Word"
      ],
      mixed: [
        "Could use some Yin Atk Support",
        "Nearly Entirely Mono Star, while the rest of her elements are mixed"
      ],
      cons: [
        "Low Damage due to Bad Killers (Why are her gensokyo killers on her AoE instead of her Last Word)"
      ],
      nitpick: [
        "Is a Def unit"
      ],
      extra: [
        "she's (not) alright"
      ]
    }
  },
  {
    name: "L80 Suwako",
    img: "mv suwa.webp",
    tier: "D",
    opts: { supp: true, r: true },
    explanation: {
      pros: [
        "Decent Damage Potential",
        "Decent Breaks"
      ],
      mixed: [
        "Somewhat Middling Support"
      ],
      cons: [
        "Unimpressive Killer Range",
        "No Acc Sources outside of Acc II"
      ]
    }
  },
  {
    name: "L80 Koishi",
    img: "koosh.webp",
    tier: "D",
    opts: { dbf: true, r: true },
    explanation: {
      pros: [
        "Solid Damage Potential on Last Word",
        "Solid Overall Support and Breaking"
      ],
      mixed: [
        "Middling Debuff Potential without Story Cards",
        "Trades scaling for extremely high Yin Atk stat. This kind of backfires into making her equal to someone with mid stats into both",
        "RNG"
      ],
      cons: [
        "Terrible Spellcard Damage",
        "In practice cant buff or debuff properly so just kinda does nothing if you dont babysit her"
      ]
    }
  },
  {
    name: "L80 Mokou",
    img: "l80 mokou.webp",
    tier: "D",
    opts: { heal: true, r: true },
    explanation: {
      pros: [
        "The Primary Appeal of her Kit is her Yang Def and Atk II Buffs for the Party which can go a long way with proper support",
        "Has up to 5 Def Down on her Last Word with innate debuff + Barrier Status card"
      ],
      boons: [
        "Immortal vs. 1 unit"
      ],
      mixed: [
        "Generally lacks Utility outside of Party Acc on Graze, Graze restoration and her 2 Unbinds"
      ],
      cons: [
        "Skill 2 Combined P, Yang Attack and Unbinds which can make her practical use very limited in situations where you want them to be spread out",
        "Extremely bad Rank I buffs between Gauges made exponentially worse by being Dual Scaling as well as having 0 Crit Attack and Very Few Innate Yang Atk Buffs",
        "High Damage Potential is further limited by having her Gensokyo killers being secondary while her p0 killers on her AoE and Last Word are virtually nonexistent (yes even if they're Para Pres, see FAQ)"
      ],
      nitpick: [
        "Extremely Long LW"
      ],
      extra: [
        "Immortal vs. Solo Enemy",
        "Basically she is now an EBR merchant like the other recently buffed old relics."
      ]
    }
  },
  {
    name: "L80 Marisa",
    img: "l80 marisa.webp",
    tier: "D",
    opts: { spd: true, r: true },
    explanation: {
      pros: [
        "High Util between Gauges thanks to Short & Useful Skills and Good Breaks (6 Early)",
        "Last Gauge Nuking is Decent thanks to Ample Innate Def Down"
      ],
      cons: [
        "Notably Lacks AoE Spellcard Damage. Never use it for damage, ever.",
        "Buffs and Support between Gauges is notably below average for her tier. Really isn't the amazing support she once was."
      ],
      extra: [
        "@ instead lmao",
        "Just use mugetsu usually, mvmors is less reliable as your other unit needs to be able to break themselves. and if you can use sanmu you always will.",
        "NOTABLE PAIRINGS (Not included in tiering): Same as Mugetsu but worse. Yang/Burn is possibly the most neutered archetype in the game."
      ]
    }
  },
  {
    name: "A7& Lily",
    img: "a7& lily.webp",
    tier: "D",
    opts: { dest: true, ex: true },
    explanation: {
      pros: [
        "Youkai Killer",
        "Acc Sufficient",
        "Her Effects are Decent"
      ],
      mixed: [
        "Killers Overlap with NLM Lines",
        "Essentially a Mono Sun Unit",
        "Needs a considerable amount of support"
      ],
      cons: [
        "Shit Breaks",
        "Shit Spellcard Dmg",
        "0 Anomaly Interactions on Ability"
      ],
      nitpick: [
        "Her Skill 3 has 1 self barr cleanse. Like why"
      ]
    }
  },
  {
    name: "A7.5& Suika",
    img: "a7.5& suika.webp",
    tier: "D",
    opts: { atk: true, ex: true },
    explanation: {
      pros: [
        "Good Killer Range"
      ],
      mixed: [
        "Mid buffs and debuffs",
        "Has No Ele Lines"
      ],
      cons: [
        "Poor Breaking Ability. Like really bad for late 2024",
        "Mono metal",
        "Acc Issues"
      ]
    }
  },
  {
    name: "A10& Minoriko",
    img: "a10& minoriko.webp",
    tier: "D",
    opts: { tec: true, ex: true },
    explanation: {
      pros: [
        "Actually Competent Killer Set w/ bis makes her damage usable",
        "Good Debuffs & 3 Turns of Party Yin II, further capitalized on by good card access",
        "While needing p, her breaks are amazing"
      ],
      mixed: [
        "5 AoE Spellcards but no nuking spell",
        "Very Much a Buff Sink - Needs lots of support to give back to the party. Mostly in P and Acc",
        "Damage Output Tends to be Unreliable"
      ],
      cons: [
        "Only Breaks 1 Set of Anomalies at a Time. Breaking is NOT complemented by low speed and low P gain.",
        "Party Paralyze & Poison can & will be annoying",
        "Unreliable for Farming, very much a clear unit."
      ],
      nitpick: [
        "Only LW lines that matter are her lines 1 and 6 effectively; God Killer is secondary (why)"
      ],
      extra: [
        "Note that she isn't the type of unit that pairs with, say, Gengetsu. She isn't providing anything to the high tier characters who do everything. Rather acting as a battery for chars who kinda struggle in aspects. Personal damage is low on G3 though not bad for G2. Basically a util unit with chip dmg that isn't negligble with BIS. Very weird unit."
      ]
    }
  },
  {
    name: "A12& Nue",
    img: "a12& nue.jfif",
    tier: "D",
    opts: { dest: true, ex: true },
    explanation: {
      pros: [
        "Instantly caps her own Yin Atk, has a few debuffs and such too. Supp is decent"
      ],
      mixed: [
        "Has 5 AoE Spellcards, but..."
      ],
      cons: [
        "Very Disjointed Elements and she only breaks 1 Anomaly at a time",
        "Unimpressive Killer Range. She also lacks the usual Dest Crit Acc so she can't even NLM (she thinks she is spd)"
      ],
      nitpick: [
        "Extremely Long Last Word",
        "Very hard to play the game for some reason when she's on screen, could be just both tier makers though"
      ]
    }
  },
  {
    name: "A12& Ichirin",
    img: "a12& ichirin.webp",
    tier: "D",
    opts: { tec: true, ex: true },
    explanation: {
      pros: [
        "Good Self Setup, especially Crit Atk II",
        "Good Breaking"
      ],
      boons: [
        "Can AoE SC Nuke"
      ],
      mixed: [
        "Cant use Crit Acc Buffs"
      ],
      cons: [
        "SC Effects are so selfish",
        "Mixed Bullet Type LW",
        "Bad Killer Layout"
      ],
      nitpick: [
        "LW Stun is 80% wtf"
      ]
    }
  },
  {
    name: "A12& Murasa",
    img: "a12& Murasa.webp",
    tier: "D",
    opts: { atk: true, ex: true },
    explanation: {
      pros: [
        "Decent Breaking",
        "Buffs are Decent in conjunction with Cards"
      ],
      mixed: [
        "Spellcard Damage isn't that good"
      ],
      cons: [
        "Solo LW",
        "Poor Killers"
      ],
      nitpick: [
        "Has Piercing Lines"
      ]
    }
  },
  {
    name: "A13& Tojiko",
    img: "a13& tojiko.webp",
    tier: "D",
    opts: { spd: true, ex: true },
    explanation: {
      pros: [
        "Good Self Buffing & Enemy Debuffing",
        "Good Killers Wowie"
      ],
      mixed: [
        "Can't use her Crit Acc Buffs",
        "Essentially Mono Wood BUT remedied by dmg to res"
      ],
      cons: [
        "AoE is Completely Dead in the water, between lacking damage, support or breaks."
      ]
    }
  },
  {
    name: "A15A& Sanae",
    img: "a15a& sanae atk.webp",
    tier: "D",
    opts: { tec: true, ex: true },
    explanation: {
      pros: [
        "Good Breaking Utility",
        "Overall Decent Support as Well"
      ],
      boons: [
        "INSANE Res Nuke on Killer"
      ],
      mixed: [
        "Very Low AoE SC Dmg Even On KIller"
      ],
      cons: [
        "Awful, Awful Killers, Hampering Usability Immediately"
      ],
      nitpick: [
        "Has some P Issues",
        "Lmfao Eva II (Again)"
      ]
    }
  },
  {
    name: "A16& Eternity",
    img: "a16& eternity.webp",
    tier: "D",
    opts: { heal: true, ex: true },
    explanation: {
      pros: [
        "Good Yin Def Buffs, can Debuff",
        "Party Yin Atk II + Now has Real Scaling = Good Changes",
        "2 Unbinds Good when Necessary"
      ],
      mixed: [
        "Party Anom Cleanse can be Annoying",
        "Needs Yin & Crit Atk Support"
      ],
      cons: [
        "Between her soupy elements and low anom inflict her breaking ability suffers",
        "Bad Killers"
      ]
    }
  },
  {
    name: "L50ws Yukari",
    img: "l50ws yukari.webp",
    tier: "D",
    opts: { atk: true, b: true },
    explanation: {
      pros: [
        "Good Killers, passable damage"
      ],
      mixed: [
        "Mediocre Self Sufficiency",
        "Breaking is Low as well as Mono Wood"
      ],
      cons: [
        "Low Support, Questionable Def Down",
        "AoE is sad"
      ],
      nitpick: [
        "Very Useless Gimmick (it only accounts for base stat, so basically just +320 Yin Atk)"
      ],
      extra: [
        "——— A huge letdown"
      ]
    }
  },
  {
    name: "B3;6 Eirin",
    img: "b3;6 eirin.webp",
    tier: "D",
    opts: { tec: true, b: true },
    explanation: {
      pros: [
        "Good Self Buffs"
      ],
      mixed: [
        "Lacks Yang Atk outside of Spells",
        "Mid Anomaly Breaks",
        "Devastatingly High LW and AoE Damage tied to Poor, Mismatched Killers and Reliance on Dmg to Eff"
      ],
      cons: [
        "Weirdly Selfish Buffs"
      ]
    }
  },
  {
    name: "R8.-5 Youmu",
    img: "r8.-5 youmu.webp",
    tier: "D",
    opts: { spd: true, b: true },
    explanation: {
      pros: [
        "LW Nuke better than L1 Kanako on Usable Killer",
        "Usable Buffs/Breaking"
      ],
      mixed: [
        "Killer is Very Unconventional though her AoE has decent damage on kilelr"
      ],
      cons: [
        "Lacks Util outside of Breaks"
      ]
    }
  },
  {
    name: "B1-1 Reisen",
    img: "b1-1 reisen.webp",
    tier: "D",
    opts: { atk: true, b: true },
    explanation: {
      pros: [
        "4 AoE poison inflict on skill (w nyshi duos?)",
        "Has usable aoe nuke and lw buffs"
      ],
      cons: [
        "Extremely selfish buffs",
        "Solo LW"
      ]
    }
  },
  { 
  name: "F1.-5 Reimu", 
  img: "f1.-5 reimu.webp", 
  tier: "D", 
  opts: { atk: true, b: true },
  explanation: {
    pros: [
      "aoe nuke probably and has youkai anti"
    ],
    cons: [
      "self everything no fucking anom dual scaling ass stats dual attribute die"
    ]
    }
  },
  {
    name: "B1 Reisen",
    img: "b1 reisen.webp",
    tier: "D",
    opts: { atk: true, u: true },
    explanation: {
      pros: [
        "Big Damage Potential",
        "Decently Self Sufficient, Decent Support"
      ],
      mixed: [
        "Can't Take Advantage of her Crit Acc Buffs",
        "Needs more Crit Atk Support"
      ],
      cons: [
        "Poor Anomaly Breaks",
        "Middling Spell Damage"
      ]
    }
  },
  { 
    name: "B3 Reisen", 
    img: "b3 reisen.webp", 
    tier: "D", 
    opts: { tec: true, u: true },
    explanation: {
      pros: [
        "Self Buffs are Good",
        "AoE is extremely good on killer"
      ],
      mixed: [
        "Lots of useless stuff in her kit (acc down)",
        "Elemental Combo + Bullet Types will never line up ever"
      ],
      cons: [
        "Breaks Lag Behind in Modern Day, no AoE Anom breaks",
        "Bad Killers",
        "No Crit Atk",
        "Divided Last Word"
      ],
      extra: [
        "Formerly top 1. A long time ago."
      ]
    }
  },
  {
    name: "B5 Reisen",
    img: "b5 reisen.webp",
    tier: "D",
    opts: { def: true, u: true },
    explanation: {
      pros: [
        "Great Party Yin Def Support",
        "Decently Self Sufficient",
        "High Damage Potential"
      ],
      boons: [
        "Great Tanking Utility, for what it's worth."
      ],
      mixed: [
        "AoE spell's high damage potential is tied to poop killers"
      ],
      cons: [
        "Inflicts Anomalies Post-Spellcard",
        "Lacks AoE Anomaly Breaks",
        "Needs Crit Atk, P and Yin Atk Support"
      ],
      extra: [
        "The original immortal. This unit was crazy back in the day"
      ]
    }
  },
  {
    name: "B3 Komachi",
    img: "b3 komachi.webp",
    tier: "D",
    opts: { spd: true, u: true },
    explanation: {
      pros: [
        "Breaking is quite decent"
      ],
      mixed: [
        "Self Setup/Support is... OK but it's filled with lots of needless and useless effects"
      ],
      cons: [
        "Killers are Bad",
        "Mixed LW which she can't support in the slightest (her stats skew highly towards yang and she has 0 yin atk up in her kit)"
      ]
    }
  },
  {
    name: "B3 Seija",
    img: "W5 Seija.webp",
    tier: "D",
    opts: { dest: true, u: true },
    explanation: {
      pros: [
        "Decent Buffs"
      ],
      mixed: [
        "Very Privy to High Damage Variance. Really wants outside support in Acc and Crit Acc",
        "Wants more buffs in general"
      ],
      cons: [
        "Generally Lacks Util or Debuffs",
        "Disjointed Elemental Spread",
        "Being full specular is a debuff"
      ],
      nitpick: [
        "Needs P Support"
      ],
      extra: [
        "@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@ (Good Gengetsu Synergy)"
      ]
    }
  },
  {
    name: "B3 Benben",
    img: "b3 benben.webp",
    tier: "D",
    opts: { dbf: true, u: true },
    explanation: {
      pros: [
        "Yang Debuffs are good combined with poison",
        "Self setup is.... passable?"
      ],
      mixed: [
        "Middling Support",
        "Lots of her kit is just useless",
        "Very Mixed Breaks"
      ],
      cons: [
        "Bad Killers"
      ]
    }
  },
  {
    name: "B3 Rei'sen",
    img: "b3 peacekeeper.webp",
    tier: "D",
    opts: { supp: true, u: true },
    explanation: {
      pros: [
        "Has Youkai Killer",
        "Yang/Dest Supp is Decent"
      ],
      boons: [
        "Fairy Killer"
      ],
      mixed: [
        "Dmg is pretty mid",
        "Very Soupy Eles",
        "SC Effs are pretty mid"
      ],
      cons: [
        "No Anom Breaks",
        "Very reliant on JP Rein to extend buffs. Otherwise she can't extend buffs for shit."
      ],
      extra: [
        "Rein 2.0 fixes her extention issues for the most part.."
      ]
    }
  },
  {
    name: "B3 Yorihime",
    img: "b3 yorihimee.webp",
    tier: "D",
    opts: { atk: true, u: true },
    explanation: {
      pros: [
        "Huge Last Word Damage Potential",
        "Built In Yang Def Debuffs can be useful",
        "Decent Self Sustainability"
      ],
      mixed: [
        "Middling Support"
      ],
      cons: [
        "Poor Buff Recovery",
        "Lacks Good Breaks"
      ]
    }
  },
  {
    name: "B5 Alice",
    img: "b5 alice.webp",
    tier: "D",
    opts: { supp: true, u: true },
    explanation: {
      pros: [
        "Great Yang Support",
        "High Scaling Values",
        "Decent Support Capabilities"
      ],
      mixed: [
        "Very Mixed Elements",
        "Party Burn and Paralyze can and will be Annoying",
        "Her Last Word targets Yin Def",
        "Needs Help setting up Dual Scaling"
      ],
      cons: [
        "Her Spellcard Anomalies apply After they're done",
        "So much RNG in her Kit",
        "Poor Killers",
        "She applies so many anomalies to herself but they're all heal instead of being anything useful. Why does this unit need to heal so much."
      ],
      nitpick: [
        "She got a BIS but can’t use its effects because her LW is Specular"
      ],
      extra: [
        "One of the weirder units in THLW"
      ]
    }
  },
  {
    name: "B5 Yukari",
    img: "b5 Yukari.webp",
    tier: "D",
    opts: { heal: true, u: true },
    explanation: {
      pros: [
        "Great buffing for herself",
        "Good Breaking Ability"
      ],
      cons: [
        "LW AoE Neutral nuke is completely flaccid as it has next to no tangible damage"
      ]
    }
  },
  {
    name: "B5 Yuyuko",
    img: "b5 yuyuko.webp",
    tier: "D",
    opts: { dbf: true, u: true },
    explanation: {
      pros: [
        "Idk her breaks and debuffs are ok",
        "P0 AoE Killers and her killer dmg is very good thanks to scaling and dmg to eff"
      ],
      mixed: [
        "Essentially Mono Wood"
      ],
      cons: [
        "0 sources of acc in her kit",
        "Killer bad L",
        "Half her kit is just useless, i WILL cry if they leave her like this"
      ],
      nitpick: [
        "Used the wrong theme smh"
      ]
    }
  },
  {
    name: "B5 Lyrica",
    img: "b5 lyrica.webp",
    tier: "D",
    opts: { dest: true, u: true },
    explanation: {
      pros: [
        "Self Setup is Decent"
      ],
      mixed: [
        "Accuracy is Inline-Based",
        "Party Paralyze. Wooo"
      ],
      cons: [
        "Say goodbye to consistency with how much RNG this unit has",
        "Her killers are very bad, carried by virtue of being Dest",
        "Does nothing to set up Slice Scaling"
      ]
    }
  },
  {
    name: "E1 Patchouli",
    img: "e1 patchouli.webp",
    tier: "D",
    opts: { atk: true, u: true },
    explanation: {
      pros: [
        "Quite Good Last Word Damage",
        "Decent Self Sufficiency",
        "Support & Debuffs now Good"
      ],
      boons: [
        "One of the Strongest ST SC's in the game lol"
      ],
      mixed: [
        "AoE Spellcard Damage is just OK",
        "Support Lags Behind for Modern Standards"
      ],
      cons: [
        "Aside from Earth, very mixed elements",
        "Cannot Break the Anomalies she Inflicts on turn 1 without external supports. Can't break her skill inflict anom on AoE either.",
        "Relies on Cards for Crit Atk and Yang Def Down as she lacks those"
      ]
    }
  },
  {
    name: "E1 Meiling",
    img: "e1 meiling.webp",
    tier: "D",
    opts: { def: true, u: true },
    explanation: {
      pros: [
        "High Damage Output & Great Killers",
        "Good Yin & Tank Sustainability",
        "Has Real Debuffs"
      ],
      mixed: [
        "Below average support"
      ],
      cons: [
        "Weak Spellcard Damage",
        "Weak & RNG Breaks",
        "Poor Buff Removal Recovery"
      ],
      extra: [
        "Very similar to kannagi ngl"
      ]
    }
  },
  {
    name: "E1 Sakuya",
    img: "e1 sakuya.webp",
    tier: "D",
    opts: { dest: true, u: true },
    explanation: {
      pros: [
        "Very High Damage Potential with High Crit Accuracy & Decent Killers",
        "Self Sufficienct in Crit, Accuracy & P",
        "Breaking Ability now up to par (good)"
      ],
      mixed: [
        "Middling Self Setup in Yang Atk & Agility"
      ],
      cons: [
        "Low Support",
        "Sun locked"
      ],
      nitpick: [
        "Lost her incinerate & charge in recent Buffs"
      ]
    }
  },
  {
    name: "H5 Doremy",
    img: "h5 doremy.webp",
    tier: "D",
    opts: { dbf: true, u: true },
    explanation: {
      pros: [
        "Having her Def Down be split between 2 skills can be nice",
        "Very Good Yang Debuff Capability"
      ],
      cons: [
        "0 Self Setup or Support of any kind outside of debuffing",
        "Terrible Killers and just Abysmal damage",
        "Elemental Breaks are all over the place",
        "RNG stun on her AoE"
      ],
      extra: [
        "Spare yourself the dolls on this unit, just use them on b3 eiki"
      ]
    }
  },
  {
    name: "H5 Yamame",
    img: "h5 yamame.webp",
    tier: "D",
    opts: { heal: true, u: true },
    explanation: {
      pros: [
        "Usable Last Word and AoE Damage with her Last Word having Decent Killers",
        "Usable Utility in the form of and Barrier Restores and other Minor Traits"
      ],
      mixed: [
        "elf Agi on Boost can mess up her turn order, leading to suboptimal use"
      ],
      cons: [
        "AoE and Last Word are disjointed elements while she herself has no Dmg to Eff/Res, meaning if you want to use her for her AoE Nuke her Last Word becomes effectively worthless outside of being an Ikaruga Bot. Also AoE Killers are Lackluster.",
        "Is a Dual Scaling Unit that RELIES ON HER Dual Scaling (Bad Yin Atk Stat) for her Damage, leading to her damage never being realistic ever."
      ]
    }
  },
  {
    name: "Lr Nitori",
    img: "goki.webp",
    tier: "D",
    opts: { atk: true, u: true },
    explanation: {
      pros: [
        "Great Support & Self Sufficiency",
        "Strong Killers & Anomalies"
      ],
      mixed: [
        "Focus Down can work in and against your favour",
        "Somewhat Soupy Elements"
      ],
      cons: [
        "Surprisingly Low Damage"
      ],
      extra: [
        "This character is extremely sad. Her kit lures players in and when they obtain her they realize how quickly she falls off in practice."
      ]
    }
  },
  { 
    name: "R8 Youmu", 
    img: "r8 youmu.webp", 
    tier: "D", 
    opts: { spd: true, u: true },
    explanation: {
      pros: [
        "High Damage Floor, Low Damage Ceiling (Unless you can hit her very niche killers)"
      ],
      boons: [
        "Fairy Killer"
      ],
      mixed: [
        "RNG Anom Breaks",
        "Self Setup is... ok but needs help"
      ],
      cons: [
        "No Innate Acc",
        "Bad Killers",
        "Very Mixed Breaks",
        "Basically does nothing for support"
      ],
      extra: [
        "Rebirth helps her a lot.",
        "first solo phantasm 4t, good for Fire EX"
      ]
    }
  },
  {
    name: "R2 Yuyuko",
    img: "r2 yuyuko.webp",
    tier: "D",
    opts: { spd: true, u: true },
    explanation: {
      pros: [
        "Youkai Killer",
        "Her skills set herself up alright"
      ],
      mixed: [
        "Needs help actually sustaining said buffs",
        "Mono Water",
        "NOTICEABLE Damage Ceiling"
      ],
      cons: [
        "Her spellcards are garbage in terms of breaks, damage or effects",
        "Needs Crit Atk"
      ]
    }
  },
  {
    name: "S2 Satori",
    img: "s2 satori.webp",
    tier: "D",
    opts: { heal: true, u: true },
    explanation: {
      pros: [
        "Decently Wide Killers",
        "Ok Yin Atk Setup, Decent Debuffs",
        "Good Utility"
      ],
      mixed: [
        "Somewhat Selfish Attack Buffs",
        "Very Fire-Locked"
      ],
      cons: [
        "No AoE Anomaly Breaks",
        "Spellcards Lack Attack Buffs",
        "Low Damage. Needs Rebirth + 100% Buff Card to catch up to average. Still has low spellcard damage (Her scaling is totally fucked)"
      ],
      nitpick: [
        "Primarily scales off Yin Def with a relatively small Yin Def stat"
      ]
    }
  },
  {
    name: "S5 Utsuho (Okuu)",
    img: "s5 utsuho.webp",
    tier: "D",
    opts: { atk: true, u: true },
    explanation: {
      pros: [
        "Great Crit & Yang Support",
        "Good Breaking Capabilities"
      ],
      cons: [
        "Poor Killers, Can't take Real Advantage of her Crit Buffs as she isn't Dest",
        "Can't set up her own Dual Scale at all"
      ]
    }
  },
  {
    name: "S5 Rin (Orin)",
    img: "s5 rin.webp",
    tier: "D",
    opts: { spd: true, u: true },
    explanation: {
      pros: [
        "Good Party Support on Skills & Some Debuffing Now",
        "Good Breaking Capability"
      ],
      mixed: [
        "Party Burn can be Annoying"
      ],
      cons: [
        "Low Damage, Lacks Niches"
      ]
    }
  },
  {
    name: "T5 Tenshi",
    img: "t5 tenshi.webp",
    tier: "D",
    opts: { spd: true, u: true },
    explanation: {
      pros: [
        "Very High Damage Potential on Last Word ",
        "Good Debuffs & Agility Support"
      ],
      mixed: [
        "RNG Barr Support"
      ],
      cons: [
        "Poor AoE Spellcard Damage",
        "Needs heavy Yang & Crit support",
        "Anomalies are Single Target",
        "Damage to eff means her \"crazy damage\" is often overblown to the point it could fail"
      ],
      extra: [
        "*Possbily the most overblown unit of all time, in a fire stage where she is unable to nuke all enemies (dmg to eff unit) she provides less than even some C tier units",
        "Solos 4 Ele EX"
      ]
    }
  },
  { 
    name: "T5 Reisen", 
    img: "t5 reisen.webp", 
    tier: "D", 
    opts: { dest: true, u: true },
    explanation: {
      pros: [
        "Decent Yang/Crit Support",
        "Actually Competent AoE Spellcard Damage on Killer"
      ],
      mixed: [
        "Can't Dest"
      ],
      cons: [
        "Breaking Sucks",
        "Inflicts Anoms, doesn't break them.",
        "Bad Killers",
        "Awful just Abysmal Last Word"
      ],
      extra: [
        "lol self dmg to eff up"
      ]
    }
  },
  {
    name: "W2 Suwako",
    img: "suwawa.webp",
    tier: "D",
    opts: { dbf: true, u: true },
    explanation: {
      pros: [
        "Her Effects aren't Totally Useless"
      ],
      mixed: [
        "Damage on Killer isn't unusable but not exactly good",
        "She is trying to be both a support unit and a dbf unit and fails at both. Lots of useless effects or stuff that just doesn't work."
      ],
      cons: [
        "Unimpressive Killers",
        "Elements are Completely Disjointed. This unit has 18 water breaks and can't be called a water unit like?????"
      ],
      extra: [
        "Identity Crisis: The unit"
      ]
    }
  },
  {
    name: "W3 Momiji",
    img: "w3 momiji.webp",
    tier: "D",
    opts: { spd: true, u: true },
    explanation: {
      pros: [
        "Good LW Killers",
        "Decent Debuffs & Effects"
      ],
      mixed: [
        "Self Setup is Decent, but Support is weirdly Selfish",
        "NOTICEABLY LOW LW Damage Ceiling (similar to ex minoriko)"
      ],
      cons: [
        "Again, AoE leaves a lot to be desired between not having breaks and bad innate killers (good dmg on killer though)"
      ]
    }
  },
  {
    name: "Z1 Marisa",
    img: "z1 marisa.webp",
    tier: "D",
    opts: { dest: true, u: true },
    explanation: {
      pros: [
        "Powerful Last Word and Reasonable All AOE Spellcard Damage",
        "Decent Self Sustainability"
      ],
      mixed: [
        "Varied Elemental Breaks"
      ],
      cons: [
        "Effects have very short durations",
        "Faces Accuracy Issues and Damage Variance",
        "Obviously her breaks are awful in the modern day",
        "Inflicts Anoms she dsoesn't break"
      ],
      extra: [
        "Note: A lot of this is supported by her rebirth. Without her rebirth she's nearly useless."
      ]
    }
  },
  {
    name: "Z3 Alice",
    img: "z3 alice.webp",
    tier: "D",
    opts: { def: true, u: true },
    explanation: {
      pros: [
        "Amazing Last Word Nuke with Great Card Access for Debuffs"
      ],
      cons: [
        "Lacks Buffs throughout Gauges",
        "Not that it matters since her AoE Spellcard Damage sucks anyways",
        "Soupy and RNG Breaks"
      ],
      extra: [
        "Generally just a one-note nuker"
      ]
    }
  },
  {
    name: "Z3 Remilia",
    img: "mg remi.webp",
    tier: "D",
    opts: { heal: true, u: true },
    explanation: {
      pros: [
        "Great LW Nuke with Good Cards",
        "Good Party Yin Support",
        "Good Debuffs & Utility"
      ],
      mixed: [
        "Somewhat Soupy Elements"
      ],
      cons: [
        "Low Spellcard Damage (Her ST SC looks good, but it just... isn't.",
        "Anomalies are Solo-Targeting, no AoE Anomaly Breaks outside of LW?",
        "Lacks Crit Atk"
      ],
      nitpick: [
        "Tediously Long Animations"
      ]
    }
  },
  {
    name: "A6 Meiling",
    img: "a6 meiling.webp",
    tier: "D",
    opts: { spd: true, a: true },
    explanation: {
      pros: [
        "Damage is Hilarious on Killer",
        "Effects are OK"
      ],
      mixed: [
        "Obsessing over Guard/Tank stuff is more of a waste",
        "Needs much more support"
      ],
      cons: [
        "Can't set up her dual scaling well",
        "Bad Killers",
        "Poor Breaking Ability"
      ]
    }
  },
  {
    name: "A6 Patchouli",
    img: "a6 patchouli.webp",
    tier: "D",
    opts: { dest: true, a: true },
    explanation: {
      pros: [
        "Nice Damage Potential",
        "Decent AoE Spell",
        "Healthy amounts of Crit Acc"
      ],
      mixed: [
        "Support & Self Setup are very Card Reliant",
        "Dated Anomaly Breaks"
      ],
      cons: [
        "Very Mixed Elements",
        "Bad Killers"
      ],
      extra: [
        "EX tier in satisfying animations"
      ]
    }
  },
  {
    name: "A6 Flandre",
    img: "a6 flandre.webp",
    tier: "D",
    opts: { spd: true, a: true },
    explanation: {
      pros: [
        "Good Dmg Potential on Killer",
        "Decent Skills & Setup, Useful Debuff Utility"
      ],
      mixed: [
        "Middling Breaks",
        "Essentially Star Locked",
        "Needs Yin Atk Support"
      ],
      cons: [
        "Bad Killers"
      ],
      extra: [
        "Praecard + 40% Dmg to eff goes crazy on her. If only I could combine her potent ability with her sisters' potent skills... oh well."
      ]
    }
  },
  {
    name: "A6 Lyrica",
    img: "Lyrica scar.webp",
    tier: "D",
    opts: { spd: true, a: true },
    explanation: {
      pros: [
        "Great Debuff Utility",
        "Usable Killers & Buffs"
      ],
      cons: [
        "Low Slice Scalings, Low Damage",
        "No AoE Anom Breaks aside from her LW"
      ]
    }
  },
  {
    name: "A6 Yuuka",
    img: "a6 yuuka.webp",
    tier: "D",
    opts: { heal: true, a: true },
    explanation: {
      pros: [
        "Decently Wide Killers and High Damage Output",
        "Decent Yang Sufficiency"
      ],
      mixed: [
        "Questionable Anomaly Breaks"
      ],
      cons: [
        "Pretty Selfish Buffs",
        "Requires burn breaker or her to go last."
      ]
    }
  },
  {
    name: "A6 Yukari",
    img: "a6 yukari.webp",
    tier: "D",
    opts: { spd: true, a: true },
    explanation: {
      pros: [
        "Solid Damage Output",
        "Great Party Support and Setup, Especially in Agility"
      ],
      mixed: [
        "Middling Crit Debuffs - Large Room for Improvement"
      ],
      cons: [
        "Extremely Numbers Locked - Doesn't have enough anything to warrant a higher tier"
      ]
    }
  },
  {
    name: "A6 Yuyuko",
    img: "yuyu_scar.webp",
    tier: "D",
    opts: { heal: true, a: true },
    explanation: {
      pros: [
        "Solid Damage Potential w/ Good Card Options",
        "Good Self Buffs"
      ],
      cons: [
        "Selfish Buffs & Needs Support",
        "Breaking Lags Behind",
        "Needs Crit Atk"
      ],
      extra: [
        "The funniest face on thlw"
      ]
    }
  },
  {
    name: "A6 Lunasa",
    img: "Lunasa scar.webp",
    tier: "D",
    opts: { tec: true, a: true },
    explanation: {
      pros: [
        "Great Self Setup",
        "Good Damage Potential, great AoE",
        "Good Support, Especially in Crit Atk"
      ],
      mixed: [
        "Somewhat Soupy"
      ],
      cons: [
        "Multiple sources of RNG",
        "AoE is backloaded af with 0 p refund capability"
      ]
    }
  },
  {
    name: "A6 Merlin",
    img: "Merlin scar.webp",
    tier: "D",
    opts: { atk: true, a: true },
    explanation: {
      pros: [
        "Decent Damage Potential on Decent Killers",
        "Solid Debuffs Everywhere"
      ],
      cons: [
        "Wants more Yang Atk and Scaling Buffs",
        "Inflicts unbreakable Paralyze on AoE",
        "Anomalies are Single Target",
        "Somewhat Selfish, Can't extend her Yang Atk Buffs"
      ],
      extra: [
        "She's like mini prae x kannagi"
      ]
    }
  },
  {
    name: "A7A Reimu",
    img: "a7a reimu.webp",
    tier: "D",
    opts: { tec: true, a: true },
    explanation: {
      pros: [
        "Achievable damage leads to it being higher than expected for normal use",
        "Good Yang Self Setup & Support"
      ],
      mixed: [
        "Somewhat Soupy Breaks"
      ],
      cons: [
        "Needs Crit Atk",
        "Needs more debuffs"
      ],
      extra: [
        "Your baseline for a good fes"
      ]
    }
  },
  {
    name: "A7B Reimu",
    img: "a7b reimu.webp",
    tier: "D",
    opts: { spd: true, a: true },
    explanation: {
      pros: [
        "Youkai Killer, uses KS for debuffs or uses new Ofuda D-Card for BIS and much-needed Yang buffs",
        "Breaks are relatively good for this tier"
      ],
      mixed: [
        "Mid Self Setup. Needs a lot of Crit Support",
        "RNG Anom Breaks, 3p locked"
      ],
      cons: [
        "Support is pretty mid too"
      ]
    }
  },
  {
    name: "A7A Marisa",
    img: "a7a marisa.webp",
    tier: "D",
    opts: { atk: true, a: true },
    explanation: {
      pros: [
        "High Damage Potential"
      ],
      mixed: [
        "Sacrifices a lot of Self Setup for Yin Atk, as a Yang Unit"
      ],
      cons: [
        "No AoE Anomaly Breaks"
      ]
    }
  },
  {
    name: "A7B Marisa",
    img: "a7b marisa.webp",
    tier: "D",
    opts: { dest: true, a: true },
    explanation: {
      pros: [
        "Decently High Damage Output",
        "High Crit Sustainability"
      ],
      mixed: [
        "Somewhat Soupy"
      ],
      cons: [
        "Lacks AoE Spellcard Damage or Breaks"
      ],
      extra: [
        "She's great for Fes Only"
      ]
    }
  },
  {
    name: "A7A Sakuya",
    img: "a7a sakuya.webp",
    tier: "D",
    opts: { spd: true, a: true },
    explanation: {
      pros: [
        "High Self Sustainability, Decent Buffs & Debuffs",
        "Decently High Damage, Killers and Support"
      ],
      cons: [
        "Needs Crit Atk",
        "Soupy, RNG Breaks"
      ],
      extra: [
        "Here's one thing that is obvious SHE IS NOT A DOG"
      ]
    }
  },
  {
    name: "A7B Sakuya",
    img: "a7b sakuya.webp",
    tier: "D",
    opts: { tec: true, a: true },
    explanation: {
      pros: [
        "Like Reimu, her Damage is achievable and Decent for Use",
        "Solid Yang & Crit Setup",
        "Overflow + Breaks give her decent Util"
      ],
      mixed: [
        "Somewhat Soupy"
      ],
      cons: [
        "Needs more Agility Buffs",
        "Very, Very Noticeable Damage Ceiling"
      ],
      extra: [
        "solos moon ex",
        "ALL HAIL OUR QUEEN OF OVERFLOW"
      ]
    }
  },
  {
    name: "A7 Chen",
    img: "a7 chen.webp",
    tier: "D",
    opts: { tec: true, a: true },
    explanation: {
      pros: [
        "Decent Dmg Potential",
        "Decent Self Setup"
      ],
      boons: [
        "Can AoE SC Nuke"
      ],
      mixed: [
        "Unimpressive Killer Range"
      ],
      cons: [
        "ST Anom into RNG Anom... Wtf?",
        "Very Varied Elements outside of Mono Wood AoE SC"
      ],
      extra: [
        "Pcb Chonn (shes like a6 meiling where she was delayed for a year)"
      ]
    }
  },
  {
    name: "A7 Yukari",
    img: "a7 yukari.webp",
    tier: "D",
    opts: { tec: true, a: true },
    explanation: {
      pros: [
        "Her LW Nuke is good with wide killers, and her AoE has nuke potential"
      ],
      cons: [
        "The word 'potential' is strongly carrying that. She can't set herself up for shit. Needs LOTS of support to properly cap stats.",
        "Completely disjointed elemental breaks. Also no AoE Anom Breaks w/ ST anoms."
      ],
      extra: [
        "One of the most satisfying LW Anims in the game"
      ]
    }
  },
  {
    name: "A8 Tewi",
    img: "a8 tewi.jfif",
    tier: "D",
    opts: { dest: true, a: true },
    explanation: {
      pros: [
        "Wide Killer Range",
        "Actually Good Anomaly Breaks",
        "Debuffing is Decent"
      ],
      cons: [
        "Support and Self Setup is pretty bad.",
        "Disjointed LW Bullet Types & Elements",
        "Very Soupy Elements",
        "Saddled by lots of RNG in her kit"
      ],
      extra: [
        "She doesn't look that bad and the more you look into her kit the more it seems there's nowhere to use her. Like this is pretty bad"
      ]
    }
  },
  {
    name: "A8 Eirin",
    img: "a8 eirin.webp",
    tier: "D",
    opts: { tec: true, a: true },
    explanation: {
      pros: [
        "Wide Killer Range",
        "Decent Anomaly Breaks"
      ],
      mixed: [
        "Needs more Buffs and help sustaining said buffs"
      ],
      cons: [
        "Elemental Spread is very Soupy"
      ]
    }
  },
  {
    name: "A8 Mokou",
    img: "a8 mokou.webp",
    tier: "D",
    opts: { spd: true, a: true },
    explanation: {
      pros: [
        "Decently High Damage Output",
        "Decent Self Sustainability and Support"
      ],
      mixed: [
        "Anomaly Inflict and Breaks are Solo Target",
        "Her Damage Ceilings kinda cull her use noticeably until we get a proper card for her"
      ],
      cons: [
        "No AoE Breaks aside from on Shot",
        "Low AoE Spellcard Damage"
      ]
    }
  },
  {
    name: "A9.7 Akyuu",
    img: "A9.4 Akyuu.webp",
    tier: "D",
    opts: { def: true, a: true },
    explanation: {
      pros: [
        "Decent Util and Breaking",
        "Buffs are decent"
      ],
      cons: [
        "Damage is hopeless"
      ]
    }
  },
  {
    name: "A10 Suwako",
    img: "a10 suwako.webp",
    tier: "D",
    opts: { dest: true, a: true },
    explanation: {
      pros: [
        "Self Setup isn't tragic",
        "Damage isn't tragic",
        "Pretty P Sufficient"
      ],
      mixed: [
        "Limited Anom Interactions, RNG ST Anoms"
      ],
      cons: [
        "Middling Support",
        "Unimpressive Killers"
      ]
    }
  },
  {
    name: "A10.5 Patchouli",
    img: "a10.5 patchy tec.webp",
    tier: "D",
    opts: { tec: true, a: true },
    explanation: {
      pros: [
        "Good Killer Range"
      ],
      mixed: [
        "1 AoE Para lmaoo",
        "Obsesses over barr cleanse for NO REASON instead of doing anything useful"
      ],
      cons: [
        "Completely Disjointed Elements",
        "NO ELE LINES",
        "Just Awful Skills, only useful thing is AoE def down"
      ]
    }
  },
  { 
    name: "A11 Koishi", 
    img: "a11 koishi.webp", 
    tier: "D",  
    opts: { spd: true, a: true },
    explanation: {
      pros: [
        "1.1 Million AoE damage with Rein on killer (this is the only reason for her tier placement in D everything else is abysmal dogshit)"
      ],
      mixed: [
        "Mid DMG on her LW even with killers hit. The damage ceiling is low with those slice values",
        "Inflicts Anomalies post Spellcard",
        "Self Setup and Debuffs are Decent but needs more help.",
        "Good Killers are Secondary on her LW"
      ],
      cons: [
        "Very Little in the way for Support",
        "Anomaly Breaks are limited to shots",
        "No Crit Atk"
      ],
      extra: [
        "This units' main claim to fame was having her killers line up with a lot of CQ back in the day.",
        "Solos water EX (somehow)"
      ]
    }
  },
  {
    name: "A12.3 Meiling",
    img: "a12.3 Meiling.webp",
    tier: "D",
    opts: { tec: true, a: true },
    explanation: {
      pros: [
        "Great Killers"
      ],
      boons: [
        "SC1 Can (Kinda) Nuke (it's not very practical)"
      ],
      mixed: [
        "Effects are rather mid",
        "Debuffs Evasion instead of buffing Acc",
        "Dmg to Eff Weighted"
      ],
      cons: [
        "Rather Selfish Buffs"
      ]
    }
  },
  {
    name: "A14 Seija",
    img: "seija.webp",
    tier: "D",
    opts: { dbf: true, a: true },
    explanation: {
      pros: [
        "Good Damage Potential w/ Great Killers",
        "Good Yang Debuffs Everywhere",
        "Decent Party Buffs & Support"
      ],
      mixed: [
        "Half of the stuff in her skills is useless"
      ],
      cons: [
        "Doesn't set up her own Yin Atk & Def",
        "No AoE Anomaly Breaks"
      ]
    }
  },
  {
    name: "A14 Shinmy",
    img: "shinmy.webp",
    tier: "D",
    opts: { dest: true, a: true },
    explanation: {
      pros: [
        "A dest unit with actual self sufficiency and party acc????"
      ],
      mixed: [
        "Her Genso/Youkai killers are on everything but p0 of her last word. THAT'S NOT HOW DEST UNITS WORK!!!!! Anyhow this culls her damage and usefulness immediately as her p0 killers are not good."
      ],
      cons: [
        "Disjointed Bullet Types on LW",
        "Breaks are completely disjointed",
        "Inflicts burn on her AoE which she doesn't break. Bring a burn breaker (which probably won't work anyways considering she is rather slow)"
      ]
    }
  },
  {
    name: "A16 Okina",
    img: "A16 Okina.webp",
    tier: "D",
    opts: { tec: true, a: true },
    explanation: {
      pros: [
        "Normally this isn't counted as a niche but Breaking 7 Freeze on her LW is this units' only niche so we're counting it",
        "Good Party Yang & Crit Buffs throughout her kit, usable P and Acc Util to complement her supportive Role"
      ],
      cons: [
        "2 Solo Spellcards really hurt any hope of using her outside her LW",
        "LW Damage is just bad and completely disjointed."
      ]
    }
  },
  {
    name: "L1 Nazrin",
    img: "nazrin.webp",
    tier: "D",
    opts: { supp: true, g: true },
    explanation: {
      pros: [
        "Her LW and AoE can nuke thanks to Human and Youkai Killers"
      ],
      mixed: [
        "Breaks are lagging behind for modern day use",
        "Support isn't bad per se but definitely shows its age. It won't be enough"
      ],
      cons: [
        "Low Slice Scaling"
      ]
    }
  },
  {
    name: "L1 Mike",
    img: "l1 mike.webp",
    tier: "D",
    opts: { supp: true, g: true },
    explanation: {
      pros: [
        "Decent Damage Potential, HUGE AoE SC Potential",
        "Yang Supp is Decent"
      ],
      mixed: [
        "Very Soupy Breaks",
        "RNG in kit. Blehhh"
      ],
      cons: [
        "Bad Killers",
        "Next to No Anom Interactions"
      ]
    }
  },
  {
    name: "L1 Chimata",
    img: "l1 chimata.webp",
    tier: "D",
    opts: { atk: true, g: true },
    explanation: {
      pros: [
        "Decent Damage Potential that can use MGD, Very inflated ST SC dmg (like top 6 or so)",
        "Support & Debuffs are pretty decent"
      ],
      mixed: [
        "Killers are decent but not especially amazing",
        "Human God Killers are Secondary (why)"
      ],
      cons: [
        "Inflicts Blind she doesn't break on AoE",
        "Very Rainbow Elements"
      ],
      extra: [
        "Happy Pride Month!!!"
      ]
    }
  },
  {
    name: "L1 Momoyo",
    img: "l1 momoyo.webp",
    tier: "D",
    opts: { dest: true, g: true },
    explanation: {
      pros: [
        "Decent Anomaly and Elemental Breaks",
        "Great Killers and High Crit Accuracy",
        "Decent Self Sustainability"
      ],
      mixed: [
        "Middling Support",
        "Crit Eva Down over Crit Acc Up, debuffs are 1 turn",
        "The Usual Dest Damage Variance Issues"
      ],
      cons: [
        "Poor Spell DMG",
        "No Innate Accuracy, has trouble sustaining buffs"
      ]
    }
  },
  {
    name: "L1 Enoko",
    img: "l1 enoko.webp",
    tier: "D",
    opts: { spd: true, g: true },
    explanation: {
      pros: [
        "Surprisingly capable aoe spell even if its not amazing"
      ],
      cons: [
        "Cant nuke on no fb, can only nuke on fb ever"
      ],
      extra: [
        "\"If youre good you can use anyone and still clear\" enoko fans seeing her pierce lines (literally cant clear with her):"
      ]
    }
  },
  {
    name: "L1 Chiyari",
    img: "l1 chiyari.webp",
    tier: "D",
    opts: { atk: true, g: true },
    explanation: {
      pros: [
        "Prae card lmfao",
        "Gensokyo Killer",
        "Can self setup"
      ],
      mixed: [
        "Very hard breaks to work with"
      ],
      cons: [
        "Rather reliant on overlap to reach her damage"
      ],
      extra: [
        "Actually usable! (thanks to killers and no stupid shit in kit)"
      ]
    }
  },
  {
    name: "L1 Zanmu",
    img: "l1 zanmu heal.webp",
    tier: "D",
    opts: { heal: true, g: true },
    explanation: {
      pros: [
        "Self Setup is like, ok. Has bind clears and decent amount of Yin Atk"
      ],
      mixed: [
        "Evasion Down instead of Acc Up"
      ],
      cons: [
        "Shit Killers",
        "No Anom Breaks",
        "Very odd bullet layouts"
      ],
      extra: [
        "You're telling me they gave biten and enoko genso killer and not zanmu. They even forgot her rock. Are you kidding me"
      ]
    }
  },
  {
    name: "L1 Ubame",
    img: "l1 ubame.webp",
    tier: "D",
    opts: { dest: true, g: true },
    explanation: {
      pros: [
        "Decent Buffs Across the Board",
        "Consistent AoE and LW Damage on Killer"
      ],
      cons: [
        "Bad Killer",
        "No Util"
      ]
    }
  },
  {
    name: "L1 Ibaraki's Arm",
    img: "l1 arm.webp",
    tier: "D",
    opts: { dest: true, g: true },
    explanation: {
      pros: [
        "Great Crit Support, Additional (Inconsistent) Stun Utility",
        "Decently High Damage Output that's even better with Rebirth"
      ],
      mixed: [
        "Low Innate Yin Atk Gain"
      ],
      cons: [
        "Poor Elemental Breaks, Dated Anomaly Breaks",
        "Can't set up her dual scaling. Her dual scaling is also very low."
      ]
    }
  },
  {
    name: "Az1 Marisa",
    img: "Az1 Marisa.webp",
    tier: "D",
    opts: { dbf: true, y: true },
    explanation: {
      pros: [
        "Has relatively good breaks",
        "Has Decent Party Support",
        "Pretty Good Debuff Capability",
        "Actually can Nuke Things"
      ],
      boons: [
        "SC Delay gimmick has its uses"
      ],
      cons: [
        "Still a Yukkuri so she can only go so far. While she has enough to escape the confines of the tier of her species, everything else is so, so limited compared to the rest of the game. Hence her placement in D"
      ],
      extra: [
        "Why does this unit exist???",
        "Girl why you so HP",
        "How is she doing this"
      ]
    }
  },
  {
    name: "Ar8 Youmu",
    img: "ar8 youmu.webp",
    tier: "D",
    opts: { spd: true, y: true },
    explanation: {
      pros: [
        "Has Innate -4 Def Down on Both Yin and Yang before cards... lol",
        "Somehow, Someway, her damage is... very good both for her rarity and her tier. Lol. "
      ],
      boons: [
        "Mini Mima skill is pretty cool"
      ],
      cons: [
        "It's a Yukkuri, there's a limit to what they can do in regards to anything for conventional tierlist standards. Yukkuris like this one are designed for unconventional play, so have fun.",
        "Mega ass P issues"
      ],
      extra: [
        "Spd with 50 agi. Lol"
      ]
    }
  },
  // E tier
  {
    name: "C3 Komachi",
    img: "c3 komatits.webp",
    tier: "E",
    opts: { atk: true, e: true },
    explanation: {
      pros: [
        "Self Setup is slightly more ok(?)"
      ],
      boons: [
        "Competent ST LW (On Swimsuit)"
      ],
      mixed: [
        "Gimmick is extremely niche"
      ],
      cons: [
        "ST LW? On an Efes? REALLY???",
        "Bad Killers (the sole unit they overlap is c3 youmu)",
        "Extremely Selfish Buffs"
      ],
      extra: [
        "Now capable of AoE anom breaks",
        "\"4+ Game\" with that LW cutin..."
      ]
    }
  },
  { 
  name: "F1;4 Reimu", 
  img: "f1;4 Reimu.webp", 
  tier: "E", 
  opts: { atk: true, b: true },
  explanation: {
    pros: [
      "Decent Support"
    ],
    boons: [
      "EB Shill"
    ],
    mixed: [
      "Mono Sun or No Ele"
    ],
    cons: [
      "Poor Killers",
      "No Crit Atk",
      "No Anomaly Inflicts At All",
      "ST LW"
    ],
    extra: [
      "https://www.youtube.com/watch?v=9-AWN1uMBnY"
    ]
    }
  },
  { 
    name: "B3 Kaguya", 
    img: "b3 kaguya.webp", 
    tier: "E", 
    opts: { spd: true, u: true },
    explanation: {
      pros: [
        "Youkai killer, Decent LW Star Nuke"
      ],
      mixed: [
        "Kinda Iffy Self Setup, needs Yang and Crit support."
      ],
      cons: [
        "No Anomaly Breaks, very Disjointed Elements",
        "Trades a lot of her kit for useless things like eva up and acc down"
      ],
      extra: [
        "best eva tank in the game 2 years later if you need it. Decent damaging last word but lacks self sustainability outside of agility. Evasion/Acc Down isn't very reliable"
      ]
    }
  },
  { 
    name: "B3 Kokoro", 
    img: "SPOILER_kokoro.webp", 
    tier: "E", 
    opts: { spd: true, u: true },
    explanation: {
      pros: [
        "Solid Buffs & Effects"
      ],
      mixed: [
        "Soupy, Unfocused Elemental Breaks"
      ],
      cons: [
        "Lackluster Killers. Poor damage even if Killers hit"
      ]
    }
  },
  { 
    name: "B3 Kutaka", 
    img: "b3 kutaka.webp", 
    tier: "E", 
    opts: { tec: true, u: true },
    explanation: {
      pros: [
        "Supp/Debuffs are passable?"
      ],
      mixed: [
        "A Mixed Bag in terms of Anom Breaks"
      ],
      cons: [
        "ST LW",
        "Bad Killers, dual scaling issues"
      ]
    }
  },
  { 
    name: "B3 Marisa", 
    img: "b3 marisa.webp", 
    tier: "E", 
    opts: { tec: true, u: true },
    explanation: {
      pros: [
        "Self Buffs are Good"
      ],
      mixed: [
        "Bad Killers but has lots of crit acc (she can nlm her p0)",
        "Random Piercing Lines"
      ],
      cons: [
        "Breaks Lag Behind for Modern Era, No AoE Anom Breaks",
        "Damage is still low",
        "Pretty Selfish"
      ],
      extra: [
        "ex tier was made because of her btw"
      ]
    }
  },
  { 
    name: "B3 Sakuya", 
    img: "b3 sakuya.webp", 
    tier: "E", 
    opts: { tec: true, u: true },
    explanation: {
      pros: [
        "Buffing is OK",
        "Can Spell Nuke"
      ],
      mixed: [
        "Inflicts Anoms post Spellcard"
      ],
      cons: [
        "Lagging Breaks/Util/Support",
        "Unimpressive Killers",
        "Solo Last Word"
      ]
    }
  },
  { 
    name: "B3 Sanae", 
    img: "b3 sanae.webp", 
    tier: "E", 
    opts: { tec: true, u: true },
    explanation: {
      pros: [
        "Crit Debuffing is Decent(?)"
      ],
      mixed: [
        "Can't really use the excessive Crit Eva Down she debuffs"
      ],
      cons: [
        "Lagging Breaks/Util",
        "Unimpressive Killers",
        "Self Buffs aren't very Good, can't extend her Yang Atk by herself"
      ],
      extra: [
        "at least she saw use in AC"
      ]
    }
  },
  { 
    name: "B3 Youmu", 
    img: "b3 youmu.webp", 
    tier: "E", 
    opts: { tec: true, u: true },
    explanation: {
      pros: [
        "Plentiful (Self) Yang Def Buffs"
      ],
      mixed: [
        "Youmu you forgot to set up Atk, Agi and Crit!! Well you half assed the Atk and Agi but...",
        "Applies Anoms post SC"
      ],
      cons: [
        "Pretty bad breaks for the modern day",
        "Support is pretty bad",
        "Killers suck",
        "Low Def Value"
      ]
    }
  },
  { 
    name: "B5 Merlin", 
    img: "b5 merlin.webp", 
    tier: "E", 
    opts: { spd: true, u: true },
    explanation: {
      pros: [
        "Buffs are Decent"
      ],
      cons: [
        "Saddled by RNG",
        "No AoE SC Anom Breaks",
        "Bad Killers"
      ],
      extra: [
        "I like her design the most of the 3. NOT BIASED/"
      ]
    }
  },
  { 
    name: "B5 Mokou", 
    img: "b5 mokou.webp", 
    tier: "E", 
    opts: { def: true, u: true },
    explanation: {
      pros: [
        "Buffs are like OK"
      ],
      mixed: [
        "Needs more Atk Buffs"
      ],
      cons: [
        "Disjointed AoE Spellcard Elements, lagging Anomaly Breaks",
        "Killers are Ultra Shit."
      ],
      extra: [
        "If she can hit her killers her LW nuke becomes extremely potent. Good luck with that though"
      ]
    }
  },
  { 
    name: "B5 Medicine", 
    img: "b5 medicine.png", 
    tier: "E", 
    opts: { dbf: true, u: true },
    explanation: {
      pros: [
        "Very strong Spellcard 2 on Killer given proper support",
        "Barrier Unbind + Minor Barrier Restoration is kinda useful, plus she has Acc on Graze making her Utility somewhat Usable"
      ],
      mixed: [
        "Barrier Anomaly Cleanse is always a mixed bag"
      ],
      cons: [
        "Lacks Buffs Everywhere",
        "Incapable of AoE Breaking Poison on her Spellcards, where her AoE Poison Application is also RNG",
        "Bad Killers and a Solo LW that is TRIPLE SCALING makes her useless at worst and a niche pick at best."
      ],
      extra: [
        "If she can hit her killers her LW nuke becomes extremely potent. Good luck with that though"
      ]
    }
  },
  { 
    name: "E1 Remilia", 
    img: "e1 remi.webp", 
    tier: "E", 
    opts: { supp: true, u: true },
    explanation: {
      pros: [
        "Has Aura",
        "Supp is Decent"
      ],
      mixed: [
        "Can't take advantage of excessive Crit Acc Buffs",
        "Entirely replaceable by cards",
        "Would probably like more Yin Atk buffs"
      ],
      cons: [
        "Sucky Anom Breaking Ability",
        "No p0 Killers on LW, Bad killers in general",
        "Very long cooldowns"
      ],
      extra: [
        "BEST alt design, WORST alt kit",
        "Replaced mv kasen in kasen/getsu/aoe comps 2/3 times guaranteed!"
      ]
    }
  },
  { 
    name: "E7 Cirno", 
    img: "e7 cirno.webp", 
    tier: "E", 
    opts: { atk: true, u: true },
    explanation: {
      pros: [
        "Acc Sufficient"
      ],
      cons: [
        "Her killers are shit",
        "Everything else in her kit (ass breaks, ass support)"
      ]
    }
  },
  { 
    name: "E7 Daiyousei", 
    img: "e7 daiyousei.webp", 
    tier: "E", 
    opts: { heal: true, u: true },
    explanation: {
      pros: [
        "Has actual party buffs, technically complemented by 2 quick's"
      ],
      boons: [
        "Looks like Mayonnaise and I like that"
      ],
      cons: [
        "No AoE Spellcard instantly kills her as she has no potential for either damage OR breaks",
        "Bad Killers"
      ],
      nitpick: [
        "Can't even really meme with precise that well because her dmg ceiling is quite low"
      ],
      extra: [
        "She looks like a bottle of Mayo"
      ]
    }
  },
  { 
    name: "H5 Wriggle", 
    img: "h5 wriggle.webp", 
    tier: "E", 
    opts: { spd: true, u: true },
    explanation: {
      pros: [
        "Skills are ok, Breaking is... ok but kinda odd"
      ],
      cons: [
        "Inflicts Anoms post Spellcard",
        "Rather Selfish, Buffs aren't that good either",
        "Solo Target LW",
        "Bad Killers"
      ]
    }
  },
  { 
    name: "W5 Sanae", 
    img: "sanarr.webp", 
    tier: "E", 
    opts: { atk: true, u: true },
    explanation: {
      pros: [
        "Support and Debuffs are Decent"
      ],
      cons: [
        "No AoE Anom Breaks",
        "Solo Last Word",
        "Unimpressive Killers"
      ],
      extra: [
        "Yikes"
      ]
    }
  },
  { 
    name: "A6 Cirno", 
    img: "a6 cirno.webp", 
    tier: "E", 
    opts: { dbf: true, a: true },
    explanation: {
      pros: [
        "Damage Potential is quite high"
      ],
      mixed: [
        "RNG Anom Inflict post-spellcard",
        "Her debuffing isn't even that good. Or her self setup."
      ],
      cons: [
        "Breaking is quite bad and disjointed, lacks AoE anom breaks",
        "Unimpressive Killers",
        "NO SPIRIT P UP AT ALL"
      ]
    }
  },
  { 
    name: "A6 Daiyousei", 
    img: "a6 daiyousei.webp", 
    tier: "E", 
    opts: { dbf: true, a: true },
    explanation: {
      mixed: [
        "Rather Soupy Elements, Breaking Ability is pretty bad",
        "Lots of Useless Debuffs (Acc Debuffs do nothing)"
      ],
      cons: [
        "Killers are bad, low scaling, bad damage",
        "Barely has anything for self buffs or sufficiency, needs lots of support while having no support"
      ]
    }
  },
  { 
    name: "A6 Sakuya", 
    img: "a6 sakuya.webp", 
    tier: "E", 
    opts: { atk: true, a: true },
    explanation: {
      pros: [
        "OK Yin Buffs & Debuffs"
      ],
      mixed: [
        "Rather Soupy",
        "ST Stun is RNG"
      ],
      cons: [
        "Solo Last Word with Unimpressive Killers that aren't even p0... (However with 2.0 buffs it has real damage now so... yay?)",
        "0 Anomaly Interactions"
      ]
    }
  },
  { 
    name: "A6 Youmu", 
    img: "youmu scar.webp", 
    tier: "E", 
    opts: { def: true, a: true },
    explanation: {
      pros: [
        "Very High Damage Potential on LW and St with killers to back it up",
        "Decent Self Def Buffs & Debuff"
      ],
      boons: [
        "Very Fast Shots"
      ],
      mixed: [
        "Mid Breaking Ability, Soupy Elements"
      ],
      cons: [
        "Needs lots of Atk Buff Support. Can't set up.",
        "Needs to graze Def Buffing Anomalies for Accuracy",
        "Needs Crit Atk & P Support"
      ],
      extra: [
        "Youmu is one of those units that trades all self setup for high dmg potential.",
        "first fes solo phantasm"
      ]
    }
  },
  {
    name: "A6 Remilia",
    img: "a6 remi.webp",
    tier: "E",
    opts: { spd: true, a: true },
    explanation: {
      pros: [
        "Skills, Supp is Decent"
      ],
      mixed: [
        "RNG Barr SUpport"
      ],
      cons: [
        "Bad Killers",
        "Very Mixed Elements"
      ]
    }
  },
  {
    name: "A7 Cirno",
    img: "a7 cirno.webp",
    tier: "E",
    opts: { atk: true, a: true },
    explanation: {
      pros: [
        "Supp/Self Setup is Decent with a few debuffs too. Additionally a proud user of the ever generous Prae Card"
      ],
      mixed: [
        "ST Anoms. Her breaking is decent outside of that (relatively) but this hurts a lot",
        "Could use more Agi Support",
        "Her killers are pretty bad with her Youkai Killers being secondary... but kinda gets away with it sometimes with her Crit Acc (sometimes)"
      ],
      cons: [
        "Disjointed Bullet Types on LW",
        "No Killers p0 on her Last Word at all????"
      ],
      extra: [
        "Cirno fans waiting 2 years for a new cirno alt just with L1 still being the best since launch"
      ]
    }
  },
  { 
    name: "A7 Youmu", 
    img: "a7 youmu.webp", 
    tier: "E", 
    opts: { dest: true, a: true },
    explanation: {
      mixed: [
        "Buffs are... OK but really needs a lot of help",
        "Low Damage Ceiling",
        "Gensokyo Killers are on her lines that already NLM"
      ],
      cons: [
        "2 ST SCs",
        "Support is garbage",
        "Lots of P issues",
        "Very Disjointed Elements, Bullet types. 0 Aoe Anom Breaks",
        "Dest Acc Issues, Mixed Issues"
      ],
      extra: [
        "Not gonna try to BS a + for this unit"
      ]
    }
  },
  { 
    name: "A7 Yuyuko", 
    img: "a7 yuyuko.webp", 
    tier: "E", 
    opts: { supp: true, a: true },
    explanation: {
      pros: [
        "Good Party Support, Mostly for Yin Hard Characters"
      ],
      mixed: [
        "Very Dated Breaks"
      ],
      cons: [
        "Poor Killers and Lacks Damage"
      ]
    }
  },
  { 
    name: "A8 Reisen", 
    img: "a6 reisen.webp", 
    tier: "E", 
    opts: { spd: true, a: true },
    explanation: {
      pros: [
        "Self Buffing is... Decent",
        "Can break any anom on 1 enemy (wowie)"
      ],
      mixed: [
        "Minor RNG on Skill 3"
      ],
      cons: [
        "2 ST SCs",
        "Very Selfish Buffs",
        "Only breaks Anoms on her LW for AOE",
        "Rather Soupy Spellcards aside from Moon/",
        "Unimpressive Killer Range"
      ]
    }
  },
  { 
    name: "A10 Kanako", 
    img: "a10 kanko (why is bitch so big wtf).webp", 
    tier: "E", 
    opts: { atk: true, a: true },
    explanation: {
      pros: [
        "Buffs are kinda decent"
      ],
      mixed: [
        "Soupy Elements",
        "Killers are below average"
      ],
      cons: [
        "0 Accuracy",
        "Can't really sustain her buffs"
      ]
    }
  },
  { 
    name: "A10 Nitori", 
    img: "a10 nitori.webp", 
    tier: "E", 
    opts: { tec: true, a: true },
    explanation: {
      pros: [
        "Self Buffs are kinda passable"
      ],
      mixed: [
        "Killers are only below average instead of bad!! Dmg can be ok"
      ],
      cons: [
        "Low Breaks",
        "Solo Anomalies/Debuffs",
        "Tri Element LW",
        "Rather Selfish Buffs"
      ]
    }
  },
  { 
    name: "A10 Sanae", 
    img: "a10 sanae.webp", 
    tier: "E", 
    opts: { spd: true, a: true },
    explanation: {
      pros: [
        "Self Buffs are Decent",
        "Good Killers"
      ],
      cons: [
        "Breaking Ability is Bad, Tri-Element LW",
        "No Crit Atk",
        "Lacks Supp/Util, big victim of Powercreep"
      ]
    }
  },
  { 
    name: "A11 Satori", 
    img: "a11 satori.webp", 
    tier: "E", 
    opts: { tec: true, a: true },
    explanation: {
      pros: [
        "Guaranteed Stun on Last Word"
      ],
      mixed: [
        "Support is decent but kinda all over the place and not too good in any one aspect so she can't set herself up that well either",
        "Youkai Killer is Secondary. She can't even nuke with her AoE"
      ],
      cons: [
        "Inflicts Anoms post Spellcard Use",
        "No AoE Anom Breaks",
        "Completely disjointed Elemental Breaks"
      ]
    }
  },
  { 
    name: "A12 Byakuren", 
    img: "a12 byakuren.webp", 
    tier: "E", 
    opts: { atk: true, a: true },
    explanation: {
      pros: [
        "LW Nuke is Decent"
      ],
      mixed: [
        "Slightly below average killers"
      ],
      cons: [
        "Needs a lot of support. Has no support",
        "Elements/Breaking are a mess. You can tell her AoE was supposed to be good but it fails miserably"
      ]
    }
  },
  { 
    name: "A13 Yoshika", 
    img: "a13 yoshika.jfif", 
    tier: "E", 
    opts: { dbf: true, a: true },
    explanation: {
      pros: [
        "Party Effects are barely passable"
      ],
      mixed: [
        "Mostly Debuffs Evasion (kinda mid) over anything else",
        "Breaking Ability is Mid"
      ],
      cons: [
        "Needs Lots of Support",
        "Killers Bad",
        "0 Yin Atk her in entire kit, awesome!!"
      ],
      extra: [
        "note: yoshika's lore is actually so good wtf. yoshika x kasen forever"
      ]
    }
  },
  {
    name: "A13 Miko",
    img: "a13 miko.webp",
    tier: "E",
    opts: { def: true, a: true },
    explanation: {
      pros: [
        "Pretty Good Yang Def Buffs for the Party and Yang Atk Buffs for herself"
      ],
      cons: [
        "RNG Anoms Post SCs",
        "Breaks are a complete mess",
        "Unimpressive Killers with no Crit Atk to Speak of"
      ]
    }
  },
  { 
    name: "A18 Takane", 
    img: "A18 Takane.webp", 
    tier: "E", 
    opts: { dbf: true, a: true },
    explanation: {
      pros: [
        "Target Focus Up is kinda funny"
      ],
      mixed: [
        "Very Little Tangible Yin Def Down"
      ],
      cons: [
        "Does Nothing overall, almost everything she has is pretty worthless and what useful things she does have are too small in count to be useful"
      ]
    }
  },
  { 
    name: "A18.5 Nitori", 
    img: "a18.5 nitori.webp", 
    tier: "E", 
    opts: { dest: true, a: true },
    explanation: {
      pros: [
        "Youkai Killer, Damage isn't Tragic"
      ],
      mixed: [
        "Scaling is Meh, Meh Agi stat limits damage",
        "Spellcards only have Water or No Ele",
        "Can't Dest"
      ],
      cons: [
        "Worst Abomination of a Last Word Ever",
        "Selfish Buffs",
        "AWFUL Breaking Ability",
        "Inflicts Anoms, doesn't break them."
      ]
    }
  },
  { 
    name: "L1 Biten", 
    img: "l1 biten.webp", 
    tier: "E", 
    opts: { tec: true, g: true },
    explanation: {
      pros: [
        "uh??? Good killer ig"
      ],
      mixed: [
        "The rest of her kit is effectively a trade off, not helped by the lack of options and versatility of her kit."
      ],
      cons: [
        "If she achieved super saiyan she would be way higher but neglected her training"
      ]
    }
  },
  { 
    name: "L1 Chen", 
    img: "l1 chen.webp", 
    tier: "E", 
    opts: { spd: true, g: true },
    explanation: {
      pros: [
        "Nukes any stage she isn't nerfed in (Neutral LW)",
        "Her LW has very high damage potential",
        "Instant Self 3p (this is notable for old ass gens)"
      ],
      mixed: [
        "Can set herself up decently well with her skills but..."
      ],
      cons: [
        "Lacks Yang Atk",
        "0 Support to speak of",
        "Completely Unable to Break, needs hefty debuffers (or good breakers)"
      ],
      extra: [
        "This stupid fucking cat somehow remaining relevant like 4 years later. Behold the power of Chon."
      ]
    }
  },
  { 
    name: "L1 Chimi", 
    img: "l1 chimi.webp", 
    tier: "E", 
    opts: { dbf: true, g: true },
    explanation: {
      pros: [
        "has 5 def down on 2 skills"
      ],
      cons: [
        "solo lw",
        "bad damage"
      ]
    }
  },
  { 
    name: "L1 Cirno", 
    img: "l1 cirno.webp", 
    tier: "E", 
    opts: { dest: true, g: true },
    explanation: {
      pros: [
        "Big Big Nuke Dmg"
      ],
      mixed: [
        "Needs a considerable amount of support"
      ],
      cons: [
        "Piss poor breaks or util or supp"
      ],
      extra: [
        "she's great for ds 120. only unit to hit visual dmg cap in ds120, highest theoretical damage in the game: https://www.youtube.com/watch?v=8Gn7YZzzWA0"
      ]
    }
  },
  { 
    name: "L1 Hecatia", 
    img: "l1 hecatia.webp", 
    tier: "E", 
    opts: { dest: true, g: true },
    explanation: {
      pros: [
        "High Damage Output on Last Word and AoE Spellcards",
        "Good Self Sustainability"
      ],
      cons: [
        "Dated Breaks",
        "Low Support",
        "Held Back by ST LW"
      ]
    }
  },
  { 
    name: "L1 Hisami", 
    img: "l1 hisami dest.webp", 
    tier: "E", 
    opts: { dest: true, g: true },
    explanation: {
      pros: [
        "Effects and Buffs are good"
      ],
      mixed: [
        "Has Focus Up for some reason (cause she wants to be stepped on)"
      ],
      cons: [
        "Mid Killers",
        "No Anomaly Breaks"
      ]
    }
  },
  { 
    name: "L1 Ichirin", 
    img: "l1 ichirin.webp", 
    tier: "E", 
    opts: { dest: true, g: true },
    explanation: {
      pros: [
        "Decent Dmg Output",
        "Decent Self Buffs",
        "Instant 3p (good for old ass gens)"
      ],
      cons: [
        "Breaking Ability not so good nowadays",
        "Has a hard time actually Extending and Capitalizing on said buffs",
        "Poor Killers, noticeable DMG Ceiling"
      ],
      extra: [
        "JOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOJOOOOOOOOOOOOOOOOOOOOOOOOOOOO"
      ]
    }
  },
  { 
    name: "L1 Kanako", 
    img: "l1 Kanako.webp", 
    tier: "E", 
    opts: { def: true, g: true },
    explanation: {
      pros: [
        "Massive ST LW Dmg",
        "Equally Massive AoE SC Dmg Potential"
      ],
      cons: [
        "Lacks Breaks or Setup"
      ],
      extra: [
        "???+ Shill"
      ]
    }
  },
  { 
    name: "L1 Keiki", 
    img: "l1 keiki.webp", 
    tier: "E", 
    opts: { tec: true, g: true },
    explanation: {
      pros: [
        "Boost scale aoe poison breaks."
      ],
      mixed: [
        "Supp and Self Setup are very dated but not tragic"
      ],
      cons: [
        "Unimpressive killers, lacking crit atk, backloaded killers. Very very dated"
      ]
    }
  },
  { 
    name: "L1 Kisume", 
    img: "l1 kisume.webp", 
    tier: "E", 
    opts: { dest: true, g: true },
    explanation: {
      pros: [
        "Competent Nuke",
        "Competent Self Setup?"
      ],
      cons: [
        "Lacking everything else"
      ]
    }
  },
  { 
    name: "L1 Kosuzu", 
    img: "l1 kosuzu.webp", 
    tier: "E", 
    opts: { dest: true, g: true },
    explanation: {
      pros: [
        "Is cirno dmg potential but worse",
        "Good Card Options"
      ],
      cons: [
        "Lacks everything else, no NLM lines"
      ]
    }
  },
  { 
    name: "L1 Lily", 
    img: "l1 lily.webp", 
    tier: "E", 
    opts: { heal: true, g: true },
    explanation: {
      pros: [
        "equal to cirno without mima carry, equally meme spells"
      ],
      cons: [
        "Worse buffs or peak dmg or anything"
      ]
    }
  },
  { 
    name: "L1 Megumu", 
    img: "l1 megumu.webp", 
    tier: "E", 
    opts: { spd: true, g: true },
    explanation: {
      pros: [
        "Self Buffing is Decent",
        "High Damage Potential"
      ],
      mixed: [
        "Breaking is quite Eh"
      ],
      cons: [
        "Unimpressive Killers",
        "Buffs are rather Selfish"
      ]
    }
  },
  { 
    name: "L1 Misumaru", 
    img: "l1 misumaru.webp", 
    tier: "E", 
    opts: { tec: true, g: true },
    explanation: {
      pros: [
        "Self Buffs are ok"
      ],
      mixed: [
        "Buffs Kinda All Over the Place",
        "Breaking Ability kinda lagging"
      ],
      cons: [
        "Can't Set Herself Up Well, Fully Yang LW but primarily buffs Yin (also dual scaling lol)",
        "Unimpressive Killers (but she can still hit more impressive dmg than anticipated)"
      ]
    }
  },
  { 
    name: "L1 Nareko", 
    img: "l1 nareko.webp", 
    tier: "E", 
    opts: { def: true, g: true },
    explanation: {
      pros: [
        "has 3 def down on lw",
        "best breaks in e tier"
      ],
      cons: [
        "bad buffs",
        "bad damage"
      ]
    }
  },
  { 
    name: "L1 Nue", 
    img: "l1 nue.webp", 
    tier: "E", 
    opts: { atk: true, g: true },
    explanation: {
      pros: [
        "Her LW and ST SC are decent",
        "Self Setup is decent. And a proud user of the Prae Card"
      ],
      mixed: [
        "No Killers p0 on her last word"
      ],
      cons: [
        "Very Disjointed Elements outside of Star",
        "Poor Breaking ABility in general"
      ]
    }
  },
  { 
    name: "L1 Okina", 
    img: "l1 okina.webp", 
    tier: "E", 
    opts: { dest: true, g: true },
    explanation: {
      pros: [
        "LW Nuke can be quite good"
      ],
      cons: [
        "Self Setup Sucks",
        "Breaks suck, no util"
      ]
    }
  },
  { 
    name: "L1 Sagume", 
    img: "l1 sagume.webp", 
    tier: "E", 
    opts: { dbf: true, g: true },
    explanation: {
      pros: [
        "Her Debuffing is Good",
        "Can Nuke (sometimes) (in old ds)"
      ],
      cons: [
        "Abysmal Breaking Ability",
        "Unimpressive Killers",
        "Nothing for Self Setup or Support besides debuffing and a bit of Yang Atk Up"
      ]
    }
  },
  { 
    name: "L1 Sannyo", 
    img: "l1 sannyo.webp", 
    tier: "E", 
    opts: { dbf: true, g: true },
    explanation: {
      pros: [
        "Breaks are Decent",
        "Debuffs are Decent"
      ],
      cons: [
        "Killers are pretty Mid",
        "Lacks Atk or Acc Buffs, needs Support"
      ]
    }
  },
  { 
    name: "L1 Shizuha", 
    img: "l1 shizuha.webp", 
    tier: "E", 
    opts: { supp: true, g: true },
    explanation: {
      pros: [
        "HUGE party 1.5p on rein",
        "AoE and LW can nuke Oni killer stages unironically"
      ],
      cons: [
        "0/10 in anything else in her kit you know the drill"
      ]
    }
  },
  { 
    name: "L1 Toyohime", 
    img: "l1 toyohime.webp", 
    tier: "E", 
    opts: { atk: true, g: true },
    explanation: {
      pros: [
        "The Premiere Event Farmer, one of the Best in her Field",
        "Wide Killer Range, Good amount of Self Buffs & Proud User of PraeCard",
        "One of the best AoE Spellcards in the Game. This AoE is so good it's better than half of D tier's LWs"
      ],
      mixed: [
        "Good killers are secondary on her LW"
      ],
      cons: [
        "Breaks are Ultra Shit",
        "No Support"
      ],
      extra: [
        "She has a good amount of main story farms and she's one of the best purple heart slaves in the game. Truly a queen of queens."
      ]
    }
  },
  { 
    name: "L1 Yorihime", 
    img: "l1 yorihime.webp", 
    tier: "E", 
    opts: { spd: true, g: true },
    explanation: {
      pros: [
        "Aoe nuke maybe with high killer"
      ],
      cons: [
        "wdym the 6 year old unit has nothing to offer except damage"
      ]
    }
  },
  { 
    name: "L1 Tsukasa", 
    img: "l1 tsukasa.webp", 
    tier: "E", 
    opts: { dbf: true, g: true },
    explanation: {
      pros: [
        "Hilariously Powerful AoE SC, Great LW",
        "Killers are actually usable",
        "Breaking ability is decent, but..."
      ],
      boons: [
        "EBR Shill"
      ],
      mixed: [
        "RNG Anoms",
        "Debuffing Ability is quite mid"
      ],
      cons: [
        "Almost No Self Setup",
        "ST LW"
      ],
      extra: [
        "What if nuking star ex was a unit?"
      ]
    }
  },
  { 
    name: "L1 Yuuma", 
    img: "l1 yuuma.webp", 
    tier: "E", 
    opts: { atk: true, g: true },
    explanation: {
      pros: [
        "Gains P from all anoms",
        "Gensokyo Killer"
      ],
      cons: [
        "I could sit here and talk about how she has built in yin def down or something but the rest of her kit is just not worth talking about this unit solely exists as a meme and LW nuke.",
        "If the above is too much her SCs do nothing and she doesn't set herself up well, praecard aside"
      ]
    }
  },
  { 
    name: "L1 Eika", 
    img: "eika.webp", 
    tier: "E", 
    opts: { dbf: true, g: true },
    explanation: {
      pros: [
        "Decent Damage on Killer",
        "Decent Debuffs"
      ],
      cons: [
        "Basically does nothing else and has bad killer"
      ]
    }
  },
  { 
    name: "L1 Kyouko", 
    img: "l1 kyouko.webp", 
    tier: "E", 
    opts: { dbf: true, g: true },
    explanation: {
      pros: [
        "Decent Damage on Killer",
        "Decent Debuffs"
      ],
      cons: [
        "Basically does nothing else and has bad killer"
      ]
    }
  },
  // Yukkuri
  { 
    name: "Aa Sanae", 
    img: "Aa Sanae.webp", 
    tier: "Yukkuri", 
    opts: { dest: true, y: true },
    explanation: {
      pros: [
        "HILARIOUSLY capable meme dmg",
        "Crit Dmg + Atk wowie"
      ]
    }
  },
  { 
    name: "Aa Reimu", 
    img: "yukkuri reimu.webp", 
    tier: "Yukkuri", 
    opts: { dest: true, y: true },
    explanation: {
      pros: [
        "Crit Dmg!!!"
      ]
    }
  },
  { 
    name: "Aa Sakuya", 
    img: "aa sakuya.webp", 
    tier: "Yukkuri", 
    opts: { heal: true, y: true },
    explanation: {
      pros: [
        "has debuffs and ssome buffs"
      ],
      mixed: [
        "Kinda selfish and only really has party barrier cleanse",
        "is mixed lol"
      ]
    }
  },
  { 
    name: "Aa Cirno", 
    img: "yukkuri cirno.webp", 
    tier: "Yukkuri", 
    opts: { atk: true, y: true },
    explanation: {
      pros: [
        "Wait, she has the budget Mima skill and p0 killers? Ummmm???"
      ]
    }
  },
  { 
    name: "Aa Youmu", 
    img: "Aa youmu.webp", 
    tier: "Yukkuri", 
    opts: { tec: true, y: true },
    explanation: {
      pros: [
        "A selfish yukkuri with 10% agi scale??",
        "Excellent."
      ]
    }
  },
  { 
    name: "Aa Remilia", 
    img: "Aa remilia.webp", 
    tier: "Yukkuri", 
    opts: { tec: true, y: true },
    explanation: {
      pros: [
        "Crit Dmg!! And non-0 support!!"
      ]
    }
  },
  { 
    name: "Aa Yuyuko", 
    img: "Aa Yuyuko.webp", 
    tier: "Yukkuri", 
    opts: { dbf: true, y: true },
    explanation: {
      pros: [
        "Debuff!!!!!!!!!!!"
      ]
    }
  },
  { 
    name: "Aa Flandre", 
    img: "Aa flandre.webp", 
    tier: "Yukkuri", 
    opts: { spd: true, y: true },
    explanation: {
      pros: [
        "She has the mugetsu resonance btw.",
        "All her inline buffs are guaranteed for some reason and she has kinda a crazy amount of them (why a13 seiga is good)"
      ],
      mixed: [
        "And ST Lw. Why did they make a spd yukkuri whatl"
      ]
    }
  },
  { 
    name: "Aa Marisa", 
    img: "yukkuri marisa.webp", 
    tier: "Yukkuri", 
    opts: { supp: true, y: true },
    explanation: {
      pros: [
        "Party Crit Atk Up & some small P support"
      ]
    }
  },
  { 
    name: "Aa Alice", 
    img: "Aa alice.webp", 
    tier: "Yukkuri", 
    opts: { supp: true, y: true },
    explanation: {
      pros: [
        "Has more party P and supp than her dumpling gf"
      ]
    }
  },
  { 
  name: "Aa Satori", 
  img: "aa satori.webp", 
  tier: "Yukkuri", 
  opts: { spd: true, y: true },
  explanation: {
    pros: [
      "she has agi reso + agi up????"
    ]
  }
}
];
