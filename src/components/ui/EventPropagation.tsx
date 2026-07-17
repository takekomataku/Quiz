//イベントの伝播
//bubbling faise
//preventDefaultは画面遷移のキャンセる※まあまあ出てくる
//captureは親要素から子要素に向かって伝播する前に、親要素で処理を実行するためのイベントハンドラ(?)



export default function EventPropagation() {
    const handleParent = () => alert ('#PARENT run');
    const handleMy = () => alert ('#MY run');
    const handleChild = () => alert ('#CHILD run');

    //OnClickCaptureは、クリックイベントが発生したときに、親要素から子要素に向かって伝播する前に、親要素で処理を実行するためのイベントハンドラ。
return (
     <div id="parent" onClickCapture={handleParent}>親要素
        <div  id="my" onClickCapture={handleMy}>現在要素
            {/* 先にクリックされたら実行されるプログラムがないか探すから、onClickが先に実行される */}
            <a id="child" href="https://wings.msn.to" onClickCapture={handleChild}>子要素</a>
        </div>
    </div>
    );
}