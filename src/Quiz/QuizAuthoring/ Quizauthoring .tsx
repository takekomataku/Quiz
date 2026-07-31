import { Typography } from '@mui/material';
import type { Question } from '../../datas/types';
import { Panel } from '../Panel';
import QuestionForm  from './QuestionForm';
import QuestionList from "./QuestionList";


type QuizAuthoringProps = {
    questions: Question[];
    onAdd: (question: Question) => void;
};


//ここにquestionsを追加したらエラーきえた
export function QuizAuthoring({
    questions,
    onAdd
}: QuizAuthoringProps) {


    return (

        <>
            <Panel title="問題を作る">

                <QuestionForm
                    onAdd={onAdd}
                />

            </Panel>


            <Panel title={`登録済み ${questions.length}問`}>

                <QuestionList
                    questions={questions}
                />

            </Panel>

        </>

    );
}