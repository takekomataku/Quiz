// export default function ErrorEvent(){
//     const handleClick=()=>{
//         throw new Error ('Errors occured in MyApp.');
//     }

//     return (
//         <button type="button" onClick={handleClick}>
//             エラー出力
//         </button>
//     );



// }

import { useErrorBoundary } from "react-error-boundary";

export default function ErrorEvent() {
    const { showBoundary } = useErrorBoundary();
    const handleClick = () => {
        try {
            throw new Error('An error occurred in MyApp.');
        } catch(e) {
            // ハンドラー内で発生した例外をError Boundaryに引き渡す
            showBoundary(e);
        }
    };
    return (
        <button type="button" onClick={handleClick}>
            エラー出力
        </button>
    );
}