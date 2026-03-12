// ============================================
// 塔罗六爻融合占卜系统
// ============================================

// ============================================
// 六爻数据 - 64 卦
// ============================================
const hexagrams = {
    1: { name: '乾为天', symbol: '☰', element: '金', interpretation: '天道运行，刚健有力。宜积极进取，但需防过刚易折。', yao: ['初九：潜龙勿用', '九二：见龙在田', '九三：君子终日乾乾', '九四：或跃在渊', '九五：飞龙在天', '上九：亢龙有悔'] },
    2: { name: '坤为地', symbol: '☷', element: '土', interpretation: '地道承载，柔顺包容。宜守正待时，以柔克刚。', yao: ['初六：履霜坚冰至', '六二：直方大', '六三：含章可贞', '六四：括囊无咎', '六五：黄裳元吉', '上六：龙战于野'] },
    3: { name: '水雷屯', symbol: '☵☳', element: '水', interpretation: '万物初生，艰难萌芽。宜耐心积累，不宜冒进。', yao: ['初九：磐桓利居贞', '六二：屯如邅如', '六三：即鹿无虞', '六四：求婚媾', '九五：屯其膏', '上六：乘马班如'] },
    4: { name: '山水蒙', symbol: '☶☵', element: '土', interpretation: '蒙昧初开，需要启蒙。宜虚心求教，学习成长。', yao: ['初六：发蒙利用刑人', '九二：包蒙吉', '六三：勿用取女', '六四：困蒙吝', '六五：童蒙吉', '上九：击蒙'] },
    5: { name: '水天需', symbol: '☵☰', element: '水', interpretation: '等待时机，蓄势待发。宜耐心守候，不可急躁。', yao: ['初九：需于郊', '九二：需于沙', '九三：需于泥', '六四：需于血', '九五：需于酒食', '上六：入于穴'] },
    6: { name: '天水讼', symbol: '☰☵', element: '金', interpretation: '争讼之象，意见分歧。宜和解为上，避免争执。', yao: ['初六：不永所事', '九二：不克讼', '六三：食旧德', '九四：不克讼复即命', '九五：讼元吉', '上九：或锡之鞶带'] },
    7: { name: '地水师', symbol: '☷☵', element: '土', interpretation: '行军作战，需要领导。宜严明纪律，众志成城。', yao: ['初六：师出以律', '九二：在师中吉', '六三：师或舆尸', '六四：师左次', '六五：田有禽', '上六：大君有命'] },
    8: { name: '水地比', symbol: '☵☷', element: '水', interpretation: '亲密比辅，和谐相处。宜团结合作，广结善缘。', yao: ['初六：有孚比之', '六二：比之自内', '六三：比之匪人', '六四：外比之', '九五：显比', '上六：比之无首'] },
    9: { name: '风天小畜', symbol: '☴☰', element: '木', interpretation: '小有积蓄，力量有限。宜循序渐进，不可贪大。', yao: ['初九：复自道', '九二：牵复吉', '九三：舆说辐', '六四：有孚血去', '九五：有孚挛如', '上九：既雨既处'] },
    10: { name: '天泽履', symbol: '☰☱', element: '金', interpretation: '如履薄冰，谨慎行事。宜小心谨慎，遵循礼法。', yao: ['初九：素履往', '九二：履道坦坦', '六三：眇能视', '九四：履虎尾', '九五：夬履', '上九：视履考祥'] },
    11: { name: '地天泰', symbol: '☷☰', element: '土', interpretation: '天地交泰，万事亨通。宜把握良机，大展宏图。', yao: ['初九：拔茅茹', '九二：包荒', '九三：无平不陂', '六四：翩翩不富', '六五：帝乙归妹', '上六：城复于隍'] },
    12: { name: '天地否', symbol: '☰☷', element: '金', interpretation: '天地不交，闭塞不通。宜韬光养晦，等待时机。', yao: ['初六：拔茅茹', '六二：包承', '六三：包羞', '九四：有命无咎', '九五：休否', '上九：倾否'] },
    13: { name: '天火同人', symbol: '☰☲', element: '金', interpretation: '志同道合，众人同心。宜团结合作，共谋大业。', yao: ['初九：同人于门', '六二：同人于宗', '九三：伏戎于莽', '九四：乘其墉', '九五：同人先号咷', '上九：同人于郊'] },
    14: { name: '火天大有', symbol: '☲☰', element: '火', interpretation: '大有收获，繁荣昌盛。宜谦虚谨慎，分享成果。', yao: ['初九：无交害', '九二：大车以载', '九三：公用亨于天子', '九四：匪其彭', '六五：厥孚交如', '上九：自天祐之'] },
    15: { name: '地山谦', symbol: '☷☶', element: '土', interpretation: '谦虚谨慎，低调做人。宜谦卑自守，不与人争。', yao: ['初六：谦谦君子', '六二：鸣谦', '九三：劳谦', '六四：撝谦', '六五：不富以其邻', '上六：鸣谦利用行师'] },
    16: { name: '雷地豫', symbol: '☳☷', element: '木', interpretation: '豫乐安逸，准备充分。宜未雨绸缪，不可懈怠。', yao: ['初六：鸣豫凶', '六二：介于石', '六三：盱豫悔', '九四：由豫大有得', '六五：贞疾', '上六：冥豫'] },
    17: { name: '泽雷随', symbol: '☱☳', element: '金', interpretation: '随顺时势，灵活变通。宜顺势而为，不可固执。', yao: ['初九：官有渝', '六二：系小子', '六三：系丈夫', '九四：随有获', '九五：孚于嘉', '上六：拘系之'] },
    18: { name: '山风蛊', symbol: '☶☴', element: '土', interpretation: '蛊惑混乱，需要整顿。宜革故鼎新，清理积弊。', yao: ['初六：干父之蛊', '九二：干母之蛊', '九三：干父之蛊小有悔', '六四：裕父之蛊', '六五：干父之蛊用誉', '上九：不事王侯'] },
    19: { name: '地泽临', symbol: '☷☱', element: '土', interpretation: '临事而惧，谨慎对待。宜亲力亲为，不可懈怠。', yao: ['初九：咸临', '九二：咸临吉', '六三：甘临', '六四：至临', '六五：知临', '上六：敦临'] },
    20: { name: '风地观', symbol: '☴☷', element: '木', interpretation: '观察思考，审慎判断。宜静心观察，不可轻动。', yao: ['初六：童观', '六二：窥观', '六三：观我生', '六四：观国之光', '九五：观我生', '上九：观其生'] },
    21: { name: '火雷噬嗑', symbol: '☲☳', element: '火', interpretation: '咬合咀嚼，克服困难。宜坚决果断，清除障碍。', yao: ['初九：屦校灭趾', '六二：噬肤灭鼻', '六三：噬腊肉', '九四：噬干胏', '六五：噬干肉', '上九：何校灭耳'] },
    22: { name: '山火贲', symbol: '☶☲', element: '土', interpretation: '文饰美化，注重外表。宜内外兼修，不可虚浮。', yao: ['初九：贲其趾', '六二：贲其须', '九三：贲如濡如', '六四：贲如皤如', '六五：贲于丘园', '上九：白贲'] },
    23: { name: '山地剥', symbol: '☶☷', element: '土', interpretation: '剥落消减，阳气将尽。宜守正待时，不可妄动。', yao: ['初六：剥床以足', '六二：剥床以辨', '六三：剥之无咎', '六四：剥床以肤', '六五：贯鱼', '上九：硕果不食'] },
    24: { name: '地雷复', symbol: '☷☳', element: '土', interpretation: '复归正道，阳气初生。宜重新开始，把握生机。', yao: ['初九：不远复', '六二：休复吉', '六三：频复', '六四：中行独复', '六五：敦复无悔', '上六：迷复凶'] },
    25: { name: '天雷无妄', symbol: '☰☳', element: '金', interpretation: '无妄之灾，意外发生。宜守正安分，不可妄求。', yao: ['初九：无妄往吉', '六二：不耕获', '六三：无妄之灾', '九四：可贞无咎', '九五：无妄之疾', '上九：无妄行'] },
    26: { name: '山天大畜', symbol: '☶☰', element: '土', interpretation: '大有积蓄，德才兼备。宜厚积薄发，不可急躁。', yao: ['初九：有厉利已', '九二：舆说輹', '九三：良马逐', '六四：童牛之牿', '六五：豮豕之牙', '上九：何天之衢'] },
    27: { name: '山雷颐', symbol: '☶☳', element: '土', interpretation: '颐养身心，注重养生。宜调养身心，不可过度。', yao: ['初九：舍尔灵龟', '六二：颠颐', '六三：拂颐', '六四：颠颐吉', '六五：拂经', '上九：由颐'] },
    28: { name: '泽风大过', symbol: '☱☴', element: '金', interpretation: '过犹不及，负担过重。宜量力而行，不可强求。', yao: ['初六：藉用白茅', '九二：枯杨生稊', '九三：栋桡凶', '九四：栋隆吉', '九五：枯杨生华', '上六：过涉灭顶'] },
    29: { name: '坎为水', symbol: '☵', element: '水', interpretation: '重重险阻，困难重重。宜谨慎小心，不可冒进。', yao: ['初六：习坎入坎', '九二：坎有险', '六三：来之坎坎', '六四：樽酒簋贰', '九五：坎不盈', '上六：系用徽纆'] },
    30: { name: '离为火', symbol: '☲', element: '火', interpretation: '光明照耀，热情似火。宜积极进取，不可急躁。', yao: ['初九：履错然', '六二：黄离元吉', '九三：日昃之离', '九四：突如其来', '六五：出涕沱若', '上九：王用出征'] },
    31: { name: '泽山咸', symbol: '☱☶', element: '金', interpretation: '感应相通，情感交流。宜真诚相待，不可虚伪。', yao: ['初六：咸其拇', '六二：咸其腓', '九三：咸其股', '九四：贞吉悔亡', '九五：咸其脢', '上六：咸其辅颊舌'] },
    32: { name: '雷风恒', symbol: '☳☴', element: '木', interpretation: '恒久不变，持之以恒。宜坚持不懈，不可半途而废。', yao: ['初六：浚恒', '九二：悔亡', '九三：不恒其德', '九四：田无禽', '六五：恒其德', '上六：振恒凶'] },
    33: { name: '天山遁', symbol: '☰☶', element: '金', interpretation: '遁世隐居，退避三舍。宜韬光养晦，不可强求。', yao: ['初六：遁尾厉', '六二：执之用黄牛', '九三：系遁', '九四：好遁', '九五：嘉遁', '上九：肥遁'] },
    34: { name: '雷天大壮', symbol: '☳☰', element: '木', interpretation: '壮大强盛，气势如虹。宜谨慎行事，不可骄傲。', yao: ['初九：壮于趾', '九二：贞吉', '九三：小人用壮', '九四：贞吉悔亡', '六五：丧羊于易', '上六：羝羊触藩'] },
    35: { name: '火地晋', symbol: '☲☷', element: '火', interpretation: '晋升进步，蒸蒸日上。宜积极进取，不可懈怠。', yao: ['初六：晋如摧如', '六二：晋如愁如', '六三：众允', '九四：晋如鼫鼠', '六五：悔亡', '上九：晋其角'] },
    36: { name: '地火明夷', symbol: '☷☲', element: '土', interpretation: '光明受损，艰难困苦。宜韬光养晦，等待时机。', yao: ['初九：明夷于飞', '六二：明夷夷于左股', '九三：明夷于南狩', '六四：入于左腹', '六五：箕子之明夷', '上六：不明晦'] },
    37: { name: '风火家人', symbol: '☴☲', element: '木', interpretation: '家人和睦，家庭温馨。宜重视家庭，团结和睦。', yao: ['初九：闲有家', '六二：无攸遂', '九三：家人嗃嗃', '六四：富家', '九五：王假有家', '上九：有孚威如'] },
    38: { name: '火泽睽', symbol: '☲☱', element: '火', interpretation: '睽违背离，意见不合。宜求同存异，不可强求一致。', yao: ['初九：悔亡', '九二：遇主于巷', '六三：见舆曳', '九四：睽孤', '六五：悔亡', '上九：睽孤'] },
    39: { name: '水山蹇', symbol: '☵☶', element: '水', interpretation: '蹇滞困难，举步维艰。宜等待时机，不可冒进。', yao: ['初六：往蹇来誉', '六二：王臣蹇蹇', '九三：往蹇来反', '六四：往蹇来连', '九五：大蹇朋来', '上六：往蹇来硕'] },
    40: { name: '雷水解', symbol: '☳☵', element: '木', interpretation: '解除困难，化解矛盾。宜积极主动，解决问题。', yao: ['初六：无咎', '九二：田获三狐', '六三：负且乘', '九四：解而拇', '六五：君子维有解', '上六：公用射隼'] },
    41: { name: '山泽损', symbol: '☶☱', element: '土', interpretation: '损上益下，舍己为人。宜适度牺牲，不可过度。', yao: ['初九：已事遄往', '九二：利贞', '六三：三人行', '六四：损其疾', '六五：或益之', '上九：弗损益之'] },
    42: { name: '风雷益', symbol: '☴☳', element: '木', interpretation: '增益进步，受益良多。宜积极进取，不可懈怠。', yao: ['初九：利用为大作', '六二：或益之', '六三：益之用凶事', '六四：中行告公', '九五：有孚惠心', '上九：莫益之'] },
    43: { name: '泽天夬', symbol: '☱☰', element: '金', interpretation: '决断果敢，清除小人。宜果断决策，不可犹豫。', yao: ['初九：壮于前趾', '九二：惕号', '九三：壮于頄', '九四：臀无肤', '九五：苋陆夬夬', '上六：无号'] },
    44: { name: '天风姤', symbol: '☰☴', element: '金', interpretation: '邂逅相遇，意外结缘。宜谨慎对待，不可轻信。', yao: ['初六：系于金柅', '九二：包有鱼', '九三：臀无肤', '九四：包无鱼', '九五：以杞包瓜', '上九：姤其角'] },
    45: { name: '泽地萃', symbol: '☱☷', element: '金', interpretation: '荟萃聚集，人才济济。宜团结合作，不可孤立。', yao: ['初六：有孚不终', '六二：引吉', '六三：萃如嗟如', '九四：大吉', '九五：萃有位', '上六：赍咨涕洟'] },
    46: { name: '地风升', symbol: '☷☴', element: '土', interpretation: '上升进步，步步高升。宜循序渐进，不可急躁。', yao: ['初六：允升', '九二：孚乃利用禴', '九三：升虚邑', '六四：王用亨于岐山', '六五：贞吉', '上六：冥升'] },
    47: { name: '泽水困', symbol: '☱☵', element: '金', interpretation: '困顿艰难，处境困难。宜坚守正道，等待时机。', yao: ['初六：臀困于株木', '九二：困于酒食', '六三：困于石', '九四：来徐徐', '九五：劓刖', '上六：困于葛藟'] },
    48: { name: '水风井', symbol: '☵☴', element: '水', interpretation: '井养不穷，源源不断。宜持续努力，不可间断。', yao: ['初六：井泥不食', '九二：井谷射鲋', '九三：井渫不食', '六四：井甃', '九五：井冽', '上六：井收'] },
    49: { name: '泽火革', symbol: '☱☲', element: '金', interpretation: '变革革新，除旧布新。宜顺势改革，不可守旧。', yao: ['初九：巩用黄牛', '六二：已日乃革之', '九三：征凶', '九四：悔亡', '九五：大人虎变', '上六：君子豹变'] },
    50: { name: '火风鼎', symbol: '☲☴', element: '火', interpretation: '鼎新革故，稳固发展。宜稳重行事，不可轻浮。', yao: ['初六：鼎颠趾', '九二：鼎有实', '九三：鼎耳革', '九四：鼎折足', '六五：鼎黄耳', '上九：鼎玉铉'] },
    51: { name: '震为雷', symbol: '☳', element: '木', interpretation: '震动震惊，变故发生。宜冷静应对，不可慌乱。', yao: ['初九：震来虩虩', '六二：震来厉', '六三：震苏苏', '九四：震遂泥', '六五：震往来', '上六：震索索'] },
    52: { name: '艮为山', symbol: '☶', element: '土', interpretation: '静止停止，稳重如山。宜静待时机，不可妄动。', yao: ['初六：艮其趾', '六二：艮其腓', '九三：艮其限', '六四：艮其身', '六五：艮其辅', '上九：敦艮'] },
    53: { name: '风山渐', symbol: '☴☶', element: '木', interpretation: '循序渐进，逐步发展。宜稳步前进，不可急躁。', yao: ['初六：鸿渐于干', '六二：鸿渐于磐', '九三：鸿渐于陆', '六四：鸿渐于木', '九五：鸿渐于陵', '上九：鸿渐于陆'] },
    54: { name: '雷泽归妹', symbol: '☳☱', element: '木', interpretation: '归妹嫁娶，情感结合。宜慎重对待，不可冲动。', yao: ['初九：归妹以娣', '九二：眇能视', '六三：归妹以须', '九四：归妹愆期', '六五：帝乙归妹', '上六：女承筐'] },
    55: { name: '雷火丰', symbol: '☳☲', element: '木', interpretation: '丰盛富足，事业有成。宜谦虚谨慎，不可骄傲。', yao: ['初九：遇其配主', '六二：丰其蔀', '九三：丰其沛', '九四：丰其蔀', '六五：来章', '上六：丰其屋'] },
    56: { name: '火山旅', symbol: '☶☲', element: '土', interpretation: '旅行在外，漂泊不定。宜谨慎小心，不可大意。', yao: ['初六：旅琐琐', '六二：旅即次', '九三：旅焚其次', '九四：旅于处', '六五：射雉', '上九：鸟焚其巢'] },
    57: { name: '巽为风', symbol: '☴', element: '木', interpretation: '风顺而入，柔顺适应。宜灵活变通，不可固执。', yao: ['初六：进退', '九二：巽在床下', '九三：频巽', '六四：悔亡', '九五：贞吉', '上九：巽在床下'] },
    58: { name: '兑为泽', symbol: '☱', element: '金', interpretation: '泽润万物，喜悦和谐。宜和睦相处，不可争执。', yao: ['初九：和兑', '九二：孚兑', '六三：来兑', '九四：商兑', '九五：孚于剥', '上六：引兑'] },
    59: { name: '风水涣', symbol: '☴☵', element: '木', interpretation: '涣散分离，人心离散。宜凝聚人心，不可分裂。', yao: ['初六：用拯马壮', '九二：涣奔其机', '六三：涣其躬', '六四：涣其群', '九五：涣汗其大号', '上九：涣其血'] },
    60: { name: '水泽节', symbol: '☵☱', element: '水', interpretation: '节制约束，适度而行。宜自我约束，不可放纵。', yao: ['初九：不出户庭', '九二：不出门庭', '六三：不节若', '六四：安节', '九五：甘节', '上六：苦节'] },
    61: { name: '风泽中孚', symbol: '☴☱', element: '木', interpretation: '诚信中正，言行一致。宜诚实守信，不可虚伪。', yao: ['初九：虞吉', '九二：鸣鹤在阴', '六三：得敌', '六四：月几望', '九五：有孚挛如', '上九：翰音登于天'] },
    62: { name: '雷山小过', symbol: '☳☶', element: '木', interpretation: '小有过越，稍有过失。宜谨慎小心，不可大意。', yao: ['初六：飞鸟以凶', '六二：过其祖', '九三：弗过防之', '九四：无咎', '六五：密云不雨', '上六：弗遇过之'] },
    63: { name: '水火既济', symbol: '☵☲', element: '水', interpretation: '事已成功，大功告成。宜守成保业，不可骄傲。', yao: ['初九：曳其轮', '六二：妇丧其茀', '九三：高宗伐鬼方', '六四：繻有衣袽', '九五：东邻杀牛', '上六：濡其首'] },
    64: { name: '火水未济', symbol: '☲☵', element: '火', interpretation: '事未成功，仍需努力。宜继续奋斗，不可放弃。', yao: ['初六：濡其尾', '九二：曳其轮', '六三：未济征凶', '九四：贞吉悔亡', '六五：贞吉', '上九：有孚于饮酒'] }
};

