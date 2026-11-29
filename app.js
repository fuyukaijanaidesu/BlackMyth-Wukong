// Catalog data for Black Myth: Wukong. IDs are stable so progress survives catalog updates.
const STORAGE_KEY="destined-one-tracker-v1";
const SOURCE={
  curios:"https://endgamer.app/wukong/curios/",
  weapons:"https://endgamer.app/wukong/weapons/",
  armor:"https://endgamer.app/wukong/armor/",
  gourds:"https://endgamer.app/wukong/gourds/",
  soaks:"https://endgamer.app/wukong/soaks/",
  vessels:"https://endgamer.app/wukong/vessels/",
  spells:"https://endgamer.app/wukong/spells/",
  spirits:"https://endgamer.app/wukong/spirits/",
  drinks:"https://endgamer.app/wukong/drinks/",
  medicines:"https://endgamer.app/wukong/medicines/",
  formulas:"https://endgamer.app/wukong/formulas/",
  keyitems:"https://endgamer.app/wukong/key-items/"
};
const ITEMS=[];
function add(category,symbol,source,rows){
 rows.trim().split("\n").filter(Boolean).forEach(line=>{
  const [name,chapter="?",missable="0",description="Смотри источник для подробного маршрута."]=line.split("|");
  const id=category.toLowerCase().replace(/[^a-zа-я0-9]+/gi,"-")+"-"+name.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
  if(ITEMS.some(x=>x.id===id))return;
  ITEMS.push({id,name,ru:name,category,chapter,missable:missable==="1",symbol,description,source:source});
 });
}
// Оружие: 20 достиженческих позиций плюс NG+ и Gauntlet-награды.
add("Оружие","⚔",SOURCE.weapons,`
Willow Wood Staff|1|0|Стартовое оружие.
Twin Serpents Staff|1|0|Открывается после победы над Белым Одетым Благородным.
Wind Bear Staff|1|0|Открывается после победы над Чёрным Медведем Гуай.
Rat Sage Staff|2|0|Открывается после победы над Мудрецом Жёлтого Ветра.
Bishui Beast Staff|5|0|Материал для создания выпадает с Золотоглазого Зверя Бишуй.
Loongwreathe Staff|2|0|Цепочка четырёх драконов; требуется Чешуя дракона.
Golden Loong Staff|4|0|Улучшение посоха дракона; нужен трофей Жёлтого Луна.
Kang-Jin Staff|3|0|Открывается после победы над Канг-Цзинь Луном.
Stormflash Loong Staff|3 NG+|0|Оружие второго цикла; нужны Жемчужины Лунов.
Cloud-Patterned Stone Staff|2|0|Нужно собрать шесть глаз Будды и победить Шигандана.
Staff of Blazing Karma|5|0|Улучшение; нужны три кристалла Самадхи Огня.
Dark Iron Staff|5 NG+|0|Оружие NG+; требуется Рог Железного Быка.
Chitin Staff|4|0|Открывается после победы над Второй сестрой.
Visionary Centipede Staff|4|0|Открывается после победы над Мастером сотни глаз.
Spider Celestial Staff|4|0|Открывается после победы над Фиолетовой паучихой.
Adept Spine-Shooting Fuban Staff|4 NG+|0|Требует четыре Небесных пронзающих рога; понадобится второй цикл.
Spikeshaft Staff|3|0|Открывается после победы над Жёлтобровым.
Chu-Bai Spear|3|0|Награда за цепочку Третьего принца и четырёх капитанов.
Tri-Point Double-Edged Spear|6|0|Награда за секретную концовку и битву с Эрланом.
Jingubang|6|0|Сюжетная награда в Пещере Завесы Воды.
Fanged Cyan Staff|Challenge|0|Награда за последнее испытание Gauntlet of Legends.
Leeching Centipede Staff|Challenge|0|Награда за испытание Shadowy Assembly.
Qing Mallet|Challenge|0|Награда за испытание Collective Strength.
`);
// Диковинки: основной список, награды режима испытаний и бонус Deluxe отмечены отдельно.
add("Диковинки","✧",SOURCE.curios,`
Cat Eye Beads|1|1|Выпадает с Блуждающего призрака. Убей его до звонка в третий колокол.
Agate Jar|1|0|Сундук во дворе Чёрного Ветра, пещера Чёрного Ветра.
Back Scratcher|1|0|Покупается в святилищах первой главы после продвижения по сюжету.
Boshan Censer|1|0|Сундук после Красного Луна; нужен предмет Чешуя дракона из главы 2.
Glazed Reliquary|2|0|Сундук в пещере за мостом Аколита тигра.
Goldflora Hairpin|2|0|Покупается у Человека-из-камня после его задания.
Tridacna Pendant|2|0|Сундук после победы над Чёрным Луном.
Tiger Tally|2|0|Падает с секретного Авангарда тигра в Царстве Сахали.
Mani Bead|3|0|Случайный дроп с Замёрзших трупов в главе 3.
Auspicious Lantern|3|1|Убей всех девять Фонарщиков в тюрьме до победы над Капитаном Мудроголосым.
Fine China Tea Bowl|3|0|Золотой сундук под лестницей в Нижней пагоде.
Frostsprout Twig|3|0|Падает с Капитана Лотос-Вижн.
Maitreya's Orb|3|0|Небольшой ящик на пути от святилища Утёс осознанности.
Gold Spikeplate|3|0|Гарантированный дроп с особого гиганта с лицом на Дороге долголетия.
Bronze Buddha Pendant|3|0|Случайный дроп с Волков-стражей.
Beast Buddha|3|0|Случайный дроп с монахов с двумя клинками.
Thunderstone|3|0|Сундук во втором зале Храма Нового Грома.
Snow Fox Brush|3|0|Награда за линию Лиса после победы над Непустым.
Golden Carp|4|0|Падает с Жёлтого Луна.
Jade Moon Rabbit|4|0|Награда за вторую битву с Чжу Бацзе.
Tablet of the Three Supreme|4|0|Сундук за Командиром-жуком в Лесу свирепости.
Preservation Orb|4|0|Ящик на алтаре у могилы Фиолетовой паучихи после Мастера сотни глаз.
Gold Sun Crow|4|0|Сундук-гроб на холме в Долине цветов.
Cuo Jin-Yin Belt Hook|4|0|Большой сундук после падения в отверстие вслед за битвой со Второй сестрой.
Celestial Registry Tablet|4|0|Ящик под павильоном возле Деревни опавших лепестков.
Tiger Tendon Belt|4|0|Случайный дроп со Змеиного шерифа.
Spine in the Sack|4|0|Случайный дроп из разрушаемых коконов в Паучьем логове.
Virtuous Bamboo Engraving|4|0|Случайный дроп с Практиков даосизма.
Gold Button|5|0|Падает с двух гигантов со щитами между Дворцом ракшасов и Изумрудным залом.
Flame Orb|5|0|Награда после уничтожения телег Пяти стихий и победы над Ржаво-золотой телегой.
Daoist's Basket of Fire and Water|5|0|Награда за Золотоглазого Зверя Бишуй.
Amber Prayer Beads|5|0|Сундук в ответвлении пещеры за Высотой углей.
White Seashell Waist Chain|5|0|Случайный дроп с бычьих стражей возле Дворца ракшасов.
Thunderflame Seal|3|0|Случайный дроп с Громового или Огненного старейшины.
Waterward Orb|6|0|Падает с Цзяо-Луна волн после открытия полёта на облаке.
Celestial Birthstone Fragment|6|0|Падает с лягушачьего босса Ланг-Бав-Бав.
Stone Tiger Tally|Challenge|0|Награда за испытание Three Tigers.
Ever-Burning Palace Lantern|Challenge|0|Награда за испытание The Valiant Six.
Fragment of the Ocean-Settling Pillar|Challenge|0|Награда за испытание Monkey Mind.
Wind Chimes|1 Deluxe|0|Бонус цифрового Deluxe-издания; не входит в базовый подсчёт.
`);
// Сосуды.
add("Сосуды","♨",SOURCE.vessels,`
Fireproof Mantle|1|0|Награда секретной области Древний храм Гуаньинь после победы над Старым Цзинь-чи.
Wind Tamer|2|0|Награда секретной области Царство Сахали; во время боя с Фубанем запрыгни на него к светящейся голове Будды.
Weaver's Needle|4|0|Награда секретной области Гора Пурпурных облаков после победы над Сумеречной завесой.
Plantain Fan|5|0|Автоматическая сюжетная награда за завершение пятой главы.
`);
// Заклинания и трансформации — отдельные записи, поскольку это разные типы коллекции.
add("Заклинания","☯",SOURCE.spells,`
A Pluck of Many|2|0|Даётся Безголовым монахом в сюжетной сцене главы 2.
Cloud Step|1|0|Сюжетное заклинание после победы над Королём Чёрного Ветра.
Immobilize|1|0|Автоматическое заклинание в начале первой главы.
Life-Saving Strand|NG+|0|Открывается после начала Нового цикла.
Ring of Fire|3|0|Сюжетное заклинание после встречи с Главарём макак.
Rock Solid|2|0|Сюжетное заклинание после победы над Авангардом тигра.
Spell Binder|3|0|Заверши задание Охотника за сокровищами и победи Мастера боевых искусств в зелёной шапке.
Somersault Cloud|6|0|Автоматически получается после битвы с Верховным небесным инспектором.
`);
add("Трансформации","♨",SOURCE.spells,`
Azure Dust|2|0|Награда за цепочку Человека-из-камня.
Ashen Slumber|3|1|Требуется заранее начать диалоговую цепочку с Двухголовой крысой в главе 2 и завершить маршрут Третьего принца.
Azure Dome|6|0|Победи Эрлана и Четырёх Небесных царей на пути секретной концовки.
Dark Thunder|5|1|Заверши все встречи с Ма Тяньба в главах 1–4 и поговори с ним у сломанной телеги до боя с Хранителем Пламенных гор.
Ebon Flow|3|0|Открой Деревню Зодиака и победи Иньского тигра.
Golden Lining|4|0|Победи Красного, Чёрного и Лазурного Лунов, затем Жёлтого Луна.
Hoarfrost|3|0|Победи Монаха с моря возле Храма Нового Грома.
Red Tides|1|0|Победи Гуанчжи в Лесу волков и забери его оружие.
Umbral Abyss|3|0|Сюжетная награда после финальной встречи с Главарём макак.
Violet Hail|4|1|Заверши задание Даосского Мяо на Горе Пурпурных облаков до победы над Сумеречной завесой.
`);
// Тыквы: учитываем ступени улучшения как отдельные цели, чтобы прогресс был сопоставим с игровым журналом.
add("Тыквы","◉",SOURCE.gourds,`
Old Gourd|1|0|Стартовая тыква.
Medicine Gourd|1|0|Первая ступень улучшения Старой тыквы; нужна Ароматная лоза Лоцзя.
Healing Gourd|2|0|Улучшение тыквы у Обезьяньего мудреца.
Medicine Sage Gourd|3|0|Улучшение тыквы у Обезьяньего мудреца.
Medicine Master Gourd|3|0|Улучшение тыквы у Обезьяньего мудреца.
Medicine Buddha Gourd|4|0|Улучшение тыквы у Обезьяньего мудреца.
Supreme Gourd|5|0|Финальная ступень Старой тыквы; поговори со Старцем Юань Шоучэном.
Jade Lotus Gourd|3|0|Отдельная тыква, доступная в третьей главе.
Jade Guanyin Gourd|3|0|Улучшение Нефритовой тыквы; нужны три Ароматные лозы Лоцзя.
Trailblazer's Scarlet Gourd|3|0|Награда Ма Тяньба в Храме Нового Грома после исчерпания диалогов; также бонус предзаказа.
Plaguebane Gourd|2|0|Сундук за ареной Безумного тигра после использования Старого барабана.
Fiery Gourd|3|0|Деревянный сундук в пещере под досками у Утёса осознанности.
Xiang River Goddess Gourd|4|0|Один из пяти золотых сундуков в комнате фонарей в Паучьем логове.
Stained Jade Gourd|4|1|Награда за Скорпиона-лорда; нужно победить его до Сумеречной завесы.
Immortal Blessing Gourd|4|0|Покупается у Обезьяньего мудреца после победы над Правой рукой Будды и Бав-Ли-Гух-Бав.
Multi-Glazed Gourd|6|0|Покупается у Обезьяньего мудреца после победы над Королём якшей.
Qing-Tian Gourd|NG+|0|Покупается после заполнения всех портретов журнала; доступна в Новом цикле.
`);
// Напитки: базовые напитки; уровни улучшения кокосового вина и Ламббрю отмечены отдельно.
add("Напитки","◒",SOURCE.drinks,`
Coconut Wine|1|0|Стартовый напиток; улучшается Червями пробуждённого вина.
3-Year-Old Coconut Wine|1|0|Первая ступень улучшения Кокосового вина.
5-Year-Old Coconut Wine|1|0|Вторая ступень улучшения Кокосового вина.
10-Year-Old Coconut Wine|1|0|Третья ступень улучшения Кокосового вина.
18-Year-Old Coconut Wine|1|0|Четвёртая ступень улучшения Кокосового вина.
30-Year-Old Coconut Wine|1|0|Пятая ступень улучшения Кокосового вина.
Monkey Brew|1|0|Шестая ступень улучшения Кокосового вина.
Jade Dew|NG+|0|Максимальная ступень Кокосового вина; требует пять Червей пробуждённого вина.
Lambbrew|2|0|Напиток из второй главы.
Dry Spirit|2|0|Улучшенная версия Lambbrew.
`);
// Выдержки (soaks): названия, главы и ключевые условия из актуального чек-листа.
add("Выдержки","❖",SOURCE.soaks,`
Gall Gem|1|0|Даётся Обезьяньим мудрецом после спасения от Змеиного шерифа в Бамбуковой роще.
Tender Jade Lotus|1|0|Случайный сбор с растений Нефритового лотоса.
Laurel Buds|2|0|Контейнер возле больших ворот Деревни песчаных ворот.
Steel Ginseng|2|0|Случайный сбор со старых растений женьшеня.
Iron Pellet|2|0|Покупается у Человека-из-камня после его задания.
Tiger Relic|2|0|Скрытый контейнер в Храме присевшего тигра.
Copper Pill|2|0|Урна на столе возле входа в храм.
Goat Skull|2|0|Случайный сбор с растений солодки.
Celestial Lotus Seeds|1|0|Покупается у Обезьяньего мудреца после его спасения.
Thunderbolt Horn|3|0|Покупается у Обезьяньего мудреца после победы над Мудрецом Жёлтого Ветра.
Stranded Loong's Whisker|3|0|Золотой контейнер на скрытом острове у Озера-зеркала.
Breath of Fire|3|0|Сундук после победы над Лазурным Луном на Черепашьем острове.
Turtle Tear|3|0|После Апрмана Бат взаимодействуй с большим скелетом на Северном берегу.
Sweet Ice|3|0|Золотой контейнер над областью Глиняных ваджр в Храме Нового Грома.
Deathstinger|4|0|Дроп с духа Принца-скорпиона в скрытой деревне.
Purple-Veined Peach Pit|4|0|Один из свадебных сундуков в комнате фонарей Паучьего логова.
Bee Mountain Stone|4|0|Золотой контейнер на столе подношений у даосов.
Goji Shoots|4|0|Золотой контейнер в доме Верхней впадины.
Undying Vine|4|0|Случайный дроп с врагов Lushleaf на Горе Пурпурных облаков.
Fruit of Dao|4|0|Случайный дроп с даосов с посохом, мечом или метёлкой.
Double-Combed Rooster Blood|4|0|Падает с Сумеречной завесы на Пике облачного гнезда.
Mount Lingtai Seedlings|5|0|Контейнер на главном пути от Леса углей к Высоте углей.
Flame Mediator|5|0|Случайный дроп с огненных противников в Долине печи и Поле огня.
Slumbering Beetle Husk|5|0|Золотой контейнер на платформе за ареной Хранителя Пламенных гор.
Flower Primes|6|0|Покупается у Обезьяньего мудреца после победы над Королём якшей.
Graceful Orchid|3|0|Награда Чэнь Луна за доставку всех видов семян.
Guanyin's Willow Leaf|NG+|0|Покупается у Обезьяньего мудреца в Новом цикле.
Frost-Enduring Chrysanth|Challenge|0|Награда за испытание Four Monks.
Robust Antler|Challenge|0|Награда за испытание Collective Strength.
`);
// Броня: предметы по частям, включая стартовые, секретные и дополнительные комплекты.
add("Броня","♜",SOURCE.armor,`
Tiger Hide Loincloth|1|0|Стартовая часть экипировки Избранного.
Cotton Wristwraps|1|0|Стартовая часть экипировки Избранного.
Cotton Legwraps|1|0|Стартовая часть экипировки Избранного.
Pilgrim's Headband|1|0|Открывается для создания после первого подношения благовоний в святилище Храма Гуаньинь.
Pilgrim's Garb|1|0|Открывается для создания после первого подношения благовоний в святилище Храма Гуаньинь.
Pilgrim Wristwraps|1|0|Открывается для создания после первого подношения благовоний в святилище Храма Гуаньинь.
Pilgrim's Legwraps|1|0|Открывается для создания после первого подношения благовоний в святилище Храма Гуаньинь.
Serpentscale Battlerobe|1|0|Открывается для создания после победы над Белым Одетым Благородным.
Serpentscale Bracers|1|0|Открывается для создания после победы над Белым Одетым Благородным.
Serpentscale Gaiters|1|0|Открывается для создания после победы над Белым Одетым Благородным.
Bronze Monkey Mask|1|0|Открывается после победы над Старым Цзинь-чи в секретном храме.
Bronze Brocade Battlerobe|1|0|Открывается после победы над Старым Цзинь-чи в секретном храме.
Bronze Armguard|1|0|Открывается после победы над Старым Цзинь-чи в секретном храме.
Bronze Buskins|1|0|Открывается после победы над Старым Цзинь-чи в секретном храме.
Ebongold Silk Robe|1|0|Открывается после победы над Чёрным Медведем Гуай; доступно с начала главы 2.
Ebongold Armguard|1|0|Открывается после победы над Чёрным Медведем Гуай; доступно с начала главы 2.
Ebongold Gaiters|1|0|Открывается после победы над Чёрным Медведем Гуай; доступно с начала главы 2.
Galeguard Beast Mask|2|0|Открывается для создания после победы над Авангардом камня.
Galeguard Beastmaw Armor|2|0|Открывается для создания после победы над Авангардом камня.
Galeguard Bracers|2|0|Открывается для создания после победы над Авангардом камня.
Galeguard Greaves|2|0|Открывается для создания после победы над Авангардом камня.
Ochre Battlerobe|2|0|Открывается после победы над Мудрецом Жёлтого Ветра; доступно в главе 3.
Ochre Armguard|2|0|Открывается после победы над Мудрецом Жёлтого Ветра; доступно в главе 3.
Ochre Greaves|2|0|Открывается после победы над Мудрецом Жёлтого Ветра; доступно в главе 3.
Loongscale Battlerobe|3|0|Открывается после победы над Канг-Цзинь Стар на Черепашьем острове.
Loongscale Armguard|3|0|Открывается после победы над Канг-Цзинь Стар на Черепашьем острове.
Loongscale Greaves|3|0|Открывается после победы над Канг-Цзинь Стар на Черепашьем острове.
Monastic Insect Hat|2|0|Головной убор открывается после победы над Фубанем; части комплекта требуют разные материалы.
Venomous Sting Insect Armor|4|1|Для создания нужен Deathstinger Скорпиона-лорда. Победи его до входа на арену Сумеречной завесы.
Insect Spike Bracers|2|0|Открывается после победы над Фубанем в секретной области Царство Сахали.
Insect Spike Gaiters|2|0|Открывается после победы над Фубанем в секретной области Царство Сахали.
Iron Horned Helm|4|0|Открывается после победы над Иньским тигром; дополнительно нужен рог Сумеречной завесы.
Iron-Tough Armor|3|0|Открывается для создания после победы над Иньским тигром в Деревне Зодиака.
Iron-Tough Gauntlets|3|0|Открывается для создания после победы над Иньским тигром в Деревне Зодиака.
Iron-Tough Greaves|3|0|Открывается для создания после победы над Иньским тигром в Деревне Зодиака.
Golden Mask of Fury|3|0|Открывается после победы над Жёлтобровым; доступно в главе 4.
Golden Embroidered Shirt|3|0|Открывается после победы над Жёлтобровым; доступно в главе 4.
Golden Armguard|3|0|Открывается после победы над Жёлтобровым; доступно в главе 4.
Golden Greaves|3|0|Открывается после победы над Жёлтобровым; доступно в главе 4.
Non-Pure Broken Mask|4|0|Открывается для создания после второй битвы с Чжу Бацзе.
Non-Pure Armor of Coiling Loong|4|0|Открывается для создания после второй битвы с Чжу Бацзе.
Non-Pure Gauntlets|4|0|Открывается для создания после второй битвы с Чжу Бацзе.
Non-Pure Greaves|4|0|Открывается для создания после второй битвы с Чжу Бацзе.
Centipede Hat of Transcendence|4|0|Открывается после победы над Мастером сотни глаз; доступно в главе 5.
Centipede Qiang-Jin Armor|4|0|Открывается после победы над Мастером сотни глаз; доступно в главе 5.
Centipede Spiked Armguard|4|0|Открывается после победы над Мастером сотни глаз; доступно в главе 5.
Venomous Armguard|4|1|В первой битве с Даосом яда сломай четыре руки на его спине; пропускается после завершения боя.
Centipede Greaves of Transcendence|4|0|Открывается после победы над Мастером сотни глаз; доступно в главе 5.
Yaksha Mask of Outrage|5|0|Открывается после победы над Королём якшей; доступно в главе 6.
Embroidered Shirt of Outrage|5|0|Открывается после победы над Королём якшей; доступно в главе 6.
Yaksha Bracers of Outrage|5|0|Открывается после победы над Королём якшей; доступно в главе 6.
Yaksha Greaves of Outrage|5|0|Открывается после победы над Королём якшей; доступно в главе 6.
Bull King's Mask|5 NG+|0|Для комплекта нужны шесть Рогов Железного Быка; за цикл доступно только четыре.
Bull King's Shan Wen Armor|5 NG+|0|Для комплекта нужны шесть Рогов Железного Быка; за цикл доступно только четыре.
Bull King's Bracers|5 NG+|0|Для комплекта нужны шесть Рогов Железного Быка; за цикл доступно только четыре.
Bull King's Greaves|5 NG+|0|Для комплекта нужны шесть Рогов Железного Быка; за цикл доступно только четыре.
Golden Feng-Tail Crown|6|0|Получается после победы над Генералом Фэн-вэем.
Gold Suozi Armor|6|0|Получается после победы над Носорогом в золотой броне.
Dian-Cui Loong-Soaring Bracers|6|0|Получается после победы над Изумрудноруким богомолом.
Lotus Silk Cloudtreaders|6|0|Получается после победы над Оленем, ступающим по облакам.
Golden Feng-Tail Crown (Original)|6|0|Оригинальная часть комплекта в скрытом сундуке за кривым деревом.
Gold Suozi Armor (Original)|6|0|Оригинальная часть комплекта в скрытом сундуке за кривым деревом.
Dian-Cui Loong-Soaring Bracers (Original)|6|0|Оригинальная часть комплекта в скрытом сундуке за кривым деревом.
Lotus Silk Cloudtreaders (Original)|6|0|Оригинальная часть комплекта в скрытом сундуке за кривым деревом.
Folk Opera Mask|1 Deluxe|0|Бонус цифрового Deluxe-издания.
Folk Opera Almsgiving Armor|1 Deluxe|0|Бонус цифрового Deluxe-издания.
Folk Opera Leather Bracers|1 Deluxe|0|Бонус цифрового Deluxe-издания.
Folk Opera Buskins|1 Deluxe|0|Бонус цифрового Deluxe-издания.
Lion Head of Opulence|1|0|Бесплатный подарок обновления 1.0.13, забирается в меню подарков у святилища.
Red Silk Robe of Opulence|1|0|Бесплатный подарок обновления 1.0.13, забирается в меню подарков у святилища.
Armguard of Opulence|1|0|Бесплатный подарок обновления 1.0.13, забирается в меню подарков у святилища.
Buskins of Opulence|1|0|Бесплатный подарок обновления 1.0.13, забирается в меню подарков у святилища.
Three-Hill Crown|Challenge|0|Награда за испытание Brothers of Mei.
Earth Spirit Cap|5|0|Гарантированный дроп с Девятишапочного гриба-гуая на Поле огня.
Snout Mask|2|0|Падает с Жёлторобого оруженосца в цепочке Пьяного кабана.
Skull of Turtle Treasure|3|0|Редкий случайный дроп с противников Turtle Treasure; можно фармить через отдых у святилища.
Locust Antennae Mask|4|0|Редкий дроп с саранчовых яогуай в Паучьем логове.
Grey Wolf Mask|1|0|Падает с Линсюй в области Храма Гуаньинь.
See No Evil|3|0|Редкий дроп со слепых монахов Храма Нового Грома.
Ginseng Cape|3|0|Гарантированный дроп со Старого женьшеневого гуая.
Yin-Yang Daoist Robe|5|0|Сюжетная награда за победу над Хранителем Пламенных гор.
Guanyin's Prayer Beads|1|0|Сундук-гроб в Большом зале секретного Храма Гуаньинь.
Vajra Armguard|3|0|Редкий дроп с Глиняных ваджр в Храме Нового Грома.
`);
// Духи: список из журнала, главы и отдельные предупреждения о пропуске.
add("Духи","魂",SOURCE.spirits,`
Baw-Li-Guhh-Lang|1|0|Босс у реки в Бамбуковой роще, возле Тропы змей.
Nine-Capped Lingzhi Guai|5|0|Вытащи самый большой гриб справа от святилища Ashen Pass III на Поле огня.
Flint Vanguard|5|0|Скрытый босс за преградой, которую разбивает железный шар.
Mother of Flamlings|5|0|Призови босса на лавовом пятне; нужны четыре Огненные руды.
Top Takes Bottom, Bottom Takes Top|5|0|Встречается в пещере Бишуй.
Misty Cloud, Cloudy Mist|5|0|Бой на пути от святилища Вход в долину в Долине печи.
Flint Chief|5|0|Босс в Долине печи возле лавового озера.
Father of Stones|5|0|Сюжетный босс на Высоте углей.
Fungiwoman|4|0|Скрытый грибной босс у Двора озарения в Храме жёлтых цветов.
Commander Beetle|4|0|Босс в Лесу свирепости Храма жёлтых цветов.
Elder Amourworm|4|0|После победы накорми личинку тремя Рисовыми коконами в Деревне Зодиака.
Centipede Guai|4|0|Босс в Средней впадине Паучьего логова.
Apramana Bat|3|1|Убей до ухода Чжу Бацзе из отряда в конце третьей главы; дух появится в начале главы 4.
Non-Void|3|0|Награда за цепочку Лиса; для запуска боя используй Кисть снежной лисы.
Non-Pure|3|0|Босс в Храме Нового Грома.
Non-White|3|0|Сюжетный босс на Утёсе осознанности.
Non-Able|3|0|Скрытый босс возле Ручья блаженства.
Old Ginseng Guai|3|0|Вытащи большой женьшень у Башен кармы.
Mad Tiger|2|0|Открой колодец с помощью Старого барабана в Деревне песчаных ворот.
Gore-Eye Daoist|2|0|Стоит у дерева возле Врат ветровой печати.
Tiger's Acolyte|2|0|Победи босса на мосту в Деревне отдыха ветров.
Second Rat Prince|2|1|Сначала победи Короля текущих песков, затем Второго принца-крысу.
Earth Wolf|2|0|Скрытая арена в Деревне песчаных ворот за разрушаемой стеной.
Guangmou|1|0|Босс в Бамбуковой роще у Тропы змей.
Wandering Wight|1|1|Убей до звонка в третий колокол Чёрной Ветровой горы; позже пропадает до NG+.
Bull Governor|5|0|Враг в секретной пещере Бишуй.
Earth Rakshasa|5|0|Скрытый противник на пути через лавовое озеро в Долине печи.
Turtle Treasure|5|0|Синий зверь возле золотого сундука в Долине печи.
Charface|5|0|Скрытый противник в пещере на Высоте углей.
Snake Herbalist|4|0|На тропе Долины цветов на Горе Пурпурных облаков.
Verdant Glow|4|0|Открывается на Горе Пурпурных облаков после второго боя с Даосом яда.
Snake Sheriff|4|0|В храме у входа в Храм жёлтых цветов.
Dragonfly Guai|4|0|Летящий противник в Паучьем логове возле Очищающего источника.
Puppet Tick|4|0|В пещере возле Обители павшего Луна.
Puppet Spider|4|0|За коконами на пути от Моста зелени.
Beetle Captain|4|0|Скрытая пещера в Верхней впадине.
Scorpion Prince|4|0|Скрытая деревня за мостом зелени; также даёт выдержку Deathstinger.
Lantern Holder|4|0|Появляется в поместье Чжу после победы над Второй сестрой.
Clay Vajra|3|0|Противник в Храме Нового Грома.
Red-Haired Yaksha|3|0|На основном пути у Коридора заповедей.
Crow Diviner|3|0|У пруда в Лесу блаженства.
Falcon Hermit|3|0|На вершине склона у Заснеженной тропы.
Blade Monk|3|0|У обрыва возле Внешнего колеса в Царстве пагоды.
Enslaved Yaksha|3|0|В Царстве пагоды; сначала победи Капитана Лотос-Вижн.
Fungiman|3|0|Спрятан в земле у Верхней пагоды; взаимодействуй с грибом.
Mountain Patroller|3|0|На тропе после Главаря макак.
Rat Governor|2|0|На основном пути у Платформы каменного столкновения.
Spearbone|2|0|На возвышенности справа от Плоской скалы.
Poisestone|2|0|На тропе между Убежищем шквала и Плоской скалой.
Rat Imperial Guard|2|0|Среди трёх крыс в красных одеждах за мостом Виндрест.
Civet Sergeant|2|0|Открой люк в арене Авангарда тигра с помощью ключа Авангарда камня.
Swift Bat|2|0|Скрытая часть пещеры у Долины отчаяния.
Rat Archer|2|0|Сбрось лучников, открыв ворота деревни с обратной стороны.
`);
// Реликвии, получаемые по главам.
add("Реликвии","☼",SOURCE.spells,`
Craving Eyes|1|0|Реликвия первой главы.
Fuming Ears|2|0|Реликвия второй главы.
Hubris Nose|3|0|Реликвия третьей главы.
Envious Tongue|4|0|Реликвия четвёртой главы.
Grieved Body|5|0|Реликвия пятой главы.
Freed Mind|6|0|Связана с секретной концовкой и завершением шестой главы.
`);
// Формулы: учитываются именно 15 собираемых формул; 7 базовых рецептов открываются автоматически.
add("Формулы","📜",SOURCE.formulas,`
Soul Remigration Pill Formula|2 NG+|0|Продаётся у Сюй Дога только со второго цикла (NG+), в подвале Храма присевшего тигра.
Longevity Decoction Formula|2|0|Покупается у Сюй Дога с начала второй главы.
Evil Repelling Medicament Formula|2|0|Награда за первое поручение Сюй Дога: победи лягушачьего босса Лан-Ли-Гух-Бау в затопленном овраге у Деревни песчаных ворот.
Enhanced Tiger Subduing Pellets Formula|3|0|Золотой сундук у святилища Коридор предписаний на Берегу горьких вод.
Body-Fleeting Powder Formula|3|0|Золотой сундук в Храме Нового Грома, рядом с Ма Тяньба.
Tonifying Decoction Formula|3|0|Покупается у Сюй Дога с начала третьей главы.
Fortifying Medicament Formula|3|0|Награда Сюй Дога в цепочке Чэнь Луна после победы над ним у Северного берега Горького озера.
Enhanced Ginseng Pellets Formula|4|0|Сундук в комнате после сцены с фонарём «Великое веселье» в Паучьем логове.
Mirage Pill Formula|4|0|Золотой сундук в домике у Моста зелени в Паучьем логове, рядом с маршрутом к Скорпиону-лорду.
Life-Saving Pill Formula|4|0|Золотой контейнер в небольшом доме на Пике облачного гнезда, Гора Пурпурных облаков.
Essence Decoction Formula|4|0|Покупается у Сюй Дога с начала четвёртой главы.
Septenary Heartfire Pill Formula|5|0|Сундук в секретной Пещере Бишуй возле святилища Яма очищения.
Loong Aura Amplification Pellets Formula|5|0|Покупается у Сюй Дога с начала пятой главы.
Ascension Powder Formula|6|0|Автоматическая награда за победу над Верховным небесным инспектором в начале шестой главы.
Glimmering Scale Pellets Formula|Challenge|0|Первая победа в испытании «Четыре Луна четырёх вод» в Gauntlet of Legends.
`);
// Лекарства: отдельный справочник расходников, а не список обязательных формул.
add("Лекарства","✚",SOURCE.medicines,`
Essence Decoction|4|0|Изготавливается после получения формулы Эссенции; рецепт продаёт Сюй Дог с начала четвёртой главы.
Longevity Decoction|1|0|Настой долголетия. Формула продаётся у Сюй Дога с начала второй главы.
Tonifying Decoction|2|0|Укрепляющий настой. Формула продаётся у Сюй Дога с начала третьей главы.
Tiger Subduing Pellets|1|0|Тигриные пилюли подавления. Базовый рецепт открывается вместе с изготовлением лекарств.
Amplification Pellets|2|0|Пилюли усиления. Базовый рецепт открывается вместе с изготовлением лекарств.
Ginseng Pellets|2|0|Женьшеневые пилюли. Базовый рецепт открывается вместе с изготовлением лекарств.
Body-Fleeting Powder|3|0|Порошок лёгкого тела. Формула находится в Храме Нового Грома.
Enhanced Tiger Subduing Pellets|3|0|Усиленные тигриные пилюли. Формула находится у святилища Коридор предписаний.
Glimmering Scale Pellets|Challenge|0|Сверкающие чешуйчатые пилюли. Награда за первое прохождение испытания четырёх Лунов.
Ascension Powder|2|0|Порошок вознесения. Формула выдаётся за победу над Верховным небесным инспектором.
Enhanced Ginseng Pellets|4|0|Усиленные женьшеневые пилюли. Формула находится в Паучьем логове.
Loong Aura Amplification Pellets|4|0|Пилюли усиления ауры Луна. Формула покупается у Сюй Дога с начала пятой главы.
Antimiasma Powder|1|0|Порошок против миазмов. Базовый рецепт открывается после поручения Сюй Дога.
Body-Cooling Powder|1|0|Охлаждающий порошок. Базовый рецепт открывается после поручения Сюй Дога.
Body-Warming Powder|2|0|Согревающий порошок. Базовый рецепт открывается после поручения Сюй Дога.
Evil Repelling Medicament|1|0|Снадобье от злых духов. Формула — награда за первое поручение Сюй Дога.
Shock-Quelling Powder|2|0|Порошок против шока. Базовый рецепт открывается после поручения Сюй Дога.
Fortifying Medicament|2|0|Укрепляющее снадобье. Формула выдаётся Сюй Догом в цепочке Чэнь Луна.
Life-Saving Pill|4|0|Спасительная пилюля. Формула находится на Пике облачного гнезда.
Mirage Pill|3|0|Пилюля миража. Формула находится в Паучьем логове.
Septenary Heartfire Pill|5|0|Пилюля семи сердечных огней. Формула находится в Пещере Бишуй.
Soul Remigration Pill|4 NG+|0|Пилюля возвращения души. Формула продаётся у Сюй Дога со второго цикла (NG+).
`);
// Ключевые и сюжетные предметы. Карты странствий включены как отдельные записи для полного чек-листа.
add("Ключевые предметы","◈",SOURCE.keyitems,`
Skandha of Form|1|0|Подбери у каменной головы Будды в конце ручья возле святилища Передние холмы в Лесу волков.
Skandha of Feeling|2|0|Награда за Шигандана, которого можно призвать после сбора шести Глаз Будды на Утёсе страха.
Skandha of Thought|3|0|На Утёсе осознанности в Долине блаженства: спустись по тропе справа от святилища.
Skandha of Choice|4|0|У головы Будды возле воды в Паучьем логове, рядом с Мандрилом-главарём.
Skandha of Consciousness|6|0|Награда за Великого Шигандана на горе Хуагuo; сначала собери первые четыре Скандхи.
Buddha's Eyeball|2|0|Собери шесть глаз с поющих голов Будды на Утёсе страха.
Old Rattle-Drum|2|0|Выпадает с Аколита тигра; запускает цепочку Безумного тигра.
Keenness of Tiger|2|0|Выпадает с Авангарда тигра в Храме присевшего тигра.
Sterness of Stone|2|0|Выпадает с Каменного авангарда на Утёсе страха.
Stone Essence|2|0|Выпадает с Матери камней на Утёсе страха.
Sobering Stone|2|0|Разбей светящийся сосуд во дворе Деревни отдыха ветров или купи у Человека-из-камня.
Arhat Gold Piece|2|0|Выпадает с Первого принца текущих песков в Деревне песчаных ворот.
Pungent Flesh Chunk|2|0|Выпадает со Второго принца текущих песков, если сначала победить Короля текущих песков.
Loong Scales|2|0|Разбей стену с резьбой бодхисаттвы на арене Первого принца и открой сундук в скрытой пещере.
Special-Made Bone-Strengthening Pellet|3|0|Получается у Сюй Дога после победы над Чэнь Луном у Северного берега Горького озера.
The Spirit of Captain Wise-Voice|3|0|Выпадает с Капитана Мудроголосого на вершине пагоды в Царстве пагоды.
The Spirit of Captain Kalpa-Wave|3|0|Выпадает с Капитана Калпа-Волны у входа в Храм Нового Грома.
The Spirit of Captain Void-Illusion|3|0|Подними у павшего Капитана Пустой Иллюзии возле Дороги долголетия.
The Spirit of Captain Lotus-Vision|3|0|Выпадает с Капитана Лотос-Вижн под святилищем Верхняя пагода.
Proto-Amourworm|4|0|Выпадает со Старшего червя любви в Паучьем логове.
Rice Cocoons|4|0|Случайно выпадают из разрушаемых коконов в Паучьем логове; нужны для кормления червя в Деревне Зодиака.
Past-Echo|4|0|Выпадает с Правой руки бодхисаттвы на Утёсе забвения.
Blood Stained Needle|4|0|Награда за вторую битву с Чжу Бацзе в грязевой яме Паучьего логова.
Violet Hail|4|1|Случайный дроп с даосов с метёлками в Деревне опавших лепестков после разговора с Даосом Ми; забери до завершения секретной области.
Journeyer's Chart (Black Wind Mountain)|1|0|Бесплатно выдаётся Хранителем при первой встрече в Чёрной Ветровой горе.
Journeyer's Chart (Yellow Wind Ridge)|2|0|Покупается у святилищ Хранителя во второй главе.
Journeyer's Chart (The New West)|3|0|Покупается у святилищ Хранителя в Новом Западе.
Journeyer's Chart (The Webbed Hollow)|4|0|Покупается у святилищ Хранителя в Паучьем логове.
Journeyer's Chart (The Flaming Mountains)|5|0|Покупается у святилищ Хранителя в Огненных горах.
Journeyer's Chart (Mount Huaguo)|6|0|Покупается у святилищ Хранителя на горе Хуагuo.
Incense Trail Talisman|1|0|Выдаётся Хранителем у первого святилища в Лесу волков после его исчезновения.
Ruyi Scroll|3|0|Награда Чэнь Луна после доставки Особой пилюли укрепления костей; открывает Деревню Зодиака.
Snow Fox Brush (item)|3|0|Начало цепочки Лиса: осмотри тело белой лисы у деревянных балок возле Леса блаженства.
`);
// Предметы, которые уже были в первой версии, сохраняют те же ID и пользовательские отметки.
const legacy=[
{id:"fireproof-mantle",name:"Fireproof Mantle",ru:"Огнеупорная накидка",category:"Сосуды",chapter:"1",symbol:"♨",missable:false,description:"Сосуд, помогающий противостоять огню. Получается в секретной области первой главы после победы над Старым Цзинь-чи.",source:"Глава 1 · Древний храм Гуаньинь"},
{id:"red-tides",name:"Red Tides",ru:"Красные приливы",category:"Трансформации",chapter:"1",symbol:"♨",missable:false,description:"Трансформация в Гуанчжи. Получается после победы над этим духом-хранителем.",source:"Глава 1 · Лес волков"},
{id:"skandha-form",name:"Skandha of Form",ru:"Скандха формы",category:"Ключевые предметы",chapter:"1",symbol:"◈",missable:false,description:"Один из предметов серии Скандх.",source:"Глава 1"},
{id:"loong-scales",name:"Loong Scales",ru:"Чешуя дракона",category:"Ключевые предметы",chapter:"2",symbol:"◈",missable:false,description:"Ключевой предмет, открывающий доступ к скрытым битвам с драконами.",source:"Глава 2"},
{id:"keenness-tiger",name:"Keeness of Tiger",ru:"Острота тигра",category:"Ключевые предметы",chapter:"2",symbol:"◈",missable:false,description:"Предмет для открытия прохода в Храме присевшего тигра.",source:"Глава 2"},
{id:"venomous-armguard",name:"Venomous Armguard",ru:"Ядовитые наручи",category:"Броня",chapter:"4",symbol:"⬡",missable:true,description:"В первой битве с Даосом яда сломай четыре руки на его спине. Предмет можно пропустить до следующего цикла.",source:"Глава 4 · Паучье логово"},
{id:"plantain-fan",name:"Plantain Fan",ru:"Банановый веер",category:"Сосуды",chapter:"5",symbol:"❀",missable:false,description:"Сюжетная награда за завершение пятой главы.",source:"Глава 5"},
{id:"flame-orb",name:"Flame Orb",ru:"Огненная сфера",category:"Диковинки",chapter:"5",symbol:"✧",missable:false,description:"Падает с Ржаво-золотой телеги после уничтожения телег Пяти стихий.",source:"Глава 5"},
{id:"golden-feng-tail",name:"Golden Feng-Tail Crown",ru:"Золотая корона Фэн-вэя",category:"Броня",chapter:"6",symbol:"♛",missable:false,description:"Получается после победы над Генералом Фэн-вэем.",source:"Глава 6"},
{id:"ruyi-jingu-bang",name:"Ruyi Jingu Bang",ru:"Посох Жуи Цзиньгу Бан",category:"Оружие",chapter:"6",symbol:"⚔",missable:false,description:"Легендарный посох Сунь Укуна.",source:"Глава 6"}
];
legacy.forEach(x=>{const index=ITEMS.findIndex(i=>i.name.toLowerCase()===x.name.toLowerCase()||i.id===x.id);if(index>=0)ITEMS.splice(index,1);ITEMS.push(x)});
const CATEGORIES=["Все","Оружие","Броня","Диковинки","Сосуды","Духи","Трансформации","Реликвии","Заклинания","Тыквы","Напитки","Выдержки","Лекарства","Формулы","Материалы","Ингредиенты","Ключевые предметы"];
let collected=loadProgress(),activeCategory="Все",activeItem=null;
const $=id=>document.getElementById(id);
function loadProgress(){try{const v=JSON.parse(localStorage.getItem(STORAGE_KEY));return Array.isArray(v)?v:[]}catch{return []}}
function saveProgress(){localStorage.setItem(STORAGE_KEY,JSON.stringify(collected))}
function renderCategories(){
 const visible=CATEGORIES.filter(cat=>cat==="Все"||ITEMS.some(i=>i.category===cat));
 $("categoryList").innerHTML=visible.map(cat=>{
  const list=cat==="Все"?ITEMS:ITEMS.filter(i=>i.category===cat);
  const done=list.filter(i=>collected.includes(i.id)).length;
  return '<button class="category-tab '+(activeCategory===cat?"active":"")+'" data-category="'+cat+'">'+cat+' <span class="category-count">'+done+'/'+list.length+'</span></button>';
 }).join("");
 document.querySelectorAll(".category-tab").forEach(btn=>btn.addEventListener("click",()=>{activeCategory=btn.dataset.category;renderCategories();renderItems()}));
}
function getFiltered(){
 const q=$("searchInput").value.trim().toLowerCase(),status=$("statusFilter").value,chapter=$("chapterFilter").value,sort=$("sortFilter").value;
 const list=ITEMS.filter(i=>{
  const text=(i.name+" "+(i.ru||"")+" "+i.category+" "+i.description+" "+i.source).toLowerCase();
  const chapterMatch=chapter==="all"||(chapter==="special"?(String(i.chapter).includes("NG+")||/Challenge|Deluxe/i.test(i.chapter)):i.chapter===chapter);
  return (activeCategory==="Все"||i.category===activeCategory)&&(!q||text.includes(q))&&(status==="all"||(status==="collected"&&collected.includes(i.id))||(status==="missing"&&!collected.includes(i.id))||(status==="missable"&&i.missable))&&chapterMatch;
 });
 list.sort((a,b)=>{
  if(sort==="name")return (a.ru||a.name).localeCompare(b.ru||b.name,"ru");
  if(sort==="missable")return Number(b.missable)-Number(a.missable)||(a.ru||a.name).localeCompare(b.ru||b.name,"ru");
  if(sort==="missing")return Number(collected.includes(a.id))-Number(collected.includes(b.id))||(a.ru||a.name).localeCompare(b.ru||b.name,"ru");
  const chapterNum=x=>{const m=String(x.chapter).match(/^[0-9]+/);return m?Number(m[0]):99};
  return chapterNum(a)-chapterNum(b)||(a.ru||a.name).localeCompare(b.ru||b.name,"ru");
 });
 return list;
}
function renderItems(){
 const list=getFiltered();
 $("itemGrid").innerHTML=list.map(i=>{const done=collected.includes(i.id);return '<article class="item-card '+(done?"is-collected":"")+'" data-id="'+i.id+'"><div class="card-top"><div class="item-icon">'+i.symbol+'</div><span class="checkmark">✓</span></div><div class="item-category">'+i.category+'</div><h3 class="item-name">'+(i.ru||i.name)+'</h3><div class="item-bottom"><span>'+i.name+'</span><span class="'+(i.missable?"missable":"")+'">'+(i.missable?"МОЖНО ПРОПУСТИТЬ":(String(i.chapter).startsWith("NG")||i.chapter==="Challenge"||String(i.chapter).includes("Deluxe")?i.chapter:"ГЛАВА "+i.chapter))+'</span></div></article>'}).join("");
 $("emptyState").hidden=list.length!==0;$("resultLabel").textContent="Показано "+list.length+" предметов";
 document.querySelectorAll(".item-card").forEach(card=>card.addEventListener("click",()=>openDetails(card.dataset.id)));
 updateProgress();
}
function updateProgress(){const total=ITEMS.length,done=ITEMS.filter(i=>collected.includes(i.id)).length,pct=total?Math.round(done/total*100):0;renderCategoryProgress();$("progressPercent").textContent=pct+"%";$("progressCount").textContent=done+" из "+total+" собрано";$("progressFill").style.width=pct+"%";$("totalCount").textContent=total;$("collectedCount").textContent=done;$("missingCount").textContent=total-done}
function renderCategoryProgress(){document.querySelectorAll(".category-tab").forEach(btn=>{const cat=btn.dataset.category,list=cat==="Все"?ITEMS:ITEMS.filter(i=>i.category===cat),done=list.filter(i=>collected.includes(i.id)).length,span=btn.querySelector(".category-count");if(span)span.textContent=done+"/"+list.length})}
function openDetails(id){activeItem=ITEMS.find(i=>i.id===id);if(!activeItem)return;$("detailSymbol").textContent=activeItem.symbol;$("detailCategory").textContent=activeItem.category+" · "+(String(activeItem.chapter).startsWith("NG")||activeItem.chapter==="Challenge"?activeItem.chapter:"ГЛАВА "+activeItem.chapter);$("detailName").textContent=(activeItem.ru||activeItem.name)+" / "+activeItem.name;$("detailDescription").textContent=activeItem.description;$("detailMeta").textContent=activeItem.source+(activeItem.missable?" · ВНИМАНИЕ: МОЖНО ПРОПУСТИТЬ":"");$("detailToggle").textContent=collected.includes(id)?"Убрать отметку":"Отметить собранным";$("detailDialog").showModal()}
function toggleItem(id){collected=collected.includes(id)?collected.filter(x=>x!==id):[...collected,id];saveProgress();renderItems();if(activeItem&&activeItem.id===id)$("detailToggle").textContent=collected.includes(id)?"Убрать отметку":"Отметить собранным"}
$("searchInput").addEventListener("input",renderItems);$("statusFilter").addEventListener("change",renderItems);$("chapterFilter").addEventListener("change",renderItems);$("sortFilter").addEventListener("change",renderItems);
$("closeDialog").addEventListener("click",()=>$("detailDialog").close());$("detailToggle").addEventListener("click",()=>activeItem&&toggleItem(activeItem.id));
$("detailDialog").addEventListener("click",e=>{if(e.target===$("detailDialog"))$("detailDialog").close()});
$("resetFilters").addEventListener("click",()=>{$("searchInput").value="";$("statusFilter").value="all";$("chapterFilter").value="all";$("sortFilter").value="chapter";activeCategory="Все";renderCategories();renderItems()});
$("exportBtn").addEventListener("click",()=>{const data={format:"destined-one-tracker",version:2,exportedAt:new Date().toISOString(),collected};const blob=new Blob([JSON.stringify(data,null,2)],{type:"application/json"});const url=URL.createObjectURL(blob);const a=document.createElement("a");a.href=url;a.download="wukong-progress.json";a.click();URL.revokeObjectURL(url)});
$("importBtn").addEventListener("click",()=>$("importFile").click());
$("importFile").addEventListener("change",async e=>{const file=e.target.files[0];if(!file)return;try{const data=JSON.parse(await file.text());const ids=Array.isArray(data)?data:data.collected;if(!Array.isArray(ids))throw new Error();collected=[...new Set(ids.filter(id=>ITEMS.some(i=>i.id===id)))];saveProgress();renderItems();alert("Прогресс импортирован.")}catch{alert("Не удалось прочитать файл прогресса.")}e.target.value=""});
renderCategories();renderItems();
