

Quizauthoring解説 · MD
# QuizAuthoring フォルダ 解説
 
作問モード（問題を登録する機能）を構成する4つのファイルについての解説。
 
```
QuizAuthoring/
├── Quizauthoring.tsx  … 親：フォームと一覧をまとめる「窓口」
├── QuestionForm.tsx   … 子：問題を「入力する」
├── QuestionList.tsx   … 子：問題を「一覧表示する」
└── questionSchema.ts  … QuestionForm が使う「入力ルール」の定義
```
 
---
 
## 1. 全体の流れ（データがどう動くか）
 
### 登場人物
 
```
App.tsx              … 問題データを実際に持っている「本体」
  └ QuizAuthoring     … フォームと一覧を並べるだけの「窓口」
       ├ QuestionForm … 問題を入力する画面
       └ QuestionList … 登録済みの問題一覧を表示する画面
```
 
### ステップ1：アプリ起動時
 
`App.tsx` が `datas/questions.ts` にあるサンプル問題を「初期値」として、自分の中に
`questions` という**状態（state）** として持つ。
 
```ts
import { questions as initialQuestions } from './datas/questions';
const [questions, setQuestions] = useState<Question[]>(initialQuestions);
```
 
`questions.ts` のデータはあくまで「最初の1回だけ使われる初期値」であり、以後は
App が持つ `questions` state（メモリ上のデータ）の方が「本体」になる。
このためリロードすると、追加した問題は消えて `questions.ts` の中身に戻る
（DB保存はスコープ外のため）。
 
### ステップ2：作問モード画面が表示される
 
`App` は、自分が持っている `questions`（今の問題一覧）と、
`handleAddQuestion`（問題を追加する処理）という**2つのもの**を
`QuizAuthoring` に props として渡す。
 
`QuizAuthoring` はそれを右から左へ流すだけ（バケツリレー）で、さらに配る。
 
- `questions` → `QuestionList`（一覧表示用）へ
- `onAdd`（＝ `handleAddQuestion`）→ `QuestionForm`（登録用）へ
### ステップ3：ユーザーが問題を入力して「登録」を押す
 
`QuestionForm` が `questionSchema` のルールで入力内容をチェックし、
問題なければ `Question` 型のデータ1件分を組み立てる。
 
そして、渡されていた `onAdd`（＝実体は `App` の `handleAddQuestion`）に
そのデータを渡して呼び出す。
 
### ステップ4：Appの持っているデータが更新される
 
`handleAddQuestion` が呼ばれることで、`App` が持っている `questions` state に、
新しい1問が追加される。
 
```ts
const handleAddQuestion = (newQuestion: Question) => {
    setQuestions((prev) => [...prev, newQuestion]);
};
```
 
既存配列を直接書き換えず、スプレッド構文で「新しい配列」を作って渡している点が
ポイント。Reactは stateが新しい参照に変わったことを検知して再レンダリングする
仕組みのため。
 
### ステップ5：画面に反映される
 
`questions` state が更新されると、Reactが自動で再描画を行う。
`App` は更新後の `questions` をまた `QuizAuthoring` → `QuestionList` へ渡すので、
**追加した問題が一覧に即座に反映される**。
 
### 図でまとめると
 
```
[App: questionsを持つ]
   │  questions, onAdd を渡す
   ▼
[QuizAuthoring: 橋渡しするだけ]
   │                    │
   ▼                    ▼
[QuestionForm]      [QuestionList]
   │  入力 → onAdd(question) を呼ぶ
   │
   └──────────────► [App: questionsが更新される]
                            │
                            └─► 再描画 → QuestionListに新しい一覧が表示される
```
 
ポイントは、**「問題データはApp1箇所だけが持っていて、QuizAuthoring自身は
何のデータも持っていない」** こと。`QuestionForm` で作られたデータは、
いったん必ず `App` に渡ってから、また画面側に配り直される、という
「一往復」の流れになっている（Reactの単一方向データフローの実例）。
 
---
 
## 2. Quizauthoring.tsx（親コンポーネント）
 
何か処理をする場所ではなく、**2つの子を並べて配置するだけ**の役割。
 
```tsx
type QuizAuthoringProps = {
    questions: Question[]; // App から受け取る「登録済み問題一覧」
    onAdd: (question: Question) => void; // App から受け取る「問題を追加する関数」
};
```
 
```tsx
<Panel title="問題を作る">
    <QuestionForm onAdd={onAdd} />
</Panel>
 
<Panel title={`登録済み ${questions.length}問`}>
    <QuestionList questions={questions} />
</Panel>
```
 
