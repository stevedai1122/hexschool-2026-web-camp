const menuBtn = document.querySelector(".menu-btn"); // 行動版選單按鈕（漢堡按鈕）元素
const navList = document.querySelector(".nav-list"); // 主導覽選單元素

// 事件監聽器（白話翻譯版：當使用者點擊漢堡選單按鈕，我要做什麼事情）
menuBtn.addEventListener("click", function () {
    console.log("點擊了漢堡選單按鈕！"); // 在瀏覽器的開發者工具的 console 面板上印出訊息，確認事件有被觸發
    navList.classList.toggle("active"); // 我要切換主導覽選單元素上的 class，如果有 active 就移除，沒有就加上
    document.body.classList.toggle("menu-open"); // 同時切換 body 元素上的 menu-open class，這樣在選單打開的時候就不會讓背景頁面滾動了，並且顯示半透明遮罩
});