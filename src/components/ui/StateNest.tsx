import React, { useId, useState } from "react";

export default function StateNest(){
    const [form, setForm] = useState({

        //ネスト化されたオブジェクトと言います。
        name: 'Tom',
        address: {
            prefecture: '東京都',
            city: '江東区'
        }
    });

    const handleForm = (e: React.ChangeEvent<HTMLInputElement>)=>{
        const { name, value } = e.currentTarget;
        setForm(prev => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleNestForm = (e: React.ChangeEvent<HTMLInputElement>)=>{
        const { name, value } = e.currentTarget;
        setForm(prev => ({
            ...prev,
            address: {
                ...prev.address,
                [name]: value,
            }
        }));
};



const show =()=> {
    console.log(`${form.name}(${form.address.prefecture}/${form.address.city})`);
}



const id = useId();
return (
    <form>
        <div>
            <label htmlFor={`${id}-name`}>名前</label>
            <input
                id={`${id}-name`}
                name ="name"
                type="text"
                //チェンジした瞬間にhandelFormへ飛ぶ
                onChange={handleForm}
                value={form.name} />
        </div>

        <div>
            <label htmlFor={`${id}-prefecture`}>住所(都道府県):</label>
            <input
                id={`${id}-prefecture`}
                name ="prefecture"
                type="text"
                onChange={handleNestForm}
                // チェンジした瞬間にhandelNestFormへ飛ぶ
                value={form.address.prefecture} />
        </div>
        
        <div>
            <label htmlFor={`${id}-city`}>住所(市区町村):</label>
            <input
                id={`${id}-city`}
                name ="city"
                type="text"
                onChange={handleForm}
                value={form.address.city} />
        </div>        
        <button type="button" onClick={show}>送信</button>
    </form>
)
}