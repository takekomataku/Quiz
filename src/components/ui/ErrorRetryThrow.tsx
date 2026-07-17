export default function ErrorRetryThrow() {
    if (Math.random() < 0.6) {
        throw new Error('Errors occurred in MyApp.');
    }
    return (
        <p>正しく実行されました</p>
    );
}