import type React from "react";


export default function EventKey() {
    const handleKey = (e: React.KeyboardEvent<HTMLInputElement>) => {


        if (e.ctrlKey && e.key === 'q'){

            //↓↓↓↓基本的な処理を中止する、という意味。ブラウザのデフォルトの動作をキャンセルする。
            e.preventDefault();
            alert('Ctrl + qが押されました');
        }
    
    };
    return (
        //🍀🍀🍀
        //ctrl + qが押されたらalertを出すs
        <input type = 'text' onKeyDown={handleKey} />
    );
}