// ============================================
// 塔罗牌数据 - 22 张大阿卡纳
// ============================================
const tarotCards = [
    { id: 0, name: '愚者', symbol: '🃏', meaning: '新的开始、冒险、天真', reversed: '鲁莽、冒险、愚蠢', element: '风' },
    { id: 1, name: '魔术师', symbol: '🎩', meaning: '创造力、技能、自信', reversed: '欺骗、无能、自负', element: '风' },
    { id: 2, name: '女祭司', symbol: '🌙', meaning: '直觉、智慧、神秘', reversed: '肤浅、冷漠、无知', element: '水' },
    { id: 3, name: '皇后', symbol: '👑', meaning: '丰饶、母爱、自然', reversed: '依赖、放纵、贫瘠', element: '土' },
    { id: 4, name: '皇帝', symbol: '🏛️', meaning: '权威、结构、控制', reversed: '专制、僵化、无能', element: '火' },
    { id: 5, name: '教皇', symbol: '⛪', meaning: '传统、信仰、指导', reversed: '叛逆、 unconventional、无知', element: '土' },
    { id: 6, name: '恋人', symbol: '💕', meaning: '爱情、选择、和谐', reversed: '不和、犹豫、分离', element: '风' },
    { id: 7, name: '战车', symbol: '🐎', meaning: '胜利、意志、决心', reversed: '失败、缺乏方向、攻击性', element: '水' },
    { id: 8, name: '力量', symbol: '🦁', meaning: '勇气、耐心、控制', reversed: '软弱、 insecurity、 raw emotion', element: '火' },
    { id: 9, name: '隐士', symbol: '🏔️', meaning: '内省、孤独、智慧', reversed: '孤立、孤独、退缩', element: '土' },
    { id: 10, name: '命运之轮', symbol: '🎡', meaning: '变化、周期、命运', reversed: '坏运气、抵抗变化、打破周期', element: '火' },
    { id: 11, name: '正义', symbol: '⚖️', meaning: '公平、真理、法律', reversed: '不公平、不诚实、缺乏问责', element: '风' },
    { id: 12, name: '倒吊人', symbol: '🙃', meaning: '牺牲、新视角、等待', reversed: '无谓的牺牲、拖延、利己', element: '水' },
    { id: 13, name: '死神', symbol: '💀', meaning: '结束、转变、过渡', reversed: '抵抗改变、停滞、 decay', element: '水' },
    { id: 14, name: '节制', symbol: '🏺', meaning: '平衡、适度、耐心', reversed: '失衡、过度、 hastiness', element: '火' },
    { id: 15, name: '恶魔', symbol: '😈', meaning: '束缚、物质主义、性欲', reversed: '打破束缚、恢复力量、觉醒', element: '土' },
    { id: 16, name: '高塔', symbol: '⚡', meaning: '突然变化、启示、觉醒', reversed: '避免灾难、恐惧变化、延迟', element: '火' },
    { id: 17, name: '星星', symbol: '⭐', meaning: '希望、灵感、平静', reversed: '绝望、缺乏信心、 discouragement', element: '风' },
    { id: 18, name: '月亮', symbol: '🌕', meaning: '幻觉、恐惧、潜意识', reversed: '释放恐惧、 clarity、 truth revealed', element: '水' },
    { id: 19, name: '太阳', symbol: '☀️', meaning: '快乐、成功、活力', reversed: '暂时沮丧、缺乏成功、 sadness', element: '火' },
    { id: 20, name: '审判', symbol: '🎺', meaning: '重生、召唤、宽恕', reversed: '自我怀疑、拒绝召唤、 failure to learn', element: '火' },
    { id: 21, name: '世界', symbol: '🌍', meaning: '完成、成就、旅行', reversed: '缺乏 closure、 delays、 emptiness', element: '土' }
];

