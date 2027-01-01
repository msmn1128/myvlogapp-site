// Google の許可の画面から戻ってくるページ。受け取ったものを、そのまま MyVlogApp へ渡すだけ。
// トークンは「#」の後ろに付いて届くので、このページのサーバー(GitHub)には送られない。ここから外へも送らない。
const params = new URLSearchParams(location.hash.slice(1));
// トークンが履歴や画面のURLに残らないよう、先に消す
history.replaceState(null, "", location.pathname);

const result = document.getElementById("result");
const open = document.getElementById("open");
// 照合の文字列の先頭で、渡す先の版が決まる。これ以外のアプリには渡さない
const packages = { r: "com.masamune.myvlogapp", d: "com.masamune.myvlogapp.debug" };
const state = params.get("state") || "";

if (!/^[rd][0-9a-f]{32}$/.test(state)) {
  result.textContent = "このページは、アプリからログインするときに使います。";
} else {
  const query = new URLSearchParams();
  for (const name of ["state", "access_token", "expires_in", "scope", "error"]) {
    if (params.has(name)) query.set(name, params.get(name));
  }
  const url = "intent://signin?" + query + "#Intent;scheme=myvlogapp;package=" + packages[state[0]] + ";end";
  result.textContent = params.has("access_token")
    ? "許可できました。アプリに戻ります。"
    : "ログインできませんでした。アプリに戻ってください。";
  // 自動で戻れないブラウザのために、ボタンも出す
  open.href = url;
  open.hidden = false;
  // アプリに渡したら（この画面が隠れたら）、トークンの入ったリンクを消す。開いたままでも1分で消す
  const forget = () => {
    open.removeAttribute("href");
    open.hidden = true;
    result.textContent = "このタブは閉じてください。アプリに戻れなかったときは、アプリからやり直してください。";
  };
  document.addEventListener("visibilitychange", () => { if (document.hidden) forget(); });
  setTimeout(forget, 60_000);
  location.replace(url);
}
