//問題を"入力"し、入力内容を親コンポーネント(App)へ渡すコンポーネント

import {List, Typography,} from "@mui/material";
import type { Question } from "../../datas/types";


type Props = {
  //stateのquestionsを配列型にする
  questions: Question[];};


export default function QuestionList(
  {questions}: Props) { //「この関数が受け取るpropsはProps型ですよ」とTypeScriptに教えている

  return (
    <>
  {/* 登録済みの問題が0件なら「登録された問題はありません」と表示する。1件以上なら、登録済みの問題を一覧表示する。
  0件の時↓↓↓ */}
      {questions.length === 0 ? (
        //Typographyは、文字を表示するためのMUIコンポーネント
          <Typography color="text.secondary"> 
          {/* secondaryはMUIが元々用意している色 (少し薄いグレーらしい)*/}
            登録された問題はありません</Typography>
          ) : (
            //Listは何をしているの？→一覧を表示するための入れ物
          <List>
                {/* questions.mapで配列の各要素（Questionオブジェクト）を、表示用のTypographyコンポーネントに変換している

                key={question.id}はreactが配列の各要素をどう識別するかに使う目印
                これがないとリスト更新時にどの要素が変わったかをreactが正しく追跡できず、
                非効率な再描画やバグの原因になる */}

                {/* 設計書にQuestionItemコンポーネントが書かれていたが、作っていない
                
                設計書と実装に差異あり。(動作上に問題はなし。)*/}
            {questions.map((question)=>(
              <Typography
                  key={question.id} sx={{mb:2}}>{question.text}
              </Typography>
                    ))
            }
          </List>
        )}
    </>
  );
}