受け取ったpropsを**そのまま右から左へ子コンポーネントに渡している**だけ
（`onAdd` は `QuestionForm` へ、`questions` は `QuestionList` へ）。
これを「バケツリレー（props drilling）」と呼ぶ。
`Quizauthoring.tsx` 自身は `questions` や `onAdd` の中身を一切いじらず、
ただの橋渡し役に徹している。
 
`Panel` はタイトル付きの枠を出す共通コンポーネントで、見た目を揃えるためだけの
もの（ロジックには関係ない）。
 
---
 
## 3. questionSchema.ts（入力ルールの定義）
 
**「何が正しい入力か」だけを定義したファイル**。`yup` というバリデーション
ライブラリのルールを書いている。
 
```ts
text: yup
    .string()
    .transform((value) => value.trim())  // 前後の空白を削る
    .required("問題文を入力してください")   // 空はNG
    .min(5, "...")                        // 5文字未満はNG
    .max(200, "..."),
```
 
各フィールドについて「型」「必須かどうか」「文字数」「エラーメッセージ」を
セットで書いている。
 
**このファイル単体ではUIと一切関係がない**。「ルールだけ」を切り出すことで、
`QuestionForm.tsx` の方は「どう表示するか」「送信されたらどうするか」に
専念できている。
 
> 注：要件定義書にあった「4選択肢の重複禁止」の独自バリデーション（test）は
> 現時点では未実装。必要であれば `.test()` を追加する余地がある。
 
---
 
## 4. QuestionForm.tsx（入力担当）
 
処理は大きく3段階に分かれる。
 
### ① フォームの初期化
 
```tsx
const { register, handleSubmit, reset, formState: { errors } } =
    useForm<FormData>({ resolver: yupResolver(questionSchema) });
```
 
`react-hook-form` の `useForm` に `questionSchema` を `yupResolver` 経由で渡し、
「入力値の管理」「バリデーション実行」「エラー保持」を全部ライブラリに任せる。
 
- `register("text")` … このテキスト欄を `text` という名前の入力値として登録
- `handleSubmit(onSubmit)` … 送信時、バリデーションが通ったら `onSubmit` を呼ぶ
- `errors.text?.message` … `text` 欄のエラーメッセージがあれば表示する
```tsx
<TextField
    label="問題文"
    {...register("text")}
    error={!!errors.text}
    helperText={errors.text?.message}
/>
```
 
「入力欄をライブラリに登録し、エラーがあれば赤枠とメッセージを出す」という
定型パターンが各TextFieldで繰り返されている。
 
### ② データの組み立て（onSubmit）
 
バリデーションが通ると `onSubmit(data)` が呼ばれる。`data` はフォームに
入力された生の値（`choice1`, `choice2`... のようにバラバラ）。
 
```ts
const question: Question = {
    id: crypto.randomUUID(),
    text: data.text,
    choices: [
        { id: "1", label: data.choice1 },
        { id: "2", label: data.choice2 },
        { id: "3", label: data.choice3 },
        { id: "4", label: data.choice4 },
    ],
    correctChoiceId: data.correctChoiceId,
    explanation: data.explanation,
    timeLimitSec: Number(data.timeLimitSec),
    category: data.category as Question["category"],
};
```
 
「フォーム用の入力しやすい形」を「アプリ全体で使う `Question` 型
（`choices` が配列）」に組み立て直す変換処理。
 
> **注意点（バグの可能性）**：選択肢の `id` を `"1"`〜`"4"` の固定値にしている。
> `questions.ts` の初期データ側は `crypto.randomUUID()` を使っており、
> id の作り方が統一されていない。現状の動作は `correctChoiceId` も同じ
> `"1"`〜`"4"` を使っているため問題なく動くが、将来的な拡張（並び替え等）を
> 考えると `crypto.randomUUID()` に統一した方が安全。その場合は
> `correctChoiceId` も「プルダウンの番号 → 対応する選択肢の実idへ変換」する
> 処理が別途必要になる。
 
### ③ 親に渡して、フォームを空にする
 
```ts
onAdd(question);
reset();
```
 
組み立てた `question` を、propsで受け取った `onAdd`
（実体は `App.tsx` の `handleAddQuestion`）に渡す。これで
「新しい問題データがApp側のstateに追加される」流れが起動する。
 
`reset()` は React Hook Form の機能で、フォームの入力欄を全部空に戻す
（連続で複数問登録しやすくするため）。
 
---
 
## 5. QuestionList.tsx（一覧表示担当）
 
```tsx
{
  questions.length === 0 ? (
      <Typography color="text.secondary">登録された問題はありません</Typography>
  ) : (
      <List>
          {questions.map((question) => (
              <Typography key={question.id} sx={{ mb: 2 }}>
                  {question.text}
              </Typography>
          ))}
      </List>
  )
}
```
 
