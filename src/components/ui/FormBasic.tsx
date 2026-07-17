import { useId } from "react";
import { useForm, type SubmitErrorHandler, type SubmitHandler } from "react-hook-form";
import './FormBasic.css';


type FormValues = {
    name: string;
    email: string;
    gender: "male" | "female";
    memo: string;
};
  
export default function FormBasic() {
    // 既定値を準備
    const defaultValues: FormValues = {
        name: 'Bob',
        email: 'bob@example.com',
        gender: 'male',
        memo: '',
    };

    
    // フォームの初期化
    //useFormを使ってformStateはerrorsという名前に変更したよの意味

    //useForm<FormValues>型指定をしています
    //Formvaluesという型のデータを扱いますということの宣言   
    
    //handleSubmitは送信時に「検証→成功・失敗」を振り分ける
    //registerはinputやtextareaをreact-hook-formの管理下に置くための関数
    //errors:入力エラーが発生した際、エラーメッセージが自動的に格納されるオブジェクト
    const { register, handleSubmit, formState: { errors } } = useForm<FormValues>({
        defaultValues,
        //registerにdefaultValuesに入ってる
    });
    // サブミット時の処理


//submithandlerというものは、成功した際にはformvaluesを送りますよというもの
        //SubmitHandlerはimportにあります（react-hook-fromライブラリのもの）

        //formvaluesのdataが入ります
        //バリデーションチェックが完了した時だけ呼ばれたもの

        //<FormValues>を書くことで、data.nameがsringということがわかる
        //typescriptのみの機能



    //<>ジェネリクス型
    const onsubmit: SubmitHandler<FormValues> = (data) => {
        console.log(data);
        //説明2: register("email") と登録していれば、data.emailのように値を参照できます。(テキストから)
    };


    //エラーが起こった際の処理
        //SubmitErrorHandlerはimportにあります（react-hook-fromライブラリのもの）


    //<>ジェネリクス型
    const onerror: SubmitErrorHandler<FormValues> = (err) => {
        console.log(err);
    };





    const id = useId();

    return (
        //handlesubmitはフォームが送信された時に実行されるガードマンのような
        //noValidateとは、、、？デフォのバリデーション機能の無効化
        <form onSubmit={handleSubmit(onsubmit, onerror)} noValidate>
            {/* 検証ルールなどをフォームに紐付け */}
            <div>
                <label htmlFor={`${id}-name`}></label>
                <input id={`${id}-name`} type="text" 
                //registerを使うことでonChangeやvalue(値のほじ)を自分で書かなくて済む(if文の省略)
                    {...register(`name`, {
                        required: '名前は必須入力です',
                        maxLength: {
                            value: 20,
                            message: '名前は20文字以内にしてください'
                        },
                    })}
                />


        {/* ...registerはreacthookformが裏側で用意してくれた入力管理に必要な４つのもの(name, onChange, onBlur, ref)を1秒でinputタグに装備させる */}

                    {/* エラーの時 */}
                    {/* ない可能性があるよ */}
                <div className="error">{errors.name?.message}</div>
            </div>

            <div>
                <label>性別:</label><br />
                <label>
                    <input id="male" type="radio" value="male"
                        {...register('gender', {
                            required: '性別は必須です',
                        })}
                    />男性
                </label>
                <label>
                    <input id="female" type="radio" value="female"
                        {...register('gender', {
                            required: '性別は必須です',
                        })}
                    />女性
                </label>

                {/* メッセージがあれば画面に出します(requiredがmessageに入る) */}
                <div className="error">{errors.gender?.message}</div>
            </div>

            <div>
                <label htmlFor={`${id}-email`}></label>
                {/* emailはtextでも問題ない(noValidateだから) */}
                <input id={`${id}-email`} type="email"
                    {...register('email', {
                        required: 'メールアドレスは必須入力です',
                        //正規表現したいときに使う
                        //パスワードとかemail
                        pattern: {
                            value: /^[a-z\-\d._%+]+@[a-z\-\d]+(?:\.[a-z\-\d]+)*\.[a-z]{2,}$/i,
                            message: 'メールアドレスの形式が不正です'
                        }
                    })}
                />

                {/* 波括弧の中身はオプショナルチェイニングという書き方をしている */}
                <div className="error">{errors.email?.message}</div>
            </div>

            <div>
                <label htmlFor={`${id}-memo`}>備考:</label><br />
                <textarea id={`${id}-memo`}
                    {...register('memo', {
                        //データがあるかどうか
                        required: '備考は必須入力です',
                        minLength: {
                            value: 10,
                            message: '備考は10文字以上にしてください',
                        }
                    })}
                />
                <div className="error">{errors.memo?.message}</div>
            </div>
            <div>
                <button type="submit">送信</button>
            </div>
        </form>
    );
}