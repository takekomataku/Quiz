// import MyButton from "./MyButton";

// // 基本情報を宣言
// export default {
//     title: 'MyApp/MyButton',
//     component: MyButton,
// };

// // Indexストーリーを追加
// export const Index = {
//     render: () => <MyButton
//         primary
//         size="large"
//         label="ボタン"
//         onClick={() => { console.log('Hello Storybook!!'); }}
//     />
// };

// // Whiteストーリーを追加
// export const White = {
//     render: () => <MyButton
//         size="large"
//         label="ボタン"
//         backgroundColor="#fff"
//     />
// };

import type { Meta, StoryObj } from '@storybook/react-vite';
//import typeと書くことで、これはTypeScriptの方だからJSには変換しなくていいよと伝えている
import MyButton from "./MyButton";

const meta: Meta<typeof MyButton> = {
  // metaはこのコンポーネント全体の設定を書いている
  // type of MyButton: MyButtonというコンポーネントの方を取得するということ
  // 1. title: サイドバーでの階層構造
  title: 'MyApps/MyButton',
  
  // 2. component: 対象コンポーネント(表示するコンポーネント)
  component: MyButton,

  // 3. args: コンポーネント全体で共有するデフォルトProps
  // これにより、各ストーリーで重複する記述を減らせます

  //args:全ストーリー共通の初期値
  // 全員が最初にもらうProps
  //前回はrender: () =>で毎回書いていたが今回はmeta.argsでまとめている
  args: {
    primary: false,
    size: 'medium',
    label: 'Button',
  },

  // 4. argTypes: 右側のパネル（Controls）のUIや挙動を詳細に設定
  //StorybookのControlsを設定している
  argTypes: {
    backgroundColor: { 
      control: 'color', //カラーピッカーになる
      description: 'ボタンの背景色を指定します' 
    },
    size: {
      control: 'inline-radio', // ラジオボタン形式に変更
      options: ['small', 'medium', 'large'],
    },
    onClick: { action: 'clicked' }, // ログ出力用のアクション
    //ボタンを押すとActionsのタブにclickedと表示される。
    //(console.log()と書かなくても確認できる)

  },

  // 5. decorators: ストーリーを特定の要素でラップする（余白の付与など）
  //全部のストーリーに余白、中央よせが付く。
  decorators: [
    //StoryにはReactコンポーネントが入りますとTSに教えている
    (Story: React.ComponentType) => (
      <div style={{ padding: '2rem', display: 'flex', justifyContent: 'center' }}>
        <Story />
      </div>
    ),
  ],

  // 6. parameters: Storybookのアドオンや表示に関する設定
  parameters: {
    layout: 'centered', // コンポーネントを画面中央に配置
    backgrounds: {
      default: 'light',
    },
  },
};

//設定をstorybookへ渡している
export default meta;

// --- ストーリーの定義 ---
//MyButton用のストーリー型を作っている
type Story = StoryObj<typeof MyButton>;

// Indexストーリー: metaのargsを継承しつつ上書き
//meta.argsにsize="medium"なのでindexではprimaryだけ変更している
export const Index: Story = {
  args: {
    primary: true,
    label: 'ボタン',
  },
};

// Whiteストーリー
export const White: Story = {
  args: {
    size: 'small',
    // label: 'ボタン',
    backgroundColor: '#fff',
  },
};

// この書き方の一番のメリット

// 前回は

// render:()=>(
// <MyButton
//  primary
//  size="medium"
//  label="ボタン"
// />
// )

// をストーリーごとに毎回書いていました。

// 今回の書き方では、

// 共通の値は meta.args にまとめる
// 各ストーリーでは「違う部分だけ」を書く

// という形になっています。