// 三张牌阵位置含义
const spreadPositions = [
    { name: '过去', description: '影响当前状况的过去因素' },
    { name: '现在', description: '当前的状况和挑战' },
    { name: '未来', description: '可能的发展趋势和建议' }
];

// ============================================
// 全局状态
// ============================================
let liuyaoResult = null;
let tarotSpread = [];
let cardsDrawn = 0;

// ============================================
// 六爻起卦 - 基于时间
// ============================================
function castLiuYao() {
    const now = new Date();
    
    // 基于时间生成卦象
    const year = now.getFullYear();
    const month = now.getMonth() + 1;
    const day = now.getDate();
    const hour = now.getHours();
    
    // 计算上卦和下卦
    const upper = (year + month + day) % 8;
    const lower = (year + month + day + hour) % 8;
    
    // 计算动爻
    const movingYao = (year + month + day + hour) % 6;
    
    // 生成卦序号 (1-64)
    const hexagramNum = upper * 8 + lower;
    const hexagram = hexagrams[hexagramNum] || hexagrams[1];
    
    // 生成六爻（从下到上）
    const yaoLines = [];
    for (let i = 0; i < 6; i++) {
        const isYang = ((hexagramNum >> i) & 1) === 1;
        const isMoving = (i === movingYao);
        yaoLines.push({ isYang, isMoving, position: i + 1 });
    }
    
    liuyaoResult = {
        hexagram: hexagram,
        hexagramNum: hexagramNum,
        yaoLines: yaoLines,
        movingYao: movingYao + 1,
        timestamp: now.toLocaleString('zh-CN')
    };
    
    displayLiuYao();
}

