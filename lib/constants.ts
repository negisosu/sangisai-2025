export const navs: {
  label: string;
  url: string;
}[] = [
  {
    label: "ホーム",
    url: "/",
  },
  {
    label: "ステージ企画",
    url: "/stage",
  },
  {
    label: "出店",
    url: "/booth",
  },
  {
    label: "会場マップ",
    url: "/map",
  },
  {
    label: "アクセス",
    url: "/access",
  },
];

export type Greeting = {
  imageUrl: string;
  name: string;
  body: string[];
};

// 実行委員長挨拶
export const chairpersonGreeting: Greeting = {
  imageUrl: "/human/chairperson.png",
  name: "産技祭実行委員会　委員長　伊藤　真弥",
  body: [
    "産技祭実行委員会　委員長　ご挨拶",
    " ",
    "皆さん、こんにちは！産技祭実行委員長の伊藤です。",
    "本年度も多くの皆様のご協力のもと、無事産技祭を開催することができて、とても嬉しく思います。",
    "さて、今回の産技祭は、40を超える団体が出店・出展していて、たくさんの学生が心を込めて準備してきました。ひとつひとつの団体が個性溢れるお店やブ ー スを開いているので、ぜひ足を運んでみてください。",
    "また今年もステージ企画を行います。長い時間をかけて準備を進めてまいりましたので、ご家族やご友人と一緒に加してください！",
    "それでは、2025年度産技祭を存分にお楽しみください。"
  ],
};

//
export const principalGreeting: Greeting = {
  imageUrl: "/human/principal.png",
  name: "東京都立産業技術高等専門学校 校長 吉澤 昌純",
  body: [
    "本校学校長 ご挨拶",
    " ",
    "ご来場の皆様、本日は産技祭にお越しいただき、心より御礼申し上げます。",
    "今年のテーマ「Beyond Borderless ― 境界を越えて、未来へ 」は、学生の皆さんが独自にあるいは協力し合い技術分野や文化の垣根を越え、自由な発想と情熱で挑戦する意気込みを表しています。そこにはきっと、未来へとつながる小さな芽が、確かに息づいていると思います。",
    "ぜひご自身の目で確かめていただき、産技祭を心ゆくまでお楽しみいただければ幸いです。"
  ],
};
