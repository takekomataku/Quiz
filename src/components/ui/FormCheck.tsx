import React,  { useId, useState } from "react";

export default function FormCheck() {
    //setForm
    const [form, setForm] = useState({
        agreement: true,
    });

    const handleFormCheck = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, checked } = e.currentTarget;
        //setFormに変更した値を入れている
        setForm(prev => ({
            //今の情報を持ってくる
            ...prev,
            //[]は<input>中のnameを持ってきている、
            //inputの中のnameの中身をkeyにしているのでnameがagreementになる
            [name]: checked,
        }));
    };


    const show = () => {
        console.log(`同意確認: ${form.agreement ? '同意' : '反対'}`);
    };


    const id = useId();
    return (
        <form>
            <label htmlFor={`{id}-agreement`}>同意します:</label>
            <input
                id={`${id}-agreement`}
                name="agreement"
                type="checkbox"
                checked={form.agreement}
                onChange={handleFormCheck}/>
            <br />
            <button type="button" onClick={show}>送信</button>
        </form>
    );
}