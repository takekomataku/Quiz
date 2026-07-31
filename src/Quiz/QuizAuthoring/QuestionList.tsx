import {
  List,
  Typography,
} from "@mui/material";

import type { Question } from "../../datas/types";


type Props = {
  questions: Question[];
};


export default function QuestionList({
  questions
}: Props) {


  return (

    <>

      {
        questions.length === 0 ? (

          <Typography color="text.secondary">
            登録された問題はありません
          </Typography>

        ) : (

          <List>

            {
              questions.map((question)=>(

                <Typography
                  key={question.id}
                  sx={{
                    mb:2
                  }}
                >

                  {question.text}

                </Typography>

              ))
            }

          </List>

        )
      }


    </>

  );

}