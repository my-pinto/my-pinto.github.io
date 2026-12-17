MyPinto 性格・強み診断 修正版 v3

配置先：GitHub Pages の Personality-Strength-Navigator フォルダ直下

このフォルダの中身を、既存の Personality-Strength-Navigator フォルダ直下へ同じ階層で配置してください。
index.html、assets フォルダ、js フォルダを含みます。

人体マップ画像：assets/human-personality-map.jpg

主な修正：
・人体マップ画像を鮮明なホログラム人体画像へ変更
・部位ボタンと人体上の点灯位置を連動し、選択部位だけ呼吸するように点灯
・点灯の中心は透過し、輪郭と発光で表示
・部位詳細のスクロール領域を確保し、評価値の単位を「点」と明記
・7領域プロフィールを同サイズの横長7行に整理し、回答数や棒グラフ等を削除
・関係性と強みカードを同サイズの縦並び横長パネルに変更
・回答ボタンと免責パネルのグラデーションを削除
・冒頭図のニーズ／行動への接続線をパネルに重ならない長さへ調整
・冒頭図を上へ移動してCTAとの余白を確保


追加修正 v8（2026-12-16）
・回答ボタン押下／選択時はグラデーションを使わず、単色の沈み込み表現に変更
・集計演出の回転リングを連続した緑色のグラデーションに変更
・冒頭図の「あなたらしさ」を円の中心へ配置
・冒頭図に縮小から拡大して収まる表示アニメーションを追加

採点ロジック修正 v16（2026-12-17）
・人体マップは、回答傾向スコア上位3部位のみを表示
・部位ごとの平均点で比較し、部位に含まれる質問数の多さだけで得点が偏らないよう、7領域（能力・特性・動機・欲求・価値観・行動傾向・環境適合）単位の平均を等しい比重で集約
・複数部位に重複して関連づけられた特徴は、関連部位数に応じて証拠の重みを按分
・未回答、経験なし、機会なし、判断困難、回答保留は得点化しない
・同点の場合は同率順位として表示し、根拠回答数を補助情報として表示
・質問票の60問すべてを人体マップのいずれかの部位に対応づけ
・回答根拠が不足している場合は、無理に3部位を生成しない
・人体マップは自己回答の傾向を整理する比喩的な表示であり、医学的・心理学的な診断や客観的能力測定ではありません

追加実装（今回の作業コピー）
- js/cluster-engine.js: 14種類の横断クラスターを生成します。能力・特性・動機・欲求・価値観・行動・環境を単純平均せず、環境は文脈情報として分離します。
- js/emblem-engine.js: クラスター根拠から漢字候補を作り、同一クラスター・意味重複を避けて個性紋章候補を選びます。
- js/emblem-engine.tests.js: クラスターと紋章選出の基本テストです。

注意：今回追加した2つのエンジンはモジュール単体として実装・テスト済みですが、index.htmlの結果画面への接続、紋章の実画像生成、相性エンジンへの接続はまだ行っていません。色名・漢字辞書・重複判定は初期仕様であり、利用者データによる妥当性検証前です。

追加開発ステージ（profile-engine.js）
- buildPersonalityProfile(answerMap) が既存解析・14クラスター・人体マップ・領域プロフィール・個性紋章を一つの結果オブジェクトに統合します。
- 異なるドメインの得点はクラスター内で平均せず、ドメイン別facetとして保持し、代表facetを明示します。
- 回答傾向が均一な場合は、個性紋章を無理に生成せず保留します。
- comparePersonalityProfiles(profileA, profileB) は2人分の回答結果がある場合のみ比較参考値を返します。単独プロフィールから相手との相性を推定しません。
- index.html は profile-engine.js を呼び出すよう接続済みですが、14クラスター・個性紋章を結果画面に表示するUIは未実装です。公開ページの置換用完成版ではありません。

