/* All teaching content. Edit here to add or fix phrases.
   phrases: japanese ; kana reading (blank if no kanji) ; romaji ; english ; note
            Spaces split the phrase into tiles for the "build it" exercise. The Japanese and
            romaji must have the same number of chunks; "_" is a space inside one chunk.
            A leading "<" marks something staff say to you.
   signs:   japanese ; kana ; romaji ; english ; note ; colour (y, b, r, g or blank)
   talks:   each step is what the other person says, then three replies with the right one first. */
const LESSONS = [
{ id:'greetings', jp:'挨拶', kana:'あいさつ', ro:'Aisatsu', en:'Greetings',
  about:'Hello, thank you and introducing yourself.',
  tip:'A small nod goes with almost all of these. Shop staff will greet you with irasshaimase; you do not need to answer it.',
  phrases:`
おはよう ございます。;;Ohayō gozaimasu;Good morning;Use it until about 10 or 11 am.
こんにちは。;;Konnichiwa;Hello / good afternoon;The last は is read "wa".
こんばんは。;;Konbanwa;Good evening;
はじめまして。;;Hajimemashite;Nice to meet you (first meeting);Say it before your name.
アレックス です。;;Arekkusu desu;I'm Alex.;Swap in your own name. Do not add "san" to yourself.
よろしく お願いします。;よろしくおねがいします;Yoroshiku onegaishimasu;Pleased to meet you / thanks in advance;Closes an introduction or a request.
お元気 ですか。;おげんきですか;O-genki desu_ka;How are you?;For someone you already know, not for strangers.
ありがとう ございます。;;Arigatō gozaimasu;Thank you;The safe, polite form for everyone.
どういたしまして。;;Dō_itashimashite;You're welcome;
じゃあ、 また。;;Jā, mata;See you later;Casual.
さようなら。;;Sayōnara;Goodbye;Sounds final. Use it for a long parting.
おやすみなさい。;;Oyasuminasai;Good night;
<いらっしゃいませ。;;Irasshaimase;Welcome (to our shop);A nod is enough.`,
  signs:`
営業中;えいぎょうちゅう;eigyō-chū;Open for business;On shop doors.;g
準備中;じゅんびちゅう;junbi-chū;Closed, getting ready;Literally "preparing". Not open yet.;
定休日;ていきゅうび;teikyūbi;Regular closing day;Often followed by a weekday.;r`,
  talks:[{t:'Meeting someone at your guesthouse', s:[
    [['はじめまして。ゆきです。','Hajimemashite. Yuki desu.','Nice to meet you. I am Yuki.'],
     [['はじめまして。アレックスです。','Hajimemashite. Arekkusu desu.','Nice to meet you. I am Alex.','Match the greeting, then give your name.'],
      ['おやすみなさい。','Oyasuminasai.','Good night.','That ends the evening.'],
      ['いらっしゃいませ。','Irasshaimase.','Welcome to our shop.','Only staff say this.']]],
    [['よろしくお願いします。','Yoroshiku onegaishimasu.','Pleased to meet you.'],
     [['よろしくお願いします。','Yoroshiku onegaishimasu.','Pleased to meet you.','You say the same phrase back.'],
      ['どういたしまして。','Dō itashimashite.','You are welcome.','That answers a thank you.'],
      ['お会計お願いします。','O-kaikei onegaishimasu.','The bill, please.','That is for restaurants.']]]]}]},

{ id:'survival', jp:'基本', kana:'きほん', ro:'Kihon', en:'Everyday essentials',
  about:'Excuse me, I do not understand, and asking for help.',
  tip:'Sumimasen does three jobs: excuse me, sorry, and a light thank you. If you learn one word, learn this one.',
  phrases:`
すみません。;;Sumimasen;Excuse me / sorry;Gets a waiter's attention, too.
はい。;;Hai;Yes;Also means "I'm listening".
いいえ、 結構です。;いいえ、けっこうです;Iie, kekkō_desu;No, thank you;Polite refusal.
お願いします。;おねがいします;Onegaishimasu;Please (do that for me);
大丈夫 です。;だいじょうぶです;Daijōbu desu;I'm fine / no need, thanks;Context decides. To a cashier it means "no thanks".
わかりません。;;Wakarimasen;I don't understand;
もう 一度 お願いします。;もういちどおねがいします;Mō ichido onegaishimasu;One more time, please;
ゆっくり 話して ください。;ゆっくりはなしてください;Yukkuri hanashite kudasai;Please speak slowly;
英語 を 話せますか。;えいごをはなせますか;Eigo o hanasemasu_ka;Can you speak English?;
日本語 が 少し わかります。;にほんごがすこしわかります;Nihongo ga sukoshi wakarimasu;I understand a little Japanese;
これ は 何 ですか。;これはなんですか;Kore wa nan desu_ka;What is this?;
写真 を 撮っても いいですか。;しゃしんをとってもいいですか;Shashin o totte_mo ii_desu_ka;May I take a photo?;
ここ に 書いて ください。;ここにかいてください;Koko ni kaite kudasai;Please write it here;Hand over your phone or a notepad.`,
  signs:`
禁止;きんし;kinshi;Prohibited;The word before it says what is not allowed.;r
撮影禁止;さつえいきんし;satsuei kinshi;No photography;;r
立入禁止;たちいりきんし;tachi-iri kinshi;Do not enter;;r
禁煙;きんえん;kin'en;No smoking;;r
注意;ちゅうい;chūi;Caution;;y
押す;おす;osu;Push;On doors, often just 押.;
引く;ひく;hiku;Pull;On doors, often just 引.;`,
  talks:[{t:'Someone speaks too quickly', s:[
    [['すみません、このバスは京都駅に行きますか。','Sumimasen, kono basu wa Kyōto-eki ni ikimasu ka.','Excuse me, does this bus go to Kyoto Station?'],
     [['すみません、もう一度お願いします。','Sumimasen, mō ichido onegaishimasu.','Sorry, one more time please.','Asking for a repeat keeps the conversation going.'],
      ['いただきます。','Itadakimasu.','(said before eating)','That is for meals.'],
      ['おはようございます。','Ohayō gozaimasu.','Good morning.','It greets them but does not help.']]],
    [['日本語がわかりますか。','Nihongo ga wakarimasu ka.','Do you understand Japanese?'],
     [['少しわかります。','Sukoshi wakarimasu.','I understand a little.','Honest and friendly.'],
      ['二つください。','Futatsu kudasai.','Two, please.','That is for ordering.'],
      ['ここで降ります。','Koko de orimasu.','I get off here.','That is for getting off a bus or train.']]]]}]},

{ id:'numbers', jp:'数字', kana:'すうじ', ro:'Sūji', en:'Numbers and money',
  about:'Prices, counting things and paying.',
  tip:'Japanese counts in units of ten thousand (man). 15,000 yen is ichi-man go-sen en: one ten-thousand, five thousand.',
  phrases:`
いくら ですか。;;Ikura desu_ka;How much is it?;
これ は いくら ですか。;;Kore wa ikura desu_ka;How much is this?;
これ を ください。;;Kore o kudasai;I'll take this, please;Point and say it.
一つ ください。;ひとつください;Hitotsu kudasai;One, please;
二つ ください。;ふたつください;Futatsu kudasai;Two, please;
三つ ください。;みっつください;Mittsu kudasai;Three, please;
カード は 使えますか。;カードはつかえますか;Kādo wa tsukaemasu_ka;Can I use a card?;
現金 で お願いします。;げんきんでおねがいします;Genkin de onegaishimasu;Cash, please;
レシート を ください。;;Reshīto o kudasai;The receipt, please;
免税 できますか。;めんぜいできますか;Menzei dekimasu_ka;Can I buy this tax-free?;Carry your passport.
<千五百 円 です。;せんごひゃくえんです;Sen-gohyaku en desu;That's 1,500 yen;`,
  signs:`
一;いち;ichi;1;;
二;に;ni;2;;
三;さん;san;3;;
四;よん;yon;4;Also read shi.;
五;ご;go;5;;
六;ろく;roku;6;;
七;なな;nana;7;Also read shichi.;
八;はち;hachi;8;;
九;きゅう;kyū;9;Also read ku.;
十;じゅう;jū;10;;
百;ひゃく;hyaku;100;;
千;せん;sen;1,000;;
万;まん;man;10,000;;
円;えん;en;Yen;;
税込;ぜいこみ;zeikomi;Tax included;The price you will pay.;
税抜;ぜいぬき;zeinuki;Before tax;Tax is added at the till.;
半額;はんがく;hangaku;Half price;Look for it in supermarkets in the evening.;r
無料;むりょう;muryō;Free of charge;;g`,
  talks:[{t:'Buying a souvenir', s:[
    [['いらっしゃいませ。','Irasshaimase.','Welcome.'],
     [['すみません、これはいくらですか。','Sumimasen, kore wa ikura desu ka.','Excuse me, how much is this?','Pointing plus this phrase is all you need.'],
      ['いらっしゃいませ。','Irasshaimase.','Welcome.','Only staff say this.'],
      ['おいしいです。','Oishii desu.','It is delicious.','That is for food.']]],
    [['二千円です。','Ni-sen en desu.','It is 2,000 yen.'],
     [['これをください。カードは使えますか。','Kore o kudasai. Kādo wa tsukaemasu ka.','I will take it. Can I use a card?','Many small shops are cash only, so ask first.'],
      ['お元気ですか。','O-genki desu ka.','How are you?','Not part of paying.'],
      ['右に曲がってください。','Migi ni magatte kudasai.','Please turn right.','That is a direction.']]]]}]},

{ id:'directions', jp:'道案内', kana:'みちあんない', ro:'Michi-annai', en:'Asking directions',
  about:'Where is it, how far, left and right.',
  tip:'One pattern does most of the work: put any place in front of "wa doko desu ka".',
  phrases:`
駅 は どこ ですか。;えきはどこですか;Eki wa doko desu_ka;Where is the station?;
この 近く に コンビニ は ありますか。;このちかくにコンビニはありますか;Kono chikaku ni konbini wa arimasu_ka;Is there a convenience store near here?;
ここ に 行きたい です。;ここにいきたいです;Koko ni ikitai desu;I want to go here;Show the map as you say it.
道 に 迷いました。;みちにまよいました;Michi ni mayoimashita;I'm lost;
歩いて 行けますか。;あるいていけますか;Aruite ikemasu_ka;Can I walk there?;
どのくらい かかりますか。;;Donokurai kakarimasu_ka;How long does it take?;
地図 で 教えて ください。;ちずでおしえてください;Chizu de oshiete kudasai;Please show me on the map;
<まっすぐ 行って ください。;まっすぐいってください;Massugu itte kudasai;Go straight;
<右 に 曲がって ください。;みぎにまがってください;Migi ni magatte kudasai;Turn right;
<左 に 曲がって ください。;ひだりにまがってください;Hidari ni magatte kudasai;Turn left;
<信号 を 渡って ください。;しんごうをわたってください;Shingō o watatte kudasai;Cross at the traffic light;
<歩いて 五分 です。;あるいてごふんです;Aruite go-fun desu;It's five minutes on foot;`,
  signs:`
右;みぎ;migi;Right;;
左;ひだり;hidari;Left;;
東;ひがし;higashi;East;;
西;にし;nishi;West;;
南;みなみ;minami;South;;
北;きた;kita;North;;
止まれ;とまれ;tomare;Stop;The red triangle road sign.;r
交番;こうばん;kōban;Police box;Officers here give directions all day.;b
案内所;あんないじょ;annaijo;Information desk;;b
地図;ちず;chizu;Map;;
工事中;こうじちゅう;kōji-chū;Under construction;;y`,
  talks:[{t:'Finding the station', s:[
    [['はい、どうしましたか。','Hai, dō shimashita ka.','Yes, what is the matter?'],
     [['道に迷いました。駅はどこですか。','Michi ni mayoimashita. Eki wa doko desu ka.','I am lost. Where is the station?','Clear: the problem, then the place.'],
      ['駅をください。','Eki o kudasai.','Please give me the station.','"Kudasai" asks to receive a thing.'],
      ['駅です。','Eki desu.','It is a station.','That is a statement, not a question.']]],
    [['まっすぐ行って、信号を右に曲がってください。','Massugu itte, shingō o migi ni magatte kudasai.','Go straight, then turn right at the light.'],
     [['まっすぐ、右ですね。歩いて行けますか。','Massugu, migi desu ne. Aruite ikemasu ka.','Straight, then right. Can I walk there?','Repeating directions back is a good way to check them.'],
      ['まっすぐ、左ですね。','Massugu, hidari desu ne.','Straight, then left, right?','They said migi, which is right.'],
      ['ごちそうさまでした。','Gochisōsama deshita.','Thank you for the meal.','That is for after eating.']]],
    [['はい、五分です。','Hai, go-fun desu.','Yes, it is five minutes.'],
     [['ありがとうございます。','Arigatō gozaimasu.','Thank you.','A small bow goes with it.'],
      ['どういたしまして。','Dō itashimashite.','You are welcome.','They would say this to you.'],
      ['はじめまして。','Hajimemashite.','Nice to meet you.','That is for introductions.']]]]}]},

{ id:'trains', jp:'電車', kana:'でんしゃ', ro:'Densha', en:'Trains and stations',
  about:'Exits, platforms, tickets and the right train.',
  tip:'Find the exit number before you go through the gates. Large stations have dozens, and the yellow signs list them.',
  phrases:`
この 電車 は 新宿 に 行きますか。;このでんしゃはしんじゅくにいきますか;Kono densha wa Shinjuku ni ikimasu_ka;Does this train go to Shinjuku?;Swap in your stop.
京都 まで 一枚 お願いします。;きょうとまでいちまいおねがいします;Kyōto made ichi-mai onegaishimasu;One ticket to Kyoto, please;
何番線 ですか。;なんばんせんですか;Nan-ban-sen desu_ka;Which platform is it?;
次 の 電車 は 何時 ですか。;つぎのでんしゃはなんじですか;Tsugi no densha wa nan-ji desu_ka;What time is the next train?;
どこ で 乗り換えますか。;どこでのりかえますか;Doko de norikaemasu_ka;Where do I change trains?;
切符 売り場 は どこ ですか。;きっぷうりばはどこですか;Kippu uriba wa doko desu_ka;Where is the ticket office?;
指定席 を お願いします。;していせきをおねがいします;Shitei-seki o onegaishimasu;A reserved seat, please;
チャージ したい です。;;Chāji shitai desu;I'd like to top up my card;For Suica, ICOCA and similar cards.
終電 は 何時 ですか。;しゅうでんはなんじですか;Shūden wa nan-ji desu_ka;What time is the last train?;Usually around midnight.
すみません、 降ります。;すみません、おります;Sumimasen, orimasu;Excuse me, I'm getting off;For a crowded train.
<まもなく 電車 が 参ります。;まもなくでんしゃがまいります;Mamonaku densha ga mairimasu;The train is arriving shortly;Platform announcement.`,
  signs:`
駅;えき;eki;Station;;b
入口;いりぐち;iriguchi;Entrance;"Enter" plus "mouth".;
出口;でぐち;deguchi;Exit;"Go out" plus "mouth".;y
東口;ひがしぐち;higashi-guchi;East exit;;y
西口;にしぐち;nishi-guchi;West exit;;y
南口;みなみぐち;minami-guchi;South exit;;y
北口;きたぐち;kita-guchi;North exit;;y
改札;かいさつ;kaisatsu;Ticket gates;;
切符;きっぷ;kippu;Ticket;;
乗り場;のりば;noriba;Boarding area;Buses and taxis use it as well.;b
番線;ばんせん;bansen;Platform number;Written after a number, as in 3番線.;
普通;ふつう;futsū;Local train;Stops at every station. Also 各駅停車.;
快速;かいそく;kaisoku;Rapid train;Skips some stops, no extra fare.;b
急行;きゅうこう;kyūkō;Express;;b
特急;とっきゅう;tokkyū;Limited express;Often needs a second ticket.;r
新幹線;しんかんせん;shinkansen;Bullet train;;b
指定席;していせき;shitei-seki;Reserved seating;;
自由席;じゆうせき;jiyū-seki;Non-reserved seating;;
行き;ゆき;yuki;Bound for...;Follows the final stop, as in 京都行き.;
運休;うんきゅう;unkyū;Service cancelled;;r`,
  talks:[{t:'At the ticket window', s:[
    [['どちらまでですか。','Dochira made desu ka.','Where are you travelling to?'],
     [['京都まで一枚お願いします。','Kyōto made ichi-mai onegaishimasu.','One ticket to Kyoto, please.','Destination, number of tickets, please.'],
      ['京都はおいしいです。','Kyōto wa oishii desu.','Kyoto is delicious.','Oishii is only for food.'],
      ['京都から来ました。','Kyōto kara kimashita.','I came from Kyoto.','"Kara" means from. You need "made", to.']]],
    [['指定席ですか、自由席ですか。','Shitei-seki desu ka, jiyū-seki desu ka.','Reserved or non-reserved?'],
     [['指定席をお願いします。','Shitei-seki o onegaishimasu.','Reserved, please.','Either seat type works in this sentence.'],
      ['はい、そうです。','Hai, sō desu.','Yes, that is right.','It was an either-or question.'],
      ['次の駅です。','Tsugi no eki desu.','It is the next station.','That does not answer it.']]],
    [['十一番線です。','Jū-ichi-ban-sen desu.','It is platform 11.'],
     [['十一番線ですね。ありがとうございます。','Jū-ichi-ban-sen desu ne. Arigatō gozaimasu.','Platform 11. Thank you.','Repeat the number to check you heard it.'],
      ['十一枚お願いします。','Jū-ichi-mai onegaishimasu.','Eleven tickets, please.','"Mai" counts tickets. That would be expensive.'],
      ['十一円ですか。','Jū-ichi en desu ka.','Is it 11 yen?','"En" is yen.']]]]}]},

{ id:'bathrooms', jp:'お手洗い', kana:'おてあらい', ro:'O-tearai', en:'Bathrooms',
  about:'Finding one, choosing the right door and working the controls.',
  tip:'Curtains and doors are often marked with only 男 (men) or 女 (women). These two are worth memorising first.',
  phrases:`
トイレ は どこ ですか。;;Toire wa doko desu_ka;Where is the toilet?;
お手洗い は どこ ですか。;おてあらいはどこですか;O-tearai wa doko desu_ka;Where is the restroom?;More polite. Good in restaurants.
トイレ を 借りても いいですか。;トイレをかりてもいいですか;Toire o karite_mo ii_desu_ka;May I use your toilet?;Ask this in a small shop or convenience store.
トイレットペーパー が ありません。;;Toirettopēpā ga arimasen;There is no toilet paper;
水 が 流れません。;みずがながれません;Mizu ga nagaremasen;It won't flush;
<奥 に あります。;おくにあります;Oku ni arimasu;It's at the back;
<二階 に あります。;にかいにあります;Ni-kai ni arimasu;It's on the second floor;Floors count from 1, so this is one flight up from the street.`,
  signs:`
男;おとこ;otoko;Men;Also 男性 (dansei) or 男子 (danshi).;b
女;おんな;onna;Women;Also 女性 (josei) or 女子 (joshi).;r
お手洗い;おてあらい;o-tearai;Restroom;Literally "hand washing".;
化粧室;けしょうしつ;keshō-shitsu;Restroom (powder room);Used in department stores.;
多目的トイレ;たもくてきトイレ;tamokuteki toire;Accessible, multi-use toilet;;b
使用中;しようちゅう;shiyō-chū;Occupied;;r
空き;あき;aki;Vacant;;g
故障中;こしょうちゅう;koshō-chū;Out of order;;r
流す;ながす;nagasu;Flush;大 is a full flush, 小 a light one.;b
止;とめる;tomeru;Stop;The button that stops the bidet.;r
おしり;;oshiri;Rear wash;Bidet button.;b
音;おと;oto;Sound;Plays a flushing noise for privacy.;`,
  talks:[{t:'In a small shop', s:[
    [['いらっしゃいませ。','Irasshaimase.','Welcome.'],
     [['すみません、トイレを借りてもいいですか。','Sumimasen, toire o karite mo ii desu ka.','Excuse me, may I use the toilet?','Asking first is polite, even where it is allowed.'],
      ['トイレをください。','Toire o kudasai.','Please give me a toilet.','You would be asking to take one away.'],
      ['トイレです。','Toire desu.','I am a toilet. / It is a toilet.','You need a question.']]],
    [['はい、奥の左にあります。','Hai, oku no hidari ni arimasu.','Yes, it is at the back on the left.'],
     [['ありがとうございます。','Arigatō gozaimasu.','Thank you.','Then look for 男 or 女.'],
      ['右ですね。','Migi desu ne.','On the right, then.','Hidari is left.'],
      ['三つください。','Mittsu kudasai.','Three, please.','That is for ordering.']]]]}]},

{ id:'restaurant', jp:'食事', kana:'しょくじ', ro:'Shokuji', en:'At a restaurant',
  about:'Getting a table, ordering, allergies and paying.',
  tip:'Call staff with sumimasen; it is expected, not rude. You usually pay at the till by the door, and there is no tipping.',
  phrases:`
二人 です。;ふたりです;Futari desu;Two people;One is hitori, three is san-nin, four is yo-nin.
予約 して います。;よやくしています;Yoyaku shite imasu;I have a reservation;
英語 の メニュー は ありますか。;えいごのメニューはありますか;Eigo no menyū wa arimasu_ka;Do you have an English menu?;
おすすめ は 何 ですか。;おすすめはなんですか;Osusume wa nan desu_ka;What do you recommend?;
これ を お願いします。;これをおねがいします;Kore o onegaishimasu;I'll have this, please;
お水 を ください。;おみずをください;O-mizu o kudasai;Water, please;Free almost everywhere.
卵 アレルギー が あります。;たまごアレルギーがあります;Tamago arerugī ga arimasu;I have an egg allergy;For something serious, carry a written card as well.
肉 は 食べられません。;にくはたべられません;Niku wa taberaremasen;I can't eat meat;Dashi stock often contains fish. Ask separately.
いただきます。;;Itadakimasu;(Said before eating);A thank-you for the food.
とても おいしい です。;;Totemo oishii desu;It's very delicious;
お会計 お願いします。;おかいけいおねがいします;O-kaikei onegaishimasu;The bill, please;
ごちそうさまでした。;;Gochisōsama_deshita;Thank you for the meal;Say it to staff as you leave.
<何名様 ですか。;なんめいさまですか;Nan-mei-sama desu_ka;How many people?;
<ご注文 は お決まり ですか。;ごちゅうもんはおきまりですか;Go-chūmon wa o-kimari desu_ka;Are you ready to order?;
<少々 お待ち ください。;しょうしょうおまちください;Shōshō o-machi kudasai;One moment, please;`,
  signs:`
食堂;しょくどう;shokudō;Casual diner / canteen;;
居酒屋;いざかや;izakaya;Japanese pub;Expect a small cover charge with a snack.;r
満席;まんせき;manseki;Full, no seats;;r
予約席;よやくせき;yoyaku-seki;Reserved table;;
食券;しょっけん;shokken;Meal ticket;Buy it from a machine first, then hand it over.;y
お持ち帰り;おもちかえり;o-mochikaeri;Takeaway;;
食べ放題;たべほうだい;tabe-hōdai;All you can eat;飲み放題 is all you can drink.;y`,
  talks:[{t:'Dinner for two', s:[
    [['いらっしゃいませ。何名様ですか。','Irasshaimase. Nan-mei-sama desu ka.','Welcome. How many people?'],
     [['二人です。','Futari desu.','Two people.','People have their own counting words: hitori, futari.'],
      ['二つです。','Futatsu desu.','Two things.','Futatsu counts objects, not people.'],
      ['二階です。','Ni-kai desu.','Second floor.','Kai counts floors.']]],
    [['ご注文はお決まりですか。','Go-chūmon wa o-kimari desu ka.','Are you ready to order?'],
     [['おすすめは何ですか。','Osusume wa nan desu ka.','What do you recommend?','A good way to try the speciality.'],
      ['お会計お願いします。','O-kaikei onegaishimasu.','The bill, please.','You have not eaten yet.'],
      ['ごちそうさまでした。','Gochisōsama deshita.','Thank you for the meal.','That is for the end.']]],
    [['焼き鳥です。','Yakitori desu.','The yakitori (grilled chicken skewers).'],
     [['じゃあ、それを二つください。','Jā, sore o futatsu kudasai.','Then two of those, please.','Futatsu is right for dishes.'],
      ['じゃあ、それを二人ください。','Jā, sore o futari kudasai.','Then two people of those.','Futari is only for people.'],
      ['じゃあ、また。','Jā, mata.','See you later.','You would be leaving.']]],
    [['お会計は三千円です。','O-kaikei wa san-zen en desu.','The bill is 3,000 yen.'],
     [['ごちそうさまでした。カードは使えますか。','Gochisōsama deshita. Kādo wa tsukaemasu ka.','Thank you for the meal. Can I use a card?','Thanks first, then payment.'],
      ['いただきます。','Itadakimasu.','(said before eating)','Too late for this one.'],
      ['お釣りはいりません。','O-tsuri wa irimasen.','Keep the change.','Tipping is not customary and may be returned to you.']]]]}]},

{ id:'menu', jp:'献立', kana:'こんだて', ro:'Kondate', en:'Reading a menu',
  about:'Kanji for ingredients, cooking styles and drinks.',
  tip:'Look for the ingredient and the cooking style. 焼 is grilled, 揚 is fried, 生 is raw. 焼き + 魚 gives you grilled fish.',
  phrases:`
これ は 肉 ですか。;これはにくですか;Kore wa niku desu_ka;Is this meat?;
豚肉 は 入って いますか。;ぶたにくははいっていますか;Butaniku wa haitte imasu_ka;Does it contain pork?;Swap in any ingredient.
わさび 抜き で お願いします。;わさびぬきでおねがいします;Wasabi nuki de onegaishimasu;Without wasabi, please;
辛い ですか。;からいですか;Karai desu_ka;Is it spicy?;
生ビール を 一つ ください。;なまビールをひとつください;Nama-bīru o hitotsu kudasai;One draught beer, please;
大盛り で お願いします。;おおもりでおねがいします;Ōmori de onegaishimasu;A large portion, please;
乾杯！;かんぱい;Kanpai;Cheers!;`,
  signs:`
肉;にく;niku;Meat;;
牛;ぎゅう;gyū;Beef;As in 牛丼, a beef rice bowl.;
豚;ぶた;buta;Pork;;
鶏;とり;tori;Chicken;Also written 鳥 or とり.;
魚;さかな;sakana;Fish;;
海老;えび;ebi;Shrimp, prawn;;
卵;たまご;tamago;Egg;Also 玉子.;
野菜;やさい;yasai;Vegetables;;
豆腐;とうふ;tōfu;Tofu;;
ご飯;ごはん;gohan;Rice / meal;;
麺;めん;men;Noodles;;
丼;どん;don;Rice bowl with topping;;
定食;ていしょく;teishoku;Set meal;A main with rice, soup and pickles.;
焼き;やき;yaki;Grilled or pan-fried;;
揚げ;あげ;age;Deep-fried;;
生;なま;nama;Raw, or draught (beer);;
辛口;からくち;karakuchi;Spicy, or dry (sake);;r
水;みず;mizu;Water;;
お茶;おちゃ;ocha;Tea;;
酒;さけ;sake;Alcohol, sake;;
飲み物;のみもの;nomimono;Drinks;;
大;だい;dai;Large;;
中;ちゅう;chū;Medium;;
小;しょう;shō;Small;;`,
  talks:[]},

{ id:'conbini', jp:'コンビニ', kana:'', ro:'Konbini', en:'Convenience stores',
  about:'The questions every cashier asks, in the order they ask them.',
  tip:'The till script barely changes: point card, heating, bag, chopsticks, payment. Learn to spot the key word and answer hai or daijōbu desu.',
  phrases:`
<ポイントカード は お持ち ですか。;ポイントカードはおもちですか;Pointo_kādo wa o-mochi desu_ka;Do you have a point card?;Usual answer: "nai desu", I don't.
<温めますか。;あたためますか;Atatamemasu_ka;Shall I heat it up?;For bento and rice balls.
<レジ袋 は ご利用 ですか。;レジぶくろはごりようですか;Reji-bukuro wa go-riyō desu_ka;Would you like a bag?;Bags cost a few yen.
<お箸 は お付け しますか。;おはしはおつけしますか;O-hashi wa o-tsuke shimasu_ka;Would you like chopsticks?;
<画面 の タッチ を お願いします。;がめんのタッチをおねがいします;Gamen no tatchi o onegaishimasu;Please touch the screen;Age check for alcohol. Press はい.
<お支払い は どう されますか。;おしはらいはどうされますか;O-shiharai wa dō saremasu_ka;How would you like to pay?;
はい、 お願いします。;はい、おねがいします;Hai, onegaishimasu;Yes, please;
ない です。;;Nai desu;I don't have one;
袋 は 大丈夫 です。;ふくろはだいじょうぶです;Fukuro wa daijōbu desu;No bag, thanks;
袋 を 一枚 ください。;ふくろをいちまいください;Fukuro o ichi-mai kudasai;One bag, please;
スイカ で お願いします。;スイカでおねがいします;Suika de onegaishimasu;By Suica, please;
ホットコーヒー の Mサイズ を ください。;ホットコーヒーのエムサイズをください;Hotto_kōhī no emu-saizu o kudasai;A medium hot coffee, please;You get a cup and use the machine yourself.
ATM は ありますか。;エーティーエムはありますか;Ētīemu wa arimasu_ka;Is there an ATM?;`,
  signs:`
おにぎり;;onigiri;Rice ball;;
弁当;べんとう;bentō;Boxed meal;;
鮭;さけ;sake;Salmon;The most common rice ball filling. Also read shake.;
梅;うめ;ume;Pickled plum;Sour and salty.;
昆布;こんぶ;konbu;Kelp;Vegetable filling, though often seasoned with fish stock.;
牛乳;ぎゅうにゅう;gyūnyū;Milk;;
無糖;むとう;mutō;Unsweetened;On tea and coffee bottles.;
温かい;あたたかい;atatakai;Warm;Red labels on drink shelves and machines.;r
冷たい;つめたい;tsumetai;Cold;Blue labels.;b
割引;わりびき;waribiki;Discount;20%割引 means 20% off.;y
消費期限;しょうひきげん;shōhi kigen;Use by;;
年齢確認;ねんれいかくにん;nenrei kakunin;Age check;Shown on the till for alcohol and tobacco.;y`,
  talks:[{t:'Buying a bento', s:[
    [['ポイントカードはお持ちですか。','Pointo kādo wa o-mochi desu ka.','Do you have a point card?'],
     [['ないです。','Nai desu.','I do not have one.','Short and completely normal.'],
      ['ポイントカードをください。','Pointo kādo o kudasai.','A point card, please.','That asks for one, and holds up the queue.'],
      ['温めてください。','Atatamete kudasai.','Please heat it.','Good, but that question comes next.']]],
    [['お弁当は温めますか。','O-bentō wa atatamemasu ka.','Shall I heat the bento?'],
     [['はい、お願いします。','Hai, onegaishimasu.','Yes, please.','To refuse, say "daijōbu desu".'],
      ['はじめまして。','Hajimemashite.','Nice to meet you.','That is for introductions.'],
      ['三番線です。','San-ban-sen desu.','Platform three.','That belongs in a station.']]],
    [['レジ袋はご利用ですか。','Reji-bukuro wa go-riyō desu ka.','Would you like a bag?'],
     [['袋は大丈夫です。','Fukuro wa daijōbu desu.','No bag, thanks.','Daijōbu here means "I am fine without".'],
      ['袋はおいしいです。','Fukuro wa oishii desu.','The bag is delicious.','Probably not.'],
      ['袋はどこですか。','Fukuro wa doko desu ka.','Where is the bag?','They are offering you one.']]],
    [['お支払いはどうされますか。','O-shiharai wa dō saremasu ka.','How would you like to pay?'],
     [['スイカでお願いします。','Suika de onegaishimasu.','By Suica, please.','Method + "de onegaishimasu" works for cards and cash, too.'],
      ['スイカをください。','Suika o kudasai.','A watermelon, please.','Suika also means watermelon. You need "de".'],
      ['お願いします。','Onegaishimasu.','Please.','They need to know which method.']]]]}]},

{ id:'ski', jp:'スキー場', kana:'スキーじょう', ro:'Sukī-jō', en:'Ski resorts',
  about:'Lift passes, rental, piste signs and staying safe.',
  tip:'Runs are green (beginner), red (intermediate) and black (advanced). There is usually no blue. Rental boots are sized in centimetres.',
  phrases:`
リフト券 を 一枚 ください。;リフトけんをいちまいください;Rifuto-ken o ichi-mai kudasai;One lift pass, please;
一日券 は いくら ですか。;いちにちけんはいくらですか;Ichinichi-ken wa ikura desu_ka;How much is a day pass?;
スキー を 借りたい です。;スキーをかりたいです;Sukī o karitai desu;I'd like to rent skis;Swap in スノーボード (sunōbōdo).
ブーツ は 26センチ です。;ブーツはにじゅうろくセンチです;Būtsu wa nijū-roku-senchi desu;My boots are 26 cm;Roughly US men's 8 or EU 41.
ブーツ が きつい です。;;Būtsu ga kitsui desu;The boots are too tight;Too loose is yurui.
初心者 です。;しょしんしゃです;Shoshinsha desu;I'm a beginner;
初級 コース は どこ ですか。;しょきゅうコースはどこですか;Shokyū kōsu wa doko desu_ka;Where is the beginner run?;
レッスン を 受けたい です。;レッスンをうけたいです;Ressun o uketai desu;I'd like to take a lesson;
英語 の レッスン は ありますか。;えいごのレッスンはありますか;Eigo no ressun wa arimasu_ka;Are there lessons in English?;
最後 の リフト は 何時 ですか。;さいごのリフトはなんじですか;Saigo no rifuto wa nan-ji desu_ka;What time is the last lift?;
ロッカー は ありますか。;;Rokkā wa arimasu_ka;Are there lockers?;
転んで 足 を 痛めました。;ころんであしをいためました;Koronde ashi o itamemashita;I fell and hurt my leg;
パトロール を 呼んで ください。;パトロールをよんでください;Patorōru o yonde kudasai;Please call the ski patrol;
<バー を 上げて ください。;バーをあげてください;Bā o agete kudasai;Please raise the bar;At the top of the lift.`,
  signs:`
リフト券;リフトけん;rifuto-ken;Lift pass;;
一日券;いちにちけん;ichinichi-ken;One-day pass;;
半日券;はんにちけん;hannichi-ken;Half-day pass;;
初級;しょきゅう;shokyū;Beginner run;;g
中級;ちゅうきゅう;chūkyū;Intermediate run;;r
上級;じょうきゅう;jōkyū;Advanced run;;k
滑走禁止;かっそうきんし;kassō kinshi;No skiing;Closed run or area. Do not duck the rope.;r
危険;きけん;kiken;Danger;;r
雪崩;なだれ;nadare;Avalanche;;r
強風;きょうふう;kyōfū;Strong wind;A common reason for lifts to stop.;y
運転中;うんてんちゅう;unten-chū;Running;On lift status boards. 運休 means not running.;g
更衣室;こういしつ;kōi-shitsu;Changing room;;b
貸出;かしだし;kashidashi;Rental, lending;;
返却;へんきゃく;henkyaku;Returns;Where rental gear goes back.;
温泉;おんせん;onsen;Hot spring;Marked ♨. Wash fully before getting in.;r
救護室;きゅうごしつ;kyūgo-shitsu;First aid room;;r`,
  talks:[{t:'Renting your gear', s:[
    [['こんにちは。スキーですか、スノーボードですか。','Konnichiwa. Sukī desu ka, sunōbōdo desu ka.','Hello. Skis or snowboard?'],
     [['スキーを借りたいです。','Sukī o karitai desu.','I would like to rent skis.','"Karitai" means I want to borrow or rent.'],
      ['スキーを食べたいです。','Sukī o tabetai desu.','I want to eat skis.','Tabetai is "want to eat".'],
      ['スキーはどこですか。','Sukī wa doko desu ka.','Where are the skis?','They asked which one you want.']]],
    [['足のサイズは何センチですか。','Ashi no saizu wa nan-senchi desu ka.','What is your foot size in centimetres?'],
     [['26センチです。','Nijū-roku-senchi desu.','26 centimetres.','Know your size in centimetres before you arrive.'],
      ['26番線です。','Nijū-roku-ban-sen desu.','Platform 26.','Bansen is for trains.'],
      ['26円です。','Nijū-roku en desu.','26 yen.','En is money.']]],
    [['スキーは初めてですか。','Sukī wa hajimete desu ka.','Is this your first time skiing?'],
     [['はい、初心者です。レッスンはありますか。','Hai, shoshinsha desu. Ressun wa arimasu ka.','Yes, I am a beginner. Are there lessons?','They can set your bindings correctly and point you to the school.'],
      ['はい、はじめまして。','Hai, hajimemashite.','Yes, nice to meet you.','It sounds like hajimete, "first time", but it is a greeting.'],
      ['はい、上級です。','Hai, jōkyū desu.','Yes, advanced.','That contradicts "yes, first time".']]],
    [['ブーツはどうですか。','Būtsu wa dō desu ka.','How are the boots?'],
     [['少しきついです。','Sukoshi kitsui desu.','A little tight.','Say so now. Sore feet end ski days.'],
      ['少し辛いです。','Sukoshi karai desu.','A little spicy.','Karai is for food.'],
      ['少し遠いです。','Sukoshi tōi desu.','A little far.','Tōi is distance.']]]]}]},

{ id:'emergency', jp:'緊急', kana:'きんきゅう', ro:'Kinkyū', en:'Emergencies and health',
  about:'Getting help, pharmacies and lost property.',
  tip:'Call 119 for an ambulance or fire, 110 for police. Both are free from any phone. Lost items are very often handed in at a police box.',
  phrases:`
助けて ください！;たすけてください;Tasukete kudasai;Please help me!;
救急車 を 呼んで ください。;きゅうきゅうしゃをよんでください;Kyūkyūsha o yonde kudasai;Please call an ambulance;119
警察 を 呼んで ください。;けいさつをよんでください;Keisatsu o yonde kudasai;Please call the police;110
病院 は どこ ですか。;びょういんはどこですか;Byōin wa doko desu_ka;Where is the hospital?;
薬局 は ありますか。;やっきょくはありますか;Yakkyoku wa arimasu_ka;Is there a pharmacy?;
気分 が 悪い です。;きぶんがわるいです;Kibun ga warui desu;I feel sick;
お腹 が 痛い です。;おなかがいたいです;Onaka ga itai desu;My stomach hurts;
頭 が 痛い です。;あたまがいたいです;Atama ga itai desu;My head hurts;
ここ が 痛い です。;ここがいたいです;Koko ga itai desu;It hurts here;Point as you say it.
熱 が あります。;ねつがあります;Netsu ga arimasu;I have a fever;
パスポート を なくしました。;;Pasupōto o nakushimashita;I lost my passport;
財布 を 忘れました。;さいふをわすれました;Saifu o wasuremashita;I left my wallet behind;`,
  signs:`
非常口;ひじょうぐち;hijōguchi;Emergency exit;The running figure in green.;g
病院;びょういん;byōin;Hospital;;
薬局;やっきょく;yakkyoku;Pharmacy;;g
薬;くすり;kusuri;Medicine;The usual sign on drugstores.;
警察;けいさつ;keisatsu;Police;;b
消火器;しょうかき;shōkaki;Fire extinguisher;;r
避難所;ひなんじょ;hinanjo;Evacuation shelter;;g
地震;じしん;jishin;Earthquake;;y
津波;つなみ;tsunami;Tsunami;Move uphill at once.;b
忘れ物;わすれもの;wasuremono;Lost property;忘れ物センター is the lost property office.;`,
  talks:[{t:'Feeling unwell', s:[
    [['大丈夫ですか。','Daijōbu desu ka.','Are you all right?'],
     [['気分が悪いです。','Kibun ga warui desu.','I feel sick.','A clear statement that you need help.'],
      ['大丈夫です。','Daijōbu desu.','I am fine.','Then they will leave you be.'],
      ['おいしいです。','Oishii desu.','It is delicious.','That is for food.']]],
    [['どこが痛いですか。','Doko ga itai desu ka.','Where does it hurt?'],
     [['お腹が痛いです。','Onaka ga itai desu.','My stomach hurts.','Swap in atama (head) or ashi (leg).'],
      ['病院が痛いです。','Byōin ga itai desu.','The hospital hurts.','Use a body part before "ga itai".'],
      ['東口です。','Higashi-guchi desu.','The east exit.','That is a place in a station.']]],
    [['救急車を呼びますか。','Kyūkyūsha o yobimasu ka.','Shall I call an ambulance?'],
     [['はい、お願いします。','Hai, onegaishimasu.','Yes, please.','To refuse, say "daijōbu desu".'],
      ['はい、いただきます。','Hai, itadakimasu.','(said before eating)','That is for meals.'],
      ['はい、降ります。','Hai, orimasu.','Yes, I am getting off.','That is for trains.']]]]}]}
];

