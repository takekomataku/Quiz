// import { ErrorBoundary, type FallbackProps } from "react-error-boundary";
// import ErrorRetryThrow from "./ErrorRetryThrow";

// function toErrorMessage(err: unknown): string {
//     if (err instanceof Error) return err.message;
//     if (typeof err === "string") return err;
//     try {
//       return JSON.stringify(err);
//     } catch {
//       return String(err);
//     }
// }

// export default function ErrorRetryRoot() {
//     // エラー時に実行される処理
//     const handleFallback = ({ error, resetErrorBoundary }: FallbackProps) => {
//         return (
//             <div>
//                 <h4>以下のエラーが発生しました。</h4>
//                 <p>{toErrorMessage(error)}</p>
//                 <button type="button" onClick={resetErrorBoundary}>
//                     Retry
//                 </button>
//             </div>
//         );
//     };
//     // リセット時に実行される処理
//     const handleReset = () => console.log('Retry!!');

//     return (
//         <>
//             <h3>Error Boundaryの基本</h3>
//             <ErrorBoundary
//                 onReset={handleReset}
//                 fallbackRender={handleFallback}
//             >
//                 <ErrorRetryThrow />
//             </ErrorBoundary>
//         </>
//     );
// }

import { ErrorBoundary } from "react-error-boundary";
import ErrorRetryThrow from "./ErrorRetryThrow";
import ErrorFallback from "./ErrorFallback";
import ErrorEvent from "./ErrorEvent";

export default function ErrorRetryRoot() {
    // リセット時に実行される処理
    const handleReset = () => console.log('Retry!!');

    return (
        <>
            <h3>Error Boundaryの基本</h3>
            <ErrorBoundary
                onReset={handleReset}
                FallbackComponent={ErrorFallback}>
                <ErrorEvent />
            </ErrorBoundary>
        </>
    );
}