結果画面への表示接続（2026-12-17 開発ステージ）
- 01 人体性格マップカード内に「個性紋章」パネルを追加し、3文字・各文字の意味・色彩テーマ・説明を profile-engine の結果から表示します。
- 回答傾向が均一、または根拠不足の場合は、3文字を作らず保留理由を表示します。
- 04 強みの構造カードに14クラスターの上位6件を追加し、主な側面（能力・特性・動機・ニーズ・価値観・行動傾向など）と根拠回答数を併記します。環境の好みは主得点へ混ぜません。
- 03 本質・関係性カードに相性比較の説明を追加しました。相手の回答がない状態で相性を断定しません。
- 表示内容は自己回答に基づく参考情報です。100点表示は集団内順位・百分位・客観的能力値ではありません。
- 既存の6カード構成は維持しています。3つの新しいコンセプト（個性紋章・人体マップ・相性比較）を、既存カードの中に段階的に接続しています。

今回の検証：既存解析テスト、紋章テスト、統合プロフィールテストをすべて実行し通過。index.html 内の module script を抽出して Node.js 構文チェック済み。実機 iPhone Safari の表示確認は未実施です。

個性紋章ビジュアル追加（2026-12-17）
- assets/personal-emblem-crystal-frame.png を追加。透明背景のクリスタル装飾フレームを使用し、診断結果の3文字を中央に動的表示します。
- 3文字と意味の表示は既存のemblem-engine.jsの選出結果を使用し、均一回答・根拠不足の場合は文字を確定せず保留表示にします。
- 色彩テーマは診断結果のパレットを中央文字の色へ反映します。フレーム自体は共通装飾素材であり、漢字と色が個人ごとに変わる設計です。
- 既存解析・紋章・統合プロフィールのテスト通過。HTML内module script構文確認済み。実機iPhone Safariの視覚確認は未実施です。


相性比較エンジン更新（2026-12-17）
- js/compatibility-engine.js を独立モジュール化し、2人分の診断プロフィールを入力した場合のみ比較結果を返します。
- 比較軸は価値観25%、動機・ニーズ25%、対人・コミュニケーション20%、行動・ペース10%、環境の好み20%。環境の好みは能力や価値観へ混ぜず、独立軸として扱います。
- 各軸は比較可能な共通特徴が2項目以上ある場合のみ参考値を表示します。2軸未満しか算出できない場合は全体類似度を保留します。
- 差が大きい軸は「補完型」と判定せず、互いの希望を確認する会話のきっかけとして提示するデータを返します。類似度は関係の良し悪し・将来の相性を保証しません。
- index.html の説明文も、5軸比較と差異を補完と決めつけない旨に更新しました。

今回の追加テスト：analysis-engine.tests.js、emblem-engine.tests.js、profile-engine.tests.js を実行し、すべて通過。互換性比較の5軸、環境軸の独立性、補完関係を断定しない説明をテストで確認。実機iPhone Safari確認は未実施です。

相性共有UI追加（2026-12-17）
- 結果画面から、本人の操作で回答共有コード（MP1-...）を生成できます。
- 相手から受け取ったコードを貼り付けて、ブラウザ内で2人分のプロフィールを比較できます。
- コードに含めるのは質問IDと回答値／回答状態のみ。氏名・連絡先等は含めず、外部サーバーへ送信しません。
- 20問未満では共有コード生成・比較を拒否します。形式・質問ID・値域・回答状態を検証します。
- コピー機能が使えない環境では、コード欄を長押しして手動コピーできます。
- 比較結果は回答傾向の参考値であり、関係の良し悪しや将来の相性を判定しません。
- js/compatibility-share.tests.js で共有コードの往復と不正コード拒否を確認しました。
- iPhone Safari実機でのタップ・クリップボード・表示確認は未実施です。