/* Kana rows: name ; hiragana ; romaji ; group. Katakana is derived from these. */
const KANA_ROWS = `
Vowels;あ い う え お;a i u e o;basic
K;か き く け こ;ka ki ku ke ko;basic
S;さ し す せ そ;sa shi su se so;basic
T;た ち つ て と;ta chi tsu te to;basic
N;な に ぬ ね の;na ni nu ne no;basic
H;は ひ ふ へ ほ;ha hi fu he ho;basic
M;ま み む め も;ma mi mu me mo;basic
Y;や ゆ よ;ya yu yo;basic
R;ら り る れ ろ;ra ri ru re ro;basic
W and n;わ を ん;wa o_(wo) n;basic
G;が ぎ ぐ げ ご;ga gi gu ge go;voiced
Z;ざ じ ず ぜ ぞ;za ji zu ze zo;voiced
D;だ ぢ づ で ど;da ji zu de do;voiced
B;ば び ぶ べ ぼ;ba bi bu be bo;voiced
P;ぱ ぴ ぷ ぺ ぽ;pa pi pu pe po;voiced
Ky, gy;きゃ きゅ きょ ぎゃ ぎゅ ぎょ;kya kyu kyo gya gyu gyo;combined
Sh, j;しゃ しゅ しょ じゃ じゅ じょ;sha shu sho ja ju jo;combined
Ch, ny;ちゃ ちゅ ちょ にゃ にゅ にょ;cha chu cho nya nyu nyo;combined
Hy, by, py;ひゃ ひゅ ひょ びゃ びゅ びょ ぴゃ ぴゅ ぴょ;hya hyu hyo bya byu byo pya pyu pyo;combined
My, ry;みゃ みゅ みょ りゃ りゅ りょ;mya myu myo rya ryu ryo;combined`;

