import * as yup from "yup";


export const questionSchema = yup.object({

  text: yup
    .string()
    .transform((value) => value.trim())
    .required("問題文を入力してください")
    .min(5, "問題文は5文字以上で入力してください")
    .max(200, "問題文は200文字以内で入力してください"),



  choice1: yup
    .string()
    .required("選択肢1を入力してください")
    .max(60, "選択肢は60文字以内です"),


  choice2: yup
    .string()
    .required("選択肢2を入力してください")
    .max(60, "選択肢は60文字以内です"),


  choice3: yup
    .string()
    .required("選択肢3を入力してください")
    .max(60, "選択肢は60文字以内です"),


  choice4: yup
    .string()
    .required("選択肢4を入力してください")
    .max(60, "選択肢は60文字以内です"),



  correctChoiceId: yup
    .string()
    .required("正解を選択してください")
    .oneOf( //この中のどれかしか許さない
      ["1","2","3","4"],
      "正解を選択してください"
    ),



  explanation: yup
    .string()
    .required("解説を入力してください")
    .min(10,"解説は10文字以上で入力してください"),



  timeLimitSec: yup
    .number()
    .typeError("数字を入力してください")
    //required()は「入力されているか？をチェック、
    // typeError()「入力された値の型が正しいか？をチェック。
    .required("制限時間を入力してください")
    .integer("整数で入力してください") //整数だけ
    .min(5,"5秒以上で入力してください")
    .max(120,"120秒以内で入力してください"),



  category: yup
    .string()
    .required("カテゴリを選択してください")
    //↑↑↑なんでいるのか。
    //HTMl何ちゃらでブラウザから入力できてしまうことがあるから、らしい
    //画面では選べなくても、ブラウザや通信データを改ざんすれば不正な値を送れてしまうことがある」
    .oneOf(
      [
        "JavaScript",
        "TypeScript",
        "React"
      ],
      "カテゴリを正しく選択してください"
    )

});