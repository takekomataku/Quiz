import type { Item } from "./ForList";

type ForItemProps = {
    item: Item;
};

export default function ForItem({ item }: ForItemProps) {
    return (
        <>
        <dt>
            <a href="">
                {item.title}({item.price}円)
            </a>
            </dt>
            <dd>{item.summary}</dd> 
            </>
    );
}