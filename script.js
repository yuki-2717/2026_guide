

const buttons = document.querySelectorAll(".toggle-btn");

console.log(buttons.length);


document.addEventListener("DOMContentLoaded", () => {

    const buttons = document.querySelectorAll(".toggle-btn");

    console.log("ボタン数:", buttons.length);

    buttons.forEach(button => {

        button.addEventListener("click", () => {

            console.log("クリックされた");

            const detail = button.nextElementSibling;

            console.log(detail);


        });

    });

});


window.addEventListener("load", () => {

    const loading = document.getElementById("loading");

    // 3秒後にローディング画面を消す
    setTimeout(() => {

        loading.style.opacity = "0";

        // フェードアウトが終わったら削除
        setTimeout(() => {
            loading.style.display = "none";
        }, 800);

    }, 1500);

});




window.addEventListener("DOMContentLoaded", () => {

    const buttons = document.querySelectorAll(".toggle-btn");

    console.log("ボタンの数:", buttons.length);

    buttons.forEach(button => {

        button.addEventListener("click", () => {

            const detail = button.nextElementSibling;

            console.log(detail);

            detail.classList.toggle("show");

            button.textContent =
                detail.classList.contains("show") ? "▲" : "▼";

        });

    });

});