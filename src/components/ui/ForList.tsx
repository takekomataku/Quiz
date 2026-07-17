import ForItem from './ForItem';

export type Item = {
    isbn: string;
    title: string;
    price: number;
    summary: string;
    download: boolean;
};
  
type ForListProps = {
    src: Item[];
};
  
// srcはprops。
//コロンの右側は引数の「型」。→forlistprops
//ForListPropsの中のsrcだけを取り出しているということ。
//🅿️reactの中でコンポーネントを返す関数は大文字
export default function ForList({ src }: ForListProps) {
    //すぐにリターン文が出てきた！
    //HTMLっぽいのを返している
    return (
        <dl>
            {/* 青波括弧はタイプスクリプト */}
            {src.map((elem) => (
                <ForItem item={elem} key={elem.isbn} />
            ))}
        </dl>
    );
}

//map関数とは？
//配列（リスト）などのデータ群に含まれるすべての要素に対して、
// 一括で同じ処理（関数）を適用し、その結果を新しいデータとして返す機能。
//一個ずつ取り出してForItemInstantFunctionでコンポーネントしてる（？？）
//一つづつエレメントに入れて処理してる（？？）

// app.tsxがforlistならforitemがForItemInstantFunctionになる