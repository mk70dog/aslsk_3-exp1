# Firebase 同期の準備(1回だけ・約15分)

(ダルマのプロジェクト aslsk-sync は準備済み。URL と API キーはアプリに初期値で入っている。ルールは "$app" の形で aslsk・sumo 共用)

1. https://console.firebase.google.com を Google アカウントで開き「プロジェクトを作成」。名前は例: aslsk-sync。Google アナリティクスはオフでよい。
2. 左の「構築 → Authentication」→「始める」→「ログイン方法」で「匿名」を有効にして保存。
3. 「構築 → Realtime Database」→「データベースを作成」→ 場所は「シンガポール(asia-southeast1)」→「ロックモードで開始」。(テストモードは30日で止まるので使わない)
4. Realtime Database の「ルール」タブに下を貼って「公開」。

```json
{
  "rules": {
    "aslsk": {
      "$room": {
        ".read": "auth != null && $room.length >= 20",
        ".write": "auth != null && $room.length >= 20"
      }
    }
  }
}
```

5. 「データ」タブ上の URL(https://〜firebasedatabase.app)をコピー。
6. 歯車 →「プロジェクトの設定」→「全般」の「ウェブ API キー」(AIza〜)をコピー。
7. アプリ: メニュー → システム →「🔥 同期の方法」に URL と API キーを入れ、ルーム鍵の「作る」→「保存してつなぐ」→「テスト(書いて読む)」で ✓ を確認 →「Firebase」を押す。
8. 2台目: 同じ URL・API キーと、1台目のルーム鍵(「コピー」してメモや AirDrop で渡す)を入れて「Firebase」。

- ルーム鍵が「合い言葉」です。人に見せない。
- 戻す時は「GitHub Gist」を押すだけ(Gist の設定は残っています)。
- システムログの「⇅ Gistに送る」は Firebase のときも GitHub の Gist に送ります。
