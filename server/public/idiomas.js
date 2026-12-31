// Idiomas do proMato. A tela é escrita em português e traduzida aqui, trecho a trecho.
// Uma linha por texto: português¦espanhol¦italiano¦chinês¦alemão¦russo. {} é um trecho variável; {0:a/b/c} é o plural russo do trecho 0.
const IDI={pt:['pt-BR','Português (Brasil)'],es:['es-AR','Español'],it:['it-IT','Italiano'],zh:['zh-CN','中文'],de:['de-DE','Deutsch'],ru:['ru-RU','Русский']};
const BAN={pt:'<path fill="#1f9a4c" d="M0 0h24v16H0z"/><path fill="#ffd83b" d="m12 2 9 6-9 6-9-6z"/><circle cx="12" cy="8" r="3.300" fill="#23408e"/>',es:'<path fill="#c8242c" d="M0 0h24v16H0z"/><path fill="#ffc93c" d="M0 4h24v8H0z"/>',it:'<path fill="#fff" d="M0 0h24v16H0z"/><path fill="#1f9150" d="M0 0h8v16H0z"/><path fill="#cf3340" d="M16 0h8v16h-8z"/>',zh:'<path fill="#d9281e" d="M0 0h24v16H0z"/><path fill="#ffdf3a" d="m5 2 .9 2.700h2.800L6.400 6.300l.9 2.700L5 7.400 2.700 9l.9-2.700L1.300 4.700h2.800z"/><g fill="#ffdf3a"><circle cx="10" cy="2" r=".8"/><circle cx="12" cy="4" r=".8"/><circle cx="12" cy="7" r=".8"/><circle cx="10" cy="9" r=".8"/></g>',de:'<path d="M0 0h24v16H0z"/><path fill="#d6202a" d="M0 5.330h24V16H0z"/><path fill="#ffcc2f" d="M0 10.670h24V16H0z"/>',ru:'<path fill="#fff" d="M0 0h24v16H0z"/><path fill="#2348a5" d="M0 5.330h24V16H0z"/><path fill="#d2282e" d="M0 10.670h24V16H0z"/>'};
const ban=l=>`<svg class="bn" viewBox="0 0 24 16" aria-hidden="true">${BAN[l]}</svg>`;
const DIC=String.raw`Terminal Barra Funda¦Terminal Barra Funda¦Terminal Barra Funda¦Barra Funda 客运站¦Busbahnhof Barra Funda¦автовокзал Barra Funda
Campo de Marte¦Campo de Marte¦Campo de Marte¦Campo de Marte 机场¦Flugplatz Campo de Marte¦аэродром Campo de Marte
Rodoviária de Goiânia¦Terminal de autobuses de Goiânia¦Autostazione di Goiânia¦Goiânia 客运站¦Busbahnhof Goiânia¦автовокзал Гоянии
Aeroporto Santa Genoveva¦Aeropuerto Santa Genoveva¦Aeroporto Santa Genoveva¦Santa Genoveva 机场¦Flughafen Santa Genoveva¦аэропорт Santa Genoveva
Rodoviária Interestadual¦Terminal interestatal de autobuses¦Autostazione interstatale¦州际客运站¦Fernbusbahnhof¦междугородний автовокзал
Aeroporto de Brasília¦Aeropuerto de Brasília¦Aeroporto di Brasília¦Brasília 机场¦Flughafen Brasília¦аэропорт Бразилиа
Pousadas¦Posadas¦Pousadas¦民宿¦Pensionen¦Гостевые дома
Pousada¦Posada¦Pousada¦民宿¦Pension¦Гостевой дом
Praias de areia¦Playas de arena¦Spiagge di sabbia¦沙滩¦Sandstrände¦Песчаные пляжи
Acampamentos¦Campamentos¦Campeggi¦营地¦Camps¦Кемпинги
Eco Compartilhado¦Eco Compartido¦Eco Condiviso¦环保拼车¦Öko geteilt¦Эко, совместно
Expedição 4x4¦Expedición 4x4¦Spedizione 4x4¦四驱探险¦4x4-Expedition¦Экспедиция 4x4
Aéreo + Náutica¦Aéreo + Lancha¦Aereo + Barca¦飞机 + 快艇¦Flug + Boot¦Самолёт + лодка
Helicóptero¦Helicóptero¦Elicottero¦直升机¦Hubschrauber¦Вертолёт
Van com chegada à tarde¦Van con llegada por la tarde¦Van con arrivo nel pomeriggio¦商务车，下午到达¦Van, Ankunft am Nachmittag¦Микроавтобус, прибытие днём
Van executiva compartilhada¦Van ejecutiva compartida¦Van executive condiviso¦拼座商务车¦Geteilter Komfort-Van¦Совместный микроавтобус
Van com chegada de manhã¦Van con llegada por la mañana¦Van con arrivo al mattino¦商务车，早上到达¦Van, Ankunft am Morgen¦Микроавтобус, прибытие утром
Van executiva com poltrona-leito¦Van ejecutiva con asiento cama¦Van executive con poltrona letto¦卧铺座椅商务车¦Komfort-Van mit Liegesitzen¦Микроавтобус с креслами-кроватями
SUV 4x4 dividido¦SUV 4x4 compartido¦SUV 4x4 condiviso¦拼座四驱 SUV¦Geteilter 4x4-SUV¦Внедорожник 4x4, совместно
Assento em SUV 4x4¦Asiento en SUV 4x4¦Posto in SUV 4x4¦四驱 SUV 座位¦Sitzplatz im 4x4-SUV¦Место во внедорожнике 4x4
SUV 4x4 só para o grupo¦SUV 4x4 solo para el grupo¦SUV 4x4 solo per il gruppo¦团队专用四驱 SUV¦4x4-SUV nur für die Gruppe¦Внедорожник 4x4 только для группы
SUV 4x4 com motorista¦SUV 4x4 con chofer¦SUV 4x4 con autista¦四驱 SUV（含司机）¦4x4-SUV mit Fahrer¦Внедорожник 4x4 с водителем
Assento em táxi aéreo¦Asiento en taxi aéreo¦Posto in aerotaxi¦空中的士座位¦Sitzplatz im Lufttaxi¦Место в аэротакси
Táxi aéreo, assento compartilhado¦Taxi aéreo, asiento compartido¦Aerotaxi, posto condiviso¦空中的士，拼座¦Lufttaxi, geteilter Flug¦Аэротакси, совместный рейс
Táxi aéreo fretado¦Taxi aéreo privado¦Aerotaxi privato¦包机¦Gechartertes Lufttaxi¦Частный рейс аэротакси
Aeronave exclusiva do grupo¦Aeronave exclusiva del grupo¦Aereo riservato al gruppo¦团队专用飞机¦Flugzeug nur für die Gruppe¦Самолёт только для группы
Helicóptero até o polo¦Helicóptero hasta el destino¦Elicottero fino a destinazione¦直升机直达目的地城镇¦Hubschrauber bis zum Zielort¦Вертолёт до города назначения
Helicóptero exclusivo do grupo¦Helicóptero exclusivo del grupo¦Elicottero riservato al gruppo¦团队专用直升机¦Hubschrauber nur für die Gruppe¦Вертолёт только для группы
Avião + helicóptero¦Avión + helicóptero¦Aereo + elicottero¦飞机 + 直升机¦Flugzeug + Hubschrauber¦Самолёт + вертолёт
Tubos de varas de pesca¦Tubos de cañas de pescar¦Tubi per canne da pesca¦钓竿筒¦Angelrohre¦Тубусы для удочек
Até 2 m cada¦Hasta 2 m cada uno¦Fino a 2 m ciascuno¦每个最长 2 米¦Je bis 2 m¦До 2 м каждый
Caixas térmicas 45 L¦Neveras portátiles 45 L¦Borse frigo 45 L¦45 升保温箱¦Kühlboxen 45 L¦Термобоксы 45 л
Uma por volume¦Una por bulto¦Una per collo¦每个算一件¦Je ein Gepäckstück¦Каждый — одно место
Barracas¦Carpas¦Tende¦帐篷¦Zelte¦Палатки
Embaladas¦Embaladas¦Imballate¦已打包¦Verpackt¦В чехлах
Heliponto parceiro em {}¦Helipuerto asociado en {}¦Eliporto partner a {}¦{} 合作直升机坪¦Partner-Heliport in {}¦партнёрская вертолётная площадка, {}
Carro parceiro¦Auto asociado¦Auto partner¦合作车辆¦Partnerauto¦Машина партнёра
Seu endereço até {}, sem trocar de carro¦De tu dirección a {}, sin cambiar de auto¦Dal tuo indirizzo a {}, senza cambiare auto¦从您的地址到 {}，无需换车¦Von deiner Adresse bis {}, ohne Umsteigen¦От вашего адреса до {}, без пересадки
Seu endereço até {}¦De tu dirección a {}¦Dal tuo indirizzo a {}¦从您的地址到 {}¦Von deiner Adresse bis {}¦От вашего адреса: {}
{} até {}¦{} a {}¦{} – {}¦{} 至 {}¦{} – {}¦{} – {}
Do campo de pouso à área autorizada mais próxima do destino¦De la pista al área autorizada más cercana al destino¦Dalla pista all'area autorizzata più vicina alla destinazione¦从机场跑道到离目的地最近的许可降落区¦Vom Flugfeld zum nächsten genehmigten Landeplatz am Ziel¦От взлётной полосы до ближайшей разрешённой площадки
Caminhonete 4x4 + voadeira¦Camioneta 4x4 + lancha¦Pick-up 4x4 + barca a motore¦四驱皮卡 + 快艇¦4x4-Pick-up + Motorboot¦Пикап 4x4 + моторная лодка
Pela rampa de embarque de {}, com piloteiro e coletes¦Por la rampa de embarque de {}, con lanchero y chalecos¦Dalla rampa d'imbarco di {}, con barcaiolo e giubbotti¦经 {} 登船坡道，配船夫和救生衣¦Über die Bootsrampe von {}, mit Bootsführer und Westen¦Через причал в {}, с лодочником и жилетами
Sabores¦Sabores¦Sapori¦美食¦Kulinarik¦Вкусы
No rio¦En el río¦Sul fiume¦河上活动¦Auf dem Fluss¦На реке
Cultura e história¦Cultura e historia¦Cultura e storia¦文化与历史¦Kultur und Geschichte¦Культура и история
Aventura¦Aventura¦Avventura¦探险¦Abenteuer¦Приключения
Feiras e festas¦Ferias y fiestas¦Fiere e feste¦集市与节庆¦Märkte und Feste¦Ярмарки и праздники
manhã¦mañana¦mattina¦上午¦Vormittag¦утро
tarde¦tarde¦pomeriggio¦下午¦Nachmittag¦день
noite¦noche¦sera¦晚上¦Abend¦вечер
dia inteiro¦día completo¦giornata intera¦全天¦ganzer Tag¦весь день
Jantar de peixe na brasa¦Cena de pescado a las brasas¦Cena di pesce alla brace¦炭烤鱼晚餐¦Abendessen mit Fisch vom Grill¦Ужин с рыбой на углях
Mesa à beira-rio, com peixe de criação, arroz e pequi.¦Mesa junto al río, con pescado de criadero, arroz y pequi.¦Tavola in riva al fiume, con pesce d'allevamento, riso e pequi.¦河畔餐桌，养殖鱼、米饭和 pequi 果。¦Tisch am Fluss, mit Zuchtfisch, Reis und Pequi-Frucht.¦Стол у реки: рыба с фермы, рис и плоды пеки.
Jantar caipira com moda de viola¦Cena campestre con música de viola¦Cena contadina con musica di viola¦乡村晚餐与十弦琴民谣¦Ländliches Abendessen mit Viola-Musik¦Деревенский ужин под виолу
Fogão a lenha, doces goianos e violeiro ao vivo.¦Cocina a leña, dulces de Goiás y músico en vivo.¦Cucina a legna, dolci del Goiás e musica dal vivo.¦柴火灶、戈亚斯甜点和现场琴师。¦Holzofen, Süßes aus Goiás und Live-Musik.¦Дровяная печь, сладости Гояса и живая музыка.
Almoço na praia de areia¦Almuerzo en la playa de arena¦Pranzo sulla spiaggia di sabbia¦沙滩午餐¦Mittagessen am Sandstrand¦Обед на песчаном пляже
Tenda, churrasco e frutas no banco de areia.¦Toldo, asado y frutas en el banco de arena.¦Tenda, grigliata e frutta sul banco di sabbia.¦沙洲上的凉棚、烤肉和水果。¦Zeltdach, Grillfleisch und Obst auf der Sandbank.¦Навес, шашлык и фрукты на песчаной косе.
Oficina de cozinha goiana¦Taller de cocina de Goiás¦Laboratorio di cucina del Goiás¦戈亚斯烹饪工坊¦Kochkurs mit Küche aus Goiás¦Мастер-класс по кухне Гояса
Pamonha e empadão feitos por você, com lanche no fim.¦Pamonha y empanada grande hechas por ti, con merienda al final.¦Pamonha e torta salata fatte da te, con merenda finale.¦亲手制作玉米糕和咸派，最后一起品尝。¦Pamonha und Pastete selbst gemacht, danach Imbiss.¦Памонья и пирог своими руками, в конце — угощение.
Voadeira ao pôr do sol¦Lancha al atardecer¦Barca al tramonto¦日落快艇游¦Bootsfahrt bei Sonnenuntergang¦Лодка на закате
Uma hora e meia de rio, com parada para fotos.¦Una hora y media de río, con parada para fotos.¦Un'ora e mezza sul fiume, con sosta per le foto.¦一个半小时游河，中途停船拍照。¦Anderthalb Stunden auf dem Fluss, mit Fotostopp.¦Полтора часа по реке с остановкой для фото.
Botos e aves com guia¦Delfines de río y aves con guía¦Delfini di fiume e uccelli con guida¦向导带看淡水海豚与鸟类¦Flussdelfine und Vögel mit Guide¦Речные дельфины и птицы с гидом
Saída cedo e em silêncio, com binóculos.¦Salida temprano y en silencio, con binoculares.¦Partenza presto e in silenzio, con binocolo.¦清晨安静出发，配望远镜。¦Früh und leise los, mit Fernglas.¦Ранний тихий выход, с биноклями.
Jet ski com condutor¦Moto de agua con conductor¦Moto d'acqua con conducente¦水上摩托（有驾驶员）¦Jetski mit Fahrer¦Гидроцикл с водителем
30 minutos, um viajante por vez na garupa de condutor habilitado. A partir de 7 anos. Preço por até 2 pessoas.¦30 minutos, un viajero por vez detrás de un conductor habilitado. Desde los 7 años. Precio para hasta 2 personas.¦30 minuti, un viaggiatore alla volta dietro un conducente abilitato. Dai 7 anni. Prezzo fino a 2 persone.¦30 分钟，每次一人坐在持证驾驶员身后。7 岁以上。价格最多含 2 人。¦30 Minuten, je ein Gast hinter einem Fahrer mit Führerschein. Ab 7 Jahren. Preis für bis zu 2 Personen.¦30 минут, по одному пассажиру за водителем с правами. С 7 лет. Цена за группу до 2 человек.
Caiaque e stand up¦Kayak y stand up paddle¦Kayak e stand up paddle¦皮划艇与桨板¦Kajak und Stand-up-Paddling¦Каяк и сапборд
Remada em trecho calmo, com colete e instrutor.¦Remo en un tramo tranquilo, con chaleco e instructor.¦Pagaiata in un tratto calmo, con giubbotto e istruttore.¦平静河段划行，配救生衣和教练。¦Paddeln auf ruhigem Abschnitt, mit Weste und Lehrer.¦Гребля на спокойном участке, с жилетом и инструктором.
Pesca esportiva com piloteiro¦Pesca deportiva con lanchero¦Pesca sportiva con barcaiolo¦船夫陪同的运动钓鱼¦Sportangeln mit Bootsführer¦Спортивная рыбалка с лодочником
Barco, combustível e iscas. Pesque e solte. Preço por barco, até 3 pessoas.¦Barco, combustible y carnadas. Pesca y suelta. Precio por barco, hasta 3 personas.¦Barca, carburante ed esche. Pesca e rilascio. Prezzo per barca, fino a 3 persone.¦含船、燃油和鱼饵。钓后放生。按船计价，最多 3 人。¦Boot, Treibstoff und Köder. Fangen und freilassen. Preis pro Boot, bis 3 Personen.¦Лодка, топливо и наживка. Поймал — отпусти. Цена за лодку, до 3 человек.
Cultura Iny Karajá¦Cultura Iny Karajá¦Cultura Iny Karajá¦Iny Karajá 原住民文化¦Kultur der Iny Karajá¦Культура народа ины-каража
História e artesanato com moradores das aldeias de Aruanã. A visita depende do aceite da comunidade.¦Historia y artesanía con habitantes de las aldeas de Aruanã. La visita depende de que la comunidad acepte.¦Storia e artigianato con gli abitanti dei villaggi di Aruanã. La visita dipende dal consenso della comunità.¦与 Aruanã 村民一起了解历史和手工艺。参观须经社区同意。¦Geschichte und Kunsthandwerk mit Bewohnern der Dörfer von Aruanã. Der Besuch hängt von der Zustimmung der Gemeinschaft ab.¦История и ремёсла вместе с жителями деревень Аруаны. Визит возможен с согласия общины.
Cidade de Goiás e Cora Coralina¦Ciudad de Goiás y Cora Coralina¦Città di Goiás e Cora Coralina¦戈亚斯古城与 Cora Coralina¦Stadt Goiás und Cora Coralina¦Город Гояс и Кора Коралина
Bate-volta ao centro histórico, Patrimônio Mundial, com guia e almoço.¦Excursión de un día al centro histórico, Patrimonio Mundial, con guía y almuerzo.¦Gita in giornata al centro storico, Patrimonio Mondiale, con guida e pranzo.¦世界遗产古城一日往返，含向导和午餐。¦Tagesausflug in die Altstadt, Welterbe, mit Guide und Mittagessen.¦Поездка на день в исторический центр, объект Всемирного наследия, с гидом и обедом.
Roda de histórias do Araguaia¦Ronda de historias del Araguaia¦Racconti dell'Araguaia¦阿拉瓜亚河故事会¦Geschichtenrunde vom Araguaia¦Вечер историй Арагуаи
Causos de barqueiros e a história da navegação no rio.¦Relatos de barqueros y la historia de la navegación en el río.¦Racconti di barcaioli e storia della navigazione sul fiume.¦船夫的趣闻和河运历史。¦Erzählungen der Bootsleute und Geschichte der Flussschifffahrt.¦Байки лодочников и история судоходства на реке.
Serra Azul e mirantes¦Serra Azul y miradores¦Serra Azul e belvedere¦Serra Azul 与观景台¦Serra Azul und Aussichtspunkte¦Серра-Азул и смотровые площадки
Trilha guiada no parque estadual, com cachoeira e discoporto.¦Sendero guiado en el parque estatal, con cascada y “ovnipuerto”.¦Sentiero guidato nel parco statale, con cascata e “discoporto”.¦州立公园向导徒步，有瀑布和“飞碟机场”。¦Geführte Wanderung im Staatspark, mit Wasserfall und „Ufo-Landeplatz“.¦Тропа с гидом в парке штата: водопад и «аэродром для НЛО».
Parque das Águas Quentes¦Parque das Águas Quentes¦Parco delle Acque Calde¦温泉公园¦Thermalpark Águas Quentes¦Парк горячих источников
Tarde nas piscinas termais de Barra do Garças.¦Tarde en las piscinas termales de Barra do Garças.¦Pomeriggio nelle piscine termali di Barra do Garças.¦在 Barra do Garças 温泉池度过下午。¦Nachmittag in den Thermalbecken von Barra do Garças.¦День в термальных бассейнах Барра-ду-Гарсас.
Passeio a cavalo¦Paseo a caballo¦Passeggiata a cavallo¦骑马游¦Ausritt¦Конная прогулка
Duas horas por fazenda e vereda, com condutor e capacete.¦Dos horas por hacienda y palmares, con guía y casco.¦Due ore tra fattoria e palmeti, con guida e casco.¦两小时穿行农场与棕榈湿地，配向导和头盔。¦Zwei Stunden durch Farm und Palmenauen, mit Führer und Helm.¦Два часа по ферме и пальмовым долинам, с проводником и шлемом.
Trilha 4x4 no Cerrado¦Ruta 4x4 por el Cerrado¦Percorso 4x4 nel Cerrado¦塞拉多草原四驱越野¦4x4-Tour durch den Cerrado¦Джип-тур по серраду
Estrada de terra, mirante e banho de córrego.¦Camino de tierra, mirador y baño en un arroyo.¦Strada sterrata, belvedere e bagno nel ruscello.¦土路、观景台和溪水浴。¦Piste, Aussichtspunkt und Bad im Bach.¦Грунтовка, смотровая площадка и купание в ручье.
Voo panorâmico de helicóptero¦Vuelo panorámico en helicóptero¦Volo panoramico in elicottero¦直升机观光飞行¦Hubschrauber-Rundflug¦Обзорный полёт на вертолёте
15 minutos sobre o rio. Depende do tempo.¦15 minutos sobre el río. Depende del clima.¦15 minuti sopra il fiume. Dipende dal meteo.¦河上飞行 15 分钟。视天气而定。¦15 Minuten über dem Fluss. Wetterabhängig.¦15 минут над рекой. Зависит от погоды.
Feira de artesanato e produtores¦Feria de artesanía y productores¦Fiera di artigianato e produttori¦手工艺与农产品集市¦Markt für Kunsthandwerk und Erzeuger¦Ярмарка ремёсел и фермеров
Transporte, guia e degustação. A data segue o calendário local.¦Transporte, guía y degustación. La fecha sigue el calendario local.¦Trasporto, guida e degustazione. La data segue il calendario locale.¦含交通、向导和品尝。日期以当地日程为准。¦Transport, Guide und Verkostung. Termin nach lokalem Kalender.¦Транспорт, гид и дегустация. Дата по местному календарю.
Noite de música na praia¦Noche de música en la playa¦Serata di musica in spiaggia¦沙滩音乐夜¦Musikabend am Strand¦Музыкальный вечер на пляже
Show na estrutura de temporada, com volta de barco.¦Show en el escenario de temporada, con regreso en barco.¦Concerto nella struttura stagionale, con rientro in barca.¦旺季舞台演出，乘船返回。¦Konzert auf der Saisonbühne, Rückfahrt per Boot.¦Концерт на сезонной площадке, обратно на лодке.
Exposição agropecuária e shows¦Exposición agropecuaria y shows¦Fiera agricola e concerti¦农牧展与演出¦Landwirtschaftsmesse und Konzerte¦Сельхозвыставка и концерты
Ingresso e transporte, quando há evento na cidade.¦Entrada y transporte, cuando hay evento en la ciudad.¦Ingresso e trasporto, quando c'è l'evento in città.¦城里有活动时，含门票和交通。¦Eintritt und Transport, wenn in der Stadt etwas stattfindet.¦Билет и транспорт, когда в городе есть событие.
Sabores do Araguaia¦Sabores del Araguaia¦Sapori dell'Araguaia¦阿拉瓜亚风味¦Kulinarischer Araguaia¦Вкусы Арагуаи
Aventura no Cerrado¦Aventura en el Cerrado¦Avventura nel Cerrado¦塞拉多探险¦Abenteuer im Cerrado¦Приключения в серраду
Família no rio¦Familia en el río¦Famiglia sul fiume¦河上亲子游¦Familie am Fluss¦Семья на реке
Pesca e brasa¦Pesca y brasas¦Pesca e brace¦垂钓与炭烤¦Angeln und Grillen¦Рыбалка и угли
A dois¦En pareja¦In coppia¦二人世界¦Zu zweit¦Вдвоём
Sem refeições¦Sin comidas¦Senza pasti¦不含餐¦Ohne Verpflegung¦Без питания
Café e jantar¦Desayuno y cena¦Colazione e cena¦早餐和晚餐¦Halbpension¦Завтрак и ужин
Completa¦Completa¦Completa¦全套¦komplett¦Полный набор
Completo¦Completo¦Completo¦全含¦komplett¦Всё включено
Sem¦Sin¦Senza¦无¦Ohne¦Без съёмки
Essencial¦Esencial¦Essenziale¦基础¦Basis¦Базовый
Na medida¦A medida¦Su misura¦刚刚好¦genau richtig¦В самый раз
Com drone¦Con dron¦Con drone¦含无人机¦Mit Drohne¦С дроном
Você mesmo registra a viagem.¦Tú mismo registras el viaje.¦Sei tu a immortalare il viaggio.¦您自己记录旅程。¦Du hältst die Reise selbst fest.¦Вы снимаете поездку сами.
2 horas no momento escolhido, com 30 fotos tratadas.¦2 horas en el momento elegido, con 30 fotos editadas.¦2 ore nel momento scelto, con 30 foto ritoccate.¦在所选时刻拍摄 2 小时，含 30 张精修照片。¦2 Stunden zum gewählten Moment, mit 30 bearbeiteten Fotos.¦2 часа в выбранный момент, 30 обработанных фото.
1 dia inteiro, com 120 fotos tratadas e 3 shorts editados.¦1 día completo, con 120 fotos editadas y 3 shorts editados.¦1 giornata intera, con 120 foto ritoccate e 3 short montati.¦全天拍摄，含 120 张精修照片和 3 个剪辑短片。¦1 ganzer Tag, mit 120 bearbeiteten Fotos und 3 geschnittenen Shorts.¦Целый день, 120 обработанных фото и 3 смонтированных коротких видео.
A Completa, mais imagens aéreas com operador autorizado.¦La Completa, más imágenes aéreas con operador autorizado.¦La Completa, più riprese aeree con operatore autorizzato.¦全套服务，外加持证飞手的航拍。¦Komplett, dazu Luftaufnahmen mit zugelassenem Piloten.¦Полный набор плюс аэросъёмка с лицензированным оператором.
Disponível em {}¦Disponible en {}¦Disponibile a {}¦仅限：{}¦Verfügbar in {}¦Доступно: {}
Disponível de {} a {}¦Disponible de {} a {}¦Disponibile da {} a {}¦{}至{}开放¦Verfügbar von {} bis {}¦Доступно: {} – {}
Cadeira de rodas¦Silla de ruedas¦Sedia a rotelle¦轮椅¦Rollstuhl¦Инвалидная коляска
Pouco esforço¦Poco esfuerzo¦Poco sforzo¦少费体力¦Wenig Anstrengung¦Без нагрузок
Criança pequena¦Niño pequeño¦Bambino piccolo¦幼儿¦Kleinkind¦Маленький ребёнок
Ambiente calmo¦Ambiente tranquilo¦Ambiente tranquillo¦安静环境¦Ruhige Umgebung¦Спокойная обстановка
Baixa visão ou cegueira¦Baja visión o ceguera¦Ipovisione o cecità¦低视力或失明¦Sehbehinderung oder Blindheit¦Слабое зрение или слепота
Surdez ou baixa audição¦Sordera o baja audición¦Sordità o ipoacusia¦耳聋或听力不佳¦Taubheit oder Schwerhörigkeit¦Глухота или слабый слух
Vegetariano¦Vegetariano¦Vegetariano¦素食¦Vegetarisch¦Вегетарианство
Vegano¦Vegano¦Vegano¦纯素¦Vegan¦Веганство
Sem lactose¦Sin lactosa¦Senza lattosio¦无乳糖¦Laktosefrei¦Без лактозы
Sem glúten¦Sin gluten¦Senza glutine¦无麸质¦Glutenfrei¦Без глютена
Diabetes¦Diabetes¦Diabete¦糖尿病¦Diabetes¦Диабет
Pressão alta¦Presión alta¦Pressione alta¦高血压¦Bluthochdruck¦Высокое давление
Leite¦Leche¦Latte¦牛奶¦Milch¦Молоко
Ovo¦Huevo¦Uovo¦鸡蛋¦Ei¦Яйцо
Trigo¦Trigo¦Grano¦小麦¦Weizen¦Пшеница
Amendoim¦Maní¦Arachidi¦花生¦Erdnuss¦Арахис
Castanhas¦Frutos secos¦Frutta a guscio¦坚果¦Schalenfrüchte¦Орехи
Soja¦Soja¦Soia¦大豆¦Soja¦Соя
Peixe¦Pescado¦Pesce¦鱼¦Fisch¦Рыба
Crustáceos¦Crustáceos¦Crostacei¦甲壳类¦Krebstiere¦Ракообразные
Moluscos¦Moluscos¦Molluschi¦软体贝类¦Weichtiere¦Моллюски
Gergelim¦Sésamo¦Sesamo¦芝麻¦Sesam¦Кунжут
alergia a {}¦alergia: {}¦allergia: {}¦{}过敏¦Allergie: {}¦аллергия: {}
Todo o grupo¦Todo el grupo¦Tutto il gruppo¦全团¦Ganze Gruppe¦Вся группа
Viajante {}¦Viajero {}¦Viaggiatore {}¦旅客 {}¦Reisende/r {}¦Путешественник {}
sem acesso para cadeira de rodas¦sin acceso para silla de ruedas¦senza accesso per sedia a rotelle¦轮椅无法进入¦nicht rollstuhlgerecht¦недоступно для коляски
exige esforço¦exige esfuerzo¦richiede sforzo¦需要体力¦anstrengend¦требует усилий
a partir de {} anos¦desde los {} años¦dai {} anni¦{} 岁以上¦ab {} Jahren¦с {} лет
ambiente barulhento¦ambiente ruidoso¦ambiente rumoroso¦环境嘈杂¦laute Umgebung¦шумное место
Arroz com pequi¦Arroz con pequi¦Riso con pequi¦Pequi 果炒饭¦Reis mit Pequi¦Рис с пеки
Tilápia na brasa¦Tilapia a las brasas¦Tilapia alla brace¦炭烤罗非鱼¦Tilapia vom Grill¦Тилапия на углях
Feijão-tropeiro¦Frijoles “tropeiro”¦Fagioli “tropeiro”¦木薯粉炒豆¦Bohnen nach Tropeiro-Art¦Фасоль «тропейро»
Salada de folhas¦Ensalada de hojas¦Insalata verde¦绿叶沙拉¦Blattsalat¦Зелёный салат
Frutas da estação¦Frutas de temporada¦Frutta di stagione¦时令水果¦Obst der Saison¦Сезонные фрукты
Galinhada¦Arroz con pollo¦Riso con pollo¦鸡肉饭¦Hühnerreis¦Рис с курицей
Empadão goiano¦Empanada grande de Goiás¦Torta salata del Goiás¦戈亚斯咸派¦Pastete aus Goiás¦Пирог по-гоясски
Pamonha de queijo¦Pamonha de queso¦Pamonha al formaggio¦奶酪玉米糕¦Pamonha mit Käse¦Памонья с сыром
Couve refogada¦Col rizada salteada¦Cavolo saltato¦炒羽衣甘蓝¦Gedünsteter Grünkohl¦Тушёная капуста кале
Doce de leite¦Dulce de leche¦Dulce de leche¦牛奶焦糖¦Milchkaramell¦Дульсе де лече
Moqueca de banana-da-terra¦Moqueca de plátano macho¦Moqueca di platano¦大蕉椰奶炖菜¦Kochbananen-Moqueca¦Мокека из платана
Abóbora assada com ervas¦Calabaza asada con hierbas¦Zucca al forno con erbe¦香草烤南瓜¦Ofenkürbis mit Kräutern¦Печёная тыква с травами
Vinagrete de feijão¦Vinagreta de frijoles¦Insalata di fagioli¦油醋拌豆¦Bohnensalat¦Салат из фасоли
Compota de mamão verde¦Dulce de papaya verde¦Composta di papaya verde¦青木瓜蜜饯¦Kompott aus grüner Papaya¦Компот из зелёной папайи
Frango grelhado¦Pollo a la plancha¦Pollo alla griglia¦烤鸡肉¦Gegrilltes Hähnchen¦Курица гриль
Arroz com cenoura¦Arroz con zanahoria¦Riso con carote¦胡萝卜饭¦Reis mit Karotten¦Рис с морковью
Purê de mandioca¦Puré de yuca¦Purè di manioca¦木薯泥¦Maniokpüree¦Пюре из маниоки
Tomate e pepino no palito¦Tomate y pepino en palito¦Spiedini di pomodoro e cetriolo¦番茄黄瓜串¦Tomaten-Gurken-Spieße¦Шпажки из томатов и огурцов
Espetinho de frutas¦Brocheta de frutas¦Spiedino di frutta¦水果串¦Obstspieß¦Фрукты на шпажке
Magret de Pato Sous-Vide¦Magret de pato sous-vide¦Petto d'anatra sous-vide¦低温慢煮鸭胸¦Entenbrust Sous-vide¦Утиная грудка су-вид
Molho Béarnaise¦Salsa bearnesa¦Salsa bernese¦贝亚恩酱¦Sauce Béarnaise¦Соус беарнез
Beira-rio¦Junto al río¦In riva al fiume¦河畔¦Am Fluss¦У реки
Fogão a lenha¦Cocina a leña¦Cucina a legna¦柴火灶¦Vom Holzofen¦Дровяная печь
Da horta¦De la huerta¦Dall'orto¦田园¦Aus dem Garten¦С огорода
Turminha¦Para los chicos¦Per i piccoli¦小朋友¦Für die Kleinen¦Для детей
Mesa do Gusto¦Mesa de Gusto¦Tavola di Gusto¦Gusto 餐桌¦Gusto-Tafel¦Стол Gusto
Cozinha convidada¦Cocina invitada¦Cucina ospite¦特邀厨房¦Gastküche¦Приглашённая кухня
Serve¦Sirve¦Va bene¦适合¦Passt¦Подходит
Confirmar¦Confirmar¦Da confermare¦需确认¦Klären¦Уточнить
Não serve¦No sirve¦Non va bene¦不适合¦Passt nicht¦Не подходит
Cozinheira de rancho¦Cocinera de campo¦Cuoca di campagna¦农家厨娘¦Landköchin¦Деревенская повариха
Piloteiro¦Lanchero¦Barcaiolo¦船夫¦Bootsführer¦Лодочник
Piloteiro e remador¦Lanchero y remero¦Barcaiolo e rematore¦船夫兼桨手¦Bootsführer und Paddler¦Лодочник и гребец
Guia de turismo¦Guía de turismo¦Guida turistica¦导游¦Reiseführerin¦Гид
Cavalos e trilhas¦Caballos y senderos¦Cavalli e sentieri¦骑马与越野¦Pferde und Touren¦Лошади и маршруты
Esportes na água¦Deportes acuáticos¦Sport acquatici¦水上运动¦Wassersport¦Водный спорт
Condutores de natureza¦Guías de naturaleza¦Guide naturalistiche¦自然向导¦Naturführer¦Природные гиды
Passeios aéreos¦Paseos aéreos¦Gite aeree¦空中游览¦Rundflüge¦Воздушные прогулки
Cozinha regional¦Cocina regional¦Cucina regionale¦地方菜¦Regionale Küche¦Местная кухня
Eventos e histórias¦Eventos e historias¦Eventi e racconti¦活动与故事¦Events und Geschichten¦События и истории
Dietas e alergias¦Dietas y alergias¦Diete e allergie¦饮食与过敏¦Diäten und Allergien¦Диеты и аллергии
Só eu¦Solo yo¦Solo io¦只有我¦Nur ich¦Только я
Família¦Familia¦Famiglia¦家庭¦Familie¦Семья
Amigos¦Amigos¦Amici¦朋友¦Freunde¦Друзья
Com idosos¦Con mayores¦Con anziani¦带老人¦Mit Älteren¦Пожилые
Descansar¦Descansar¦Riposo¦休息¦Erholung¦Отдых
Rio e pesca¦Río y pesca¦Fiume e pesca¦河与垂钓¦Fluss und Angeln¦Река и рыбалка
Cultura¦Cultura¦Cultura¦文化¦Kultur¦Культура
Comer bem¦Comer bien¦Mangiar bene¦享美食¦Gut essen¦Вкусно поесть
Festa¦Fiesta¦Festa¦派对¦Feiern¦Праздник
Encontramos no seu texto: {}¦Encontramos en tu texto: {}¦Nel tuo testo abbiamo trovato: {}¦从您的文字中找到：{}¦In deinem Text gefunden: {}¦Нашли в вашем тексте: {}
Usamos o clima geral do seu texto.¦Usamos la idea general de tu texto.¦Abbiamo usato il tono generale del tuo testo.¦我们参考了您文字的整体感觉。¦Wir haben uns an der Stimmung deines Textes orientiert.¦Мы опирались на общее настроение текста.
Seu pedido¦Tu pedido¦La tua richiesta¦您的需求¦Dein Wunsch¦Ваш запрос
Segue as palavras que você usou.¦Sigue las palabras que usaste.¦Segue le parole che hai usato.¦按照您的用词挑选。¦Folgt deinen Worten.¦По словам, которые вы написали.
Versão enxuta¦Versión económica¦Versione leggera¦精简版¦Schlanke Version¦Экономный вариант
Mantém o principal e gasta menos.¦Mantiene lo principal y gasta menos.¦Mantiene l'essenziale e costa meno.¦保留重点，花费更少。¦Behält das Wichtigste und kostet weniger.¦Главное остаётся, а стоит меньше.
Com tudo incluído¦Con todo incluido¦Tutto incluso¦全部包含¦Alles inklusive¦Всё включено
Soma refeições e guia do começo ao fim.¦Suma comidas y guía de principio a fin.¦Aggiunge pasti e guida dall'inizio alla fine.¦全程含餐和向导。¦Dazu Mahlzeiten und Guide von Anfang bis Ende.¦Плюс питание и гид от начала до конца.
Opção {}¦Opción {}¦Opzione {}¦方案 {}¦Option {}¦Вариант {}
Ir para o conteúdo¦Ir al contenido¦Vai al contenuto¦跳到内容¦Zum Inhalt¦К содержанию
Sem sinal. Seus vouchers continuam disponíveis; busca e Pix voltam com a conexão.¦Sin señal. Tus vouchers siguen disponibles; la búsqueda y el Pix vuelven con la conexión.¦Nessun segnale. I tuoi voucher restano disponibili; ricerca e Pix tornano con la connessione.¦无信号。凭证仍可使用；恢复连接后可搜索和使用 Pix。¦Kein Netz. Deine Voucher bleiben verfügbar; Suche und Pix kommen mit der Verbindung zurück.¦Нет сети. Ваучеры доступны; поиск и Pix вернутся вместе со связью.
Principal¦Principal¦Principale¦主导航¦Hauptmenü¦Главное меню
Buscar¦Buscar¦Cerca¦搜索¦Suchen¦Поиск
Minhas Viagens¦Mis Viajes¦I miei viaggi¦我的行程¦Meine Reisen¦Мои поездки
Momentos¦Momentos¦Momenti¦精彩瞬间¦Momente¦Моменты
Vouchers Offline¦Vouchers Offline¦Voucher offline¦离线凭证¦Voucher offline¦Ваучеры офлайн
Perfil¦Perfil¦Profilo¦个人¦Profil¦Профиль
Voltar¦Volver¦Indietro¦返回¦Zurück¦Назад
Idioma¦Idioma¦Lingua¦语言¦Sprache¦Язык
Sem sinal agora.¦Sin señal ahora.¦Nessun segnale ora.¦当前无信号。¦Gerade kein Netz.¦Сейчас нет сети.
Reconectar¦Reconectar¦Riconnetti¦重新连接¦Neu verbinden¦Подключиться
Defeso da piracema no Araguaia, de 1º de novembro a 28 de fevereiro: a pesca tem restrições, inclusive o pesque e solte. Confira as regras antes de levar as varas.¦Veda por reproducción en el Araguaia, del 1 de noviembre al 28 de febrero: la pesca tiene restricciones, incluso la de captura y suelta. Consulta las reglas antes de llevar las cañas.¦Fermo pesca riproduttivo sull'Araguaia, dal 1º novembre al 28 febbraio: la pesca è limitata, anche quella con rilascio. Controlla le regole prima di portare le canne.¦阿拉瓜亚河繁殖禁渔期为 11 月 1 日至 2 月 28 日：钓鱼受限，钓后放生也不例外。携带钓竿前请先查看规定。¦Laichschonzeit am Araguaia vom 1. November bis 28. Februar: Angeln ist eingeschränkt, auch Fangen und Freilassen. Prüfe die Regeln, bevor du Ruten mitnimmst.¦Нерестовый запрет на Арагуае с 1 ноября по 28 февраля: рыбалка ограничена, даже по принципу «поймал — отпусти». Проверьте правила, прежде чем брать удочки.
As praias de areia costumam aparecer de junho a setembro. Nesta data o rio pode estar cobrindo o local.¦Las playas de arena suelen aparecer de junio a septiembre. En esta fecha el río puede estar cubriendo el lugar.¦Le spiagge di sabbia emergono di solito da giugno a settembre. In questa data il fiume può coprire il posto.¦沙滩通常在 6 月至 9 月露出。这个日期河水可能淹没该处。¦Die Sandstrände tauchen meist von Juni bis September auf. Zu diesem Termin kann der Fluss den Ort bedecken.¦Песчаные пляжи обычно появляются с июня по сентябрь. В эти даты место может быть под водой.
Alimentação: {}¦Comidas: {}¦Pasti: {}¦餐食：{}¦Verpflegung: {}¦Питание: {}
Alimentação¦Comidas¦Pasti¦餐食¦Verpflegung¦Питание
cardápio {}¦menú {}¦menù {}¦菜单 {}¦Menü {}¦меню «{}»
{} do cardápio {}¦{} del menú {}¦{} dal menù {}¦{}（{} 菜单）¦{} aus dem Menü {}¦{} из меню «{}»
{} dia¦{} día¦{} giorno¦{} 天¦{} Tag¦{} {0:день/дня/дней}
{} dias¦{} días¦{} giorni¦{} 天¦{} Tage¦{} {0:день/дня/дней}
Guia local acompanhando o grupo¦Guía local acompañando al grupo¦Guida locale al seguito del gruppo¦当地向导全程陪同¦Lokaler Guide begleitet die Gruppe¦Местный гид сопровождает группу
Fotógrafo: {}¦Fotógrafo: {}¦Fotografo: {}¦摄影师：{}¦Fotograf: {}¦Фотограф: {}
Fotógrafo¦Fotógrafo¦Fotografo¦摄影师¦Fotograf¦Фотограф
em {}¦en: {}¦durante: {}¦时刻：{}¦bei: {}¦момент: {}
Chegada de barco ao destino¦Llegada en barco al destino¦Arrivo in barca a destinazione¦乘船抵达目的地¦Ankunft per Boot am Ziel¦Прибытие на лодке
Roteiros prontos¦Itinerarios listos¦Itinerari pronti¦现成路线¦Fertige Routen¦Готовые маршруты
por pessoa, {} dias¦por persona, {} días¦a persona, {} giorni¦每人，{} 天¦pro Person, {} Tage¦с человека, {} {0:день/дня/дней}
{} por pessoa¦{} por persona¦{} a persona¦每人 {}¦{} pro Person¦{} с человека
Retirar da viagem¦Quitar del viaje¦Togli dal viaggio¦移出行程¦Aus der Reise nehmen¦Убрать из поездки
Incluir na viagem¦Incluir en el viaje¦Aggiungi al viaggio¦加入行程¦Zur Reise hinzufügen¦Добавить в поездку
Fim de tarde em Aruanã, durante um passeio de voadeira.¦Atardecer en Aruanã, durante un paseo en lancha.¦Tramonto ad Aruanã, durante un giro in barca.¦Aruanã 的傍晚，乘快艇途中。¦Später Nachmittag in Aruanã, während einer Bootsfahrt.¦Вечер в Аруане, во время прогулки на лодке.
Essa luz é linda.¦Qué luz tan linda.¦Che luce bellissima.¦这光线真美。¦Dieses Licht ist wunderschön.¦Какой красивый свет.
há {} h¦hace {} h¦{} h fa¦{} 小时前¦vor {} Std.¦{} ч назад
há {} min¦hace {} min¦{} min fa¦{} 分钟前¦vor {} Min.¦{} мин назад
há {} dia¦hace {} día¦{} giorno fa¦{} 天前¦vor {} Tag¦{} {0:день/дня/дней} назад
há {} dias¦hace {} días¦{} giorni fa¦{} 天前¦vor {} Tagen¦{} {0:день/дня/дней} назад
ontem¦ayer¦ieri¦昨天¦gestern¦вчера
agora¦ahora¦adesso¦刚刚¦jetzt¦сейчас
Três gerações na mesma tenda. As crianças não queriam ir embora.¦Tres generaciones bajo el mismo toldo. Los niños no querían irse.¦Tre generazioni sotto la stessa tenda. I bambini non volevano andare via.¦三代人同在一个凉棚下。孩子们都不想走。¦Drei Generationen unter einem Zeltdach. Die Kinder wollten nicht weg.¦Три поколения под одним навесом. Дети не хотели уезжать.
Qual foi o dia?¦¿Qué día fue?¦Che giorno era?¦是哪一天？¦An welchem Tag war das?¦Какой это был день?
Sábado de manhã.¦Sábado por la mañana.¦Sabato mattina.¦周六上午。¦Samstagvormittag.¦Суббота утром.
Soltamos logo depois da foto.¦Lo soltamos justo después de la foto.¦Liberato subito dopo la foto.¦拍完照就放生了。¦Gleich nach dem Foto freigelassen.¦Отпустили сразу после фото.
Uma manhã ouvindo histórias e conhecendo a cerâmica. Fotografamos com autorização.¦Una mañana escuchando historias y conociendo la cerámica. Fotografiamos con autorización.¦Una mattina tra racconti e ceramica. Abbiamo fotografato con autorizzazione.¦一上午听故事、了解陶艺。拍照已获许可。¦Ein Vormittag mit Geschichten und Keramik. Fotografiert mit Erlaubnis.¦Утро за историями и знакомством с керамикой. Снимали с разрешения.
Primeira vez a cavalo. O condutor foi junto o tempo todo.¦Primera vez a caballo. El guía nos acompañó todo el tiempo.¦Prima volta a cavallo. La guida è stata sempre con noi.¦第一次骑马。向导一路陪着。¦Zum ersten Mal auf dem Pferd. Der Führer war die ganze Zeit dabei.¦Впервые верхом. Проводник всё время был рядом.
O rio visto de cima¦El río visto desde arriba¦Il fiume visto dall'alto¦俯瞰河流¦Der Fluss von oben¦Река с высоты
30 minutos de vento no rosto¦30 minutos de viento en la cara¦30 minuti di vento in faccia¦30 分钟迎风飞驰¦30 Minuten Wind im Gesicht¦30 минут ветра в лицо
Ele apareceu bem do lado do barco¦Apareció justo al lado del barco¦È spuntato proprio accanto alla barca¦它就在船边冒了出来¦Er tauchte direkt neben dem Boot auf¦Он вынырнул прямо у лодки
Moda de viola depois do jantar¦Música de viola después de la cena¦Musica di viola dopo cena¦晚餐后的十弦琴民谣¦Viola-Musik nach dem Abendessen¦Виола после ужина
Bastidores do ensaio de hoje¦Detrás de escena de la sesión de hoy¦Dietro le quinte del servizio di oggi¦今天拍摄的花絮¦Hinter den Kulissen des heutigen Shootings¦Закулисье сегодняшней съёмки
Imagens aéreas de Aruanã¦Imágenes aéreas de Aruanã¦Riprese aeree di Aruanã¦Aruanã 航拍¦Luftbilder von Aruanã¦Аруана с воздуха
Chegamos na praia¦Llegamos a la playa¦Siamo arrivati in spiaggia¦我们到沙滩了¦Wir sind am Strand¦Мы на пляже
Tarde de água quente¦Tarde de aguas termales¦Pomeriggio di acqua calda¦温泉下午¦Nachmittag im warmen Wasser¦День в горячей воде
Hoje tem música¦Hoy hay música¦Oggi c'è musica¦今晚有音乐¦Heute gibt es Musik¦Сегодня музыка
Estrada boa hoje¦Buen camino hoy¦Strada buona oggi¦今天路况不错¦Gute Piste heute¦Сегодня дорога хорошая
Meu parceiro de passeio¦Mi compañero de paseo¦Il mio compagno di gita¦我的骑行伙伴¦Mein Begleiter¦Мой напарник по прогулке
Feira cheia¦Feria llena¦Fiera affollata¦热闹的集市¦Voller Markt¦На ярмарке людно
Aprendendo a pamonha¦Aprendiendo a hacer pamonha¦Imparando la pamonha¦学做玉米糕¦Pamonha machen lernen¦Учимся делать памонью
Saída às 5h30¦Salida a las 5:30¦Partenza alle 5:30¦5:30 出发¦Start um 5:30 Uhr¦Выезд в 5:30
O jantar da turma¦La cena del grupo¦La cena del gruppo¦大伙的晚餐¦Abendessen der Truppe¦Ужин компании
Original¦Original¦Originale¦原图¦Original¦Оригинал
Pôr do sol¦Atardecer¦Tramonto¦日落¦Sonnenuntergang¦Закат
Rio¦Río¦Fiume¦河流¦Fluss¦Река
Preto e branco¦Blanco y negro¦Bianco e nero¦黑白¦Schwarz-Weiß¦Чёрно-белый
Sem moldura¦Sin marco¦Senza cornice¦无边框¦Ohne Rahmen¦Без рамки
Revelada¦Polaroid¦Stampata¦拍立得¦Abzug¦Снимок
Faixa do rio¦Franja del río¦Fascia del fiume¦河流条带¦Flussstreifen¦Речная полоса
Escolha uma foto ou um vídeo.¦Elige una foto o un video.¦Scegli una foto o un video.¦请选择照片或视频。¦Wähle ein Foto oder Video.¦Выберите фото или видео.
O vídeo passa de 60 MB. Escolha um trecho mais curto.¦El video supera los 60 MB. Elige un tramo más corto.¦Il video supera i 60 MB. Scegline uno più corto.¦视频超过 60 MB，请选择更短的片段。¦Das Video ist größer als 60 MB. Wähle einen kürzeren Ausschnitt.¦Видео больше 60 МБ. Выберите фрагмент короче.
Não foi possível abrir esta foto. Tente em JPG ou PNG.¦No se pudo abrir esta foto. Prueba en JPG o PNG.¦Impossibile aprire questa foto. Prova in JPG o PNG.¦无法打开此照片，请尝试 JPG 或 PNG。¦Dieses Foto lässt sich nicht öffnen. Versuche JPG oder PNG.¦Не удалось открыть фото. Попробуйте JPG или PNG.
Sem espaço para guardar. A mídia some ao fechar.¦Sin espacio para guardar. El archivo desaparece al cerrar.¦Spazio esaurito. Il file sparisce alla chiusura.¦存储空间不足，关闭后媒体会消失。¦Kein Speicherplatz. Die Datei verschwindet beim Schließen.¦Нет места для сохранения. Файл исчезнет при закрытии.
Mídia não encontrada neste aparelho¦Archivo no encontrado en este dispositivo¦File non trovato su questo dispositivo¦本设备上找不到该媒体¦Datei auf diesem Gerät nicht gefunden¦Файл не найден на этом устройстве
Foto da viagem¦Foto del viaje¦Foto del viaggio¦旅行照片¦Reisefoto¦Фото из поездки
Carregando¦Cargando¦Caricamento¦加载中¦Lädt¦Загрузка
Fotógrafo parceiro¦Fotógrafo asociado¦Fotografo partner¦合作摄影师¦Partnerfotograf¦Фотограф-партнёр
Comunidade¦Comunidad¦Comunità¦社区¦Community¦Сообщество
Só meu grupo¦Solo mi grupo¦Solo il mio gruppo¦仅我的团队¦Nur meine Gruppe¦Только моя группа
aguardando sinal¦esperando señal¦in attesa di segnale¦等待信号¦wartet auf Netz¦ждёт сети
Opções da publicação¦Opciones de la publicación¦Opzioni del post¦帖子选项¦Beitragsoptionen¦Действия с публикацией
Curtir¦Me gusta¦Mi piace¦点赞¦Gefällt mir¦Нравится
Comentar¦Comentar¦Commenta¦评论¦Kommentieren¦Комментировать
Salvar¦Guardar¦Salva¦收藏¦Speichern¦Сохранить
Escreva um comentário¦Escribe un comentario¦Scrivi un commento¦写评论¦Kommentar schreiben¦Напишите комментарий
Enviar¦Enviar¦Invia¦发送¦Senden¦Отправить
Aruanã, julho de 2026¦Aruanã, julio de 2026¦Aruanã, luglio 2026¦Aruanã，2026 年 7 月¦Aruanã, Juli 2026¦Аруана, июль 2026
Exemplo com cobertura Completa entregue¦Ejemplo con cobertura Completa entregada¦Esempio con servizio Completo consegnato¦全套拍摄已交付的示例¦Beispiel mit gelieferter Komplett-Begleitung¦Пример готовой полной съёмки
Cobertura {}¦Cobertura: {}¦Servizio: {}¦拍摄：{}¦Begleitung: {}¦Съёмка: {}
Fotos do grupo¦Fotos del grupo¦Foto del gruppo¦团队照片¦Gruppenfotos¦Фото группы
foto do grupo¦foto del grupo¦foto del gruppo¦团队照片¦Gruppenfoto¦фото группы
Seu story¦Tu story¦La tua storia¦您的快拍¦Deine Story¦Ваша история
Pessoas e publicações de exemplo¦Personas y publicaciones de ejemplo¦Persone e post di esempio¦示例人物和帖子¦Beispielpersonen und -beiträge¦Люди и публикации для примера
Ver tudo¦Ver todo¦Vedi tutto¦查看全部¦Alle zeigen¦Показать все
Só as salvas¦Solo guardadas¦Solo salvati¦仅看收藏¦Nur gespeicherte¦Только сохранённые
Toque no marcador de uma publicação para guardar aqui.¦Toca el marcador de una publicación para guardarla aquí.¦Tocca il segnalibro di un post per salvarlo qui.¦点击帖子的书签即可收藏到这里。¦Tippe auf das Lesezeichen eines Beitrags, um ihn hier zu speichern.¦Нажмите на закладку публикации, чтобы сохранить её здесь.
Shorts, role para ver o próximo¦Shorts, desliza para ver el siguiente¦Short, scorri per il prossimo¦短视频，滑动看下一个¦Shorts, für den nächsten scrollen¦Короткие видео, листайте дальше
Pausar ou continuar¦Pausar o continuar¦Pausa o riprendi¦暂停或继续¦Pausieren oder fortsetzen¦Пауза или продолжить
Meu short¦Mi short¦Il mio short¦我的短视频¦Mein Short¦Моё видео
Animação de exemplo¦Animación de ejemplo¦Animazione di esempio¦示例动画¦Beispielanimation¦Анимация для примера
Opções¦Opciones¦Opzioni¦选项¦Optionen¦Действия
Todos os álbuns¦Todos los álbumes¦Tutti gli album¦全部相册¦Alle Alben¦Все альбомы
Adicionar fotos¦Agregar fotos¦Aggiungi foto¦添加照片¦Fotos hinzufügen¦Добавить фото
{} foto¦{} foto¦{} foto¦{} 张照片¦{} Foto¦{} фото
{} fotos¦{} fotos¦{} foto¦{} 张照片¦{} Fotos¦{} фото
As fotos do profissional chegam aqui em até 5 dias após a volta.¦Las fotos del profesional llegan aquí hasta 5 días después del regreso.¦Le foto del professionista arrivano qui entro 5 giorni dal ritorno.¦专业照片将在返程后 5 天内送达这里。¦Die Profifotos kommen spätestens 5 Tage nach der Rückkehr hier an.¦Фото от профессионала появятся здесь в течение 5 дней после возвращения.
Simular entrega¦Simular entrega¦Simula consegna¦模拟交付¦Lieferung simulieren¦Имитировать доставку
Abrir {}¦Abrir {}¦Apri {}¦打开 {}¦{} öffnen¦Открыть: {}
Este álbum começa na viagem. Você já pode adicionar as fotos do grupo.¦Este álbum empieza con el viaje. Ya puedes agregar las fotos del grupo.¦Questo album inizia con il viaggio. Puoi già aggiungere le foto del gruppo.¦相册从旅程开始。现在就可以添加团队照片。¦Dieses Album beginnt mit der Reise. Gruppenfotos kannst du schon hinzufügen.¦Альбом начнётся с поездки. Фото группы можно добавить уже сейчас.
Fotos, vídeos e histórias do Araguaia¦Fotos, videos e historias del Araguaia¦Foto, video e storie dell'Araguaia¦阿拉瓜亚的照片、视频和故事¦Fotos, Videos und Geschichten vom Araguaia¦Фото, видео и истории Арагуаи
Feed¦Inicio¦Feed¦动态¦Feed¦Лента
Shorts¦Shorts¦Short¦短视频¦Shorts¦Видео
Álbuns¦Álbumes¦Album¦相册¦Alben¦Альбомы
Álbum¦Álbum¦Album¦相册¦Album¦Альбом
Publicar¦Publicar¦Pubblica¦发布¦Posten¦Опубликовать
Encontrar minha experiência¦Encontrar mi experiencia¦Trova la mia esperienza¦寻找我的体验¦Mein Erlebnis finden¦Найти мой отдых
Quem vai¦Quién va¦Chi parte¦谁去¦Wer fährt mit¦Кто едет
Trocar quem vai: {}¦Cambiar quién va: {}¦Cambia chi parte: {}¦更改出行人：{}¦Ändern, wer mitfährt: {}¦Изменить, кто едет: {}
Trocar o tema: {}¦Cambiar el tema: {}¦Cambia il tema: {}¦更改主题：{}¦Thema ändern: {}¦Изменить тему: {}
O que buscam¦Qué buscan¦Cosa cercate¦想要什么¦Was ihr sucht¦Что вы ищете
Conte como é a viagem dos sonhos¦Cuenta cómo es el viaje de tus sueños¦Racconta il viaggio dei tuoi sogni¦说说您的梦想之旅¦Erzähl von deiner Traumreise¦Опишите поездку мечты
Ex.: casal, 4 dias em julho, pôr do sol no barco, sem pescaria, até R$ 4 mil¦Ej.: pareja, 4 días en julio, atardecer en barco, sin pesca, hasta R$ 4 mil¦Es.: coppia, 4 giorni a luglio, tramonto in barca, senza pesca, fino a R$ 4000¦例：情侣，7 月 4 天，船上看日落，不钓鱼，预算 R$ 4000 以内¦Z. B.: Paar, 4 Tage im Juli, Sonnenuntergang im Boot, kein Angeln, bis R$ 4000¦Напр.: пара, 4 дня в июле, закат на лодке, без рыбалки, до R$ 4000
O texto é enviado à IA do serviço.¦El texto se envía a la IA del servicio.¦Il testo viene inviato all'IA del servizio.¦文字将发送给本服务的 AI。¦Der Text geht an die KI des Dienstes.¦Текст отправляется ИИ сервиса.
O texto é enviado à IA, com a sua permissão.¦El texto se envía a la IA, con tu permiso.¦Il testo viene inviato all'IA, con il tuo permesso.¦经您许可，文字将发送给 AI。¦Der Text geht mit deiner Erlaubnis an die KI.¦Текст отправляется ИИ с вашего разрешения.
Montando…¦Armando…¦Preparazione…¦正在生成…¦Wird erstellt…¦Подбираем…
Montar opções¦Armar opciones¦Crea opzioni¦生成方案¦Optionen erstellen¦Подобрать варианты
Recomeçar¦Empezar de nuevo¦Ricomincia¦重新开始¦Neu starten¦Начать заново
Ou conte com suas palavras¦O cuéntalo con tus palabras¦O raccontalo con parole tue¦或用自己的话描述¦Oder erzähl es in deinen Worten¦Или опишите своими словами
Necessidades do grupo¦Necesidades del grupo¦Esigenze del gruppo¦团队需求¦Bedürfnisse der Gruppe¦Потребности группы
Alguém precisa de algo especial?¦¿Alguien necesita algo especial?¦Qualcuno ha esigenze particolari?¦有人有特殊需求吗？¦Braucht jemand etwas Besonderes?¦Кому-то нужно что-то особенное?
Acesso, dieta, alergia, crianças¦Acceso, dieta, alergia, niños¦Accesso, dieta, allergie, bambini¦无障碍、饮食、过敏、儿童¦Zugang, Diät, Allergie, Kinder¦Доступность, диета, аллергия, дети
Encontramos para vocês¦Encontramos para ustedes¦Trovato per voi¦为您找到¦Für euch gefunden¦Мы нашли для вас
Nada combina com esses filtros¦Nada coincide con estos filtros¦Nessun risultato con questi filtri¦没有符合条件的结果¦Nichts passt zu diesen Filtern¦Ничего не подходит под фильтры
Ouvir¦Escuchar¦Ascolta¦收听¦Anhören¦Слушать
O que entendemos:¦Lo que entendimos:¦Cosa abbiamo capito:¦我们的理解：¦Das haben wir verstanden:¦Как мы поняли:
Necessidades: {}¦Necesidades: {}¦Esigenze: {}¦需求：{}¦Bedürfnisse: {}¦Потребности: {}
Necessidades¦Necesidades¦Esigenze¦需求¦Bedürfnisse¦Потребности
Orçamento: {}¦Presupuesto: {}¦Budget: {}¦预算：{}¦Budget: {}¦Бюджет: {}
Ainda não temos:¦Todavía no tenemos:¦Non abbiamo ancora:¦暂无：¦Haben wir noch nicht:¦Пока нет:
Seleção feita por IA; preços e horários calculados pelo sistema.¦Selección hecha por IA; precios y horarios calculados por el sistema.¦Selezione fatta dall'IA; prezzi e orari calcolati dal sistema.¦由 AI 挑选；价格和时间由系统计算。¦Auswahl durch KI; Preise und Zeiten berechnet das System.¦Подборка сделана ИИ; цены и время рассчитаны системой.
A IA não respondeu. Usamos as palavras do seu texto.¦La IA no respondió. Usamos las palabras de tu texto.¦L'IA non ha risposto. Abbiamo usato le parole del tuo testo.¦AI 未响应，我们使用了您文字中的关键词。¦Die KI hat nicht geantwortet. Wir haben die Wörter deines Textes genutzt.¦ИИ не ответил. Мы использовали слова из вашего текста.
{} viajante¦{} viajero¦{} viaggiatore¦{} 位旅客¦{} Person¦{} {0:человек/человека/человек}
{} viajantes¦{} viajeros¦{} viaggiatori¦{} 位旅客¦{} Personen¦{} {0:человек/человека/человек}
Mudar¦Cambiar¦Cambia¦更改¦Ändern¦Изменить
Retire uma necessidade, troque o tema ou mude a data e o destino.¦Quita una necesidad, cambia el tema o modifica la fecha y el destino.¦Togli un'esigenza, cambia tema oppure data e destinazione.¦请减少一项需求、更换主题或更改日期和目的地。¦Entferne ein Bedürfnis, wähle ein anderes Thema oder ändere Termin und Ziel.¦Уберите одну из потребностей, смените тему или измените даты и место.
Pacotes, deslize para o lado¦Paquetes, desliza hacia el lado¦Pacchetti, scorri di lato¦套餐，左右滑动¦Pakete, seitlich wischen¦Пакеты, листайте вбок
Mais indicado¦Más indicado¦Più adatto¦最推荐¦Beste Wahl¦Лучший выбор
Inclui {}¦Incluye {}¦Include {}¦包含：{}¦Inklusive: {}¦Включено: {}
guia local¦guía local¦guida locale¦当地向导¦lokaler Guide¦местный гид
Passa do seu orçamento em {}.¦Supera tu presupuesto en {}.¦Supera il tuo budget di {}.¦超出预算 {}。¦Übersteigt dein Budget um {}.¦Превышает бюджет на {}.
Filtrado pelas necessidades do grupo¦Filtrado por las necesidades del grupo¦Filtrato in base alle esigenze del gruppo¦已按团队需求筛选¦Nach den Bedürfnissen der Gruppe gefiltert¦С учётом потребностей группы
para {}, ida e volta¦para {}, ida y vuelta¦per {}, andata e ritorno¦{} 人往返¦für {}, hin und zurück¦на {} чел., туда и обратно
para {}, ida e volta, ou {} mensais de {}¦para {}, ida y vuelta, o {} mensuales de {}¦per {}, andata e ritorno, o {} rate mensili da {}¦{} 人往返，或分 {} 个月每月 {}¦für {}, hin und zurück, oder {} Monatsraten zu {}¦на {} чел., туда и обратно, или {} {1:платёж/платежа/платежей} по {}
Quero este¦Quiero este¦Voglio questo¦就选这个¦Auswählen¦Выбрать
Ajustar¦Ajustar¦Modifica¦调整¦Anpassen¦Настроить
Rede de colaboradores¦Red de colaboradores¦Rete di collaboratori¦合作伙伴网络¦Partnernetz¦Сеть партнёров
Todos os polos¦Todos los destinos¦Tutte le località¦所有地点¦Alle Orte¦Все города
Perto de {}¦Cerca de {}¦Vicino a {}¦{} 附近¦Nahe {}¦Рядом с {}
Quem atende o grupo aparece primeiro: {}¦Primero aparece quien atiende al grupo: {}¦Prima chi può seguire il gruppo: {}¦能满足团队需求的排在前面：{}¦Zuerst, wer zur Gruppe passt: {}¦Сначала те, кто подходит группе: {}
Conte as necessidades do grupo e a rede se organiza por elas.¦Cuenta las necesidades del grupo y la red se ordena según ellas.¦Indica le esigenze del gruppo e la rete si ordina di conseguenza.¦填写团队需求，网络会据此排序。¦Nenne die Bedürfnisse der Gruppe, und das Netz ordnet sich danach.¦Укажите потребности группы, и список подстроится под них.
Informar¦Informar¦Indica¦填写¦Angeben¦Указать
Em análise¦En revisión¦In verifica¦审核中¦In Prüfung¦На проверке
{} em {}¦{} en {}¦{} a {}¦{}（{}）¦{} in {}¦{} — {}
Falta conferir documentos, licença da atividade e seguro. Cadastro simulado.¦Falta verificar documentos, licencia de la actividad y seguro. Registro simulado.¦Mancano verifica di documenti, licenza e assicurazione. Registrazione simulata.¦尚待核验证件、经营许可和保险。模拟注册。¦Dokumente, Lizenz und Versicherung sind noch zu prüfen. Simulierte Anmeldung.¦Осталось проверить документы, лицензию и страховку. Регистрация условная.
Retirar cadastro¦Retirar registro¦Ritira registrazione¦撤销注册¦Anmeldung zurückziehen¦Отозвать заявку
Preferido, retirar¦Preferido, quitar¦Preferito, togli¦已首选，取消¦Bevorzugt, entfernen¦Предпочтён, убрать
Preferir este¦Preferir este¦Preferisci¦设为首选¦Bevorzugen¦Предпочесть
Ver só o meu destino¦Ver solo mi destino¦Solo la mia destinazione¦只看我的目的地¦Nur mein Ziel zeigen¦Только моё направление
Ver todos os polos¦Ver todos los destinos¦Vedi tutte le località¦查看所有地点¦Alle Orte zeigen¦Показать все города
Quero ser colaborador¦Quiero ser colaborador¦Voglio collaborare¦成为合作伙伴¦Partner werden¦Стать партнёром
Colaboradores de exemplo. No serviço real, cada um passa por conferência de documentos, licença e seguro.¦Colaboradores de ejemplo. En el servicio real, cada uno pasa por verificación de documentos, licencia y seguro.¦Collaboratori di esempio. Nel servizio reale si verificano documenti, licenza e assicurazione.¦示例合作伙伴。正式服务中，每位都需核验证件、许可和保险。¦Beispielpartner. Im echten Dienst werden Dokumente, Lizenz und Versicherung geprüft.¦Партнёры для примера. В реальном сервисе у каждого проверят документы, лицензию и страховку.
Cardápios¦Menús¦Menù¦菜单¦Menüs¦Меню
Fichas no formato do Gusto¦Fichas en el formato de Gusto¦Schede nel formato di Gusto¦采用 Gusto 格式的菜品卡¦Karten im Gusto-Format¦Карточки в формате Gusto
Conferidos para: {}¦Verificados para: {}¦Verificati per: {}¦已核对：{}¦Geprüft für: {}¦Проверено для: {}
{} ({})¦{} ({})¦{} ({})¦{}（{}）¦{} ({})¦{} ({})
Informe dietas e alergias para ver o que serve a cada pessoa.¦Informa dietas y alergias para ver qué le sirve a cada persona.¦Indica diete e allergie per vedere cosa va bene a ciascuno.¦填写饮食和过敏信息，查看适合每个人的菜品。¦Gib Diäten und Allergien an, um zu sehen, was für wen passt.¦Укажите диеты и аллергии, чтобы увидеть, что кому подходит.
{} de {} servem¦{} de {} sirven¦{} su {} vanno bene¦{}/{} 适合¦{} von {} passen¦{} из {} подходят
Fichas publicadas em¦Fichas publicadas en¦Schede pubblicate su¦菜品卡发布于¦Karten veröffentlicht auf¦Карточки опубликованы на
Cardápio da viagem¦Menú del viaje¦Menù del viaggio¦行程菜单¦Menü der Reise¦Меню поездки
Usar na viagem¦Usar en el viaje¦Usa nel viaggio¦用于行程¦Für die Reise nehmen¦Взять в поездку
A conferência lê os ingredientes informados. Em caso de alergia, confirme sempre com a cozinha: pode haver contato entre alimentos.¦La verificación lee los ingredientes informados. En caso de alergia, confirma siempre con la cocina: puede haber contacto entre alimentos.¦La verifica legge gli ingredienti indicati. In caso di allergia, conferma sempre con la cucina: può esserci contaminazione tra alimenti.¦核对仅依据已填写的配料。如有过敏，请务必与厨房确认：食物之间可能交叉接触。¦Geprüft werden die angegebenen Zutaten. Bei Allergien immer mit der Küche klären: Lebensmittel können miteinander in Kontakt kommen.¦Проверяются только указанные ингредиенты. При аллергии обязательно уточняйте у кухни: продукты могли соприкасаться.
Voltar à viagem¦Volver al viaje¦Torna al viaggio¦返回行程¦Zurück zur Reise¦Вернуться к поездке
Cena do rio em blocos: {}¦Escena del río en bloques: {}¦Scena del fiume a blocchi: {}¦方块河景：{}¦Flussszene aus Blöcken: {}¦Река из кубиков: {}
um barco¦un barco¦una barca¦一条船¦ein Boot¦лодка
{} no barco¦{} en el barco¦{} in barca¦船上：{}¦{} im Boot¦{} в лодке
{} no barco e, na praia, {}¦{} en el barco y, en la playa, {}¦{} in barca e, sulla spiaggia, {}¦船上：{}；沙滩上：{}¦{} im Boot und am Strand {}¦{} в лодке, а на пляже: {}
Sua viagem, do seu jeito¦Tu viaje, a tu manera¦Il tuo viaggio, a modo tuo¦您的旅程，由您做主¦Deine Reise, wie du sie willst¦Ваша поездка по-вашему
Quem vai com você?¦¿Quién va contigo?¦Chi viene con te?¦谁和您一起去？¦Wer kommt mit?¦Кто едет с вами?
O que vocês querem viver?¦¿Qué quieren vivir?¦Cosa volete vivere?¦想体验什么？¦Was wollt ihr erleben?¦Чего вам хочется?
Olhem o que achamos¦Miren lo que encontramos¦Guardate cosa abbiamo trovato¦看看我们找到了什么¦Schaut, was wir gefunden haben¦Смотрите, что мы нашли
Acessibilidade¦Accesibilidad¦Accessibilità¦无障碍¦Barrierefreiheit¦Доступность
Mais opções¦Más opciones¦Altre opzioni¦更多选项¦Weitere Optionen¦Ещё
Destino e datas¦Destino y fechas¦Meta e date¦目的地与日期¦Ziel und Termin¦Место и даты
Quem recebe¦Quién recibe¦Chi accoglie¦接待方¦Gastgeber¦Кто встретит
Saindo de¦Saliendo de¦Partenza da¦出发地¦Start in¦Откуда
Endereço de busca¦Dirección de recogida¦Indirizzo di partenza¦接送地址¦Abholadresse¦Адрес, откуда забрать
Ex.: {}¦Ej.: {}¦Es.: {}¦例：{}¦Z. B.: {}¦Напр.: {}
Destino¦Destino¦Destinazione¦目的地¦Ziel¦Куда
{} km de rio¦{} km de río¦{} km di fiume¦河程 {} 公里¦{} km Fluss¦{} км по реке
Ida e volta¦Ida y vuelta¦Andata e ritorno¦往返¦Hin und zurück¦Туда и обратно
Janela de {} dia para mais ou menos¦Margen de {} día más o menos¦Margine di {} giorno in più o in meno¦前后可浮动 {} 天¦Spielraum von ± {} Tag¦Гибкость ± {} {0:день/дня/дней}
Janela de {} dias para mais ou menos¦Margen de {} días más o menos¦Margine di {} giorni in più o in meno¦前后可浮动 {} 天¦Spielraum von ± {} Tagen¦Гибкость ± {} {0:день/дня/дней}
Datas exatas¦Fechas exactas¦Date esatte¦固定日期¦Feste Termine¦Точные даты
Viajantes e bagagem especial¦Viajeros y equipaje especial¦Viaggiatori e bagagli speciali¦旅客与特殊行李¦Reisende und Sondergepäck¦Путешественники и особый багаж
Viajantes¦Viajeros¦Viaggiatori¦旅客¦Reisende¦Путешественники
Até 8 por reserva¦Hasta 8 por reserva¦Fino a 8 per prenotazione¦每单最多 8 人¦Bis 8 pro Buchung¦До 8 в одной брони
Menos {}¦Menos {}¦Meno {}¦减少{}¦Weniger {}¦Меньше: {}
Mais {}¦Más {}¦Più {}¦增加{}¦Mehr {}¦Больше: {}
Ver opções porta a porta¦Ver opciones puerta a puerta¦Vedi opzioni porta a porta¦查看门到门方案¦Tür-zu-Tür-Optionen zeigen¦Показать варианты от двери до двери
Experiências na viagem:¦Experiencias en el viaje:¦Esperienze nel viaggio:¦行程体验：¦Erlebnisse der Reise:¦Впечатления в поездке:
para o grupo. Você confere dia a dia após escolher o transporte.¦para el grupo. Verás el día a día después de elegir el transporte.¦per il gruppo. Vedrai il programma giorno per giorno dopo aver scelto il trasporto.¦（全团）。选择交通后可逐日查看。¦für die Gruppe. Den Tagesplan siehst du nach der Wahl des Transports.¦на группу. План по дням появится после выбора транспорта.
Protótipo. Hospedagens, colaboradores, cardápios, horários e preços são exemplos.¦Prototipo. Alojamientos, colaboradores, menús, horarios y precios son ejemplos.¦Prototipo. Alloggi, collaboratori, menù, orari e prezzi sono esempi.¦原型。住宿、合作伙伴、菜单、时间和价格均为示例。¦Prototyp. Unterkünfte, Partner, Menüs, Zeiten und Preise sind Beispiele.¦Прототип. Жильё, партнёры, меню, расписание и цены приведены для примера.
Categorias de frota¦Categorías de flota¦Categorie di mezzi¦车型类别¦Fahrzeugkategorien¦Категории транспорта
desde {}¦desde {}¦da {}¦{} 起¦ab {}¦от {}
sem lugares¦sin lugares¦posti esauriti¦无座位¦keine Plätze¦нет мест
{} pacotes¦{} paquetes¦{} pacchetti¦{} 个套餐¦{} Pakete¦{} {0:пакет/пакета/пакетов}
transporte de ida e volta do grupo¦transporte de ida y vuelta del grupo¦trasporto di andata e ritorno del gruppo¦全团往返交通¦Hin- und Rückfahrt der Gruppe¦транспорт группы туда и обратно
Menor preço¦Menor precio¦Prezzo più basso¦价格最低¦Günstigste¦Дешевле
Mais rápido¦Más rápido¦Più veloce¦最快¦Schnellste¦Быстрее
no seu endereço¦en tu dirección¦al tuo indirizzo¦到您的地址接人¦an deiner Adresse¦у вашего адреса
no destino¦en el destino¦a destinazione¦抵达目的地¦am Ziel¦на месте
de {} no destino¦del {} en el destino¦di {} a destinazione¦（{}）抵达目的地¦am {} am Ziel¦({}) на месте
Ver os {} trechos¦Ver los {} tramos¦Vedi le {} tratte¦查看 {} 段行程¦Die {} Etappen zeigen¦Показать {} {0:этап/этапа/этапов}
{} caixas térmicas seguem por terra na véspera: não cabem na aeronave.¦{} neveras van por tierra la víspera: no caben en la aeronave.¦{} borse frigo viaggiano via terra il giorno prima: non entrano nell'aereo.¦{} 个保温箱需提前一天陆运：飞机装不下。¦{} Kühlboxen fahren am Vortag über Land: Sie passen nicht ins Flugzeug.¦{} {0:термобокс/термобокса/термобоксов} поедут по земле накануне: в самолёт не помещаются.
{} caixa térmica segue por terra na véspera: não cabe na aeronave.¦{} nevera va por tierra la víspera: no cabe en la aeronave.¦{} borsa frigo viaggia via terra il giorno prima: non entra nell'aereo.¦{} 个保温箱需提前一天陆运：飞机装不下。¦{} Kühlbox fährt am Vortag über Land: Sie passt nicht ins Flugzeug.¦{} термобокс поедет по земле накануне: в самолёт не помещается.
Sobram {} lugares depois do seu grupo¦Quedan {} lugares después de tu grupo¦Restano {} posti oltre al tuo gruppo¦您的团队之外还剩 {} 个座位¦Nach deiner Gruppe bleiben {} Plätze¦После вашей группы останется мест: {}
Sobra 1 lugar depois do seu grupo¦Queda 1 lugar después de tu grupo¦Resta 1 posto oltre al tuo gruppo¦您的团队之外还剩 1 个座位¦Nach deiner Gruppe bleibt 1 Platz¦После вашей группы останется 1 место
Seu grupo fecha os últimos lugares¦Tu grupo ocupa los últimos lugares¦Il tuo gruppo occupa gli ultimi posti¦您的团队正好坐满¦Deine Gruppe füllt die letzten Plätze¦Ваша группа займёт последние места
{} veículos para o grupo¦{} vehículos para el grupo¦{} veicoli per il gruppo¦团队共用 {} 辆车¦{} Fahrzeuge für die Gruppe¦Машин для группы: {}
Veículo só do seu grupo¦Vehículo solo para tu grupo¦Veicolo solo per il tuo gruppo¦团队专车¦Fahrzeug nur für deine Gruppe¦Транспорт только для вашей группы
Escolher este pacote¦Elegir este paquete¦Scegli questo pacchetto¦选择此套餐¦Dieses Paket wählen¦Выбрать этот пакет
Restam {} lugares, e o grupo tem {}¦Quedan {} lugares y el grupo es de {}¦Restano {} posti e il gruppo è di {}¦仅剩 {} 个座位，而团队有 {} 人¦Noch {} Plätze, aber die Gruppe zählt {}¦Осталось мест: {}, а в группе {}
Uma opção exclusiva atende todos¦Una opción exclusiva sirve para todos¦Un'opzione privata va bene per tutti¦包车方案可容纳所有人¦Eine private Option passt für alle¦Частный вариант вместит всех
Monte seus dias¦Arma tus días¦Organizza le giornate¦安排您的日程¦Plane deine Tage¦Спланируйте дни
O que já está incluído¦Lo que ya está incluido¦Cosa è già incluso¦已包含内容¦Schon inklusive¦Что уже включено
Nada ainda. Abra um bloco abaixo para adicionar.¦Nada todavía. Abre un bloque abajo para agregar.¦Ancora nulla. Apri un blocco qui sotto per aggiungere.¦暂无。打开下方模块添加。¦Noch nichts. Öffne unten einen Block, um etwas hinzuzufügen.¦Пока ничего. Откройте блок ниже, чтобы добавить.
10% de desconto se for completo¦10% de descuento si va completo¦10% di sconto se completo¦完整选择享 9 折¦10 % Rabatt, wenn vollständig¦Скидка 10% за полный маршрут
Refeições e guia¦Comidas y guía¦Pasti e guida¦餐食与向导¦Mahlzeiten und Guide¦Питание и гид
com guia¦con guía¦con guida¦含向导¦mit Guide¦с гидом
Você combina as refeições no destino.¦Acuerdas las comidas en el destino.¦I pasti si concordano a destinazione.¦餐食在目的地自行安排。¦Mahlzeiten klärst du vor Ort.¦О питании договоритесь на месте.
R$ 95 por pessoa e dia.¦R$ 95 por persona y día.¦R$ 95 a persona al giorno.¦每人每天 R$ 95。¦R$ 95 pro Person und Tag.¦R$ 95 с человека в день.
R$ 150 por pessoa e dia, com café, almoço, jantar e água.¦R$ 150 por persona y día, con desayuno, almuerzo, cena y agua.¦R$ 150 a persona al giorno, con colazione, pranzo, cena e acqua.¦每人每天 R$ 150，含早中晚餐和饮用水。¦R$ 150 pro Person und Tag, mit Frühstück, Mittag-, Abendessen und Wasser.¦R$ 150 с человека в день: завтрак, обед, ужин и вода.
Escolher cardápio: {}¦Elegir menú: {}¦Scegli il menù: {}¦选择菜单：{}¦Menü wählen: {}¦Выбрать меню: {}
Recado para a cozinha¦Nota para la cocina¦Nota per la cucina¦给厨房的留言¦Nachricht an die Küche¦Сообщение для кухни
Ex.: jantar mais cedo¦Ej.: cenar más temprano¦Es.: cena più presto¦例：早点吃晚饭¦Z. B.: früher zu Abend essen¦Напр.: ужин пораньше
Guia local com o grupo, {} por dia¦Guía local con el grupo, {} por día¦Guida locale con il gruppo, {} al giorno¦当地向导陪同，每天 {}¦Lokaler Guide für die Gruppe, {} pro Tag¦Местный гид для группы, {} в день
Acompanha os passeios, conta a história da região e ajuda nos horários.¦Acompaña los paseos, cuenta la historia de la región y ayuda con los horarios.¦Accompagna le gite, racconta la storia della zona e aiuta con gli orari.¦陪同游览、讲述当地历史并协助安排时间。¦Begleitet die Ausflüge, erzählt die Geschichte der Region und hilft bei den Zeiten.¦Сопровождает на прогулках, рассказывает историю края и следит за временем.
Fotógrafo profissional¦Fotógrafo profesional¦Fotografo professionista¦专业摄影师¦Profifotograf¦Профессиональный фотограф
Nenhuma cobertura¦Sin cobertura¦Nessun servizio¦未选择拍摄¦Keine Begleitung¦Без съёмки
para o grupo¦para el grupo¦per il gruppo¦全团¦für die Gruppe¦на группу
Momento a registrar¦Momento para registrar¦Momento da fotografare¦拍摄时刻¦Moment zum Festhalten¦Момент для съёмки
Experiências avulsas¦Experiencias sueltas¦Esperienze singole¦单项体验¦Einzelne Erlebnisse¦Отдельные впечатления
{} escolhida de {}¦{} elegida de {}¦{} scelta su {}¦已选 {}/{}¦{} von {} gewählt¦выбрано {} из {}
{} escolhidas de {}¦{} elegidas de {}¦{} scelte su {}¦已选 {}/{}¦{} von {} gewählt¦выбрано {} из {}
Tipo de experiência¦Tipo de experiencia¦Tipo di esperienza¦体验类型¦Art des Erlebnisses¦Тип впечатления
Todas¦Todas¦Tutte¦全部¦Alle¦Все
Sem horário livre para: {}¦Sin horario libre para: {}¦Nessun orario libero per: {}¦无空闲时段：{}¦Keine freie Zeit für: {}¦Нет свободного времени для: {}
Retire outra experiência do mesmo período ou aumente a estadia¦Quita otra experiencia del mismo período o amplía la estadía¦Togli un'altra esperienza della stessa fascia o allunga il soggiorno¦请移除同一时段的其他体验或延长停留¦Entferne ein anderes Erlebnis zur selben Tageszeit oder verlängere den Aufenthalt¦Уберите другое занятие в это же время или продлите пребывание
O valor não foi somado¦El valor no se sumó¦L'importo non è stato sommato¦费用未计入¦Der Betrag ist nicht eingerechnet¦Стоимость не добавлена
Com moradores e {}¦Con habitantes y {}¦Con gli abitanti e {}¦与当地居民和 {}¦Mit Bewohnern und {}¦С местными жителями и {}
Com colaborador a definir¦Con colaborador por definir¦Con collaboratore da definire¦合作伙伴待定¦Mit noch offenem Partner¦Партнёр уточняется
guia¦guía¦guida¦向导¦Guide¦гид
Com {}¦Con {}¦Con {}¦由 {} 接待¦Mit {}¦Проводит {}
Atenção: {}¦Atención: {}¦Attenzione: {}¦注意：{}¦Achtung: {}¦Внимание: {}
Acesso com apoio, a confirmar¦Acceso con apoyo, a confirmar¦Accesso con assistenza, da confermare¦需协助进入，待确认¦Zugang mit Hilfe, noch zu klären¦Доступ с помощью, уточняется
Dia de {}¦Día de {}¦Giorno di {}¦{} 的日期¦Tag für {}¦День: {}
Retirar¦Quitar¦Togli¦移除¦Entfernen¦Убрать
Adicionar¦Agregar¦Aggiungi¦添加¦Hinzufügen¦Добавить
Transporte e experiências¦Transporte y experiencias¦Trasporto ed esperienze¦交通与体验¦Transport und Erlebnisse¦Транспорт и впечатления
Ver resumo¦Ver resumen¦Riepilogo¦查看摘要¦Übersicht¦К итогам
Resumo da viagem¦Resumen del viaje¦Riepilogo del viaggio¦行程摘要¦Reiseübersicht¦Итоги поездки
Ida, {}¦Ida, {}¦Andata, {}¦去程，{}¦Hinfahrt, {}¦Туда, {}
Volta em {}: {} às 07:30, chegada ao seu endereço às {}¦Regreso el {}: {} a las 07:30, llegada a tu dirección a las {}¦Ritorno {}: {} alle 07:30, arrivo al tuo indirizzo alle {}¦{} 返程：{} 07:30 出发，{} 抵达您的地址¦Rückfahrt {}: {} um 07:30, Ankunft bei dir um {}¦Обратно {}: {} в 07:30, прибытие к вам в {}
{} de {}¦{} de {}¦{} di {}¦{}（{}）¦{}, {}¦{}, {}
voadeira¦lancha¦barca¦快艇¦Motorboot¦лодка
Seus dias no destino¦Tus días en el destino¦Le tue giornate a destinazione¦目的地日程¦Deine Tage am Ziel¦Ваши дни на месте
Nenhuma experiência incluída. Você pode somar passeios, jantares, guia e refeições.¦Ninguna experiencia incluida. Puedes sumar paseos, cenas, guía y comidas.¦Nessuna esperienza inclusa. Puoi aggiungere gite, cene, guida e pasti.¦未包含体验。可添加游览、晚餐、向导和餐食。¦Keine Erlebnisse enthalten. Du kannst Ausflüge, Abendessen, Guide und Mahlzeiten ergänzen.¦Впечатления не включены. Можно добавить прогулки, ужины, гида и питание.
Volte pagando menos¦Regresa pagando menos¦Torna spendendo meno¦返程更省钱¦Günstiger zurück¦Обратно дешевле
Muitos veículos voltam do rio com espaço sobrando. Você ajuda a ocupar e a viagem fica mais barata.¦Muchos vehículos vuelven del río con espacio libre. Ayudas a ocuparlo y el viaje sale más barato.¦Molti veicoli tornano dal fiume con spazio libero. Aiuti a riempirli e il viaggio costa meno.¦许多车辆从河边返程时有空位。您帮忙坐满，旅费就更低。¦Viele Fahrzeuge fahren mit freiem Platz vom Fluss zurück. Du hilfst, ihn zu füllen, und zahlst weniger.¦Многие машины возвращаются с реки полупустыми. Помогите заполнить место, и поездка станет дешевле.
Retorno Compartilhado¦Regreso Compartido¦Ritorno Condiviso¦拼车返程¦Geteilte Rückfahrt¦Совместный возврат
{}, menos {}¦{}, menos {}¦{}, meno {}¦{}，减 {}¦{}, minus {}¦{}, минус {}
Volta na saída fixa de domingo ou quarta, em veículo com lugares vagos. O horário pode mudar em até 3 horas.¦Regreso en la salida fija de domingo o miércoles, en vehículo con lugares libres. El horario puede cambiar hasta 3 horas.¦Ritorno con la partenza fissa di domenica o mercoledì, su un veicolo con posti liberi. L'orario può variare fino a 3 ore.¦搭乘周日或周三固定班次的空位返程。时间可能变动最多 3 小时。¦Rückfahrt mit fester Abfahrt am Sonntag oder Mittwoch, in einem Fahrzeug mit freien Plätzen. Die Zeit kann sich um bis zu 3 Stunden ändern.¦Обратно постоянным рейсом в воскресенье или среду, в машине со свободными местами. Время может сдвинуться до 3 часов.
Vale para voltas no domingo ou na quarta. Ajuste a data ou amplie a janela para usar.¦Vale para regresos en domingo o miércoles. Ajusta la fecha o amplía el margen para usarlo.¦Vale per ritorni di domenica o mercoledì. Cambia la data o allarga il margine per usarlo.¦适用于周日或周三返程。请调整日期或扩大浮动范围。¦Gilt für Rückfahrten am Sonntag oder Mittwoch. Passe den Termin an oder erweitere den Spielraum.¦Действует для возврата в воскресенье или среду. Измените дату или расширьте гибкость.
Frete Rural¦Flete Rural¦Trasporto Rurale¦乡村货运¦Ländliche Fracht¦Сельский груз
Disponível só nos pacotes por terra.¦Disponible solo en los paquetes por tierra.¦Disponibile solo nei pacchetti via terra.¦仅限陆路套餐。¦Nur bei Paketen über Land.¦Только для наземных пакетов.
O bagageiro livre leva carga leve da região na volta, como insumos e encomendas.¦El maletero libre lleva carga ligera de la región al regreso, como insumos y encomiendas.¦Il bagagliaio libero trasporta al ritorno merci leggere della zona, come forniture e pacchi.¦返程时空余行李厢运载当地轻货，如物资和包裹。¦Der freie Kofferraum nimmt auf der Rückfahrt leichte Fracht aus der Region mit, etwa Waren und Pakete.¦Свободный багажник везёт обратно лёгкие грузы региона: товары и посылки.
Preço único do grupo¦Precio único del grupo¦Prezzo unico del gruppo¦全团一口价¦Ein Preis für die Gruppe¦Единая цена для группы
Trecho 1, carro parceiro¦Tramo 1, auto asociado¦Tratta 1, auto partner¦第 1 段，合作车辆¦Etappe 1, Partnerauto¦Этап 1, машина партнёра
Trechos 1 e 2, SUV porta a porta¦Tramos 1 y 2, SUV puerta a puerta¦Tratte 1 e 2, SUV porta a porta¦第 1、2 段，SUV 门到门¦Etappen 1 und 2, SUV von Tür zu Tür¦Этапы 1 и 2, внедорожник от двери до двери
Trecho 2¦Tramo 2¦Tratta 2¦第 2 段¦Etappe 2¦Этап 2
Trecho 3, helicóptero¦Tramo 3, helicóptero¦Tratta 3, elicottero¦第 3 段，直升机¦Etappe 3, Hubschrauber¦Этап 3, вертолёт
Trecho 3, 4x4 e voadeira¦Tramo 3, 4x4 y lancha¦Tratta 3, 4x4 e barca¦第 3 段，四驱车和快艇¦Etappe 3, 4x4 und Motorboot¦Этап 3, 4x4 и лодка
Bagagem especial¦Equipaje especial¦Bagagli speciali¦特殊行李¦Sondergepäck¦Особый багаж
Experiências¦Experiencias¦Esperienze¦体验¦Erlebnisse¦Впечатления
Janela de datas¦Margen de fechas¦Margine di date¦日期浮动¦Terminspielraum¦Гибкие даты
Roteiro completo¦Itinerario completo¦Itinerario completo¦完整路线¦Komplette Route¦Полный маршрут
Crédito do clube¦Crédito del club¦Credito del club¦俱乐部余额¦Clubguthaben¦Кредит клуба
Total, ida e volta¦Total, ida y vuelta¦Totale, andata e ritorno¦往返总价¦Gesamt, hin und zurück¦Итого, туда и обратно
Cobre o transporte de {}¦Cubre el transporte de {}¦Copre il trasporto di {}¦包含 {}的交通¦Enthält den Transport für {}¦Включает транспорт на {}
Cobre o transporte e as experiências de {}¦Cubre el transporte y las experiencias de {}¦Copre trasporto ed esperienze di {}¦包含 {}的交通和体验¦Enthält Transport und Erlebnisse für {}¦Включает транспорт и впечатления на {}
A hospedagem é paga à parte¦El alojamiento se paga aparte¦L'alloggio si paga a parte¦住宿另付¦Die Unterkunft wird extra bezahlt¦Жильё оплачивается отдельно
Nome do responsável¦Nombre del responsable¦Nome del responsabile¦负责人姓名¦Name der verantwortlichen Person¦Имя ответственного
Declaro a bagagem especial:¦Declaro el equipaje especial:¦Dichiaro i bagagli speciali:¦申报特殊行李：¦Ich melde Sondergepäck an:¦Заявляю особый багаж:
O veículo é escolhido por ela¦El vehículo se elige según él¦Il veicolo si sceglie in base a questi¦车辆据此安排¦Danach wird das Fahrzeug gewählt¦По нему подбирается транспорт
Todos do grupo autorizam ser fotografados. Para menores, há autorização dos responsáveis.¦Todo el grupo autoriza ser fotografiado. Para menores, hay autorización de los responsables.¦Tutto il gruppo autorizza le foto. Per i minori c'è l'autorizzazione dei responsabili.¦全团同意被拍摄。未成年人已获监护人许可。¦Alle in der Gruppe sind mit Fotos einverstanden. Für Minderjährige liegt die Zustimmung der Eltern vor.¦Вся группа согласна на съёмку. На несовершеннолетних есть согласие взрослых.
Autorizo enviar as necessidades do grupo só aos colaboradores desta viagem:¦Autorizo enviar las necesidades del grupo solo a los colaboradores de este viaje:¦Autorizzo a inviare le esigenze del gruppo solo ai collaboratori di questo viaggio:¦我同意仅向本次行程的合作伙伴发送团队需求：¦Die Bedürfnisse der Gruppe dürfen nur an die Partner dieser Reise gehen:¦Разрешаю передать потребности группы только партнёрам этой поездки:
Forma de pagamento¦Forma de pago¦Metodo di pagamento¦付款方式¦Zahlungsart¦Способ оплаты
Como prefere pagar?¦¿Cómo prefieres pagar?¦Come preferisci pagare?¦您想怎样付款？¦Wie möchtest du zahlen?¦Как вам удобнее платить?
Pacote à vista, {}¦Paquete en un pago, {}¦Pacchetto in un'unica soluzione, {}¦一次付清，{}¦Paket auf einmal, {}¦Сразу весь пакет, {}
Um Pix e o voucher sai na hora.¦Un Pix y el voucher sale al instante.¦Un Pix e il voucher arriva subito.¦一次 Pix，立即出凭证。¦Ein Pix, und der Voucher kommt sofort.¦Один платёж Pix — и ваучер сразу готов.
Mensalista, {} vezes de {}¦Mensual, {} cuotas de {}¦Mensile, {} rate da {}¦按月付，{} 期，每期 {}¦Monatlich, {} Raten zu {}¦Помесячно, {} {0:платёж/платежа/платежей} по {}
Sem juros. A última vence antes da viagem, e o voucher de embarque sai quando quitar.¦Sin intereses. La última vence antes del viaje, y el voucher de embarque sale al terminar de pagar.¦Senza interessi. L'ultima scade prima del viaggio e il voucher d'imbarco arriva a saldo.¦免息。最后一期在出发前到期，付清后出登船凭证。¦Ohne Zinsen. Die letzte Rate ist vor der Reise fällig, der Voucher kommt nach vollständiger Zahlung.¦Без процентов. Последний платёж — до поездки, посадочный ваучер — после полной оплаты.
Número de meses¦Número de meses¦Numero di mesi¦月数¦Anzahl der Monate¦Число месяцев
De 2 a {}¦De 2 a {}¦Da 2 a {}¦2 至 {}¦2 bis {}¦От 2 до {}
meses¦meses¦mesi¦月数¦Monate¦месяцев
O plano mensal vale para viagens a partir de 60 dias.¦El plan mensual vale para viajes a partir de 60 días.¦Il piano mensile vale per viaggi da 60 giorni in poi.¦按月付适用于 60 天后出发的行程。¦Der Monatsplan gilt für Reisen ab 60 Tagen im Voraus.¦Помесячная оплата доступна для поездок не раньше чем через 60 дней.
Usar crédito do clube, {}¦Usar crédito del club, {}¦Usa il credito del club, {}¦使用俱乐部余额，{}¦Clubguthaben nutzen, {}¦Использовать кредит клуба, {}
Vale para experiências, refeições, guia e fotos.¦Vale para experiencias, comidas, guía y fotos.¦Vale per esperienze, pasti, guida e foto.¦可用于体验、餐食、向导和照片。¦Gilt für Erlebnisse, Mahlzeiten, Guide und Fotos.¦Действует на впечатления, питание, гида и фото.
Pagar {} com Pix¦Pagar {} con Pix¦Paga {} con Pix¦用 Pix 支付 {}¦{} mit Pix zahlen¦Оплатить {} через Pix
Primeira mensalidade. Os lugares ficam reservados.¦Primera cuota. Los lugares quedan reservados.¦Prima rata. I posti restano prenotati.¦首期付款。座位已保留。¦Erste Rate. Die Plätze sind reserviert.¦Первый платёж. Места забронированы.
Pagamento antecipado. O voucher sai na hora e abre sem sinal.¦Pago anticipado. El voucher sale al instante y abre sin señal.¦Pagamento anticipato. Il voucher arriva subito e si apre senza segnale.¦预付款。凭证即时生成，无信号也可打开。¦Vorauszahlung. Der Voucher kommt sofort und öffnet auch ohne Netz.¦Предоплата. Ваучер готов сразу и открывается без сети.
Pague com Pix¦Paga con Pix¦Paga con Pix¦使用 Pix 付款¦Mit Pix zahlen¦Оплата через Pix
Reserva {}¦Reserva {}¦Prenotazione {}¦预订 {}¦Buchung {}¦Бронь {}
Lugares reservados por¦Lugares reservados por¦Posti riservati per¦座位保留时间¦Plätze reserviert für¦Места забронированы на
tempo esgotado¦tiempo agotado¦tempo scaduto¦已超时¦Zeit abgelaufen¦время вышло
Você vai para a página segura de pagamento, com Pix ou cartão, e volta ao app no fim.¦Irás a la página segura de pago, con Pix o tarjeta, y volverás a la app al final.¦Andrai alla pagina di pagamento sicura, con Pix o carta, e alla fine tornerai all'app.¦将前往安全付款页面，可用 Pix 或银行卡，完成后返回应用。¦Du kommst zur sicheren Zahlungsseite mit Pix oder Karte und danach zurück zur App.¦Вы перейдёте на защищённую страницу оплаты (Pix или карта), а затем вернётесь в приложение.
Ir para o pagamento¦Ir al pago¦Vai al pagamento¦前往付款¦Zur Zahlung¦Перейти к оплате
Código de demonstração. Nenhum banco reconhece e nada é cobrado.¦Código de demostración. Ningún banco lo reconoce y no se cobra nada.¦Codice dimostrativo. Nessuna banca lo riconosce e non si addebita nulla.¦演示代码。银行无法识别，不会扣款。¦Demo-Code. Keine Bank erkennt ihn, es wird nichts abgebucht.¦Демонстрационный код. Ни один банк его не примет, деньги не списываются.
Copiar código Pix¦Copiar código Pix¦Copia il codice Pix¦复制 Pix 代码¦Pix-Code kopieren¦Скопировать код Pix
Simular pagamento aprovado¦Simular pago aprobado¦Simula pagamento approvato¦模拟付款成功¦Zahlung simulieren¦Имитировать успешную оплату
{} viagem confirmada¦{} viaje confirmado¦{} viaggio confermato¦{} 个已确认行程¦{} bestätigte Reise¦Подтверждённых поездок: {}
{} viagens confirmadas¦{} viajes confirmados¦{} viaggi confermati¦{} 个已确认行程¦{} bestätigte Reisen¦Подтверждённых поездок: {}
Viagem de exemplo¦Viaje de ejemplo¦Viaggio di esempio¦示例行程¦Beispielreise¦Поездка для примера
Faltam {} dia¦Falta {} día¦Manca {} giorno¦还有 {} 天¦Noch {} Tag¦Осталось {} {0:день/дня/дней}
Faltam {} dias¦Faltan {} días¦Mancano {} giorni¦还有 {} 天¦Noch {} Tage¦Осталось {} {0:день/дня/дней}
É hoje¦Es hoy¦È oggi¦就是今天¦Heute¦Уже сегодня
{} de {} mensalidades pagas¦{} de {} cuotas pagadas¦{} rate pagate su {}¦已付 {}/{} 期¦{} von {} Raten bezahlt¦Оплачено {} из {} платежей
Total {}¦Total {}¦Totale {}¦总计 {}¦Gesamt {}¦Всего {}
Pagar próxima, {}¦Pagar la próxima, {}¦Paga la prossima, {}¦支付下一期，{}¦Nächste zahlen, {}¦Оплатить следующий, {}
Simular próxima, {}¦Simular la próxima, {}¦Simula la prossima, {}¦模拟下一期，{}¦Nächste simulieren, {}¦Имитировать следующий, {}
Pago com Pix:¦Pagado con Pix:¦Pagato con Pix:¦已用 Pix 支付：¦Mit Pix bezahlt:¦Оплачено через Pix:
Abrir voucher¦Abrir voucher¦Apri voucher¦打开凭证¦Voucher öffnen¦Открыть ваучер
Cancelar¦Cancelar¦Annulla¦取消¦Stornieren¦Отменить
Nenhuma viagem por aqui¦Ningún viaje por aquí¦Nessun viaggio qui¦暂无行程¦Noch keine Reise¦Поездок пока нет
Escolha um destino e feche a viagem porta a porta em uma reserva só.¦Elige un destino y cierra el viaje puerta a puerta en una sola reserva.¦Scegli una destinazione e prenota il viaggio porta a porta in un colpo solo.¦选择目的地，一次预订门到门行程。¦Wähle ein Ziel und buche die Reise von Tür zu Tür in einem Schritt.¦Выберите место и забронируйте всю поездку от двери до двери сразу.
Guardados neste aparelho¦Guardados en este dispositivo¦Salvati su questo dispositivo¦已保存在本设备¦Auf diesem Gerät gespeichert¦Хранятся на этом устройстве
Escolher voucher¦Elegir voucher¦Scegli voucher¦选择凭证¦Voucher wählen¦Выбрать ваучер
Check-in¦Check-in¦Check-in¦签到¦Check-in¦Регистрация
Mostre o QR Code. Piloteiro, anfitrião e guias leem os dados direto dele, sem internet.¦Muestra el código QR. El lanchero, el anfitrión y los guías leen los datos directo de él, sin internet.¦Mostra il codice QR. Barcaiolo, ospite e guide leggono i dati direttamente, senza internet.¦出示二维码。船夫、房东和向导无需联网即可读取信息。¦Zeig den QR-Code. Bootsführer, Gastgeber und Guides lesen die Daten direkt daraus, ohne Internet.¦Покажите QR-код. Лодочник, хозяин и гиды считают данные прямо с него, без интернета.
Barco¦Barco¦Barca¦船¦Boot¦Лодка
Rampa de embarque¦Rampa de embarque¦Rampa d'imbarco¦登船坡道¦Bootsrampe¦Причал
Chegada¦Llegada¦Arrivo¦抵达¦Ankunft¦Прибытие
Feito às {}¦Hecho a las {}¦Fatto alle {}¦{} 已完成¦Erledigt um {}¦Выполнено в {}
O repasse ao parceiro sai após sincronizar¦El pago al socio sale después de sincronizar¦Il pagamento al partner parte dopo la sincronizzazione¦同步后向合作伙伴付款¦Die Partnerzahlung erfolgt nach der Synchronisierung¦Выплата партнёру — после синхронизации
Repasse ao parceiro liberado (simulado)¦Pago al socio liberado (simulado)¦Pagamento al partner sbloccato (simulato)¦已向合作伙伴放款（模拟）¦Partnerzahlung freigegeben (simuliert)¦Выплата партнёру разрешена (условно)
Desfazer¦Deshacer¦Annulla¦撤销¦Rückgängig¦Вернуть
Simular leitura¦Simular lectura¦Simula lettura¦模拟扫描¦Scan simulieren¦Имитировать скан
Simular falta de sinal¦Simular falta de señal¦Simula assenza di segnale¦模拟无信号¦Funkloch simulieren¦Имитировать отсутствие сети
Veja como o app se comporta na beira do rio.¦Mira cómo se comporta la app a orillas del río.¦Guarda come si comporta l'app in riva al fiume.¦看看应用在河边的表现。¦Sieh, wie sich die App am Fluss verhält.¦Посмотрите, как приложение ведёт себя у реки.
Nenhum voucher guardado¦Ningún voucher guardado¦Nessun voucher salvato¦没有已保存的凭证¦Kein Voucher gespeichert¦Нет сохранённых ваучеров
O QR Code aparece aqui assim que o Pix é aprovado.¦El código QR aparece aquí apenas se aprueba el Pix.¦Il codice QR appare qui appena il Pix è approvato.¦Pix 付款成功后，二维码会显示在这里。¦Der QR-Code erscheint hier, sobald das Pix bestätigt ist.¦QR-код появится здесь, как только Pix подтвердится.
Seus dados¦Tus datos¦I tuoi dati¦您的信息¦Deine Daten¦Ваши данные
Nome¦Nombre¦Nome¦姓名¦Name¦Имя
Contato de emergência¦Contacto de emergencia¦Contatto di emergenza¦紧急联系人¦Notfallkontakt¦Экстренный контакт
Nome e telefone de exemplo. Ficam só neste navegador.¦Nombre y teléfono de ejemplo. Quedan solo en este navegador.¦Nome e telefono di esempio. Restano solo in questo browser.¦示例姓名和电话，仅保存在此浏览器。¦Name und Telefon sind Beispiele. Sie bleiben nur in diesem Browser.¦Имя и телефон для примера. Хранятся только в этом браузере.
Bloqueia busca e Pix, mantém os vouchers.¦Bloquea búsqueda y Pix, mantiene los vouchers.¦Blocca ricerca e Pix, mantiene i voucher.¦停用搜索和 Pix，保留凭证。¦Sperrt Suche und Pix, Voucher bleiben.¦Поиск и Pix отключены, ваучеры доступны.
Recomeçar a demonstração¦Reiniciar la demostración¦Ricomincia la demo¦重新开始演示¦Demo neu starten¦Начать демо заново
Clube proMato¦Club proMato¦Club proMato¦proMato 俱乐部¦proMato-Club¦Клуб proMato
Mensalista de¦Cuota mensual de¦Quota mensile di¦每月¦Monatsbeitrag¦Ежемесячно
{} mensalidade paga¦{} cuota pagada¦{} rata pagata¦已付 {} 期¦{} Rate bezahlt¦Оплачено платежей: {}
{} mensalidades pagas¦{} cuotas pagadas¦{} rate pagate¦已付 {} 期¦{} Raten bezahlt¦Оплачено платежей: {}
de crédito¦de crédito¦di credito¦余额¦Guthaben¦кредита
Simular mensalidade¦Simular cuota¦Simula rata¦模拟月付¦Rate simulieren¦Имитировать платёж
Sair do clube¦Salir del club¦Esci dal club¦退出俱乐部¦Club verlassen¦Выйти из клуба
Pague um valor por mês e ele vira crédito para passeios, refeições, guia e fotos em qualquer viagem.¦Paga un valor por mes y se convierte en crédito para paseos, comidas, guía y fotos en cualquier viaje.¦Paga una quota al mese e diventa credito per gite, pasti, guida e foto in qualsiasi viaggio.¦每月付款，即可转为任何行程的游览、餐食、向导和照片余额。¦Zahle monatlich einen Betrag; er wird zu Guthaben für Ausflüge, Mahlzeiten, Guide und Fotos auf jeder Reise.¦Платите ежемесячно, и сумма станет кредитом на прогулки, питание, гида и фото в любой поездке.
Valor mensal¦Valor mensual¦Quota mensile¦每月金额¦Monatsbetrag¦Сумма в месяц
Você ainda tem {} de crédito.¦Todavía tienes {} de crédito.¦Hai ancora {} di credito.¦您还有 {} 余额。¦Du hast noch {} Guthaben.¦У вас ещё {} кредита.
Adesão simulada. Saia quando quiser; o crédito continua seu.¦Adhesión simulada. Sal cuando quieras; el crédito sigue siendo tuyo.¦Adesione simulata. Esci quando vuoi; il credito resta tuo.¦模拟加入。可随时退出，余额仍归您。¦Simulierter Beitritt. Austritt jederzeit; das Guthaben bleibt dir.¦Вступление условное. Выйти можно в любой момент, кредит останется вашим.
Letra, contraste e movimento¦Letra, contraste y movimiento¦Caratteri, contrasto e movimento¦字体、对比度和动画¦Schrift, Kontrast und Bewegung¦Шрифт, контраст и движение
Ajuda¦Ayuda¦Aiuto¦帮助¦Hilfe¦Помощь
Como acho a viagem certa em poucos toques?¦¿Cómo encuentro el viaje ideal en pocos toques?¦Come trovo il viaggio giusto in pochi tocchi?¦怎样几下就找到合适的行程？¦Wie finde ich mit wenigen Klicks die richtige Reise?¦Как найти нужную поездку в несколько касаний?
Em Buscar, diga quem vai e o que vocês querem. O app mostra até três pacotes completos, já com transporte. Toque em Quero este para ir direto ao resumo.¦En Buscar, di quién va y qué quieren. La app muestra hasta tres paquetes completos, ya con transporte. Toca Quiero este para ir directo al resumen.¦In Cerca, indica chi parte e cosa volete. L'app mostra fino a tre pacchetti completi, trasporto compreso. Tocca Voglio questo per andare al riepilogo.¦在“搜索”中选择谁去、想要什么。应用会显示最多三个含交通的完整套餐。点击“就选这个”直接进入摘要。¦Sag unter Suchen, wer mitfährt und was ihr wollt. Die App zeigt bis zu drei komplette Pakete mit Transport. Tippe auf „Auswählen“, um direkt zur Übersicht zu gehen.¦В разделе «Поиск» укажите, кто едет и чего хочется. Приложение покажет до трёх готовых пакетов с транспортом. Нажмите «Выбрать», чтобы перейти к итогам.
Como funciona a descrição livre?¦¿Cómo funciona la descripción libre?¦Come funziona la descrizione libera?¦自由描述怎么用？¦Wie funktioniert die freie Beschreibung?¦Как работает описание своими словами?
Escreva com quem vai, quando, o que gosta e o que não quer. A IA escolhe entre as experiências cadastradas, e o sistema calcula preço, horários e agenda. Sem IA, o app usa as palavras do texto.¦Escribe con quién vas, cuándo, qué te gusta y qué no quieres. La IA elige entre las experiencias registradas y el sistema calcula precio, horarios y agenda. Sin IA, la app usa las palabras del texto.¦Scrivi con chi parti, quando, cosa ti piace e cosa non vuoi. L'IA sceglie tra le esperienze registrate e il sistema calcola prezzo, orari e programma. Senza IA, l'app usa le parole del testo.¦写下和谁去、何时去、喜欢什么、不要什么。AI 从已登记的体验中挑选，系统计算价格、时间和日程。没有 AI 时，应用会使用文字中的关键词。¦Schreib, mit wem du fährst, wann, was du magst und was nicht. Die KI wählt aus den vorhandenen Erlebnissen, das System berechnet Preis, Zeiten und Plan. Ohne KI nutzt die App die Wörter des Textes.¦Напишите, с кем и когда едете, что любите и чего не хотите. ИИ выбирает из имеющихся впечатлений, а система считает цену, время и расписание. Без ИИ приложение использует слова из текста.
Posso pagar por mês?¦¿Puedo pagar por mes?¦Posso pagare a rate mensili?¦可以按月付款吗？¦Kann ich monatlich zahlen?¦Можно платить помесячно?
Sim. No resumo, escolha Mensalista: sem juros, com a última mensalidade antes da viagem. Outra opção é o clube, em que cada mensalidade vira crédito para experiências.¦Sí. En el resumen, elige Mensual: sin intereses, con la última cuota antes del viaje. Otra opción es el club, donde cada cuota se vuelve crédito para experiencias.¦Sì. Nel riepilogo scegli Mensile: senza interessi, con l'ultima rata prima del viaggio. Un'altra opzione è il club, dove ogni quota diventa credito per le esperienze.¦可以。在摘要中选择“按月付”：免息，最后一期在出发前。也可加入俱乐部，每期付款转为体验余额。¦Ja. Wähle in der Übersicht „Monatlich“: ohne Zinsen, letzte Rate vor der Reise. Oder der Club, bei dem jede Rate zu Guthaben für Erlebnisse wird.¦Да. В итогах выберите «Помесячно»: без процентов, последний платёж до поездки. Другой вариант — клуб, где каждый взнос становится кредитом на впечатления.
Como funciona a viagem em três trechos?¦¿Cómo funciona el viaje en tres tramos?¦Come funziona il viaggio in tre tratte?¦三段行程是怎样的？¦Wie funktioniert die Reise in drei Etappen?¦Как устроена поездка в три этапа?
Um carro busca você em casa, uma van, SUV ou avião faz a estrada longa e uma caminhonete 4x4 leva até a voadeira. Tudo em um pagamento só.¦Un auto te recoge en casa, una van, SUV o avión hace el tramo largo y una camioneta 4x4 te lleva hasta la lancha. Todo en un solo pago.¦Un'auto ti viene a prendere a casa, un van, SUV o aereo copre la tratta lunga e un pick-up 4x4 ti porta alla barca. Tutto in un solo pagamento.¦汽车上门接您，商务车、SUV 或飞机走长途，四驱皮卡送您到快艇。一次付款全部搞定。¦Ein Auto holt dich zu Hause ab, Van, SUV oder Flugzeug übernehmen die lange Strecke, ein 4x4-Pick-up bringt dich zum Boot. Alles mit einer Zahlung.¦Машина забирает вас из дома, микроавтобус, внедорожник или самолёт везёт основную часть пути, а пикап 4x4 довозит до лодки. Всё одним платежом.
O que é a janela de datas?¦¿Qué es el margen de fechas?¦Cos'è il margine di date?¦什么是日期浮动？¦Was ist der Terminspielraum?¦Что такое гибкие даты?
Você aceita viajar até 1 ou 2 dias antes ou depois. Isso ajuda a lotar os veículos e reduz o trecho longo em 5% ou 10%.¦Aceptas viajar hasta 1 o 2 días antes o después. Eso ayuda a llenar los vehículos y reduce el tramo largo en 5% o 10%.¦Accetti di partire 1 o 2 giorni prima o dopo. Aiuta a riempire i veicoli e riduce la tratta lunga del 5% o 10%.¦您接受提前或推后 1 至 2 天出行。这有助于坐满车辆，长途段可减 5% 或 10%。¦Du bist bereit, 1 oder 2 Tage früher oder später zu reisen. So werden Fahrzeuge voller und die lange Etappe 5 % oder 10 % günstiger.¦Вы согласны ехать на 1–2 дня раньше или позже. Так машины заполняются, и длинный этап дешевле на 5% или 10%.
O que posso incluir na viagem?¦¿Qué puedo incluir en el viaje?¦Cosa posso includere nel viaggio?¦行程中可以加入什么？¦Was kann ich zur Reise hinzufügen?¦Что можно добавить в поездку?
Passeios, jantares, feiras, cultura, guia e alimentação. Escolha um roteiro pronto ou monte dia a dia depois do transporte. Tudo entra no mesmo Pix e no mesmo voucher.¦Paseos, cenas, ferias, cultura, guía y comidas. Elige un itinerario listo o arma día a día después del transporte. Todo entra en el mismo Pix y el mismo voucher.¦Gite, cene, fiere, cultura, guida e pasti. Scegli un itinerario pronto o componi giorno per giorno dopo il trasporto. Tutto nello stesso Pix e nello stesso voucher.¦游览、晚餐、集市、文化、向导和餐食。可选现成路线，或在选好交通后逐日安排。全部在同一笔 Pix 和同一张凭证中。¦Ausflüge, Abendessen, Märkte, Kultur, Guide und Verpflegung. Wähle eine fertige Route oder plane nach dem Transport Tag für Tag. Alles in einem Pix und einem Voucher.¦Прогулки, ужины, ярмарки, культуру, гида и питание. Выберите готовый маршрут или соберите дни сами после транспорта. Всё в одном платеже Pix и одном ваучере.
Como funcionam as fotos profissionais?¦¿Cómo funcionan las fotos profesionales?¦Come funzionano le foto professionali?¦专业摄影怎么安排？¦Wie funktionieren die Profifotos?¦Как работает профессиональная съёмка?
Escolha a cobertura em Monte seus dias. As fotos chegam ao álbum da viagem, em Momentos, até 5 dias após a volta. Lá você aplica filtro, moldura e legenda.¦Elige la cobertura en Arma tus días. Las fotos llegan al álbum del viaje, en Momentos, hasta 5 días después del regreso. Allí aplicas filtro, marco y texto.¦Scegli il servizio in Organizza le giornate. Le foto arrivano nell'album del viaggio, in Momenti, entro 5 giorni dal ritorno. Lì aggiungi filtro, cornice e didascalia.¦在“安排您的日程”中选择拍摄方案。照片会在返程后 5 天内送到“精彩瞬间”的行程相册，可添加滤镜、边框和说明。¦Wähle die Begleitung unter „Plane deine Tage“. Die Fotos kommen spätestens 5 Tage nach der Rückkehr ins Reisealbum unter Momente. Dort fügst du Filter, Rahmen und Text hinzu.¦Выберите съёмку в разделе «Спланируйте дни». Фото придут в альбом поездки в «Моментах» в течение 5 дней после возвращения. Там можно добавить фильтр, рамку и подпись.
Quem vê o que eu publico?¦¿Quién ve lo que publico?¦Chi vede cosa pubblico?¦谁能看到我发布的内容？¦Wer sieht, was ich poste?¦Кто видит мои публикации?
Você decide a cada publicação: só o seu grupo ou a comunidade. Nesta demonstração, nada sai do seu aparelho.¦Tú decides en cada publicación: solo tu grupo o la comunidad. En esta demostración, nada sale de tu dispositivo.¦Decidi tu per ogni post: solo il tuo gruppo o la comunità. In questa demo nulla esce dal tuo dispositivo.¦每次发布由您决定：仅团队或整个社区。本演示中内容不会离开您的设备。¦Das entscheidest du bei jedem Beitrag: nur deine Gruppe oder die Community. In dieser Demo verlässt nichts dein Gerät.¦Вы решаете для каждой публикации: только группа или сообщество. В этом демо ничего не покидает ваше устройство.
Posso pilotar o jet ski?¦¿Puedo conducir la moto de agua?¦Posso guidare la moto d'acqua?¦我可以自己开水上摩托吗？¦Darf ich den Jetski selbst fahren?¦Можно ли самому управлять гидроциклом?
Neste passeio você vai na garupa de um condutor habilitado. Para pilotar, a Marinha exige habilitação de motonauta.¦En este paseo vas detrás de un conductor habilitado. Para conducir, la Marina exige licencia de motonauta.¦In questa gita sali dietro un conducente abilitato. Per guidare, la Marina brasiliana richiede la patente nautica per moto d'acqua.¦本项目中您坐在持证驾驶员身后。自行驾驶须持有巴西海军要求的水上摩托执照。¦Bei diesem Ausflug sitzt du hinter einem Fahrer mit Führerschein. Zum Selbstfahren verlangt die brasilianische Marine einen Jetski-Führerschein.¦На этой прогулке вы сидите за водителем с правами. Чтобы управлять самому, ВМС Бразилии требуют специальное удостоверение.
Quanto de bagagem posso levar?¦¿Cuánto equipaje puedo llevar?¦Quanto bagaglio posso portare?¦可以带多少行李？¦Wie viel Gepäck darf ich mitnehmen?¦Сколько багажа можно взять?
Informe tubos, caixas térmicas e barracas na busca. No avião cabe uma caixa térmica a cada dois viajantes; as demais seguem por terra na véspera. No helicóptero, todas seguem por terra.¦Informa tubos, neveras y carpas en la búsqueda. En el avión cabe una nevera cada dos viajeros; las demás van por tierra la víspera. En helicóptero, todas van por tierra.¦Indica tubi, borse frigo e tende nella ricerca. In aereo entra una borsa frigo ogni due viaggiatori; le altre viaggiano via terra il giorno prima. In elicottero, tutte via terra.¦请在搜索时填写钓竿筒、保温箱和帐篷。飞机每两位旅客可带一个保温箱，其余提前一天陆运。乘直升机时全部陆运。¦Gib Angelrohre, Kühlboxen und Zelte bei der Suche an. Im Flugzeug ist Platz für eine Kühlbox pro zwei Reisende; der Rest fährt am Vortag über Land. Beim Hubschrauber fahren alle über Land.¦Укажите тубусы, термобоксы и палатки при поиске. В самолёт помещается один термобокс на двоих, остальные едут по земле накануне. При полёте на вертолёте все едут по земле.
E se não houver sinal na rampa?¦¿Y si no hay señal en la rampa?¦E se non c'è segnale alla rampa?¦坡道处没有信号怎么办？¦Und wenn an der Rampe kein Netz ist?¦А если на причале нет сети?
Abra Vouchers Offline. Lá estão o QR Code, o roteiro e os contatos de emergência. O código já contém nome, datas, viajantes e bagagem. O check-in é sincronizado quando o sinal voltar.¦Abre Vouchers Offline. Ahí están el código QR, el itinerario y los contactos de emergencia. El código ya contiene nombre, fechas, viajeros y equipaje. El check-in se sincroniza cuando vuelve la señal.¦Apri Voucher offline. Lì trovi codice QR, itinerario e contatti di emergenza. Il codice contiene già nome, date, viaggiatori e bagagli. Il check-in si sincronizza quando torna il segnale.¦打开“离线凭证”，里面有二维码、行程和紧急联系人。二维码已包含姓名、日期、旅客和行李。信号恢复后签到会自动同步。¦Öffne „Voucher offline“. Dort sind QR-Code, Route und Notfallkontakte. Der Code enthält Name, Daten, Reisende und Gepäck. Der Check-in wird synchronisiert, sobald wieder Netz da ist.¦Откройте «Ваучеры офлайн». Там QR-код, маршрут и экстренные контакты. В коде уже есть имя, даты, число людей и багаж. Регистрация синхронизируется, когда сеть вернётся.
O que muda com Retorno Compartilhado e Frete Rural?¦¿Qué cambia con Regreso Compartido y Flete Rural?¦Cosa cambia con Ritorno Condiviso e Trasporto Rurale?¦拼车返程和乡村货运有何不同？¦Was ändern „Geteilte Rückfahrt“ und „Ländliche Fracht“?¦Что дают «Совместный возврат» и «Сельский груз»?
O Retorno Compartilhado reduz em 18% a volta do trecho longo nas saídas fixas de domingo e quarta, com horário flexível em até 3 horas. O Frete Rural reduz mais 8% nos pacotes por terra.¦El Regreso Compartido reduce en 18% la vuelta del tramo largo en las salidas fijas de domingo y miércoles, con horario flexible de hasta 3 horas. El Flete Rural reduce 8% más en los paquetes por tierra.¦Il Ritorno Condiviso riduce del 18% il ritorno della tratta lunga nelle partenze fisse di domenica e mercoledì, con orario flessibile fino a 3 ore. Il Trasporto Rurale riduce un altro 8% nei pacchetti via terra.¦拼车返程可让周日和周三固定班次的长途返程减 18%，时间最多浮动 3 小时。乡村货运可让陆路套餐再减 8%。¦Die geteilte Rückfahrt senkt die lange Etappe zurück um 18 % bei festen Abfahrten am Sonntag und Mittwoch, mit bis zu 3 Stunden Spielraum. Ländliche Fracht spart weitere 8 % bei Paketen über Land.¦«Совместный возврат» снижает цену длинного этапа обратно на 18% на постоянных рейсах в воскресенье и среду, время может сдвинуться до 3 часов. «Сельский груз» даёт ещё 8% на наземных пакетах.
Kit sem sinal¦Kit sin señal¦Kit senza segnale¦无信号资料包¦Offline-Paket¦Набор без сети
Roteiro e contatos ficam junto do voucher.¦El itinerario y los contactos quedan junto al voucher.¦Itinerario e contatti restano insieme al voucher.¦行程和联系人与凭证保存在一起。¦Route und Kontakte liegen beim Voucher.¦Маршрут и контакты хранятся вместе с ваучером.
SAMU¦Ambulancia (SAMU)¦Ambulanza (SAMU)¦急救 (SAMU)¦Rettungsdienst (SAMU)¦Скорая (SAMU)
Bombeiros¦Bomberos¦Vigili del fuoco¦消防¦Feuerwehr¦Пожарные
Polícia Militar¦Policía Militar¦Polizia Militare¦军警¦Polizei¦Полиция
Seu contato¦Tu contacto¦Il tuo contatto¦您的联系人¦Dein Kontakt¦Ваш контакт
não informado¦no informado¦non indicato¦未填写¦nicht angegeben¦не указан
Buscar viagem¦Buscar viaje¦Cerca viaggio¦搜索行程¦Reise suchen¦Найти поездку
{}, cerca de {} km¦{}, cerca de {} km¦{}, circa {} km¦{}，约 {} 公里¦{}, etwa {} km¦{}, около {} км
Chegada com luz do dia¦Llegada con luz del día¦Arrivo con la luce del giorno¦白天抵达¦Ankunft bei Tageslicht¦Прибытие засветло
{} tubo¦{} tubo¦{} tubo¦{} 个钓竿筒¦{} Angelrohr¦тубусов: {}
{} tubos¦{} tubos¦{} tubi¦{} 个钓竿筒¦{} Angelrohre¦тубусов: {}
{} caixa¦{} nevera¦{} borsa frigo¦{} 个保温箱¦{} Kühlbox¦термобоксов: {}
{} caixas¦{} neveras¦{} borse frigo¦{} 个保温箱¦{} Kühlboxen¦термобоксов: {}
{} barraca¦{} carpa¦{} tenda¦{} 顶帐篷¦{} Zelt¦палаток: {}
{} barracas¦{} carpas¦{} tende¦{} 顶帐篷¦{} Zelte¦палаток: {}
só malas¦solo maletas¦solo valigie¦仅普通行李¦nur Koffer¦только чемоданы
Embarque liberado quando quitar¦Embarque habilitado al terminar de pagar¦Imbarco disponibile a saldo¦付清后可登船¦Einstieg nach vollständiger Zahlung¦Посадка — после полной оплаты
Faltam {} de {} mensalidades¦Faltan {} de {} cuotas¦Mancano {} rate su {}¦还剩 {}/{} 期¦Noch {} von {} Raten offen¦Осталось платежей: {} из {}
Seus lugares estão reservados¦Tus lugares están reservados¦I tuoi posti sono prenotati¦座位已为您保留¦Deine Plätze sind reserviert¦Ваши места забронированы
Ver mensalidades¦Ver cuotas¦Vedi rate¦查看分期¦Raten ansehen¦Показать платежи
Voucher de demonstração¦Voucher de demostración¦Voucher dimostrativo¦演示凭证¦Demo-Voucher¦Демо-ваучер
Responsável¦Responsable¦Responsabile¦负责人¦Verantwortlich¦Ответственный
Ida¦Ida¦Andata¦去程¦Hinfahrt¦Туда
Volta¦Vuelta¦Ritorno¦返程¦Rückfahrt¦Обратно
Pacote¦Paquete¦Pacchetto¦套餐¦Paket¦Пакет
Bagagem¦Equipaje¦Bagagli¦行李¦Gepäck¦Багаж
Incluso¦Incluido¦Incluso¦包含¦Inklusive¦Включено
{} experiência¦{} experiencia¦{} esperienza¦{} 项体验¦{} Erlebnis¦впечатлений: {}
{} experiências¦{} experiencias¦{} esperienze¦{} 项体验¦{} Erlebnisse¦впечатлений: {}
Recado à cozinha¦Nota a la cocina¦Nota alla cucina¦给厨房的留言¦Nachricht an die Küche¦Сообщение кухне
Busca em¦Recogida en¦Partenza da¦接送地点¦Abholung¦Забрать из
Nenhum destino com esse nome. Tente Aruanã, Luiz Alves, Bandeirantes ou Barra do Garças.¦Ningún destino con ese nombre. Prueba Aruanã, Luiz Alves, Bandeirantes o Barra do Garças.¦Nessuna destinazione con questo nome. Prova Aruanã, Luiz Alves, Bandeirantes o Barra do Garças.¦没有找到该目的地。试试 Aruanã、Luiz Alves、Bandeirantes 或 Barra do Garças。¦Kein Ziel mit diesem Namen. Versuche Aruanã, Luiz Alves, Bandeirantes oder Barra do Garças.¦Такого места нет. Попробуйте Aruanã, Luiz Alves, Bandeirantes или Barra do Garças.
Escolha o destino¦Elige el destino¦Scegli la destinazione¦选择目的地¦Ziel wählen¦Выберите место
Fechar¦Cerrar¦Chiudi¦关闭¦Schließen¦Закрыть
Buscar destino¦Buscar destino¦Cerca destinazione¦搜索目的地¦Ziel suchen¦Поиск места
Pousada, praia, acampamento ou cidade¦Posada, playa, campamento o ciudad¦Pousada, spiaggia, campeggio o città¦民宿、沙滩、营地或城市¦Pension, Strand, Camp oder Stadt¦Гостевой дом, пляж, кемпинг или город
Agora escolha a volta¦Ahora elige la vuelta¦Ora scegli il ritorno¦现在选择返程日期¦Jetzt die Rückfahrt wählen¦Теперь выберите дату возвращения
Escolha ida e volta¦Elige ida y vuelta¦Scegli andata e ritorno¦选择往返日期¦Hin- und Rückfahrt wählen¦Выберите даты туда и обратно
Mês anterior¦Mes anterior¦Mese precedente¦上个月¦Vorheriger Monat¦Предыдущий месяц
Próximo mês¦Mes siguiente¦Mese successivo¦下个月¦Nächster Monat¦Следующий месяц
dom¦dom¦dom¦日¦So¦вс
seg¦lun¦lun¦一¦Mo¦пн
ter¦mar¦mar¦二¦Di¦вт
qua¦mié¦mer¦三¦Mi¦ср
qui¦jue¦gio¦四¦Do¦чт
sex¦vie¦ven¦五¦Fr¦пт
sáb¦sáb¦sab¦六¦Sa¦сб
Exatas¦Exactas¦Esatte¦固定¦Fest¦Точные
± 1 dia¦± 1 día¦± 1 giorno¦± 1 天¦± 1 Tag¦± 1 день
± 2 dias¦± 2 días¦± 2 giorni¦± 2 天¦± 2 Tage¦± 2 дня
Sem desconto.¦Sin descuento.¦Nessuno sconto.¦无折扣。¦Kein Rabatt.¦Без скидки.
5% de desconto no trecho longo.¦5% de descuento en el tramo largo.¦5% di sconto sulla tratta lunga.¦长途段减 5%。¦5 % Rabatt auf die lange Etappe.¦Скидка 5% на длинный этап.
10% de desconto no trecho longo.¦10% de descuento en el tramo largo.¦10% di sconto sulla tratta lunga.¦长途段减 10%。¦10 % Rabatt auf die lange Etappe.¦Скидка 10% на длинный этап.
Confirmar {}¦Confirmar {}¦Conferma {}¦确认 {}¦{} bestätigen¦Подтвердить {}
Confirmar datas¦Confirmar fechas¦Conferma date¦确认日期¦Termine bestätigen¦Подтвердить даты
Foto no feed¦Foto en el inicio¦Foto nel feed¦动态照片¦Foto im Feed¦Фото в ленту
Story, 24 horas¦Story, 24 horas¦Storia, 24 ore¦快拍，24 小时¦Story, 24 Stunden¦История, 24 часа
Story¦Story¦Storia¦快拍¦Story¦История
Short¦Short¦Short¦短视频¦Short¦Короткое видео
Personalizar foto¦Personalizar foto¦Personalizza foto¦编辑照片¦Foto anpassen¦Оформить фото
Nova publicação¦Nueva publicación¦Nuovo post¦新帖子¦Neuer Beitrag¦Новая публикация
Escolher foto ou vídeo¦Elegir foto o video¦Scegli foto o video¦选择照片或视频¦Foto oder Video wählen¦Выбрать фото или видео
Foto de qualquer tamanho, vídeo até 60 MB¦Foto de cualquier tamaño, video hasta 60 MB¦Foto di ogni dimensione, video fino a 60 MB¦照片大小不限，视频最大 60 MB¦Foto in jeder Größe, Video bis 60 MB¦Фото любого размера, видео до 60 МБ
Tipo¦Tipo¦Tipo¦类型¦Typ¦Тип
Filtro¦Filtro¦Filtro¦滤镜¦Filter¦Фильтр
Moldura¦Marco¦Cornice¦边框¦Rahmen¦Рамка
Legenda¦Texto¦Didascalia¦说明¦Bildtext¦Подпись
O que aconteceu aqui?¦¿Qué pasó aquí?¦Cosa è successo qui?¦这里发生了什么？¦Was ist hier passiert?¦Что здесь произошло?
Retirar dos favoritos¦Quitar de favoritos¦Togli dai preferiti¦取消收藏¦Aus Favoriten entfernen¦Убрать из избранного
Marcar como favorita e capa¦Marcar como favorita y portada¦Segna come preferita e copertina¦设为收藏和封面¦Als Favorit und Titelbild¦В избранное и на обложку
Salvar no álbum¦Guardar en el álbum¦Salva nell'album¦保存到相册¦Im Album speichern¦Сохранить в альбом
Publicar esta foto¦Publicar esta foto¦Pubblica questa foto¦发布这张照片¦Dieses Foto posten¦Опубликовать это фото
Apagar do álbum¦Borrar del álbum¦Elimina dall'album¦从相册删除¦Aus dem Album löschen¦Удалить из альбома
Quem pode ver¦Quién puede ver¦Chi può vedere¦谁可以看¦Wer es sehen darf¦Кто увидит
Publique imagens de outras pessoas só com autorização. Para crianças, dos responsáveis.¦Publica imágenes de otras personas solo con autorización. Para niños, la de sus responsables.¦Pubblica immagini di altre persone solo con autorizzazione. Per i bambini, dei genitori.¦发布他人照片须经同意。儿童照片须经监护人同意。¦Poste Bilder anderer nur mit Erlaubnis. Bei Kindern mit der der Eltern.¦Публикуйте снимки других людей только с согласия. Для детей — с согласия родителей.
Exemplo¦Ejemplo¦Esempio¦示例¦Beispiel¦Пример
Continuar¦Continuar¦Continua¦继续¦Weiter¦Продолжить
Pausar¦Pausar¦Pausa¦暂停¦Pause¦Пауза
Story anterior¦Story anterior¦Storia precedente¦上一个快拍¦Vorherige Story¦Предыдущая история
Próximo story¦Story siguiente¦Storia successiva¦下一个快拍¦Nächste Story¦Следующая история
Concluir¦Listo¦Fatto¦完成¦Fertig¦Готово
Para quem¦Para quién¦Per chi¦为谁¦Für wen¦Для кого
Todos¦Todos¦Tutti¦全部¦Alle¦Все
Acesso e conforto¦Acceso y comodidad¦Accesso e comfort¦无障碍与舒适¦Zugang und Komfort¦Доступность и комфорт
Alergias¦Alergias¦Allergie¦过敏¦Allergien¦Аллергии
Fica só neste aparelho. Só vai aos colaboradores se você autorizar no resumo.¦Queda solo en este dispositivo. Va a los colaboradores solo si lo autorizas en el resumen.¦Resta solo su questo dispositivo. Va ai collaboratori solo se lo autorizzi nel riepilogo.¦仅保存在本设备。只有您在摘要中同意后才会发送给合作伙伴。¦Bleibt nur auf diesem Gerät. Geht erst an Partner, wenn du es in der Übersicht erlaubst.¦Хранится только на этом устройстве. Партнёры получат это, только если вы разрешите в итогах.
Limpar tudo¦Borrar todo¦Cancella tutto¦全部清除¦Alles löschen¦Очистить всё
Tamanho da letra¦Tamaño de letra¦Dimensione del testo¦字体大小¦Schriftgröße¦Размер шрифта
Normal¦Normal¦Normale¦标准¦Normal¦Обычный
Grande¦Grande¦Grande¦大¦Groß¦Крупный
Maior¦Más grande¦Più grande¦更大¦Größer¦Крупнее
Alto contraste¦Alto contraste¦Alto contrasto¦高对比度¦Hoher Kontrast¦Высокий контраст
Texto mais escuro e contornos fortes¦Texto más oscuro y contornos fuertes¦Testo più scuro e contorni marcati¦文字更深，轮廓更清晰¦Dunklerer Text und kräftige Konturen¦Тёмный текст и чёткие контуры
Menos movimento¦Menos movimiento¦Meno movimento¦减少动画¦Weniger Bewegung¦Меньше движения
Desliga animações dos shorts e stories¦Desactiva animaciones de shorts y stories¦Disattiva le animazioni di short e storie¦关闭短视频和快拍动画¦Schaltet Animationen in Shorts und Stories aus¦Отключает анимацию в видео и историях
Seu nome ou do negócio¦Tu nombre o el del negocio¦Il tuo nome o dell'attività¦您或商家的名称¦Dein Name oder der des Betriebs¦Ваше имя или название бизнеса
Onde você atende¦Dónde atiendes¦Dove lavori¦服务地点¦Wo du arbeitest¦Где вы работаете
O que você oferece¦Qué ofreces¦Cosa offri¦您提供什么¦Was du anbietest¦Что вы предлагаете
Quem você sabe atender bem¦A quién sabes atender bien¦Chi sai seguire bene¦您擅长接待谁¦Wen du gut betreuen kannst¦С кем вы умеете работать
Enviar cadastro simulado¦Enviar registro simulado¦Invia registrazione simulata¦提交模拟注册¦Simulierte Anmeldung senden¦Отправить условную заявку
Este navegador não lê em voz alta¦Este navegador no lee en voz alta¦Questo browser non legge ad alta voce¦此浏览器不支持朗读¦Dieser Browser kann nicht vorlesen¦Этот браузер не читает вслух
{} reais para {}¦{} reales para {}¦{} real per {}¦{} 人共 {} 雷亚尔¦{} Real für {}¦{} реалов на {}
Cardápio {} na viagem¦Menú {} en el viaje¦Menù {} nel viaggio¦已选用菜单 {}¦Menü {} für die Reise gewählt¦Меню «{}» добавлено в поездку
Cadastro retirado¦Registro retirado¦Registrazione ritirata¦注册已撤销¦Anmeldung zurückgezogen¦Заявка отозвана
Mensalidade paga (simulada)¦Cuota pagada (simulada)¦Rata pagata (simulata)¦本期已付（模拟）¦Rate bezahlt (simuliert)¦Платёж внесён (условно)
Mensalidade paga¦Cuota pagada¦Rata pagata¦本期已付¦Rate bezahlt¦Платёж внесён
Viagem quitada. Voucher liberado.¦Viaje pagado. Voucher habilitado.¦Viaggio saldato. Voucher disponibile.¦行程已付清，凭证已开放。¦Reise bezahlt. Voucher freigegeben.¦Поездка оплачена. Ваучер открыт.
Adesão feita (simulada)¦Adhesión hecha (simulada)¦Adesione fatta (simulata)¦已加入（模拟）¦Beigetreten (simuliert)¦Вы в клубе (условно)
Crédito somado¦Crédito sumado¦Credito aggiunto¦余额已增加¦Guthaben hinzugefügt¦Кредит добавлен
Você saiu do clube¦Saliste del club¦Sei uscito dal club¦您已退出俱乐部¦Du hast den Club verlassen¦Вы вышли из клуба
Mostrar só ao meu grupo¦Mostrar solo a mi grupo¦Mostra solo al mio gruppo¦仅向我的团队显示¦Nur meiner Gruppe zeigen¦Показывать только моей группе
Mostrar à comunidade¦Mostrar a la comunidad¦Mostra alla comunità¦向社区显示¦Der Community zeigen¦Показать сообществу
Apagar publicação¦Borrar publicación¦Elimina post¦删除帖子¦Beitrag löschen¦Удалить публикацию
Ocultar publicação¦Ocultar publicación¦Nascondi post¦隐藏帖子¦Beitrag ausblenden¦Скрыть публикацию
Denunciar e ocultar¦Denunciar y ocultar¦Segnala e nascondi¦举报并隐藏¦Melden und ausblenden¦Пожаловаться и скрыть
Visível para a comunidade¦Visible para la comunidad¦Visibile alla comunità¦社区可见¦Für die Community sichtbar¦Видно сообществу
Visível só para o grupo¦Visible solo para el grupo¦Visibile solo al gruppo¦仅团队可见¦Nur für die Gruppe sichtbar¦Видно только группе
Publicação apagada¦Publicación borrada¦Post eliminato¦帖子已删除¦Beitrag gelöscht¦Публикация удалена
Denúncia simulada. Publicação oculta.¦Denuncia simulada. Publicación oculta.¦Segnalazione simulata. Post nascosto.¦模拟举报，帖子已隐藏。¦Meldung simuliert. Beitrag ausgeblendet.¦Жалоба условная. Публикация скрыта.
Publicação oculta¦Publicación oculta¦Post nascosto¦帖子已隐藏¦Beitrag ausgeblendet¦Публикация скрыта
Vídeo entra como short ou story. Mude o tipo acima.¦El video entra como short o story. Cambia el tipo arriba.¦Il video va come short o storia. Cambia il tipo qui sopra.¦视频只能发布为短视频或快拍，请在上方更改类型。¦Videos gehen als Short oder Story. Ändere oben den Typ.¦Видео публикуется как короткое видео или история. Смените тип выше.
Salvo. Sai quando o sinal voltar.¦Guardado. Sale cuando vuelva la señal.¦Salvato. Parte quando torna il segnale.¦已保存，信号恢复后发布。¦Gespeichert. Wird gepostet, sobald wieder Netz da ist.¦Сохранено. Уйдёт, когда вернётся сеть.
Story no ar por 24 horas¦Story publicada por 24 horas¦Storia online per 24 ore¦快拍已发布，保留 24 小时¦Story ist 24 Stunden online¦История опубликована на 24 часа
Publicado¦Publicado¦Pubblicato¦已发布¦Gepostet¦Опубликовано
Fotos entregues no álbum¦Fotos entregadas en el álbum¦Foto consegnate nell'album¦照片已送达相册¦Fotos im Album geliefert¦Фото доставлены в альбом
Foto salva no álbum¦Foto guardada en el álbum¦Foto salvata nell'album¦照片已保存到相册¦Foto im Album gespeichert¦Фото сохранено в альбом
Foto apagada do álbum¦Foto borrada del álbum¦Foto eliminata dall'album¦照片已从相册删除¦Foto aus dem Album gelöscht¦Фото удалено из альбома
Roteiro retirado¦Itinerario quitado¦Itinerario tolto¦路线已移除¦Route entfernt¦Маршрут убран
Roteiro incluído na viagem¦Itinerario incluido en el viaje¦Itinerario aggiunto al viaggio¦路线已加入行程¦Route zur Reise hinzugefügt¦Маршрут добавлен в поездку
Informe o nome do responsável pela reserva.¦Informa el nombre del responsable de la reserva.¦Indica il nome del responsabile della prenotazione.¦请填写预订负责人姓名。¦Gib den Namen der verantwortlichen Person an.¦Укажите имя ответственного за бронь.
Informe o endereço onde o carro vai buscar você.¦Informa la dirección donde el auto te recogerá.¦Indica l'indirizzo dove l'auto verrà a prenderti.¦请填写接您的地址。¦Gib die Adresse an, an der dich das Auto abholt.¦Укажите адрес, откуда вас заберёт машина.
Confirme a declaração de bagagem para continuar.¦Confirma la declaración de equipaje para continuar.¦Conferma la dichiarazione dei bagagli per continuare.¦请确认行李申报后继续。¦Bestätige die Gepäckangabe, um fortzufahren.¦Подтвердите заявление о багаже, чтобы продолжить.
Autorize o envio das necessidades ou retire-as em Mudar.¦Autoriza el envío de las necesidades o quítalas en Cambiar.¦Autorizza l'invio delle esigenze o toglile in Cambia.¦请同意发送需求，或在“更改”中移除。¦Erlaube das Senden der Bedürfnisse oder entferne sie unter „Ändern“.¦Разрешите передачу потребностей или уберите их в «Изменить».
Confirme a autorização de imagem do grupo.¦Confirma la autorización de imagen del grupo.¦Conferma l'autorizzazione alle foto del gruppo.¦请确认团队拍摄授权。¦Bestätige die Fotoerlaubnis der Gruppe.¦Подтвердите согласие группы на съёмку.
Código copiado¦Código copiado¦Codice copiato¦代码已复制¦Code kopiert¦Код скопирован
Selecione o código e copie¦Selecciona el código y cópialo¦Seleziona il codice e copialo¦请选中代码并复制¦Markiere den Code und kopiere ihn¦Выделите код и скопируйте
Viagem cancelada¦Viaje cancelado¦Viaggio annullato¦行程已取消¦Reise storniert¦Поездка отменена
Demonstração reiniciada¦Demostración reiniciada¦Demo riavviata¦演示已重置¦Demo neu gestartet¦Демо перезапущено
Primeira mensalidade paga. Lugares reservados.¦Primera cuota pagada. Lugares reservados.¦Prima rata pagata. Posti prenotati.¦首期已付，座位已保留。¦Erste Rate bezahlt. Plätze reserviert.¦Первый платёж внесён. Места забронированы.
Pix aprovado. Voucher guardado.¦Pix aprobado. Voucher guardado.¦Pix approvato. Voucher salvato.¦Pix 付款成功，凭证已保存。¦Pix bestätigt. Voucher gespeichert.¦Pix подтверждён. Ваучер сохранён.
Pagamento ainda não confirmado. Abra o app de novo em instantes.¦Pago todavía no confirmado. Abre la app de nuevo en unos instantes.¦Pagamento non ancora confermato. Riapri l'app tra poco.¦付款尚未确认，请稍后重新打开应用。¦Zahlung noch nicht bestätigt. Öffne die App gleich noch einmal.¦Оплата ещё не подтверждена. Откройте приложение чуть позже.
Escreva um pouco mais: com quem vai, o que gosta e quando.¦Escribe un poco más: con quién vas, qué te gusta y cuándo.¦Scrivi qualcosa in più: con chi vai, cosa ti piace e quando.¦请多写一点：和谁去、喜欢什么、什么时候。¦Schreib etwas mehr: mit wem, was du magst und wann.¦Напишите чуть больше: с кем едете, что любите и когда.
Não achamos opções com esse pedido. Tente citar um passeio, um tema ou outra data.¦No encontramos opciones con ese pedido. Prueba mencionar un paseo, un tema u otra fecha.¦Nessuna opzione per questa richiesta. Prova a citare una gita, un tema o un'altra data.¦没有找到符合的方案。试试写出某项活动、主题或其他日期。¦Dazu haben wir nichts gefunden. Nenne einen Ausflug, ein Thema oder einen anderen Termin.¦Под такой запрос ничего не нашлось. Назовите прогулку, тему или другую дату.
{} foto adicionada¦{} foto agregada¦{} foto aggiunta¦已添加 {} 张照片¦{} Foto hinzugefügt¦Добавлено фото: {}
{} fotos adicionadas¦{} fotos agregadas¦{} foto aggiunte¦已添加 {} 张照片¦{} Fotos hinzugefügt¦Добавлено фото: {}
Escreva um nome.¦Escribe un nombre.¦Scrivi un nome.¦请填写名称。¦Gib einen Namen ein.¦Введите имя.
Escolha ao menos uma oferta.¦Elige al menos una oferta.¦Scegli almeno un'offerta.¦请至少选择一项服务。¦Wähle mindestens ein Angebot.¦Выберите хотя бы одно предложение.
Cadastro enviado (simulado)¦Registro enviado (simulado)¦Registrazione inviata (simulata)¦注册已提交（模拟）¦Anmeldung gesendet (simuliert)¦Заявка отправлена (условно)
Você¦Tú¦Tu¦您¦Du¦Вы
O serviço não respondeu.¦El servicio no respondió.¦Il servizio non ha risposto.¦服务未响应。¦Der Dienst hat nicht geantwortet.¦Сервис не ответил.
Muitos pedidos seguidos. Tente de novo em alguns minutos.¦Muchos pedidos seguidos. Inténtalo de nuevo en unos minutos.¦Troppe richieste di seguito. Riprova tra qualche minuto.¦请求过于频繁，请几分钟后再试。¦Zu viele Anfragen. Versuche es in ein paar Minuten noch einmal.¦Слишком много запросов. Попробуйте через несколько минут.
O pagamento não abriu. Tente de novo.¦El pago no se abrió. Inténtalo de nuevo.¦Il pagamento non si è aperto. Riprova.¦付款页面未能打开，请重试。¦Die Zahlung ließ sich nicht öffnen. Versuche es noch einmal.¦Оплата не открылась. Попробуйте ещё раз.
Pagamento ainda não configurado.¦Pago todavía no configurado.¦Pagamento non ancora configurato.¦付款功能尚未配置。¦Zahlung noch nicht eingerichtet.¦Оплата ещё не настроена.
Esta mensalidade já foi paga.¦Esta cuota ya fue pagada.¦Questa rata è già stata pagata.¦本期已支付。¦Diese Rate ist schon bezahlt.¦Этот платёж уже внесён.
Não há lugares para o grupo neste transporte.¦No hay lugares para el grupo en este transporte.¦Non ci sono posti per il gruppo su questo mezzo.¦该交通工具没有足够座位。¦Für die Gruppe ist hier kein Platz.¦В этом транспорте нет мест для группы.
Escolha datas futuras, com até 30 noites.¦Elige fechas futuras, de hasta 30 noches.¦Scegli date future, fino a 30 notti.¦请选择未来日期，最多 30 晚。¦Wähle künftige Termine, höchstens 30 Nächte.¦Выберите будущие даты, не более 30 ночей.`;
const trad=(()=>{const cols=['es','it','zh','de','ru'],E={},P=[],mem={};
 for(const l of DIC.split('\n')){const c=l.split('¦');E[c[0].toLowerCase()]=c;if(c[0].includes('{}'))P.push({c,n:c[0].replace(/\{\}/g,'').length,r:new RegExp('^'+c[0].replace(/[.*+?^$()|[\]\\]/g,'\\$&').replace(/\{\}/g,(_,i)=>i===0&&/^\{\} (tubo|caixa|barraca|viaja|dia|foto|exper)/.test(c[0])?'(\\d+)':i&&/do cardápio/.test(c[0])?'([^,]+?)':i===0&&c[0].length<16&&!c[0].startsWith('{},')?'([^,]+?)':'(.+?)')+'$','i')})}
 for(let m=0;m<12;m++){const n=l=>new Date(2027,m,1).toLocaleDateString(IDI[l][0],{month:'long'}),c=['pt',...cols].map(n);E[c[0]]=c}
 P.sort((a,b)=>(b.n>=5)-(a.n>=5)||(b.n<5?a.c[0].startsWith('{}')-b.c[0].startsWith('{}'):0)||b.n-a.n);
 const baixa=(o,s,l)=>{if(l==='zh'||!s)return s;const a=o[0],b=s[0];return a!==a.toUpperCase()&&l!=='de'&&!/^.[A-ZА-Я]/.test(s)?b.toLowerCase()+s.slice(1):a!==a.toLowerCase()&&b!==b.toUpperCase()?b.toUpperCase()+s.slice(1):s};
 const plural=(n,f)=>{const a=n%10,b=n%100;return f.split('/')[a===1&&b!==11?0:a>1&&a<5&&(b<12||b>14)?1:2]};
 const exato=(s,l)=>{const i=cols.indexOf(l)+1;let c=E[s.toLowerCase()];if(c)return baixa(s,c[i],l);if(s.endsWith('.')&&(c=E[s.slice(0,-1).toLowerCase()]))return baixa(s,c[i],l)+(l==='zh'?'。':'.');if(c=E[s.toLowerCase()+'.'])return baixa(s,c[i].replace(/[.。]$/,''),l)};
 const parte=(s,l,sep,j)=>s.includes(sep)?s.split(sep).map(x=>vai(x,l)).join(j):null;
 const molde=(s,l,min)=>{for(const p of P){if((p.n>=5)!==min)continue;const fim=s.endsWith('.')&&!p.c[0].endsWith('.'),m=(fim?s.slice(0,-1):s).match(p.r);if(!m)continue;const v=m.slice(1).map(x=>vai(x,l));let k=0;const t=p.c[cols.indexOf(l)+1].replace(/\{(?:(\d):([^}]+))?\}/g,(_,d,f)=>f?plural(+m[+d+1],f):v[k++]);return baixa(s,t,l)+(fim?l==='zh'?'。':'.':'')}return null};
 const vai=(s,l)=>{if(!/[a-zà-ú]/i.test(s))return s;return exato(s,l)??(/[.?!] /.test(s)?parte(s,l,'. ',l==='zh'?'。':'. '):null)??molde(s,l,true)??parte(s,l,'; ',l==='zh'?'；':'; ')??(/ \(.+\)$/.test(s)?molde(s,l,false):null)??parte(s,l,', ',l==='zh'?'，':', ')??molde(s,l,false)??(globalThis.FALTA?.add(s),s)};
 return(s,l)=>{if(!l||l==='pt'||!s)return s;const k=l+s;if(k in mem)return mem[k];const[,a,b,c]=s.match(/^([\s.,;:]*)([\s\S]*?)([\s,]*)$/);let r=b[0]==='('&&b.endsWith(')')?'('+vai(b.slice(1,-1),l)+')':vai(b,l);const pz=x=>l==='zh'?x.replace(/\. ?/,'。').replace(/, ?/,'，'):x;return mem[k]=pz(a)+r+pz(c)}})();
