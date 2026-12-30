# -*- coding: utf-8 -*-
"""Bahasa Inggris STS & SAS SMP Kelas 7–9 (6 paket: 165 soal unik, EYD V pada pembahasan)."""

def pg(tanya, kunci, distractors, langkah, stimulus=None):
    k = str(kunci)
    opts = [k]
    for d in distractors:
        ds = str(d)
        if ds != k and ds not in opts:
            opts.append(ds)
    assert len(opts) >= 4, f"Kurang opsi: {tanya}"
    item = {"type": "pg", "tanya": tanya, "opsi": opts[:4], "kunci": k, "langkah": list(langkah)}
    if stimulus:
        item["stimulus"] = stimulus
    return item

def pack(kode, kelas, durasi, desc, soal):
    return {"id": f"{kode}-{kelas}-bahasa-inggris", "kode": kode, "kelas": kelas, "mapel": "bahasa-inggris", "mapelLabel": "Bahasa Inggris", "durasiMenit": durasi, "deskripsi": desc, "soal": soal}

def build_all():
    packs = []
    # --- KELAS 7 STS (25 soal) ---
    packs.append(pack("STS", 7, 75, "Separuh awal Semester 1 SMP kelas 7: self-introduction, descriptive basics, hobbies, and present simple.", [
        pg("Choose the proper introduction: \"Hello everyone, ____ me introduce myself.\"", "let", ["lets", "letting", "let's"], ["Ungkapan formal/ramah: 'let me introduce myself'."]),
        pg("Which expression is used when leaving someone at night?", "Have a good rest, see you tomorrow.", ["Nice to meet you first.", "How old are you?", "What time is breakfast?"], ["Ungkapan perpisahan (leave-taking)."]),
        pg("Apologizing formally for being late: \"I sincerely ____ for arriving late.\"", "apologize", ["welcome", "celebrate", "describe"], ["Apologize = meminta maaf."]),
        pg("Choose the correct possessive form: \"This is ____ backpack.\" (milik James)", "James's", ["James'", "Jame's", "James"], ["Penulisan umum kepemilikan nama tunggal berakhiran -s: James's."]),
        pg("Read: \"My favorite hobby is cycling every Sunday morning because it keeps my lungs strong.\" Why does the writer cycle?", "To keep the lungs healthy and strong", ["To win a singing trophy", "To sleep longer", "To buy groceries"], ["Tersurat sesudah 'because'."]),
        pg("Choose the correct verb: \"Neither of the answers ____ completely wrong.\"", "is", ["are", "were", "be"], ["'Neither of' formal diikuti verb tunggal 'is'."]),
        pg("Simple Present negative: \"My cousin ____ live near the station.\"", "doesn't", ["don't", "isn't", "aren't"], ["Tunggal 'my cousin' + doesn't + V1."]),
        pg("Simple Present question: \"____ your parents speak English at home?\"", "Do", ["Does", "Are", "Is"], ["Jamak 'your parents' memakai 'Do'."]),
        pg("Choose the best adjective to describe a quiet library:", "peaceful", ["noisy", "chaotic", "crowded"], ["Peaceful = tenang dan damai."]),
        pg("In a Descriptive text, the opening paragraph introducing the object is called ....", "Identification", ["Orientation", "Complication", "Steps"], ["Struktur: Identification → Description."]),
        pg("The paragraph detailing color, size, shape, and habits in a Descriptive text is called ....", "Description", ["Resolution", "Reorientation", "Materials"], ["Merinci ciri-ciri khusus objek."]),
        pg("Choose the synonym of 'diligent':", "hardworking", ["lazy", "careless", "forgetful"], ["Diligent = rajin/tekun."]),
        pg("Choose the antonym of 'friendly':", "unfriendly (hostile)", ["warm", "polite", "cheerful"], ["Lawan kata ramah."]),
        pg("Complete: \"There ____ a lot of fresh milk in the bottle.\"", "is", ["are", "were", "have"], ["'Milk' uncountable → 'is'."]),
        pg("Complete: \"There ____ several new posters on the wall.\"", "are", ["is", "am", "was"], ["Jamak 'posters' → 'are'."]),
        pg("Choose the right preposition: \"My house is ____ Jl. Diponegoro No. 12.\"", "at", ["in", "on", "to"], ["Alamat lengkap bernomor memakai 'at'."]),
        pg("Choose the right preposition: \"The bakery is ____ Jl. Sudirman.\"", "on", ["at", "in", "between"], ["Nama jalan tanpa nomor memakai 'on'."]),
        pg("Choose the right preposition: \"She lives ____ Bandung.\"", "in", ["at", "on", "by"], ["Kota/negara memakai 'in'."]),
        pg("What is 'half past eleven' in digital time?", "11:30", ["10:30", "11:15", "11:45"], ["30 menit lewat pukul 11."]),
        pg("What is 'twenty to five' in digital time?", "04:40", ["05:20", "04:20", "05:40"], ["20 menit menuju pukul 5 = 04:40."]),
        pg("A: \"How do you spell your name?\" B: \"____\"", "It's B-I-M-A.", ["I am twelve.", "I like soccer.", "Yes, please."], ["Menanyakan ejaan huruf nama."]),
        pg("My brother is my parents' ....", "son", ["daughter", "niece", "uncle"], ["Son = anak laki-laki."]),
        pg("A person whose job is to take care of books in a library is a ....", "librarian", ["janitor", "chef", "driver"], ["Librarian = pustakawan."]),
        pg("Complete: \"He enjoys ____ chess with his grandpa.\"", "playing", ["play", "to played", "plays"], ["'Enjoy' diikuti gerund (V-ing)."]),
        pg("Complete: \"She wants ____ a robotic kit next month.\"", "to buy", ["buying", "buy", "bought"], ["'Want' diikuti to-infinitive (to + V1)."]),
    ]))

    # --- KELAS 7 SAS (30 soal) ---
    packs.append(pack("SAS", 7, 90, "Satu semester penuh SMP kelas 7: school life, culinary steps, home chores, and descriptive/procedure texts.", [
        pg("Procedure text usually starts with a title showing the ....", "goal (aim)", ["complication", "punchline", "opinion poll"], ["Misal: 'How to Make Fried Banana'."]),
        pg("Which word is an action/imperative verb suitable for a recipe?", "Chop", ["Delicious", "Kitchen", "Slowly"], ["Chop = memotong kecil-kecil."]),
        pg("Choose the best sequence word for the middle step:", "Next", ["Finally", "First of all", "In conclusion"], ["First → Next/Then → Finally."]),
        pg("What does \"Stir the mixture thoroughly\" mean?", "Aduk campuran sampai merata", ["Buang adonan ke tempat sampah", "Bekukan air di lemari es", "Cicipi garam mentah"], ["Stir = aduk; thoroughly = menyeluruh."]),
        pg("In \"We sweep the floor twice a day\", what is the function of 'twice a day'?", "Adverb of frequency", ["Subject", "Adjective", "Preposition"], ["Menyatakan keseringan."]),
        pg("Which tense is dominant in a Procedure text?", "Simple Present / Imperative", ["Past Perfect", "Future Continuous", "Past Continuous"], ["Petunjuk umum tidak terikat masa lalu."]),
        pg("Choose the correct sentence describing school schedules:", "Science starts at 08:30 on Wednesdays.", ["Science starting at 08:30.", "Science start at 08:30.", "Science started tomorrow."], ["Jadwal tetap memakai Simple Present."]),
        pg("Choose the correct pronoun: \"Mr. Ardi teaches ____ mathematics.\" (kami)", "us", ["we", "our", "ours"], ["Posisi objek memakai 'us'."]),
        pg("Complete: \"This classroom is very clean because students ____ the trash away.\"", "throw", ["throws", "throwing", "threw yesterday"], ["'Students' jamak → Verb-1."]),
        pg("Which room in a house is mainly used for relaxing with guests?", "Living room", ["Garage", "Attic", "Laundry room"], ["Living room = ruang tamu/keluarga."]),
        pg("Where do we park a car at home?", "Garage", ["Dining room", "Balcony", "Kitchen"], ["Garage = garasi."]),
        pg("Notice: \"Sort your waste: Organic / Inorganic.\" What is its purpose?", "To encourage separating biodegradable and recyclable garbage.", ["To forbid bringing lunch boxes.", "To sell plastic bottles.", "To close the school yard."], ["Edukasi pemilahan sampah."]),
        pg("Choose the right question: \"____ does the extracurricular start?\" \"At 3 p.m.\"", "What time", ["Who", "How many", "Why"], ["Menanyakan jam mulai."]),
        pg("Read: \"My favorite snack is pisang goreng. It is crispy outside and sweet inside.\" Which word describes texture?", "crispy", ["sweet", "favorite", "banana"], ["Crispy = renyah (tekstur); sweet = rasa."]),
        pg("Choose the correct plural noun of 'leaf':", "leaves", ["leafs", "leafes", "leave"], ["Berakhiran -f berubah menjadi -ves."]),
        pg("Choose the correct plural noun of 'knife':", "knives", ["knifes", "knifves", "knife"], ["Berakhiran -fe → -ves."]),
        pg("Which preposition fits: \"The clock is hanging ____ the wall.\"", "on", ["under", "into", "between"], ["Menempel pada permukaan vertikal memakai 'on'."]),
        pg("Choose the synonym of 'delicious':", "tasty", ["bitter", "stale", "raw"], ["Tasty = lezat."]),
        pg("Choose the antonym of 'tiny':", "enormous", ["small", "mini", "little"], ["Tiny (mungil) >< enormous (raksasa)."]),
        pg("Complete the dialogue: \"Do you mind closing the door?\" — \"____, I'll do it right away.\"", "Not at all", ["Yes, please don't", "No, I hate you", "Never read"], ["'Not at all' berarti tidak keberatan (bersedia membantu)."]),
        pg("Which sentence uses 'have to' properly for obligation?", "She has to wear a lab coat in chemistry class.", ["She have to wear a lab coat.", "She has wear a lab coat.", "She having to wear."], ["Tunggal 'She' → 'has to + V1'."]),
        pg("What is the English phrase for 'jangan buang waktu'?", "Don't waste your time", ["Save your money", "Hurry home", "Wait a second"], ["Waste = membuang sia-sia."]),
        pg("Read: \"Raka's house has a small backyard with chili plants and a pond.\" What is in the backyard?", "Chili plants and a pond", ["A big garage", "Two classrooms", "A supermarket"], ["Tersurat pada teks."]),
        pg("Which conjunction fits: \"Rinse the rice ____ cook it in the rice cooker.\"", "and then", ["although", "because", "unless"], ["Urutan langkah prosedur."]),
        pg("Choose the right verb: \"____ the onions thinly before frying.\"", "Slice", ["Sliced", "Slicing", "To slices"], ["Imperatif menggunakan V1."]),
        pg("What does 'boil' mean in cooking?", "Merebus hingga mendidih", ["Menggoreng dalam minyak banyak", "Mengukus", "Memanggang"], ["Boil = merebus."]),
        pg("What does 'fry' mean in cooking?", "Menggoreng", ["Merebus", "Mendinginkan", "Mengaduk"], ["Fry = menggoreng."]),
        pg("Choose the correct quantifier: \"We need ____ eggs for the cake.\"", "three", ["much", "a little", "any"], ["Countable number sebelum 'eggs'."]),
        pg("Choose the sentence with the correct position of the adverb of frequency:", "My sister rarely eats fast food.", ["My sister eats rarely fast food.", "Rarely my sister eat fast food.", "My sister rarely eat fast food."], ["Posisi adverb of frequency sebelum kata kerja utama."]),
        pg("The text \"How to Turn On a Microscope Safely\" belongs to ....", "Procedure text", ["Narrative text", "Recount text", "Poem"], ["Petunjuk langkah teknis."]),
    ]))

    # --- KELAS 8 STS (25 soal) ---
    packs.append(pack("STS", 8, 75, "Separuh awal Semester 1 SMP kelas 8: Recount text, Past Simple vs Continuous, modals, and comparisons.", [
        pg("The social function of a Recount text is to ....", "retell past events or personal experiences in chronological order", ["give steps to build a kite", "describe an eternal scientific law", "criticize a movie plot"], ["Orientation → Events → Reorientation."]),
        pg("The closing paragraph of a Recount text expressing the writer's feeling is called ....", "Reorientation", ["Complication", "Identification", "Thesis"], ["Bersifat opsional pada akhir teks."]),
        pg("Choose the right verb: \"Last independence day, our class ____ the tug-of-war match.\"", "won", ["win", "wins", "winning"], ["win → won (V2)."]),
        pg("Choose the right verb: \"I ____ asleep while I was reading the novel.\"", "fell", ["fall", "falling", "falls"], ["Kejadian memotong aktivitas sedang berlangsung memakai Past Simple."]),
        pg("When the power went out, my sister ____ her essay.", "was typing", ["types", "typed tomorrow", "is typing"], ["Aktivitas yang sedang berlangsung di masa lalu."]),
        pg("Choose the right conjunction: \"____ he was walking home, it suddenly started to drizzle.\"", "While", ["Because", "So", "Unless"], ["'While' diikuti klausa Continuous."]),
        pg("Which word is the correct comparative form of 'bad'?", "worse", ["badder", "more bad", "worst"], ["bad → worse → worst."]),
        pg("Choose the right degree: \"This laptop is as ____ as mine.\"", "fast", ["faster", "fastest", "more fast"], ["Equative comparison: as + adj dasar + as."]),
        pg("Choose the grammatically correct negative equative comparison:", "She is not as tall as her brother.", ["She is not as taller as her brother.", "She is not as tallest as her brother.", "She is not tall as her brother."], ["Gunakan bentuk dasar kata sifat di antara 'as ... as'."]),
        pg("Checking understanding: \"Do you know what I mean?\" — positive response:", "Yes, I get your point.", ["No, I am fine.", "Nice to see you.", "Sorry, I'm hungry."], ["Menyatakan sudah paham."]),
        pg("Giving an opinion: \"____, recycling paper helps save many trees.\"", "In my opinion", ["See you later", "Congratulations", "Excuse me"], ["Ungkapan berpendapat."]),
        pg("Congratulations response: \"Congratulations on winning the math olympiad!\" — \"____\"", "Thank you very much for your support.", ["I am sorry to hear that.", "Good night.", "What a pity."], ["Membalas ucapan selamat."]),
        pg("Which past verb is regular?", "climbed", ["went", "took", "spoke"], ["Regular menambah akhiran -ed."]),
        pg("Which past verb is irregular?", "swam", ["helped", "visited", "cleaned"], ["swim → swam → swum."]),
        pg("Past question: \"____ you attend the scout camp last weekend?\"", "Did", ["Do", "Does", "Were"], ["Pertanyaan kata kerja lampau pakai 'Did + S + V1'."]),
        pg("Past negative: \"They ____ enjoy the trip because of the storm.\"", "didn't", ["don't", "weren't", "haven't"], ["Negatif lampau kata kerja: didn't + V1."]),
        pg("Read: \"First we boarded the train at 06.00. Three hours later we reached Yogyakarta.\" How long was the train trip?", "3 hours", ["2 hours", "6 hours", "9 hours"], ["Tersurat: Three hours later."]),
        pg("Which adverb fits: \"The team worked ____ and completed the mural early.\"", "hard", ["hardly", "lazy", "weak"], ["'Hard' = giat; 'hardly' = hampir tidak."]),
        pg("Modals of ability in the past: \"When I was five, I ____ swim, but now I can.\"", "couldn't", ["can't", "mustn't", "don't"], ["Kemampuan masa lampau memakai could/couldn't."]),
        pg("Choose the synonym of 'memorable':", "unforgettable", ["boring", "ordinary", "forgettable"], ["Memorable = tak terlupakan."]),
        pg("Which word is opposite in meaning to 'courageous'?", "cowardly", ["brave", "bold", "fearless"], ["Courageous berarti berani, sehingga lawan katanya adalah cowardly (penakut)."]),
        pg("In a short message, 'ASAP' stands for ....", "As Soon As Possible", ["Always Stay At Park", "After School And Play", "All Students Are Polite"], ["Singkatan komunikasi umum."]),
        pg("Greeting card for a sick friend usually says:", "Get well soon!", ["Happy graduation!", "Bon voyage!", "Happy anniversary!"], ["Ucapan doa lekas sembuh."]),
        pg("Which connector shows contrast?", "However", ["Furthermore", "Therefore", "Next"], ["However = namun/akan tetapi."]),
        pg("Correct the error: \"She didn't went to school yesterday.\"", "She didn't go to school yesterday.", ["She doesn't went to school yesterday.", "She not go to school yesterday.", "She didn't goes to school yesterday."], ["Setelah 'didn't' wajib kembali ke Verb-1."]),
    ]))

    # --- KELAS 8 SAS (30 soal) ---
    packs.append(pack("SAS", 8, 90, "Satu semester penuh SMP kelas 8: narrative, environmental actions, expressing suggestions, and grammar.", [
        pg("What is the main purpose of a Narrative text (like legends or fairy tales)?", "To entertain readers and deliver a moral lesson", ["To list grocery prices", "To show how to repair phones", "To report daily weather"], ["Orientation → Complication → Resolution."]),
        pg("In the story 'The Fox and the Crow', the crow loses the cheese because of ....", "flattery and pride", ["strong wind", "heavy rain", "a broken tree"], ["Gagak tergoda pujian sehingga membuka paruh."]),
        pg("Which opening phrase strongly signals a Narrative text?", "Once upon a time,", ["First, boil two cups of water.", "Dear Sir or Madam,", "In conclusion, I disagree."], ["Khas pembuka dongeng/cerita rakyat."]),
        pg("Passive (Past): \"The ancient legend ____ down through generations.\"", "was passed", ["passed", "is passing", "were pass"], ["Bentuk pasif lampau tunggal."]),
        pg("Giving advice: \"You look exhausted. You ____ take a short break.\"", "ought to", ["mustn't", "cannot", "never"], ["'Ought to' / 'should' untuk saran baik."]),
        pg("Asking for suggestions: \"I have a presentation tomorrow. ____?\"", "What should I prepare first?", ["Who closed the gate?", "Where is the canteen?", "Did you sleep yesterday?"], ["Meminta masukan konkret."]),
        pg("Expressing agreement: \"I think saving electricity is vital.\" — \"____\"", "I completely agree with you.", ["I don't think so, ignore it.", "Never heard of electricity.", "Why are you crying?"], ["Kalimat menyetujui pendapat."]),
        pg("Which word is an uncountable noun?", "Advice", ["Book", "Bottle", "Student"], ["Advice tidak bisa dihitung satuan tanpa 'a piece of'."]),
        pg("Choose the right determiner: \"Could you give me ____ advice about my speech?\"", "some", ["a", "an", "many"], ["Uncountable positif memakai 'some'."]),
        pg("Present Perfect: \"She ____ already submitted her science report.\"", "has", ["have", "was", "did"], ["She + has + V3."]),
        pg("Present Perfect vs Past: \"I ____ to Lombok twice, and I ____ there last July.\"", "have been / went", ["went / have been", "am / gone", "has been / go"], ["Pengalaman tanpa waktu pasti pakai Present Perfect; waktu spesifik 'last July' pakai Past Simple."]),
        pg("Tag question: \"Nobody called me today, ____?\"", "did they", ["didn't they", "was it", "do they"], ["'Nobody' bermakna negatif → tag positif dengan 'they'."]),
        pg("Relative clause: \"That is the scientist ____ discovered the new vaccine.\"", "who", ["which", "where", "when"], ["Mengacu pada manusia sebagai subjek."]),
        pg("The conjunction 'although' is followed by ....", "a complete clause (subject + verb)", ["a single noun phrase only", "a punctuation mark only", "an imperative"], ["'Despite' diikuti noun phrase; 'although' diikuti klausa."]),
        pg("Choose the right connector: \"____ the heavy rain, they continued the cleanup campaign.\"", "Despite", ["Although", "Because", "Since"], ["Diikuti frasa benda 'the heavy rain'."]),
        pg("Word meaning: 'deforestation' refers to ....", "clearing or cutting down forests on a large scale", ["planting new trees in a desert", "cleaning ocean water", "protecting wild birds"], ["Penyebab erosi dan emisi karbon."]),
        pg("Choose the synonym of 'preserve':", "protect and maintain", ["destroy", "pollute", "ignore"], ["Preserve = melestarikan."]),
        pg("Choose the antonym of 'scarce':", "abundant", ["rare", "limited", "few"], ["Scarce (langka) >< abundant (melimpah)."]),
        pg("Direct to Indirect: Budi said, \"I am busy now.\" → Budi said that he ____ busy ____.", "was / then", ["is / now", "were / tomorrow", "am / yesterday"], ["Pergeseran waktu lampau: am→was, now→then."]),
        pg("Choose the correct spelling of the English word for 'lingkungan':", "environment", ["enviroment", "environtment", "environmant"], ["Ejaan baku: e-n-v-i-r-o-n-m-e-n-t."]),
        pg("Read a notice: \"Switch off monitors when not in use.\" Who should follow this?", "Anyone using the computers in the room", ["Only bus drivers", "Only swimmers", "Only cooks"], ["Instruksi hemat listrik."]),
        pg("Choose the gerund as subject: \"____ regularly improves memory and focus.\"", "Reading", ["Read", "To reads", "Reads"], ["Verb-ing berfungsi sebagai kata benda subjek."]),
        pg("Complete: \"We should avoid ____ plastic straws.\"", "using", ["use", "to use", "used"], ["'Avoid' selalu diikuti V-ing."]),
        pg("Complete: \"They promised ____ back before sunset.\"", "to come", ["coming", "come", "came"], ["'Promise' diikuti to-infinitive."]),
        pg("A synonym for 'exhausted' is ....", "extremely tired", ["very energetic", "surprised", "angry"], ["Adjektiva ekstrem."]),
        pg("Which word is the correct noun form of 'decide'?", "decision", ["decidingness", "decisive", "decideful"], ["Verb 'decide' → noun 'decision'."]),
        pg("Which word is the correct noun form of 'protect'?", "protection", ["protective", "protectorly", "protested"], ["protect → protection."]),
        pg("Choose the best transition: \"He forgot his umbrella; ____, he got completely wet.\"", "therefore", ["however", "moreover", "similarly"], ["Menunjukkan hasil/akibat."]),
        pg("Notice: \"Entry strictly authorized personnel only.\" This means ....", "Ordinary visitors are not allowed inside.", ["Everyone can walk in freely.", "Tickets are half price.", "Open 24 hours for shoppers."], ["Area terbatas."]),
        pg("What moral does 'The Tortoise and the Hare' highlight?", "Slow and steady effort beats overconfidence.", ["Fast runners always win.", "Never race friends.", "Sleep during contests."], ["Amanat fabel klasik."]),
    ]))

    # --- KELAS 9 STS (25 soal) ---
    packs.append(pack("STS", 9, 75, "Separuh awal Semester 1 SMP kelas 9: Report text, Passive Voice, Future tenses, and hopes/congratulations.", [
        pg("The main distinction between a Descriptive text and a Report text is ....", "Descriptive covers one specific item; Report covers general factual classes of things", ["Report is fictional", "Descriptive uses only Past Tense", "Report has fairy-tale characters"], ["Report menyajikan fakta umum ilmiah."]),
        pg("The generic structure of a Report text consists of ....", "General Classification and Description", ["Orientation and Complication", "Goal and Steps", "Issue and Recommendation"], ["Klasifikasi umum → rincian sifat/perilaku."]),
        pg("Passive (Present Continuous): \"The broken computers ____ by the technician right now.\"", "are being repaired", ["are repairing", "were repaired", "have repaired"], ["is/am/are + being + V3."]),
        pg("Passive (Present Perfect): \"Three solar panels ____ on the roof already.\"", "have been installed", ["have installed", "were install", "are installing"], ["have/has + been + V3."]),
        pg("Passive (Modal): \"Plastic bottles ____ into new fibers.\"", "can be recycled", ["can recycle", "can recycled", "could recycling"], ["modal + be + V3."]),
        pg("Active to Passive: \"Rina wrote the poem.\" →", "The poem was written by Rina.", ["The poem wrote Rina.", "The poem is written by Rina.", "The poem was wrote by Rina."], ["Lampau + V3 (written)."]),
        pg("Choose the right form: \"By next June, I ____ my junior high school.\"", "will have graduated", ["graduated", "am graduating yesterday", "graduate"], ["Future Perfect untuk tindakan selesai sebelum titik waktu masa depan."]),
        pg("Expressing hope: \"I ____ you recover quickly and return to class.\"", "hope", ["wish you broke", "refuse", "prevent"], ["'Hope' untuk harapan realistis masa depan."]),
        pg("Complimenting: \"____ impressive science model you built!\"", "What an", ["How a", "What a", "How an"], ["What + a/an + adj + countable noun! ('impressive' diawali bunyi vokal → 'an')."]),
        pg("Complimenting with 'How': \"____ neatly she arranged the exhibition booth!\"", "How", ["What", "Who", "Where"], ["How + adj/adv + S + V!"]),
        pg("Purpose conjunction: \"He wears gloves ____ protect his hands from acid.\"", "in order to", ["in order that", "so that he", "because"], ["'in order to' diikuti Verb-1."]),
        pg("Purpose conjunction: \"He turned on the lamp ____ he could read clearly.\"", "so that", ["in order to", "despite", "unless"], ["'so that' diikuti klausa S + modal/V."]),
        pg("Agreement/Disagreement with 'so/neither': \"I haven't visited Medan.\" — \"____\"", "Neither have I.", ["So have I.", "Neither did I.", "I haven't too."], ["Negatif Present Perfect direspons 'Neither have I.'."]),
        pg("Label reading: \"Keep refrigerated after opening. Consume within 3 days.\" What must you do after opening?", "Put it in the fridge and finish it within three days.", ["Leave it outside under the sun.", "Freeze it for 3 years.", "Drink it after one month."], ["Instruksi penyimpanan label produk."]),
        pg("In food nutrition labels, 'Serving Size' shows ....", "the standard portion for which the listed calories and nutrients apply", ["the factory phone number", "the expiration date", "the price per box"], ["Membaca label pangan secara cermat."]),
        pg("Which word is closest in meaning to 'beneficial'?", "helpful / advantageous", ["harmful", "useless", "toxic"], ["Beneficial = bermanfaat."]),
        pg("Which word is opposite in meaning to 'temporary'?", "permanent", ["brief", "short-lived", "momentary"], ["Temporary >< permanent."]),
        pg("Choose the right verb: \"The news about the scholarship ____ very exciting.\"", "is", ["are", "were", "have"], ["'News' selalu singular (tak terhitung)."]),
        pg("Choose the right verb: \"Mathematics ____ my favorite subject since grade 7.\"", "has been", ["have been", "were", "are"], ["Nama mata pelajaran berakhiran -s tetap tunggal."]),
        pg("Conditional Type 1: \"Unless you leave now, you ____ the last bus.\"", "will miss", ["would miss", "missed", "have missed"], ["'Unless' = 'if not'."]),
        pg("Choose the correct spelling of the English word for 'akomodasi/penginapan':", "accommodation", ["accomodation", "acommodation", "acomodation"], ["Ejaan baku memakai dua huruf c dan dua huruf m."]),
        pg("Report text: \"Mangroves filter salt through their roots and stabilize shorelines.\" What verb tense is used?", "Simple Present Tense", ["Simple Past Tense", "Past Perfect Tense", "Future Tense"], ["Menyatakan fakta umum ilmiah."]),
        pg("Choose the right noun form of 'responsible':", "responsibility", ["responsibleness", "responsibly", "response"], ["Adjective → abstract noun."]),
        pg("Read: \"Expire date: 12/2027. Shake well before use.\" This label is most likely found on a ....", "bottle of liquid medicine or juice", ["wooden desk", "bicycle tire", "notebook"], ["Ciri label minuman/obat cair."]),
        pg("Choose the right tag: \"Let's protect our rivers, ____?\"", "shall we", ["will you", "don't we", "can't we"], ["Kalimat 'Let's ...' berpasangan dengan tag 'shall we?'."]),
    ]))

    # --- KELAS 9 SAS (30 soal) ---
    packs.append(pack("SAS", 9, 90, "Satu semester penuh SMP kelas 9: conditionals 0–2, advertisement analysis, indirect speech, and critical reading.", [
        pg("Second Conditional (hypothetical): \"If I ____ a bird, I would fly over the archipelago.\"", "were", ["am", "will be", "have been"], ["If + Past (were), S + would + V1."]),
        pg("Second Conditional: \"If she had more time, she ____ learn Japanese.\"", "would", ["will", "shall", "can yesterday"], ["Pengandaian tak nyata saat ini."]),
        pg("Zero Conditional (scientific fact): \"If you heat ice above 0 °C, it ____.\"", "melts", ["melted", "would melt", "is melt"], ["If + Present, Present."]),
        pg("Reported Speech: \"Do you like jazz?\" Tom asked. → Tom asked me ____ jazz.", "if I liked", ["if I like", "do I like", "that I like"], ["Yes/No question berubah pakai 'if/whether' + lampau."]),
        pg("Reported Speech (Command): \"Close the window!\" said the teacher. → The teacher told us ____ the window.", "to close", ["close", "closing", "closed"], ["Perintah → told + O + to + V1."]),
        pg("Reported Speech (Negative Command): \"Don't touch the wire!\" → He warned me ____ the wire.", "not to touch", ["to not touching", "don't touch", "not touched"], ["Larangan → warned + O + not to + V1."]),
        pg("Advertisement analysis: \"Save up to 50% on eco-bottles this weekend only!\" What technique is used?", "Urgency and discount offer", ["Scientific proof", "Historical storytelling", "Warning notice"], ["'This weekend only' menciptakan urgensi."]),
        pg("Critical reading: Which statement is a FACT rather than an advertisement claim?", "The bottle holds 750 mL of water and is made of stainless steel.", ["This is the coolest bottle on Planet Earth!", "Everyone will admire you instantly!", "Buying it guarantees happiness."], ["Ukuran & bahan dapat diverifikasi objektif."]),
        pg("Choose the correct causative form: \"I had my bicycle ____ yesterday.\"", "repaired", ["repair", "repairing", "repairs"], ["have + object + V3 (makna pasif)."]),
        pg("Choose the correct form: \"She made her brother ____ his room.\"", "tidy", ["to tidy", "tidied", "tidying"], ["make + person + bare infinitive (V1)."]),
        pg("Connector of concession: \"Even ____ the task was tough, the team stayed calm.\"", "though", ["if not", "because", "so"], ["Even though + klausa."]),
        pg("Which word fits: \"____ of studying late, he slept early and stayed fresh.\"", "Instead", ["Because", "Despite", "Although"], ["'Instead of' = daripada/alih-alih."]),
        pg("Choose the right idiom: \"Once in a blue moon\" means ....", "very rarely", ["every single day", "during full moons only", "very quickly"], ["Idiom frekuensi rendah."]),
        pg("Choose the right idiom: \"Break a leg!\" said before a stage play means ....", "Good luck!", ["Fall down!", "Run away!", "Stop playing!"], ["Ucapan semangat teater."]),
        pg("Synonym of 'sustainable' in environmental texts:", "eco-friendly and long-lasting", ["harmful", "temporary", "wasteful"], ["Keberlanjutan sumber daya."]),
        pg("Antonym of 'transparent' (both literal and figurative):", "opaque / secretive", ["clear", "honest", "open"], ["Opaque = tidak tembus cahaya/tidak terbuka."]),
        pg("Choose the right verb: \"Not only the teacher but also the students ____ excited.\"", "are", ["is", "was", "has"], ["Kata kerja mengikuti subjek terdekat ('students')."]),
        pg("Choose the right verb: \"Either the cats or the dog ____ the milk.\"", "drinks", ["drink", "are drink", "drinking"], ["Mengikuti subjek terdekat ('the dog' = tunggal)."]),
        pg("Word formation: \"Her ____ during the debate impressed the judges.\" (confident → noun)", "confidence", ["confidently", "confide", "confiding"], ["Suffix -ence membentuk kata benda."]),
        pg("Word formation: \"We must act ____ when sharing information online.\" (responsible → adverb)", "responsibly", ["responsibility", "responsible", "response"], ["Menerangkan verb 'act'."]),
        pg("Parallel structure: \"He likes swimming, cycling, and ____.\"", "jogging", ["to jog", "jog", "jogged"], ["Seluruh daftar harus seragam bentuk gerund."]),
        pg("Identify the tone of a song lyric praising friendship during tough times:", "warm and supportive", ["sarcastic and bitter", "angry and hostile", "fearful"], ["Memahami nuansa teks."]),
        pg("Choose the correct preposition: \"He is interested ____ renewable energy.\"", "in", ["on", "at", "with"], ["Kolokasi baku: interested in."]),
        pg("Choose the correct preposition: \"She is good ____ solving logic puzzles.\"", "at", ["in", "on", "of"], ["Kolokasi baku: good at."]),
        pg("Choose the correct preposition: \"The museum is famous ____ its ancient fossils.\"", "for", ["at", "to", "with"], ["Kolokasi baku: famous for."]),
        pg("Choose the correct preposition: \"We are proud ____ our cultural heritage.\"", "of", ["at", "in", "by"], ["Kolokasi baku: proud of."]),
        pg("Choose the sentence free from dangling modifier:", "Walking to school, I saw a colorful rainbow.", ["Walking to school, a colorful rainbow appeared to my eyes.", "Broken yesterday, Rina fixed the phone.", "Having finished dinner, the dishes ran away."], ["Subjek utama 'I' adalah pelaku yang berjalan."]),
        pg("Which word best completes: \"The storm was severe; ____, all flights were delayed.\"", "consequently", ["otherwise", "similarly", "meanwhile"], ["Menunjukkan konsekuensi logis."]),
        pg("Notice: \"Beware of fake links. Never share your OTP code.\" What is its function?", "To protect users from online phishing scams", ["To teach people how to code games", "To advertise smartphones", "To invite friends to chat"], ["Literasi keamanan siber."]),
        pg("Choose the best closing for a formal email to a teacher:", "Sincerely yours,", ["Later dude,", "See ya soon lol,", "Bye forever,"], ["Bahasa surat elektronik resmi."]),
    ]))

    return packs