// ============================================
// 显示六爻结果
// ============================================
function displayLiuYao() {
    const resultDiv = document.getElementById('yaocao-result');
    const guaNameDiv = document.getElementById('gua-name');
    const guaSymbolDiv = document.getElementById('gua-symbol');
    const yaoLinesDiv = document.getElementById('yao-lines');
    const interpretationDiv = document.getElementById('gua-interpretation');
    
    guaNameDiv.textContent = liuyaoResult.hexagram.name;
    guaSymbolDiv.textContent = liuyaoResult.hexagram.symbol;
    
    // 显示六爻
    let yaoHTML = '';
    for (let i = 5; i >= 0; i--) {
        const yao = liuyaoResult.yaoLines[i];
        const symbol = yao.isYang ? '━━━' : '━ ━';
        const moving = yao.isMoving ? ' ⚡ 动爻' : '';
        yaoHTML += `
            <div class="yao-line">
                <span class="yao-num">${['上','五','四','三','二','初'][i]}</span>
                <span class="yao-symbol">${symbol}${moving}</span>
                <span style="color: #8b7355; font-size: 0.9em;">${liuyaoResult.hexagram.yao[i]}</span>
            </div>
        `;
    }
    yaoLinesDiv.innerHTML = yaoHTML;
    
    // 显示解读
    interpretationDiv.innerHTML = `
        <h4>卦象解读</h4>
        <p><strong>${liuyaoResult.hexagram.name}</strong> - ${liuyaoResult.hexagram.interpretation}</p>
        <p style="margin-top: 10px; color: #8b7355; font-size: 0.9em;">动爻：第${liuyaoResult.movingYao}爻</p>
        <p style="margin-top: 10px; color: #8b7355; font-size: 0.9em;">起卦时间：${liuyaoResult.timestamp}</p>
    `;
    
    resultDiv.style.display = 'block';
    
    // 检查是否可以显示综合解读
    checkSynthesis();
}

