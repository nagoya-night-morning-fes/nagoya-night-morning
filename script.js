/* =========================================
   CAFE GACHA / CAFE GUIDE
   店舗情報はこのファイルの cafes 配列で編集できます。
   最初は動作確認用のサンプルデータです。
   実際に公開する前に、実在店舗の正確な情報へ差し替えてください。
========================================= */

// 1店舗分の情報を1セットにして登録します。
// imageには写真のURL、addressには住所を入力してください。
const cafes = [
  {
    name: "喫茶店サンプル A",
    category: "CLASSIC KISSATEN",
    description: "落ち着いた時間を過ごせる、昔ながらの喫茶店をイメージしたサンプルです。実際の店舗紹介文に差し替えてください。",
    address: "住所を入力してください（名古屋市内）",
    menu: "ブレンドコーヒー・トースト（サンプル）",
    image: "https://images.unsplash.com/photo-1445116572660-236099ec97a0?auto=format&fit=crop&w=1000&q=85",
    note: "これは表示確認用の架空サンプルです。"
  },
  {
    name: "喫茶店サンプル B",
    category: "MORNING STYLE",
    description: "朝の時間をゆっくり楽しめるお店をイメージしたサンプルです。モーニングの内容や提供時間を確認して掲載しましょう。",
    address: "住所を入力してください（名古屋市内）",
    menu: "モーニングセット（サンプル）",
    image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1000&q=85",
    note: "これは表示確認用の架空サンプルです。"
  },
  {
    name: "喫茶店サンプル C",
    category: "COFFEE & RELAX",
    description: "コーヒーと空間の心地よさを楽しめるカフェをイメージしたサンプルです。お店ならではの魅力を紹介しましょう。",
    address: "住所を入力してください（名古屋市内）",
    menu: "季節のドリンク（サンプル）",
    image: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=1000&q=85",
    note: "これは表示確認用の架空サンプルです。"
  },
  {
    name: "喫茶店サンプル D",
    category: "CITY CAFE",
    description: "街歩きの途中に立ち寄りたくなるお店をイメージしたサンプルです。アクセスや営業時間などを調べて掲載してください。",
    address: "住所を入力してください（名古屋市内）",
    menu: "コーヒー・スイーツ（サンプル）",
    image: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1000&q=85",
    note: "これは表示確認用の架空サンプルです。"
  }
];

// 前回の抽選結果を保存して、同じお店が連続しないようにします。
let previousCafeIndex = -1;

// HTMLの要素を取得します。
const gachaButton = document.getElementById("gachaButton");
const againButton = document.getElementById("againButton");
const gachaButtonText = document.getElementById("gachaButtonText");
const gachaResult = document.getElementById("gachaResult");

// 抽選結果を画面に表示する関数です。
function showCafe(cafe) {
  document.getElementById("resultImage").src = cafe.image;
  document.getElementById("resultImage").alt = cafe.name;
  document.getElementById("resultCategory").textContent = cafe.category;
  document.getElementById("resultName").textContent = cafe.name;
  document.getElementById("resultDescription").textContent = cafe.description;
  document.getElementById("resultAddress").textContent = cafe.address;
  document.getElementById("resultMenu").textContent = cafe.menu;
  document.getElementById("resultNote").textContent = cafe.note;

  // 結果の場所まで自然にスクロールします。
  gachaResult.hidden = false;
  gachaResult.scrollIntoView({ behavior: "smooth", block: "start" });
}

// ガチャを回す関数です。
function playGacha() {
  if (gachaButton.disabled) return;

  gachaButton.disabled = true;
  gachaButton.classList.add("is-spinning");
  gachaButtonText.textContent = "運命の一軒を抽選中...";

  // 0.9秒の演出後にランダム抽選します。
  window.setTimeout(() => {
    let randomIndex;

    // 店舗が2件以上ある場合、直前と同じ店舗を避けます。
    do {
      randomIndex = Math.floor(Math.random() * cafes.length);
    } while (cafes.length > 1 && randomIndex === previousCafeIndex);

    previousCafeIndex = randomIndex;
    showCafe(cafes[randomIndex]);

    gachaButton.disabled = false;
    gachaButton.classList.remove("is-spinning");
    gachaButtonText.textContent = "もう一度ガチャを回す";
  }, 900);
}

// QRコード専用URLかどうかを確認します。
// スリーブに印刷するQRコードは、公開後に
// https://公開URL/?from=sleeve#gacha
// という形式にします。
const urlParams = new URLSearchParams(window.location.search);
const enteredFromSleeveQR = urlParams.get("from") === "sleeve";

// QRコード経由でない場合は、ガチャをロックします。
function setupGachaAccess() {
  const gateMessage = document.getElementById("gachaGateMessage");

  if (!enteredFromSleeveQR) {
    gachaButton.disabled = true;
    againButton.disabled = true;
    gachaButtonText.textContent = "QRコードからアクセスしてください";
    gateMessage.textContent = "イベントスリーブのQRコードを読み込むと、ガチャが解放されます。";
    gateMessage.classList.add("is-locked");
    return;
  }

  // QRコードから来た場合はガチャを解放し、自動で1回抽選します。
  gachaButton.disabled = false;
  againButton.disabled = false;
  gateMessage.textContent = "QR CODE ACCESS / あなたの運命の一軒を抽選します。";
  gateMessage.classList.remove("is-locked");

  // ページの表示とスクロールが落ち着いてから抽選を開始します。
  window.setTimeout(() => {
    playGacha();
  }, 700);
}

// ボタンにクリックイベントを設定します。
gachaButton.addEventListener("click", playGacha);
againButton.addEventListener("click", playGacha);

// 喫茶店一覧を自動で作る関数です。
function createCafeGuide() {
  const cafeGrid = document.getElementById("cafeGrid");

  cafes.forEach((cafe, index) => {
    const card = document.createElement("article");
    card.className = "cafe-card";

    // HTML文字列を直接連結せず、textContentで文字を入れます。
    const imageWrap = document.createElement("div");
    imageWrap.className = "cafe-card-image";

    const image = document.createElement("img");
    image.src = cafe.image;
    image.alt = cafe.name;
    image.loading = "lazy";
    imageWrap.appendChild(image);

    const category = document.createElement("small");
    category.textContent = String(index + 1).padStart(2, "0") + " / " + cafe.category;

    const title = document.createElement("h3");
    title.textContent = cafe.name;

    const description = document.createElement("p");
    description.textContent = cafe.description;

    card.append(imageWrap, category, title, description);
    cafeGrid.appendChild(card);
  });
}

// ページを読み込んだら、喫茶店一覧を表示します。
createCafeGuide();

// スマートフォン用のメニューボタン
const menuToggle = document.getElementById("menuToggle");
const globalNav = document.getElementById("globalNav");

menuToggle.addEventListener("click", () => {
  const isOpen = globalNav.classList.toggle("is-open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

// メニュー内のリンクを押したら、メニューを閉じます。
globalNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    globalNav.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});
\n// QRコード経由かどうかを判定して、ガチャの利用可否を設定します。\nsetupGachaAccess();\n