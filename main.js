function color_change() {
 var letters = '0123456789ABCDEF'
 var let1 = '#';
 for (var i = 0; i < 6 ; i++) {
 let1 += letters[Math.floor(Math.random() * 16)];
}
return let1;
}
function random_color() {
    $("body").css("background-color", color_change());
}

$(document).ready(function() {
    random_color();
});
