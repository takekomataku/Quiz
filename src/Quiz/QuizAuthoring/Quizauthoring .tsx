//first thing first.
//問題を作成する画面全体を管理。questionformとquestionlistの二つの画面をまとめるコンポーネント
//※何かを処理する場所ではなく、２つの子を並べて配置するだけの役割。(橋渡し役（中継役）)

//😃ファイル名のAを大文字にしていないのは意図的ではない、間違えた

//question型を読み込んでいる。
//問題一問文のデータを表している
import type { Question } from '../../datas/types';
//panelは共通の枠線やタイトルを表示するために使っています
import { Panel } from '../Panel';
import QuestionForm  from './QuestionForm'; //問題を入力する
import QuestionList from "./QuestionList"; //登録済み問題を表示する


//これはQuizAuthoringが親(App.tsx)から受け取るデータ
type QuizAuthoringProps = {

    //Appが現在持っているquestions（現在の問題一覧）
    // (QuizAuthoringは初期値を受け取っているわけではありません。)

    questions: Question[]; //App.tsxから受け取る登録済みの問題一覧

    //Question型のデータを1つ受け取り、戻り値はない関数。
    // App.tsxへ新しい問題を追加してもらうための関数
    onAdd: (question: Question) => void; //親(App)へ問題を追加してもらうための関数
    /*QuestionFormにもonAddのやつがあった。
    同じ関数を2つのコンポーネントがバケツリレーで受け渡しているため、型定義も2箇所に出てくる


    ※App.handleAddQuestion
      │ この関数がそのまま渡る
      ▼
    QuizAuthoring の onAdd（同じ関数）
      │ この関数がそのまま渡る
      ▼
    QuestionForm の onAdd（同じ関数）


    😨なぜ2箇所に同じ型が書いてあるのか
    TypeScriptの型定義（type Props = {...}）は、その"コンポーネント"が「自分は何を受け取るか」を宣言するものです。
    あるコンポーネントの型定義が、別のコンポーネントの型定義と自動的に連動したりはしません。
    QuizAuthoringとQuestionFormは、それぞれ別のコンポーネントなので、それぞれが独立して「自分はこういうpropsを受け取ります」という型を書く必要がある。*/

};


//分割代入でpropsを取り出している
export function QuizAuthoring({
    questions,
    onAdd
}: QuizAuthoringProps) {


    return (

        <>
        {/* 問題追加用 */}
            <Panel title="問題を作る">

        {/* 親(App)から受け取ったonAdd(作られた問題)をQuestionFormへ渡している。 */}
                <QuestionForm onAdd={onAdd}/>

            </Panel>


        {/* 登録済み問題一覧 */}
            <Panel title={`登録済み ${questions.length}問`}>
        {/* 登録されている問題の表示。一覧表示に必要なquestionsを渡している。 */}
                <QuestionList questions={questions}/>
            </Panel>
        </>
    );
}

/*QuizAuthoringは、作問画面全体を管理する親コンポーネント。
親コンポーネントであるAppから、登録済み問題一覧と問題追加用の関数をPropsで受け取り、
それぞれQuestionListとQuestionFormへ渡しています。
フォーム入力と一覧表示の役割を分けることで、コンポーネントごとの責務を明確にし、
保守しやすい構成にしました。*/