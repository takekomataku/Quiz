import '../stories/button.css';

/**
 * Propsの型定義
 * HTMLButtonElementの標準属性（onClick, disabled等）も継承します
 */
interface MyButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    /** ボタンの強調表示フラグ */
    primary?: boolean;
    /** 背景色のカスタム指定 */
    backgroundColor?: string | null;
    /** サイズ展開 */
    size?: 'small' | 'medium' | 'large';
    /** ボタンのラベル（必須） */
    label: string;
}

export default function MyButton({
    primary = false,
    backgroundColor = null,
    size = 'large',
    label = 'Button',
    ...props
}: MyButtonProps) {
    // primary属性に応じてスタイルクラスを決定
    const mode = primary ? 'storybook-button--primary' : 'storybook-button--secondary';
    return (
        <button
            type="button"
            className={['storybook-button', `storybook-button--${size}`, mode].join(' ')}
            style={backgroundColor ? { backgroundColor } : undefined}
            {...props}
        >
            {label}
        </button>
    );
}