//三項演算子
//こっちの方が行数が少な
import Download from "./Download";
import type { Item } from "./ForList";

type ForItem2Props = {
    book: Item;
}

export default function ForItem2({ book }: ForItem2Props) {
    return (
        <>
        <dt>
            {/* よくわからんサイトに飛ベルようにしている */}
            <a href={`https://wings.msn.to/books/${book.isbn}/${book.isbn}.jpg`}>
                {book.title} ({book.price}円)
            </a>
        </dt>
            {book.summary}
            {/* ここは三項演算子。*/}
            {book.download ? <Download isbn={book.isbn} />: null}
        </>
    );
}