import type { Item } from "./ForList";
import Download from "./Download";


type ForItemProps = {
    item: Item;
};

//リアクトコンポーネントはファイル名が大文字で始まるものでなくてはいけない
//波括弧のところ分割代入です

//右で決めていて、左はオブジェクトの分割代入
export default function ForItemInstantFunction({ item }: ForItemProps) {
    return (
        <>
            <dt>
                <a href="">
                    {item.title} ({item.price}円)
                </a>
            </dt>
            {(() => {
                //downloadのところがtrueの時は一個目、falseの場合は二個目を返すみたいな
                //二個目は画像を渡していない。falseだから
                if (item.download) {
                    return <dd>{item.summary}<Download isbn={item.isbn} /></dd>
                } else {
                    return <dd>{item.summary}</dd>
                }
            })()}
            {/* ()黄色のかっこが即時関数(?) */}
            {/* すぐに実行してほしいから即時関数が使われている */}
        </>
    );
}