// const { text } = require("stream/consumers");

let count = 0;

const button = document.getElementById('buttonCountr');
const text = document.getElementById('increasethenumber');

button.addEventListener('click', () => {
    count++;

    //ここはtextcontentにしなければならないなぜなら
    // 文字を書き換えるときはtextcontentという決まった命令があるから
    text.textContent = `${count}回クリックされました`;
}
);