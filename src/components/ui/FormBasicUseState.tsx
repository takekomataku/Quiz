import React, {useId, useState} from "react";
import './FormBasic.css';

type FormValues = {
    name: string,
    email: string,
    gender: "male" | "female" | "";
    memo: string,
};

type FormErrors = {
    name?: string,
    email?: string,
    gender?: string,
    memo?: string,
};

export default function FormBasicUseState(){
    const defaultValues: FormValues = {
        name: 'Bob',
        email: 'bob@example',
        gender: 'male',
        memo: '',
    };

    //山括弧を使えば型を指定できる
    const [values, setValues] = useState<FormValues>(defaultValues);

    //{}からのオブジェクトを入れている
    const [errors, setErrors] = useState<FormErrors>({});



    const id = useId();

    const handleChange = (e:React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        //分割代入
        //inputの中身をもらっている
        const {name, value} = e.target;

        setValues((prev)=>({
            ...prev,
            [name]: value
        }));
    };


    //:FormErrors: 戻り値の宣言(型)
    const validate = (data: FormValues): FormErrors => {

        //型の宣言
        //newErrorsの中にからのオブジェクト
        const newErrors: FormErrors = {};

        if(!data.name){
            newErrors.name = '名前は必須入力です';
        }else if(data.name.length>20){
            {newErrors.name = '名前は２０文字以内にしてください'};
        }


        if(!data.gender){
            newErrors.gender='性別は必須です';
        };

        const emailPattern =
        //正規表現の開始
        //＾←文字列の最初ですよの意味
        /^[a-z\-\d._%+]+@[a-z\-\d]+(?:\.[a-z\-\d]+)*\.[a-z]{2,}$/i;
        
        if(!data.email){
            newErrors.email= 'メールアドレスは必須入力です';
        }else if(!emailPattern.test(data.email)){
            newErrors.email = 'メールアドレスの形式が不明です';
        };

        if(!data.memo){
            newErrors.memo = '備考は必須入力です';
        }else if(data.memo.length<10){
            newErrors.memo='備考は10文字以上にしてください';
        };

        //値(文字)
        return newErrors;
    }; //valideteここまで



    const handleSubmit = (e:React.FormEvent<HTMLFormElement>)=> {

        //ブラウザのデフォルト操作をやめる(?)
        //エラーの状態で送信されないようにするために(バリデーションの動作やブラウザの基本の機能も妨げている)
        e.preventDefault();

        const validationErrors = validate(values);

        //エラーのメッセージをstateで管理する
        setErrors(validationErrors)

        //keyの個数が0だったら
        if(Object.keys(validationErrors).length === 0){
            console.log(values)
        }else{
            console.log(validationErrors)
        }
    };


    return (
        //ボタンを押された時
        <form onSubmit={handleSubmit}
        noValidate>
            <div>
                <label htmlFor={`${id}-name`}></label>

                <input id={`${id}-name`}
                name="name"
                type="text"
                value={values.name}
                onChange={handleChange}></input>
                <div className = "error">{errors.name}</div>
            </div>

            <div>
            <label>性別:</label>
                <br></br>
                <label>
                <input id={`${"male"}-gender`}
                name="gender"
                type="radio"
                value="male"
                checked = {values.gender === "male"}
                onChange={handleChange}></input>男性
            </label>

            <label>
                <input id={`${"female"}-gender`}
                name="gender"
                type="radio"
                value="female"
                checked = {values.gender === "female"}
                onChange={handleChange}></input>女性
            </label>

            <div className= "errors">{errors.gender}</div>

            </div>

            <div>
                <label htmlFor={`${id}-email`}></label>

                <input id={`${id}-email`}
                name="email"
                type="email"
                value={values.email}
                onChange={handleChange}></input>

            <div className = "error">{errors.email}</div>

            </div>

            <div>
                <label htmlFor={`${id}-memo`}></label>

                <textarea id={`${id}-memo`}
                name="memo"
                value={values.memo}
                onChange={handleChange}></textarea>

                <div className ="error">{errors.memo}</div>

            </div>

            <div>
                <button type = "submit">送信</button>
            </div>

        </form>

    );
}