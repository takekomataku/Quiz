//問題を"作る"ファイル、一覧へ追加する処理は親担当。

/*全体の流れ
1 問題文入力
2 選択肢を入力
3 問題登録押します
4 ばりでを行う
5 Question型に変換
6 onAddで親コンポーネント(App)へ渡す
7 Appのquestions(State)へ新しい問題が追加される
8 reset()でフォームを空にする
 */


import {
  Box, //レイアウトを作るための箱
  Button, //登録ボタン
  MenuItem, //selectの選択肢
  TextField, //入力欄
  Typography, //文字表示
}from "@mui/material"; //画面の見た目のMUI

import { useForm } from "react-hook-form";
//入力値の管理、バリデーション、送信処理をやってくれる。React-hook-formです。

import { yupResolver } from "@hookform/resolvers/yup";
//RHFとyupを繋ぐ役割。

import type { Question } from "../../datas/types";
//Question型の読み込み、最終的にこの型のデータを作って親へ渡すらしい。

import { questionSchema } from "./questionSchema";
//バリデーションルールを書いたファイルの読み込み



// 親コンポーネント(App.tsx)で作った関数を
// 子コンポーネント(QuestionForm.tsx)で呼び出すために、propsとして渡している

//quizauthoringにもある。なんでこれをまた作る必要があるのかがわからない。Authoringでもいったか。
//→→→→→→JavaScript的には「同じ関数オブジェクトへの参照」がバケツリレーされているだけ。
type Props = {
  onAdd: (question: Question) => void;
};

//フォームで入力するデータの型(フォーム専用の。)
type FormData = {
  text: string;
  choice1: string;
  choice2: string;
  choice3: string;
  choice4: string;
  correctChoiceId: string;
  explanation: string;
  timeLimitSec: number;
  category: string;
};


