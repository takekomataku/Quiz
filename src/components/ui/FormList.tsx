import React, {useId, useState} from "react";

export default function FormList(){
    const [form, setform] = useState<{ animal: string[]}>
    ({animal: ["dog", "cat"]});

    //イベントハンドラー
    const handleFormList = (e: React.ChangeEvent<HTMLSelectElement>) => {
        //optで自分で選んだものが入る
        const values: string[]=Array.from(e.currentTarget.selectedOptions, opt => opt.value);
        // console.log(opt.value);

        setform(prev => ({
            ...prev, 
            animal: values
        }));
};

    const show = () => {
        console.log(`好きな動物:${form.animal.join(",")}`);
    }
    const id = useId();
    return (
        <form>
            <label htmlFor={`${id}-animal`}></label><br />
            <select 
            name="animal"
            id={`${id}-animal`}
            value={form.animal}
            size={4}
            multiple={true}
            onChange={handleFormList}>

            <option value="dog"> 犬 </option>
            <option value="cat"> ねこ </option>
            <option value="rabbit"> うさぎ </option>
            <option value="fox"> キツネ </option>

            </select>
            <button type = "button" onClick={show}>送信</button>
            </form>
    );
}