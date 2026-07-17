import type { Item } from './ForList';
import ForItem from './ForItem';

type ForSortProps = {
    items: Item[];
};

export default function ForSort({ items }: ForSortProps) {
    ///...はitem
    const sorted: Item[] = [...items].sort((m, n) => m.price - n.price);
    return (
        <dl>
            {
                sorted.map((item) => (
                    <ForItem item={item} key={item.isbn} />
                ))
            }
        </dl>
    );
}