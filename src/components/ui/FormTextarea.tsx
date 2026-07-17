import React, { useId, useState } from "react";

export default function FormTextarea() {
    const [form, setForm] = useState({
        comment: `様々なフォーム要素を...`
    });

    const handleForm = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
        const { name, value } = e.currentTarget;
        setForm(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const show = () => {
        console.log(`コメント: ${form.comment}`);
    }

    const id = useId();
    return (
        <form>
            <label htmlFor={`${id}-comment`}>コメント:</label><br />
            <textarea name="comment" id={`${id}-comment`}
            //column→cols
                cols={30} rows={7} value={form.comment}
                onChange={handleForm}></textarea><br />
            <button type="button" onClick={show}>送信</button>
        </form>
    );
}