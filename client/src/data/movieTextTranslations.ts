type MovieText = {
    title: string;
    description: string;
    synopsis: string;
};

type MovieTextsByLanguage = {
    en: MovieText;
    az: MovieText;
    tr: MovieText;
    ru: MovieText;
};

export const movieTexts: Record<number, MovieTextsByLanguage | undefined> = {
    1: {
        en: {
            title: "Fight Club",
            description:
                "An insomniac and a soap salesman start an underground fight club that grows beyond their control.",
            synopsis:
                "An office worker who can barely sleep meets Tyler Durden, a soap salesman who seems free from everything that makes his own life feel dull. A fight outside a bar turns into a secret club where men come to let out their anger. As the club grows, Tyler starts making plans that go far beyond fighting.",
        },
        az: {
            title: "Döyüş klubu",
            description:
                "Yuxusuzluqdan əziyyət çəkən bir adamla sabun satıcısının yaratdığı gizli döyüş klubu nəzarətdən çıxır.",
            synopsis:
                "Yuxusuzluqdan əziyyət çəkən bir ofis işçisi sabun satıcısı Tayler Dördenlə tanış olur. Onun darıxdırıcı həyatından fərqli olaraq, Tayler istədiyi kimi yaşayır. Barın qarşısındakı bir davadan sonra kişilərin hirsini çıxarmaq üçün toplandığı gizli klub yaranır. Klub böyüdükcə Tayler döyüşdən daha böyük planlar qurur.",
        },
        tr: {
            title: "Dövüş Kulübü",
            description:
                "Uykusuzluk çeken bir adamla bir sabun satıcısının kurduğu gizli dövüş kulübü zamanla kontrolden çıkar.",
            synopsis:
                "Uykusuzluk çeken bir ofis çalışanı, sabun satıcısı Tyler Durden'la tanışır. Tyler, onun hayatını sıkıcı kılan şeylerden uzak yaşıyor gibidir. Bir barın önündeki kavga, erkeklerin öfkelerini atmak için toplandığı gizli bir kulübe dönüşür. Kulüp büyüdükçe Tyler'ın planları dövüşün çok ötesine geçer.",
        },
        ru: {
            title: "Бойцовский клуб",
            description:
                "Мужчина, страдающий бессонницей, и продавец мыла создают подпольный бойцовский клуб, который выходит из-под их контроля.",
            synopsis:
                "Офисный работник, страдающий бессонницей, знакомится с Тайлером Дёрденом, продавцом мыла. Тайлер кажется свободным от всего, что делает жизнь героя скучной. Драка возле бара перерастает в тайный клуб, где мужчины дают выход злости. По мере роста клуба Тайлер задумывает нечто большее.",
        },
    },
    2: {
        en: {
            title: "Titanic",
            description:
                "Jack and Rose fall for each other aboard the Titanic on its first and only voyage.",
            synopsis:
                "Rose boards the Titanic with a wealthy fiancé and a future her family has planned for her. Jack wins his ticket in a card game and shows her a side of life she has never been allowed to explore. They fall for each other during the voyage, and their plans change when the ship strikes an iceberg.",
        },
        az: {
            title: "Titanik",
            description:
                "Cek və Rouz Titanikin ilk və son səfərində bir-birinə aşiq olurlar.",
            synopsis:
                "Rouz varlı nişanlısı ilə Titanikə minir. Ailəsi onun gələcəyini artıq planlaşdırıb. Biletini kart oyununda qazanan Cek ona əvvəllər tanımaq imkanı olmadığı bir həyat göstərir. Səfər zamanı bir-birinə aşiq olurlar, ancaq gəmi aysberqə çırpılanda planları dəyişir.",
        },
        tr: {
            title: "Titanik",
            description:
                "Jack ve Rose, Titanik'in ilk ve tek yolculuğunda birbirlerine âşık olur.",
            synopsis:
                "Rose, zengin nişanlısıyla Titanik'e biner. Ailesi onun geleceğini çoktan planlamıştır. Biletini bir kart oyununda kazanan Jack, Rose'a daha önce tanımasına izin verilmeyen bir hayatı gösterir. Yolculuk sırasında birbirlerine âşık olurlar, ancak gemi bir buzdağına çarpınca planları değişir.",
        },
        ru: {
            title: "Титаник",
            description:
                "Джек и Роза влюбляются друг в друга на борту «Титаника» во время его первого и единственного рейса.",
            synopsis:
                "Роза поднимается на борт «Титаника» с богатым женихом. Семья уже распланировала её будущее. Джек выигрывает билет в карты и показывает ей жизнь, о которой она раньше могла только мечтать. Во время плавания они влюбляются друг в друга, но столкновение с айсбергом меняет их планы.",
        },
    },
    3: {
        en: {
            title: "John Wick",
            description:
                "A retired hitman returns to the underworld after an attack takes away the last gift from his wife.",
            synopsis:
                "After his wife dies, retired hitman John Wick finds comfort in the puppy she arranged to send him. When a group of men breaks into his home, steals his car, and kills the puppy, John goes after them. His search takes him back to the criminal world he thought he had left behind.",
        },
        az: {
            title: "Con Uik",
            description:
                "Həyat yoldaşının son hədiyyəsini itirən keçmiş muzdlu qatil cinayət dünyasına qayıdır.",
            synopsis:
                "Həyat yoldaşı vəfat etdikdən sonra Con Uik onun göndərdiyi küçükdə təsəlli tapır. Bir qrup adam evinə soxulur, maşınını oğurlayır və küçüyü öldürür. Onların ardınca düşən Con çoxdan geridə qoyduğunu düşündüyü cinayət dünyasına qayıdır.",
        },
        tr: {
            title: "John Wick",
            description:
                "Emekli bir tetikçi, eşinin son hediyesini elinden alan saldırının ardından suç dünyasına döner.",
            synopsis:
                "Emekli tetikçi John Wick, eşinin ölümünden sonra onun gönderdiği yavru köpekle teselli bulur. Bir grup adam evine girip arabasını çalar ve köpeği öldürür. John onların peşine düşünce geride bıraktığını sandığı suç dünyasına geri döner.",
        },
        ru: {
            title: "Джон Уик",
            description:
                "Бывший наёмный убийца возвращается в преступный мир после нападения, лишившего его последнего подарка жены.",
            synopsis:
                "После смерти жены Джон Уик находит утешение в щенке, которого она ему оставила. Однажды группа людей врывается в его дом, угоняет машину и убивает щенка. Преследуя нападавших, Джон возвращается в преступный мир, из которого, как ему казалось, он давно ушёл.",
        },
    },
    4: {
        en: {
            title: "The Great Gatsby",
            description:
                "Nick Carraway moves next door to a millionaire whose extravagant parties mask a private obsession.",
            synopsis:
                "Nick Carraway moves to Long Island in 1922 and finds himself living next door to Jay Gatsby, a millionaire famous for throwing extravagant parties. Gatsby hopes to reconnect with Nick's cousin Daisy, a woman he loved years ago. When Nick helps bring them together, he gets drawn into a history that Gatsby is determined to rewrite.",
        },
        az: {
            title: "Möhtəşəm Getsbi",
            description:
                "Nik Karrauey dəbdəbəli ziyafətlər verən və gizli bir arzusu olan milyonçuya qonşu olur.",
            synopsis:
                "1922-ci ildə Lonq-Aylenda köçən Nik Karrauey dəbdəbəli ziyafətləri ilə məşhur olan milyonçu Cey Qetsbiyə qonşu olur. Qetsbi illər əvvəl sevdiyi Deyzi ilə yenidən görüşmək istəyir. Nik onları bir araya gətirəndə Qetsbinin yenidən yaşamaq istədiyi keçmişin bir parçasına çevrilir.",
        },
        tr: {
            title: "Muhteşem Gatsby",
            description:
                "Nick Carraway, görkemli partilerinin ardında gizli bir saplantı saklayan bir milyonere komşu olur.",
            synopsis:
                "Nick Carraway 1922'de Long Island'a taşınır ve görkemli partileriyle tanınan milyoner Jay Gatsby'ye komşu olur. Gatsby, yıllar önce sevdiği Daisy'yle yeniden görüşmek ister. Nick onları bir araya getirmeye yardım edince Gatsby'nin yeniden yazmak istediği geçmişin içine çekilir.",
        },
        ru: {
            title: "Великий Гэтсби",
            description:
                "Ник Каррауэй поселяется рядом с миллионером, за роскошными вечеринками которого скрывается тайная одержимость.",
            synopsis:
                "В 1922 году Ник Каррауэй переезжает на Лонг-Айленд и становится соседом Джея Гэтсби, миллионера, известного роскошными вечеринками. Гэтсби надеется снова увидеть Дейзи, кузину Ника, которую любил много лет назад. Помогая им встретиться, Ник оказывается втянут в историю, которую Гэтсби хочет переписать.",
        },
    },
    5: {
        en: {
            title: "Wake Up Dead Man: A Knives Out Mystery",
            description:
                "Benoit Blanc and a young priest investigate a death that seems impossible inside a small-town church.",
            synopsis:
                "A young priest arrives at a small-town church and finds a congregation deeply loyal to its longtime leader. When a death there leaves the police with no clear explanation, detective Benoit Blanc asks the priest to help him find out what happened. Their search brings them into a community where old grudges are still felt and secrets are closely kept.",
        },
        az: {
            title: "Bıçaqlar çəkildi: Ölünün oyanışı",
            description:
                "Kiçik şəhər kilsəsində baş verən ölümü Benua Blan və gənc keşiş araşdırırlar.",
            synopsis:
                "Gənc keşiş icmasının illərdir eyni ruhaniyə bağlı olduğu bir kilsəyə gəlir. Burada müəmmalı ölüm baş verəndə Benua Blan ondan kömək istəyir. Araşdırma onları köhnə incikliklərin və gizli söhbətlərin izinə salır.",
        },
        tr: {
            title: "Bıçaklar Çekildi: Ölü Adamın Uyanışı",
            description:
                "Benoit Blanc ve genç bir rahip, küçük bir kasaba kilisesindeki ölümü araştırır.",
            synopsis:
                "Genç bir rahip, cemaatin yıllardır aynı din adamına bağlı olduğu bir kiliseye gelir. Açıklanamayan bir ölümün ardından Benoit Blanc ondan yardım ister. Soruşturma ilerledikçe cemaatin eski kırgınlıkları ve sakladığı sırlar ortaya çıkmaya başlar.",
        },
        ru: {
            title: "Достать ножи: Воскрешение покойника",
            description:
                "Бенуа Блан и молодой священник расследуют загадочную смерть в церкви.",
            synopsis:
                "Молодой священник приезжает в городок, где прихожане преданы своему давнему наставнику. После необъяснимой смерти детектив Бенуа Блан просит его о помощи. Расследование приводит их к людям, которые годами хранят свои обиды и секреты.",
        },
    },
    6: {
        en: {
            title: "Rebel Ridge",
            description:
                "When police seize his cousin’s bail money, a former Marine challenges the people who run the town.",
            synopsis:
                "Former Marine Terry Richmond comes to a small town with enough cash to bail out his cousin. Local officers seize the money, leaving him with little time to get it back. A courthouse employee helps him look into what happened, and Terry starts to see how the town's police have used the same system against others.",
        },
        az: {
            title: "Rebel Ridge",
            description:
                "Polis girov pulunu müsadirə edəndə keçmiş dəniz piyadası şəhər rəhbərliyinə qarşı çıxır.",
            synopsis:
                "Terri Riçmond əmisi oğlunu girovla çıxarmaq üçün kiçik şəhərə pul gətirir. Yerli polis pulu əlindən alır və Terrinin vaxtı daralır. Məhkəmə işçisinin köməyi ilə bunun şəhərdə təkrarlanan bir üsul olduğunu anlayır.",
        },
        tr: {
            title: "Rebel Ridge",
            description:
                "Polis kefalet parasına el koyunca eski bir deniz piyadesi kasabanın düzenine karşı çıkar.",
            synopsis:
                "Terry Richmond, kuzenini kefaletle çıkarmak için kasabaya nakit parayla gelir. Polis paraya el koyunca zamanı daralır. Bir adliye çalışanının yardımıyla, aynı yöntemin kasabadaki başka insanlara karşı da kullanıldığını öğrenir.",
        },
        ru: {
            title: "Ребел-Ридж",
            description:
                "Бывший морпех бросает вызов местной полиции после изъятия денег на залог.",
            synopsis:
                "Терри Ричмонд приезжает в городок, чтобы внести залог за двоюродного брата. Полицейские забирают деньги, а времени вернуть их почти нет. Сотрудница суда помогает Терри выяснить, как местные власти обращались с другими жителями.",
        },
    },
    7: {
        en: {
            title: "The Killer",
            description:
                "A contract killer misses his target and tracks down the people who try to clean up his mistake.",
            synopsis:
                "A hired assassin spends days watching a Paris apartment, waiting for one clean shot. When he misses, he goes home and finds that the people who hired him have already taken action. He sets out to track down everyone involved, relying on rules that become harder to follow as the job turns personal.",
        },
        az: {
            title: "Qatil",
            description:
                "Hədəfini vura bilməyən muzdlu qatil sifarişin arxasında duranları axtarır.",
            synopsis:
                "Muzdlu qatil Parisdə bir mənzili günlərlə izləyir. Atəşi boşa çıxanda evə qayıdır və sifarişçilərin artıq tədbir gördüyünü öyrənir. İş şəxsi məsələyə çevrildikcə öz qaydalarına əməl etmək çətinləşir.",
        },
        tr: {
            title: "The Killer",
            description:
                "Hedefini vuramayan bir kiralık katil, işin arkasındaki kişileri aramaya başlar.",
            synopsis:
                "Kiralık bir katil Paris'te bir daireyi günlerce gözetler. Atışı boşa çıkınca eve döner ve kendisini tutanların çoktan harekete geçtiğini görür. Peşlerine düştüğünde, iş kişiselleştikçe kendi kurallarına bağlı kalmak zorlaşır.",
        },
        ru: {
            title: "Убийца",
            description:
                "Промахнувшись, наёмный убийца начинает искать людей, стоявших за заказом.",
            synopsis:
                "Наёмный убийца несколько дней наблюдает за квартирой в Париже. После промаха он возвращается домой и узнаёт, что заказчики уже приняли меры. Поиски становятся личным делом, и придерживаться собственных правил ему всё труднее.",
        },
    },
    8: {
        en: {
            title: "Glass Onion: A Knives Out Mystery",
            description:
                "Benoit Blanc travels to a billionaire’s island, where a murder mystery game turns into a real investigation.",
            synopsis:
                "A tech billionaire invites a group of old friends to his private Greek island for a weekend built around a murder mystery game. Detective Benoit Blanc arrives among them and finds that every guest has a reason to stay in the host's good graces. Once a death makes the game real, those old ties become part of the evidence.",
        },
        az: {
            title: "Bıçaqlar çəkildi: Şüşə soğan",
            description:
                "Varlı bir sahibkarın adadakı detektiv oyunu Benua Blanın həqiqi araşdırmasına çevrilir.",
            synopsis:
                "Texnologiya milyarderi dostlarını Yunanıstandakı şəxsi adasına çağırır. Qonaqlar qətl sirrini həll etmək üçün oyun oynayacaqlar, lakin aralarında detektiv Benua Blan da var. Gerçək ölüm baş verəndə dostların ev sahibi ilə münasibətləri dəlilə çevrilir.",
        },
        tr: {
            title: "Bıçaklar Çekildi: Gizemli Bir Serüven",
            description:
                "Bir milyarderin adasındaki cinayet oyunu, Benoit Blanc için gerçek bir soruşturmaya dönüşür.",
            synopsis:
                "Bir teknoloji milyarderi eski dostlarını Yunanistan'daki özel adasına çağırır. Cinayet oyunu için hazırlanan hafta sonuna dedektif Benoit Blanc da katılır. Gerçek bir ölüm yaşanınca konukların ev sahibiyle geçmişten gelen bağları soruşturmanın parçası olur.",
        },
        ru: {
            title: "Достать ножи: Стеклянная луковица",
            description:
                "Игра на острове миллиардера оборачивается настоящим расследованием для Бенуа Блана.",
            synopsis:
                "Технологический миллиардер зовёт старых друзей на частный греческий остров сыграть в детектив. Среди гостей оказывается Бенуа Блан. Когда происходит настоящая смерть, отношения каждого гостя с хозяином острова становятся частью расследования.",
        },
    },
    9: {
        en: {
            title: "The Man from Earth",
            description:
                "A professor spends his final evening with friends telling them a story they struggle to believe.",
            synopsis:
                "On the day he plans to move away, a professor tells his colleagues that he has lived for thousands of years. They take turns testing the story against what they know about history, biology, and religion. The evening stays in his living room, where each new question changes how the friends see the man they came to say goodbye to.",
        },
        az: {
            title: "Yerdən gələn adam",
            description:
                "Köçməyə hazırlaşan professor dostlarına minlərlə ildir yaşadığını deyir.",
            synopsis:
                "Professor evdən köçəcəyi gün həmkarlarını son dəfə qəbul edir və minilliklər boyu yaşadığını söyləyir. Dostları tarix, biologiya və dinə dair suallarla onun dediklərini yoxlayırlar. Qonaq otağındakı söhbət getdikcə onların həmkarlarına baxışını dəyişir.",
        },
        tr: {
            title: "Dünyalı",
            description:
                "Taşınmak üzere olan bir profesör, arkadaşlarına binlerce yıldır yaşadığını söyler.",
            synopsis:
                "Profesör, taşınacağı gün meslektaşlarına binlerce yaşında olduğunu anlatır. Arkadaşları tarih, biyoloji ve din hakkındaki bilgileriyle hikâyeyi sınamaya çalışır. Oturma odasındaki veda buluşmasında her yeni soru, tanıdıklarını sandıkları adamı başka bir gözle görmelerine yol açar.",
        },
        ru: {
            title: "Человек с Земли",
            description:
                "Уезжающий профессор говорит коллегам, что живёт уже много тысяч лет.",
            synopsis:
                "В день отъезда профессор собирает друзей и рассказывает, что пережил несколько тысячелетий. Они проверяют его рассказ вопросами о биологии, истории и религии. Обычное прощание в гостиной меняет их представление о человеке, которого они давно знают.",
        },
    },
    10: {
        en: {
            title: "The Kid",
            description:
                "A tramp raises an abandoned boy until the authorities threaten to separate them.",
            synopsis:
                "A woman leaves her baby in the hope that a wealthier family will take him in. Instead, the Tramp finds the boy and raises him in a small attic room. The pair get by with a window-repair stunt until a visit from a doctor threatens to separate them.",
        },
        az: {
            title: "Balaca",
            description:
                "Sərgərdan bir kişi atılmış körpəni böyüdür, amma onları ayırmaq istəyirlər.",
            synopsis:
                "Bir qadın körpəsini daha imkanlı ailənin götürəcəyinə ümid edir. Uşağı tapan sərgərdan kişi onu balaca çardaq otağında böyüdür. Pəncərə təmiri ilə dolanan bu cütlüyün həyatı həkimin gəlişindən sonra dəyişir.",
        },
        tr: {
            title: "Yumurcak",
            description:
                "Bir serseri, terk edilmiş bir bebeği büyütür. Yetkililer onları ayırmak ister.",
            synopsis:
                "Bir kadın bebeğini varlıklı bir ailenin alacağını umarak bırakır. Bebeği bulan Şarlo, onu küçük bir çatı odasında büyütür. Pencere tamiriyle geçinen ikilinin düzeni, bir doktorun ziyaretiyle tehlikeye girer.",
        },
        ru: {
            title: "Малыш",
            description:
                "Бродяга растит подкидыша, пока взрослых и ребёнка не пытаются разлучить.",
            synopsis:
                "Женщина оставляет младенца в надежде, что его примут в состоятельную семью. Мальчика находит Бродяга и растит его в тесной мансарде. Они зарабатывают мелким ремонтом окон, пока визит врача не ставит их совместную жизнь под угрозу.",
        },
    },
    11: {
        en: {
            title: "Sherlock Jr.",
            description:
                "A cinema projectionist dreams his way into a detective story after being framed for theft.",
            synopsis:
                "A cinema projectionist studies how to be a detective, then gets a real case when someone steals a watch and pins it on him. Back at work, he falls asleep and dreams his way into the film on screen, where he gets to play the investigator he wants to become.",
        },
        az: {
            title: "Kiçik Şerlok",
            description:
                "Kino mexaniki oğurluqda günahlandırılır və xəyalında detektiv olur.",
            synopsis:
                "Kino mexaniki detektiv olmağı arzulayır. Saat oğurluğunda günah üstünə atılanda ilk gerçək işi ilə qarşılaşır. İş başında yuxuya gedib ekrandakı filmin içinə düşür və orada olmaq istədiyi xəfiyyəyə çevrilir.",
        },
        tr: {
            title: "Genç Sherlock",
            description:
                "Bir makiniste hırsızlık suçu atılır ve genç adam rüyasında dedektif olur.",
            synopsis:
                "Sinemada çalışan bir makinist, dedektiflik öğrenmeye çalışır. Bir saat çalındığında suç onun üstüne kalır. İşe dönüp uyuyakalınca perdedeki filmin içine girer ve gerçek hayatta olmak istediği dedektifi oynar.",
        },
        ru: {
            title: "Шерлок-младший",
            description:
                "Киномеханика обвиняют в краже, а во сне он становится сыщиком.",
            synopsis:
                "Киномеханик мечтает о работе детектива. Когда пропадают часы и обвиняют его самого, дело становится личным. Заснув на работе, он попадает в фильм на экране и получает возможность сыграть сыщика, которым хотел бы стать.",
        },
    },
    12: {
        en: {
            title: "The General",
            description:
                "A railroad engineer chases the soldiers who stole his locomotive.",
            synopsis:
                "When Union soldiers steal his locomotive with the woman he loves on board, Southern railroad engineer Johnnie Gray chases them in another engine. He has to manage the pursuit on his own, with enemy troops ahead and a railroad full of obstacles between him and home.",
        },
        az: {
            title: "General",
            description:
                "Maşinist oğurlanmış qatarının arxasınca düşür.",
            synopsis:
                "Vətəndaş müharibəsi vaxtı qarşı tərəfin əsgərləri Conni Qreyin lokomotivini qaçırırlar. Sevdiyi qadın da qatardadır. Conni başqa lokomotivlə onların ardınca düşür və düşmən ərazisində dəmir yolu boyunca rast gəldiyi maneələri təkbaşına aşmalı olur.",
        },
        tr: {
            title: "General",
            description:
                "Bir makinist, çalınan lokomotifinin peşine düşer.",
            synopsis:
                "İç Savaş sırasında Birlik askerleri Johnnie Gray'in lokomotifini kaçırır. Sevdiği kadın da trendeyken Johnnie başka bir lokomotifle peşlerine düşer. Düşman bölgesindeki raylarda karşısına çıkan engelleri tek başına aşmaya çalışır.",
        },
        ru: {
            title: "Паровоз «Генерал»",
            description:
                "Машинист пускается в погоню за похищенным паровозом.",
            synopsis:
                "Во время Гражданской войны солдаты Севера угоняют локомотив Джонни Грея, в котором находится его возлюбленная. Джонни отправляется следом на другом паровозе. На вражеской территории ему приходится самому справляться с препятствиями на путях.",
        },
    },
    13: {
        en: {
            title: "The Gold Rush",
            description:
                "A lone prospector searches for gold and a place to belong in the Klondike.",
            synopsis:
                "A lone prospector joins the rush to the Klondike and ends up trapped in a cabin with two strangers during a snowstorm. Later, in a mining town, he falls for a dance-hall performer named Georgia and invites her to dinner, convinced his luck is finally about to change.",
        },
        az: {
            title: "Qızıl hərisliyi",
            description:
                "Tənha qızıl axtaran Klondaykda həm sərvət, həm də yaxınlıq axtarır.",
            synopsis:
                "Klondayka üz tutan bir qızıl axtaran qar fırtınasında iki yad adamla daxmada qalır. Sonralar mədən şəhərciyində Corciya adlı rəqqasəyə vurulur. Bəxtinin nəhayət üzünə güldüyünü düşünüb onu şam yeməyinə çağırır.",
        },
        tr: {
            title: "Altına Hücum",
            description:
                "Yalnız bir altın arayıcısı Klondike'ta hem servet hem de yakınlık arar.",
            synopsis:
                "Klondike'a giden bir altın arayıcısı, kar fırtınasında iki yabancıyla bir kulübede mahsur kalır. Daha sonra bir maden kasabasında Georgia adlı bir dansçıya âşık olur. Şansının değişeceğine inanan adam onu akşam yemeğine davet eder.",
        },
        ru: {
            title: "Золотая лихорадка",
            description:
                "Одинокий старатель ищет на Клондайке золото и близких людей.",
            synopsis:
                "Старатель отправляется на Клондайк и во время метели оказывается в избушке с двумя незнакомцами. Позже в шахтёрском городке он влюбляется в танцовщицу Джорджию. Решив, что удача наконец повернулась к нему лицом, он зовёт её на ужин.",
        },
    },
    14: {
        en: {
            title: "The Circus",
            description:
                "The Tramp blunders into a circus ring and becomes the star of the show.",
            synopsis:
                "While running from the police, the Tramp stumbles into a circus ring and makes the crowd laugh. The owner hires him and finds his new star is funniest when he has no idea he is performing. Away from the audience, the Tramp falls for a rider whose life at the circus is far less cheerful.",
        },
        az: {
            title: "Sirk",
            description:
                "Təsadüfən arenaya çıxan sərgərdan sirkin ən gülməli ifaçısına çevrilir.",
            synopsis:
                "Polisdən qaçan sərgərdan — özü də bilmədən — sirk tamaşasının ortasına düşür və hamını güldürür. Sirk sahibi onu işə götürür. Arenadan kənarda isə sərgərdan həyatı tamaşa qədər şən olmayan bir atlı qıza vurulur.",
        },
        tr: {
            title: "Sirk",
            description:
                "Yanlışlıkla arenaya giren Şarlo, sirkin en komik sanatçısı olur.",
            synopsis:
                "Polisten kaçan Şarlo, sirkin ortasına dalıp seyircileri güldürür. Sirk sahibi onu işe alır; Şarlo en çok, gösteri yaptığını bilmediği anlarda komiktir. Perde arkasında, sirkteki hayatı pek neşeli olmayan bir biniciye gönlünü kaptırır.",
        },
        ru: {
            title: "Цирк",
            description:
                "Случайно выбежав на арену, Бродяга становится звездой цирка.",
            synopsis:
                "Убегая от полиции, Бродяга попадает на арену и смешит публику. Директор цирка нанимает его и обнаруживает, что тот смешнее всего, когда не пытается выступать. За кулисами Бродяга влюбляется в наездницу, которой в цирке живётся несладко.",
        },
    },
    15: {
        en: {
            title: "Metropolis",
            description:
                "The son of a city planner discovers a hidden workforce beneath a futuristic city.",
            synopsis:
                "Freder lives among the wealthy in a city powered by workers who spend their days underground. After he follows a woman named Maria below ground, he sees what the machines demand of the people who keep them running. His father turns to an inventor whose creation could destroy the trust Maria has built.",
        },
        az: {
            title: "Metropolis",
            description:
                "Gələcəyin şəhərində varlı gənc yerin altında işləyən insanları kəşf edir.",
            synopsis:
                "Freder maşınların gücü ilə işləyən şəhərin varlı təbəqəsində yaşayır. Mariyanın ardınca aşağıya enəndə bu rahatlığın işçilərə nəyə başa gəldiyini görür. Atasının müraciət etdiyi ixtiraçı Mariyanın fəhlələr arasında qazandığı etimadı sarsıda bilər.",
        },
        tr: {
            title: "Metropolis",
            description:
                "Geleceğin şehrinde zengin bir genç, yeraltında çalışan işçileri keşfeder.",
            synopsis:
                "Freder, makinelerle ayakta duran şehrin varlıklı kesiminde yaşar. Maria'nın peşinden yeraltına indiğinde bu düzenin işçilere neye mal olduğunu görür. Babasının yardım istediği mucidin yaratacağı şey, Maria'nın işçiler arasında kurduğu güveni yıkabilir.",
        },
        ru: {
            title: "Метрополис",
            description:
                "Юноша из богатой семьи обнаруживает рабочих под городом будущего.",
            synopsis:
                "Фредер живёт среди богатых в городе, который держится на труде подземных рабочих. Последовав за Марией, он видит, чего людям стоит обслуживать машины. Отец обращается к изобретателю, чьё создание может подорвать доверие, завоёванное Марией.",
        },
    },
    16: {
        en: {
            title: "Sintel",
            description:
                "A young traveler goes looking for the dragon she rescued and raised.",
            synopsis:
                "A young traveler named Sintel rescues an injured dragon and cares for him until he can fly. When a larger dragon carries him away, she follows across mountains and through unfamiliar lands. Years later, the search takes her to a cave where she hopes to find her old companion.",
        },
        az: {
            title: "Sintel",
            description:
                "Sintel bir vaxtlar xilas etdiyi əjdahanı axtarmağa çıxır.",
            synopsis:
                "Gənc səyyah Sintel yaralı əjdahanı tapır və uçmağı bacarana qədər ona baxır. Daha iri əjdaha onu aparanda Sintel dağları və yad diyarları aşaraq axtarışa başlayır. İllər sonra izlər onu köhnə dostunu tapmağa ümid etdiyi bir mağaraya aparır.",
        },
        tr: {
            title: "Sintel",
            description:
                "Sintel, bir zamanlar kurtardığı ejderhayı bulmak için yola çıkar.",
            synopsis:
                "Genç gezgin Sintel, yaralı bir ejderhaya uçana kadar bakar. Daha büyük bir ejderha onu kaçırınca dağları ve yabancı diyarları aşarak peşine düşer. Yıllar sonra arayış onu eski dostunu bulmayı umduğu bir mağaraya götürür.",
        },
        ru: {
            title: "Синтел",
            description:
                "Синтел отправляется на поиски спасённого ею дракона.",
            synopsis:
                "Юная путешественница выхаживает раненого дракона, пока тот не научится летать. Когда его уносит более крупный дракон, Синтел идёт по следу через горы и незнакомые земли. Спустя годы поиски приводят её к пещере.",
        },
    },
    17: {
        en: {
            title: "Spring",
            description:
                "A shepherd girl and her dog encounter ancient spirits as winter gives way to spring.",
            synopsis:
                "A shepherd girl crosses a rocky valley with her dog as the last of winter hangs over the mountains. She descends into a misty forest to meet the enormous spirits tied to the changing seasons. The journey unfolds without dialogue, following her steps as the landscape begins to wake.",
        },
        az: {
            title: "Bahar",
            description:
                "Çoban qız və iti yaz gələndə qədim ruhlarla qarşılaşırlar.",
            synopsis:
                "Qışın son günlərində çoban qız iti ilə qayalı vadidən keçir. Dumanlı meşədə fəsillərin dəyişməsi ilə bağlı nəhəng ruhlara rast gəlir. Dialoqsuz film qızın addımlarını izləyərək torpağın yavaş-yavaş oyandığını göstərir.",
        },
        tr: {
            title: "Bahar",
            description:
                "Bir çoban kız ve köpeği, bahar gelirken eski ruhlarla karşılaşır.",
            synopsis:
                "Kışın son günlerinde çoban kız köpeğiyle kayalık bir vadiden geçer. Sisli ormanda mevsimleri değiştiren dev ruhlarla karşılaşır. Diyalogsuz kısa film, kızın yolculuğuyla birlikte doğanın yavaş yavaş uyanışını gösterir.",
        },
        ru: {
            title: "Весна",
            description:
                "Девочка-пастушка и её пёс встречают духов, пробуждающих весну.",
            synopsis:
                "В последние дни зимы пастушка с собакой пересекает каменистую долину. В туманном лесу она встречает огромных духов, связанных со сменой времён года. Фильм без диалогов следует за ней по мере того, как оживает пейзаж.",
        },
    },
    18: {
        en: {
            title: "Sprite Fright",
            description:
                "A group of teens ventures into a forest and discovers that its tiny mushroom creatures are dangerous.",
            synopsis:
                "A group of teens heads into the woods, where one of them is delighted to find small creatures that look like living mushrooms. The others treat the forest like their own playground. As night falls, they discover how quickly the cheerful creatures can turn a camping trip into a horror story.",
        },
        az: {
            title: "Qorxunc meşə pəriləri",
            description:
                "Meşədə düşərgə quran gənclər balaca göbələk məxluqlarının təhlükəli olduğunu öyrənirlər.",
            synopsis:
                "Bir qrup yeniyetmə meşəyə gedir və canlı göbələyə bənzəyən balaca varlıqlar tapır. Dəstənin bir üzvü onlara heyran qalır, digərləri isə meşədə istədiklərini edirlər. Gecə düşəndə şən görünən məxluqlar düşərgəni qorxu səhnəsinə çevirirlər.",
        },
        tr: {
            title: "Peri Dehşeti",
            description:
                "Ormanda kamp kuran gençler, küçük mantar yaratıklarının tehlikeli olduğunu öğrenir.",
            synopsis:
                "Bir grup genç ormana gider ve canlı mantarlara benzeyen küçük yaratıklarla karşılaşır. İçlerinden biri büyülenirken diğerleri ormanı oyun alanı gibi görür. Gece olunca sevimli görünen yaratıklar kampı bir korku hikâyesine çevirir.",
        },
        ru: {
            title: "Ужас лесных духов",
            description:
                "Подростки узнают, что крошечные грибные существа в лесу опасны.",
            synopsis:
                "Компания подростков отправляется в лес и встречает существ, похожих на ожившие грибы. Один из ребят очарован ими, а остальные ведут себя в лесу как дома. С наступлением темноты весёлые на вид существа превращают поход в кошмар.",
        },
    },
    19: {
        en: {
            title: "Big Buck Bunny",
            description:
                "A gentle rabbit gets inventive when three woodland bullies spoil his day.",
            synopsis:
                "A large, easygoing rabbit wants to enjoy a quiet morning in the forest. Three rodents who amuse themselves by tormenting smaller creatures soon make him their target. After watching them ruin one peaceful moment after another, he uses the branches, ropes, and paths around him to plan a surprise.",
        },
        az: {
            title: "Nəhəng dovşan Bak",
            description:
                "Mehriban dovşan üç meşə xuliqanına yaradıcı cavab hazırlayır.",
            synopsis:
                "İri dovşan səhərini meşədə sakit keçirmək istəyir. Kiçik heyvanları incitməkdən zövq alan üç gəmirici bu dəfə onu hədəf seçir. Dovşan onların hər hiyləsinə baxdıqdan sonra budaqlar və iplərlə öz sürprizini hazırlayır.",
        },
        tr: {
            title: "Koca Tavşan Buck",
            description:
                "İyi huylu bir tavşan üç orman zorbasına yaratıcı bir karşılık hazırlar.",
            synopsis:
                "İri bir tavşan ormanda huzurlu bir sabah geçirmek ister. Küçük hayvanlara eziyet eden üç kemirgen bu kez onu hedef alır. Sabrı tükenince tavşan, ormandaki dalları, ipleri ve patikaları kullanarak onlara bir sürpriz hazırlar.",
        },
        ru: {
            title: "Большой Бак Банни",
            description:
                "Добродушный кролик находит способ дать отпор трём лесным хулиганам.",
            synopsis:
                "Большой кролик хочет спокойно провести утро в лесу. Трое грызунов, привыкших дразнить мелких зверей, выбирают его новой мишенью. Насмотревшись на их проделки, кролик пускает в ход ветки, верёвки и лесные тропинки.",
        },
    },
    20: {
        en: {
            title: "A Trip to the Moon",
            description:
                "A group of astronomers launches a capsule to the Moon and meets its inhabitants.",
            synopsis:
                "A roomful of astronomers agrees to travel to the Moon in a capsule fired from a huge cannon. After a rough landing, they explore an underground cavern and come face to face with the Moon's inhabitants. Painted scenery and stage effects turn their escape into a piece of early screen fantasy.",
        },
        az: {
            title: "Aya səyahət",
            description:
                "Bir qrup astronom nəhəng topdan atılan kapsulla Aya gedir.",
            synopsis:
                "Astronomlar kapsulu nəhəng topdan ataraq Aya səyahət edirlər. Sərt enişdən sonra yeraltı mağaraları araşdırıb Ayın sakinləri ilə üz-üzə gəlirlər. Rənglənmiş dekorasiyalar və səhnə effektləri onların qaçışına erkən kino nağılı ab-havası verir.",
        },
        tr: {
            title: "Ay’a Yolculuk",
            description:
                "Bir grup gökbilimci, dev bir toptan fırlatılan kapsülle Ay'a gider.",
            synopsis:
                "Gökbilimciler Ay'a ulaşmak için bir kapsülü dev bir toptan fırlatır. Sert bir inişin ardından yeraltı mağaralarını keşfederken Ay'ın sakinleriyle karşılaşırlar. Boyalı dekorlar ve sahne efektleri, kaçışlarına erken dönem sinemasına özgü masalsı bir hava verir.",
        },
        ru: {
            title: "Путешествие на Луну",
            description:
                "Астрономы летят на Луну в капсуле, выпущенной из огромной пушки.",
            synopsis:
                "Группа астрономов отправляется на Луну в капсуле, которую выстреливают из пушки. После жёсткой посадки путешественники спускаются в пещеру и встречают лунных жителей. Рисованные декорации и сценические трюки превращают их побег в раннюю кинофантазию.",
        },
    },
    21: {
        en: {
            title: "The Great Train Robbery",
            description:
                "Bandits rob a passenger train and take off with the loot as a posse gives chase.",
            synopsis:
                "A gang forces a telegraph operator to stop a train, then raids its express car and robs the passengers. Once someone discovers the operator, word reaches a nearby dance hall and a posse sets out. The film follows the pursuit through the woods as the bandits try to disappear with the money.",
        },
        az: {
            title: "Böyük qatar soyğunu",
            description:
                "Quldurlar sərnişin qatarını soyub meşəyə qaçırlar.",
            synopsis:
                "Bir dəstə teleqrafçını qatarı saxlamağa məcbur edir. Quldurlar yük vaqonunu və sərnişinləri soyub uzaqlaşırlar. Hadisədən xəbər tutan adamlar onların ardınca düşürlər və oğurlanan pulla qaçmaq istəyən dəstə meşədə təqib olunur.",
        },
        tr: {
            title: "Büyük Tren Soygunu",
            description:
                "Haydutlar bir yolcu trenini soyup ormana kaçar.",
            synopsis:
                "Bir çete, telgraf görevlisini treni durdurmaya zorlar. Haydutlar hem yük vagonunu hem de yolcuları soyup uzaklaşır. Haber yakındaki kasabaya ulaşınca bir grup peşlerine düşer ve çete ganimetle birlikte ormanda izini kaybettirmeye çalışır.",
        },
        ru: {
            title: "Большое ограбление поезда",
            description:
                "Бандиты грабят пассажирский поезд и скрываются в лесу.",
            synopsis:
                "Шайка заставляет телеграфиста остановить поезд, обчищает багажный вагон и грабит пассажиров. Когда телеграфиста находят, в окрестностях собирают отряд. Погоня уходит в лес, где грабители пытаются скрыться с деньгами.",
        },
    },
    22: {
        en: {
            title: "Tears of Steel",
            description:
                "Scientists and fighters revisit an old memory in an attempt to save Amsterdam from robots.",
            synopsis:
                "Years after a breakup near an Amsterdam bridge, a group of scientists and fighters gathers in a city under threat from robots. Their plan depends on recreating the moment the couple parted and changing how it is remembered. The short mixes live actors with computer-generated machines and environments.",
        },
        az: {
            title: "Polad göz yaşları",
            description:
                "Alimlər və döyüşçülər Amsterdamı robotlardan qurtarmaq üçün köhnə xatirəni canlandırırlar.",
            synopsis:
                "Amsterdam körpüsündə baş verən ayrılıqdan illər sonra şəhəri robotlar təhdid edir. Bir dəstə ayrılıq anını yenidən qurub onun necə xatırlandığını dəyişmək istəyir. Qısametrajlı film canlı aktyorları kompüterdə yaradılmış şəhər və maşınlarla birləşdirir.",
        },
        tr: {
            title: "Çelik Gözyaşları",
            description:
                "Bilim insanları ve savaşçılar, Amsterdam'ı robotlardan kurtarmak için eski bir anıyı canlandırır.",
            synopsis:
                "Amsterdam'daki bir köprüde yaşanan ayrılıktan yıllar sonra şehir robotların tehdidi altındadır. Bir ekip o anı yeniden kurup nasıl hatırlandığını değiştirmeyi umar. Kısa film, gerçek oyuncuları bilgisayarda yaratılmış makineler ve mekânlarla buluşturur.",
        },
        ru: {
            title: "Слёзы стали",
            description:
                "Учёные и бойцы воссоздают старое воспоминание, чтобы спасти Амстердам от роботов.",
            synopsis:
                "Спустя годы после расставания у амстердамского моста городу угрожают роботы. Команда пытается воссоздать тот момент и изменить память о нём. В короткометражке живые актёры соседствуют с компьютерными машинами и декорациями.",
        },
    },
    23: {
        en: {
            title: "The Cabinet of Dr. Caligari",
            description:
                "A showman and his sleepwalker arrive in a town where the streets are as crooked as the story.",
            synopsis:
                "At a fair, Dr. Caligari shows off Cesare, a sleepwalker who supposedly knows the future. After Cesare predicts a death, a visitor named Francis begins to connect the show to a series of crimes. His account unfolds in a town built from slanted walls, painted shadows, and crooked streets.",
        },
        az: {
            title: "Doktor Kaliqarinin kabineti",
            description:
                "Bir şəhərə gələn doktor Kaliqari yuxuda gələcəyi görən adamı nümayiş etdirir.",
            synopsis:
                "Yarmarkada doktor Kaliqari yuxugəzər Çezareni göstərir və onun gələcəyi bildiyini deyir. Çezare bir adamın ölümünü xəbər verəndə Fransis tamaşa ilə cinayətlər arasında əlaqə axtarır. Hekayə əyri küçələr və boyalı kölgələrdən qurulmuş şəhərdə cərəyan edir.",
        },
        tr: {
            title: "Doktor Caligari’nin Muayenehanesi",
            description:
                "Doktor Caligari, geleceği bildiğini söylediği bir uyurgezeri panayırda sergiler.",
            synopsis:
                "Doktor Caligari panayırda uyurgezer Cesare'yi gösterir. Cesare bir ölüm öngörünce Francis, gösteriyle kasabadaki suçlar arasında bağ kurmaya başlar. Olaylar eğri sokaklar, yamuk duvarlar ve boyanmış gölgelerle kurulmuş bir kasabada geçer.",
        },
        ru: {
            title: "Кабинет доктора Калигари",
            description:
                "Доктор Калигари показывает на ярмарке сомнамбулу, который якобы знает будущее.",
            synopsis:
                "На ярмарке Калигари демонстрирует сомнамбулу Чезаре. Когда тот предсказывает смерть, Фрэнсис начинает искать связь между представлением и преступлениями. История разворачивается среди кривых улиц, наклонных стен и нарисованных теней.",
        },
    },
    24: {
        en: {
            title: "Nosferatu",
            description:
                "Before Dracula had a cape and a ballroom, this vampire made an empty doorway frightening.",
            synopsis:
                "A property clerk named Hutter travels to a remote castle to sell a house to Count Orlok. The longer he stays, the more disturbing his host's habits become. When Orlok sets out for Hutter's hometown, unexplained deaths follow his ship, and Hutter's wife Ellen senses the danger drawing closer.",
        },
        az: {
            title: "Nosferatu",
            description:
                "Bir əmlak işçisi uzaq qalada qraf Orlokun qonağı olur.",
            synopsis:
                "Hutter qraf Orloka ev satmaq üçün uzaq qalaya gedir və ev sahibinin qəribə vərdişlərini sezir. Orlok gəmi ilə Hutterin şəhərinə yollananda arxasınca müəmmalı ölümlər gəlir. Hutterin həyat yoldaşı Ellen təhlükənin yaxınlaşdığını hiss edir.",
        },
        tr: {
            title: "Nosferatu",
            description:
                "Bir emlak görevlisi, uzak bir şatoda Kont Orlok'un konuğu olur.",
            synopsis:
                "Hutter bir ev satmak için Kont Orlok'un şatosuna gider. Ev sahibinin alışkanlıkları giderek daha ürkütücü görünür. Orlok gemiyle Hutter'in kasabasına doğru yola çıkınca açıklanamayan ölümler başlar ve Hutter'in eşi Ellen yaklaşan tehlikeyi sezer.",
        },
        ru: {
            title: "Носферату",
            description:
                "Служащий по имени Хуттер приезжает в далёкий замок графа Орлока.",
            synopsis:
                "Хуттер отправляется в замок продать графу Орлоку дом и замечает всё более тревожные привычки хозяина. Когда граф отплывает в город Хуттера, за кораблём тянется след загадочных смертей. Жена Хуттера Эллен чувствует надвигающуюся опасность.",
        },
    },
    25: {
        en: {
            title: "The Passion of Joan of Arc",
            description:
                "Dreyer puts the viewer across the table from Joan’s interrogators. Falconetti’s face does the work of a whole script.",
            synopsis:
                "Captured and brought before a church court, Joan of Arc faces a long series of questions about her visions and her faith. Her judges press her to withdraw what she says God told her. The film stays close to her face and the faces around her, making the trial feel painfully immediate.",
        },
        az: {
            title: "Janna d’Arkın iztirabları",
            description:
                "Janna d’Ark kilsə məhkəməsində inancını müdafiə edir.",
            synopsis:
                "Əsir alınan Janna d’Ark kilsə hakimlərinin qarşısına çıxarılır. Hakimlər gördüyü vəhylər barədə soruşur və dediklərindən dönməsini istəyirlər. Film Jannanın və onu dindirənlərin üzlərini yaxından göstərərək məhkəmənin gərginliyini izləyiciyə çatdırır.",
        },
        tr: {
            title: "Jeanne d’Arc’ın Tutkusu",
            description:
                "Jeanne d'Arc kilise mahkemesinde inancını savunur.",
            synopsis:
                "Esir düşen Jeanne d'Arc bir kilise mahkemesine çıkarılır. Yargıçlar gördüğü vahiyleri sorgular ve söylediklerinden dönmesi için baskı yapar. Film, Jeanne'ın ve onu sorgulayanların yüzlerine yaklaşarak duruşmanın gerginliğini hissettirir.",
        },
        ru: {
            title: "Страсти Жанны д’Арк",
            description:
                "Жанна д’Арк защищает свою веру перед церковным судом.",
            synopsis:
                "Пленённую Жанну допрашивают о её вере и видениях. Судьи требуют, чтобы она отказалась от своих слов. Камера следит за лицами Жанны и её обвинителей, и тяжесть происходящего передаётся через их взгляды и реакции.",
        },
    },
    26: {
        en: {
            title: "The Phantom Carriage",
            description:
                "A New Year’s ghost story in which the last person to die before midnight must drive Death’s carriage.",
            synopsis:
                "On New Year's Eve, a man recalls a legend that the last person to die before midnight must drive Death's carriage for the coming year. A fight brings him face to face with that story. As the night unfolds, he looks back on the people his drinking and cruelty have hurt.",
        },
        az: {
            title: "Xəyalət arabası",
            description:
                "Yeni il gecəsi bir adam ölüm arabası haqqında əfsanə ilə üzləşir.",
            synopsis:
                "İlin son gecəsində bir adam deyir ki, gecəyarısına qədər sonuncu ölən şəxs bir il Ölümün arabasını sürməlidir. Bir dava onu bu əfsanə ilə üz-üzə qoyur. Gecə irəlilədikcə içki və qəddarlığı ilə incitdiyi insanları xatırlayır.",
        },
        tr: {
            title: "Hayalet Araba",
            description:
                "Yılbaşı gecesi bir adam ölüm arabası efsanesiyle yüzleşir.",
            synopsis:
                "Yılın son gecesinde bir adam, gece yarısından önce en son ölen kişinin bir yıl boyunca Ölüm'ün arabasını süreceğini anlatır. Çıkan bir kavga onu efsaneyle karşı karşıya getirir. Gece ilerledikçe, içkisi ve acımasızlığı yüzünden incittiği insanları hatırlar.",
        },
        ru: {
            title: "Возница",
            description:
                "В новогоднюю ночь мужчина сталкивается с легендой о повозке Смерти.",
            synopsis:
                "По преданию, последний умерший до полуночи на Новый год целый год возит Смерть. После драки рассказчик сталкивается с этой легендой лицом к лицу. Ночь заставляет его вспомнить людей, которым он причинил боль пьянством и жестокостью.",
        },
    },
    28: {
        en: {
            title: "The Adventures of Prince Achmed",
            description:
                "Lotte Reiniger’s hand-cut silhouettes send a prince and a flying horse through the world of the Arabian Nights.",
            synopsis:
                "A sorcerer tricks Prince Achmed into riding a flying horse that carries him far from home. On his travels he meets Princess Pari Banu and crosses paths with a witch, a lamp, and the young Aladdin. Hand-cut silhouettes give the characters and places the look of a moving shadow play.",
        },
        az: {
            title: "Şahzadə Əhmədin macəraları",
            description:
                "Şahzadə Əhməd uçan atla sehrli bir səfərə çıxır.",
            synopsis:
                "Bir sehrbaz Əhmədi uçan ata minməyə aldadır. Evindən uzaqda şahzadə Pəri Banu, bir cadugər və Ələddinlə qarşılaşır. Kağızdan kəsilmiş fiqurlar bu sərgüzəştə hərəkətli kölgə tamaşası görkəmi verir.",
        },
        tr: {
            title: "Prens Ahmed’in Maceraları",
            description:
                "Prens Ahmed uçan bir atla büyülü bir yolculuğa çıkar.",
            synopsis:
                "Bir büyücü Ahmed'i uçan bir ata binmesi için kandırır. Evinden uzakta Prenses Pari Banu, bir cadı ve genç Alaaddin'le karşılaşır. Elle kesilmiş silüetler bu macerayı hareketli bir gölge oyununa dönüştürür.",
        },
        ru: {
            title: "Приключения принца Ахмеда",
            description:
                "Принц Ахмед отправляется в волшебное путешествие на летающем коне.",
            synopsis:
                "Колдун хитростью усаживает Ахмеда на летающего коня, который уносит его из дома. В пути принц встречает Пари Бану, ведьму и юного Аладдина. Вырезанные вручную силуэты придают приключению вид ожившего театра теней.",
        },
    },
    29: {
        en: {
            title: "A Trip to Mars (Himmelskibet)",
            description:
                "A crew expects to conquer Mars and instead finds a civilization committed to peace.",
            synopsis:
                "An explorer assembles a crew and takes an airship on a long voyage to Mars. The travelers arrive expecting to assert themselves, then discover a society that rejects violence. Their visit forces them to rethink the habits and assumptions they brought from Earth.",
        },
        az: {
            title: "Marsa səyahət (Himmelskibet)",
            description:
                "Marsı fəth edəcəyini düşünən heyət orada sülhsevər bir cəmiyyət tapır.",
            synopsis:
                "Bir səyyah heyət toplayıb hava gəmisi ilə Marsa yollanır. Öz güclərini göstərməyə hazır olan səyyahlar zorakılığı rədd edən insanlarla qarşılaşırlar. Səfər onları Yerdən gətirdikləri vərdişlər və düşüncələr barədə yenidən fikirləşməyə məcbur edir.",
        },
        tr: {
            title: "Mars’a Yolculuk (Himmelskibet)",
            description:
                "Mars'ı fethetmeyi bekleyen bir ekip, orada barışçı bir toplum bulur.",
            synopsis:
                "Bir kaşif, ekibini toplayıp bir hava gemisiyle Mars'a gider. Güçlerini göstermeyi bekleyen yolcular, şiddeti reddeden bir toplumla karşılaşır. Bu ziyaret, Dünya'dan getirdikleri alışkanlıkları ve düşünceleri gözden geçirmelerine yol açar.",
        },
        ru: {
            title: "Путешествие на Марс (Himmelskibet)",
            description:
                "Путешественники летят покорять Марс и находят миролюбивое общество.",
            synopsis:
                "Исследователь собирает команду и отправляется на Марс на воздушном корабле. Земляне готовятся навязать свои порядки, но встречают общество, которое отвергает насилие. Поездка заставляет их пересмотреть привычки и убеждения, привезённые с Земли.",
        },
    },
    30: {
        en: {
            title: "The Abyss (Afgrunden)",
            description:
                "Asta Nielsen’s screen debut follows a piano teacher who leaves her fiancé for a circus performer.",
            synopsis:
                "A piano teacher becomes engaged to a respectable young man while visiting the countryside. A circus performer catches her attention, and she leaves her fiancé to follow him into a life on the road. Asta Nielsen's performance follows the attraction as it turns into jealousy and trouble.",
        },
        az: {
            title: "Uçurum (Afgrunden)",
            description:
                "Piano müəlliməsi nişanlısını tərk edib sirk ifaçısının ardınca gedir.",
            synopsis:
                "Kənddə dincələn piano müəlliməsi gənc bir adamla nişanlanır. Sirk ifaçısı diqqətini çəkəndə onunla yol həyatına qoşulur. Asta Nilsenin ifası ilk cazibənin necə qısqanclığa və çətinliyə çevrildiyini göstərir.",
        },
        tr: {
            title: "Uçurum (Afgrunden)",
            description:
                "Bir piyano öğretmeni nişanlısını bırakıp bir sirk sanatçısının peşinden gider.",
            synopsis:
                "Kırda tatil yapan bir piyano öğretmeni genç bir adamla nişanlanır. Bir sirk sanatçısına ilgi duyunca onunla birlikte yollara düşer. Asta Nielsen, bu çekimin zamanla kıskançlığa ve sorunlara dönüşünü canlandırır.",
        },
        ru: {
            title: "Бездна (Afgrunden)",
            description:
                "Учительница музыки оставляет жениха и уезжает с цирковым артистом.",
            synopsis:
                "Во время отдыха за городом учительница музыки обручается с молодым человеком. Увлечение цирковым артистом заставляет её бросить жениха и пуститься в странствия. Аста Нильсен показывает, как первоначальная страсть оборачивается ревностью и бедой.",
        },
    },
    31: {
        en: {
            title: "Laborer’s Love",
            description:
                "A fruit seller uses his old carpentry skills to bring patients to a doctor and win the doctor’s consent to marry.",
            synopsis:
                "A former carpenter now sells fruit beside a doctor's practice. He wants to marry the doctor's daughter, and her father challenges him to bring more patients to the business. He puts his old trade to work on the stairs of a nearby building, with results that neither the neighbors nor the doctor expect.",
        },
        az: {
            title: "Fəhlənin məhəbbəti",
            description:
                "Meyvə satan dülgər həkimin qızı ilə evlənmək üçün bir hiylə qurur.",
            synopsis:
                "Keçmiş dülgər həkim məntəqəsinin yanında meyvə satır və həkimin qızına vurulur. Ata razılıq vermək üçün ondan daha çox xəstə gətirməsini istəyir. Dülgər qonşu binanın pilləkənlərində köhnə peşəsindən gözlənilməz şəkildə istifadə edir.",
        },
        tr: {
            title: "Bir İşçinin Aşkı",
            description:
                "Bir meyve satıcısı, doktorun kızıyla evlenmek için eski marangozluk becerisine başvurur.",
            synopsis:
                "Eskiden marangozluk yapan bir meyve satıcısı, yan dükkândaki doktorun kızına âşıktır. Doktor, evliliğe izin vermek için ondan daha çok hasta getirmesini ister. Genç adam komşu binanın merdivenlerinde kimsenin beklemediği bir değişiklik yapar.",
        },
        ru: {
            title: "Любовь рабочего",
            description:
                "Продавец фруктов прибегает к хитрости, чтобы жениться на дочери врача.",
            synopsis:
                "Бывший плотник продаёт фрукты рядом с врачебным кабинетом и хочет жениться на дочери доктора. Тот просит привести к нему побольше пациентов. Влюблённый применяет старые навыки на лестнице соседнего дома, удивляя жителей и врача.",
        },
    },
    32: {
        en: {
            title: "Kaliya Mardan",
            description:
                "Young Krishna confronts a serpent in the surviving portion of Dadasaheb Phalke’s silent film.",
            synopsis:
                "This surviving silent footage follows the young Krishna as he plays with his friends near a stretch of water ruled by the serpent Kaliya. When Krishna dives in, the others fear the worst. Dadasaheb Phalke uses early screen effects to stage their encounter.",
        },
        az: {
            title: "Kaliya Mardan",
            description:
                "Gənc Krişna suda yaşayan ilan Kaliya ilə üzləşir.",
            synopsis:
                "Sağ qalmış səssiz kadrlarda Krişna dostları ilə Kaliya adlı ilanın hökm sürdüyü suyun kənarında oynayır. O suya baş vuranda dostları qorxuya düşür. Dadasaheb Phalke qarşılaşmanı erkən kino effektləri ilə canlandırır.",
        },
        tr: {
            title: "Kaliya Mardan",
            description:
                "Genç Krişna, sulara hükmeden yılan Kaliya'yla karşılaşır.",
            synopsis:
                "Günümüze ulaşan sessiz görüntülerde Krişna, yılan Kaliya'nın yaşadığı suyun kıyısında arkadaşlarıyla oynar. Suya atlayınca arkadaşları en kötüsünden korkar. Dadasaheb Phalke, karşılaşmayı dönemin basit sinema efektleriyle canlandırır.",
        },
        ru: {
            title: "Калия Мардан",
            description:
                "Юный Кришна встречается со змеем Калией, владыкой водоёма.",
            synopsis:
                "В сохранившихся кадрах Кришна играет с друзьями у водоёма, где обитает змей Калия. Когда Кришна ныряет, друзья пугаются за него. Дадасахеб Пхалке показывает встречу с помощью ранних киноэффектов.",
        },
    },
    33: {
        en: {
            title: "Un Chien Andalou",
            description:
                "Luis Buñuel and Salvador Dalí trade a conventional plot for dream logic and images that stay with you.",
            synopsis:
                "A man sharpens a razor as a cloud moves across the Moon. From there, the film jumps between rooms, objects, and people with the uneasy logic of a dream. Luis Buñuel and Salvador Dalí let the images create connections for the viewer, often cutting away before a scene offers an explanation.",
        },
        az: {
            title: "Əndəlüs iti",
            description:
                "Bunüel və Dalinin səssiz filmi yuxu kimi bir-birinə bağlanan görüntülərdən qurulub.",
            synopsis:
                "Bulud Ayın önündən keçərkən bir kişi ülgücünü itiləyir. Sonra film otaqları, əşyaları və insanları yuxu məntiqi ilə bir-birinə bağlayır. Luis Bunüel və Salvador Dali izah vermək əvəzinə görüntülər arasında əlaqəni tamaşaçının özünə buraxırlar.",
        },
        tr: {
            title: "Bir Endülüs Köpeği",
            description:
                "Buñuel ile Dalí'nin sessiz filmi, birbirine rüya gibi bağlanan görüntülerden oluşur.",
            synopsis:
                "Bir bulut Ay'ın önünden geçerken bir adam usturasını biler. Film ardından odalar, eşyalar ve insanlar arasında bir rüyanın tekinsiz mantığıyla geçiş yapar. Luis Buñuel ve Salvador Dalí, görüntüler arasındaki bağı kurmayı seyirciye bırakır.",
        },
        ru: {
            title: "Андалузский пёс",
            description:
                "Немой фильм Бунюэля и Дали строится на образах, связанных как во сне.",
            synopsis:
                "Пока облако проходит перед Луной, мужчина точит бритву. Дальше фильм перескакивает между комнатами, предметами и людьми по тревожной логике сна. Луис Бунюэль и Сальвадор Дали оставляют зрителю самому искать связь между кадрами.",
        },
    },
    34: {
        en: {
            title: "The Legend of the Maiden Tower (Qız qalası)",
            description:
                "An early Azerbaijani feature dramatizes the tragic legend behind Baku’s Maiden Tower.",
            synopsis:
                "This early Azerbaijani silent feature turns one of Baku's best-known landmarks into the setting for a tragedy. A young woman is caught in a ruler's plans for her, and a tower becomes central to the choices she faces. The film preserves an early screen telling of the Maiden Tower legend.",
        },
        az: {
            title: "Qız qalası",
            description:
                "Bakının Qız qalası haqqında rəvayət erkən Azərbaycan filmində canlanır.",
            synopsis:
                "Azərbaycanın ilk səssiz filmlərindən biri Bakının məşhur qülləsini faciənin mərkəzinə gətirir. Bir hökmdarın planları gənc qadının həyatı ilə toqquşur və qala onun seçimlərində həlledici yer tutur. Film Qız qalası rəvayətinin erkən ekran yozumudur.",
        },
        tr: {
            title: "Kız Kulesi Efsanesi",
            description:
                "Bakü'deki Kız Kalesi efsanesi erken dönem Azerbaycan sinemasında canlanır.",
            synopsis:
                "Bu sessiz Azerbaycan filmi, Bakü'nün ünlü kulesini bir trajedinin merkezine yerleştirir. Genç bir kadın bir hükümdarın planlarının içine çekilir ve kule onun kararlarında önemli bir rol oynar. Film, Kız Kalesi efsanesinin beyazperdedeki erken yorumlarından biridir.",
        },
        ru: {
            title: "Легенда о Девичьей башне",
            description:
                "Легенда о бакинской Девичьей башне оживает в раннем азербайджанском фильме.",
            synopsis:
                "Один из ранних немых фильмов Азербайджана делает знаменитую башню Баку центром трагедии. Молодая женщина оказывается во власти планов правителя, и башня играет решающую роль в её судьбе. Это ранняя экранная версия городской легенды.",
        },
    },
    35: {
        en: {
            title: "All Quiet on the Western Front",
            description:
                "Schoolboys are talked into joining the German army. Lewis Milestone’s film follows them into the trenches.",
            synopsis:
                "Paul Bäumer and his classmates join the German army after a teacher urges them to fight for their country. In the trenches they learn to live with hunger, shelling, and the sudden loss of friends. Even a visit home leaves Paul feeling far removed from the people who sent him to war.",
        },
        az: {
            title: "Qərb cəbhəsində yenilik yoxdur",
            description:
                "Müəllimlərinin çağırışı ilə cəbhəyə gedən şagirdlər müharibənin gerçək üzü ilə qarşılaşırlar.",
            synopsis:
                "Paul və sinif yoldaşları müəllimlərinin təsiri ilə alman ordusuna yazılırlar. Səngərlərdə aclıq, atəş və dost itkisinin nə olduğunu görürlər. Paul evə qayıdanda onu müharibəyə yola salan adamların bu təcrübəni anlamadığını hiss edir.",
        },
        tr: {
            title: "Batı Cephesinde Yeni Bir Şey Yok",
            description:
                "Öğretmenlerinin çağrısıyla cepheye giden öğrenciler savaşın gerçek yüzüyle karşılaşır.",
            synopsis:
                "Paul ve sınıf arkadaşları, öğretmenlerinin telkiniyle Alman ordusuna yazılır. Siperlerde açlıkla, bombardımanla ve arkadaş kayıplarıyla karşılaşırlar. Paul eve döndüğünde kendisini savaşa gönderen insanlarla arasında büyük bir mesafe olduğunu hisseder.",
        },
        ru: {
            title: "На Западном фронте без перемен",
            description:
                "Школьники идут на фронт по призыву учителя и узнают, что такое война.",
            synopsis:
                "Пауль и его одноклассники записываются в германскую армию после речи учителя. В окопах их ждут голод, обстрелы и гибель друзей. Даже возвращение домой не избавляет Пауля от чувства, что пославшие его на войну люди не понимают пережитого.",
        },
    },
    36: {
        en: {
            title: "The Blue Angel (Der blaue Engel)",
            description:
                "A professor goes to a cabaret to catch his students and comes away infatuated with its star, played by Marlene Dietrich.",
            synopsis:
                "Professor Rath visits a nightclub to catch his students watching the singer Lola Lola. He becomes a regular himself and makes a decision that costs him the standing he once had at school. Life with the troupe soon exposes how little of his old authority travels with him.",
        },
        az: {
            title: "Mavi mələk (Der blaue Engel)",
            description:
                "Professor kabaredə müğənni Lola Lolaya vurulur və əvvəlki həyatını arxada qoyur.",
            synopsis:
                "Professor Rat şagirdlərini yaxalamaq üçün gecə klubuna gəlir. Burada müğənni Lola Lolanı görüb özü klubun daimi qonağına çevrilir. Məktəbdəki mövqeyini itirən professor yeni həyatında əvvəlki nüfuzundan çox az şey qaldığını görür.",
        },
        tr: {
            title: "Mavi Melek (Der blaue Engel)",
            description:
                "Bir profesör kabare şarkıcısı Lola Lola'ya âşık olup eski hayatını geride bırakır.",
            synopsis:
                "Profesör Rath, öğrencilerini yakalamak için bir gece kulübüne gider. Lola Lola'yı dinledikten sonra kendisi de kulübün müdavimi olur. Okuldaki konumunu yitiren profesör, toplulukla yaşarken eski otoritesinin artık pek işe yaramadığını görür.",
        },
        ru: {
            title: "Голубой ангел (Der blaue Engel)",
            description:
                "Профессор увлекается певицей Лолой Лолой и оставляет прежнюю жизнь.",
            synopsis:
                "Профессор Рат приходит в кабаре, чтобы застать там учеников. Увидев певицу Лолу Лолу, он сам становится завсегдатаем. Потеряв положение в школе, Рат быстро понимает, что в артистической труппе прежний авторитет ему ничем не поможет.",
        },
    },
    37: {
        en: {
            title: "Animal Crackers",
            description:
                "A stolen painting gives the Marx Brothers an excuse to dismantle a respectable house party.",
            synopsis:
                "A grand house party welcomes the explorer Captain Spaulding and puts a valuable painting on display. Several guests have their own plans for the picture, and the switches and thefts pile up through the evening. The Marx Brothers keep derailing the investigation with songs, insults, and arguments that go nowhere.",
        },
        az: {
            title: "Heyvan formalı krakerlər",
            description:
                "Bahalı rəsmin oğurlanması ziyafəti Marks qardaşlarının komediyasına çevirir.",
            synopsis:
                "Böyük ziyafətdə səyyah kapitan Spoldinqi qarşılayır və qiymətli tablo nümayiş etdirirlər. Qonaqların rəsmə dair ayrı planları var, ona görə də gecə boyunca tablolar dəyişdirilir və yoxa çıxır. Marks qardaşları mahnılar və mübahisələrlə araşdırmanı dayanmadan pozurlar.",
        },
        tr: {
            title: "Hayvan Şekilli Krakerler",
            description:
                "Değerli bir tablonun çalınması, daveti Marx Kardeşler komedisine çevirir.",
            synopsis:
                "Büyük bir ev davetinde kâşif Kaptan Spaulding ağırlanır ve değerli bir tablo sergilenir. Konukların tabloyla ilgili ayrı planları vardır ve gece boyunca eserler yer değiştirip kaybolur. Marx Kardeşler şarkılar ve tartışmalarla soruşturmayı sürekli aksatır.",
        },
        ru: {
            title: "Крекеры в виде животных",
            description:
                "Кража картины превращает светский приём в комедию братьев Маркс.",
            synopsis:
                "На приёме в честь путешественника капитана Сполдинга выставляют ценную картину. У нескольких гостей на неё свои планы, и весь вечер полотна исчезают и меняются местами. Братья Маркс срывают расследование песнями, колкостями и бесконечными спорами.",
        },
    },
    38: {
        en: {
            title: "Morocco",
            description:
                "Marlene Dietrich plays a nightclub singer drawn to a legionnaire. The cabaret scene is worth the visit alone.",
            synopsis:
                "Cabaret singer Amy Jolly arrives in Morocco and takes a job performing for soldiers and locals. She falls for a French Foreign Legion recruit, while a wealthy admirer offers her a more secure future. The Legion's next orders force her to decide which life she is willing to follow.",
        },
        az: {
            title: "Mərakeş",
            description:
                "Mərakeşdə kabare müğənnisi əsgərə aşiq olur və gələcəyini seçməli olur.",
            synopsis:
                "Emi Colli Mərakeşə gəlib kabaredə işə başlayır. Fransız Xarici Legionunda xidmət edən bir əsgərə vurulur, varlı pərəstişkarı isə ona daha təminatlı həyat təklif edir. Legion yeni əmr alanda Emi hansı yolu tutacağına qərar verməlidir.",
        },
        tr: {
            title: "Fas",
            description:
                "Fas'ta bir kabare şarkıcısı bir askere âşık olur ve geleceği hakkında seçim yapmak zorunda kalır.",
            synopsis:
                "Amy Jolly, Fas'a gelip bir kabarede çalışmaya başlar. Fransız Yabancı Lejyonu'ndaki bir askere âşık olurken varlıklı bir hayranı ona daha güvenli bir gelecek sunar. Lejyon yeni emirler aldığında Amy hangi hayatı seçmek istediğine karar verir.",
        },
        ru: {
            title: "Марокко",
            description:
                "Певица кабаре в Марокко влюбляется в легионера и решает, какой жизни хочет.",
            synopsis:
                "Эми Джолли приезжает в Марокко и начинает выступать в кабаре. Она влюбляется в бойца Иностранного легиона, а состоятельный поклонник предлагает ей спокойное будущее. Новый приказ легиону заставляет Эми определиться, за кем она готова последовать.",
        },
    },
    39: {
        en: {
            title: "King of Jazz",
            description:
                "A two-color Technicolor revue makes room for giant props, dancers, cartoon animation and an early Bing Crosby appearance.",
            synopsis:
                "Bandleader Paul Whiteman hosts a revue that moves from animated comedy to dance numbers and elaborate sets. Singers and orchestral performances share the stage with oversized props and a two-color Technicolor palette. A large-scale performance of Rhapsody in Blue is among the film's musical showcases.",
        },
        az: {
            title: "Caz kralı",
            description:
                "Pol Uaytmanın musiqili revüsü orkestri, rəqsi və animasiyanı birləşdirir.",
            synopsis:
                "Orkestr rəhbəri Pol Uaytman animasiyadan rəqs nömrələrinə keçən bir tamaşa təqdim edir. Müğənnilər, nəhəng dekorlar və iki rəngli Technicolor ona fərqli görkəm verir. Musiqi nömrələri arasında «Rhapsody in Blue» əsərinin böyük səhnə ifası da var.",
        },
        tr: {
            title: "Caz Kralı",
            description:
                "Paul Whiteman'ın müzikli revüsü orkestra, dans ve animasyonu bir araya getirir.",
            synopsis:
                "Orkestra şefi Paul Whiteman, animasyonlu komediden dans numaralarına uzanan bir gösteri sunar. Şarkıcılara büyük dekorlar ve iki renkli Technicolor eşlik eder. Gösterinin öne çıkan bölümlerinden biri geniş kadrolu Rhapsody in Blue yorumudur.",
        },
        ru: {
            title: "Король джаза",
            description:
                "Ревю Пола Уайтмена соединяет оркестр, танцы и анимацию.",
            synopsis:
                "Оркестр Пола Уайтмена ведёт зрителя от рисованной комедии к танцевальным номерам. На сцене появляются певцы и огромные декорации, а цвет передаётся двухцветным Technicolor. Одним из главных номеров становится масштабное исполнение «Рапсодии в стиле блюз».",
        },
    },
    40: {
        en: {
            title: "Anna Christie",
            description:
                "Greta Garbo’s first sound film brings Eugene O’Neill’s story of a daughter returning to her father’s barge to the screen.",
            synopsis:
                "Anna returns to her father, a barge captain she has barely seen since childhood. She falls for a sailor he rescues and starts to imagine a new life on the water. As their relationship deepens, she has to decide how much to tell a man who knows almost nothing about her past.",
        },
        az: {
            title: "Anna Kristi",
            description:
                "Anna uzun ayrılıqdan sonra atasının barjına qayıdır və yeni həyat ümidini tapır.",
            synopsis:
                "Anna uşaqlıqdan bəri az gördüyü atasının yanına gəlir. Atasının xilas etdiyi dənizçiyə vurulanda su üzərində yeni bir gələcək təsəvvür edir. Münasibətləri yaxınlaşdıqca keçmişi barədə ona nə qədər danışacağına qərar verməlidir.",
        },
        tr: {
            title: "Anna Christie",
            description:
                "Anna yıllar sonra babasının mavnasına döner ve yeni bir hayat kurmayı düşünür.",
            synopsis:
                "Anna, çocukluğundan beri pek görmediği babasının yanına gelir. Babasının sudan kurtardığı bir denizciye âşık olunca su üzerinde yeni bir hayat hayal eder. Yakınlaştıkça, geçmişi hakkında neler anlatacağına karar vermesi gerekir.",
        },
        ru: {
            title: "Анна Кристи",
            description:
                "Анна возвращается на баржу отца, которого почти не видела с детства.",
            synopsis:
                "Анна вновь встречается с отцом, капитаном баржи. Она влюбляется в моряка, которого тот спасает, и начинает мечтать о новой жизни на воде. Чем ближе они становятся, тем труднее Анне решить, сколько рассказать о своём прошлом.",
        },
    },
    41: {
        en: {
            title: "Hell’s Angels",
            description:
                "Three friends are split apart by World War I. The aerial stunts are the draw in Howard Hughes’s oversized production.",
            synopsis:
                "Brothers Roy and Monte become British pilots during the First World War, while their German friend Karl serves on the other side. Their friendship and rivalries carry into military life, where each faces different orders and loyalties. The film builds to aerial combat staged with real aircraft.",
        },
        az: {
            title: "Cəhənnəm mələkləri",
            description:
                "Birinci Dünya müharibəsi üç dostu hava döyüşlərində ayrı tərəflərə salır.",
            synopsis:
                "Roy və Monte qardaşları Britaniya aviasiyasında pilot olurlar. Alman dostları Karl isə qarşı tərəfdə xidmət edir. Dostluqları və köhnə rəqabətləri müharibədə yeni sınaqdan keçir, hava döyüşləri isə filmdə həqiqi təyyarələrlə çəkilib.",
        },
        tr: {
            title: "Cehennem Melekleri",
            description:
                "Birinci Dünya Savaşı üç arkadaşı hava savaşının farklı taraflarına sürükler.",
            synopsis:
                "Roy ve Monte kardeşler İngiliz ordusunda pilot olurken Alman arkadaşları Karl karşı tarafta görev yapar. Eski dostluk ve rekabetleri, farklı bağlılıklar ve emirlerle sınanır. Hava çatışmaları gerçek uçaklarla çekilmiştir.",
        },
        ru: {
            title: "Ангелы ада",
            description:
                "Первая мировая разводит троих друзей по разные стороны воздушной войны.",
            synopsis:
                "Братья Рой и Монте становятся лётчиками британской армии, а их немецкий друг Карл служит у противника. Их дружба и соперничество проходят испытание приказами и верностью своим странам. Воздушные бои снимались с настоящими самолётами.",
        },
    },
    42: {
        en: {
            title: "The Big Trail",
            description:
                "A wagon train crosses rivers and mountains in a widescreen western that gave John Wayne his first leading role.",
            synopsis:
                "A young scout guides a wagon train west while watching for the men he suspects killed an old friend. The settlers have to get their wagons and animals across rivers, plains, and mountain country. The scout's private pursuit keeps crossing paths with the decisions that affect the entire group.",
        },
        az: {
            title: "Böyük yol",
            description:
                "Gənc bələdçi köçkün karvanını qərbə apararkən köhnə dostunun qatillərini axtarır.",
            synopsis:
                "Səfər boyunca köçkünlər arabaları və heyvanları çaylardan, düzənlərdən və dağlardan keçirməlidirlər. Onların bələdçisi isə dostunun ölümündən şübhələndiyi adamları izləyir. Bu şəxsi axtarış getdikcə bütün karvanı maraqlandıran qərarlarla kəsişir.",
        },
        tr: {
            title: "Büyük Yol",
            description:
                "Genç bir kılavuz, batıya giden konvoyu yönetirken eski dostunun katillerini arar.",
            synopsis:
                "Yerleşimciler arabalarını ve hayvanlarını nehirlerden, ovalardan ve dağlardan geçirmek zorundadır. Kılavuzlarıysa eski bir dostunun ölümünden şüphelendiği kişileri izler. Bu kişisel arayış, giderek bütün konvoyun kaderini etkileyecek kararlarla kesişir.",
        },
        ru: {
            title: "Большая тропа",
            description:
                "Молодой проводник ведёт обоз на запад и ищет убийц своего друга.",
            synopsis:
                "Переселенцы переправляют повозки и скот через реки, равнины и горы. Проводник следит за людьми, которых подозревает в гибели старого друга. Его личные поиски начинают влиять на решения, от которых зависит весь обоз.",
        },
    },
    43: {
        en: {
            title: "The Big House",
            description:
                "A newcomer shares a cell with two hardened prisoners as their overcrowded prison heads toward a riot.",
            synopsis:
                "A young man convicted of manslaughter enters a crowded prison and shares a cell with two experienced inmates. He soon finds himself caught between the guards and prisoners planning a breakout. With little room or privacy, even a small betrayal can change the balance inside the cellblock.",
        },
        az: {
            title: "Böyük ev",
            description:
                "Yeni məhbus dolu həbsxanada qaçış planının ortasına düşür.",
            synopsis:
                "Adam ölümünə görə məhkum edilmiş gənc iki təcrübəli məhbusla eyni kameraya salınır. Tezliklə qaçış hazırlayan adamlarla nəzarətçilər arasında qalır. Hamının bir-birini izlədiyi bu yerdə kiçik bir xəyanət belə tarazlığı dəyişə bilər.",
        },
        tr: {
            title: "Büyük Ev",
            description:
                "Yeni bir mahkûm, kalabalık cezaevinde kaçış planının ortasında kalır.",
            synopsis:
                "Bir adamın ölümüne neden olduğu için hüküm giyen genç, iki deneyimli mahkûmla aynı hücreye konur. Kısa sürede kaçışı planlayan mahkûmlarla gardiyanlar arasında sıkışır. Kimsenin özel alanı olmadığı bu yerde küçük bir ihanet bile dengeleri bozabilir.",
        },
        ru: {
            title: "Большой дом",
            description:
                "Новичок в переполненной тюрьме оказывается в центре плана побега.",
            synopsis:
                "Молодого человека осуждают за непредумышленное убийство и сажают в камеру с двумя опытными заключёнными. Вскоре он зажат между надзирателями и готовящими побег сокамерниками. В такой тесноте даже небольшое предательство способно изменить всё.",
        },
    },
    44: {
        en: {
            title: "Murder!",
            description:
                "A juror in a murder trial doubts the guilty verdict and starts investigating for himself in an early Hitchcock sound film.",
            synopsis:
                "An actress is found beside a dead colleague and is convicted after a jury weighs the evidence. Sir John, one of the jurors, regrets going along with the others and starts asking his own questions. His search brings him back to the acting company, where many people have learned to play a convincing part.",
        },
        az: {
            title: "Qətl!",
            description:
                "Andlı iclasçı qətl hökmündən şübhələnib öz araşdırmasına başlayır.",
            synopsis:
                "Bir aktrisanı ölmüş həmkarının yanında tapıb qətldə təqsirli bilirlər. Hökmə razılaşmış andlı iclasçı ser Con sonradan qərarına şübhə edir. Cavab axtarışı onu aktyorların başqalarını inandırmaqda mahir olduğu teatr truppasına qaytarır.",
        },
        tr: {
            title: "Cinayet!",
            description:
                "Bir jüri üyesi cinayet hükmünden şüphelenip kendi soruşturmasını başlatır.",
            synopsis:
                "Ölü bir meslektaşının yanında bulunan oyuncu cinayetten hüküm giyer. Jüri üyesi Sir John, çoğunluğa uyduğuna pişman olup kendi sorularını sormaya başlar. İzler onu insanların ikna edici roller oynamayı bildiği tiyatro topluluğuna götürür.",
        },
        ru: {
            title: "Убийство!",
            description:
                "Присяжный сомневается в обвинительном приговоре и начинает своё расследование.",
            synopsis:
                "Актрису находят рядом с мёртвой коллегой и признают виновной. Присяжный сэр Джон жалеет, что согласился с остальными, и берётся выяснить правду сам. Поиски возвращают его в труппу, где каждый умеет убедительно играть свою роль.",
        },
    },
    45: {
        en: {
            title: "Free and Easy",
            description:
                "Buster Keaton’s first talkie sends a small-town beauty queen and her hapless manager onto a Hollywood studio lot.",
            synopsis:
                "A beauty contest winner heads to Hollywood with her mother and an inexperienced manager named Elmer. He tries to help her get a break, but finds himself disrupting rehearsals and film sets wherever he goes. The studio's cameras eventually give him a kind of attention he never planned for.",
        },
        az: {
            title: "Qayğısız həyat",
            description:
                "Gözəllik müsabiqəsinin qalibi təcrübəsiz meneceri ilə Hollivuda gedir.",
            synopsis:
                "Gənc qalib anası və meneceri Elmerlə şansını kino aləmində sınamağa yollanır. Elmer ona rol tapmağa çalışarkən məşqlərə və çəkilişlərə mane olur. Nəhayət, studiya kameraları gözlənilmədən onun özünə diqqət çəkir.",
        },
        tr: {
            title: "Rahat ve Kaygısız",
            description:
                "Bir güzellik yarışmasının galibi, deneyimsiz menajeriyle Hollywood'a gider.",
            synopsis:
                "Genç kadın, annesi ve menajeri Elmer'le sinema dünyasında şansını denemeye gider. Elmer ona rol bulmaya çalışırken provaları ve çekimleri karıştırır. Stüdyonun kameraları sonunda hiç beklemediği biçimde kendisine çevrilir.",
        },
        ru: {
            title: "Вольный и беспечный",
            description:
                "Победительница конкурса красоты едет в Голливуд с неопытным менеджером.",
            synopsis:
                "Девушка отправляется в Голливуд с матерью и менеджером Элмером. Он пытается устроить её в кино, но мешает репетициям и съёмкам. В конце концов камеры студии обращают внимание на самого Элмера, хотя он этого совсем не планировал.",
        },
    },
    46: {
        en: {
            title: "Within Our Gates",
            description:
                "A teacher travels north to raise money for a Black school. Oscar Micheaux’s surviving feature confronts the violence behind her story.",
            synopsis:
                "Teacher Sylvia Landry travels north to find funding for a Southern school that serves Black children. Her campaign brings help from an unexpected source, while parts of her own family history emerge. Oscar Micheaux uses Sylvia's journey to confront racism, unequal schooling, and the violence that shaped her life.",
        },
        az: {
            title: "Qapılarımızın içində",
            description:
                "Müəllimə qaradərili uşaqların məktəbinə vəsait toplamaq üçün şimala gedir.",
            synopsis:
                "Silviya Landri cənubdakı məktəbi ayaqda saxlamaq üçün şimalda dəstək axtarır. Kömək gözləmədiyi bir yerdən gəlir və onun ailə tarixinin gizli qalan hissələri açılır. Oskar Mişo bu yolçuluqla irqçilik və təhsil bərabərsizliyinin nəticələrini göstərir.",
        },
        tr: {
            title: "Kapılarımızın Ardında",
            description:
                "Bir öğretmen, siyah çocukların okuluna kaynak bulmak için kuzeye gider.",
            synopsis:
                "Sylvia Landry güneydeki bir okulun ayakta kalması için kuzeyde destek arar. Yardım beklemediği bir yerden gelirken ailesinin geçmişi de açığa çıkar. Oscar Micheaux, onun hikâyesi üzerinden ırkçılığı ve eğitim eşitsizliğini ele alır.",
        },
        ru: {
            title: "В наших воротах",
            description:
                "Учительница едет на север искать деньги для школы чернокожих детей.",
            synopsis:
                "Сильвия Лэндри ищет на севере средства для школы на юге страны. Помощь приходит откуда не ждали, а прошлое её семьи постепенно раскрывается. Оскар Мишо через историю Сильвии говорит о расизме, неравенстве в образовании и насилии.",
        },
    },
    47: {
        en: {
            title: "The Hitch-Hiker",
            description:
                "Two fishermen pick up a stranger and spend the rest of Ida Lupino’s tight desert noir looking for a chance to escape.",
            synopsis:
                "Two friends heading out to fish pick up a stranger on the road and find themselves held at gunpoint. He forces them to drive through the desert while the police search for him. Their best chance to escape may come during one of the long stretches in which he barely looks away.",
        },
        az: {
            title: "Avtostopçu",
            description:
                "Balığa gedən iki dost yoldan götürdükləri silahlı adamın girovuna çevrilir.",
            synopsis:
                "İki dost balıq tutmağa gedərkən yad bir adama maşında yer verir. Yolçu silah çəkib onları səhradan keçməyə məcbur edir. Polis onu axtararkən dostlar gözünü onlardan çəkməyən adamdan qaçmaq üçün fürsət gözləyirlər.",
        },
        tr: {
            title: "Otostopçu",
            description:
                "Balığa giden iki arkadaş, arabalarına aldıkları silahlı adamın rehinesi olur.",
            synopsis:
                "İki arkadaş yolda bir yabancıyı arabalarına alır. Adam silah çekip onları çölün içinden geçmeye zorlar. Polis onu ararken arkadaşlar, kendilerinden gözünü ayırmayan yolcudan kaçmak için bir fırsat bekler.",
        },
        ru: {
            title: "Автостопщик",
            description:
                "Двое друзей подбирают попутчика и становятся его заложниками.",
            synopsis:
                "По пути на рыбалку двое друзей берут в машину незнакомца. Тот достаёт оружие и заставляет их ехать через пустыню. Пока полиция ищет преступника, друзья ждут редкого момента, когда он отвлечётся.",
        },
    },
    48: {
        en: {
            title: "Under Western Stars",
            description:
                "Roy Rogers’s first starring role finds a singing cowboy taking his town’s water dispute all the way to Washington.",
            synopsis:
                "A drought leaves ranchers desperate for water while a private company controls the local supply. Roy Rogers plays a singing cowboy who runs for Congress and tries to bring the problem before officials in Washington. To be heard there, he has to show what the shortage is doing to his neighbors.",
        },
        az: {
            title: "Qərb ulduzları altında",
            description:
                "Mahnı oxuyan kovboy su problemini həll etmək üçün Vaşinqtona üz tutur.",
            synopsis:
                "Quraqlıq fermerləri susuz qoyur, yerli su təchizatı isə özəl şirkətin əlindədir. Roy Rocersin canlandırdığı kovboy Konqresə namizəd olur. Vaşinqtonda sözünü eşitdirmək üçün su qıtlığının qonşularına necə təsir etdiyini göstərməlidir.",
        },
        tr: {
            title: "Batı Yıldızlarının Altında",
            description:
                "Şarkı söyleyen bir kovboy, su sorununu çözmek için Washington'a gider.",
            synopsis:
                "Kuraklık çiftlikleri susuz bırakır, su kaynaklarınıysa özel bir şirket denetler. Roy Rogers'ın canlandırdığı kovboy Kongre'ye aday olur. Washington'da sesini duyurmak için su kıtlığının komşularının hayatını nasıl değiştirdiğini göstermek zorundadır.",
        },
        ru: {
            title: "Под звёздами Запада",
            description:
                "Поющий ковбой добивается решения местного спора о воде в Вашингтоне.",
            synopsis:
                "Из-за засухи владельцам ранчо не хватает воды, а местные запасы контролирует частная компания. Герой Роя Роджерса баллотируется в Конгресс. Чтобы в Вашингтоне его услышали, он показывает, как нехватка воды сказывается на соседях.",
        },
    },
    49: {
        en: {
            title: "St. Louis Blues",
            description:
                "Blues singer Bessie Smith gives her only film performance in a two-reel drama built around the W. C. Handy song.",
            synopsis:
                "Bessie, played by blues singer Bessie Smith, discovers that the man she loves has been seeing someone else. Later, in a crowded bar, she sings about what he has put her through while the room listens and responds. The short builds its story around W. C. Handy's song.",
        },
        az: {
            title: "Sent-Luis blüzü",
            description:
                "Bessi Smit qəlb ağrısını blyuz mahnısı ilə ifadə edir.",
            synopsis:
                "Bessi sevdiyi adamın başqası ilə görüşdüyünü öyrənir. Sonra dolu bir barda başına gələnləri mahnı ilə danışır, qonaqlar isə onu dinləyib cavab verirlər. Qısametrajlı film Uilyam Hendinin blyuzu üzərində qurulub.",
        },
        tr: {
            title: "St. Louis Blues",
            description:
                "Bessie Smith kalp kırıklığını bir blues şarkısıyla dile getirir.",
            synopsis:
                "Bessie sevdiği adamın başka biriyle görüştüğünü öğrenir. Daha sonra kalabalık bir barda yaşadıklarını şarkıyla anlatır, dinleyenler de ona karşılık verir. Kısa film, W. C. Handy'nin blues bestesi etrafında kuruludur.",
        },
        ru: {
            title: "Блюз Сент-Луиса",
            description:
                "Бесси Смит рассказывает о разбитом сердце на языке блюза.",
            synopsis:
                "Бесси узнаёт, что её любимый встречается с другой. Позже в переполненном баре она поёт о своей боли, а посетители слушают и отвечают ей. В основе короткометражки лежит блюз У. К. Хэнди.",
        },
    },
    50: {
        en: {
            title: "Popeye the Sailor Meets Sindbad the Sailor",
            description:
                "Popeye washes ashore on Sindbad’s island and has to fight his way through some of the Fleischer studio’s richest sets.",
            synopsis:
                "On his island, Sindbad boasts that he is the greatest sailor alive. A giant bird wrecks Popeye's ship and carries off Olive Oyl, leading Popeye into Sindbad's territory to rescue her. The two sailors face off among oversized creatures and scenery that gives the cartoon an unusual sense of depth.",
        },
        az: {
            title: "Dənizçi Popay Sindbadla qarşılaşır",
            description:
                "Popay Zeytun xanımı xilas etmək üçün Sindbadın adasına çıxır.",
            synopsis:
                "Sindbad özünü dünyanın ən güclü dənizçisi sayır. Nəhəng quş Popayın gəmisini dağıdıb Zeytun xanımı qaçıranda Popay xilasetməyə tələsir. İki dənizçinin qarşılaşması iri məxluqlar və dərinlik yaradan dekorlar arasında baş tutur.",
        },
        tr: {
            title: "Temel Reis Denizci Sinbad’la Karşılaşıyor",
            description:
                "Temel Reis, Safinaz'ı kurtarmak için Sinbad'ın adasına çıkar.",
            synopsis:
                "Sinbad dünyanın en büyük denizcisi olmakla övünür. Dev bir kuş Temel Reis'in gemisini batırıp Safinaz'ı kaçırınca Temel Reis adaya gider. İki denizci, iri yaratıkların ve üç boyutlu görünen dekorların arasında karşı karşıya gelir.",
        },
        ru: {
            title: "Моряк Попай встречает Синдбада-морехода",
            description:
                "Попай высаживается на острове Синдбада, чтобы спасти Олив Ойл.",
            synopsis:
                "Синдбад хвастается, что он величайший моряк на свете. Огромная птица разбивает корабль Попая и уносит Олив Ойл. Попай идёт выручать её, и моряки встречаются среди гигантских существ и объёмных декораций.",
        },
    },
    51: {
        en: {
            title: "The House I Live In",
            description:
                "Frank Sinatra interrupts a recording session to talk to a group of boys about religious prejudice.",
            synopsis:
                "Frank Sinatra leaves a recording session and sees a group of boys picking on another child because of his religion. He stops to talk with them about what it means to share a country with people who worship differently. His conversation leads into the song that gives the short its title.",
        },
        az: {
            title: "Yaşadığım ev",
            description:
                "Frenk Sinatra bir qrup uşaqla dini ayrı-seçkilik barədə danışır.",
            synopsis:
                "Səs yazısından çıxan Sinatra bir neçə oğlanın başqa uşağı dininə görə sıxışdırdığını görür. Uşaqlara inancları fərqli olan insanların eyni ölkədə yaşaması barədə danışır. Söhbət qısametrajlı filmə ad verən mahnı ilə davam edir.",
        },
        tr: {
            title: "Yaşadığım Ev",
            description:
                "Frank Sinatra bir grup çocukla dinî ayrımcılık üzerine konuşur.",
            synopsis:
                "Bir kayıt sonrası Sinatra, bir çocuğun inancı yüzünden arkadaşları tarafından dışlandığını görür. Çocuklara farklı inançlardan insanların aynı ülkeyi paylaşması üzerine konuşur. Sohbet, kısa filme adını veren şarkıyla devam eder.",
        },
        ru: {
            title: "Дом, в котором я живу",
            description:
                "Фрэнк Синатра разговаривает с ребятами о религиозных предрассудках.",
            synopsis:
                "Выйдя из студии звукозаписи, Синатра видит, как мальчики дразнят другого ребёнка из-за его веры. Он говорит с ними о том, как люди разных убеждений живут в одной стране. Разговор переходит в песню, давшую фильму название.",
        },
    },
    52: {
        en: {
            title: "The Middleton Family at the New York World’s Fair",
            description:
                "A family’s visit to the 1939 World’s Fair is a time capsule of how Americans were sold the future.",
            synopsis:
                "An American family visits the 1939 New York World's Fair and spends the day seeing displays about electricity, industry, and life in the future. Their daughter weighs the advice of two very different men. The family story gives Westinghouse a way to show what it hoped technology would mean at home.",
        },
        az: {
            title: "Middlton ailəsi Nyu-York Ümumdünya Sərgisində",
            description:
                "Bir ailə 1939-cu il Nyu-York Ümumdünya sərgisində gələcəyə nəzər salır.",
            synopsis:
                "Middltonlar elektrik, sənaye və gələcəyin evi haqqında sərgiləri gəzirlər. Ailənin qızı iki fərqli adamın məsləhəti arasında qalır. Vestinqhaus ailə hekayəsi vasitəsilə texnologiyanın gündəlik həyatı necə dəyişəcəyini təsəvvür edir.",
        },
        tr: {
            title: "Middleton Ailesi New York Dünya Fuarı’nda",
            description:
                "Bir aile 1939 New York Dünya Fuarı'nda geleceğe göz atar.",
            synopsis:
                "Middleton ailesi elektrik, sanayi ve geleceğin eviyle ilgili sergileri dolaşır. Ailenin kızı, iki farklı adamın tavsiyesini tartar. Westinghouse, aile hikâyesi üzerinden teknolojinin gündelik hayatı nasıl değiştirebileceğini anlatır.",
        },
        ru: {
            title: "Семья Миддлтон на Всемирной выставке в Нью-Йорке",
            description:
                "Семья знакомится с будущим на Всемирной выставке 1939 года в Нью-Йорке.",
            synopsis:
                "Миддлтоны осматривают выставки об электричестве, промышленности и будущем быте. Дочь прислушивается к советам двух очень разных людей. Через семейную историю компания Westinghouse показывает, какое место технология может занять в доме.",
        },
    },
    53: {
        en: {
            title: "Modesta",
            description:
                "A group of women in rural Puerto Rico organizes against the way their husbands treat them.",
            synopsis:
                "In rural Puerto Rico, Modesta and her neighbors begin talking about the way they are treated in their homes. Their conversations become a group effort to change what their husbands expect of them. The film follows the practical steps the women take and the resistance they face as they organize.",
        },
        az: {
            title: "Modesta",
            description:
                "Puerto-Rikoda bir qrup qadın evdə onlarla rəftarı dəyişdirmək üçün birləşir.",
            synopsis:
                "Kənddə yaşayan Modesta və qonşuları ərlərinin davranışı barədə danışmağa başlayırlar. Söhbətlər tədricən birlikdə görülən işə çevrilir. Film qadınların atdığı addımları və təşkilatlananda qarşılaşdıqları müqaviməti izləyir.",
        },
        tr: {
            title: "Modesta",
            description:
                "Porto Riko'da kadınlar, evde gördükleri muameleyi değiştirmek için birleşir.",
            synopsis:
                "Kırsalda yaşayan Modesta ve komşuları, eşlerinin onlara karşı davranışlarını konuşmaya başlar. Sohbetleri zamanla ortak bir girişime dönüşür. Film, kadınların attığı adımları ve örgütlenirken karşılaştıkları direnci izler.",
        },
        ru: {
            title: "Модеста",
            description:
                "Женщины в Пуэрто-Рико объединяются, чтобы изменить отношение к ним дома.",
            synopsis:
                "Модеста и её соседки в сельской местности начинают обсуждать обращение с ними в семье. Постепенно разговоры перерастают в совместные действия. Фильм показывает, что делают женщины и с каким сопротивлением сталкиваются, когда решают действовать сообща.",
        },
    },
    54: {
        en: {
            title: "Master Hands",
            description:
                "A camera follows metal through a Chevrolet factory, from casting to a finished car on the assembly line.",
            synopsis:
                "The camera follows a Chevrolet through the factory that makes it, starting with molten metal and ending on the assembly line. Workers, presses, and conveyor belts fill the frame. Made as an industrial film, it also records the pace and physical work that went into building a car in the 1930s.",
        },
        az: {
            title: "Usta əllər",
            description:
                "Sənaye filmi 1930-cu illərdə bir Chevrolet avtomobilinin yığılmasını izləyir.",
            synopsis:
                "Kamera maye metaldan çıxan hissələri zavod boyunca izləyir və hazır avtomobilin konveyerdən çıxmasını göstərir. Kadrları fəhlələr, preslər və maşınlar doldurur. Film bir avtomobilin hazırlanmasına sərf olunan fiziki əməyi və sürəti qeydə alır.",
        },
        tr: {
            title: "Usta Eller",
            description:
                "Bir sanayi filmi, 1930'larda bir Chevrolet'nin fabrikada üretilişini gösterir.",
            synopsis:
                "Kamera, erimiş metalden başlayan üretimi montaj hattından çıkan otomobile kadar izler. İşçiler, presler ve taşıma bantları kadraja girer. Film, bir otomobilin yapımında gereken fiziksel emeği ve fabrikanın hızını kayda alır.",
        },
        ru: {
            title: "Руки мастеров",
            description:
                "Промышленный фильм прослеживает сборку автомобиля Chevrolet в 1930-е годы.",
            synopsis:
                "Камера показывает весь путь от расплавленного металла до готовой машины на конвейере. В кадре рабочие, прессы и движущиеся ленты. Промышленная съёмка сохраняет представление о скорости и тяжести труда на автомобильном заводе той эпохи.",
        },
    },
    55: {
        en: {
            title: "The Memphis Belle: A Story of a Flying Fortress",
            description:
                "William Wyler’s wartime documentary follows a B-17 crew through one more mission, filmed in color.",
            synopsis:
                "A documentary crew follows the men of the Memphis Belle, an American B-17 bomber flying missions over Europe in the Second World War. The film shows the crew preparing on the ground, taking up their stations, and flying through danger. Much of the color footage was shot during wartime operations.",
        },
        az: {
            title: "Memfis gözəli: Uçan qalanın hekayəsi",
            description:
                "Müharibə sənədli filmi B-17 təyyarəsinin heyətini Avropa üzərində izləyir.",
            synopsis:
                "Çəkiliş qrupu İkinci Dünya müharibəsində tapşırıqlara çıxan Memphis Belle bombardmançı təyyarəsinin heyətini izləyir. Filmdə uçuşa hazırlıq, heyətin təyyarədəki işi və döyüşün təhlükələri görünür. Rəngli kadrların çoxu real əməliyyatlar zamanı çəkilib.",
        },
        tr: {
            title: "Memphis Belle: Bir Uçan Kalenin Hikâyesi",
            description:
                "Savaş belgeseli, bir B-17 mürettebatını Avrupa üzerindeki görevlerinde izler.",
            synopsis:
                "Çekim ekibi, İkinci Dünya Savaşı'nda görev yapan Memphis Belle bombardıman uçağının mürettebatını takip eder. Film, yerdeki hazırlığı ve uçuş sırasında yaşananları gösterir. Renkli görüntülerin büyük bölümü gerçek savaş görevleri sırasında çekilmiştir.",
        },
        ru: {
            title: "Мемфисская красотка: История летающей крепости",
            description:
                "Военный документальный фильм следит за экипажем бомбардировщика B-17 над Европой.",
            synopsis:
                "Съёмочная группа наблюдает за экипажем Memphis Belle во время заданий Второй мировой войны. Фильм показывает подготовку на земле, работу на борту и опасности в воздухе. Значительную часть цветных кадров сняли во время боевых вылетов.",
        },
    },
    56: {
        en: {
            title: "All My Babies: A Midwife’s Own Story",
            description:
                "Georgia midwife Mary Francis Hill Coley cares for two families in a documentary originally made to train other midwives.",
            synopsis:
                "Georgia midwife Mary Francis Hill Coley visits expectant mothers and prepares their families for births at home. The camera follows her as she checks on the women, gathers supplies, and helps care for two newborns. Made to train other midwives, the film shows how much of her work happens before and after delivery.",
        },
        az: {
            title: "Bütün körpələrim: Bir mamaçanın öz hekayəsi",
            description:
                "Corciyada çalışan mama iki ailəni evdə doğuşa hazırlayır.",
            synopsis:
                "Meri Frensis Hill Koli hamilə qadınları ziyarət edir, ləvazimat toplayır və iki yeni doğulmuş körpənin qayğısına qalır. Başqa mamaları öyrətmək üçün hazırlanmış film onun işinin doğuşdan xeyli əvvəl başladığını və sonra da davam etdiyini göstərir.",
        },
        tr: {
            title: "Tüm Bebeklerim: Bir Ebenin Kendi Hikâyesi",
            description:
                "Georgia'da çalışan bir ebe, iki aileyi evde doğuma hazırlar.",
            synopsis:
                "Mary Francis Hill Coley, anne adaylarını ziyaret eder, malzeme toplar ve iki yenidoğanın bakımına yardım eder. Diğer ebeleri eğitmek için hazırlanan belgesel, bu mesleğin doğumdan önce ve sonra gerektirdiği emeği gösterir.",
        },
        ru: {
            title: "Все мои малыши: Рассказ акушерки",
            description:
                "Акушерка из Джорджии помогает двум семьям подготовиться к домашним родам.",
            synopsis:
                "Мэри Фрэнсис Хилл Коули навещает беременных, собирает принадлежности и помогает заботиться о двух новорождённых. Учебный фильм для акушерок показывает, сколько работы приходится на время до родов и после них.",
        },
    },
    57: {
        en: {
            title: "Duck and Cover",
            description:
                "Bert the Turtle makes an unlikely mascot for an American civil-defense lesson from the early Cold War.",
            synopsis:
                "Bert the Turtle pulls into his shell when he sees danger, introducing schoolchildren to a Civil Defense drill from the early Cold War. Scenes at school, at home, and outdoors show the response officials wanted children to practice. The short captures how the threat of nuclear attack entered everyday classroom life.",
        },
        az: {
            title: "Əyil və sığın",
            description:
                "Bert adlı tısbağa uşaqlara Soyuq müharibə dövrünün mülki müdafiə qaydasını öyrədir.",
            synopsis:
                "Təhlükə görəndə qabığına çəkilən Bert məktəblilərə nüvə hücumu zamanı nə etməyi göstərir. Məktəb, ev və küçədə çəkilən səhnələr həmin məşqi gündəlik həyatın bir hissəsi kimi təqdim edir. Film nüvə qorxusunun sinif otağına necə girdiyini göstərir.",
        },
        tr: {
            title: "Çök ve Korun",
            description:
                "Kaplumbağa Bert, çocuklara Soğuk Savaş döneminin sivil savunma tatbikatını öğretir.",
            synopsis:
                "Tehlike anında kabuğuna çekilen Bert, okul çocuklarına nükleer saldırı durumunda uygulanacak yöntemi tanıtır. Okulda, evde ve sokakta geçen sahneler tatbikatı günlük hayatın parçası olarak gösterir. Film, nükleer tehdidin sınıflara nasıl yansıdığını kayda alır.",
        },
        ru: {
            title: "Пригнись и укройся",
            description:
                "Черепаха Берт знакомит детей с правилами гражданской обороны времён холодной войны.",
            synopsis:
                "Прячась в панцирь при опасности, Берт показывает школьникам, как им предлагали действовать при угрозе ядерного удара. Сцены дома, в школе и на улице превращают инструктаж в часть повседневной жизни. Так ядерная тревога входит в обычный школьный день.",
        },
    },
    58: {
        en: {
            title: "Trance and Dance in Bali",
            description:
                "An ethnographic film documents a Balinese performance of the kris dance and the trance that accompanies it.",
            synopsis:
                "Margaret Mead and Gregory Bateson's film records Balinese performers taking part in a ritual drama that includes the kris dance. As the dance progresses, some performers enter a trance while others guide and watch them. Narration describes the ceremony as the camera follows it around the performance space.",
        },
        az: {
            title: "Balidə trans və rəqs",
            description:
                "Sənədli film Balidə kris rəqsi ilə müşayiət olunan ayini qeydə alır.",
            synopsis:
                "Marqaret Mid və Qreqori Beytsonun kamerası Bali ifaçılarının mərasimini izləyir. Kris rəqsi davam etdikcə bəzi ifaçılar transa düşür, digərləri onlara kömək edir. Səhnələrin üzərindən səslənən şərh ayinin gedişini izah edir.",
        },
        tr: {
            title: "Bali’de Trans ve Dans",
            description:
                "Belgesel, Bali'de kris dansının da yer aldığı bir töreni kayda alır.",
            synopsis:
                "Margaret Mead ve Gregory Bateson'un kamerası Balili sanatçıların törensel gösterisini izler. Kris dansı ilerledikçe kimi dansçılar transa girer, diğerleri onlara eşlik eder. Anlatıcı, kamera tören alanında dolaşırken gördüğümüz sahneleri açıklar.",
        },
        ru: {
            title: "Транс и танец на Бали",
            description:
                "Документальный фильм снимает балийский обряд с танцем крис.",
            synopsis:
                "Камера Маргарет Мид и Грегори Бейтсона следит за участниками балийского ритуала. Во время танца крис одни исполнители входят в транс, другие поддерживают их. Закадровый рассказ поясняет, что происходит в разных частях площадки.",
        },
    },
    59: {
        en: {
            title: "Elephants Dream",
            description:
                "Two people explore a machine that seems to rearrange itself around them. Blender’s first open movie leaves its mysteries intact.",
            synopsis:
                "Proog leads the younger Emo through a vast machine full of cables, switches, and rooms that seem to change shape. Proog thinks he understands the rules that keep them safe. Emo's questions get harder to answer as what each of them sees begins to differ.",
        },
        az: {
            title: "Fillərin yuxusu",
            description:
                "İki yolçu dəyişkən otaqları olan nəhəng maşını gəzir.",
            synopsis:
                "Pruq gənc Emonu naqillər, açarlar və formasını dəyişən otaqlarla dolu maşından keçirir. O, onları qoruyan qaydaları bildiyini düşünür. Lakin Emonun gördükləri onun gördüklərindən fərqləndikcə gəncin suallarına cavab vermək çətinləşir.",
        },
        tr: {
            title: "Fillerin Rüyası",
            description:
                "İki yolcu, odaları sürekli şekil değiştiren dev bir makineyi keşfeder.",
            synopsis:
                "Proog, genç Emo'yu kablolar, düğmeler ve şekil değiştiren odalarla dolu bir makinede gezdirir. Proog onları güvende tutan kuralları bildiğini düşünür. İkisinin aynı şeyleri görmediği anlaşıldıkça Emo'nun sorularını yanıtlamak zorlaşır.",
        },
        ru: {
            title: "Мечта слонов",
            description:
                "Двое путешественников исследуют машину с меняющими форму комнатами.",
            synopsis:
                "Проог ведёт молодого Эмо через огромную машину, полную кабелей, переключателей и меняющихся помещений. Проог уверен, что знает правила безопасности. Отвечать на вопросы Эмо становится всё труднее, когда выясняется, что каждый видит своё.",
        },
    },
    60: {
        en: {
            title: "Cosmos Laundromat: First Cycle",
            description:
                "A sheep on a desolate island meets a salesman with a device that can deliver an entirely different life.",
            synopsis:
                "Franck, a sheep on an isolated island, has reached the point where he no longer wants his life to continue as it is. A fast-talking stranger named Victor offers him a device and the chance to live a different life. Franck's first decision sends him somewhere he could never have imagined.",
        },
        az: {
            title: "Kosmik camaşırxana: İlk dövr",
            description:
                "Tənha adadakı qoyuna başqa həyat yaşamaq üçün qəribə bir fürsət verilir.",
            synopsis:
                "Frank həyatından bezmiş bir qoyundur və təcrid olunmuş adada yaşayır. Viktor adlı çoxdanışan yad adam ona bir cihaz və tamam fərqli bir həyatı sınamaq imkanı təklif edir. Frankın ilk seçimi onu təsəvvürünə gəlməyən bir yerə aparır.",
        },
        tr: {
            title: "Kozmik Çamaşırhane: İlk Döngü",
            description:
                "Issız bir adadaki koyuna bambaşka bir hayat yaşama fırsatı sunulur.",
            synopsis:
                "Frank, yalnız bir adada süren hayatından bıkmıştır. Victor adında çok konuşan bir yabancı, ona bir cihazla birlikte başka bir hayat deneme fırsatı sunar. Frank'ın ilk kararı onu aklına bile gelmeyecek bir yere götürür.",
        },
        ru: {
            title: "Космическая прачечная: Первый цикл",
            description:
                "Овце на одиноком острове предлагают попробовать совсем другую жизнь.",
            synopsis:
                "Баран Франк устал от жизни на отдалённом острове. Разговорчивый незнакомец по имени Виктор предлагает ему устройство и возможность всё изменить. Первое же решение отправляет Франка туда, куда он и представить себе не мог.",
        },
    },
    61: {
        en: {
            title: "Glass Half",
            description:
                "Two art critics wander a gallery, argue about what they see and find each other harder to read than the paintings.",
            synopsis:
                "Two art critics meet in a gallery and give wildly different reactions to the same paintings. They talk over each other in an invented language, so their arguments play out through gestures, expressions, and tone. The longer they spend together, the more the visit becomes about what they notice in each other.",
        },
        az: {
            title: "Yarım stəkan",
            description:
                "İki sənət tənqidçisi qalereyada eyni rəsmlər haqqında mübahisə edir.",
            synopsis:
                "Qalereyada tanış olan tənqidçilər tablolara tam fərqli reaksiya verirlər. Uydurma dildə danışdıqlarına görə mübahisəni jestlərindən, üz ifadələrindən və səslərindən anlayırıq. Birlikdə vaxt keçirdikcə ziyarət rəsmlər qədər bir-birilərini anlamaq haqqında olur.",
        },
        tr: {
            title: "Yarım Bardak",
            description:
                "İki sanat eleştirmeni galeride aynı tabloları görüp tartışmaya başlar.",
            synopsis:
                "Galeride karşılaşan iki eleştirmen tablolara bambaşka tepkiler verir. Uydurma bir dil konuştukları için tartışmalarını jestlerden, yüz ifadelerinden ve ses tonlarından anlarız. Birlikte vakit geçirdikçe konu tablolar kadar birbirlerini anlamaya da dönüşür.",
        },
        ru: {
            title: "Полстакана",
            description:
                "Два критика спорят о картинах в галерее.",
            synopsis:
                "Встретившись в галерее, критики совершенно по-разному воспринимают одни и те же полотна. Они говорят на выдуманном языке, и спор передают интонации, мимика и жесты. Со временем им становится труднее понять друг друга, чем сами картины.",
        },
    },
    62: {
        en: {
            title: "Coffee Run",
            description:
                "A woman revisits the shared routines and abrupt changes of a relationship, with coffee running through the memories.",
            synopsis:
                "A woman moves through memories of a relationship, from the excitement of getting to know someone to the small routines they build together. Coffee keeps appearing at different points in their time together. The short runs through those moments in one continuous movement, making days and years pass in a few minutes.",
        },
        az: {
            title: "Qəhvə dalınca",
            description:
                "Bir qadın münasibətinin xatirələrini fincan-fincan yenidən yaşayır.",
            synopsis:
                "Qadın bir münasibətin ilk həyəcanından gündəlik vərdişlərinə qədər müxtəlif anlarını xatırlayır. Bu anların hər birində qəhvə yenidən görünür. Fasiləsiz bir hərəkətə bənzəyən qısametrajlı film bir neçə dəqiqənin içinə günləri və illəri sığışdırır.",
        },
        tr: {
            title: "Kahve Peşinde",
            description:
                "Bir kadın, ilişkisinin anılarını fincan fincan yeniden yaşar.",
            synopsis:
                "Genç kadın, bir ilişkinin ilk heyecanını ve zamanla oluşan küçük alışkanlıkları hatırlar. Anılarının farklı yerlerinde kahve yeniden ortaya çıkar. Kısa film, günleri ve yılları kesintisiz görünen bir hareketin içinde birkaç dakikaya sığdırır.",
        },
        ru: {
            title: "За кофе",
            description:
                "Героиня вспоминает отношения, в которых снова и снова появляется кофе.",
            synopsis:
                "Женщина перебирает воспоминания от волнения первого знакомства до привычек совместной жизни. В разные моменты рядом с ней оказывается чашка кофе. Короткометражка соединяет эти эпизоды непрерывным движением, вмещая годы в несколько минут.",
        },
    },
    63: {
        en: {
            title: "Charge",
            description:
                "A man slips into a facility to steal a battery. The robots guarding it make this a very short heist with very high stakes.",
            synopsis:
                "In a city short on energy, a man makes his way into a heavily guarded facility to take a battery. His path through the building attracts the attention of its robotic security. The short gives him little time to explain himself, letting his destination show why the risk was worth taking.",
        },
        az: {
            title: "Enerji yükü",
            description:
                "Bir kişi enerji qıtlığı yaşayan şəhərdə robotların qoruduğu batareyanı götürməyə çalışır.",
            synopsis:
                "Enerjisi azalan şəhərdə bir adam möhkəm qorunan binaya sızır. Məqsədi batareyanı götürməkdir, ancaq robot mühafizəçilər onu görürlər. Film qəhrəmanın səbəblərini uzun-uzadı izah etmək əvəzinə hara getdiyini göstərir.",
        },
        tr: {
            title: "Şarj",
            description:
                "Bir adam enerji sıkıntısı çeken şehirde robotların koruduğu bir bataryayı almaya çalışır.",
            synopsis:
                "Enerjinin azaldığı şehirde bir adam sıkı korunan bir tesise girer. Bataryaya ulaşmaya çalışırken güvenlik robotlarının dikkatini çeker. Kısa film, neden bu riske girdiğini konuşmalarla açıklamak yerine adamın ulaşmak istediği yeri gösterir.",
        },
        ru: {
            title: "Заряд",
            description:
                "Мужчина пытается забрать батарею из здания, которое охраняют роботы.",
            synopsis:
                "В городе с нехваткой энергии мужчина проникает на охраняемый объект. Он хочет забрать батарею, но привлекает внимание роботов. Короткометражка почти ничего не объясняет словами: о причинах риска говорит место, куда он спешит.",
        },
    },
    64: {
        en: {
            title: "Wing It!",
            description:
                "A cat’s homebrew flight experiment goes sideways when a dog decides to help.",
            synopsis:
                "A cat tries to turn a homemade flying machine into something that can actually get off the ground. A dog comes along eager to help before the cat has worked out all the details. Their test sends the invention in a direction neither of them thought to plan for.",
        },
        az: {
            title: "Qanad aç!",
            description:
                "Bir pişiyin uçuş sınağı it köməyə gələndə gözlənilməz istiqamət alır.",
            synopsis:
                "Pişik evdə düzəltdiyi uçuş aparatını havaya qaldırmaq istəyir. Hər şeyi tam ölçüb-biçməmiş kömək etməyə can atan bir it ortaya çıxır. Aparatın ilk sınağı ixtiranı ikisindən heç birinin planlaşdırmadığı səmtə aparır.",
        },
        tr: {
            title: "Kanat Aç!",
            description:
                "Bir kedinin uçuş deneyi, bir köpek yardıma gelince beklenmedik bir yön alır.",
            synopsis:
                "Kedi, evde yaptığı uçan makineyi gerçekten havalandırmaya çalışır. Ayrıntıları bitiremeden yardıma hevesli bir köpek çıkagelir. İlk deneme, icadı ikisinin de planlamadığı bir yöne götürür.",
        },
        ru: {
            title: "Расправь крылья!",
            description:
                "Лётный эксперимент кота идёт наперекосяк, когда ему решает помочь пёс.",
            synopsis:
                "Кот пытается поднять в воздух самодельную машину. Пока он разбирается с последними деталями, появляется пёс, готовый немедленно помочь. Испытание уводит изобретение совсем не туда, куда оба рассчитывали.",
        },
    },
    65: {
        en: {
            title: "Singularity",
            description:
                "Blender Studio gives a space adventure the texture of a painting, with brushstrokes visible even as the camera moves.",
            synopsis:
                "A space journey unfolds in an animated world that keeps the marks and texture of a painting. Brushstrokes remain visible on characters and scenery as they move, giving even the broadest views a handmade look. The short uses that look to carry its adventure from close encounters to wide views of space.",
        },
        az: {
            title: "Sinqulyarlıq",
            description:
                "Kosmos macərası fırça izləri görünən animasiya dünyasında cərəyan edir.",
            synopsis:
                "Bu kosmik səfərdə qəhrəmanlar və mənzərələr hərəkət etsələr də, üzərlərində rəsm fırçasının izləri qalır. Hətta geniş kosmos kadrları əl işi təsiri bağışlayır. Qısa film bu üslubu həm yaxın qarşılaşmalarda, həm də ucsuz-bucaqsız mənzərələrdə qoruyur.",
        },
        tr: {
            title: "Tekillik",
            description:
                "Bir uzay macerası, fırça izlerinin görüldüğü bir animasyon dünyasında geçer.",
            synopsis:
                "Bu yolculukta karakterler ve manzaralar hareket ederken üzerlerindeki fırça izleri silinmez. En geniş uzay görüntüleri bile elde boyanmış gibi durur. Kısa film, bu görünümü yakın karşılaşmalardan uçsuz bucaksız kozmik manzaralara kadar sürdürür.",
        },
        ru: {
            title: "Сингулярность",
            description:
                "Космическое путешествие разворачивается в анимационном мире с видимыми мазками краски.",
            synopsis:
                "Герои и пейзажи движутся, сохраняя следы кисти. Даже самые широкие планы космоса выглядят нарисованными вручную. Этот приём связывает близкие встречи героев с огромными пространствами, через которые проходит их путешествие.",
        },
    },
    66: {
        en: {
            title: "Meridian",
            description:
                "A veteran detective looks into the disappearance of his own officers and finds an answer with the logic of a nightmare.",
            synopsis:
                "A detective investigating the disappearance of his officers follows the case into unfamiliar territory. The evidence leads him through dark spaces where the usual rules of an investigation begin to fail. The short keeps the explanations spare, using sound and shifting light to show how unreliable his surroundings have become.",
        },
        az: {
            title: "Meridian",
            description:
                "Əməkdaşlarının yoxa çıxmasını araşdıran detektiv getdikcə yad bir dünyaya düşür.",
            synopsis:
                "Detektiv itkin düşmüş əməkdaşlarının izinə çıxır və tanımadığı qaranlıq yerlərə gedir. Orada araşdırmanın adi qaydaları işə yaramır. Qısa film izahları azaldıb işıq və səslə qəhrəmanın ətrafına niyə etibar edə bilmədiyini göstərir.",
        },
        tr: {
            title: "Meridyen",
            description:
                "Ekibinin kayboluşunu araştıran bir dedektif, giderek yabancı bir dünyanın içine girer.",
            synopsis:
                "Dedektif kayıp polislerin izini sürerken karanlık ve yabancı mekânlara ulaşır. Burada bir soruşturmanın alışıldık kuralları işlememeye başlar. Film açıklamaları kısa tutar ve çevrenin güvenilmezliğini değişen ışık ve sesle hissettirir.",
        },
        ru: {
            title: "Меридиан",
            description:
                "Разыскивая пропавших коллег, детектив попадает в незнакомый и тревожный мир.",
            synopsis:
                "Следуя за уликами, детектив оказывается в тёмных местах, где привычные правила расследования перестают работать. Фильм обходится минимумом объяснений. Свет и звук показывают, как окружающий мир становится для героя всё менее надёжным.",
        },
    },
    67: {
        en: {
            title: "Aimless Bullet",
            description:
                "In postwar Seoul, a clerk and his younger brother struggle to keep their family afloat.",
            synopsis:
                "A clerk and his younger brother struggle to earn a living in Seoul after the Korean War. At home, several generations depend on their wages while each brother looks for his own way out. Their choices reveal how the war still shapes work, family life, and the possibilities open to them.",
        },
        az: {
            title: "Sərgərdan güllə",
            description:
                "Müharibədən sonrakı Seulda iki qardaş ailəsini dolandırmağa çalışır.",
            synopsis:
                "Bir məmur və kiçik qardaşı Koreya müharibəsindən sonra Seulda pul qazanmağın yolunu axtarırlar. Evdə bir neçə nəslin dolanışığı onların üzərinə düşür. Bir-birindən fərqli qərarları müharibənin ailə həyatına və gələcəklərinə hələ də təsir etdiyini göstərir.",
        },
        tr: {
            title: "Başıboş Kurşun",
            description:
                "Savaş sonrası Seul'de iki kardeş ailelerini geçindirmeye çalışır.",
            synopsis:
                "Bir memur ve küçük kardeşi Kore Savaşı'nın ardından Seul'de para kazanmanın yollarını arar. Evde birkaç kuşak geçimini onlara borçludur. İki kardeşin farklı kararları, savaşın iş ve aile hayatını hâlâ nasıl biçimlendirdiğini gösterir.",
        },
        ru: {
            title: "Шальная пуля",
            description:
                "В послевоенном Сеуле два брата пытаются прокормить семью.",
            synopsis:
                "Служащий и его младший брат с трудом зарабатывают на жизнь после Корейской войны. Дома от их денег зависят несколько поколений. Разные решения братьев показывают, насколько сильно война всё ещё влияет на работу, семью и представления о будущем.",
        },
    },
    68: {
        en: {
            title: "The Coachman",
            description:
                "A widowed coachman raises four children in a city that is moving on from horses.",
            synopsis:
                "A widowed coachman earns a living with a horse and carriage while bringing up four children in Seoul. As the city changes around him, his work becomes less secure and his children face problems of their own. He tries to keep the family together even as they begin to choose different paths.",
        },
        az: {
            title: "Faytonçu",
            description:
                "Dul faytonçu dəyişən Seulda dörd övladını böyüdür.",
            synopsis:
                "Seulda at arabası sürən bir ata dörd uşağını tək böyüdür. Şəhər dəyişdikcə peşəsindən dolanmaq çətinləşir və övladlarının da öz qayğıları ortaya çıxır. Ata, hər biri ayrı yol seçməyə başlayanda ailəni bir yerdə saxlamağa çalışır.",
        },
        tr: {
            title: "Arabacı",
            description:
                "Dul bir faytoncu, değişen Seul'de dört çocuğunu büyütmeye çalışır.",
            synopsis:
                "Seul'de fayton sürerek geçinen bir baba dört çocuğunu tek başına yetiştirir. Şehir değiştikçe işi güvencesizleşir ve çocukların da kendi sorunları ortaya çıkar. Her biri farklı yönlere giderken baba aileyi bir arada tutmaya çalışır.",
        },
        ru: {
            title: "Кучер",
            description:
                "Овдовевший кучер растит четверых детей в меняющемся Сеуле.",
            synopsis:
                "Отец зарабатывает, управляя конной повозкой, и один растит четверых детей. Город меняется, заработок становится ненадёжным, а дети сталкиваются с собственными проблемами. Когда каждый начинает выбирать свой путь, отец старается сохранить семью.",
        },
    },
    69: {
        en: {
            title: "A Hometown in Heart",
            description:
                "A boy living at a mountain temple hopes a visiting widow will give him a home.",
            synopsis:
                "A boy living at a mountain temple dreams of being reunited with his mother. When a widow visits, her kindness gives him a reason to hope he might have a home away from the temple. The monks around him have to decide what is best for a child already attached to two possible lives.",
        },
        az: {
            title: "Ürəyimdəki vətən",
            description:
                "Dağ məbədində yaşayan oğlan ona ev verə biləcək bir qadınla tanış olur.",
            synopsis:
                "Məbəddə böyüyən balaca oğlan anası ilə yenidən görüşməyi arzulayır. Məbədi ziyarət edən dul qadının mehribanlığı uşağa başqa bir evdə yaşamaq ümidi verir. Rahiblər isə iki fərqli həyata bağlanan uşaq üçün nəyin yaxşı olduğunu düşünürlər.",
        },
        tr: {
            title: "Kalbimdeki Memleket",
            description:
                "Dağ tapınağında yaşayan bir çocuk, kendisine yuva olabilecek bir kadınla tanışır.",
            synopsis:
                "Tapınakta büyüyen küçük çocuk annesine kavuşmayı hayal eder. Ziyarete gelen dul bir kadının ilgisi, ona tapınak dışında bir yuva umudu verir. Keşişler, iki farklı hayata bağlanmış çocuk için en iyi yolu bulmaya çalışır.",
        },
        ru: {
            title: "Родина в сердце",
            description:
                "Мальчик из горного храма надеется обрести дом рядом с доброй вдовой.",
            synopsis:
                "Мальчик растёт при храме и мечтает снова увидеть мать. Доброта приехавшей вдовы даёт ему надежду на жизнь вне храма. Монахам предстоит решить, что лучше для ребёнка, который уже привязался к двум возможным судьбам.",
        },
    },
    70: {
        en: {
            title: "Kanehsatake: 270 Years of Resistance",
            description:
                "Alanis Obomsawin films from behind the barricades during the 1990 standoff over Kanien’kéhaka land in Quebec.",
            synopsis:
                "Alanis Obomsawin films from behind the barricades during the 1990 standoff over Kanien'kéhaka land near Oka, Quebec. The documentary stays with the people defending the land as negotiations and confrontations unfold around them. Their accounts connect those weeks to a longer history of disputes over the same territory.",
        },
        az: {
            title: "Kanehsatake: 270 illik müqavimət",
            description:
                "Sənədli film 1990-cı ildə Kvebekdə torpaq uğrunda qarşıdurmanı barrikadaların arxasından izləyir.",
            synopsis:
                "Alanis Obomsavin Kvebekin Oka şəhəri yaxınlığında kaniyenkehaka xalqının torpaq mübarizəsini çəkir. Danışıqlar və qarşıdurmalar davam edərkən film torpağı qoruyanların yanında qalır. Onların sözləri həmin həftələri ərazi üzərində daha uzun sürən mübahisələrlə bağlayır.",
        },
        tr: {
            title: "Kanehsatake: 270 Yıllık Direniş",
            description:
                "Belgesel, 1990'da Quebec'teki toprak mücadelesini barikatların arkasından izler.",
            synopsis:
                "Alanis Obomsawin, Oka yakınlarındaki Kanien’kéhaka toprak anlaşmazlığını barikatların içinden kayda alır. Görüşmeler ve çatışmalar sürerken kamera topraklarını savunanların yanında kalır. Anlatılanlar, o haftaları bölgedeki daha uzun bir mücadeleyle ilişkilendirir.",
        },
        ru: {
            title: "Канехсатаке: 270 лет сопротивления",
            description:
                "Документальный фильм наблюдает за земельным противостоянием в Квебеке из-за баррикад.",
            synopsis:
                "Аланис Обомсавин снимает участников конфликта вокруг земли каньенкехака возле Оки в 1990 году. Пока идут переговоры и столкновения, камера остаётся с защитниками территории. Их рассказы связывают те недели с давней историей споров за эту землю.",
        },
    },
    71: {
        en: {
            title: "The Corporation",
            description:
                "An investigative documentary asks what happens when corporations gain the legal rights of people.",
            synopsis:
                "This documentary takes the legal idea of a corporation as a person and asks how that person behaves. Interviews with business leaders, workers, critics, and activists give it several ways to answer. It follows that question into decisions about labor, the environment, and who carries the cost of doing business.",
        },
        az: {
            title: "Korporasiya",
            description:
                "Bu sənədli film şirkətlərə insan kimi hüquq veriləndə yaranan nəticələri araşdırır.",
            synopsis:
                "Film şirkətin hüquqi şəxs sayılması fikrindən çıxış edir və belə bir qurumun necə davrandığını soruşur. İşçilərin, rəhbərlərin və fəalların fikirləri fərqli mənzərələr açır. Araşdırma əmək şəraitinə, ətraf mühitə və biznes qərarlarının xərclərini kimin ödədiyinə toxunur.",
        },
        tr: {
            title: "Şirket",
            description:
                "Belgesel, şirketlere kişi statüsü verildiğinde bunun sonuçlarını inceler.",
            synopsis:
                "Film, şirketlerin tüzel kişi sayılması fikrinden yola çıkar ve bu kişinin nasıl davrandığını sorar. Yöneticiler, çalışanlar ve aktivistler farklı cevaplar verir. Belgesel bu soruyu çalışma koşulları, çevre ve şirket kararlarının bedelini kimin ödediği üzerinden izler.",
        },
        ru: {
            title: "Корпорация",
            description:
                "Документальный фильм спрашивает, что происходит, когда корпорацию наделяют правами лица.",
            synopsis:
                "Авторы берут юридическое понятие корпорации как лица и спрашивают, каким характером оно обладает. Руководители, работники и активисты предлагают разные ответы. Фильм связывает этот вопрос с трудом, окружающей средой и тем, кто несёт издержки бизнеса.",
        },
    },
    72: {
        en: {
            title: "Sita Sings the Blues",
            description:
                "Nina Paley interweaves the story of Sita from the Ramayana, 1920s jazz, and her own breakup.",
            synopsis:
                "A contemporary breakup is told alongside the story of Sita from the Ramayana. Shadow puppets argue over the details, while recordings by jazz singer Annette Hanshaw give Sita her singing voice. Nina Paley switches between animation styles to let the stories comment on each other.",
        },
        az: {
            title: "Sita blüz oxuyur",
            description:
                "Sitanın əhvalatı caz mahnıları və müasir ayrılıq hekayəsi ilə birləşir.",
            synopsis:
                "Nina Peyli «Ramayana»dakı Sitanın taleyini müasir bir ayrılıqla yanaşı danışır. Kölgə kuklaları hekayənin təfərrüatları barədə mübahisə edir, Sita isə Annet Henşounun caz yazıları ilə oxuyur. Fərqli animasiya üslubları iki hekayənin bir-birinə cavab verməsinə imkan yaradır.",
        },
        tr: {
            title: "Sita Blues Söylüyor",
            description:
                "Sita'nın hikâyesi caz şarkıları ve modern bir ayrılıkla birleşir.",
            synopsis:
                "Nina Paley, Ramayana'daki Sita'nın öyküsünü günümüzde yaşanan bir ayrılıkla yan yana getirir. Gölge kuklaları hikâyenin ayrıntılarını tartışır, Sita ise Annette Hanshaw'un caz kayıtlarıyla şarkı söyler. Farklı animasyon biçimleri iki anlatının birbirine karşılık vermesini sağlar.",
        },
        ru: {
            title: "Сита поёт блюз",
            description:
                "История Ситы соединяется с джазом и современным рассказом о расставании.",
            synopsis:
                "Нина Пейли рассказывает историю Ситы из «Рамаяны» рядом с современным разрывом отношений. Теневые куклы спорят о деталях, а Сита поёт голосом джазовой певицы Аннетт Хэншоу. Разные стили анимации помогают двум историям вступить в диалог.",
        },
    },
    73: {
        en: {
            title: "O olmasın, bu olsun",
            description:
                "In old Baku, two young lovers try to outwit the wealthy suitor who plans to marry Gülnaz.",
            synopsis:
                "In old Baku, a wealthy merchant named Məşədi İbad expects to marry the young Gülnaz. She is in love with Sərvər, and the couple has to find a way around the plans being made for her. Songs and elaborate misunderstandings carry their effort through the wedding preparations.",
        },
        az: {
            title: "O olmasın, bu olsun",
            description:
                "Köhnə Bakıda Gülnazla Sərvər varlı Məşədi İbadın toy planlarını pozmağa çalışırlar.",
            synopsis:
                "Varlı tacir Məşədi İbad Gülnazla evlənmək istəyir. Gülnazın könlü isə Sərvərdədir və gənclər onun adından verilən qərarın qarşısını almaq üçün yol axtarırlar. Toy hazırlıqları mahnılar, hiylələr və anlaşılmazlıqlarla əsl komediyaya çevrilir.",
        },
        tr: {
            title: "O Olmasın, Bu Olsun",
            description:
                "Eski Bakü'de Gülnaz ile Server, zengin Meşedi İbad'ın evlilik planını bozmaya çalışır.",
            synopsis:
                "Zengin tüccar Meşedi İbad, genç Gülnaz'la evlenmeyi bekler. Gülnaz ise Server'e âşıktır. İkili, onun adına verilen kararı bozmak için bir çare arar. Düğün hazırlıkları şarkılar ve türlü yanlış anlamalarla komediye dönüşür.",
        },
        ru: {
            title: "Не та, так эта",
            description:
                "В старом Баку Гюльназ и Сарвар пытаются сорвать свадьбу, задуманную богачом Мешади Ибадом.",
            synopsis:
                "Купец Мешади Ибад рассчитывает жениться на Гюльназ. Она любит Сарвара, и молодые люди ищут способ обойти решение, принятое за неё. Подготовка к свадьбе превращается в череду песен, хитростей и недоразумений.",
        },
    },
    74: {
        en: {
            title: "Arşın mal alan",
            description:
                "A young merchant disguises himself as a fabric peddler so he can meet a woman before agreeing to marry her.",
            synopsis:
                "Asgar wants to meet the woman he might marry, but custom makes that difficult for a young merchant. He dresses as a fabric peddler and gains access to homes where he would normally be a stranger. When he meets Gülçöhrə, the disguise gives them a chance to fall in love and a new set of problems to solve.",
        },
        az: {
            title: "Arşın mal alan",
            description:
                "Gənc tacir evlənəcəyi qadınla tanış olmaq üçün parça satan adam qiyafəsinə girir.",
            synopsis:
                "Əsgər evlənmək istədiyi qızı əvvəlcədən görmək istəyir, amma adət buna imkan vermir. Arşınmalçı qiyafəsində tanımadığı evlərə girməyə yol tapır və Gülçöhrə ilə qarşılaşır. Qiyafə onlara tanış olmaq imkanı versə də, sevgililərin həll etməli olduğu yeni anlaşılmazlıqlar yaradır.",
        },
        tr: {
            title: "Arşın Mal Alan",
            description:
                "Genç bir tüccar, evleneceği kadınla tanışmak için kumaş satıcısı kılığına girer.",
            synopsis:
                "Asker evlenmeden önce eşini tanımak ister, ancak gelenekler buna izin vermez. Seyyar kumaş satıcısı kılığında yabancı evlere girer ve Gülçöhre'yle tanışır. Kılık değiştirmek yakınlaşmalarına yardımcı olurken ikilinin çözmesi gereken yeni yanlış anlamalar yaratır.",
        },
        ru: {
            title: "Аршин мал алан",
            description:
                "Молодой купец переодевается продавцом тканей, чтобы познакомиться с будущей невестой.",
            synopsis:
                "Аскер хочет увидеть будущую жену до свадьбы, но обычай не позволяет этого. Под видом разносчика тканей он заходит в чужие дома и знакомится с Гюльчохрой. Переодевание помогает им сблизиться и одновременно создаёт новые недоразумения.",
        },
    },
    75: {
        en: {
            title: "Hababam Sınıfı",
            description:
                "A class of boarding-school pranksters meets its match in a new deputy headmaster.",
            synopsis:
                "The boys in a private boarding school treat classes as opportunities for pranks and have learned how to outwit their teachers. A new deputy headmaster, Mahmut Hoca, starts paying closer attention. He takes their behavior seriously and also tries to understand the boys the school has largely written off.",
        },
        az: {
            title: "Hababam sinfi",
            description:
                "İnternat şagirdlərinin zarafatları yeni direktor müavini gələndə çətinləşir.",
            synopsis:
                "Özəl internatın oğlanları dərsləri zarafat fürsəti sayır və müəllimləri çaşdırmağı yaxşı bacarırlar. Məktəbə gələn Mahmud müəllim onların hərəkətlərinə diqqət yetirir. O, intizam tələb etməklə yanaşı, başqalarının ümidini kəsdiyi şagirdləri anlamağa çalışır.",
        },
        tr: {
            title: "Hababam Sınıfı",
            description:
                "Yatılı okulun yaramaz öğrencileri yeni müdür yardımcısıyla karşılaşır.",
            synopsis:
                "Özel yatılı okuldaki bir sınıf, dersleri şaka fırsatına çevirmekte ve öğretmenleri atlatmakta ustadır. Yeni müdür yardımcısı Mahmut Hoca onları yakından izlemeye başlar. Kuralları ciddiye alırken okulun gözden çıkardığı çocukları anlamaya da çalışır.",
        },
        ru: {
            title: "Класс Хабабам",
            description:
                "Шалуны из школы-интерната встречают строгого нового завуча.",
            synopsis:
                "Ученики частного интерната умеют превращать уроки в розыгрыши и ловко обходить учителей. Новый завуч Махмут Ходжа начинает присматриваться к их выходкам. Он требует дисциплины и пытается понять ребят, на которых остальные уже махнули рукой.",
        },
    },
    76: {
        en: {
            title: "Tosun Paşa",
            description:
                "Two families feud over a valley, and one sends a servant to impersonate an Ottoman pasha.",
            synopsis:
                "Two families in Ottoman Egypt are fighting for control of a valuable valley. One family dresses a servant named Şaban as the powerful Tosun Paşa and expects him to settle the dispute in their favor. Keeping him in character becomes harder as more people have reason to question who he really is.",
        },
        az: {
            title: "Tosun Paşa",
            description:
                "Mübahisəli vadini ələ keçirmək istəyən ailə xidmətçisini paşa kimi təqdim edir.",
            synopsis:
                "Osmanlı dövründə Misirdə iki ailə qiymətli bir vadi üstündə mübahisə edir. Onlardan biri Şaban adlı xidmətçini nüfuzlu Tosun paşa kimi geyindirir. Ətrafdakılar onun kimliyini sorğulamağa başlayanda Şabanın rolunu davam etdirməsi getdikcə çətinləşir.",
        },
        tr: {
            title: "Tosun Paşa",
            description:
                "Bir aile, değerli bir vadiyi ele geçirmek için hizmetkârını paşa kılığına sokar.",
            synopsis:
                "Osmanlı döneminde Mısır'da iki aile değerli bir vadiyi paylaşamaz. Ailelerden biri, Şaban adlı hizmetkârı nüfuzlu Tosun Paşa kılığına sokar. Çevredekiler onun kim olduğunu sorgulamaya başlayınca Şaban'ın oyununu sürdürmesi giderek zorlaşır.",
        },
        ru: {
            title: "Тосун-паша",
            description:
                "Семья выдаёт слугу за пашу, чтобы выиграть спор за долину.",
            synopsis:
                "В османском Египте две семьи спорят из-за ценной долины. Одна из них наряжает слугу Шабана влиятельным Тосун-пашой. Поддерживать обман становится сложнее, когда окружающие начинают сомневаться в его личности.",
        },
    },
    77: {
        en: {
            title: "Kung Fury",
            description:
                "A Miami cop punches his way through a time-travel adventure styled after 1980s action movies.",
            synopsis:
                "A Miami police officer with impossible martial-arts powers travels back in time to stop a villain from changing history. The trip puts him in the company of warriors and creatures that belong to entirely different genres. The short plays it with the earnestness, fast cuts, and effects of a worn-out 1980s action tape.",
        },
        az: {
            title: "Kung Fury",
            description:
                "Mayamili polis keçmişə gedib tarixi dəyişmək istəyən cinayətkarı dayandırmağa çalışır.",
            synopsis:
                "Qeyri-adi döyüş bacarığı olan Mayami polisi təhlükəli düşmənin qarşısını almaq üçün zamanda geriyə gedir. Yolda müxtəlif kino aləmlərindən çıxmış kimi görünən döyüşçülərlə və məxluqlarla rastlaşır. Film bu sərgüzəşti 1980-ci illərin döyüş kasetləri üslubunda çəkir.",
        },
        tr: {
            title: "Kung Fury",
            description:
                "Miami polisi, tarihi değiştirmek isteyen bir suçluyu durdurmak için geçmişe gider.",
            synopsis:
                "Olağanüstü dövüş becerilerine sahip bir Miami polisi, tehlikeli bir düşmanı durdurmak için zamanda geriye gider. Yol boyunca farklı film türlerinden çıkmış gibi duran savaşçılar ve yaratıklarla karşılaşır. Kısa film, macerayı 1980'lerin aksiyon kasetleri üslubuyla anlatır.",
        },
        ru: {
            title: "Кунг Фьюри",
            description:
                "Полицейский из Майами отправляется в прошлое, чтобы помешать злодею изменить историю.",
            synopsis:
                "Полицейский с невероятными боевыми способностями переносится в прошлое, преследуя опасного врага. По пути ему встречаются бойцы и существа, словно пришедшие из совершенно разных фильмов. Короткометражка оформляет приключение в духе затёртой кассеты с боевиком восьмидесятых.",
        },
    },
    78: {
        en: {
            title: "The Internet’s Own Boy: The Story of Aaron Swartz",
            description:
                "A documentary about Aaron Swartz, the programmer and activist who fought for open access to information.",
            synopsis:
                "The film follows Aaron Swartz from his early years writing software to his work as an activist for open access. Friends and family recall the causes he took up and the pressure of the federal case brought against him. Along the way, the documentary asks who gets to read and share publicly valuable research.",
        },
        az: {
            title: "İnternetin öz oğlu: Aaron Svartsın hekayəsi",
            description:
                "Sənədli film proqramçı və açıq məlumat fəalı Aaron Svartsın həyatını izləyir.",
            synopsis:
                "Film Aaron Svartsın proqram yazmağa başladığı illərdən məlumatın sərbəst paylaşılması uğrunda fəaliyyətinə qədər həyatını göstərir. Dostları və ailəsi onun müdafiə etdiyi ideyalardan və federal işin yaratdığı təzyiqdən danışırlar. Sənədli film ictimai əhəmiyyətli araşdırmaların kimə açıq olduğunu soruşur.",
        },
        tr: {
            title: "İnternetin Öz Oğlu: Aaron Swartz’ın Hikâyesi",
            description:
                "Belgesel, programcı ve açık erişim aktivisti Aaron Swartz'ın hayatını izler.",
            synopsis:
                "Film, Aaron Swartz'ın yazılım yazdığı ilk yıllardan bilgiye açık erişim için yürüttüğü çalışmalara uzanır. Dostları ve ailesi savunduğu fikirleri ve federal davanın yarattığı baskıyı anlatır. Belgesel, toplum için önemli araştırmaları kimlerin okuyup paylaşabildiğini sorar.",
        },
        ru: {
            title: "Сын Интернета: История Аарона Шварца",
            description:
                "Документальный фильм о программисте и активисте открытого доступа Аароне Шварце.",
            synopsis:
                "Фильм прослеживает путь Шварца от первых программ до борьбы за открытый доступ к знаниям. Близкие вспоминают его инициативы и давление, связанное с федеральным делом. История поднимает вопрос о том, кто может читать и распространять общественно важные исследования.",
        },
    },
    84: {
        en: {
            title: "Decay",
            description:
                "A zombie outbreak traps a group of students deep inside a particle accelerator.",
            synopsis:
                "A group of students working at the Large Hadron Collider makes a deadly discovery underground. As a zombie outbreak spreads through the facility, the students must find a way out through its network of tunnels.",
        },
        az: {
            title: "Çürümə",
            description:
                "Zombi epidemiyası bir qrup tələbəni hissəcik sürətləndiricisinin dərinliklərində çıxılmaz vəziyyətdə qoyur.",
            synopsis:
                "Böyük Adron Kollayderində çalışan bir qrup tələbə yerin altında ölümcül kəşf edir. Zombi epidemiyası qurğuya yayıldıqca onlar tunellərdən çıxış yolu tapmağa çalışırlar.",
        },
        tr: {
            title: "Çürüme",
            description:
                "Bir zombi salgını, bir grup öğrenciyi parçacık hızlandırıcısının derinliklerinde mahsur bırakır.",
            synopsis:
                "Büyük Hadron Çarpıştırıcısı'nda çalışan bir grup öğrenci yerin altında ölümcül bir keşif yapar. Zombi salgını tesise yayıldıkça öğrenciler tünellerden bir çıkış yolu bulmaya çalışır.",
        },
        ru: {
            title: "Распад",
            description:
                "Вспышка зомби-эпидемии запирает группу студентов глубоко под землёй, в тоннелях ускорителя частиц.",
            synopsis:
                "Группа студентов, работающих на Большом адронном коллайдере, делает смертоносное открытие под землёй. Пока зомби-эпидемия распространяется по комплексу, студентам приходится искать выход из лабиринта тоннелей.",
        },
    },
    85: {
        en: {
            title: "Snowblind",
            description:
                "A condemned gunslinger gets a chance at freedom if he kills a stranger in a frozen wasteland.",
            synopsis:
                "A new ice age has turned the world into a wasteland. Governor LaFort offers to pardon Clayton Young if he tracks down and kills Matthew Saberneck. Clayton befriends the man he was sent to kill and finds himself on the wrong side of the governor.",
        },
        az: {
            title: "Qar korluğu",
            description:
                "Edama məhkum edilmiş silahlı döyüşçü buzla örtülmüş çöllərdə yad bir adamı öldürsə, azadlığa çıxa bilər.",
            synopsis:
                "Yeni buz dövrü dünyanı yaşamaq üçün çətin bir yerə çevirib. Qubernator LaFort Kleyton Yanqa Metyu Sabernek adlı adamı tapıb öldürsə, onu əfv edəcəyini vəd edir. Kleyton isə öldürməli olduğu adamla dostlaşır və qubernatoru özünə düşmən edir.",
        },
        tr: {
            title: "Kar Körlüğü",
            description:
                "İdama mahkûm bir silahşor, buzlarla kaplı topraklarda bir yabancıyı öldürürse özgürlüğüne kavuşacaktır.",
            synopsis:
                "Yeni bir buzul çağı dünyayı ıssız bir yere çevirmiştir. Vali LaFort, Clayton Young'a Matthew Saberneck'i bulup öldürmesi karşılığında af teklif eder. Clayton ise öldürmesi için gönderildiği adamla dost olur ve valiyi karşısına alır.",
        },
        ru: {
            title: "Снежная слепота",
            description:
                "Приговорённый к смерти стрелок может получить свободу, если убьёт незнакомца в ледяной пустоши.",
            synopsis:
                "Новый ледниковый период превратил мир в пустошь. Губернатор Лафорт обещает помиловать Клейтона Янга, если тот найдёт и убьёт Мэттью Сабернека. Клейтон становится другом человека, которого должен был убить, и наживает себе врага в лице губернатора.",
        },
    },
    86: {
        en: {
            title: "Jupiter Missions: The Movie",
            description:
                "The crew of a cargo ship faces pirates and alien threats in this stop-motion space adventure.",
            synopsis:
                "In 2212, Captain Avalon and the crew of the Jupiter haul cargo across space. Keeping an aging ship running is hard enough, and their deliveries put them in the path of pirates, radiation, and hostile aliens.",
        },
        az: {
            title: "Yupiter missiyaları",
            description:
                "Bu stop-moşn animasiyasında yük gəmisinin heyəti kosmik quldurlarla və yadplanetlilərlə üzləşir.",
            synopsis:
                "2212-ci ildə kapitan Avalon və Yupiter gəmisinin heyəti kosmosda yük daşıyır. Köhnə gəmini işlək vəziyyətdə saxlamaq onsuz da çətindir. Üstəlik, səfərlər zamanı onları kosmik quldurlar, radiasiya və düşmən yadplanetlilər gözləyir.",
        },
        tr: {
            title: "Jüpiter Görevleri",
            description:
                "Bu stop motion uzay macerasında bir kargo gemisinin mürettebatı korsanlarla ve uzaylılarla karşı karşıya kalır.",
            synopsis:
                "2212 yılında Kaptan Avalon ve Jüpiter gemisinin mürettebatı uzayda yük taşır. Eski gemiyi çalışır halde tutmak zaten zordur. Mürettebat yolculuklarında korsanlarla, radyasyonla ve düşman uzaylılarla da uğraşmak zorunda kalır.",
        },
        ru: {
            title: "Миссии «Юпитера»",
            description:
                "В этом кукольном мультфильме экипаж грузового корабля сталкивается с космическими пиратами и инопланетянами.",
            synopsis:
                "В 2212 году капитан Авалон и экипаж «Юпитера» перевозят грузы через космос. Старый корабль и без того трудно держать на ходу, а во время рейсов команде приходится иметь дело с пиратами, радиацией и враждебными инопланетянами.",
        },
    },
    87: {
        en: {
            title: "Ada & Zangemann",
            description:
                "A young inventor and her friends challenge the man who controls the technology their town depends on.",
            synopsis:
                "Ada loves taking things apart and building new ones. When inventor Zangemann uses his power to restrict how people use his inventions, Ada and her friends learn to build and change their own technology and stand up for the freedom to share it.",
        },
        az: {
            title: "Ada və Zanqemann",
            description:
                "Gənc ixtiraçı və dostları şəhərin istifadə etdiyi texnologiyaya nəzarət edən adama qarşı çıxırlar.",
            synopsis:
                "Ada əşyaları söküb onlardan yeni şeylər düzəltməyi sevir. İxtiraçı Zanqemann insanların onun ixtiralarından necə istifadə etməsinə məhdudiyyət qoyanda Ada və dostları öz texnologiyalarını yaratmağı və dəyişdirməyi öyrənirlər. Onlar yaratdıqlarını paylaşmaq azadlığını da müdafiə edirlər.",
        },
        tr: {
            title: "Ada ve Zangemann",
            description:
                "Genç bir mucit ve arkadaşları, kasabanın kullandığı teknolojiyi kontrol eden adama karşı çıkar.",
            synopsis:
                "Ada eşyaları söküp onlardan yeni şeyler yapmaya bayılır. Mucit Zangemann insanların icatlarını nasıl kullanabileceğine kısıtlamalar getirince Ada ve arkadaşları kendi teknolojilerini yapmayı ve değiştirmeyi öğrenir. Yaptıklarını paylaşma özgürlüğünü de savunurlar.",
        },
        ru: {
            title: "Ада и Цангеманн",
            description:
                "Юная изобретательница и её друзья бросают вызов человеку, который контролирует технологии их города.",
            synopsis:
                "Ада любит разбирать вещи и мастерить из них что-то новое. Когда изобретатель Цангеманн решает ограничить использование своих изобретений, Ада и её друзья учатся создавать и переделывать технику сами и отстаивают право делиться тем, что сделали.",
        },
    },
};