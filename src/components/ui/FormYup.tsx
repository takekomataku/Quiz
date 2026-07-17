import {yupResolver} from "@hookform/resolvers/yup";
import {useId} from "react";
import {useForm, type FieldErrors, type SubmitErrorHandler, type SubmitHandler} from "react-hook-form";
import * as yup from 'yup'; 

type FormValues = {
    name: string,
    email: string,
    gender: "male" | "female"
    memo: string
};

const schema = yup.object({
    name:yup
    .string()
    .label("名前")
    .required('${label}は必須入力です')
    .max(20, '${label}は${max}文字以内で入力してください'),
    gender:yup
    .string()
    .label('性別')
    .oneOf(['male', 'female']as const, '${label}は正しく選択してください')
    .required('${label}必須入力です'),
    email:yup
    .string()
    .label('メールアドレス')
    .required('${label}は必須入力です')
    .email('${label}の形式が不正です'),
    memo:yup
    .string()
    .label('備考')
    .required('${label}は必須入力です')
    .min(10, '${label}は${min}文字以上で入力してください')
});

export default function FormYup(){
    const defaultValue: FormValues={
        name:"Bob" ,
        email: "bob@example.com",
        gender: "male",
        memo: ''
    }

    const {register, handleSubmit, formState:{errors}} = useForm<FormValues>({
        defaultValues: defaultValue, 
        resolver: yupResolver(schema),

    });

    const onsubmit: SubmitHandler<FormValues> = (data: FormValues) => {
        console.log(data)
    };

    const onerror: SubmitErrorHandler<FormValues> =(err: FieldErrors<FormValues>) => {
        console.log(err)
    };

    const id = useId();

    return(
        <form onSubmit={handleSubmit(onsubmit, onerror)}noValidate>
            <div>
                <label htmlFor={`${id}-name`}>名前</label><br/>
                <input id={`${id}-name`}type="text"
                {...register(
                    'name'
                )}
                />
            <div className="error">{errors.name?.message}</div>

            </div>

        <div>
            <label>性別:</label><br></br>
            <label>
            <input id="male"
            type="radio"
            value="male"
            {...register('gender')}
            />男性
            </label>

            <label>
            <input id="female"
            type="radio"
            value="female"
            {...register('gender')}
            />女性
            </label>
            <div className="error">{errors.gender?.message}</div>
        </div>

        <div>
            <label htmlFor={`${id}-email`}>メールアドレス</label><br/>
                <input id={`${id}-email`}type="email"
                {...register(
                    'email'
                )}
                />
            <div className="error">{errors.email?.message}</div>
        </div>

        <div>
            <label htmlFor={`${id}-memo`}>備考</label><br/>
                <textarea id={`${id}-memo`}
                {...register(
                    'memo'
                )}
                />
            <div className="error">{errors.memo?.message}</div>
        </div>
        
        <div>
            <button type="submit">送信</button>
        </div>
                
    </form>
    );
    
}