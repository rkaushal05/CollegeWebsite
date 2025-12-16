$(document).ready(function () {

    $("#greeting").fadeIn(1500);

    $(".seasonImg").mouseover(function () {
        $(this).css("transform", "scale(1.2)");
    });

    $(".seasonImg").mouseout(function () {
        $(this).css("transform", "scale(1)");
    });

    $(".seasonImg").click(function () {
        var img = $(this).attr("src");
        $("body").css("background-image", "url(" + img + ")");
        $("body").css("background-size", "cover");
        $("body").css("background-repeat", "no-repeat");
    });

    $(".seasonColor").click(function () {
        var color = $(this).data("color");
        $("body").css("background-color", color);
        $("body").css("background-image", "none");
    });

    $("#resetTheme").click(function () {
        $("body").css("background-color", "white");
        $("body").css("background-image", "none");
    });

    var dicePatterns = {
        1: [5],
        2: [1, 9],
        3: [1, 5, 9],
        4: [1, 3, 7, 9],
        5: [1, 3, 5, 7, 9],
        6: [1, 3, 4, 6, 7, 9]
    };

    function drawDice(num) {
        $("#diceTable td").text("");

        var arr = dicePatterns[num];
        for (var i = 0; i < arr.length; i++) {
            var cell = "#d" + arr[i];
            $(cell).text("●");
        }
    }

    $(".numBox").click(function () {
        var value = parseInt($(this).text());
        drawDice(value);
    });

    $("#colorPick").change(function () {
        var pickedColor = $(this).val();
        $("#diceTable").css("background-color", pickedColor);
    });

    $("#rollBtn").click(function () {
        var rand = Math.floor(Math.random() * 6) + 1;
        drawDice(rand);
    });

    $("#resetBtn").click(function () {
        drawDice(1);
        $("#diceTable").css("background-color", "#c9c9c9");
        $("#colorPick").val("#000000");
    });

    drawDice(1);
});
