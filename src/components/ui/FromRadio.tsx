import React, { useId, useState } from "react";

export default function FormRadio() {
    // Stateを初期化
    const [form, setForm] = useState({
        os: 'windows'
    });
    // ラジオボタン変更時に入力値をStateに反映

    //<input>のnameとvalue

    const handleForm = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.currentTarget;
        setForm(prev => ({
            //...prev で他のプロパティ（今回は無いですが将来増えても）を壊さずに保持。
            ...prev,
            //form.osの値だけを新しい値に更新(?)
            [name]: value,
        }));
    };


    const show = () => {
        console.log(`使用OS: ${form.os}`);
    };


    const id = useId();
    return (
        <form>
            {/* fieldsetとlegend、関連する複数のラジオボタンをグループ化するHTML的に正しい書き方（?） */}
            <fieldset>
                <legend>使用OS:</legend>
                <label htmlFor={`${id}-os_win`}>Windows</label>
                <input 
                    id={`${id}-os_win`}
                    name="os"                    
                    type="radio" 
                    value="windows"
                    //form.os === 'windows' が true なら、そのラジオボタンが選択された状態になる。
                    //checked属性の役割

                    //form.os の中身が 'windows' なら → true → このラジオボタンは「選択されている」状態になる
                    // form.os の中身が 'mac' や 'linux' なら → false → このラジオボタンは「選択されていない」状態になる
                    checked={form.os === 'windows'}
                    //クリックされるとonChangeが呼ばれ、stateが更新、新しいcheckedの値が反映される
                    onChange={handleForm} />
                <br />
                <label htmlFor={`${id}-os_mac`}>macOS</label>
                <input 
                    id={`${id}-os_mac`}
                    name="os"                    
                    type="radio" 
                    value="mac"
                    checked={form.os === 'mac'}
                    onChange = {handleForm} />
                <br />
                <label htmlFor={`${id}-os_lin`}>Linux</label>
                <input 
                    id={`${id}-os_lin`}
                    name="os"                    
                    type="radio" 
                    value="linux"
                    checked={form.os === 'linux'}
                    onChange={handleForm} />
                <br />
            </fieldset>
            <button type="button" onClick={show}>送信</button>
        </form>
    );
}