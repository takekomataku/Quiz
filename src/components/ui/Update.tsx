//state値更新のための構文

import { useState } from "react";

//この関数は外から何も受け取らない部品、という意味
export default function Update() {
  const [count, setCount] = useState(0);

  //setcountを2度実行して結果を2とする(2ずつ増える)
  //コメントアウトの方は上書きになってしまっているが、
  // このコードは前の値を引数にしているので、2回実行されると2ずつ増える
  const handleClick = () => {
    setCount(count + 1);
    setCount(count => count + 1);
  };

  //下のようにしてしまうと、setCountが2回実行されるが、countの値は1しか増えない
  //なぜなら二個目は上書きされてしまうから。だから、上のように書く必要がある。
// setCount(count +1);
// setCount(count +1);


//🍀🍀上の二種類は参照先が違う(countの値を参照しているか、setCountの引数のcountを参照しているか)


  return (
    <div>
      <button onClick={handleClick}>カウント</button>
      <p>{count}回クリックされました</p>
    </div>
  );
}