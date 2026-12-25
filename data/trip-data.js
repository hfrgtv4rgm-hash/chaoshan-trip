/* =====================================================================
   汕頭・南澳・潮州・揭陽 行程數據（同 Hokkaido 版一樣：資料同畫面分開）
   ---------------------------------------------------------------------
   核實狀態 v:  'ok'  = 已核實（有來源）
               'est' = 估算（冇公開實價／按經驗推算）
               'na'  = 未公佈／未能核實
   座標：WGS-84（OpenStreetMap / Nominatim / Overpass 查證），同 OSM 底圖一致。
   車程：OSRM（router.project-osrm.org）實際道路計算；
         osrm = 自由車流分鐘數；est = 實際預估（×約1.35 + 泊車／市區緩衝）。
   資料搜集日期：2026-11-24
   ===================================================================== */

window.TRIP = {
  meta: {
    title: '汕頭 · 南澳島 · 潮州 · 揭陽',
    subtitle: '潮汕四日高鐵之旅',
    dates: '2026年12月24日（四）– 27日（日）',
    startDate: '2026-12-23',
    endDate: '2026-12-27',
    defaultTravellers: 6,
    dataVersion: 11,        // 改咗預設值就加 1，會重設瀏覽器內舊嘅人數／預算
    fxHKDperCNY: 1.09,      // ≈ 匯率，可喺「預算」頁修改
    researchedOn: '2026-11-24',
    storagePrefix: 'stc:'   // localStorage 前綴，避免同 Hokkaido 版互相覆蓋
  },

  /* -------------------------------------------------------------------
     地點（全部座標已查證；approx:true = 約略位置，誤差約 100–300 m）
     ------------------------------------------------------------------- */
  places: {
    /* 車站 */
    xjk: { type:'station', zh:'香港西九龙站', en:'Hong Kong West Kowloon Station', lat:22.3040, lng:114.1658, area:'香港',
      desc:'廣深港高鐵香港段總站。內地口岸區設於站內（一地兩檢），出入境手續喺西九龍站一次過完成。',
      tips:'建議開車前最少 45 分鐘到站（過關 + 安檢）。網上購票截止為開車前 30 分鐘。', v:'ok',
      src:[['港鐵高速鐵路','https://www.highspeed.mtr.com.hk/']] },
    stStation: { type:'station', zh:'汕头站', en:'Shantou Railway Station', lat:23.37469, lng:116.75243, area:'汕頭 龍湖區',
      desc:'汕頭主要高鐵站（廣汕高鐵、汕汕高鐵），有直達香港西九龍嘅列車。', photo:'stStation',
      tips:'出站有的士及網約車上落客區；到龍眼南路全季酒店約 7 km。', v:'ok' },
    chaoshan: { type:'station', zh:'潮汕站', en:'Chaoshan Railway Station', lat:23.54240, lng:116.58283, area:'潮州 潮安區',
      desc:'粵東最大高鐵樞紐，位於潮州、汕頭、揭陽三市中間。每日 6 班直達香港西九龍（12306 查證）。', photo:'chaoshan',
      tips:'回程建議喺呢度上車：揭陽市區（揭陽樓一帶）過嚟約 26 km、車程約 30–40 分鐘。', v:'ok' },
    jieyangnan: { type:'station', zh:'揭阳南站', en:'Jieyang South Railway Station', lat:23.57307, lng:116.36522, area:'揭陽 榕城區',
      desc:'離揭陽市區最近嘅高鐵站，但 12306 查詢顯示<b>冇直達香港西九龍嘅列車</b>（揭陽市只有惠來站 G6391 一班，惠來距市區約 60 km）。', photo:'jieyangnan',
      tips:'唔建議用作回港車站，除非轉車。', v:'ok' },

    szNorth: { type:'station', zh:'深圳北站', en:'Shenzhen North Railway Station', lat:22.61204, lng:114.02395, area:'深圳 龍華區',
      desc:'回程 D663 終點站。轉深圳地鐵 4 號線（往福田口岸方向）返香港。', tips:'跟「地鐵」指示行，唔使出站；4 號線去福田口岸約 25 分鐘（本地寶）。', v:'ok' },
    futian: { type:'station', zh:'福田口岸', en:'Futian Port (Lok Ma Chau Spur Line)', lat:22.51794, lng:114.06273, area:'深圳 福田區',
      desc:'地鐵站同口岸相連，過關後就係港鐵落馬洲站（東鐵綫）。', tips:'口岸開放約 06:30–22:30（本地寶）；週日晚返港人多，預留 30–45 分鐘過關。', hours:'約 06:30–22:30', v:'ok' },

    /* Day 1 */
    hotelQJ: { type:'hotel', zh:'全季酒店(汕头龙眼南路万象城店)', en:'JI Hotel Shantou Longyan South Road MixC', lat:23.37094, lng:116.70587, area:'汕頭 金平區 龍眼路 102 號 1 座',
      desc:'2025 年開業，攜程 4.8 分（412 條點評），設免費停車場、自助早餐、洗衣房、健身室、免費行李寄存。', photo:null,
      tips:'步行約 850 m（約 10 分鐘）就到龍眼南路美食街。Day 2 朝早退房後搭滴滴去租車門店取車。', v:'ok',
      src:[['攜程','https://m.ctrip.com/html5/hotel/hoteldetail/131825137.html']] },
    hotelNA: { type:'hotel', zh:'雅斯特国际酒店(汕头南澳岛店)', en:"Yaste International Hotel Nan'ao Island", lat:23.41023, lng:117.03227, area:'南澳縣 後宅鎮 隆雲路 印象悅景花園 A3 棟',
      desc:'2026 年開業，攜程 4.5 分（58 條點評），有海景房、觀景露台、自助早餐、親子房。', photo:null,
      tips:'喺南澳縣城後宅鎮，附近有食肆。攜程設施列表冇寫泊車，入住前請向酒店確認停車位。', v:'ok',
      src:[['攜程','https://m.ctrip.com/html5/hotel/hoteldetail/135797548.html']] },
    chaoji: { type:'food', zh:'潮济堂咖啡馆（华银国际大厦店）', en:'Chaojitang Café (Huayin International Building)', lat:23.36395, lng:116.71441, area:'汕頭 龍湖區 長平路 華銀國際大廈 122 號鋪', photo:null, approx:true,
      desc:'中藥舖風格復古咖啡館，有手沖咖啡、Wi-Fi、可充電。',
      tips:'地圖標記係華銀國際大廈位置（OSM），舖位座標未核實。', hours:'08:00–23:00（小紅書）', v:'est' },
    taili: { type:'sight', nav:'walk', zh:'泰黎里·泰式按摩SPA', en:'Tailili Thai Massage SPA', lat:23.5555, lng:116.3846, area:'揭陽 東升街道蓮花居委（國源路／興社路一帶）', photo:null, approx:true,
      desc:'Day 3 晚已預約嘅泰式按摩店。', tips:'座標係按點評地圖截圖相對亞朵位置估算，導航請搜「泰黎里 泰式按摩SPA」。', v:'est' },
    hongji: { type:'food', zh:'洪记茶点王（珠江路店）', en:'Hongji Dim Sum (Zhujiang Road)', lat:23.38006, lng:116.73386, area:'汕頭 龍湖區 珠江路 3 號（珠江路美食街）', photo:null, approx:true,
      desc:'珠江路美食街嘅潮式茶點舖，你提供嘅資料：營業 07:00–凌晨 02:30。',
      tips:'地圖標記係珠江路大約位置（門牌座標未核實），導航請搜「洪记茶点王 珠江路店」。', hours:'07:00–02:30（你提供）', v:'est' },
    longyan: { type:'food', zh:'龙眼南路美食街', en:'Longyan South Road Food Street', lat:23.3633, lng:116.7062, area:'汕頭 金平區 龍眼南路', photo:'longyan',
      desc:'汕頭本地人夜宵熱點，一條街集中咗粿條、牛肉丸、生醃、砂鍋粥、甜湯等潮汕小食。',
      tips:'晚上先最熱鬧；人氣店要排隊，可分散試多間。具體每間營業時間以店舖／大眾點評為準。', hours:'晚市至夜宵（各店不同，未逐一核實）', v:'est' },

    /* Day 2 南澳 */
    nanaoBridge: { type:'sight', zh:'南澳大桥', en:"Nan'ao Bridge", lat:23.43745, lng:116.90030, area:'汕頭 澄海 ↔ 南澳 長山尾', photo:'nanaoBridge',
      desc:'連接汕頭澄海萊蕪同南澳島長山尾嘅跨海大橋（國道 G539），全長約 11 km，係南澳島唯一陸路通道。',
      tips:'過橋要收費（2015 年公佈小客車 ¥48／次，現行收費未能核實）。橋上唔准停車，影橋景要去長山尾燈塔。', ticket:'過橋費約 ¥48／車次（2015 年資料）', v:'est',
      src:[['汕頭市政府（2015）','https://english.shantou.gov.cn/english/news/content/post_799776.html']] },
    zongbing: { type:'sight', zh:'总兵府', en:"Nan'ao General's Mansion", lat:23.45449, lng:117.09706, area:'南澳 深澳鎮', photo:'zongbing',
      desc:'明清兩代南澳鎮總兵駐地，號稱全國唯一海島總兵府，見證閩粵海防歷史，府前有鄭成功像。',
      tips:'規模唔大，約 30–45 分鐘睇完。', hours:'08:00–17:30（旅遊平台資料）', ticket:'團購約 ¥7 起（以現場為準）', time:'45 分鐘', v:'est',
      src:[['攜程攻略','https://gs.ctrip.com/html5/you/sight/215/1714961.html']] },
    tropicSquare: { type:'sight', zh:'北回归线广场', en:'Tropic of Cancer Square', lat:23.44426, lng:117.13175, area:'南澳 青澳灣', photo:'gate',
      desc:'青澳灣旁嘅北回歸線廣場，同「自然之門」標誌塔喺同一個園區。',
      tips:'<b>同下一站「自然之門」係同一地點</b>，一齊行即可，唔使再開車。', time:'45 分鐘（連自然之門）', v:'ok' },
    gate: { type:'sight', zh:'南澳北回归线标志·自然之门', en:"Nan'ao Tropic of Cancer Landmark – Gate of Nature", lat:23.44395, lng:117.13218, area:'南澳 青澳灣', photo:'gate',
      desc:'南澳北回歸線標誌塔，造型係一道「門」，夏至正午太陽直射時塔下無影。',
      tips:'廣場向海，影相最好係上午順光。', time:'45 分鐘', ticket:'未能核實（部分攻略稱免費）', v:'ok' },
    qingao: { type:'sight', zh:'青澳湾', en:"Qing'ao Bay", lat:23.43809, lng:117.13569, area:'南澳 青澳', photo:'qingao',
      desc:'南澳島最出名嘅沙灘，弧形海灣、沙質幼細、水清，被稱為「廣東最美海灣」之一。',
      tips:'12 月海風大、水凍，以散步影相為主。沙灘有海鮮大排檔可解決早午餐。', time:'1 小時', ticket:'免費（攜程）', v:'ok',
      src:[['攜程','https://gs.ctrip.com/html5/you/sight/chaoshandistrict2025172/17810.html']] },
    songjing: { type:'sight', zh:'南澳岛宋井', en:"Nan'ao Song Well", lat:23.39888, lng:117.10223, area:'南澳 雲澳鎮',
      desc:'相傳南宋末年宋帝南逃時士兵所掘嘅古井，位於海灘邊，潮漲時會被海水淹沒，潮退先見到，井水依然清甜。',
      tips:'睇唔睇到井口視乎潮汐，出發前可查當日潮汐表。', time:'30 分鐘', ticket:'未能核實', v:'est' },
    yunao: { type:'sight', zh:'云澳渔乡风情小镇', en:"Yun'ao Fishing Village", lat:23.40871, lng:117.09966, area:'南澳 雲澳鎮',
      desc:'南澳島南岸漁港小鎮，漁船、漁村街景、海鮮檔集中，適合食午餐。',
      tips:'海鮮按斤計，落單前問清價錢及做法。', time:'1 小時 10 分（連午餐）', v:'est' },
    qianao: { type:'sight', zh:'钱澳湾灯塔', en:"Qian'ao Bay Lighthouse", lat:23.41928, lng:116.99545, area:'南澳 後宅鎮 環島公路旁', photo:'qianao',
      desc:'南澳環島公路南段嘅白色燈塔，背山面海，環島公路景觀段之一。',
      tips:'路邊停車要小心來往車輛。', time:'30 分鐘', ticket:'免費（戶外）', v:'ok' },
    hhsLine: { type:'sight', zh:'黄花山北回归线网红打卡线', en:'Huanghuashan Tropic of Cancer Photo Line', lat:23.43737, lng:116.96512, area:'南澳 黃花山公路', approx:true,
      desc:'黃花山公路上北回歸線經過嘅位置，路面畫有標誌線，係社交平台熱門打卡點。',
      tips:'位置按 OSM 黃花山公路同北回歸線（約北緯 23.436°）交點推算，誤差約 200 m。馬路中間影相注意安全。', time:'30 分鐘', v:'est' },
    csw: { type:'sight', zh:'长山尾灯塔', en:'Changshanwei Lighthouse', lat:23.43433, lng:116.94151, area:'南澳 長山尾', photo:'csw',
      desc:'最近南澳大橋嘅燈塔，紅白塔身同大橋同框，係影南澳大橋最佳位置。',
      tips:'12 月下旬日落約 17:30–17:35（按座標計算），黃昏前到最靚。', hours:'全日開放', ticket:'免費', time:'1 小時', v:'ok',
      src:[['南航旅遊攻略','https://www.csair.com/h5/cn/tourism_strategy/guonei_lvyougonglve/Shantou/1bf6mplqbovm8.shtml']] },
    oldtown: { type:'sight', zh:'汕头老城', en:'Shantou Old Town', lat:23.35528, lng:116.66989, area:'汕頭 金平區（開埠區）', photo:'oldtown',
      desc:'1860 年開埠後形成嘅騎樓老城，有汕頭開埠文化陳列館、郵政總局大樓、老媽宮等，近年活化，有不少咖啡店及文創小店。',
      tips:'以步行為主，騎樓街巷窄，叫車喺小公園或外馬路上落。', time:'1.5–2 小時', ticket:'街區免費；個別展館另計', v:'ok' },
    smallpark: { type:'sight', zh:'汕头小公园', en:'Shantou Small Park', lat:23.35785, lng:116.66945, area:'汕頭 金平區', photo:'smallpark',
      desc:'老城核心，中山紀念亭為中心向外放射嘅騎樓街區，晚上有燈光，係汕頭最具代表性嘅街景。',
      tips:'附近老媽宮粽球、福合埕牛肉丸等老字號可順路試。', time:'1 小時', ticket:'免費', v:'ok' },
    laomagong: { type:'food', zh:'老妈宫粽球', en:'Laomagong Zongqiu (rice dumplings)', lat:23.35752, lng:116.67074, area:'汕頭 小公園 老媽宮旁',
      desc:'汕頭老字號粽球店，鹹甜雙拼粽球。', tips:'遊記稱約 ¥12 一隻（未核實現價）。', cost:'約 ¥12／隻（遊記資料）', v:'est' },

    /* Day 3 */
    longquan: { type:'sight', zh:'龙泉岩寺庙群', en:'Longquan Yan Temple Complex', lat:23.40964, lng:116.64151, area:'汕頭 金平區 慈園路（汕頭大學附近）',
      desc:'由天然石洞同人工寺院組成嘅寺廟群。<b>注意：龍泉岩喺汕頭（金平區），唔係潮州</b>，剛好喺汕頭往潮州嘅路上，放喺 Day 3 第一站最順路。',
      tips:'09:00 開門，早啲出發可避開人流。', hours:'09:00–17:00（攜程）', ticket:'未能核實', time:'45 分鐘', v:'est',
      src:[['攜程','https://gs.ctrip.com/html5/you/sight/215/1646811.html']] },
    qinglong: { type:'sight', zh:'青龙古庙', en:'Qinglong Ancient Temple', lat:23.65404, lng:116.64088, area:'潮州 湘橋區 西新街道（古城南面）',
      desc:'潮州香火最旺嘅古廟之一，供奉安濟聖王，潮州人「營老爺」民俗嘅重要廟宇。',
      tips:'位於古城南面，由汕頭入潮州時先到，<b>建議調到潮州第一站</b>，避免之後走回頭路。', time:'30 分鐘', ticket:'未能核實', v:'est' },
    hanwengong: { type:'sight', zh:'韩文公祠', en:'Han Wen Gong Temple', lat:23.66652, lng:116.65570, area:'潮州 湘橋區 韓江東岸', photo:'hanwengong',
      desc:'紀念唐代韓愈（韓文公）嘅祠堂，依山而建，係現存最早紀念韓愈嘅祠廟。',
      tips:'<b>免費但要提前預約</b>（旅遊平台資料）。同廣濟橋東岸橋頭只隔約 300 m，參觀後步行過去。', hours:'08:30 開門（旅遊平台資料）', ticket:'免費，需預約', time:'45 分鐘', v:'est',
      src:[['攜程','https://gs.ctrip.com/html5/you/sight/467.html']] },
    guangji: { type:'sight', zh:'广济桥', en:'Guangji Bridge', lat:23.66502, lng:116.65201, area:'潮州 韓江', photo:'guangji',
      desc:'中國四大古橋之一，「十八梭船廿四洲」，梁橋與浮橋結合，中段浮橋可開合。',
      tips:'由東岸（韓文公祠一邊）行過橋，直接入廣濟門 → 牌坊街，唔使再坐車。去哪兒顯示北閣佛燈維修中。', hours:'約 10:00–17:30（17:00 停止入場，旅遊平台資料）', ticket:'¥20 起（攜程／去哪兒）', time:'1 小時', v:'est',
      src:[['去哪兒','https://touch.piao.qunar.com/touch/detail.htm?id=9591'],['攜程','https://gs.ctrip.com/html5/you/sight/467.html']] },
    paifang: { type:'sight', zh:'牌坊街', en:'Paifang Street (Memorial Archway Street)', lat:23.66445, lng:116.64526, area:'潮州 太平路', photo:'paifang',
      desc:'太平路上重建嘅 23 座石牌坊，兩旁騎樓，集中潮州小食、手信、工夫茶店。',
      tips:'午餐就喺呢度解決：鴨母捻、春餅、牛肉粿條等。', ticket:'免費', time:'1 小時 10 分（連午餐）', v:'ok' },
    kaiyuan: { type:'sight', zh:'开元寺', en:'Kaiyuan Temple, Chaozhou', lat:23.66600, lng:116.64469, area:'潮州 太平路', photo:'kaiyuan',
      desc:'始建於唐開元年間，粵東第一古剎，保存唐宋元明清各代文物。',
      tips:'寺內請保持安靜，部分殿堂唔准影相。', hours:'07:00 開門（旅遊平台資料）', ticket:'免費（旅遊平台資料）', time:'50 分鐘', v:'est' },
    gucheng: { type:'sight', zh:'潮州古城', en:'Chaozhou Ancient City', lat:23.66650, lng:116.64250, area:'潮州 湘橋區', photo:'gucheng', approx:true,
      desc:'保存完整嘅明清古城格局，甲第巷、義興甲巷等「百巷千街」有大量潮式民居、祠堂。',
      tips:'標記為古城中心大約位置；建議由開元寺向西北行入甲第巷，再行到西湖。', ticket:'免費', time:'1 小時 20 分', v:'ok' },
    westlake: { type:'sight', zh:'潮州西湖', en:'Chaozhou West Lake', lat:23.67352, lng:116.63768, area:'潮州 湘橋區', photo:'westlake',
      desc:'古城西北面嘅湖光山色公園，葫蘆山摩崖石刻、涵碧樓。',
      tips:'黃昏散步，之後由呢度出發去揭陽（約 31 km）。', ticket:'免費（公園）', time:'50 分鐘', v:'ok' },
    hotelJY: { type:'hotel', zh:'揭阳榕城揭阳楼亚朵酒店', en:'Atour Hotel Jieyang Tower Rongcheng', lat:23.5586, lng:116.3860, area:'揭陽 榕城區 臨江北路與才華路交叉口西 40 m',
      desc:'攜程評分 4.8（2,961 條點評），揭陽高檔酒店榜第 1。住客高頻提及前台服務、早餐豐富、房間大。',
      tips:'距揭陽南站約 3.7 km、潮汕站約 26 km、進賢門約 5.8 km。', v:'ok',
      src:[['攜程','https://m.ctrip.com/html5/hotel/hoteldetail/118949121.html']] },

    nanjiao: { type:'food', zh:'南较路（阿彬牛肉火锅总店一带）', en:'Nanjiao Road, Chaozhou (beef hotpot)', lat:23.6550, lng:116.6350, area:'潮州 湘橋區 南較路（古城西南約 2 km，去揭陽順路）', photo:null, approx:true,
      desc:'潮州市區食街，唔喺景區：阿彬牛肉火鍋總店、陸記牛肉火鍋都喺呢條路。', v:'est' },

    /* Day 4 */
    jygucheng: { type:'sight', zh:'揭阳古城', en:'Jieyang Ancient City', lat:23.5390, lng:116.3500, area:'揭陽 榕城區 進賢門一帶', approx:true, photo:'xuegong',
      desc:'以學宮、進賢門、城隍廟為核心嘅舊城區，騎樓街同古巷。',
      tips:'三個景點相距唔夠 300 m，全程步行。', ticket:'免費', time:'45 分鐘', v:'est' },
    xuegong: { type:'sight', zh:'揭阳学宫', en:'Jieyang Confucian Academy (Xuegong)', lat:23.53846, lng:116.35137, area:'揭陽 榕城區 韓祠路', photo:'xuegong',
      desc:'廣東現存規模最大、保存最完整嘅孔廟（學宮）建築群之一，始建於南宋。',
      tips:'<b>中午有午休</b>：據遊記約 09:00–11:30／14:30–17:30，週一閉館 → 一定要上午 11:30 前入場。', hours:'週二至日 09:00–11:30、14:30–17:30（遊記資料，未經官方核實）', ticket:'免費', time:'1 小時', v:'est',
      src:[['去哪兒','https://touch.travel.qunar.com/poi/705605']] },
    jinxian: { type:'sight', zh:'进贤门城楼', en:'Jinxian Gate Tower', lat:23.53739, lng:116.35304, area:'揭陽 榕城區 進賢門', photo:'jinxian',
      desc:'揭陽古城門樓，明代始建，係揭陽嘅城市標誌之一。',
      tips:'同學宮步行 3 分鐘。', ticket:'免費', time:'30 分鐘', v:'ok' }
  },

  /* -------------------------------------------------------------------
     出發安排（2026-11-24 更新）：一定要 12/24 出發，可以早 1 小時
     → 改搭 G6578 18:07 西九龍 → 汕頭 21:03；Day 2 刪減景點
     ------------------------------------------------------------------- */
  departure: {
    chosen: { no:'G6578', dep:'18:07', arr:'21:03', price:223 },
    why: '你要 12/24 先出發、可以早 1 小時：<b>G6578 18:07 → 汕頭 21:03</b> 比原本 19:20 班車早 1 小時到，仲平 ¥103（二等 ¥223 vs ¥326）。21:30 入住後仍有時間去龍眼南路食夜宵。',
    options: [
      { no:'G6578', time:'18:07 → 21:03（汕頭）', price:'¥223', verdict:'✅ 採用', note:'早 1 小時，最平，直達汕頭站（中途停潮汕站 20:36）。' },
      { no:'G6398', time:'19:20 → 22:03（汕頭）', price:'¥326', verdict:'後備', note:'如果 18:07 趕唔切／賣晒，改搭呢班；夜宵會推到 23:00 後。' },
      { no:'G926', time:'18:37 → 20:58（潮汕）', price:'¥266', verdict:'唔建議', note:'到潮汕站，再搭車約 45 km 入汕頭市區，實際比 G6578 更遲到酒店。' }
    ],
    cuts: {
      title: '鬆動版刪減咗咩？',
      body: '每日都減少景點同車程，留時間玩密室、按摩、食糖水、牛肉火鍋。已刪減：',
      removed: [
        { place:'hhsLine', why:'只係公路上一條打卡線，影完就走，唔值得專登停。' },
        { place:'yunao', why:'環島要多兜一大段路；海鮮喺後宅食一樣得。' },
        { place:'zongbing', why:'喺深澳鎮，要額外兜路，而且 17:30 收門要趕。' },
        { place:'longquan', why:'喺汕頭市區另一邊，南澳去潮州要專登兜路，來回多約 1 小時車。' },
        { place:'qinglong', why:'規模細，同開元寺性質重複。' },
        { place:'hanwengong', why:'改去隱香堂文化藝術坊做手工 DIY；仲可以由南澳直接揸去西湖泊車，唔使過江兜。' },
        { place:'songjing', why:'睇唔睇到井口要靠潮退（之前已刪）。' },
        { place:'qianao', why:'同長山尾燈塔重複（之前已刪）。' },
        { place:'qingao', why:'12/25 取消沙灘：只停隔籬嘅北回歸線廣場影相，留時間去潮州食多一餐早餐。' }
      ],
      merged: '北回歸線廣場同自然之門係同一個園區，合併為一站；長山尾燈塔改喺 Day 2 過島時睇日落；Day 3 朝早只停北回歸線廣場影相，青澳灣沙灘 12/25 取消（改為潮州食多餐早餐）。',
      result: 'Day 2 行車由約 102 km 減到約 86 km，約 17:55 入住；Day 3 08:15 出發，北回歸線影相後去潮州食多一餐早餐，潮州成日步行；新增 🎭 密室逃脫（汕頭）、💆 沖腳按摩（揭陽）、🍧 糖水、滷鵝、牛肉火鍋。',
      optional: '如果 Day 2 下晝仲有精神：雲澳喺青澳去酒店方向附近，可以順路兜一兜；潮州西湖就喺停車場旁邊，取車前可行一個圈。'
    }
  },

  days: {
    B1: { n:1, date:'2026-12-24', label:'12/24（四）', color:'#d68c45', area:'香港 → 汕頭',
      title:'Day 1 · 香港 → 汕頭，龍眼南路夜宵', summary:'18:07 由西九龍出發，21:03 到汕頭。入住龍眼南路全季酒店，行 10 分鐘去龍眼南路食夜宵。',
      items:[
        { time:'17:15–18:07', dur:'約 50 分鐘', type:'free', place:'xjk', title:'香港西九龍站 — 過關、候車', note:'開車前最少 45 分鐘到站（17:20 前）。' },
        { time:'18:07–21:03', dur:'2 小時 56 分', type:'rail', title:'G6578　香港西九龍 → 汕頭', note:'二等座 ¥223 ／一等座 ¥357（12306，2026-11-24 查證）。中途停潮汕站 20:36，<b>唔好喺潮汕落車</b>。車票 12/10 開售。後備：G6398 19:20 → 22:03。', cost:{amt:223, per:'person', cat:'rail'}, link:'#trains' },
        { time:'21:03–21:30', type:'drive', from:'stStation', to:'hotelQJ', km:7.0, osrm:8, est:15, note:'6 人 + 行李：叫兩架滴滴（或一架「6 座」+ 一架普通車）；未取車' },
        { time:'21:30–21:50', type:'hotel', place:'hotelQJ', title:'入住 全季酒店（汕頭龍眼南路萬象城店）', note:'<b>3 間已訂（高德，兩張訂單）</b>：① 高級大床房 1 間，<b>唔包早餐</b>（12/23 23:00 前免費取消）；② 商務大床房 2 間，有窗，<b>每間包 2 份早餐</b>（<b>12/22 18:00 前免費取消</b>）。15:00 後入住，12/25 12:00 前退房；前台報入住人姓名即可。', cost:{amt:350, per:'room', cat:'hotel', est:true} },
        { time:'21:50–22:00', type:'walk', title:'步行約 850 m 去龍眼南路美食街' },
        { time:'22:00–23:30', dur:'約 1.5 小時', type:'sight', place:'longyan', title:'龍眼南路美食街 — 夜宵', note:'點評必吃榜就喺附近，6 個人可以分兩三間試。營業時間出發前喺點評睇。', picks:[
            { n:'拜蟹咖chill', d:'生醃膏蟹、砂鍋粥 · 飛廈竹園 4 座 108 號（紅番天美食正對面巷子）· 點評 4.6 · ¥91／人', kw:'拜蟹咖chill', c:'汕头', dp:207, ok:true, url:'https://m.dianping.com/shopinfo/H9aIxzyPMWMZrjXd' },
            { n:'豪弟官塘（長平店）', d:'干貝蝦砂鍋粥、魚生 · 點評 4.4 · ¥89／人', kw:'豪弟官塘 长平店', c:'汕头', dp:207, ok:true },
            { n:'雄記牛肉（梅園店）', d:'濕炒牛肉粿條 · 點評 4.4 · ¥25／人', kw:'雄记牛肉 梅园店', c:'汕头', dp:207, ok:true },
            { n:'海記豬血湯（龍眼園店）', d:'豬雜豬血湯 · 連續 6 年上榜 · ¥25／人', kw:'海记猪血汤', c:'汕头', dp:207, ok:true },
            { n:'小吳腸粉', d:'腸粉 · 連續 9 年上榜 · ¥15／人', kw:'小吴肠粉', c:'汕头', dp:207, ok:true }
          ], cost:{amt:80, per:'person', cat:'food', est:true} },
        { time:'23:30–23:40', type:'walk', title:'步行返酒店' }
      ],
      route:['stStation','hotelQJ','longyan','hotelQJ'] },

    B2: { n:2, date:'2026-12-25', label:'12/25（五）', color:'#3e6e8e', area:'汕頭 → 南澳島',
      title:'Day 2 · 門店取車 → 珠江路洪記早茶 → 汕頭老城 → 阿弟滷鵝 → 15:00 密室（已訂）→ 長山尾日落，住南澳', summary:'司機 07:20 先搭滴滴去馬達租車門店 08:00 取車，揸返酒店接人上行李。上午先去珠江路洪記茶點王食早茶，再去汕頭老城行一個鐘，午餐丹霞阿弟滷鵝 + 如如糯米，15:00–16:30 玩大師時刻密室「鄭先生—細節推理」（<b>已訂</b>），之後過南澳喺長山尾燈塔睇日落，約 17:55 入住。',
      note:'<b>✂ 鬆動版：</b>刪咗黃花山打卡線、雲澳、總兵府（南澳環島兜一圈要約 100 km，三個點都係「順路影相」級數）。長山尾燈塔喺今日傍晚睇日落；Day 3 朝早只停北回歸線廣場，唔落青澳灣沙灘。<br><b>🎭 密室（已訂）：</b>大師時刻·TIMING「鄭先生—細節推理」12/25 15:00–16:30，6 人拼場已滿。<b>14:45 前到</b>，憑手機號後四位入場；遲到 15 分鐘不可入場，<b>已成團不可退款</b>。',
      items:[
        { time:'07:20–07:40', type:'free', title:'🚕 司機 1 人搭滴滴去 馬達租車門店（其他人喺酒店等）', note:'門店：广东省汕头市龙湖区新津街道南方商贸广场管理处（飛豬訂單），營業 08:00–22:00。<b>門店座標未能核實</b>，車程為估算：前一晚喺飛豬「地圖指引」睇距離。其他 5 人慢慢退房，行李落大堂。商務房 2 間包早餐（共 4 份），不過已經安排咗去珠江路洪記食早茶，酒店早餐食少少或者唔食都得。', links:[['高德搜門店','https://uri.amap.com/search?keyword=%E5%8D%97%E6%96%B9%E5%95%86%E8%B4%B8%E5%B9%BF%E5%9C%BA%20%E9%A9%AC%E8%BE%BE%E7%A7%9F%E8%BD%A6&city=%E6%B1%95%E5%A4%B4&callnative=1']], cost:{amt:30, per:'group', cat:'local', est:true} },
        { time:'08:00–08:30', type:'car', title:'🚙 門店取車：嵐圖夢想家（7 座 MPV · 插電混動 · 自動波）', note:'租期 12/25 08:00 開始。<b>司機帶齊</b>：回鄉證 + 內地駕照／12123 電子駕照。驗車：影低車身四周、輪胎、玻璃、油量／電量同里數；問清<b>油量政策</b>、插電混動點用、<b>尾箱放唔放到 6 個喼</b>（第三排坐人後尾箱細），同 12/27 潮汕站上門收車點約。簽合同。', links:[['高德搜門店','https://uri.amap.com/search?keyword=%E5%8D%97%E6%96%B9%E5%95%86%E8%B4%B8%E5%B9%BF%E5%9C%BA%20%E9%A9%AC%E8%BE%BE%E7%A7%9F%E8%BD%A6&city=%E6%B1%95%E5%A4%B4&callnative=1']] },
        { time:'08:30–08:50', type:'car', place:'hotelQJ', title:'🚗 揸車返全季酒店接人、上行李', note:'由門店返酒店，距離未核實（估算 20 分鐘）。酒店有免費泊車，可以泊低先上行李。' },
        { time:'08:50–09:05', type:'drive', from:'hotelQJ', to:'hongji', km:3.8, osrm:5, est:15, note:'自駕去珠江路（OSRM 5 分鐘，預埋搵車位）；座標係珠江路大約位置' },
        { time:'09:05–09:50', dur:'約 45 分鐘', type:'meal', place:'hongji', title:'🍽 早餐：洪記茶點王（珠江路店）— 潮式茶點', note:'珠江路美食街（衡山路—珠江路段，近 200 間食肆）。營業 07:00–凌晨 02:30（你提供）。商務房包嘅酒店早餐可以唔食，或者食少少再嚟。', picks:[
            { n:'洪记茶点王（珠江路店）', d:'龍湖區珠江路 3 號 · 07:00–02:30', kw:'洪记茶点王 珠江路店', c:'汕头', dp:207 }
          ], cost:{amt:50, per:'person', cat:'food', est:true} },
        { time:'09:50–10:05', type:'drive', from:'hongji', to:'oldtown', km:8.9, osrm:11, est:15, note:'自駕，泊小公園附近停車場（大型 MPV，泊外圍再步行）' },
        { time:'10:05–11:05', dur:'約 1 小時', type:'sight', place:'oldtown', title:'汕頭老城 ＋ 小公園 — 騎樓街慢慢行（想食可以再試小食）', also:'smallpark', picks:[
            { n:'侗平腸粉（同平路店）', d:'全家福腸粉 · 同平路 39 號 · 點評 4.3 · ¥15／人', kw:'侗平肠粉 同平路', c:'汕头', dp:207, ok:true, url:'https://m.dianping.com/shopinfo/G9QSrVmYaUifDGKU' },
            { n:'松英汫洲蠔仔粥（小公園店）', d:'蠔仔烙、蠔仔粥 · 點評 4.4 · ¥65／人（如已開門）', kw:'松英汫洲蚝仔粥', c:'汕头', dp:207, ok:true },
            { n:'老媽宮粽球', d:'鹹甜粽球 · 老字號（唔喺必吃榜）', kw:'老妈宫粽球', c:'汕头', dp:207 }
          ], cost:{amt:20, per:'person', cat:'food', est:true} },
        { time:'11:05–11:20', type:'free', title:'🚗 自駕去丹霞莊（萬象城／蘇寧廣場一帶）', note:'車程為估算，泊附近停車場；之後午餐、甜品、密室都喺呢一帶。' },
        { time:'11:20–12:30', dur:'約 1 小時 10 分', type:'meal', title:'🍽 午餐：丹霞阿弟鵝肉 ＋ 🍡 如如糯米甜品', note:'兩間都喺丹霞莊（中區、西區），食完行過去食甜品。6 人叫兩份滷鵝拼盤。',
          picks:[
            { n:'丹霞阿弟鵝肉店（丹霞莊中區店）', d:'滷鵝熟食 · 丹霞南街丹霞莊中區 40 棟底層 · ¥21／人', kw:'丹霞阿弟鹅肉店', c:'汕头', dp:207, r:'4.1', url:'https://m.dianping.com/shopinfo/G1GYMBjvNG4QFCD7' },
            { n:'如如糯米鋪（總店）', d:'🍡 糯米甜品 · 丹霞莊西區 36 幢 106 號 · ¥14／人', kw:'如如糯米铺', c:'汕头', dp:207, r:'4.0', url:'https://m.dianping.com/shopinfo/G6wN5FG3XAnKsIIY' }
          ], cost:{amt:45, per:'person', cat:'food', est:true} },
        { time:'12:30–14:15', type:'free', place:'chaoji', title:'☕ 自由時間：潮濟堂咖啡館（華銀國際大廈店）＋ 行萬象城（密室 15:00 開場）', note:'由丹霞莊行過去好近（華銀國際大廈喺長平東路丹苑社區，距離未實測）。中藥舖裝修嘅復古咖啡館，有手沖咖啡；食客推介<b>黑芝麻</b>同<b>香櫞</b>口味咖啡，枸杞款偏淡。店內有賣紅紙包裝掛耳咖啡同茶，可以做手信。之後可以喺萬象城行吓。', picks:[ { n:'潮濟堂咖啡館（華銀國際大廈店）', d:'長平路華銀國際大廈 122 號鋪 · 08:00–23:00 · ¥34／人 · 小紅書 4.7（24 則評價）', kw:'潮济堂咖啡馆 华银国际大厦', c:'汕头', dp:207 } ], cost:{amt:34, per:'person', cat:'food', est:true} },
        { time:'14:15–14:40', type:'free', title:'🚗 去大師時刻（金砂東路國際商業大廈 2 棟 29 樓，距蘇寧廣場約 1.2 km）', note:'車程短，但要預時間搵車位同等𨋢上 29 樓（估算）。泊大廈停車場（位置以高德為準）。<b>14:45 前一定要到</b>。' },
        { time:'14:45–16:30', dur:'1 小時 30 分（14:45 簽到）', type:'sight', title:'🎭 密室逃脫（✅ 已訂）：大師時刻·TIMING「鄭先生—細節推理」', note:'<b>預訂成功（點評，拼場成功 · 6 人已滿）</b>：12/25（五）<b>15:00–16:30</b>，主題「鄭先生—細節推理」。<br>• <b>開場前 15 分鐘（14:45）</b>憑預訂手機號後四位入場；<b>遲到 15 分鐘不可入場</b>，遲到時間計入遊戲時間、不會延長。<br>• 退款：拼場成功後<b>不可退款</b>；平台唔支援改單，要改時間要聯絡商家協商。<br>• 營業：週一至五 14:00–22:30。大眾點評 4.8 分（1,471 條評價）。行李放車尾。<br>價錢：訂單截圖冇顯示，預算暫用 ¥88／人 <span class="vb est">估算</span>。',
          picks:[ { n:'大師時刻·TIMING 原創機械密室', d:'金砂東路國際商業大廈 2 棟 29 樓 · 鄭先生—細節推理 · 15:00–16:30', kw:'大师时刻 TIMING 原创机械密室', c:'汕头', dp:207, r:'4.8', url:'https://m.dianping.com/shopshare/l5X309LM1puYVAm1' } ], cost:{amt:88, per:'person', cat:'fun', est:true} },
        { time:'16:30–17:05', type:'drive', from:'hotelQJ', to:'csw', km:32.2, osrm:26, est:35, note:'密室完場即刻出發趕日落。由金砂東路出發（距離同全季差唔多，用全季計）；經南澳大橋過島，過橋收費' },
        { time:'17:05–17:40', dur:'約 35 分鐘', type:'sight', place:'csw', title:'🌅 長山尾燈塔 ＋ 南澳大橋 — 睇日落', also:'nanaoBridge', note:'12/25 日落約 <b>17:32</b>（按座標計算），17:05 左右到有約 25 分鐘睇黃昏。如果塞車趕唔切，過南澳大橋時喺車上睇都得（橋上唔好停車）。', cost:{amt:0, per:'person', cat:'ticket'} },
        { time:'17:40–17:55', type:'drive', from:'csw', to:'hotelNA', km:11.6, osrm:11, est:15 },
        { time:'17:55', type:'hotel', place:'hotelNA', title:'入住 雅斯特國際酒店（汕頭南澳島店）', note:'<b>已訂（Trip.com）</b>：高級大床房，<b>包 12/26 早餐（每房 2 位）</b>；另送「陸元·日咖夜酒」飲品兌換券每日 2 份、藝嘉旅拍兌換券 1 份。14:00 後入住。泊車安排請向酒店確認。', cost:{amt:381, per:'room', cat:'hotel'} },
        { time:'19:00–20:30', type:'meal', title:'🍽 晚餐：後宅鎮海鮮（酒店附近）', note:'南澳冇餐廳上點評必吃榜。兩種食法：'+'<br>• <b>① 海鮮酒家（建議）</b>：喺魚缸揀生猛海鮮，按斤計、即場煮。落單前問清<b>每斤價錢、做法、另收唔收加工費</b>，睇住秤。17:55 先入住，一站搞掂最方便。'+'<br>• <b>② 海鮮市場買 ＋ 代加工</b>：自己喺市場買，再拎去附近加工店煮，收加工費（按斤或按碟，價錢未核實，先問價再買）。較平但麻煩；市場一般朝早同傍晚最旺，<b>19:00 好多檔可能已收</b>（後宅營業時間未核實）。小心鬼秤、揀生猛。'+'<br>• 入住時問雅斯特前台：本地人去邊間酒家、邊間加工店。想行市場可以 Day 3 朝早離島前去，順手買海味手信。', picks:[
            { n:'後宅鎮海鮮（自己揀）', d:'喺點評搜「南澳 後宅 海鮮」睇最新評分', kw:'南澳 后宅 海鲜', c:'汕头', dp:207 }
          ], cost:{amt:120, per:'person', cat:'food', est:true} }
      ],
      route:['hotelQJ','hongji','oldtown','smallpark','chaoji','nanaoBridge','csw','hotelNA'] },

    D3: { n:3, date:'2026-12-26', label:'12/26（六）', color:'#b5473a', area:'南澳 → 潮州 → 揭陽',
      title:'Day 3 · 北回歸線 → 潮州古城第二餐早餐 → 廣濟橋 → 隱香堂香道 DIY → 滷鵝 → 糖水 → 牛肉火鍋 → 揭陽按摩', summary:'唔落青澳灣沙灘：酒店早餐食少啲，08:15 出發去北回歸線廣場／自然之門影相（約 30 分鐘），09:05 揸去潮州，泊西湖一帶，全日步行：古城食第二餐早餐、廣濟橋、13:00 隱香堂香道 DIY、遲啲食滷鵝、開元寺、糖水，晚餐揸車去南較路食本地牛肉火鍋，再去揭陽入住，再步行約 10 分鐘去泰黎里按摩（20:30 已預約）。',
      note:'<b>✂ 鬆動版：</b>刪咗龍泉岩（喺汕頭兜路，來回要多約 1 小時車）、青龍古廟、潮州西湖（只用嚟泊車）。潮州部分由 5 個鐘加到成日，中間有茶館同糖水位抖。<br><b>🏺 改動：</b>韓文公祠改為隱香堂文化藝術坊<b>非遺香道手工 DIY</b>（點評 4.8；少睇一個古建築，多一樣自己動手嘅體驗）。<br><b>✎ 12/25 改動：</b>唔落青澳灣沙灘，只停北回歸線廣場影相，之後去潮州<b>食多一餐早餐</b>；滷鵝改喺隱香堂之後先食；晚餐由打冷改為<b>牛肉火鍋</b>。<br><b>自駕安排：</b>由南澳直接揸去西湖一帶泊車，之後全程步行，17:15 返去取車，揸去南較路食牛肉火鍋，食完直接去揭陽。<br><b>食店資料：</b>早餐、滷鵝、糖水、牛肉火鍋店唔喺點評必吃榜，資料來自遊記／網上文章 <span class="vb est">未核實</span>；部分文章有推廣性質，出發前喺點評睇最新評價同營業時間。',
      items:[
        { time:'07:30–08:15', type:'car', place:'hotelNA', title:'🚙 酒店早餐（食少啲）、退房，行李上車', note:'訂單已包早餐（每房 2 位），<b>食少少就好，留肚去潮州食第二餐</b>。開餐時間請向酒店確認。' },
        { time:'08:15–08:35', type:'drive', from:'hotelNA', to:'tropicSquare', km:14.5, osrm:15, est:20 },
        { time:'08:35–09:05', dur:'約 30 分鐘', type:'sight', place:'tropicSquare', title:'北回歸線廣場 ＋ 自然之門（同一園區，影相就走）', also:'gate', cost:{amt:0, per:'person', cat:'ticket'} },
        { time:'09:05–10:25', type:'drive', from:'gate', to:'westlake', km:81.6, osrm:70, est:80, note:'唔落青澳灣沙灘；影完北回歸線直接經南澳大橋返大陸（過橋收費）入潮州，泊西湖公園一帶停車場（之後全程步行，停車場位置以高德為準）' },
        { time:'10:25–10:40', type:'walk', title:'步行入古城（西湖 → 牌坊街一帶）' },
        { time:'10:40–11:25', dur:'約 45 分鐘', type:'meal', place:'gucheng', title:'🥟 第二餐早餐：潮州古城早點（腸粉、粿條、麥粿、魚餃）', note:'每樣叫少少分嚟試，唔好食太飽（14:15 仲有滷鵝）。以下店名來自遊記／網上文章 <span class="vb est">未核實</span>，出發前喺點評睇營業時間。',
          picks:[
            { n:'阿明腸粉', d:'上水門街 23 號（府學舊地內）· 古城早餐（去哪兒遊記）', kw:'阿明肠粉 潮州', c:'潮州', dp:221 },
            { n:'雷記粿條麵腸粉', d:'牌坊街 義井市場 · 粿條、腸粉（點評筆記提及）', kw:'雷记粿条面肠粉', c:'潮州', dp:221 },
            { n:'老四麥粿', d:'西馬路 · 番薯糯米漿鐵鍋烙，芋泥／豆沙餡（網上文章）', kw:'老四麦粿 西马路', c:'潮州', dp:221 },
            { n:'十八曲老二魚餃', d:'牌坊街近西馬路 · 據稱傳承四代，魚餃（攜程遊記）', kw:'十八曲老二鱼饺', c:'潮州', dp:221 }
          ], cost:{amt:30, per:'person', cat:'food', est:true} },
        { time:'11:25–11:40', type:'walk', title:'步行去廣濟門（廣濟橋西岸橋頭）' },
        { time:'11:40–12:40', dur:'約 1 小時', type:'sight', place:'guangji', title:'廣濟橋（由西岸行出去再行返）', note:'約 10:00 開放（旅遊平台資料），朝早遊客較少。', cost:{amt:20, per:'person', cat:'ticket'} },
        { time:'12:40–13:00', type:'walk', title:'由廣濟橋步行去隱香堂（太平路 230 號）' },
        { time:'13:00–14:15', dur:'約 1 小時 15 分', type:'sight', title:'🪷 隱香堂文化藝術坊 · 非遺香道手工 DIY（代替韓文公祠）', note:'大眾點評 <b>4.8 分（381 條評價）</b>、潮州 DIY 手工坊好評榜第 1 名；營業 10:00–20:30，有免費停車；人均約 ¥148。做嘅係<b>香道</b>：香牌、香珠、香粉（唔係手拉壺）。<br>點評團購（截圖時價錢）：香牌香珠 ¥158、非遺香牌香粉 ¥173（標明「免預約」）、香牌香珠手工體驗 ¥185。<br><b>6 人建議前一日喺點評「在線諮詢」或打電話留位</b>，問清每個項目要幾耐、做好可唔可以即日帶走。',
          picks:[ { n:'隱香堂文化藝術坊·手工 DIY', d:'太平路 230 號 · 10:00–20:30 · 人均 ¥148', kw:'隐香堂文化艺术坊', c:'潮州', dp:221, r:'4.8' } ], cost:{amt:160, per:'person', cat:'fun', est:true} },
        { time:'14:15–15:00', dur:'約 45 分鐘', type:'meal', title:'🍽 遲啲食午餐：潮州滷鵝（滷味）', note:'朝早食咗兩餐，叫少啲：6 個人一至兩份鵝肉拼盤（鵝肉、鵝肝、鵝頭、鵝腸）配白粥就夠。',
          picks:[
            { n:'溪口劉卜鵝肉店', d:'上西平路與開元路交界 · 離古城約 500 m · 甜口滷鵝，飯市排隊（攜程遊記）', kw:'溪口刘卜鹅肉店', c:'潮州', dp:221 },
            { n:'祥木記（古城鎮海樓店）', d:'1935 年老字號 · 招牌滷水粉鵝肝（網上文章，有推廣性質）', kw:'祥木记 卤鹅', c:'潮州', dp:221 },
            { n:'鹵鵝先生（古城店）', d:'攜程點評 5 分 · 堂食免費單叢茶同白粥', kw:'卤鹅先生 古城店', c:'潮州', dp:221 },
            { n:'後備：有味道魚生·砂鍋粥（牌坊街店）', d:'點評必吃榜 4.8 · 唔食滷鵝就揀呢間', kw:'有味道鱼生 牌坊街', c:'潮州', dp:221, ok:true }
          ], cost:{amt:80, per:'person', cat:'food', est:true} },
        { time:'15:00–15:45', dur:'約 45 分鐘', type:'sight', place:'kaiyuan', title:'開元寺（先去：傍晚收得早）', note:'關門／停止入場時間各平台講法唔同（有寫 08:00–18:00，亦有人話約 17:00 關），所以排喺糖水之前；入門前睇門口告示。', cost:{amt:0, per:'person', cat:'ticket'} },
        { time:'15:45–16:30', dur:'約 45 分鐘', type:'meal', place:'paifang', title:'牌坊街慢慢行 ＋ 🍧 潮州糖水',
          picks:[
            { n:'潮盛老魏記杏仁茶', d:'杏仁茶、芝麻茶 · 西馬路 34 號 · 牌坊街城區 · ¥16／人', kw:'潮盛老魏记杏仁茶', c:'潮州', dp:221, r:'4.6', url:'https://m.dianping.com/shopinfo/k5hdI5NJtbohlIj0' },
            { n:'胡榮泉鴨母捻（牌坊街店）', d:'太平路 136–144 號 · 1911 年創辦 · 鴨母捻（綠豆、紅豆沙、芋泥、芝麻餡）', kw:'胡荣泉 鸭母捻', c:'潮州', dp:221 },
            { n:'開元厝甜頭甜品', d:'開元路小巷 · 街坊潮式甜湯，可能要排隊（網上攻略）', kw:'开元厝甜头甜品', c:'潮州', dp:221 },
            { n:'李記甜湯', d:'開元路 36 號 · 可加番薯、芋頭（網上攻略）', kw:'李记甜汤 开元路', c:'潮州', dp:221 }
          ], cost:{amt:25, per:'person', cat:'food', est:true} },
        { time:'16:30–17:15', dur:'約 45 分鐘', type:'sight', place:'gucheng', title:'潮州古城（甲第巷、義興甲巷）＋ 工夫茶館坐低抖', note:'今日多咗時間，唔使趕：行攰就入茶館飲單叢；想行多啲可以去西湖公園（停車場旁邊）行一個圈。', cost:{amt:40, per:'person', cat:'food', est:true} },
        { time:'17:15–17:30', type:'walk', title:'步行返西湖停車場取車' },
        { time:'17:30–17:45', type:'drive', from:'westlake', to:'nanjiao', km:2.8, osrm:5, est:15, note:'去揭陽順路；南較路路邊／附近停車場，以高德為準' },
        { time:'17:45–19:15', dur:'約 1.5 小時', type:'meal', place:'nanjiao', title:'🍽 晚餐：潮汕牛肉火鍋（本地人食開，唔喺景區）', note:'唔揀牌坊街一帶（客人以遊客為主），改去市區<b>南較路</b>：多篇本地攻略都提到呢度嘅老店，又係去揭陽順路，食完直接開車。<br>鮮切牛肉（吊龍、匙柄、五花趾、嫩肉）落鍋約 8–10 秒就食得，配沙茶醬；牛肉丸、牛筋丸必叫。6 個人可能要分兩張枱，<b>建議提早打電話留位</b>。<br>店名來自本地攻略文章，部分有推廣性質 <span class="vb est">未核實</span>，營業時間以點評為準。',
          picks:[
            { n:'阿彬牛肉火鍋（南較路總店）', d:'總店 · 文章稱 40 年老店、每日現宰黃牛 · 人均約 ¥80（攻略文章）', kw:'阿彬牛肉火锅 南较路', c:'潮州', dp:221 },
            { n:'陸記牛肉火鍋（南較路）', d:'同一條路 · 出現喺本地人清單，詳細評價唔多 · 阿彬爆滿可以試', kw:'陆记牛肉火锅 南较路', c:'潮州', dp:221 },
            { n:'官塘牛公子（城新路 113-4 號）', d:'南較路附近 · 探店文章話價錢親民、本地人常去 · 推薦現切牛肉、手打牛肉丸', kw:'官塘牛公子 城新路', c:'潮州', dp:221 }
          ], cost:{amt:90, per:'person', cat:'food', est:true} },
        { time:'19:15–19:55', type:'drive', from:'nanjiao', to:'hotelJY', km:30.3, osrm:23, est:40, note:'由南較路直接去揭陽酒店' },
        { time:'20:00', type:'car', place:'hotelJY', title:'🅿 泊車：揭陽亞朵免費泊車過夜' },
        { time:'20:00', type:'hotel', place:'hotelJY', title:'入住 揭陽榕城揭陽樓亞朵酒店', note:'<b>已訂（Trip.com）</b>：雅緻大床房，<b>唔包早餐</b>；套餐有<b>深夜粥 1 份</b>（按摩返嚟可以食）同<b>延遲退房至 14:00</b>（視乎房量）。14:00 後入住。', cost:{amt:335, per:'room', cat:'hotel'} },
        { time:'20:30–22:00', dur:'約 1.5 小時（20:30 預約）', type:'sight', place:'taili', title:'💆 泰式按摩（✅ 已預約 20:30 · 6 位）：泰黎里·泰式按摩 SPA', note:'<b>商家已確認預約 12/26 晚上 8:30，6 位</b>（點評在線諮詢）。20:10 入住放低行李，<b>20:20 行過去</b>：喺亞朵南面約 400 m（國源路／興社路一帶，揭陽市第二實驗學校旁邊），步行約 6–10 分鐘（按地圖比例估算）。唔使揸車／叫車。套餐同價錢未核實，入門前問清。',
          picks:[ { n:'泰黎里·泰式按摩 SPA', d:'揭陽 東升街道蓮花居委（國源路／興社路一帶）· 已預約 12/26 20:30 · 6 位', kw:'泰黎里 泰式按摩SPA 揭阳', c:'揭阳', dp:222 } ], cost:{amt:230, per:'person', cat:'fun', est:true} }
      ],
      route:['hotelNA','tropicSquare','gate','nanaoBridge','westlake','gucheng','guangji','kaiyuan','paifang','gucheng','westlake','nanjiao','hotelJY','taili'] },

    D4: { n:4, date:'2026-12-27', label:'12/27（日）', color:'#7a5aa6', area:'揭陽 → 香港',
      title:'Day 4 · 揭陽古城 → 潮汕站 → D663 深圳北 → 地鐵過關返港', summary:'瞓遲少少，09:15 連行李出發，行揭陽古城、學宮（11:30 午休前）、進賢門，食完午餐 14:30 前喺潮汕站還車，搭 D663 16:33 去深圳北（18:23），轉地鐵 4 號線去福田口岸過關，東鐵綫返香港。',
      note:'<b>✎ 回程（已購票）：</b>12306 顯示 <b>D663 潮汕 16:33 → 深圳北 18:23</b>（二等 ¥135）。本人帳號只顯示自己一張，<b>其餘 5 人請各自喺 12306 確認有票</b>。還車 14:30（租車訂單）→ 開車前有約 2 小時：可以喺站內食嘢休息；想遲啲還車可喺飛豬「修改訂單」延長（費用另計）。深圳北之後全程地鐵，冇班次限制。',
      items:[
        { time:'08:00–09:00', type:'meal', title:'🍽 早餐', note:'<b>訂單唔包早餐</b>：可向前台問加購酒店早餐（價錢未核實），或者早啲出發喺揭陽古城一帶食。' },
        { time:'09:00–09:15', type:'car', place:'hotelJY', title:'🚙 退房，行李上車' },
        { time:'09:15–09:30', type:'drive', from:'hotelJY', to:'jinxian', km:5.8, osrm:6, est:15, note:'自駕（泊進賢門／學宮一帶，停車場位置以高德為準）' },
        { time:'09:30–10:15', dur:'約 45 分鐘', type:'sight', place:'jygucheng', title:'① 揭陽古城 — 騎樓、城隍廟一帶', cost:{amt:0, per:'person', cat:'ticket'} },
        { time:'10:15–11:15', dur:'約 1 小時', type:'sight', place:'xuegong', title:'② 揭陽學宮（11:30 午休前完成）', cost:{amt:0, per:'person', cat:'ticket'} },
        { time:'11:15–11:45', dur:'約 30 分鐘', type:'sight', place:'jinxian', title:'③ 進賢門城樓', cost:{amt:0, per:'person', cat:'ticket'} },
        { time:'11:45–13:30', dur:'約 1 小時 45 分', type:'meal', title:'🍽 午餐：牛肉火鍋', note:'飯後可買乒乓粿做小食。6 人一枱，建議早啲訂位。', picks:[
            { n:'新合興牛肉火鍋（榕城古城店）', d:'吊龍牛肉火鍋 · 點評 4.5 · ¥84／人 · 就喺古城', kw:'新合兴牛肉火锅 榕城古城店', c:'揭阳', dp:222, ok:true },
            { n:'盧記牛肉店（新翠苑店）', d:'後備 · 點評 4.6 · ¥111／人', kw:'卢记牛肉店', c:'揭阳', dp:222, ok:true }
          ], cost:{amt:60, per:'person', cat:'food', est:true} },
        { time:'13:30–14:10', type:'drive', from:'jinxian', to:'chaoshan', km:31.8, osrm:28, est:40, note:'自駕去潮汕站。油量按取車時同門店講好嘅政策處理（訂單寫「還車免加油服務費」，即係少油都唔收加油服務費，但油費本身會唔會照計，取車時問清）。' },
        { time:'14:10–14:30', type:'car', place:'chaoshan', title:'🚙 還車：潮汕站（馬達租車上門收車）', note:'訂單還車時間 <b>12/27 14:30</b>，方式「上門取車」：門店職員到潮汕站收車。<b>13:30 出發前喺飛豬撳「聯繫門店」約定見面位置</b>（例如停車場邊一層）。同職員一齊驗車、影相；拎晒行李落車。' },
        { time:'14:30–16:33', type:'free', place:'chaoshan', title:'潮汕站 — 實名安檢、候車（約 2 小時，可喺站內食嘢休息）' },
        { time:'16:33–18:23', dur:'1 小時 50 分', type:'rail', title:'D663　潮汕 → 深圳北（已購票）', note:'二等座 ¥135（12306 已付）。D 字頭動車，唔係直達香港。', cost:{amt:135, per:'person', cat:'rail'}, link:'#trains' },
        { time:'18:25–18:55', dur:'約 30 分鐘', type:'free', place:'szNorth', title:'🚇 深圳北站 → 地鐵 4 號線（往福田口岸方向）→ 福田口岸站', note:'跟「地鐵」指示，唔使出站；車程約 25 分鐘（本地寶）。可用支付寶／WeChat 乘車碼。', cost:{amt:5, per:'person', cat:'rail', est:true} },
        { time:'18:55–19:35', dur:'約 30–45 分鐘', type:'free', place:'futian', title:'🛂 福田口岸過關 → 港鐵落馬洲站', note:'地鐵站同口岸相連。12/27 週日晚加聖誕假期尾，返港人多，預留 30–45 分鐘 <span class="vb est">估算</span>。出發前可睇入境處「口岸通」等候時間。' },
        { time:'19:35 起', type:'free', title:'🚆 港鐵東鐵綫 落馬洲 → 香港市區', note:'到九龍塘約 40 分鐘（估算）；車費按目的地計。', cost:{amt:45, per:'person', cat:'rail', est:true} }
      ],
      route:['hotelJY','jygucheng','xuegong','jinxian','chaoshan','szNorth','futian'] }
  },
  planDays: { B:['B1','B2','D3','D4'] },

  /* -------------------------------------------------------------------
     高鐵（全部來自 12306 queryG / queryTicketPrice，查詢日期 2026-11-24，
     以 12/2–12/8 嘅運行圖為準；12 月下旬時刻表要開售先可以 100% 確認）
     價格單位：人民幣；O=二等座、M=一等座、A9=商務座
     ------------------------------------------------------------------- */
  trains: {
    window: { days:15, rule:'車票預售期 15 天（含乘車當日）', source:['港鐵高鐵：於12306購票','https://www.highspeed.mtr.com.hk/tc/latest-news/ticketing-via-12306-purchase-ticket.html'],
      observed:'2026-11-24 實測：西九龍出發可訂至 12/8；12/9 未開放 → 符合 15 天規則。潮汕站 12/8 車票顯示「14點起售」。',
      releases:[ {date:'2026-12-10', for:'12/24 去程 G6578（已購）'}, {date:'2026-12-13', for:'12/27 回程 D663（已購）'} ] },
    outbound: [
      { no:'G6578', from:'香港西九龙', to:'汕头', dep:'18:07', arr:'21:03', dur:'2:56', O:223, M:357, A9:745, days:'每日', rec:true, note:'✅ 已購票（12306）。比 19:20 早 1 小時，最平（¥223），直達汕頭站（中途停潮汕 20:36）。' },
      { no:'G6398', from:'香港西九龙', to:'汕头', dep:'19:20', arr:'22:03', dur:'2:43', O:326, M:523, A9:1107, days:'每日（12/2–12/8 均有）', note:'後備：如 18:07 趕唔切；22:03 到。' },
      { no:'G926', from:'香港西九龙', to:'潮汕', dep:'18:37', arr:'20:58', dur:'2:21', O:266, M:442, A9:930, days:'每日', note:'到潮汕站，再搭車約 45 km 入汕頭市區（多約 50 分鐘 + 車費）。' },
      { no:'G900', from:'香港西九龙', to:'潮汕', dep:'20:00', arr:'22:11', dur:'2:11', O:179, M:null, A9:null, days:'只見於週五至週一（12/4–12/7）；12/2、12/3（週三、四）冇開 → 12/23、12/24 大機會唔開', note:'座位等級同一般 G 車唔同（12306 顯示二等 ¥179，另有 ¥203／¥250 兩種座位）。' },
      { no:'G6392', from:'香港西九龙', to:'汕头', dep:'12:55', arr:'15:10', dur:'2:15', O:305, M:489, A9:1033, days:'每日', note:'如想 Day 1 下午已到汕頭，可考慮呢班。' },
      { no:'G6574', from:'香港西九龙', to:'汕头', dep:'11:58', arr:'14:48', dur:'2:50', O:223, M:357, A9:745, days:'每日', note:'' },
      { no:'G6390', from:'香港西九龙', to:'汕头', dep:'07:26', arr:'09:47', dur:'2:21', O:294, M:489, A9:1033, days:'每日', note:'09:35 先到汕頭南。' }
    ],
    ret: [
      { no:'D663', from:'潮汕', to:'深圳北', dep:'16:33', arr:'18:23', dur:'1:50', O:135, M:null, A9:null, days:'12/27', rec:true, note:'✅ 已購票（12306，二等 ¥135）。到深圳北轉地鐵 4 號線 → 福田口岸過關 → 東鐵綫返港。其他座位等級票價未查。' },
      { no:'G925', from:'潮汕', to:'香港西九龙', dep:'15:55', arr:'18:17', dur:'2:22', O:276, M:442, A9:930, days:'每日', note:'原本建議嘅直達西九龍班次（冇用）。' },
      { no:'G923', from:'潮汕', to:'香港西九龙', dep:'17:25', arr:'19:48', dur:'2:23', O:276, M:442, A9:930, days:'每日', note:'後備／想喺揭陽多留：最後一班直達。' },
      { no:'G6577', from:'潮汕', to:'香港西九龙', dep:'15:34', arr:'17:47', dur:'2:13', O:210, M:337, A9:700, days:'每日', note:'最平；同 G925 時間相近。' },
      { no:'G919', from:'潮汕', to:'香港西九龙', dep:'11:26', arr:'13:52', dur:'2:26', O:276, M:442, A9:930, days:'每日', note:'太早，揭陽景點未行完。' },
      { no:'G921', from:'潮汕', to:'香港西九龙', dep:'11:53', arr:'14:20', dur:'2:27', O:276, M:442, A9:930, days:'每日', note:'' },
      { no:'G6573', from:'潮汕', to:'香港西九龙', dep:'08:47', arr:'11:34', dur:'2:47', O:210, M:337, A9:700, days:'每日', note:'' },
      { no:'G6391', from:'惠来（揭陽市轄）', to:'香港西九龙', dep:'16:17', arr:'18:22', dur:'2:05', O:261, M:417, A9:877, days:'每日', note:'12306 列為「揭陽」出發，但惠來站距揭陽市區約 60 km，唔方便。' },
      { no:'G6391', from:'汕头', to:'香港西九龙', dep:'15:41', arr:'18:22', dur:'2:41', O:305, M:489, A9:1033, days:'每日', note:'汕頭站出發嘅後備（揭陽市區過去約 50 km）。' }
    ],
    backup: '如直達車賣晒：① 潮汕／汕頭 → 深圳北（班次極多），再轉深圳北 → 西九龍（約 15–20 分鐘，班次密）；② 搭潮汕站 G925／G923 後備；③ 改坐汕頭站 G6391 15:41。',
    links: [ ['12306 官網','https://www.12306.cn/'], ['12306 時刻表查詢','https://kyfw.12306.cn/otn/leftTicket/init'], ['港鐵高鐵（香港段購票）','https://www.highspeed.mtr.com.hk/'], ['Trip.com 火車票','https://hk.trip.com/trains/china/'] ]
  },

  /* -------------------------------------------------------------------
     酒店比較（價錢 = 估算，12 月下旬實價需於攜程／官網入日期查詢）
     ------------------------------------------------------------------- */
  hotels: [
    { city:'汕頭市區', nights:'12/24–25（1 晚）', nightsB:1, rec:'hotelQJ', chosen:true,
      reason:'<b>你已揀：全季酒店（龍眼南路萬象城店）</b>。2025 年新開、攜程 4.8 分；步行 10 分鐘到龍眼南路美食街，第一晚食夜宵最方便；Day 2 朝早退房後搭滴滴去龍湖區南方商貿廣場門店取車。',
      options:[
        { id:'hotelQJ', zh:'全季酒店(汕头龙眼南路万象城店)', en:'JI Hotel Shantou Longyan South Road MixC', lat:23.37094, lng:116.70587,
          rating:'攜程 4.8／5（412 條點評）· 金砂公園舒適型酒店熱賣 No.8', ratingV:'ok', opened:'2025 年開業', price:[280,420], room:'全季標準（面積未核實）；有家庭房',
          facilities:'免費停車場、自助早餐、洗衣房、乾衣機、健身室、機器人服務、免費行李寄存',
          dist:{'汕頭站':'7.0 km（約 15 分鐘）','龍眼南路美食街':'步行約 850 m','小公園老城':'5.2 km（約 15 分鐘）','南澳大橋（長山尾）':'約 40 km（經老城）'},
          pros:['步行去龍眼南路食夜宵','新酒店、評分高','免費泊車'],
          cons:['經濟型品牌，房間設施比高檔酒店簡單'],
          cancelV:'ok', cancel:'已訂 3 間（高德）：高級大床房 1 間（唔包早餐、窗戶較小）<b>12/23 23:00 前免費取消</b>；商務大床房 2 間（有窗、每間 2 份早餐）<b>12/22 18:00 前免費取消</b>', links:[['攜程','https://m.ctrip.com/html5/hotel/hoteldetail/131825137.html'],['華住會官網','https://www.huazhu.com/']] },
      ] },
    { city:'南澳島', nights:'12/25–26（1 晚）', nightsB:1, rec:'hotelNA', chosen:true,
      reason:'<b>你已揀：雅斯特國際酒店（南澳島店）</b>。2026 年新開、攜程 4.5 分（點評數仲少，只有 58 條）；喺南澳縣城後宅鎮，食飯方便。住島上嘅好處：Day 2 唔使趕 17:30 前離島，可以慢慢行；Day 3 朝早要預多約 1 小時車程返汕頭／潮州。',
      options:[
        { id:'hotelNA', zh:'雅斯特国际酒店(汕头南澳岛店)', en:"Yaste International Hotel Nan'ao Island", lat:23.41023, lng:117.03227,
          rating:'攜程 4.5／5（58 條點評）· 南澳島高檔酒店榜 No.9', ratingV:'ok', opened:'2026 年開業', price:[350,600], room:'有海景房、套房、連通房、親子房（面積未核實）',
          facilities:'自助早餐、智能客控、兒童樂園、棋牌室、機器人服務、觀景露台；泊車未列明（請向酒店確認）',
          dist:{'北回歸線廣場（Day 2）':'14.5 km（OSRM 約 15 分鐘）','長山尾燈塔（Day 3 第一站）':'11.6 km（OSRM 約 11 分鐘）','潮州西湖停車（經長山尾）':'約 67 km（約 1 小時 15 分）'},
          pros:['新酒店，有海景房','住縣城，晚餐選擇多','Day 2 唔使趕住離島'],
          cons:['點評數少，評分未穩定','Day 3 去潮州要多約 1 小時車程','12/25 聖誕夜（週五）房價可能偏高'],
          cancelV:'ok', cancel:'<b>12/25 18:00 前免費取消</b>，之後不設退款（Trip.com 憑證）；已付 HK$414.15／間（含增值稅）；高級大床房，包 12/26 早餐 2 位', links:[['攜程','https://m.ctrip.com/html5/hotel/hoteldetail/135797548.html']] }
      ] },
    { city:'揭陽', nights:'12/26–27（1 晚）', nightsB:1, rec:'hotelJY', chosen:true,
      reason:'<b>你已揀：揭陽樓亞朵酒店</b>。攜程 4.8 分、近 3,000 條點評、揭陽高檔酒店榜第 1，點評一致讚早餐同房間大；有免費泊車，Day 4 去揭陽古城約 15 分鐘、去潮汕站約 40 分鐘。',
      options:[
        { id:'hotelJY', zh:'揭阳榕城揭阳楼亚朵酒店', en:'Atour Hotel Jieyang Tower Rongcheng', lat:23.5586, lng:116.3860,
          rating:'攜程 4.8／5（2,961 條點評）· 揭陽高檔酒店榜 No.1', ratingV:'ok', opened:'—', price:[350,450], room:'住客評價「房間大」（面積未核實）',
          facilities:'自助早餐（好評）、免費泊車',
          dist:{'潮汕站':'26.3 km（約 30–40 分鐘）','揭陽南站':'3.7 km','進賢門／學宮':'5.8 km（約 15 分鐘）','潮州西湖':'31 km'},
          pros:['點評數量多、評分穩定','揭陽樓江景區，晚上有夜景','去潮汕站同去古城都唔遠'],
          cons:['唔係步行可到古城（自駕約 15 分鐘）'],
          cancelV:'ok', cancel:'<b>12/26 12:00 前免費取消</b>，之後不設退款（Trip.com 憑證）；已付 HK$364.58／間（含增值稅）；雅緻大床房，唔包早餐，含深夜粥同延遲退房至 14:00（視乎房量）', links:[['攜程','https://m.ctrip.com/html5/hotel/hoteldetail/118949121.html'],['永安旅遊','https://www.wingontravel.com/hotel/detail-jieyang-118949121/jieyang-rongcheng-jieyang-tower-atour-hotel/'],['亞朵官網','https://www.yaduo.com/']] },
      ] }
  ],

  /* -------------------------------------------------------------------
     本地交通
     ------------------------------------------------------------------- */
  localTransport: [
    { title:'🪪 取車證件（飛豬訂單要求）', body:'司機要帶：<b>回鄉證 + 內地駕照</b>（或 12123 App 電子駕照）。香港駕照<b>唔可以</b>直接喺內地揸車。訂單登記咗一位司機；其他人如要揸，取車時問門店可唔可以加司機。' },
    { title:'🚙 已訂：嵐圖夢想家', body:'7 座 5 門商務車（MPV）、自動波、1.5T 插電混動；四驅、倒車雷達同影像、行車記錄儀、手機架、2 年內車齡、<b>不限里程</b>（飛豬訂單資料）。<b>6 人坐 7 座</b>：第三排坐人之後尾箱空間有限，6 個大喼未必放得落。建議用中型喼／軟身袋，取車時試放；放唔落就有人坐第三排、行李放空位。車身大，老城、古城一律泊外圍停車場。插電混動唔使充電都可以用汽油行。' },
    { title:'📝 訂單重點（飛豬 · 馬達租車）', body:'<b>總額 ¥1,163.2</b>（已付，費用明細以訂單為準）。取車 12/25（五）08:00 <b>自行到門店</b>；還車 12/27（日）14:30 <b>潮汕站上門收車</b>，共 2 日 7 小時。<b>12/25 08:00 前免費取消</b>。保障：車損全額賠付（含玻璃、輪胎）、三者 150 萬、車損 3 萬以下免折舊費、停運費全免。發票要喺還車時問門店攞。' },
    { title:'🅿 泊車', body:'全季同揭陽亞朵有免費泊車；南澳雅斯特未列明，入住前請確認。南澳島景點大多有停車位；汕頭老城、潮州古城、揭陽古城街巷窄，泊外圍停車場再步行（行程已經咁安排）。內地停車場多數用掃車牌 + 微信／支付寶付款。' },
    { title:'⚠ 內地駕駛要留意', body:'靠右行車；電子眼多，超速、壓線、亂泊都會影相罰款（違章押金會扣）。開高德導航會提示測速同車道。路口右轉要讓行人。' },
    { title:'滴滴／的士', body:'Day 1 夜晚：汕頭站 → 酒店（6 人 + 行李叫兩架）；Day 2 朝早：司機 1 人去租車門店；Day 3 按摩由酒店步行去，唔使叫車。滴滴 App 支援香港手機號碼註冊，可綁定 AlipayHK／WeChat Pay。', cost:'約 ¥150–250（估算）' },
    { title:'南澳大橋過橋費', body:'2015 年 4 月起收費，當時公佈一類車（小客車）¥48／車次。現行收費未能核實；一般可用 ETC 或現場掃碼付款。', cost:'≈ ¥48 × 2（2015 年資料）' },
    { title:'付款', body:'內地大部分店舖、的士、景點、停車場只收電子支付：建議開通 AlipayHK 或 WeChat Pay（綁香港信用卡），另帶少量人民幣現金。' }
  ],

  /* -------------------------------------------------------------------
     自駕租車：取車／還車時間表（訂單金額已核實，其餘估算）
     ------------------------------------------------------------------- */
  carRental: {
    vehicle:'嵐圖夢想家 · 7 座 MPV · 插電混動 · 飛豬／馬達租車已訂',
    steps: [
      { when:'12/24（四）21:03', what:'未取車', where:'汕頭站 → 全季酒店', note:'第一晚用滴滴／的士。' },
      { when:'12/25（五）07:20', what:'🚕 司機 1 人搭滴滴去門店（其他人喺酒店退房等）', where:'广东省汕头市龙湖区新津街道南方商贸广场管理处', note:'門店 08:00 開門；座標未核實，喺飛豬「地圖指引」睇距離。' },
      { when:'12/25（五）08:00–08:30', what:'🚙 自行到門店取車（租期開始）', where:'馬達租車 · 南方商貿廣場', note:'帶回鄉證 + 內地駕照／12123 電子駕照；驗車影相，問清油量政策、尾箱放唔放到 6 個喼、潮汕站收車安排，簽合同。' },
      { when:'12/25（五）08:30–08:50', what:'🚗 揸返全季酒店接人上行李', where:'全季酒店（免費泊車）', note:'門店去酒店距離未核實。' },
      { when:'12/25（五）', what:'自駕：珠江路洪記早茶 → 汕頭老城 → 丹霞莊午餐 → 15:00 密室 → 長山尾日落 → 南澳', where:'約 60 km（估算）', note:'晚上住南澳雅斯特（泊車請向酒店確認）。' },
      { when:'12/26（六）', what:'自駕：北回歸線廣場 → 潮州 → 揭陽', where:'約 128 km', note:'潮州泊西湖一帶；晚上泊揭陽亞朵（免費），按摩步行去。' },
      { when:'12/27（日）09:15', what:'連行李出發', where:'揭陽古城 → 潮汕站', note:'約 40 km；13:30 出發前聯絡門店約收車位置。' },
      { when:'12/27（日）14:10–14:30', what:'🚙 還車：上門收車（租期結束 14:30）', where:'潮汕站', note:'同職員驗車影相；發票喺還車時索取。' }
    ],
    costs: [
      ['飛豬訂單總額（租金 + 基礎服務 + 尊享保障，已付）', 1163.2, 1163.2, 'ok'],
      ['油費（約 230 km，插電混動，估算）', 100, 200],
      ['過橋費 + 高速費', 120, 200],
      ['停車費', 60, 150]
    ],
    deposit:'押金：已信用免押（唔使凍結信用卡）。訂單顯示：無車損預計 2027-01-11 解除 ¥7,000；無違章預計 2027-01-26 解除 ¥2,000。'
  },

  /* -------------------------------------------------------------------
     美食
     ------------------------------------------------------------------- */
  foodDishes: [
    { zh:'潮汕牛肉火鍋', en:'Chaoshan beef hotpot', desc:'即劏黃牛按部位分切（吊龍、匙仁、五花趾、嫩肉），清湯涮幾秒即食，配沙茶醬。', photo:'hotpot', cost:'人均約 ¥80–120（估算）' },
    { zh:'手打牛肉丸', en:'Hand-beaten beef balls', desc:'汕頭招牌，彈牙爽口，牛筋丸更有咬口。可買真空包裝做手信（注意入境香港規定）。', cost:'一碗約 ¥15–25（估算）' },
    { zh:'粿條湯', en:'Kway teow soup', desc:'潮汕早餐之王，米粉皮配牛肉／豬雜／魚丸清湯。', photo:'kwayteow', cost:'約 ¥15–25（估算）' },
    { zh:'潮州滷鵝', en:'Chaozhou braised goose', desc:'獅頭鵝滷水，鵝肝、鵝片、鵝掌，配蒜泥醋。', photo:'luoe', cost:'一碟約 ¥50–120（估算）' },
    { zh:'蠔烙', en:'Oyster omelette', desc:'番薯粉 + 鮮蠔 + 雞蛋煎到外脆內軟，配魚露。', cost:'約 ¥25–40（估算）' },
    { zh:'砂鍋粥', en:'Claypot congee', desc:'夜宵首選，蝦蟹砂鍋粥米粒開花、海鮮鮮甜。', photo:'congee', cost:'一鍋約 ¥60–150（估算）' },
    { zh:'生醃', en:'Raw marinated seafood', desc:'醬油、蒜、辣椒醃生蝦蟹蜆，潮汕人至愛；腸胃敏感者慎食。', cost:'約 ¥40–100（估算）' },
    { zh:'鴨母捻（湯圓）', en:'Chaozhou glutinous rice balls', desc:'潮州甜湯圓，大粒軟糯，配綠豆、芋泥等餡。', cost:'約 ¥10–20（估算）' },
    { zh:'粽球', en:'Zongqiu', desc:'汕頭特色粽，鹹甜雙拼。', cost:'約 ¥12／隻（遊記）' },
    { zh:'揭陽乒乓粿', en:'Jieyang pingpong kueh', desc:'揭陽傳統米粿甜點，外軟內有花生芝麻餡。', cost:'約 ¥5–15（估算）' },
    { zh:'工夫茶', en:'Gongfu tea', desc:'潮州單叢茶，古城茶館坐低飲一圈最地道。', cost:'茶位約 ¥30–80（估算）' }
  ],
  foodPlaces: [
    /* dp = 大眾點評「必吃榜 2026」頁面資料（2026-11-24 查詢）：評分、人均、推薦菜、上榜年數。營業時間未逐間核實。 */
    { day:'Day 1 夜', name:'拜蟹咖chill·潮汕家庭生腌·潮汕砂锅粥', area:'汕頭 龍眼南路（酒店步行範圍）', dish:'招牌冰鎮膏蟹、生醃、砂鍋粥（227 人推薦）', dp:'4.6 · 2026 新上榜', cost:'¥91／人', v:'ok', city:207, url:'https://m.dianping.com/shopinfo/H9aIxzyPMWMZrjXd' },
    { day:'Day 1 夜', name:'豪弟官塘·鱼生虾生·潮汕砂锅粥（长平店）', area:'汕頭 龍眼南路', dish:'干貝蝦砂鍋粥、魚生蝦生（122 人推薦）', dp:'4.4 · 連續 2 年上榜', cost:'¥89／人', v:'ok', city:207 },
    { day:'Day 1 夜', name:'雄记牛肉（梅园店）', area:'汕頭 龍眼南路', dish:'濕炒牛肉粿條（87 人推薦）', dp:'4.4 · 2026 新上榜', cost:'¥25／人', v:'ok', city:207 },
    { day:'Day 1 夜', name:'创弟牛肉丸', area:'汕頭 龍眼南路', dish:'牛肉丸（34 人推薦）', dp:'4.4 · 連續 2 年上榜', cost:'¥79／人', v:'ok', city:207 },
    { day:'Day 1 夜', name:'海记猪血汤（龙眼园店）', area:'汕頭 龍眼南路', dish:'豬雜豬血湯（76 人推薦）', dp:'4.3 · 連續 6 年上榜', cost:'¥25／人', v:'ok', city:207 },
    { day:'Day 1 夜／Day 2 早', name:'小吴肠粉', area:'汕頭 龍眼南路', dish:'豬肉海鮮蛋腸粉（2,244 人推薦）', dp:'4.2 · 連續 9 年上榜', cost:'¥15／人', v:'ok', city:207, note:'夜宵定早餐都啱，出發前喺點評睇營業時間。' },
    { day:'Day 2 午', name:'丹霞阿弟鹅肉店（丹霞庄中区店）', area:'汕頭 丹霞莊中區（萬象城／蘇寧廣場）', dish:'滷鵝熟食', dp:'4.1（你揀）', cost:'¥21／人', v:'ok', city:207, url:'https://m.dianping.com/shopinfo/G1GYMBjvNG4QFCD7' },
    { day:'Day 2 午（後備）', name:'阿坤手槌牛肉丸·牛肉火锅（平东一街店）', area:'汕頭 平東一街 17 號（東方公園）', dish:'手槌牛肉丸、潮汕牛肉火鍋', dp:'4.6（你揀）', cost:'¥93／人', v:'ok', city:207, url:'https://m.dianping.com/shopinfo/H5zYKRD6FLfYDPRI' },
    { day:'Day 2 午 · 甜品', name:'如如糯米铺（总店）', area:'汕頭 丹霞莊西區 36 幢（萬象城／蘇寧廣場）', dish:'糯米甜品', dp:'4.0（你揀）', cost:'¥14／人', v:'ok', city:207, url:'https://m.dianping.com/shopinfo/G6wN5FG3XAnKsIIY' },
    { day:'Day 2 早', name:'侗平肠粉（同平路店）', area:'汕頭 小公園商圈', dish:'全家福腸粉（137 人推薦）', dp:'4.3 · 連續 2 年上榜', cost:'¥15／人', v:'ok', city:207, url:'https://m.dianping.com/shopinfo/G9QSrVmYaUifDGKU' },
    { day:'Day 2 早（如已開門）', name:'松英汫洲蚝仔粥（小公园店）', area:'汕頭 小公園商圈', dish:'招牌蠔仔烙、蠔仔粥（54 人推薦）', dp:'4.4 · 2026 新上榜', cost:'¥65／人', v:'ok', city:207 },
    { day:'Day 2 早', place:'laomagong', name:'老媽宮粽球', area:'汕頭 小公園', dish:'鹹甜粽球（老字號，唔喺必吃榜）', dp:'—', cost:'約 ¥12／隻（遊記）', v:'est' },
    { day:'Day 1 夜（後備）', name:'雄记牛肉 ／ 创弟牛肉丸 ／ 海记猪血汤', area:'汕頭 龍眼南路（密室附近）', dish:'Day 1 夜宵冇食到嘅補返', dp:'見上面 Day 1', cost:'¥25–79／人', v:'ok', search:'龙眼南路 美食' },
    { day:'Day 2 晚', name:'後宅鎮海鮮小炒', area:'南澳 後宅鎮（酒店附近）', dish:'清蒸／薑蔥海鮮、紫菜、海膽炒飯', dp:'南澳冇店上必吃榜', cost:'人均約 ¥90–150（估算）', v:'est', note:'可請酒店前台推介；喺點評搜「南澳 後宅 海鮮」睇最新評價。', search:'后宅 海鲜' },
    { day:'Day 3 午 · 滷鵝', name:'溪口刘卜鹅肉店', area:'潮州 上西平路／開元路口（古城約 500 m）', dish:'甜口滷鵝、鵝肉拼盤', dp:'— （攜程遊記：飯市排隊）', cost:'未有資料', v:'est', city:221 },
    { day:'Day 3 午 · 滷鵝', name:'祥木记 卤鹅', area:'潮州 古城鎮海樓一帶', dish:'滷水粉鵝肝（1935 年老字號）', dp:'— （網上文章，有推廣性質）', cost:'未有資料', v:'est', city:221 },
    { day:'Day 3 午 · 滷鵝', name:'卤鹅先生（古城店）', area:'潮州 古城', dish:'滷鵝配白粥，免費單叢茶', dp:'— （攜程點評 5 分）', cost:'未有資料', v:'est', city:221 },
    { day:'Day 3 午（後備）', name:'有味道鱼生•砂锅粥•潮州菜•生腌（牌坊街店）', area:'潮州 牌坊街城區', dish:'魚生（103 人推薦）、砂鍋粥、生醃', dp:'4.8 · 連續 2 年上榜', cost:'¥97／人', v:'ok', city:221, note:'可以訂位（點評顯示「訂」）。' },
    { day:'Day 3 下晝 · 糖水', name:'胡荣泉鸭母捻（牌坊街店）', area:'潮州 太平路 136–144 號', dish:'鴨母捻（綠豆／紅豆沙／芋泥／芝麻）、春餅', dp:'— （1911 年老字號，遊記推介）', cost:'約 ¥15–30／人（估算）', v:'est', city:221 },
    { day:'Day 3 下晝 · 糖水', name:'开元厝甜头甜品', area:'潮州 開元路小巷', dish:'潮式甜湯', dp:'— （網上攻略：街坊店，要排隊）', cost:'未有資料', v:'est', city:221 },
    { day:'Day 3 下晝 · 糖水', name:'李记甜汤', area:'潮州 開元路 36 號', dish:'甜湯加番薯、芋頭', dp:'— （網上攻略）', cost:'未有資料', v:'est', city:221 },
    { day:'Day 3 上晝 · 第二餐早餐', name:'阿明肠粉', area:'潮州 古城 上水門街 23 號', dish:'腸粉', dp:'— （遊記）', cost:'未有資料', v:'est', city:221 },
    { day:'Day 3 上晝 · 第二餐早餐', name:'雷记粿条面肠粉', area:'潮州 牌坊街 義井市場', dish:'粿條、腸粉', dp:'— （點評筆記提及）', cost:'未有資料', v:'est', city:221 },
    { day:'Day 3 上晝 · 第二餐早餐', name:'老四麦粿', area:'潮州 西馬路', dish:'麥粿（芋泥／豆沙）', dp:'— （網上文章）', cost:'未有資料', v:'est', city:221 },
    { day:'Day 3 晚 · 牛肉火鍋', name:'阿彬牛肉火锅（南较总店）', search:'阿彬牛肉火锅 南较路', place:'nanjiao', area:'潮州 湘橋區 南較路（市區，唔喺景區）', dish:'鮮切黃牛肉、手打牛肉丸', dp:'— （本地攻略文章）', cost:'約 ¥80／人（文章）', v:'est', city:221 },
    { day:'Day 3 晚 · 牛肉火鍋（後備）', name:'官塘牛公子（城新路）', search:'官塘牛公子 城新路', area:'潮州 湘橋區 城新路 113-4 號', dish:'現切牛肉、手打牛肉丸', dp:'— （探店文章）', cost:'未有資料', v:'est', city:221 },
    { day:'Day 3 下晝 · 糖水', name:'潮盛老魏记杏仁茶', area:'潮州 西馬路 34 號（牌坊街城區）', dish:'杏仁茶、芝麻茶', dp:'4.6（你揀）', cost:'¥16／人', v:'ok', city:221, url:'https://m.dianping.com/shopinfo/k5hdI5NJtbohlIj0' },
    { day:'Day 3（可選）', name:'西门鳝鱼粿条（新泰里店）', area:'潮州 新橋路／三利街（古城西面）', dish:'鱔魚炒粿條（65 人推薦）', dp:'4.1 · 連續 2 年上榜', cost:'¥36／人', v:'ok', city:221, note:'距西湖嘅實際距離未核實，出發前用高德睇。' },
    { day:'Day 4 早午（可選）', name:'鸿兴家·非遗潮汕菜（临江北路店）', area:'揭陽 臨江北路（同酒店同一條路）', dish:'招牌鮑魚煲仔飯、非遺砂鍋粥（122 人推薦）', dp:'4.4 · 2026 新上榜', cost:'¥113／人', v:'ok', city:222 },
    { day:'Day 4（可選）', name:'东兴生鱼粥', area:'揭陽 望江北路', dish:'螃蟹粥、生魚粥（48 人推薦）', dp:'4.7 · 連續 2 年上榜', cost:'¥73／人', v:'ok', city:222 },
    { day:'Day 4 午', name:'新合兴牛肉火锅（榕城古城店）', area:'揭陽 榕城古城', dish:'吊龍牛肉火鍋（87 人推薦）', dp:'4.5 · 2026 新上榜', cost:'¥84／人', v:'ok', city:222, note:'就喺揭陽古城，啱行完學宮、進賢門食。' },
    { day:'Day 4 午（後備）', name:'卢记牛肉店（新翠苑店）', area:'揭陽 榕城區', dish:'吊龍牛肉拼匙仁（77 人推薦）', dp:'4.6 · 連續 2 年上榜', cost:'¥111／人', v:'ok', city:222 }
  ],

  /* -------------------------------------------------------------------
     預算預設值（可喺網頁直接修改，會存喺本機）
     per: 'person' 按人數乘；'room' 按房間數（每 2 人 1 間）乘；'group' 全團一次
     ------------------------------------------------------------------- */
  budget: [
    { key:'rail-out', cat:'rail', label:'高鐵去程 G6578 二等座（已購）', amt:223, per:'person', v:'ok' },
    { key:'rail-ret', cat:'rail', label:'回程 D663 潮汕 → 深圳北 二等座（已購）', amt:135, per:'person', v:'ok' },
    { key:'sz-hk', cat:'rail', label:'深圳地鐵 4 號線 + 港鐵東鐵綫（估算）', amt:50, per:'person', v:'est' },
    { key:'hotel-st', cat:'hotel', label:'汕頭 全季 1 晚 × 3 間（已訂；截圖無顯示價錢，估算）', amt:350, per:'room', v:'est' },
    { key:'hotel-na', cat:'hotel', label:'南澳 雅斯特 1 晚（已付 HK$414.15／間；人民幣按約 0.92 匯率估算）', amt:381, per:'room', v:'ok' },
    { key:'hotel-jy', cat:'hotel', label:'揭陽 亞朵 1 晚（已付 HK$364.58／間；人民幣按約 0.92 匯率估算）', amt:335, per:'room', v:'ok' },
    { key:'car-order', cat:'local', label:'租車：嵐圖夢想家（飛豬訂單總額，已付）', amt:1163.2, per:'group', v:'ok' },
    { key:'fuel', cat:'local', label:'油費（約 230 km，插電混動）', amt:150, per:'group', v:'est' },
    { key:'toll', cat:'local', label:'南澳大橋過橋費 ×2（2015 年資料）', amt:96, per:'group', v:'est' },
    { key:'highway', cat:'local', label:'高速公路費', amt:50, per:'group', v:'est' },
    { key:'parking', cat:'local', label:'停車費', amt:100, per:'group', v:'est' },
    { key:'taxi', cat:'local', label:'滴滴／的士（Day 1 兩架；Day 2 司機去門店）', amt:160, per:'group', v:'est' },
    { key:'food', cat:'food', label:'餐飲（每人每日約 ¥300 × 4 日）', amt:1200, per:'person', v:'est' },
    { key:'tickets', cat:'ticket', label:'景點門票（廣濟橋 ¥20 等）', amt:30, per:'person', v:'est' },
    { key:'diy', cat:'fun', label:'隱香堂香道 DIY（Day 3，團購 ¥158–185）', amt:160, per:'person', v:'est' },
    { key:'escape', cat:'fun', label:'密室：大師時刻·TIMING「鄭先生—細節推理」（Day 2 15:00，已訂；價錢未顯示，估算 ¥88／人）', amt:88, per:'person', v:'est' },
    { key:'massage', cat:'fun', label:'泰黎里 泰式按摩（Day 3 20:30 已預約 6 位；價錢未核實，估算）', amt:230, per:'person', v:'est' },
    { key:'misc', cat:'misc', label:'手信、茶葉、雜費', amt:300, per:'person', v:'est' }
  ],
  budgetCats: { rail:'🚄 高鐵', hotel:'🏨 住宿', local:'🚗 本地交通', food:'🍽 餐飲', ticket:'🎫 門票', fun:'🎭 密室·按摩·手作', misc:'🛍 雜項' },

  weather: [
    { day:'Day 1', date:'2026-12-24', loc:'汕頭', lat:23.36, lon:116.71 },
    { day:'Day 2', date:'2026-12-25', loc:'南澳島', lat:23.43, lon:117.03 },
    { day:'Day 3', date:'2026-12-26', loc:'潮州', lat:23.66, lon:116.64 },
    { day:'Day 4', date:'2026-12-27', loc:'揭陽', lat:23.55, lon:116.37 }
  ],

  tips: [
    '<b>證件：</b>回鄉證（港澳居民來往內地通行證）有效期要覆蓋行程；12306 用回鄉證實名購票，6 位旅客都要喺 12306 App 加為乘車人；每人自己帳號只睇到自己張票。',
    '<b>買票提醒：</b>預售期 15 天（含乘車日）。去程（12/24）<b>12/10</b> 開售、回程（12/27）<b>12/13</b> 開售。可預先喺 12306 App 填好車次同乘客，開售即提交。',
    '<b>開售時間：</b>每個車站唔同。實測潮汕站係 14:00 起售；西九龍出發嘅車票喺當日上午已經可以買。以 12306 App 顯示為準。',
    '<b>天氣（12/21 Open-Meteo 預報）：</b>12/24 汕頭多雲 16–22°C；12/25 南澳有機會毛毛雨，13–21°C，海邊風約 24 km/h；<b>12/26 冷空氣到</b>，潮州 7–18°C，晚上揭陽得 6°C 左右；12/27 晴，揭陽朝早低至約 4°C。<b>要帶厚外套</b>，洋蔥式著衫。天氣頁每次打開都會即時更新。',
    '<b>日照：</b>12 月下旬日落約 17:32–17:35（按座標計算），戶外景點盡量 17:15 前完成。',
    '<b>預約：</b>隱香堂香道 DIY 建議預約 6 人（12/26 13:00，點評在線諮詢）；揭陽學宮中午有午休、週一閉館。',
    '<b>支付：</b>AlipayHK／WeChat Pay 為主，帶少量人民幣現金。',
    '<b>網絡：</b>內地上 Google／WhatsApp 要用香港 SIM 漫遊或 eSIM；地圖建議用高德（本頁導航掣已用 WGS-84 座標轉換）。',
    '<b>密室／按摩：</b>大師時刻密室<b>已訂</b> 12/25 15:00「鄭先生—細節推理」（6 人），<b>14:45 前到</b>，遲到 15 分鐘不可入場、不可退款；按摩<b>已預約</b>泰黎里（Day 3 晚，由亞朵步行約 10 分鐘），入門前問清套餐、時長同價錢，正規足療店一般有價目表。兩樣都係估算價。',
    '<b>酒店免費取消期限：</b>全季商務房 2 間 <b>12/22 18:00</b>、高級房 1 間 <b>12/23 23:00</b>；雅斯特 <b>12/25 18:00</b>；亞朵 <b>12/26 12:00</b>。每間房最多 2 位成人，6 人要 3 間（每對自己訂嘅話，入住前互相確認）。入住憑證同 PIN 碼唔好公開。',
    '<b>租車：</b>飛豬訂單 <b>12/25 08:00 前免費取消</b>；取車要司機本人帶回鄉證 + 內地駕照（或 12123 電子駕照）。',
    '<b>手信入境：</b>肉類製品（包括牛肉丸）帶返香港有限制，出發前查清海關／漁護署規定。'
  ],

  sources: [
    ['大眾點評 必吃榜 2026（汕頭／潮州／揭陽，2026-11-24 查詢）','https://m.dianping.com/an/ranklist/musteat2023/page/index?notitlebar=1&ranktype=3&cityid=207'],
    ['360 地圖：Again·密室逃脫館（汕頭）','https://m.map.360.cn/m/search/detail/pid=0b5c6d06193ed3bf'],
    ['微博：汕頭密室逃脫推介（神盾局、J先生等）','https://weibo.com/2/detail/comos:niwhnxy1599471'],
    ['高德地圖：榕城區足浴店榜單（搜尋結果引用，現頁面暫無數據）','https://ranks.amap.com/ranking/%E8%B6%B3%E6%B5%B4%E5%BA%97/445202/%E5%AE%B6%E5%BA%AD'],
    ['攜程遊記：潮州溪口劉卜滷鵝','https://gs.ctrip.com/html5/you/travels/467/4041115.html'],
    ['攜程美食：鹵鵝先生（古城店）','https://gs.ctrip.com/html5/you/foods/fooddetail/2/62849847.html'],
    ['搜狐：祥木記滷鵝','https://www.sohu.com/a/1022194501_122742210'],
    ['攜程遊記：潮州本地人食乜（糖水）','https://gs.ctrip.com/html5/you/travels/467/4066063.html'],
    ['搜狐：潮州古城必吃清單（阿榮、楓春等）','https://www.sohu.com/a/999621516_122653498'],
    ['搜狐：阿群砂鍋粥','https://www.sohu.com/a/1023856489_122749824'],
    ['12306 時刻／票價（queryG、queryTicketPrice，2026-11-24 查詢）','https://kyfw.12306.cn/otn/leftTicket/init'],
    ['港鐵高鐵：於12306購票（預售期 15 天）','https://www.highspeed.mtr.com.hk/tc/latest-news/ticketing-via-12306-purchase-ticket.html'],
    ['12306《廣深港高速鐵路跨境旅客運輸組織規則》','https://mobile.12306.cn/otsmobile/h5/otsbussiness/info/crossBorderPassenger.html'],
    ['攜程：全季酒店(汕頭龍眼南路萬象城店)','https://m.ctrip.com/html5/hotel/hoteldetail/131825137.html'],
    ['攜程：雅斯特國際酒店(汕頭南澳島店)','https://m.ctrip.com/html5/hotel/hoteldetail/135797548.html'],
    ['攜程：揭陽榕城揭陽樓亞朵酒店','https://m.ctrip.com/html5/hotel/hoteldetail/118949121.html'],
    ['攜程：龍泉岩（汕頭）','https://gs.ctrip.com/html5/you/sight/215/1646811.html'],
    ['攜程／去哪兒：廣濟橋、韓文公祠、開元寺','https://gs.ctrip.com/html5/you/sight/467.html'],
    ['攜程：南澳總兵府','https://gs.ctrip.com/html5/you/sight/215/1714961.html'],
    ['南航旅遊攻略：長山尾燈塔','https://www.csair.com/h5/cn/tourism_strategy/guonei_lvyougonglve/Shantou/1bf6mplqbovm8.shtml'],
    ['汕頭市政府：南澳大橋收費（2015）','https://english.shantou.gov.cn/english/news/content/post_799776.html'],
    ['去哪兒：揭陽學宮','https://touch.travel.qunar.com/poi/705605'],
    ['星島：汕頭美食推介','https://www.stheadline.com/zh-hans/travel/3367555/'],
    ['座標：OpenStreetMap Nominatim／Overpass','https://www.openstreetmap.org/'],
    ['車程：OSRM 路線計算','https://project-osrm.org/'],
    ['天氣：Open-Meteo','https://open-meteo.com/'],
    ['相片：Wikimedia Commons（各相附原頁連結）','https://commons.wikimedia.org/']
  ]
};
