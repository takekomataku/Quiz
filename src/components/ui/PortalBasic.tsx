import { useState } from "react";
import { createPortal } from "react-dom";
import './PortalBasic.css';

//createPortalの役割：Reactコンポーネントツリー上ではこの場所(PortalBasicの中)に存在するが、実際のDOM描画先はdonNodeにするというし指定（？）

//createPortalを使わなかったら?
//「プログラムの都合（データを簡単に受け渡したい）」と、
// 「HTML/CSSの都合（他の要素に邪魔されず画面の最前面にきれいに表示したい）」を両立させるための裏技。


export default function PortalBasic() {
    const [show, setShow] = useState(false);
    const handleDialog = () => setShow(s => !s);

    return (
        <form>
            <button type="button" onClick={handleDialog} disabled={show}>
                ダイアログを表示
            </button>
            {show && createPortal(
                <div className="dialog">
                    <p>Portalで生成されたダイアログ</p>
                    <button type="button" onClick={handleDialog}>
                        閉じる
                    </button>
                </div>, // 第一引数
                document.getElementById('dialog') as HTMLElement
                 //第二引数
                 //htmlのidがdialogであるものをとってくる
            )} 
        </form>
    );
}