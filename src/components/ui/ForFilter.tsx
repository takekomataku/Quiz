import type { Item } from './ForList';
import ForItem from './ForItem';

type ForFilterProps = {
    items: Item[];
    price: number; // 追加
};

export default function ForFilter({ items, price }: ForFilterProps) { //引数にprice追加
    const lowPrice = items.filter(item => item.price < price); // 3500 → price に変更
    return (
        <dl>
            {
                lowPrice.map((item) => (
                    <ForItem item={item} key={item.isbn} />
                ))
            }
        </dl>
    );
}