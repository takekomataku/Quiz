import type React from "react";

export default function EventArgs() {
    const current = (e: React.MouseEvent<HTMLButtonElement>, type: string) => {
        const d = new Date();
        //type: stringが任意の引数

        //switch文は、複数の条件分岐を行うための構文です。与えられた式の値に基づいて、複数のケースの中から一致するものを選択し、そのケースに対応する処理を実行します。
        switch(type) {
            case 'date':
                console.log(`${e.currentTarget.id}: ${d.toLocaleDateString()}`);
                break;
            case 'time':
                console.log(`${e.currentTarget.id}: ${d.toLocaleTimeString()}`);
                break;
            default:
                console.log(`${e.currentTarget.id}: ${d.toLocaleString()}`);
                break;
        }
    };
    return (
        //任意の引数を渡す場合は、引数も明示的に書かなければならない。eの型はReact.MouseEvent<HTMLButtonElement>であることを明示的に書く必要がある。
        <div>
            {/* currentでは任意の引き数（e）を渡しているので、current(e, 'datetime')のように明記しなければならない */}
            <button id='dt' onClick={e => current(e, 'datetime')}>現在日時</button>
            <button id='date' onClick={e => current(e, 'date')}>現在日付</button>
            <button id='time' onClick={e => current(e, 'time')}>現在時刻</button>
        </div>
    );
}


/////////////////////////////////////////////////////////////////////////////////////




// import type React from "react";

// export default function EventArgs2() {
//     const current = (e: React.MouseEvent<HTMLButtonElement>) => {
//         const d = new Date();
//         //ここのtypeはelementのdata-typeの値を取得するために使う。e.currentTarget.dataset.typeで取得できる
//         const type = e.currentTarget.dataset.type;
//         switch(type) {
//             case 'date':
//                 console.log(`${e.currentTarget.id}: ${d.toLocaleDateString()} data-xxxx`);
//                 break;
//             case 'time':
//                 console.log(`${e.currentTarget.id}: ${d.toLocaleTimeString()} data-xxxx`);
//                 break;
//             default:
//                 console.log(`${e.currentTarget.id}: ${d.toLocaleString()} data-xxxx`);
//                 break;
//         }
//     };
//     return (
//         <div>
//             {/* data-xxがたくさん出てくる */}
//             <button id='dt' data-type='datatime' onClick={current}>現在日時</button>
//             <button id='date' data-type='data' onClick={current}>現在日付</button>
//             <button id='time' data-type='time' onClick={current}>現在時刻</button>
//         </div>
//     );
// }