// Traduz o que está na tela e guarda o original, para trocar de idioma sem recarregar. data-u marca texto escrito por alguém.
const ORI=new WeakMap(),ATS=['aria-label','placeholder','alt'];let LING='pt';
function verte(raiz){if(raiz.nodeType===3){const p=raiz.parentElement;if(!p||p.closest('[data-u],textarea,script,style'))return;const o=ORI.get(raiz)??raiz.nodeValue;ORI.set(raiz,o);const t=trad(o,LING);if(t!==raiz.nodeValue)raiz.nodeValue=t;return}
 if(raiz.nodeType!==1||raiz.closest('[data-u],script,style'))return;const w=document.createTreeWalker(raiz,NodeFilter.SHOW_TEXT);let n;while(n=w.nextNode())verte(n);
 for(const e of[raiz,...raiz.querySelectorAll('[aria-label],[placeholder],[alt]')]){if(e.closest('[data-u]'))continue;const g=ORI.get(e)||{};for(const a of ATS)if(e.hasAttribute(a)){g[a]??=e.getAttribute(a);const t=trad(g[a],LING);if(t!==e.getAttribute(a))e.setAttribute(a,t)}ORI.set(e,g)}}
function idioma(l){LING=IDI[l]?l:'pt';document.documentElement.lang=IDI[LING][0];verte(document.body)}
new MutationObserver(L=>{if(LING!=='pt')for(const m of L)for(const n of m.addedNodes)if(n.isConnected)verte(n)}).observe(document.body,{childList:true,subtree:true});
const idiomaDoNavegador=()=>{for(const x of navigator.languages||[navigator.language||'']){const l=x.slice(0,2).toLowerCase();if(IDI[l])return l}return'pt'};
// Leitura por palavras em outros idiomas: troca os termos conhecidos pelos portugueses antes de procurar
const TER=[['sem','sin,senza,ohne,kein\\p{L}*,без,не хо\\p{L}+,不要,不想,不,无'],['até','hasta,fino a,bis( zu)?,до,最多,以内'],['dias','d[ií]as,giorn[oi],tage?n?,д(ень|ня|ней),天'],['noites','noches?,nott[ei],n[aä]chte?,ноч\\p{L}+,晚'],['pessoas','personas,persone,personen,leute,человека?,люд\\p{L}+,个人,人'],['amigos','amici,freunde?n?,друз\\p{L}+,друг\\p{L}*,朋友'],['casal','pareja,coppia,paar,пар[аыеу],вдвоем,вдвоём,情侣,夫妻'],['familia','famigli\\p{L}+,familie,семь\\p{L}+,家庭,家人'],['sozinho','sol[oa],allein,один,одна,一个人'],['mil','mila,tausend,тысяч\\p{L}*,тыс,千'],
['por do sol','atardecer,puesta de sol,tramonto,sonnenuntergang\\p{L}*,закат\\p{L}*,日落'],['barco','barca,boot\\p{L}*,лодк\\p{L}+,船'],['pesca','pescar,pescare,angeln,fischen,рыбал\\p{L}+,рыбач\\p{L}+,钓鱼'],['jantar','cena,cenar,abendessen,ужин\\p{L}*,晚餐'],['silencio','silenzio,tranquil\\p{L}+,ruh\\p{L}+,stille,тишин\\p{L}+,споко\\p{L}+,安静'],['cavalo','caballos?,cavall[oi],pferd\\p{L}*,reiten,лошад\\p{L}+,верхом,骑马'],['helicoptero','helic[oó]ptero,elicottero,hubschrauber\\p{L}*,вертол\\p{L}+,直升机'],['trilha','senderos?,senderismo,sentier[oi],trekking,wander\\p{L}+,поход\\p{L}*,троп\\p{L}+,徒步'],['praia','playas?,spiaggi\\p{L}*,strand\\p{L}*,пляж\\p{L}*,沙滩'],['festa','fiestas?,feiern,party,праздн\\p{L}+,派对'],['musica','música,musik,музык\\p{L}+,音乐'],['historia','storia,geschichte\\p{L}*,истори\\p{L}+,历史'],['cultura','kultur\\p{L}*,культур\\p{L}+,文化'],['feira','feria,mercado,mercat\\p{L}+,fiera,markt,ярмарк\\p{L}+,рын\\p{L}+,集市'],['aves','p[aá]jaros?,uccelli,v[oö]gel,птиц\\p{L}*,鸟'],['boto','delf[ií]n\\p{L}*,delphin\\p{L}*,дельфин\\p{L}*,淡水海豚,江豚,河豚,海豚'],['jet','moto de agua,moto d.acqua,jetski,гидроцикл\\p{L}*,水上摩托'],['caiaque','kayak,kajak,каяк\\p{L}*,皮划艇'],['aguas quentes','termas,termal\\p{L}*,terme,therm\\p{L}+,термал\\p{L}+,温泉'],['aventura','avventur\\p{L}+,abenteuer\\p{L}*,приключен\\p{L}+,探险,冒险'],['cozinhar','cocinar,cucinare,kochen,готовить,烹饪'],['descansar','riposar\\p{L}*,rilassar\\p{L}*,erhol\\p{L}+,entspann\\p{L}+,отдых\\p{L}*,休息,放松'],
['cadeira de rodas','silla de ruedas,sedia a rotelle,rollstuhl\\p{L}*,коляск\\p{L}+,轮椅'],['vegetariano','vegetarisch\\p{L}*,вегетариан\\p{L}+,素食'],['vegano','vegan\\p{L}*,веган\\p{L}*,纯素'],['lactose','lactosa,lattosio,laktose\\p{L}*,лактоз\\p{L}+,乳糖'],['gluten','glutine,gluten\\p{L}*,глютен\\p{L}*,麸质'],['crianca pequena','bebé,niñ[oa]s? pequeñ\\p{L}+,bambin[oi] piccol[oi],kleinkind\\p{L}*,малыш\\p{L}*,幼儿'],['idosos','mayores,anzian[oi],senioren,пожил\\p{L}+,老人'],['alergia','allergi\\p{L}+,аллерги\\p{L}+,过敏'],['amendoim','man[ií],cacahuetes?,arachidi,erdn[uü]ss\\p{L}*,арахис\\p{L}*,花生'],['leite','leche,latte,milch,молок\\p{L}+,牛奶'],['ovo','huevos?,uov[ao],eier?,яйц\\p{L}+,鸡蛋']];
const MTER=['enero,gennaio,januar,январ\\p{L}+','febrero,febbraio,februar,феврал\\p{L}+','marzo,märz,март\\p{L}*','aprile?,апрел\\p{L}+','mayo,maggio,mai,ма[йяе]','junio,giugno,juni,июн\\p{L}+','julio,luglio,juli,июл\\p{L}+','agosto,august,август\\p{L}*','septiembre,settembre,september,сентябр\\p{L}+','octubre,ottobre,oktober,октябр\\p{L}+','noviembre,novembre,november,ноябр\\p{L}+','diciembre,dicembre,dezember,декабр\\p{L}+'];
function paraPt(t,l){if(l==='pt')return t;let s=' '+t.toLowerCase().replace(/(\d)[\s\u00a0](?=\d{3}\b)/g,'$1')+' ';const troca=(a,L)=>{for(const w of L.split(',').sort((x,y)=>y.length-x.length)){const zh=/[\u4e00-\u9fff]/.test(w);s=s.replace(new RegExp(zh?w:`(?<![\\p{L}])(?:${w})(?![\\p{L}])`,'gu'),` ${a} `)}};
 s=s.replace(/(\d+)\s*月/g,(_,m)=>` em ${ME[+m]||''} `);MTER.forEach((L,i)=>troca('em '+ME[i+1],L));for(const[a,L]of TER)troca(a,L);return s.replace(/(\d)\s*个/g,'$1 ').replace(/[，。、；]/g,', ').replace(/\s+/g,' ')}