/* Standard stroke counts, in the order of the basic rows above. */
const STROKES = {
  hira:'3222334132312314211243221314143232332222121231',
  kata:'2233323232332223333222241221142322322322213232'
};

/* Writing practice kanji: character ; strokes ; romaji ; meaning */
const WRITE_KANJI = {
  'Signs': `入;2;iri;enter
口;3;kuchi;mouth, opening
出;5;de;go out
駅;14;eki;station
男;7;otoko;man
女;3;onna;woman
止;4;tome;stop
山;3;yama;mountain
雪;11;yuki;snow
車;7;kuruma;car, vehicle
電;13;den;electricity`,
  'Directions': `上;3;ue;up
下;3;shita;down
左;5;hidari;left
右;5;migi;right
中;4;naka;inside, middle
東;8;higashi;east
西;6;nishi;west
南;9;minami;south
北;5;kita;north`,
  'Food': `水;4;mizu;water
肉;6;niku;meat
魚;11;sakana;fish
茶;9;cha;tea
酒;10;sake;alcohol
生;5;nama;raw, fresh
大;3;dai;large
小;3;shō;small`,
  'Numbers': `一;1;ichi;1
二;2;ni;2
三;3;san;3
四;5;yon;4
五;4;go;5
六;4;roku;6
七;2;nana;7
八;2;hachi;8
九;2;kyū;9
十;2;jū;10
百;6;hyaku;100
千;3;sen;1,000
万;3;man;10,000
円;4;en;yen`
};
