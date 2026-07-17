//useRefはreactで管理してない
import {useRef} from "react";


export default function FormFile() {
    //fileというのはuseRef(React)の機能である
    //fileという名前でなくても大丈夫
    const file = useRef<HTMLInputElement>(null);



function show() {
    //!を消すと送信ボタンを押しても何も反応しない
    //現在のファイルに入ってるかどうなのか！？
    //!はfalseだった場合、という意味になる
    //何かしらのファイルが入っていますか？の文
    if (!file.current) return;

    //currentfilesとは、とってきたファイル（選択したファイル）
    const currentFiles = file.current.files;

    
    //fileがない時はreturnされる
    if (!currentFiles) return;

            console.log(!currentFiles);
            //→→→ファイルがあればfalseになる


    for(const currentFile of currentFiles) {
        console.log(`ファイル名:${currentFile.name}`);
        console.log(`種類:${currentFile.type}`);
        console.log(`サイズ:${currentFile.size}`);
    }
}



return(
        <form>
            <input 
            // ファイル選択ボタン
            type = "file"
            ref={file} multiple />
            <button type="button" onClick={show}>送信</button>
        </form>
    )
}