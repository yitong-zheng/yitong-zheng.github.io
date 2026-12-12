/*
* Greedy Navigation
*
* http://codepen.io/lukejacksonn/pen/PwmwWV
*
*/

var $nav = $('#site-nav');
var $btn = $('#site-nav > .greedy-nav__toggle');
var $vlinks = $('#site-nav .visible-links');
var $hlinks = $('#site-nav .hidden-links');

function updateNav() {
  // Re-measure the links after a resize so breakpoint styles are included.
  $hlinks.children().appendTo($vlinks);
  var navWidth = $nav.width();

  if ($vlinks.width() > navWidth) {
    $btn.removeClass('hidden');
    // Leave room on both sides so the visible links can stay centered.
    var availableSpace = navWidth - 2 * $btn.outerWidth();
    while ($vlinks.width() > availableSpace && $vlinks.children().length > 0) {
      $vlinks.children().last().prependTo($hlinks);
    }
  } else {
    $btn.addClass('hidden').removeClass('close');
    $hlinks.addClass('hidden');
  }

  $btn.attr('count', $hlinks.children().length);

  // update masthead height and the body/sidebar top padding
  var mastheadHeight = $('.masthead').height();
  $('body').css('padding-top', mastheadHeight + 'px');
  if ($(".author__urls-wrapper button").is(":visible")) {
    $(".sidebar").css("padding-top", "");
  } else {
    $(".sidebar").css("padding-top", mastheadHeight + "px");
  }

}

// Window listeners

$(window).on('resize', function () {
  updateNav();
});
screen.orientation?.addEventListener("change", function () {
  updateNav();
});

$btn.on('click', function () {
  $hlinks.toggleClass('hidden');
  $(this).toggleClass('close');
});

updateNav();
