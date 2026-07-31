import type { Question } from './types'; //開発：小松

/**
 * 問題データの雛形。
 *
 * 使い方：
 * 1. docs/問題作成シート.md で内容を固める
 * 2. このファイルをコピーして src/datas/questions.ts を作成
 * 3. 下記の makeQuestion() を使い、シートの内容を1問ずつ埋めていく
 * 4. 最低8問、JavaScript / TypeScript / React 各カテゴリ最低2問になっているか確認する
 *
 * makeQuestion() は choices の label 配列から Choice[] を自動生成し、
 * correctLabel（正解の選択肢の文言）から correctChoiceId を自動で紐づけるヘルパー。
 * 手で id を書き間違えるミスを防ぐための補助関数（必須ではないので使わなくてもよい）。
 */

type QuestionDraft = {
    text: string;
    choices: [string, string, string, string]; // 選択肢1〜4の文言
    correctLabel: string;                      // 正解の選択肢の文言（choices のいずれかと一致させる）
    explanation: string;
    timeLimitSec: number;
    category: Question['category'];
};

function makeQuestion(draft: QuestionDraft): Question {
    const choices = draft.choices.map((label) => ({
        id: crypto.randomUUID(),
        label,
    }));

    const correct = choices.find((c) => c.label === draft.correctLabel);
    if (!correct) {
        throw new Error(
            `correctLabel "${draft.correctLabel}" が choices の中に見つかりません: "${draft.text}"`
        );
    }

    return {
        id: crypto.randomUUID(),
        text: draft.text,
        choices,
        correctChoiceId: correct.id,
        explanation: draft.explanation,
        timeLimitSec: draft.timeLimitSec,
        category: draft.category,
    };
}

export const questions: Question[] = [
    // ---- JavaScript（最低2問） ----
    makeQuestion({
        text: 'const で宣言した変数について正しいものはどれですか？',
        choices: ['再代入ができない', '再代入ができる', '宣言時に値を指定する必要がない', 'var と同様に再宣言ができる'],
        correctLabel: '再代入ができない',
        explanation: 'const は定数を宣言するため、一度値が設定されると再代入ができません。',
        timeLimitSec: 30,
        category: 'JavaScript',
    }),
    makeQuestion({
        text: '（記入）',
        choices: ['（記入）', '（記入）', '（記入）', '（記入）'],
        correctLabel: '（記入）',
        explanation: '（記入）',
        timeLimitSec: 30,
        category: 'JavaScript',
    }),

    // ---- TypeScript（最低2問） ----
    makeQuestion({
        text: '文字列型の変数を宣言するときの正しい書き方はどれですか？',
        choices: ['let name = string;', 'let name: string;', 'let name<String>;', 'string name;'],
        correctLabel: 'let name: string;',
        explanation: 'TypeScriptでは 変数名: 型 の形式で型を指定します。 ',
        timeLimitSec: 30,
        category: 'TypeScript',
    }),
    makeQuestion({
        text: '（記入）',
        choices: ['（記入）', '（記入）', '（記入）', '（記入）'],
        correctLabel: '（記入）',
        explanation: '（記入）',
        timeLimitSec: 30,
        category: 'TypeScript',
    }),

    // ---- React（最低2問） ----
    makeQuestion({
        text: '（記入）',
        choices: ['（記入）', '（記入）', '（記入）', '（記入）'],
        correctLabel: '（記入）',
        explanation: '（記入）',
        timeLimitSec: 30,
        category: 'React',
    }),
    makeQuestion({
        text: '（記入）',
        choices: ['（記入）', '（記入）', '（記入）', '（記入）'],
        correctLabel: '（記入）',
        explanation: '（記入）',
        timeLimitSec: 30,
        category: 'React',
    }),

    // ---- 残り（好きなカテゴリで2問以上追加し、合計8問以上にする） ----
    makeQuestion({
        text: 'Reactコンポーネントが返す画面の記述方法を何といいますか？',
        choices: ['HTML', 'JSX', 'TSX', 'XML'],
        correctLabel: 'JSX',
        explanation: 'Reactでは、JavaScriptの中にHTMLのような構文を書ける JSX を使用します。',
        timeLimitSec: 30,
        category: 'JavaScript',
    }),
    makeQuestion({
        text: '（記入）',
        choices: ['（記入）', '（記入）', '（記入）', '（記入）'],
        correctLabel: '（記入）',
        explanation: '（記入）',
        timeLimitSec: 30,
        category: 'React',
    }),
];