やっていることは2つだけ。
 
1. `questions.length === 0` かどうかで「空の時のメッセージ」と「一覧表示」を
   出し分ける（三項演算子）
2. `questions.map(...)` で配列を1件ずつ `Typography` に変換して表示。
   `key={question.id}` は Reactが「配列の各要素をどう識別するか」に使う目印。
   これがないと、リスト更新時に「どの要素が変わったか」をReactが正しく
   追跡できず、非効率な再描画やバグの原因になる。
> 注：設計書に書かれていた `QuestionItem`（問題1件分を表示する専用
> コンポーネント）は実際には作られておらず、`QuestionList` が直接
> `Typography` で表示している。動作上は問題ないが、設計書と実装に
> 差異がある部分。
 
---
 
## 6. 補足：なぜ `onAdd` の型定義が複数ファイルに出てくるのか
 
`QuestionForm.tsx`
 
```ts
type Props = {
  onAdd: (question: Question) => void;
};
```
 
`Quizauthoring.tsx`
 
```ts
type QuizAuthoringProps = {
    questions: Question[]; // App.tsxから受け取る登録済みの問題一覧
    onAdd: (question: Question) => void; // 親(App)へ問題を追加してもらうための関数
};
```
 
同じ形の型が2箇所に出てくるが、これは「見た目は一緒だけど中身が違う」わけではない。
**実体（関数そのもの）は完全に同じ。別々なのは型の宣言（コード上の記述）の方。**
 
### 「中身（実体）」は完全に同じもの
 
`onAdd` という関数そのもの（実体）は、`App` → `QuizAuthoring` → `QuestionForm` と、
一切変わらず同じものが渡っている。
 
```
App.handleAddQuestion
      │ この関数がそのまま渡る
      ▼
QuizAuthoring の onAdd（同じ関数）
      │ この関数がそのまま渡る
      ▼
QuestionForm の onAdd（同じ関数）
```
 
`QuestionForm` の中で `onAdd(question)` を呼ぶと、実際に実行されるのは
`App` の `handleAddQuestion` である。関数を複製したり、途中で別物に変えたり
はしていない。JavaScript的には「同じ関数オブジェクトへの参照」がバケツリレー
されているだけ。
 
### 違うのは「型定義（宣言）」という“書類”の方
 
一方で、`type Props = {...}` や `type QuizAuthoringProps = {...}` という
**型の宣言**は、それぞれのファイルに**別々に書かれたコード**。
 
たとえるなら、実体（荷物）は同じでも、「受け取り伝票」はBさん用とCさん用を
それぞれが自分で紙に書いている状態。伝票（型定義）自体は2枚あり、それぞれ
独立した紙だが、書いてある内容（`(question: Question) => void` という形）が
たまたま同じなので、結果的に矛盾なく同じ荷物を受け渡せている。
 
### まとめ
 
| 対象 | 同じか違うか |
|---|---|
| `onAdd` という**関数の実体**（実際に実行される処理） | **完全に同じ**（`App.handleAddQuestion` そのもの） |
| `type Props` と `type QuizAuthoringProps` という**型の宣言**（コード上の記述） | **別々に書かれた、独立した2つの宣言**（たまたま同じ形をしているだけ） |
 
「実体は1つ、でもその実体を説明する型の記述は2箇所に別々に存在する」
というのが正確なイメージ。
 
### 重複を減らしたい場合（任意）
 
共通の型を1箇所（`types.ts`）にまとめて import する方法もある。
 
```ts
// types.ts に追加
export type OnAddQuestion = (question: Question) => void;
```
 
```ts
// QuizAuthoring.tsx
type QuizAuthoringProps = {
    questions: Question[];
    onAdd: OnAddQuestion;
};
```
 
```ts
// QuestionForm.tsx
type Props = {
    onAdd: OnAddQuestion;
};
```
 
こうすると「`onAdd` はこういう形の関数だ」という定義が1箇所にまとまり、
将来仕様が変わっても直す場所が1箇所で済む。ただし今回のアプリ規模では、
各コンポーネントで個別に書いても実害はなく、どちらも間違いではない。
 
---
 
## 7. 未実装・改善余地のまとめ（メモ）
 
- 選択肢の重複禁止バリデーション（要件定義書 §5）が `questionSchema.ts` に未実装
- `QuestionItem` コンポーネント（設計書のツリーに記載）が未作成。`QuestionList` に統合されている
- `QuestionForm.tsx` の選択肢id が `"1"`〜`"4"` 固定。`questions.ts` の `crypto.randomUUID()` と作り方が不統一
 
