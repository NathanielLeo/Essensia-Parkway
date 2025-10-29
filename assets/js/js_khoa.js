$(document).ready(function(){
	loadCardScene();
});

function loadCardScene() {
	$('.card_item').click(function() {
	    loadpano($(this).attr("id"));
	    $(this).parents('.block_noithat').stop().fadeOut(300);
	});
}

$("#tien_ich_nt").hover(
			// function() {
			//     $(".block_noithat").slideDown().addClass("show_noithat");
			// }, function() {
			//     $(".block_noithat").slideUp().removeClass("show_noithat");
			// }
			// function() {
			//     $(".block_noithat").fadeIn(300).addClass("show_noithat");
			// }, function() {
			//     $(".block_noithat").fadeOut(300).removeClass("show_noithat");
			// }
);