// ============================================
// 塔罗抽牌
// ============================================
function initTarotDeck() {
    const deckDiv = document.getElementById('tarot-deck');
    deckDiv.innerHTML = '';
    
    // 创建 22 张牌背
    for (let i = 0; i < 22; i++) {
        const cardBack = document.createElement('div');
        cardBack.className = 'tarot-card-back';
        cardBack.onclick = () => drawCard(i);
        deckDiv.appendChild(cardBack);
    }
}

function drawCard(cardIndex) {
    if (cardsDrawn >= 3) return;
    
    const cardBacks = document.querySelectorAll('.tarot-card-back');
    cardBacks[cardIndex].classList.add('disabled');
    
    // 随机选择一张牌（不重复）
    let availableCards = tarotCards.filter((_, idx) => 
        !tarotSpread.some(spread => spread.card.id === tarotCards[idx].id)
    );
    
    if (availableCards.length === 0) return;
    
    const selectedCard = availableCards[Math.floor(Math.random() * availableCards.length)];
    const isReversed = Math.random() > 0.5;
    
    tarotSpread.push({
        card: selectedCard,
        position: spreadPositions[cardsDrawn],
        isReversed: isReversed
    });
    
    cardsDrawn++;
    
    displaySpread();
    
    if (cardsDrawn >= 3) {
        displayTarotInterpretation();
        checkSynthesis();
    }
}

