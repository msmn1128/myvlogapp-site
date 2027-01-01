// Google の許可の画面から戻ってくるページ。今は許可が通ったかを出すだけで、受け取ったトークンは使わず、どこにも送らない。
const params = new URLSearchParams(location.hash.slice(1));
// トークンが履歴や画面のURLに残らないよう、先に消す
history.replaceState(null, "", location.pathname);
const result = document.getElementById("result");
if (params.has("access_token")) {
  result.textContent = "許可できました。この画面は閉じてかまいません。";
} else if (params.get("error") === "access_denied") {
  result.textContent = "許可を取りやめました。";
} else if (params.has("error")) {
  result.textContent = "ログインできませんでした（" + params.get("error") + "）。";
} else {
  result.textContent = "このページは、アプリからログインするときに使います。";
}
