import { ScrollViewContainer } from "../elements/ScrollViewContainer"

export function AccessInfo() {
    return(
        <div className="w-full grid md:grid-cols-2 grid-cols-1 md:text-left text-center space-y-8 text-white">
            <div>
                <ScrollViewContainer>
                    <div className="text-center md:text-3xl text-2xl underline">
                        住所
                    </div>
                </ScrollViewContainer>
                <ScrollViewContainer>
                    <div className="p-8 lg:text-xl md:text-lg text-lg">
                        140-0011<br/>
                        東京都品川区東大井1-10-40<br/>
                        TEL: 03-3471-6331（代表）<br/>
                        FAX: 03-3471-6338
                    </div>
                </ScrollViewContainer>
            </div>
            <div>
                <ScrollViewContainer>
                    <div className="text-center md:text-3xl text-2xl underline">
                        交通情報
                    </div>
                </ScrollViewContainer>
                <ScrollViewContainer>
                    <div className="p-8 lg:text-xl md:text-lg text-lg">
                    ＜京浜急行電鉄＞<br/>
                    鮫洲駅　徒歩 9分<br/>
                    青物横丁駅　徒歩10分<br/><br/>
                    ＜りんかい線＞<br/>
                    品川シーサイド駅　B出口から徒歩3分<br/><br/>
                    ＜都営バス＞<br/>
                    都立産業技術高専品川キャンパス前下車徒歩2分<br/>
                    ・ 品川駅東口⇔八潮パークタウン（品91系統）<br/>
                    ・ 品川駅西口⇔大井競馬場（品93系統）<br/>
                    ・ 大井町駅東口⇔八潮パークタウン（井92系統）
                    </div>
                </ScrollViewContainer>
            </div>
        </div>
    )
}