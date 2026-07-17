type StateCounterProps = {
    step: number;
    onUpdate: (step: number) => void;
}
export default function StateCounter({ step, onUpdate }: StateCounterProps) {
    const handleClick = () => onUpdate(step); // 1
    return (
        <button onClick={handleClick}>
            <span>{step}</span>
        </button>
    );
}
