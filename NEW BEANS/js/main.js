$(function () {
    /*=================================================
    ハンバーガーメニュー
    ===================================================*/
    $(".toggle-btn").on("click", function () {
        // if ($("header").hasClass("open")) {
        //   $("header").removeClass("open");
        // } else {
        //   $("header").addClass("open");
        // }
        $("header").toggleClass("open");
    });
    // メニューが表示されている時に画面をクリックした場合
    $(".sp").on("click", function () {
        $("header").removeClass("open");
    });

    $("nav ul li a").on("click", function () {
        $("nav ul").toggleClass();
        $("header").removeClass("open");
    });

    $(function () {
        /*=================================================
        スムーススクロール
        ===================================================*/
        // ページ内のリンクをクリックした時に動作する
        let headerHight = 60;
        $('a[href^="#"]').click(function () {
            // クリックしたaタグのリンクを取得
            let href = $(this).attr("href");
            // ジャンプ先のid名をセット hrefの中身が#もしくは空欄なら,htmlタグをセット
            let target = $(href == "#" || href == "" ? "html" : href);
            // ページトップからジャンプ先の要素までの距離を取得
            let position = target.offset().top - headerHight;
            // animateでスムーススクロールを行う   ページトップからpositionだけスクロールする
            // 600はスクロール速度で単位はミリ秒  swingはイージングのひとつ
            $("html, body").animate({ scrollTop: position }, 1000, "swing");
            // urlが変化しないようにfalseを返す
            return false;
        });
    });
});