[2026-12-17 Compatibility emblem result stage]
- Added js/compatibility-narrative.js and tests.
- Two-person comparison now renders a dedicated relationship emblem panel, similarity band title, common areas, difference areas, and conversation prompts.
- The emblem is an interpretive visual label only; it does not classify relationship quality, predict outcomes, or claim complementarity.
- Comparison axes remain separately displayed; insufficient evidence is held rather than scored.
- Tests: node js/compatibility-narrative.tests.js plus all existing analysis/profile/share tests.
- Not yet verified on iPhone Safari. This is a development-stage archive, not a deployment approval.

相性紋章ビジュアル：assets/compatibility-crystal-crest.png を追加し、2人比較結果の紋章マークに接続。画像保存は既存の6カード書き出し処理でカード03を含むため、比較結果表示中は紋章も保存対象に含まれます。実機Safariでの保存確認は未実施。

[2026-12-17 Neo Geometric / Holographic Emblem Direction]
- Replaced the former fantasy crystal-style personal and compatibility crest assets with a shared futuristic geometric titanium / optical-glass / holographic frame.
- The personal emblem keeps its dynamically rendered three-kanji identity and result-derived text colors in the open center.
- The compatibility emblem uses the same visual language to maintain a consistent brand system.
- The generated artwork's checkerboard preview background was removed and saved as an RGBA PNG with transparent center and exterior.
- This is a shared base frame; individual crest geometry is not yet algorithmically unique per result. Color/text remain data-driven.
- Real iPhone Safari rendering and image-save verification are still required before production deployment.

[2026-12-17 Individualized Neo-Geometric Emblem Engine]
- Added js/emblem-design-engine.js. The lead evidence-backed cluster selects the emblem's outer contour, inner geometric pattern, and material family; the secondary cluster influences light flow and palette.
- Glow positions and intensity respond deterministically to the selected clusters and available evidence. The six requested design axes (outline, inner geometry, light flow, material/palette, glow positions/intensity, and central three-kanji identity) are rendered in an inline SVG.
- Removed the fixed shared crystal-frame image from the personal emblem display. The personal crest is now generated as a parametric SVG for each profile rather than using a single fixed raster frame.
- If the emblem is held for insufficient evidence or indistinct answers, the design remains subdued and no personalized three-kanji identity is forced.
- Added js/emblem-design-engine.tests.js to verify that different feature profiles change outline, pattern, flow, material, palette, glow positions, and that insufficient evidence is held.
- Tests executed: analysis-engine.tests.js, emblem-engine.tests.js, profile-engine.tests.js, compatibility-share.tests.js, compatibility-visual.tests.js, compatibility-narrative.tests.js, emblem-design-engine.tests.js. All passed. Inline module script syntax checked with Node.js.
- This is deterministic rule-based visual personalization, not free-form AI artwork per user. The same answer profile always produces the same emblem. iPhone Safari visual rendering and image export still require real-device confirmation.

個性紋章の表示仕様修正（2026-12-17）
- 個性紋章の中央にあった漢字3文字の重ね表示を完全に撤去しました。
- 紋章は回答根拠から生成する、文字を含まないNeo-Geometric × Holographicの固有シンボル／バッジとして表示します。
- 漢字3文字は「個性称号」として紋章の外側に独立表示し、各文字の意味も別カードで説明します。
- 紋章のSVG生成関数には文字要素・漢字の挿入処理がありません。画像保存は結果カードをDOMから画像化する既存処理のため、分離後の表示も保存対象です（iPhone Safari実機での保存確認は未実施）。
- js/emblem-display.tests.js を追加し、紋章内に文字レイヤーがないこと、3文字称号が独立DOMに表示されることを検証します。
- 紋章は固定画像を複数枚切り替える方式ではなく、14クラスターの主・副特徴から輪郭・内部構造・光の流れ・配色・発光を決定論的に組み立てる方式です。同じ回答プロフィールは同じ造形になります。全ての回答差が必ず別デザインになるという意味ではありません。
- 今回の変更は開発ステージです。実機iPhone Safariでの見え方・画像保存は未検証です。
