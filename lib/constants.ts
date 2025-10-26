export const navs: {
    label: string,
    url: string
}[] = [
    {
        label: "ホーム",
        url: "/"
    },
    {
        label: "ステージ企画",
        url: "/stage"
    },
    {
        label: "出店",
        url: "/exhibition"
    },
    {
        label: "会場マップ",
        url: "/map"
    },
    {
        label: "アクセス",
        url: "/access"
    },
]

export type Greeting = {
    imageUrl: string;
    name: string;
    body: string[]
}

// 実行委員長挨拶
export const chairpersonGreeting: Greeting = {
    imageUrl: "/human/chairperson.png",
    name: "産技祭実行委員会　委員長　伊藤　真弥",
    body: [
        "産技祭実行委員会　委員長　ご挨拶",
        " ",
        "産技祭にご来場いただき、誠にありがとうございます。",
        "今年は「To the world created by technology」をテーマに、日頃から研鑽を積み重ねてきた学生たちが、多彩な展示やイベントを準備いたしました。",
        "食品出店につきましても、昨年より多くの屋台が出店しております。",
        "この産技祭が皆様にとって有意義な時間となりますよう心より願い、最後までお楽しみいただければ幸いです。"
    ]
}

//
export const principalGreeting: Greeting = {
    imageUrl: "/human/principal.png",
    name: "東京都立産業技術高等専門学校 校長 吉澤 昌純",
    body: [
        "本校学校長 ご挨拶",
        "ようこそ、技術が革新的に進歩する未来を担う学生達の祭典、産技祭へ。",
        "今年のテーマはTo the world created by technology ~テクノロジーが生み出す世界へ~。",
        "出展には、ものづくりの技術とAIを活用し、DCON2024にて企業価値4億円の評価を得て最年少で優勝した3年生チームや、リアル脱出ゲーム甲子園全国大会に初の３年連続進出し準優勝した「謎研」も。",
        "テーマする「世界」を垣間見つつ、食品販売も戻った伝統ある産技祭を存分にお楽しみください。"
    ]
}