export default function QuestionForm({ onAdd }: Props) { //親コンポーネント(App.tsx)から受け取るprops

  //分割代入
  const {
    register, //入力欄をReactHookFormへ登録
    handleSubmit, //送信ボタンを押したときバリデーション→OKなら→onSubmitを実行
    reset, //登録後フォームをからにするもの
    formState:{errors } //エラー情報
} = useForm<FormData>({resolver:yupResolver(questionSchema)});



//フォームの送信ボタンが押されて、バリデーションが"成功"したときだけ実行の関数。
//dataにはRHFが集めた入力値が入っている(入力された生の値)
  const onSubmit = (data:FormData)=>{

    //フォームで入力したデータをQuestion型のデータへ変換している
          //フォームでは choice1～choice4 として別々に入力されるが、
          //Question型では choices 配列として管理するため変換している。
      /* 最後にonAddへ渡すとなったら、onAddはQuestion型しか受け取れませんのでQuestion型に変換しているらしい。 */
    const question :Question = {

      //問題ごとに重複しないID
      id: crypto.randomUUID(),

      //フォームの問題文をQuestion型へそのままコピーしている。
      text: data.text,

      //選択肢の配列？
      //後で問題を表示するときにmap関数を使えるので配列にする。
      //question.choices.map(...)

      /*‼️バグの可能性がある。(将来機能を追加したときに困る可能性がある)
      将来的な拡張を 考えると crypto.randomUUID() に統一した方が安全
      初期データ側とフォームで新しく追加したデータ側で選択肢idの作り方が違う状態になってる 
      今回はcorrectChoicedIdとchoice.idの一致不一致だけをみているので、1~4の固定文字列でも問題なく動く
      
      ‼️‼️もし今後「選択肢の並び順をシャッフルする」機能を追加したり、複数の問題を配列で扱うときに 
      choice.id の一意性が必要になる場面が出てくると、"1"〜"4"という固定idは問題をまたいで重複する
      （すべての問題の選択肢1が同じid "1"を持つ）ため、思わぬバグの原因になりうる。*/
      choices:[
        {id:"1",
          label:data.choice1
        },
        {id:"2", label:data.choice2},
        {id:"3", label:data.choice3 },
        {id:"4", label:data.choice4}
      ],

      //ユーザーがプルダウンで選択した1~4を保存している
      //後で選んだ選択肢 == correctChoicedを比較して正解不正解を判定できる。
      correctChoiceId: data.correctChoiceId,

      //フォームで入力した解説を保存している。
      explanation: data.explanation,

      //フォームは基本受け取ったものは文字列になるので、Number()で数字型に変換している
      //なんでNが大文字なのかわから
              // NumberはJavaScriptに用意されている組み込みオブジェクト。
              // Number()として呼び出すと、値を数値型へ変換できる。
      timeLimitSec: Number(data.timeLimitSec),

      //これも、カテゴリー選んだしたとしても文字列できてしまうので
      //as Question["category"]-> これはQuestion型のcategoryとTSへ教えている。
      category:data.category as Question["category"]

    };

    /* 組み立てた question を、propsで受け取った onAdd （実体は App.tsx の handleAddQuestion）に渡す。
    これで 「新しい問題データがApp側のstateに追加される」流れが起動する。 */
    //まだこの文章じゃあまり想像がつかない😭
    
    /*このおんアドは、AppのhandleAddQuestion。 
    Apppへ「新しい問題できたよ」と渡してるだけ。*/
    onAdd(question);


    reset(); //ReactHookFormの機能で、フォームの入力欄を全部空に戻す
  };



  return (

    //ここのアトリビューろのonSubmitは、RHFのhandleSubmitを呼び出している。
    //component="form"は、MUIのBoxを<form>タグ(HTMLタグ)に変換している。(?)
    //通常はdivになるらしいけど

    //<form>タグにすることで、onSubmitが動く(?)
    //Enterキーで送信できる type="submit"のボタンが使える onSubmitイベントが発生する　というフォームの機能が使えるようになる
    <Box component="form" onSubmit={handleSubmit(onSubmit)}
      //sxはstyleの略。(?)MUIのコンポーネントにスタイルを当てるためのprops。CSSではありませんが似てるそう。
      sx={{display:"flex", flexDirection:"column", gap:2, maxWidth:600, mx:"auto"}}>

        {/* タイポグラフィーなに？
                // Typographyは文字を表示するMUIコンポーネント。
                // variantやcomponentを指定することで、見出しや本文など様々な文字を表示できる。 */}
          <Typography variant="h5">
            問題作成
          </Typography>



      <TextField label="問題文" //入力欄の上に表示される文字
    
        //このテキスト欄を"text"という名前でReactHookFormに登録するかを指定している。yupでoo:yupって書いてあるところのoo。
        {...register("text")}

          //muiの機能（props）error={true}なら赤い枠。falseなら普通の灰色の枠

        //!!errorsは何？(二重否定)
          /* !値は反転 
          !!値はtrue/falseに変換 */
          //!!は文字やオブジェクトに使えるやつ。テキストフィールドの枠の色
          //☺️エラーがあると、type:.required message("問題文を入力してください")のオブジェクトになる(min. maxもある)ので、
          //☺️エラーがないとundefinedになるので、!!でtrue/falseに変換している。
        error={!!errors.text}

      //🤩前は{errors.xx && (<p>{errors.xx?.message}</p>)}で出してた。

          // helperTextはTextFieldの下に補足メッセージを表示するMUIのprops。
              // 今回はエラーメッセージの表示に利用している。
        helperText={errors.text?.message}

      />


          {/* 4つの入力欄を作っている */}
      <TextField 
        label="選択肢1" {...register("choice1")}
        error={!!errors.choice1}
        helperText={errors.choice1?.message}
      />
      <TextField label="選択肢2"
        {...register("choice2")}      
        error={!!errors.choice2}
        helperText={errors.choice2?.message}
      />
      <TextField label="選択肢3"
        {...register("choice3")}
        error={!!errors.choice3}
        helperText={errors.choice3?.message}
      />
      <TextField label="選択肢4"
        {...register("choice4")}
        error={!!errors.choice4}
        helperText={errors.choice4?.message}
      />






          {/* 正解の選択肢を選んでいます */}

    {/* ?select何？-> プルダウン。 */}
      <TextField select label="正解" //入力欄の上に表示される文字
          defaultValue=""

            {...register("correctChoiceId")}

            error={!!errors.correctChoiceId} 

            helperText={errors.correctChoiceId?.message}>

            {/* プルダウンの選択肢)(正解を選ぶプルダウン)
             // value="1" を選ぶと correctChoiceId に "1" が保存される。
            // choices配列の id:"1" と一致することで正解を判定できる。 */}
            <MenuItem value="1">選択肢1</MenuItem>
            <MenuItem value="2">選択肢2</MenuItem>
            <MenuItem value="3">選択肢3</MenuItem>
            <MenuItem value="4">選択肢4</MenuItem>

      </TextField>



      <TextField
        label="解説"
        multiline //複数行入力可能にする(そういうテキストエリアに変える)
        rows={4} //4行分の高さを持った文章入力欄

        {...register("explanation")}

        error={!!errors.explanation}

        helperText={errors.explanation?.message}

      />




      <TextField

        label="制限時間(秒)"

        type="number"

        {...register("timeLimitSec")}

        error={!!errors.timeLimitSec}

        helperText={errors.timeLimitSec?.message}

      />





      <TextField
        select label="カテゴリ" 
        defaultValue="" //初期値
        {...register("category")}
        error={!!errors.category}
        helperText={errors.category?.message}>

        <MenuItem value="JavaScript">
          JavaScript
        </MenuItem>


        <MenuItem value="TypeScript">
          TypeScript
        </MenuItem>


        <MenuItem value="React">
          React
        </MenuItem>


      </TextField>



    {/* ここの属性は何？ */}
      <Button 
      type="submit" //ボタンを押したときにhandleSubmit(onSubmit)が呼ばれる
      variant="contained" 
      size="large" >
        問題を登録</Button>

    </Box>

  );
}