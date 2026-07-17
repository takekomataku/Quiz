import type {ReactNode}from 'react';
import type {Item}from './ForList';

type ListTemplateProps = {
    src: Item[];
    //ここでchildrenを定義している。型はReactNode(戻り値)。
    //itemを引数にして、ReactNodeを返す関数の型を定義している。
    children: (item: Item) => ReactNode;

}

export default function ListTemplate({ src, children }: ListTemplateProps){
    return(
        <dl>
            {src.map((elem)=> (
                <div key={elem.isbn}>
                    {children(elem)}
                </div>
            ))}
        </dl>
    );
}