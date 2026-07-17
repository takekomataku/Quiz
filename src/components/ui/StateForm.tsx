import { useId, useState } from 'react';

export default function StateForm() {
    const [form, setForm] = useState({
        name: 'Tom',
        age: 30,
    });
    // フォーム要素の変更をStateに反映
    const handleForm = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.currentTarget;
        setForm(prev => ({
            ...prev,
            [name]: value
        }));
    };
    // 送信ボタンでログにメッセージ出力
    const show = () => {
        console.log(`こんにちは、${form.name} (${form.age}歳)さん`);
    }
    const id = useId();
    return (
        <form>
            <div>
                <label htmlFor={`${id}-name`}>名前:</label>
                <input id={`${id}-name`} name="name" type="text"
                    onChange={handleForm} value={form.name} />
            </div>
            <div>
                <label htmlFor={`${id}-age`}>年齢:</label>
                <input id={`${id}-age`} name="age" type="text"
                    onChange={handleForm} value={form.age} />
            </div>
            <div>
                <button type="button" onClick={show}>送信</button>
            </div>
            <p>こんにちは、{form.name}({form.age})さん</p>
        </form>
    );
}



// useId関数：ページ内で絶対に他の要素と被らない、安全でユニークな名前を自動で作ってくれる便利なツール
//もしお問合せフォームをもう一箇所にもおきたいとなった時に、id=nameを持つ入力欄が２つ存在してしまう
//→→→


//ハードコーディングは良くない
//Hc:直接書くこと、→良くない
//コンポーネントは複数箇所で使われる可能性がある
//id,HTMLForとかよくない





//idは一個
//idが被ることは想定されない
//idに対してハードコーディングしてはいけませんよ