function displaySpread() {
    const spreadDiv = document.getElementById('spread-area');
    spreadDiv.innerHTML = '';
    
    tarotSpread.forEach((spread, index) => {
        const cardDiv = document.createElement('div');
        cardDiv.className = `spread-card ${spread.isReversed ? 'reversed' : ''}`;
        cardDiv.innerHTML = `
            <div class="card-position">${spread.position.name}</div>
            <div class="card-symbol">${spread.card.symbol}</div>
            <div class="card-name">${spread.card.name}</div>
            <div class="card-orientation">${spread.isReversed ? '逆位' : '正位'}</div>
        `;
        spreadDiv.appendChild(cardDiv);
    });
}

function displayTarotInterpretation() {
    const interpretationDiv = document.getElementById('tarot-interpretation');
    
    let html = '<h4>塔罗牌解读</h4>';
    
    tarotSpread.forEach((spread, index) => {
        const meaning = spread.isReversed ? spread.card.reversed : spread.card.meaning;
        html += `
            <p><strong>${spread.position.name} - ${spread.card.name}${spread.isReversed ? '（逆位）' : ''}</strong></p>
            <p style="color: #c9b896; margin-left: 10px;">${meaning}</p>
        `;
    });
    
    interpretationDiv.innerHTML = html;
    interpretationDiv.style.display = 'block';
}

