// ===== 1. 物件（class）：每一種飲料 =====
class Drink {
  constructor(name, price) {
    this.name = name;
    this.price = price;
  }
}

// ===== 2. 陣列：菜單、購物車、跑馬燈 =====
var menu = [
  new Drink("紅茶", 30),
  new Drink("綠茶", 30),
  new Drink("奶茶", 45),
  new Drink("珍珠奶茶", 55),
  new Drink("冬瓜檸檬", 50)
];

var cart = [];

var news = [
  "滿 100 元打 9 折！",
  "大杯只要多 10 元",
  "營業時間 10:00 - 21:00"
];

// ===== 3. 跑馬燈：setInterval =====
var n = 0;
function showNews() {
  document.getElementById("news").innerHTML = news[n];
  n = (n + 1) % news.length;   // 用餘數讓它一直循環
}
showNews();
setInterval(showNews, 2000);

// ===== 4. 用 for 迴圈把菜單印出來 =====
function showMenu() {
  var str = "";
  for (let i = 0; i < menu.length; i++) {
    str += "<div class='item' onmouseover='lightOn(this)' onmouseout='lightOff(this)'>";
    str += menu[i].name + "　" + menu[i].price + " 元　";
    str += "<button type='button' onclick='addItem(" + i + ")'>加入</button>";
    str += "</div>";
  }
  document.getElementById("menu").innerHTML = str;
}
showMenu();

// ===== 5. 滑鼠事件：mouseover / mouseout =====
function lightOn(obj) {
  obj.style.backgroundColor = "#ffe4b5";
}
function lightOff(obj) {
  obj.style.backgroundColor = "white";
}

// ===== 6. switch：把選項數字轉成文字 =====
function sugarText(s) {
  switch (s) {
    case 1: return "全糖";
    case 2: return "半糖";
    case 3: return "微糖";
    case 4: return "無糖";
  }
}

function iceText(c) {
  switch (c) {
    case 1: return "正常冰";
    case 2: return "少冰";
    case 3: return "去冰";
  }
}

// ===== 7. 加入購物車：push =====
function addItem(i) {
  var f = document.getElementById("opt");
  var sugar = parseInt(f.sugar.value);
  var ice = parseInt(f.ice.value);
  var price = menu[i].price;
  var size = "中杯";

  if (f.big.checked) {
    price = price + 10;
    size = "大杯";
  }

  var text = menu[i].name + "（" + size + "／" + sugarText(sugar) + "／" + iceText(ice) + "）";
  cart.push({ text: text, price: price });
  showCart();
}

// ===== 8. 刪除與清空：pop、清成空陣列 =====
function removeLast() {
  cart.pop();
  showCart();
}

function clearCart() {
  cart = [];
  showCart();
  document.getElementById("result").innerHTML = "";
}

// ===== 9. 函式 + return：計算總金額 =====
function getTotal() {
  var sum = 0;
  for (let i = 0; i < cart.length; i++) {
    sum = sum + cart[i].price;
  }
  return sum;
}

// ===== 10. 顯示購物車 =====
function showCart() {
  if (cart.length == 0) {
    document.getElementById("cart").innerHTML = "還沒有點飲料";
    document.getElementById("total").innerHTML = "";
    return;
  }

  var str = "";
  cart.forEach(function (item, i) {
    str += (i + 1) + ". " + item.text + "　" + item.price + " 元<br>";
  });
  document.getElementById("cart").innerHTML = str;
  document.getElementById("total").innerHTML =
    "共 " + cart.length + " 杯，小計 " + getTotal() + " 元";
}

// ===== 11. addEventListener：結帳按鈕 =====
function pay() {
  if (cart.length == 0) {
    document.getElementById("result").innerHTML = "購物車是空的喔！";
    return;
  }

  var total = getTotal();
  var msg = "";

  if (total >= 100) {
    total = Math.round(total * 0.9);
    msg = "（已打 9 折）";
  }

  var num = Math.floor(Math.random() * 900) + 100;   // 100～999 的取餐號碼
  document.getElementById("result").innerHTML =
    "結帳成功！應付 " + total + " 元" + msg + "，取餐號碼：" + num;

  cart = [];
  showCart();
}

document.getElementById("payBtn").addEventListener("click", pay);