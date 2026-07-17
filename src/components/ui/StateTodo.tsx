
import React, { useState } from "react";
import '../../StateTodo.css';


type TodoType = {
    id: number,
    title: string,
    created: Date,
    isDone: boolean,
}

export default function StateTodo() {
    //次//に作るタスクの/ID/（背番号）
    const [maxId, setMaxId] = useState(1);

    //現在入力欄に書かれている/文字/
    const [title, setTitle] = useState('');

    //先ほど決めたTodoTypeの形をしたデータが配列になってたくさん入る場所ですよという指定です。
    //(useState以降)
    //todotypeの型ですよ、という意味で<TodoType[]>がある
    //([])←useStateに渡す引数
    const [todo, setTodo] = useState<TodoType[]>([]);


    // //並べ替えの向きを管理するスイッチ
    //descending=降順 = *新しい順
    //true のときは「新しい順」、false のときは「古い順」として扱います。
    const [desc, setDesc] = useState(true);




    //入力欄の文字を記録する
    //文字が1文字入力されるたびに動き、
    // 入力された最新の文字（value）を、Stateの title に即座に保存します。
    const handleChangeTitle = (e: React.ChangeEvent<HTMLInputElement>) => {
        setTitle(e.currentTarget.value);
    };




    //タスクを新しく追加する(追加ボタンを押した時)
    const handleClick = () => {
        setTodo([
            ...todo,
            {
                //現在の maxId という変数に入っている数字（最初は 1）を、このタスクの背番号（id）として割り当てています。
                id: maxId,
                //⭐️⭐️本来は title: title, と書く必要がありますが、
                // JavaScriptのルールで「キー（項目名）と、入れる変数名が全く同じ名前のときは、
                // 1つに省略していい」（プロパティ短縮表記）という決まりがあります。そのため、1文字で title, とだけ書かれています。
                title,
                //「追加ボタンがカチッと押された、まさにその瞬間の現在日時」を自動で取得して記録しています。
                created: new Date(),
                isDone: false,

                //⬆️処理内容: このタスクが「完了したかどうか」を表す状態に、最初は固定で false（未完了）を入れています。
                // 流れ: 新しく作ったTODOタスクは、まだやる前の状態（未完了）なので、必ず false からスタートするように設定されています。
            }
        ]);
        //次のタスクのためにIDを１つ進めておく
        setMaxId(id => id + 1);
    };


    //クリックされたやつで、昇順降順の切り替えをする処理
    //済の処理
    const handleDone = (e: React.MouseEvent<HTMLButtonElement>) => {
        //map関数:ひとつずつ見ていって新しい配列を作って返す(上から順番に確認していっている)
        //一個づつのtodoが入っている
        setTodo(todo.map(item => {
            //IDを照らし合わせて
            if(item.id === Number(e.currentTarget.dataset.id)){
                return{
                    ...item,
                    //isDoneがtrueならfalseといったように、反対の値にひっくり返す
                    isDone: !item.isDone,
                };
            }else{
                //IDが一致しなかった場合
                return item;
            }
        }));
    }

//削除
    const handleRemove = (e: React.MouseEvent<HTMLButtonElement>) => {
        setTodo(todo.filter(item => {
            //!==は〜と等しくない、一致しないという意味の記号
            return item.id !== Number(e.currentTarget.dataset.id);
        }));
    };



    //
    const handleSort = () => {
        // 既存のToDoリストを複製してソート
        const sorted = [...todo];
        // 配列の .sort() メソッドを使って中身を並べ替える
        sorted.sort((m, n) => {
            //初期値のdesc(最初はtrue)
            if (desc) {
                //新しい順：後ろの時刻(n)から前の時刻(m)を引く
                return n.created.getTime() - m.created.getTime();
            } else {
                //古い順：後ろの時刻(n)から前の時刻(m)を引く
                return m.created.getTime() - n.created.getTime();
            }
        });
        //上の計算式でtrueかfalseを判定して、裏返す処理
        setDesc(d => !d);
        //sortされたtodoを格納している
        setTodo(sorted);
    };   
    


    //リアクトコンポーネント
    return (
        <div>
            <label >
                やること:
                <input type="text"
                    name="title"
                    value={title}
                    onChange={handleChangeTitle} />
            </label>
            <button type="button" onClick={handleClick}>追加</button>
            <button type="button" onClick={handleSort}>ソート({desc ? '↑' : '↓'})</button>

            <hr /> 
            {/* hrとは、画面に横一本の水平線を引くためのタグ */}
            <ul>
                {todo.map(item => (
                    <li key={item.id}
                        className = {item.isDone ? 'done' : ''}>
                        {item.title}
                        <button type = "button" onClick={handleDone} data-id={item.id}>済</button>
                        <button type="button" onClick={handleRemove} data-id={item.id}>削除</button>
                    </li>
        ))}
            </ul>
        </div>
    );
}