// ============================================
// 综合解读
// ============================================
function checkSynthesis() {
    if (liuyaoResult && tarotSpread.length >= 3) {
        displaySynthesis();
    }
}

function displaySynthesis() {
    const section = document.getElementById('synthesis-section');
    const content = document.getElementById('synthesis-content');
    
    // 生成综合解读
    const synthesis = generateSynthesis();
    
    content.innerHTML = synthesis;
    section.style.display = 'block';
    section.scrollIntoView({ behavior: 'smooth' });
}

function generateSynthesis() {
    const gua = liuyaoResult.hexagram;
    const past = tarotSpread[0];
    const present = tarotSpread[1];
    const future = tarotSpread[2];
    
    // 元素对应
    const elementMap = {
        '金': '西方、秋季、收敛',
        '木': '东方、春季、生长',
        '水': '北方、冬季、流动',
        '火': '南方、夏季、热情',
        '土': '中央、四季、承载'
    };
    
    const guaElement = elementMap[gua.element] || '';
    
    return `
        <div style="margin-bottom: 20px;">
            <h4 style="color: #d4af37;">📜 六爻卦象</h4>
            <p><strong>${gua.name}</strong>（${gua.element} - ${guaElement}）</p>
            <p>${gua.interpretation}</p>
        </div>
        
        <div style="margin-bottom: 20px;">
            <h4 style="color: #d4af37;">🔮 塔罗三牌阵</h4>
            <p><strong>过去：</strong>${past.card.name}${past.isReversed ? '（逆位）' : ''} - ${past.isReversed ? past.card.reversed : past.card.meaning}</p>
            <p><strong>现在：</strong>${present.card.name}${present.isReversed ? '（逆位）' : ''} - ${present.isReversed ? present.card.reversed : present.card.meaning}</p>
            <p><strong>未来：</strong>${future.card.name}${future.isReversed ? '（逆位）' : ''} - ${future.isReversed ? future.card.reversed : future.card.meaning}</p>
        </div>
        
        <div style="margin-bottom: 20px;">
            <h4 style="color: #d4af37;">🌙 综合解读</h4>
            <p>六爻卦象显示${gua.interpretation.split('。')[0]}，而塔罗牌阵揭示了从${past.card.name}到${future.card.name}的发展轨迹。</p>
            <p>过去的影响（${past.card.name}）与当前卦象${gua.name}相呼应，${present.card.name}反映了当下的核心课题，${future.card.name}则指明了可能的方向。</p>
            <p style="color: #d4af37; font-weight: bold; margin-top: 15px;">建议：结合六爻的智慧与塔罗的指引，${gua.interpretation.split('。')[1] || '保持内心的平静与清明，顺势而为。'}</p>
        </div>
        
        <p style="color: #8b7355; font-size: 0.9em; text-align: center; margin-top: 20px;">
            ✨ 占卜结果仅供娱乐参考，真正的命运掌握在自己手中 ✨
        </p>
    `;
}

// ============================================
// 重置
// ============================================
function resetAll() {
    liuyaoResult = null;
    tarotSpread = [];
    cardsDrawn = 0;
    
    document.getElementById('yaocao-result').style.display = 'none';
    document.getElementById('tarot-deck').innerHTML = '';
    document.getElementById('spread-area').innerHTML = '';
    document.getElementById('tarot-interpretation').style.display = 'none';
    document.getElementById('synthesis-section').style.display = 'none';
    
    initTarotDeck();
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ============================================
// 初始化
// ============================================
document.addEventListener('DOMContentLoaded', () => {
    initTarotDeck();
});
