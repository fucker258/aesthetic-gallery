/* ========== 数据源 ========== */
const SITE_DATA = {
    films: [
        {
            title: '东京物语',
            titleEn: 'Tokyo Story',
            year: 1953,
            director: '小津安二郎',
            country: '日本',
            img: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=400&h=533&fit=crop',
            desc: '小津安二郎镜头下的家庭悲欢，是东方美学最克制的表达。那些低角度镜头、静默的空镜，以及人与人之间含蓄的情感，构成了一首关于生命流转的散文诗。',
            detail: '导演: 小津安二郎 | 主演: 笠智众、原节子\n奖项: 伦敦电影节最佳影片\n影响: 被《视与听》杂志评为影史最伟大电影之一'
        },
        {
            title: '公民凯恩',
            titleEn: 'Citizen Kane',
            year: 1941,
            director: '奥逊·威尔斯',
            country: '美国',
            img: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=400&h=533&fit=crop',
            desc: '电影语言的革命之作。深焦摄影、非线性叙事、升降镜头的开创性使用，让这部处女作至今仍是电影学院的教材。玫瑰花瓣飘落的结尾，道尽人一生的孤独与遗憾。',
            detail: '导演: 奥逊·威尔斯 | 摄影: 格雷格·托兰德\n奖项: 奥斯卡最佳原创剧本\nAFI百年百大电影第一名'
        },
        {
            title: '2001太空漫游',
            titleEn: '2001: A Space Odyssey',
            year: 1968,
            director: '斯坦利·库布里克',
            country: '美国 / 英国',
            img: 'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=400&h=533&fit=crop',
            desc: '库布里克用极致的视觉奇观和哲学叙事，将电影提升至形而上的高度。从猿人抛向空中的骨头到太空中的古典乐，每一帧都是对人类文明的叩问。',
            detail: '导演: 斯坦利·库布里克 | 编剧: 库布里克 & 阿瑟·C·克拉克\n奥斯卡最佳视觉效果奖\n被广泛认为是影史最伟大的科幻电影'
        },
        {
            title: '八部半',
            titleEn: '8½',
            year: 1963,
            director: '费德里科·费里尼',
            country: '意大利',
            img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=533&fit=crop',
            desc: '费里尼的内心独白，将电影、记忆、梦境与现实无缝交织。马戏团般的光影中，导演圭多的困境是所有创作者的共同宿命。',
            detail: '导演: 费德里科·费里尼 | 主演: 马塞洛·马斯楚安尼\n奥斯卡最佳外语片\n《视与听》影史十大电影之一'
        },
        {
            title: '花样年华',
            titleEn: 'In the Mood for Love',
            year: 2000,
            director: '王家卫',
            country: '中国香港',
            img: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=400&h=533&fit=crop',
            desc: '东方情欲美学的巅峰。旗袍、窄巷、昏黄路灯、浓稠的配乐，王家卫将一场压抑的爱情拍得如此缠绵悱恻。那句"如果多一张船票，你会不会跟我走"成为一代人的记忆。',
            detail: '导演: 王家卫 | 摄影: 杜可风、李屏宾\n主演: 梁朝伟、张曼玉\n戛纳电影节最佳男主角（梁朝伟）'
        },
        {
            title: '七武士',
            titleEn: 'Seven Samurai',
            year: 1954,
            director: '黑泽明',
            country: '日本',
            img: 'https://images.unsplash.com/photo-1505682634904-d7c8d95cdc50?w=400&h=533&fit=crop',
            desc: '黑泽明的史诗杰作，将武士道精神与人性洞察完美融合。雨中决战的长镜头、群像塑造的深度、节奏把控的精准，定义了动作电影的语法。',
            detail: '导演: 黑泽明 | 编剧: 黑泽明、桥本忍、小国英雄\n威尼斯电影节银狮奖\n影响《星球大战》《豪勇七蛟龙》等无数作品'
        },
        {
            title: '窃听风暴',
            titleEn: 'The Lives of Others',
            year: 2006,
            director: '弗洛里安·亨克尔·冯·多纳斯马尔克',
            country: '德国',
            img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=533&fit=crop',
            desc: '在集权的阴影下，一个秘密警察如何被艺术与人性唤醒。柏林墙倒塌前的东德，沉默的守护比呐喊更有力量。',
            detail: '导演: 弗洛里安·亨克尔·冯·多纳斯马尔克\n奥斯卡最佳外语片\n德国电影奖最佳影片等七项大奖'
        },
        {
            title: '千年女优',
            titleEn: 'Millennium Actress',
            year: 2001,
            director: '今敏',
            country: '日本',
            img: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=400&h=533&fit=crop',
            desc: '今敏用蒙太奇跨越千年时空，在现实与电影的交织中追寻永恒的执念。动画美学的极致，一段关于爱的动人寓言。',
            detail: '导演: 今敏 | 配乐: 平泽进\n获奖: 加拿大奇幻电影节最佳动画\n被评为21世纪最佳动画电影之一'
        }
    ],

    books: [
        {
            title: '百年孤独',
            author: '加西亚·马尔克斯',
            year: 1967,
            country: '哥伦比亚',
            img: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=400&h=533&fit=crop',
            desc: '魔幻现实主义的巅峰。马孔多小镇的百年兴衰，布恩迪亚家族七代人的命运轮回，马尔克斯用绚烂的文字建造了一座只能被飓风抹去的城池。',
            detail: '诺奖得主加西亚·马尔克斯代表作\n被誉为"20世纪最伟大的小说之一"\n被翻译成40多种语言，全球销量超5000万册'
        },
        {
            title: '追忆似水年华',
            author: '马塞尔·普鲁斯特',
            year: 1913,
            country: '法国',
            img: 'https://images.unsplash.com/photo-1474932430478-367dbb6832c1?w=400&h=533&fit=crop',
            desc: '意识流文学的丰碑。一块玛德琳蛋糕的气味，打开了记忆的闸门。普鲁斯特用极致的细腻书写时间、爱情、艺术与死亡，教会我们如何"真正地阅读"。',
            detail: '共七卷，历时14年完成\n伍尔夫、乔伊斯并称意识流三巨头\n"生命是一连串散落的珠子，唯有回忆将其串联"'
        },
        {
            title: '红楼梦',
            author: '曹雪芹',
            year: 1791,
            country: '中国',
            img: 'https://images.unsplash.com/photo-1528360983277-13d401cdc186?w=400&h=533&fit=crop',
            desc: '中国文学的最高峰。大观园里的青春挽歌，诗社联句、葬花焚稿、闺阁闲情之下，是繁华尽头的荒凉与"白茫茫大地真干净"的透彻。',
            detail: '中国古代四大名著之首\n"红学"已成为一门独立学科\n鲁迅: "自有《红楼梦》出来以后，传统的思想和写法都打破了"'
        },
        {
            title: '卡拉马佐夫兄弟',
            author: '陀思妥耶夫斯基',
            year: 1880,
            country: '俄罗斯',
            img: 'https://images.unsplash.com/photo-1513001900722-370f803f498d?w=400&h=533&fit=crop',
            desc: '关于信仰、自由与灵魂的终极拷问。陀思妥耶夫斯基将人类最幽暗的内心深渊与最崇高的精神追求置于同一舞台，在弑父的罪孽中探索救赎之路。',
            detail: '陀思妥耶夫斯基最后一部小说\n弗洛伊德称其为"史上最伟大的小说"\n影响整个20世纪文学与哲学'
        },
        {
            title: '雪国',
            author: '川端康成',
            year: 1947,
            country: '日本',
            img: 'https://images.unsplash.com/photo-1474932430478-367dbb6832c1?w=400&h=533&fit=crop',
            desc: '物哀美学的极致呈现。雪国列车上，岛村与驹子的邂逅如同一场清冷而热烈的梦。川端康成用近乎透明的文字，捕捉了瞬间之美的永恒。',
            detail: '川端康成诺奖获奖作品\n"以敏锐的感受和高超的叙事技巧，表现了日本人的精神实质"\n新感觉派文学代表作'
        },
        {
            title: '局外人',
            author: '阿尔贝·加缪',
            year: 1942,
            country: '法国',
            img: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=400&h=533&fit=crop',
            desc: '存在主义的经典。默尔索在母亲葬礼上没有哭泣，便因此被判处死刑。加缪用冷峻的笔触揭示了社会的荒诞，也给出了面对荒诞的态度：清醒地活着。',
            detail: '加缪26岁完成，1957年获诺贝尔文学奖\n"在我们内心深处，一切都没有改变"\n加缪: "荒诞当道，爱拯救之"'
        }
    ],

    poetry: [
        {
            title: '我独自漫游如云',
            author: '威廉·华兹华斯',
            source: '《抒情歌谣集》',
            text: `我独自漫游如云
在山丘与谷地之间飘浮
忽然我望见一群
一大片金色的水仙
在湖畔，在树荫下
随风起舞，翻飞不停

连绵如银河中的繁星
闪烁发光，延绵不绝
它们沿着海湾的边缘
延伸成无尽的一行
我一眼望见万千花朵
欢快地摇动着它们的花冠`,
            desc: '湖畔派诗人的代表作，将自然之美升华为心灵的永恒财富。'
        },
        {
            title: '春江花月夜',
            author: '张若虚',
            source: '《全唐诗》',
            text: `春江潮水连海平，海上明月共潮生。
滟滟随波千万里，何处春江无月明！
江流宛转绕芳甸，月照花林皆似霰。
空里流霜不觉飞，汀上白沙看不见。

江天一色无纤尘，皎皎空中孤月轮。
江畔何人初见月？江月何年初照人？
人生代代无穷已，江月年年望相似。
不知江月待何人，但见长江送流水。`,
            desc: '"孤篇压倒全唐"之作。张若虚仅存两首诗，而这一首便将宇宙意识与生命情感融为一炉。'
        },
        {
            title: '当你老了',
            author: '威廉·巴特勒·叶芝',
            source: '《苇间风》',
            text: `当你老了，头发花白，睡意沉沉
在炉火旁打盹，请取下这部诗歌
慢慢读，回想你过去眼神的柔和
回想它们昔日阴影的浓重

多少人爱你青春欢畅的时辰
爱慕你的美丽，假意或真心
只有一个人爱你那朝圣者的灵魂
爱你衰老了的脸上痛苦的皱纹

垂下头来，在红光闪耀的炉火旁
凄然地轻轻诉说那爱情的消逝
在头顶的山上它缓缓踱着步子
在一群星星中间隐藏着脸庞`,
            desc: '叶芝献给毛德·冈的传世情诗，将对爱情的忠诚超越时间的限制。'
        },
        {
            title: '跨越星辰的孤独',
            author: '艾米莉·狄金森',
            source: '狄金森诗全集',
            text: `我栖息于可能性之中——
一座比散文更美的房子——
拥有更多的窗——
门——更高级——

房间里如雪松般明亮
视野延伸到永恒
一个永恒的屋顶
天空的穹顶——

访客——最美丽的一群——
扩展开我狭小的领地——
我张开窄小的双手——
去拥抱无限——`,
            desc: '狄金森用简洁而震撼的语言，在孤独中构筑了无限广阔的精神王国。'
        },
        {
            title: '雨',
            author: '博尔赫斯',
            source: '《另一个，同一个》',
            text: `突然间黄昏变得明亮
因为此刻正有细雨在落下
或曾经落下。下雨
无疑是在过去发生的一件事

谁听见雨落下，谁就回想起
那个时候，幸福的命运向他呈现了
一朵叫做玫瑰的花
和它奇妙的，鲜红的色彩

这蒙住了窗玻璃的细雨
必将在被遗弃的郊外
在某个不存在的庭院里洗亮

架上的黑葡萄。潮湿的暮色
带给我一个声音，我渴望的声音
我的父亲回来了，他没有死去。`,
            desc: '博尔赫斯用一场雨连接了此刻与往昔，现实与记忆，消弭了生死界限。'
        },
        {
            title: '烦恼',
            author: '佩索阿',
            source: '《守夜人》',
            text: `我不快乐也不悲伤
这是诗的黄昏
窗外有轻轻的风
和远处模糊的声响

我不思考也不做梦
这是一个停驻的片刻
我感觉到我自己
像河流一样流淌

我什么也不是
也什么都是
我是我
也是所有我曾遇见的人`,
            desc: '佩索阿用"异名者"写作，在多重身份中探寻自我与存在的本质。'
        }
    ],

    photography: [
        {
            title: '多萝西娅·兰格',
            subtitle: '移民母亲',
            caption: '大萧条时期最具象征意义的影像',
            img: 'https://images.unsplash.com/photo-1504711434969-e33886168d8c?w=600&h=600&fit=crop',
            type: 'documentary'
        },
        {
            title: '安塞尔·亚当斯',
            subtitle: '月出',
            caption: '区域曝光法的完美实践',
            img: 'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=600&h=800&fit=crop',
            type: 'landscape'
        },
        {
            title: '亨利·卡蒂埃-布列松',
            subtitle: '决定性瞬间',
            caption: '街头摄影的黄金法则',
            img: 'https://images.unsplash.com/photo-1453728013993-6d66e9c9123a?w=800&h=600&fit=crop',
            type: 'street'
        },
        {
            title: '杉本博司',
            subtitle: '海景，时间的起源',
            caption: '极简主义与时间哲学的视觉表达',
            img: 'https://images.unsplash.com/photo-1505118380757-91f5f5632de0?w=600&h=600&fit=crop',
            type: 'minimal'
        },
        {
            title: '罗伯特·卡帕',
            subtitle: '战士之死',
            caption: '战争摄影最震撼的一帧',
            img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=600&fit=crop',
            type: 'war'
        },
        {
            title: '何藩',
            subtitle: '香港街市',
            caption: '东方街头光影诗意的集大成者',
            img: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=600&h=700&fit=crop',
            type: 'street'
        },
        {
            title: '薇薇安·迈尔',
            subtitle: '自拍像',
            caption: '隐居于市井的天才摄影师',
            img: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=600&h=600&fit=crop',
            type: 'portrait'
        },
        {
            title: '辛迪·舍曼',
            subtitle: '无题电影剧照',
            caption: '当代身份政治的视觉先声',
            img: 'https://images.unsplash.com/photo-1474932430478-367dbb6832c1?w=700&h=600&fit=crop',
            type: 'conceptual'
        }
    ]
};
