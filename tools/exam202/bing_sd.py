# -*- coding: utf-8 -*-
"""Bahasa Inggris STS & SAS SD Kelas 3–6 (8 paket: 230 soal unik, EYD V pada pembahasan)."""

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
    # --- KELAS 3 STS (25 soal) ---
    packs.append(pack("STS", 3, 60, "Separuh awal Semester 1 kelas 3: greetings, classroom objects, colors, numbers, food, and pronouns.", [
        pg("A: \"Good afternoon, Ms. Dini.\" B: \"____, Budi.\"", "Good afternoon", ["Good night", "Good bye", "Thank you"], ["Balasan sapaan siang adalah 'Good afternoon'."]),
        pg("The English word for 'penggaris' is ....", "ruler", ["eraser", "pencil", "sharpener"], ["Ruler = penggaris; eraser = penghapus."]),
        pg("Rani: \"How are you today?\" Sinta: \"____\"", "I am fine, thank you.", ["My name is Sinta.", "I am nine years old.", "I live in Surabaya."], ["Menjawab kabar kondisi diri."]),
        pg("Twelve plus seven equals ....", "nineteen", ["eighteen", "seventeen", "twenty"], ["12 + 7 = 19 (nineteen)."]),
        pg("What color is a ripe banana?", "Yellow", ["Blue", "Purple", "Black"], ["Pisang matang berwarna kuning (yellow)."]),
        pg("Choose the right pronoun: \"____ is my brother. His name is Andi.\"", "He", ["She", "It", "They"], ["'He' digunakan untuk laki-laki tunggal."]),
        pg("Choose the right pronoun: \"____ are my classmates.\"", "They", ["He", "She", "I"], ["'They' dipakai dengan 'are' untuk orang jamak."]),
        pg("\"Look! There ____ three cats under the chair.\"", "are", ["is", "am", "be"], ["Subjek jamak 'three cats' menggunakan 'are'."]),
        pg("Where do you borrow books at school?", "Library", ["Canteen", "Parking lot", "Bathroom"], ["Library = perpustakaan."]),
        pg("The opposite of 'big' is ....", "small", ["tall", "long", "heavy"], ["Big >< small."]),
        pg("What is the English phrase for 'selamat malam sebelum tidur'?", "Good night", ["Good morning", "Good afternoon", "See you morning"], ["'Good night' diucapkan saat berpisah/hendak tidur malam."]),
        pg("My mother cooks food in the ....", "kitchen", ["bedroom", "garage", "garden"], ["Kitchen = dapur."]),
        pg("How many days are there in one week?", "Seven", ["Five", "Six", "Eight"], ["Ada 7 hari dalam seminggu."]),
        pg("The day after Tuesday is ....", "Wednesday", ["Monday", "Thursday", "Sunday"], ["Tuesday (Selasa) → Wednesday (Rabu)."]),
        pg("The day before Saturday is ....", "Friday", ["Thursday", "Sunday", "Monday"], ["Friday (Jumat) → Saturday (Sabtu)."]),
        pg("Doni drinks a glass of ____ every morning before school.", "milk", ["chair", "shoe", "paper"], ["Milk = susu."]),
        pg("Choose the right article: \"That is ____ elephant.\"", "an", ["a", "two", "are"], ["'Elephant' diawali bunyi vokal, gunakan 'an'."]),
        pg("Choose the right article: \"I have ____ blue bag.\"", "a", ["an", "am", "are"], ["'Blue' diawali bunyi konsonan, gunakan 'a'."]),
        pg("What is the meaning of \"Open your book, please\"?", "Tolong buka bukumu", ["Tolong tutup pintunya", "Silakan berdiri", "Tolong duduk"], ["Open = buka; book = buku."]),
        pg("This tall yellow animal with brown spots eats leaves high in trees. Which animal is it?", "Giraffe", ["Rabbit", "Turtle", "Duck"], ["Giraffe = jerapah."]),
        pg("The English word for 'lima belas' is ....", "fifteen", ["fifty", "fourteen", "five"], ["15 = fifteen; 50 = fifty."]),
        pg("Lisa: \"Thank you for your help.\" Edo: \"____\"", "You are welcome.", ["I am sorry.", "Good morning.", "Nice to eat."], ["Balasan sopan ucapan terima kasih."]),
        pg("We use our ____ to hear music.", "ears", ["eyes", "nose", "hands"], ["Ears = telinga."]),
        pg("We write on the whiteboard using a ....", "marker", ["spoon", "pillow", "comb"], ["Marker = spidol."]),
        pg("Choose the correct sentence:", "She likes apples.", ["She like apples.", "She liking apples.", "She are like apples."], ["Subjek 'She' + Verb-s pada Simple Present."]),
    ]))

    # --- KELAS 3 SAS (25 soal) ---
    packs.append(pack("SAS", 3, 75, "Satu semester penuh kelas 3: rooms, family, weather, clothes, preposition, and short reading.", [
        pg("My father's brother is my ....", "uncle", ["aunt", "cousin", "grandfather"], ["Uncle = paman."]),
        pg("My mother's sister is my ....", "aunt", ["uncle", "niece", "brother"], ["Aunt = bibi/tante."]),
        pg("When it is raining outside, we should carry an ....", "umbrella", ["ice cream", "envelope", "eraser"], ["Umbrella = payung."]),
        pg("The opposite of 'hot' is ....", "cold", ["warm", "sunny", "fast"], ["Hot (panas) >< cold (dingin)."]),
        pg("The cat is sleeping ____ the box. (di dalam)", "in", ["on", "under", "between"], ["In = di dalam."]),
        pg("The lamp hangs ____ the ceiling. (di atas/permukaan atas)", "above", ["under", "behind", "next"], ["Above = di atas tanpa menempel; on = menempel."]),
        pg("Beni wears a ____ on his head when the sun is bright.", "hat", ["sock", "belt", "shoe"], ["Hat = topi."]),
        pg("Which month comes right after October?", "November", ["September", "December", "August"], ["Urutan bulan: October → November."]),
        pg("Independence Day in Indonesia is celebrated in ....", "August", ["July", "June", "January"], ["17 Agustus = August."]),
        pg("Read: \"Maya has two rabbits. They are white and love carrots.\" What do the rabbits love?", "Carrots", ["Fish", "Meat", "Bread"], ["Tersurat pada teks: love carrots."]),
        pg("What time is '07.00' in English?", "It is seven o'clock.", ["It is half past seven.", "It is seven ten.", "It is six o'clock."], ["Tepat pukul tujuh = seven o'clock."]),
        pg("A place where doctors and nurses help sick people is a ....", "hospital", ["bakery", "museum", "cinema"], ["Hospital = rumah sakit."]),
        pg("Choose the correct spelling for 'lima puluh':", "fifty", ["fivety", "fifteen", "fiftie"], ["50 = fifty."]),
        pg("They ____ football in the yard every Sunday.", "play", ["plays", "playing", "is play"], ["Subjek 'They' memakai Verb-1 tanpa -s."]),
        pg("Tom ____ not like spicy noodles.", "does", ["do", "is", "are"], ["Negatif Simple Present untuk He/She/It memakai 'does not'."]),
        pg("We keep fresh vegetables cold inside the ....", "refrigerator", ["wardrobe", "bookshelf", "oven"], ["Refrigerator/fridge = kulkas."]),
        pg("The English word for 'sepatu' is ....", "shoes", ["shirt", "skirt", "pants"], ["Shoes = sepatu."]),
        pg("A bird uses its ____ to fly in the sky.", "wings", ["fins", "tails", "teeth"], ["Wings = sayap."]),
        pg("A fish swims in the pond using its ....", "fins", ["wings", "ears", "fingers"], ["Fins = sirip."]),
        pg("What is the Indonesian meaning of 'Excuse me, may I go to the toilet?'", "Permisi, bolehkah saya pergi ke toilet?", ["Selamat tinggal teman", "Saya mau makan siang", "Tutup bukumu sekarang"], ["Kalimat izin sopan di kelas."]),
        pg("The opposite of 'clean' is ....", "dirty", ["tidy", "bright", "soft"], ["Clean >< dirty."]),
        pg("How many months are there in a year?", "Twelve", ["Ten", "Eleven", "Seven"], ["Ada 12 bulan dalam setahun."]),
        pg("Rearrange: 'is – name – My – Dara'.", "My name is Dara.", ["Name my is Dara.", "Is Dara my name.", "Dara name my is."], ["Kalimat perkenalan standar."]),
        pg("Which vehicle travels on railway tracks?", "Train", ["Ship", "Airplane", "Bicycle"], ["Train = kereta api."]),
        pg("A: \"Whose pencil is this?\" B: \"It is ____ pencil.\" (milikku)", "my", ["I", "me", "mine"], ["Possessive adjective sebelum kata benda adalah 'my'."]),
    ]))

    # --- KELAS 4 STS (25 soal) ---
    packs.append(pack("STS", 4, 60, "Separuh awal Semester 1 kelas 4: Present Continuous, time, numbers to 100, and daily activities.", [
        pg("Look! The children ____ in the classroom right now.", "are reading", ["reads", "read", "is reading"], ["Present Continuous (right now): are + V-ing."]),
        pg("Rina ____ her bicycle to the park at the moment.", "is riding", ["rides", "ride", "are riding"], ["Tunggal 'Rina' + is + riding."]),
        pg("What is '08.30' in English?", "Half past eight", ["Quarter past eight", "Eight o'clock", "Half past nine"], ["30 menit lewat pukul 8."]),
        pg("What is '09.15' in English?", "A quarter past nine", ["A quarter to nine", "Half past nine", "Nine fifty"], ["15 menit lewat pukul 9."]),
        pg("What is '09.45' in English?", "A quarter to ten", ["A quarter past ten", "Half past nine", "Ten fifteen"], ["15 menit menuju pukul 10."]),
        pg("Forty-five plus thirty equals ....", "seventy-five", ["sixty-five", "eighty-five", "fifty-five"], ["45 + 30 = 75."]),
        pg("One hundred minus twenty-eight equals ....", "seventy-two", ["sixty-two", "eighty-two", "seventy-eight"], ["100 − 28 = 72."]),
        pg("I usually ____ breakfast at 06.30 a.m.", "have", ["has", "having", "am have"], ["Subjek 'I' + Verb-1 'have'."]),
        pg("Fajar always ____ his teeth before sleeping.", "brushes", ["brush", "brushing", "is brush"], ["Kebiasaan rutin subjek tunggal 'Fajar' → brushes."]),
        pg("Which word is a verb (kata kerja)?", "Jump", ["Table", "Green", "Happy"], ["Jump = melompat."]),
        pg("Which word is an adjective (kata sifat)?", "Clever", ["Swim", "Chair", "Morning"], ["Clever = pintar."]),
        pg("Choose the right preposition: \"My birthday is ____ May.\"", "in", ["on", "at", "to"], ["Nama bulan tanpa tanggal memakai 'in'."]),
        pg("Choose the right preposition: \"The match starts ____ 04.00 p.m.\"", "at", ["in", "on", "under"], ["Jam spesifik memakai 'at'."]),
        pg("Choose the right preposition: \"We have English class ____ Monday.\"", "on", ["at", "in", "by"], ["Nama hari memakai 'on'."]),
        pg("In a ____, you can buy bread, cakes, and cookies.", "bakery", ["pharmacy", "post office", "library"], ["Bakery = toko roti."]),
        pg("People buy medicine at a ....", "pharmacy", ["stadium", "market stall of shoes", "bakery"], ["Pharmacy = apotek."]),
        pg("The ball is ____ the two boxes. (di antara)", "between", ["behind", "in front of", "above"], ["Between = di antara dua benda."]),
        pg("The teacher stands ____ the class. (di depan)", "in front of", ["under", "inside", "between"], ["In front of = di depan."]),
        pg("Which one is the plural form of 'child'?", "children", ["childs", "childes", "childrens"], ["Jamak tak beraturan: child → children."]),
        pg("Which one is the plural form of 'tooth'?", "teeth", ["tooths", "toothes", "teeths"], ["Jamak tak beraturan: tooth → teeth."]),
        pg("A: \"____ do you go to school?\" B: \"By bicycle.\"", "How", ["Where", "Who", "When"], ["'How' menanyakan cara/transportasi."]),
        pg("A: \"____ is your favorite fruit?\" B: \"Mango.\"", "What", ["Who", "Where", "Why"], ["'What' menanyakan benda/pilihan."]),
        pg("Rearrange: 'is – She – soup – cooking – warm'.", "She is cooking warm soup.", ["Cooking warm soup is she.", "She cooking is warm soup.", "Warm soup she is cooking."], ["S + be + V-ing + O."]),
        pg("The opposite of 'expensive' is ....", "cheap", ["high", "heavy", "old"], ["Expensive (mahal) >< cheap (murah)."]),
        pg("A: \"Can a penguin fly?\" B: \"____\"", "No, it can't.", ["Yes, it can.", "Yes, it does.", "No, I don't."], ["Penguin berenang, tidak terbang."]),
    ]))

    # --- KELAS 4 SAS (35 soal) ---
    sas4 = [
        pg("Comparatives: \"An elephant is ____ than a goat.\"", "bigger", ["big", "biggest", "more big"], ["Satu suku kata berpola CVC menggandakan konsonan: bigger."]),
        pg("Comparatives: \"Math is ____ interesting than copying text.\"", "more", ["most", "er", "very"], ["Kata sifat panjang (≥3 suku kata) memakai 'more ... than'."]),
        pg("Superlatives: \"Mount Everest is the ____ mountain in the world.\"", "highest", ["high", "higher", "most high"], ["'The' + adj-est."]),
        pg("There is a bowl of hot ____ on the dining table.", "soup", ["pen", "pillow", "brick"], ["Soup = sup."]),
        pg("She wants to buy a ____ of water because she is thirsty.", "bottle", ["slice", "pair", "sheet"], ["A bottle of water = sebotol air."]),
        pg("My father cut a ____ of bread for my sandwich.", "slice", ["glass", "bar", "cup"], ["A slice of bread = seiris roti."]),
        pg("Would you like a ____ of tea?", "cup", ["pair", "kilo", "bunch"], ["A cup of tea = secangkir teh."]),
        pg("Yesterday I ____ my grandmother in Malang.", "visited", ["visit", "visiting", "visits"], ["Past simple ('Yesterday'): V2 'visited'."]),
        pg("They ____ football two days ago.", "played", ["play", "plays", "playing"], ["'Two days ago' = Simple Past."]),
        pg("We ____ to Bali last holiday. (go → V2)", "went", ["goed", "goes", "going"], ["Irregular verb: go → went."]),
        pg("She ____ a sweet mango yesterday morning. (eat → V2)", "ate", ["eated", "eats", "eating"], ["Irregular verb: eat → ate."]),
        pg("My brother ____ his bike last week. (buy → V2)", "bought", ["buyed", "buys", "buying"], ["Irregular verb: buy → bought."]),
        pg("What is the negative form of \"He played chess\"?", "He did not play chess.", ["He did not played chess.", "He does not play chess.", "He not played chess."], ["Setelah 'did not', kata kerja kembali ke V1."]),
        pg("Where is the post office? \"Go straight, then ____ left at the corner.\"", "turn", ["jump", "sleep", "eat"], ["Petunjuk arah: turn left = belok kiri."]),
        pg("Read: \"Turn right after the bank. The school is next to the park.\" Where is the school?", "Next to the park", ["Behind the hospital", "Inside the bank", "Far from the road"], ["Tersurat pada teks."]),
        pg("If you have a toothache, you should visit a ....", "dentist", ["pilot", "chef", "farmer"], ["Dentist = dokter gigi."]),
        pg("A person who flies an airplane is a ....", "pilot", ["driver", "sailor", "baker"], ["Pilot menerbangkan pesawat."]),
        pg("A person who cooks delicious meals in a restaurant is a ....", "chef", ["teacher", "nurse", "carpenter"], ["Chef = koki."]),
        pg("Choose the right question word: \"____ are you crying?\" \"Because I lost my key.\"", "Why", ["Who", "How", "Where"], ["Jawaban 'Because' berpasangan dengan 'Why'."]),
        pg("How much ____ the shoes cost?", "do", ["does", "is", "has"], ["'Shoes' jamak → 'do'."]),
        pg("This ruler is 30 cm long. That ruler is 15 cm long. So this ruler is ____ than that ruler.", "longer", ["shorter", "older", "smaller"], ["30 > 15 → longer."]),
        pg("The students ____ silent when the teacher reads a story.", "keep", ["keeps", "keeping", "is keep"], ["Subjek jamak → Verb-1."]),
        pg("What does \"Keep the classroom clean!\" mean?", "Jagalah kebersihan kelas!", ["Buka jendela kelas!", "Bawa sapu ke rumah!", "Jangan masuk kelas!"], ["Keep clean = jaga tetap bersih."]),
        pg("Which word does NOT belong to the group of fruits?", "Carrot", ["Apple", "Orange", "Grape"], ["Carrot (wortel) adalah sayuran."]),
        pg("Which word does NOT belong to the group of school supplies?", "Pillow", ["Eraser", "Notebook", "Pencil case"], ["Pillow (bantal) bukan alat tulis."]),
        pg("I have ____ books in my backpack. (banyak — countable)", "many", ["much", "little", "a bit"], ["Countable plural memakai 'many'."]),
        pg("She didn't drink ____ water today. (banyak — uncountable)", "much", ["many", "few", "several"], ["Uncountable ('water') memakai 'much'."]),
        pg("The weather is very windy. Let's fly a ____ in the field!", "kite", ["book", "plate", "lamp"], ["Kite = layang-layang."]),
        pg("We can see stars and the moon clearly at ....", "night", ["noon", "breakfast", "sunrise"], ["Night = malam hari."]),
        pg("Budi wakes up at 05.00, takes a bath, and puts on his school ....", "uniform", ["pajamas", "swimsuit", "coat"], ["Uniform = seragam."]),
        pg("She is tall, slim, and has ____ curly hair.", "long", ["loud", "sweet", "fast"], ["Kata sifat yang tepat untuk rambut."]),
        pg("What is the past form of 'is'?", "was", ["were", "are", "be"], ["is/am → was; are → were."]),
        pg("What is the past form of 'are'?", "were", ["was", "is", "am"], ["Subjek jamak pada masa lampau memakai 'were'."]),
        pg("A: \"Let's clean the blackboard!\" B: \"____\"", "Good idea!", ["No, yesterday.", "I am ten.", "At school."], ["Respons menerima ajakan."]),
        pg("Read: \"Tina bought 3 apples for Rp15.000.\" How much is one apple?", "Rp5.000", ["Rp3.000", "Rp4.500", "Rp15.000"], ["15.000 ÷ 3 = Rp5.000."]),
    ]
    packs.append(pack("SAS", 4, 90, "Satu semester penuh kelas 4: comparative/superlative, past simple, quantities, directions, and professions.", sas4))

    # --- KELAS 5 STS (25 soal) ---
    packs.append(pack("STS", 5, 75, "Separuh awal Semester 1 kelas 5: tastes/textures, prices, health advice, quantifiers, and daily routines.", [
        pg("The taste of lime and green mango is ....", "sour", ["sweet", "salty", "spicy"], ["Sour = asam."]),
        pg("Chili peppers taste very ....", "spicy", ["sour", "sweet", "bitter"], ["Spicy = pedas."]),
        pg("Black coffee without sugar tastes ....", "bitter", ["salty", "sour", "creamy"], ["Bitter = pahit."]),
        pg("Sea water tastes ....", "salty", ["sweet", "spicy", "bland"], ["Salty = asin."]),
        pg("Read: \"A plate of fried rice is Rp18.000. A glass of iced tea is Rp5.000.\" How much for two plates of fried rice and one iced tea?", "Rp41.000", ["Rp36.000", "Rp23.000", "Rp46.000"], ["2 × 18.000 + 5.000 = Rp41.000."]),
        pg("He has a fever. He ____ take a rest and drink lots of water.", "should", ["shouldn't", "must not", "cannot"], ["'Should' memberi saran kesehatan."]),
        pg("You ____ cross the street when the traffic light is red.", "must not", ["should", "may", "can"], ["Larangan demi keselamatan."]),
        pg("There is ____ sugar in the jar; we need to buy more.", "a little", ["a few", "many", "several"], ["'Sugar' uncountable → 'a little'."]),
        pg("There are ____ oranges left in the basket.", "a few", ["a little", "much", "less"], ["'Oranges' countable plural → 'a few'."]),
        pg("How ____ is that blue jacket? It is Rp120.000.", "much", ["many", "long", "tall"], ["Menanyakan harga memakai 'How much'."]),
        pg("My sister is wearing a red ____ and white trousers.", "blouse", ["sock", "helmet", "boots"], ["Blouse = blus/kemeja."]),
        pg("The phrase 'a bar of soap' means ....", "sebatang sabun", ["sebotol sampo", "sepasang handuk", "segelas air"], ["Bar = batangan."]),
        pg("The phrase 'a loaf of bread' means ....", "sepotong besar/sebuah roti tawar utuh", ["sebotol susu", "sekantong gula", "sebutir telur"], ["Unit hitung roti tawar utuh."]),
        pg("Which adverb means 'sering'?", "often", ["never", "rarely", "seldom"], ["Always (selalu) > often (sering) > sometimes > rarely > never."]),
        pg("Which adverb means 'tidak pernah'?", "never", ["usually", "often", "always"], ["0% frekuensi."]),
        pg("He ____ gets up late because he sets an alarm at 05.00.", "never", ["always", "usually", "often"], ["Logika kalimat dengan alarm pukul 05.00."]),
        pg("Choose the right tag question: \"She is your cousin, ____?\"", "isn't she", ["is she", "doesn't she", "wasn't she"], ["Pernyataan positif + be → negatif 'isn't she'."]),
        pg("We use a ____ to check our body temperature when sick.", "thermometer", ["compass", "ruler", "stethoscope"], ["Thermometer mengukur suhu."]),
        pg("The opposite of 'noisy' is ....", "quiet", ["crowded", "loud", "bright"], ["Noisy (bising) >< quiet (tenang)."]),
        pg("Dika ____ already finished his homework.", "has", ["have", "is", "are"], ["Present Perfect untuk subjek tunggal 'Dika': has + V3."]),
        pg("I ____ seen that movie twice.", "have", ["has", "am", "was"], ["Subjek 'I' + have + V3."]),
        pg("What is the English notice for 'Dilarang Berlari'?", "Do not run!", ["Please run fast!", "Keep running!", "Don't walk!"], ["Kalimat larangan = Do not + V1."]),
        pg("Notice: \"Keep off the grass!\" What must visitors do?", "Stay on the walkway and do not step on the grass.", ["Sit on the grass.", "Water the grass.", "Cut the grass."], ["Keep off = jangan menginjak."]),
        pg("The bakery is ____ the bookstore and the bank.", "between", ["on", "into", "at"], ["Di antara dua tempat."]),
        pg("Could you please ____ the window? It is hot here.", "open", ["opening", "opened", "opens"], ["Setelah 'could please' pakai Verb-1."]),
    ]))

    # --- KELAS 5 SAS (35 soal) ---
    sas5 = [
        pg("Future (be going to): \"Look at those dark clouds! It ____ rain soon.\"", "is going to", ["are going to", "go to", "went to"], ["Prediksi berbasis bukti nyata memakai 'is going to'."]),
        pg("Simple Future: \"I think our team ____ win the competition next week.\"", "will", ["did", "was", "have"], ["'Next week' + opini memakai 'will'."]),
        pg("Choose the correct possessive pronoun: \"This bag belongs to Rani. It is ____.\"", "hers", ["her", "she", "his"], ["Pronoun mandiri tanpa kata benda sesudahnya: hers."]),
        pg("Choose the correct possessive pronoun: \"Those bikes belong to us. They are ____.\"", "ours", ["our", "us", "we"], ["Ours = milik kami."]),
        pg("We should turn ____ the tap while brushing our teeth to save water.", "off", ["on", "up", "in"], ["Turn off = mematikan."]),
        pg("Please turn ____ the lights before reading in a dark room.", "on", ["off", "away", "down"], ["Turn on = menyalakan."]),
        pg("A tiger is ____ dangerous than a cat.", "more", ["most", "much", "very"], ["Perbandingan dua benda pakai 'more ... than'."]),
        pg("Of all students in class, Nadia runs the ....", "fastest", ["fast", "faster", "more fast"], ["Superlatif 'the ...-est'."]),
        pg("Read: \"Dina will visit the zoo on Sunday at 09.00 a.m.\" What time is her visit?", "Nine in the morning", ["Nine at night", "Twelve at noon", "Ten in the morning"], ["a.m. = pagi hingga sebelum tengah hari."]),
        pg("Which word is the past tense (V2) of 'write'?", "wrote", ["written", "writed", "writes"], ["write → wrote → written."]),
        pg("Which word is the past tense (V2) of 'drink'?", "drank", ["drunk", "drinked", "drinks"], ["drink → drank → drunk."]),
        pg("Which word is the past tense (V2) of 'see'?", "saw", ["seen", "seed", "sees"], ["see → saw → seen."]),
        pg("He ____ an interesting book at the library yesterday.", "found", ["find", "finds", "finding"], ["find → found (V2)."]),
        pg("My aunt made a birthday cake for ____ yesterday.", "me", ["I", "my", "mine"], ["Setelah preposisi 'for' gunakan object pronoun 'me'."]),
        pg("Ask politely for permission: \"____ I borrow your sharpener?\"", "May", ["Must", "Will not", "Did"], ["'May I...?' adalah ungkapan izin sopan."]),
        pg("Choose the synonym of 'happy':", "joyful", ["angry", "tired", "nervous"], ["Joyful = gembira."]),
        pg("Choose the antonym of 'polite':", "rude", ["kind", "friendly", "gentle"], ["Rude = kasar/tidak sopan."]),
        pg("Choose the synonym of 'tidy':", "neat", ["messy", "dirty", "broken"], ["Neat = rapi."]),
        pg("Notice: \"Silence please! Exam in progress.\" Where do you usually see this sign?", "Outside a test room or school hall", ["At a rock concert", "Inside a soccer field", "In a busy market"], ["Pengumuman ketenangan ujian."]),
        pg("She ____ very tired after running two kilometers.", "felt", ["feel", "feels", "feeling"], ["Lampau dari 'feel' adalah 'felt'."]),
        pg("Don't forget to bring your raincoat ____ it might rain later.", "because", ["but", "or", "so"], ["'Because' memberi alasan."]),
        pg("He studied hard, ____ he passed the test easily.", "so", ["because", "although", "but"], ["'So' menyatakan akibat."]),
        pg("I wanted to swim, ____ the pool was closed.", "but", ["and", "so", "because"], ["'But' menyatakan pertentangan."]),
        pg("What is the correct ordinal number for '3rd'?", "third", ["three", "threeth", "thirteenth"], ["1st first, 2nd second, 3rd third."]),
        pg("What is the correct ordinal number for '2nd'?", "second", ["two", "twoth", "twentieth"], ["Ordinal number kedua."]),
        pg("A giraffe is taller than a horse, so a horse is ____ than a giraffe.", "shorter", ["taller", "bigger", "longer"], ["Kebalikan taller = shorter."]),
        pg("If you want to send a letter by stamp, you go to the ....", "post office", ["hospital", "cinema", "bank"], ["Post office = kantor pos."]),
        pg("People watch movies on a big screen at the ....", "cinema", ["library", "bakery", "zoo"], ["Cinema = bioskop."]),
        pg("We should brush our teeth ____ a day.", "twice", ["once every week", "never", "one time a month"], ["Twice = dua kali."]),
        pg("Choose the correct sentence describing past action:", "They sang a folk song last night.", ["They sing a folk song last night.", "They singing last night.", "They are sing last night."], ["sing → sang (V2)."]),
        pg("Choose the correct negative sentence in Future Simple:", "She will not forget your birthday.", ["She will not forgets your birthday.", "She does not will forget.", "She no will forget."], ["will not + V1."]),
        pg("What does 'fragile' on a shipping box mean?", "Mudah pecah / hati-hati", ["Sangat berat", "Tahan air", "Dapat dimakan"], ["Peringatan paket kaca/pecah belah."]),
        pg("Complete the dialogue: \"Thank you for lending me the dictionary.\" — \"____\"", "No problem, anytime.", ["Never mind, I hate it.", "Go away.", "Yes, I am."], ["Respons ramah."]),
        pg("How many syllables are in the word 'banana'?", "3 (ba-na-na)", ["1", "2", "4"], ["ba-na-na."]),
        pg("Read: \"Bima always helps his mom sweep the floor after dinner.\" What word best describes Bima?", "Helpful", ["Lazy", "Selfish", "Noisy"], ["Helpful = suka menolong."]),
    ]
    packs.append(pack("SAS", 5, 90, "Satu semester penuh kelas 5: future tense, irregular verbs, possessive pronouns, conjunctions, and notices.", sas5))

    # --- KELAS 6 STS (25 soal) ---
    packs.append(pack("STS", 6, 75, "Separuh awal Semester 1 kelas 6: past narrative, comparisons, invitations, obligations, and short dialogues.", [
        pg("Choose the correct Past Continuous: \"At 8 p.m. last night, I ____ my project.\"", "was doing", ["am doing", "were doing", "do"], ["I + was + V-ing."]),
        pg("While my parents ____ TV, the doorbell rang.", "were watching", ["was watching", "watched", "are watching"], ["'My parents' jamak → were + V-ing."]),
        pg("Which invitation phrase is polite?", "Would you like to join my study group this Saturday?", ["Come to my house right now or else!", "You must attend!", "Study with me, hurry!"], ["Kalimat ajakan sopan."]),
        pg("Accepting an invitation: \"Sure, ____!\"", "I'd love to", ["I am busy", "I can't", "No way"], ["'I'd love to' menerima ajakan dengan antusias."]),
        pg("Refusing politely: \"I'm sorry, ____ I have a dentist appointment.\"", "but", ["and", "so", "because of"], ["Menyatakan penolakan santun dengan alasan."]),
        pg("What is the meaning of the notice \"Keep Your Distance\"?", "Jaga jarak aman", ["Tutup pintu rapat", "Beli tiket di sini", "Berlarilah cepat"], ["Notice ruang publik."]),
        pg("Which word is the correct comparative of 'good'?", "better", ["gooder", "more good", "best"], ["Irregular: good → better → best."]),
        pg("Which word is the correct superlative of 'bad'?", "worst", ["baddest", "worse", "more bad"], ["Irregular: bad → worse → worst."]),
        pg("If you want to borrow a friend's tablet politely, you say:", "Could I borrow your tablet for a moment, please?", ["Give me your tablet now!", "I take your tablet.", "Tablet is mine."], ["Permohonan sopan."]),
        pg("Read: \"Caution: Wet Floor.\" What might happen if you run there?", "You could slip and fall.", ["You could fly.", "You could freeze.", "You could disappear."], ["Peringatan lantai licin."]),
        pg("Choose the right reflexive pronoun: \"Lina made this origami boat by ____.\"", "herself", ["himself", "myself", "themselves"], ["She/Lina → herself."]),
        pg("Choose the right reflexive pronoun: \"The boys cleaned the field by ____.\"", "themselves", ["himself", "ourselves", "itself"], ["Jamak 'The boys' → themselves."]),
        pg("I have lived in Surabaya ____ 2018.", "since", ["for", "from", "at"], ["Titik awal waktu memakai 'since'; durasi memakai 'for'."]),
        pg("She has studied English ____ four years.", "for", ["since", "during at", "from"], ["Durasi waktu ('four years') memakai 'for'."]),
        pg("Which word completes: \"Neither Andi ____ Sita was absent today.\"", "nor", ["or", "and", "but"], ["Pasangan baku: neither ... nor."]),
        pg("Which word completes: \"Either Budi ____ Rani will present the poster.\"", "or", ["nor", "both", "and"], ["Pasangan baku: either ... or."]),
        pg("A place where airplanes take off and land is an ....", "airport", ["harbor", "station", "terminal bus"], ["Airport = bandara."]),
        pg("A place where big ships dock is a ....", "harbor (port)", ["airport", "station", "museum"], ["Harbor = pelabuhan."]),
        pg("The past participle (V3) of 'take' is ....", "taken", ["took", "taked", "taking"], ["take → took → taken."]),
        pg("The past participle (V3) of 'eat' is ....", "eaten", ["ate", "eated", "eating"], ["eat → ate → eaten."]),
        pg("Notice: \"No Littering.\" It means visitors must ....", "put trash into the bin", ["throw garbage anywhere", "burn leaves here", "step on flowers"], ["Littering = membuang sampah sembarangan."]),
        pg("Choose the correct spelling:", "beautiful", ["beatiful", "beautifull", "beutyful"], ["Ejaan benar: b-e-a-u-t-i-f-u-l."]),
        pg("Choose the right verb: \"Everyone ____ happy at the festival.\"", "is", ["are", "am", "be"], ["'Everyone' selalu dianggap tunggal → is."]),
        pg("Read: \"My brother is taller than me, but my father is the tallest.\" Who is the shortest?", "The writer (me)", ["The brother", "The father", "All are equal"], ["Writer < brother < father."]),
        pg("What is the purpose of a birthday invitation card?", "To invite someone to attend a birthday celebration.", ["To warn people about fire.", "To explain how to cook rice.", "To report rainfall."], ["Fungsi sosial kartu undangan."]),
    ]))

    # --- KELAS 6 SAS (35 soal) ---
    sas6 = [
        pg("First Conditional: \"If you water the plants daily, they ____ grow healthy.\"", "will", ["would", "did", "was"], ["If + Present Simple, S + will + V1."]),
        pg("First Conditional: \"If it ____ tomorrow, we will cancel the picnic.\"", "rains", ["rained", "will rain", "raining"], ["Klausa 'if' memakai Present Simple (rains)."]),
        pg("Passive (Present): \"Rice ____ in many regions of Indonesia.\"", "is grown", ["grows", "growing", "was grow"], ["be + V3."]),
        pg("Passive (Past): \"The bridge ____ by local workers in 2020.\"", "was built", ["built", "is built", "were built"], ["Tunggal + lampau → was + built."]),
        pg("Choose the correct indirect object sentence:", "She gave me a nice notebook.", ["She gave I a nice notebook.", "She me gave a notebook nice.", "She gave a notebook me."], ["Verb + object pronoun + direct object."]),
        pg("Which word is an adverb of manner?", "Carefully", ["Careful", "Care", "Carer"], ["Bentuk -ly menjelaskan cara."]),
        pg("Complete: \"He speaks very ____ so everyone understands.\"", "clearly", ["clear", "clarity", "clearing"], ["Menjelaskan kata kerja 'speaks' → adverb 'clearly'."]),
        pg("Choose the synonym of 'ancient':", "very old", ["modern", "brand new", "young"], ["Ancient = kuno/sangat tua."]),
        pg("Choose the antonym of 'succeed':", "fail", ["win", "achieve", "pass"], ["Succeed >< fail."]),
        pg("Modal obligation: \"Students ____ wear neat uniforms on Monday ceremony.\"", "must", ["might", "could not", "rarely"], ["Kewajiban aturan sekolah."]),
        pg("A notice saying \"Out of Order\" on an elevator means ....", "the elevator is broken and cannot be used", ["the elevator is free to buy", "the elevator goes faster", "go inside now"], ["Out of order = sedang rusak."]),
        pg("A short note from Mom: \"Rani, lunch is in the fridge. Heat it for 2 minutes.\" What should Rani do?", "Warm up her lunch from the refrigerator.", ["Buy dinner outside.", "Throw the food away.", "Wash the fridge."], ["Pesan singkat (short message)."]),
        pg("Which word completes: \"The boy ____ wears glasses is my cousin.\"", "who", ["which", "where", "when"], ["Relative pronoun untuk orang = who."]),
        pg("Which word completes: \"The book ____ I borrowed yesterday is exciting.\"", "which", ["who", "whose", "where"], ["Relative pronoun untuk benda = which/that."]),
        pg("Which word completes: \"Surabaya is the city ____ I was born.\"", "where", ["who", "which", "whom"], ["Relative pronoun tempat = where."]),
        pg("Tag question: \"You can swim, ____?\"", "can't you", ["can you", "don't you", "aren't you"], ["Positif 'can' → negatif 'can't'."]),
        pg("Tag question: \"They don't eat meat, ____?\"", "do they", ["don't they", "are they", "did they"], ["Negatif 'don't' → positif 'do'."]),
        pg("Read: \"Recycle paper, glass, and plastic to protect Earth.\" What is the text encouraging?", "Saving the environment through recycling", ["Buying more plastic bags", "Burning dry leaves", "Wasting paper"], ["Kalimat ajakan lingkungan."]),
        pg("Which sentence uses correct punctuation?", "Wait, don't forget your wallet!", ["Wait dont forget your wallet", "wait, don't forget your wallet", "Wait! Don't, forget your wallet."], ["Huruf kapital, apostrof, dan tanda seru tepat."]),
        pg("What is the purpose of a recipe text?", "To show steps to prepare food or drink", ["To invite guests to a party", "To describe a famous beach", "To tell a fairy tale"], ["Procedure text."]),
        pg("In a letter, \"Dear Grandpa,\" is called the ....", "salutation (greeting)", ["signature", "body", "date"], ["Salam pembuka surat."]),
        pg("In a letter, \"With love, Dita\" is called the ....", "closing and signature", ["title", "address", "opening"], ["Bagian penutup surat."]),
        pg("Choose the right verb: \"One of my friends ____ in Bali.\"", "lives", ["live", "living", "are live"], ["'One' adalah subjek tunggal → lives."]),
        pg("What does \"Keep out of reach of children\" on a detergent bottle mean?", "Jauhkan dari jangkauan anak-anak", ["Aman diminum anak-anak", "Mainan untuk anak-anak", "Simpan di kamar tidur"], ["Peringatan keamanan rumah tangga."]),
        pg("Choose the correct word: \"It is important ____ wash hands before eating.\"", "to", ["for", "at", "in"], ["Pola: It is + adj + to + V1."]),
        pg("Choose the synonym of 'enormous':", "huge", ["tiny", "narrow", "short"], ["Enormous = sangat besar (huge)."]),
        pg("Choose the antonym of 'generous':", "stingy (selfish)", ["kind", "helpful", "warm"], ["Generous = dermawan; stingy = pelit."]),
        pg("Read: \"Bima woke up late, missed the bus, and arrived at school ten minutes after the bell.\" Why was he late?", "Because he woke up late and missed the bus.", ["Because the bus was broken.", "Because he rode a bike.", "Because the bell rang early."], ["Hubungan sebab-akibat tersurat."]),
        pg("A person who repairs broken water pipes is a ....", "plumber", ["barber", "tailor", "baker"], ["Plumber = tukang pipa/ledeng."]),
        pg("A person who makes and fixes clothes is a ....", "tailor", ["pilot", "plumber", "surgeon"], ["Tailor = penjahit."]),
        pg("What is the past form (V2) of 'teach'?", "taught", ["teached", "teach", "teaching"], ["teach → taught."]),
        pg("What is the past form (V2) of 'think'?", "thought", ["thinked", "thank", "thinking"], ["think → thought."]),
        pg("Complete: \"I prefer reading books ____ playing games all night.\"", "to", ["than", "or", "with"], ["Pola baku: prefer + V-ing + to + V-ing."]),
        pg("Choose the correct question: \"____ did you stay in Yogyakarta?\" \"For three days.\"", "How long", ["How many", "How old", "How far"], ["Menanyakan durasi memakai 'How long'."]),
        pg("Choose the correct response to \"Good luck on your final exam!\"", "Thank you so much!", ["I don't care.", "You are late.", "Never."], ["Respons sopan atas doa keberhasilan."]),
    ]
    packs.append(pack("SAS", 6, 90, "Satu semester penuh kelas 6: conditionals, passive voice, relative clauses, notices, and comprehension.", sas6))

    return packs
