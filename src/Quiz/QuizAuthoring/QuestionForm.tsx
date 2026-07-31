import {
  Box,
  Button,
  MenuItem,
  TextField,
  Typography,
} from "@mui/material";

import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";

import type { Question } from "../../datas/types";
import { questionSchema } from "./questionSchema";


type Props = {
  onAdd: (question: Question) => void;
};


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


export default function QuestionForm({
  onAdd
}: Props) {


  const {
    register,
    handleSubmit,
    reset,
    formState:{
      errors
    }

  } = useForm<FormData>({

    resolver:yupResolver(questionSchema)

  });



  const onSubmit = (data:FormData)=>{


    const question:Question = {

      id:crypto.randomUUID(),

      text:data.text,


      choices:[
        {
          id:"1",
          label:data.choice1
        },
        {
          id:"2",
          label:data.choice2
        },
        {
          id:"3",
          label:data.choice3
        },
        {
          id:"4",
          label:data.choice4
        }
      ],


      correctChoiceId:data.correctChoiceId,


      explanation:data.explanation,


      timeLimitSec:Number(data.timeLimitSec),


      category:data.category as Question["category"]

    };


    onAdd(question);


    reset();

  };



  return (

    <Box
      component="form"
      onSubmit={handleSubmit(onSubmit)}
      sx={{
        display:"flex",
        flexDirection:"column",
        gap:2,
        maxWidth:600,
        mx:"auto"
      }}
    >


      <Typography
        variant="h5"
      >
        問題作成
      </Typography>



      <TextField

        label="問題文"

        {...register("text")}

        error={!!errors.text}

        helperText={errors.text?.message}

      />



      <TextField

        label="選択肢1"

        {...register("choice1")}

        error={!!errors.choice1}

        helperText={errors.choice1?.message}

      />



      <TextField

        label="選択肢2"

        {...register("choice2")}

        error={!!errors.choice2}

        helperText={errors.choice2?.message}

      />



      <TextField

        label="選択肢3"

        {...register("choice3")}

        error={!!errors.choice3}

        helperText={errors.choice3?.message}

      />



      <TextField

        label="選択肢4"

        {...register("choice4")}

        error={!!errors.choice4}

        helperText={errors.choice4?.message}

      />



      <TextField

        select

        label="正解"

        defaultValue=""

        {...register("correctChoiceId")}

        error={!!errors.correctChoiceId} //テキストフィールドの枠の色

        helperText={errors.correctChoiceId?.message}

      >

        <MenuItem value="1">
          選択肢1
        </MenuItem>


        <MenuItem value="2">
          選択肢2
        </MenuItem>


        <MenuItem value="3">
          選択肢3
        </MenuItem>


        <MenuItem value="4">
          選択肢4
        </MenuItem>


      </TextField>




      <TextField

        label="解説"

        multiline

        rows={4}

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

        select

        label="カテゴリ"

        defaultValue=""

        {...register("category")}

        error={!!errors.category}

        helperText={errors.category?.message}

      >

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




      <Button

        type="submit"

        variant="contained"

        size="large"

      >

        問題を登録

      </Button>



    </Box>

  );

}