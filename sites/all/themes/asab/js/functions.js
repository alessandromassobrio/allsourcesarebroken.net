$(document).ready(function() {
    
// Toggle class active based on url
$(function(){
    var current = location.pathname;
    $('.view-book-nav-pages .views-field-title a').each(function(){
        var path = window.location.href;
        var $this = $(this);
        // if the current path is like this link, make it active
        if (this.href === path) {
            $this.toggleClass('active');
        }
    })
})

if(navigator.userAgent.indexOf('Mac') > 0)
$('body').addClass('mac-os');


// Add class active to the children div in books pages navigation
    $('.view-book-nav-pages .views-field-title a.active').children('.book-nav').addClass('children');

// Mouse Coordinates
var breakpoint = $(window).width() > 768;

function mouseCoordinates(){
  $(window).on('mousemove', function(e){
  $('#coordinates').fadeIn(200);
      $('#coordinates').html("X:" + e.pageX + "<br>" + "Y:" + e.pageY);
      var top = e.pageY-$(window).scrollTop();
      $('#coordinates').css({
         left:  e.pageX+8,
         top:   top+8
      });
  });
}

  if (breakpoint) {
    mouseCoordinates();
  };

// interactjs
// target elements with the "draggable" class
interact('.draggable')
  .draggable({
    // enable inertial throwing
    inertia: true,
    // keep the element within the area of it's parent
    //restrict: {
      //restriction: "parent",
      //endOnly: true,
      //elementRect: { top: 0, left: 0, bottom: 1, right: 1 }
    //}//,
    // enable autoScroll
    autoScroll: true,

    // call this function on every dragmove event
    onmove: dragMoveListener,
    // call this function on every dragend event
    onend: function (event) {
      var textEl = event.target.querySelector('p');

      textEl && (textEl.textContent =
        'moved a distance of '
        + (Math.sqrt(event.dx * event.dx +
                     event.dy * event.dy)|0) + 'px');
    }
  });

  function dragMoveListener (event) {
    var target = event.target,
        // keep the dragged position in the data-x/data-y attributes
        x = (parseFloat(target.getAttribute('data-x')) || 0) + event.dx,
        y = (parseFloat(target.getAttribute('data-y')) || 0) + event.dy;

    // translate the element
    target.style.webkitTransform =
    target.style.transform =
      'translate(' + x + 'px, ' + y + 'px)';

    // update the posiion attributes
    target.setAttribute('data-x', x);
    target.setAttribute('data-y', y);
  }

  // this is used later in the resizing and gesture demos
  window.dragMoveListener = dragMoveListener;

// Resize blocks
interact('.referenced-text')
  .draggable({
    onmove: window.dragMoveListener,
    inertia: true,
  })
  .resizable({
    preserveAspectRatio: false,
    edges: { left: true, right: true, bottom: true, top: true },
    autoScroll: false
  })
  .on('resizemove', function (event) {
    var target = event.target,
        x = (parseFloat(target.getAttribute('data-x')) || 0),
        y = (parseFloat(target.getAttribute('data-y')) || 0);

    // update the element's style
    target.style.width  = event.rect.width + 'px';
    //target.style.height = event.rect.height + 'px';

    // translate when resizing from top or left edges
    x += event.deltaRect.left;
    //y += event.deltaRect.top;
    //y += event.deltaRect.bottom;

    //target.style.webkitTransform = target.style.transform =
        //'translate(' + x + 'px,' + y + 'px)';

    target.setAttribute('data-x', x);
    target.setAttribute('data-y', y);
    $(target).css('font-size', 150 + x + '%');
    //target.textContent = Math.round(event.rect.width) + '×' + Math.round(event.rect.height);
  });

interact('.views-field-field-url-1 .resize-container')
  .draggable({
    onmove: window.dragMoveListener,
    inertia: true,
    // keep the element within the area of it's parent
    //restrict: {
      //restriction: "",
      //endOnly: true,
      //elementRect: { top: 0, left: 0, bottom: 1, right: 1 }
    //}//,
    // enable autoScroll
    autoScroll: true,
  })
  .resizable({
    preserveAspectRatio: true,
    edges: { left: true, right: true, bottom: true, top: true }
  })
  .on('resizemove', function (event) {
    var target = event.target,
        x = (parseFloat(target.getAttribute('data-x')) || 0),
        y = (parseFloat(target.getAttribute('data-y')) || 0);
    
    $(target).css('font-size', 100 + x + '%');

    // update the element's style
    target.style.width  = event.rect.width + 'px';
    //target.style.height = event.rect.height + 'px';

    // translate when resizing from top or left edges
    x += event.deltaRect.left;
    //x += event.deltaRect.right;
    y += event.deltaRect.top;
    //y += event.deltaRect.bottom;

    //target.style.webkitTransform = target.style.transform =
        //'translate(' + x + 'px,' + y + 'px)';

    target.setAttribute('data-x', x);
    target.setAttribute('data-y', y);
    //target.textContent = Math.round(event.rect.width) + '×' + Math.round(event.rect.height);
  });

interact('.resize-container')
  .draggable({
    onmove: window.dragMoveListener,
    inertia: true,
    // keep the element within the area of it's parent
    //restrict: {
      //restriction: "",
      //endOnly: true,
      //elementRect: { top: 0, left: 0, bottom: 1, right: 1 }
    //}//,
    // enable autoScroll
    autoScroll: true,
  })
  .resizable({
    preserveAspectRatio: true,
    edges: { left: true, right: true, bottom: true, top: true }
  })
  .on('resizemove', function (event) {
    var target = event.target,
        x = (parseFloat(target.getAttribute('data-x')) || 0),
        y = (parseFloat(target.getAttribute('data-y')) || 0);

    // update the element's style
    target.style.width  = event.rect.width + 'px';
    //target.style.height = event.rect.height + 'px';

    // translate when resizing from top or left edges
    //y += event.deltaRect.top;
    //x += event.deltaRect.left;

    //target.style.webkitTransform = target.style.transform =
        //'translate(' + x + 'px,' + y + 'px)';

    target.setAttribute('data-x', x);
    target.setAttribute('data-y', y);
    //target.textContent = Math.round(event.rect.width) + '×' + Math.round(event.rect.height);
  });

interact('.view-frontpage .views-row')
  .draggable({
    onmove: window.dragMoveListener,
    inertia: true,
    // keep the element within the area of it's parent
    //restrict: {
      //restriction: "",
      //endOnly: true,
      //elementRect: { top: 0, left: 0, bottom: 1, right: 1 }
    //}//,
    // enable autoScroll
    autoScroll: true,
  })
  .resizable({
    preserveAspectRatio: false,
    edges: { left: true, right: true, bottom: true, top: true }
  })
  .on('resizemove', function (event) {
    var target = event.target,
        x = (parseFloat(target.getAttribute('data-x')) || 0),
        y = (parseFloat(target.getAttribute('data-y')) || 0);
      
      $('#coordinates').hide();

    // update the element's style
    target.style.width  = event.rect.width + 'px';
    //target.style.height = event.rect.height + 'px';

    // translate when resizing from top or left edges
    //x += event.deltaRect.left;
    //x += event.deltaRect.right;
    //y += event.deltaRect.top;
    //y += event.deltaRect.bottom;

    //target.style.webkitTransform = target.style.transform =
        //'translate(' + x + 'px,' + y + 'px)';

    target.setAttribute('data-x', x);
    target.setAttribute('data-y', y);
    //target.textContent = Math.round(event.rect.width) + '×' + Math.round(event.rect.height);
  });

interact('.news-list .views-row')
  .draggable({
    onmove: window.dragMoveListener,
    inertia: true,
    // keep the element within the area of it's parent
    //restrict: {
      //restriction: "",
      //endOnly: true,
      //elementRect: { top: 0, left: 0, bottom: 1, right: 1 }
    //}//,
    // enable autoScroll
    autoScroll: true,
  })
  .resizable({
    preserveAspectRatio: false,
    edges: { left: true, right: true, bottom: true, top: true }
  })
  .on('resizemove', function (event) {
    var target = event.target,
        x = (parseFloat(target.getAttribute('data-x')) || 0),
        y = (parseFloat(target.getAttribute('data-y')) || 0);
      
      $('#coordinates').hide();

    // update the element's style
    target.style.width  = event.rect.width + 'px';
    //target.style.height = event.rect.height + 'px';

    // translate when resizing from top or left edges
    //x += event.deltaRect.left;
    //x += event.deltaRect.right;
    //y += event.deltaRect.top;
    //y += event.deltaRect.bottom;

    //target.style.webkitTransform = target.style.transform =
        //'translate(' + x + 'px,' + y + 'px)';

    target.setAttribute('data-x', x);
    target.setAttribute('data-y', y);
    //target.textContent = Math.round(event.rect.width) + '×' + Math.round(event.rect.height);
  });

// Title Bar Sticky and Replace (Follow Bar)
$(function() {
    $(window).on("scroll.sectionWrapper", function() {
        stickSections();
    });
});

//function stickSection
function stickSections()
{
    //detach the listener
    $(window).off("scroll.sectionWrapper");

    $scrollPos = $(window).scrollTop();
    $currentSticky = null;

    $('.sectionWrapper').each(function(){

        $(this).children().removeClass('sectionFixed');        

        if($scrollPos >= ($(this).offset().top - ($(this).height() - $(this).children().height() -6)) ){
            $currentSticky = $(this);
        }
        else $(this).children().addClass('sectionEmbed');
    });

    //apply the fixed class to our scrollPos match
    if($currentSticky) $currentSticky.children().addClass('sectionFixed');

    //reattach the listener
    $(window).on("scroll.sectionWrapper", function() {
        stickSections();        
    });
}

// Toggle class active to Main Sidr Menu
$(function(){
    var current = location.pathname;
    $('.sidr-class-mainmenu a').each(function(){
        var $this = $(this);
        // if the current path is like this link, make it active
        if($this.attr('href').indexOf(current) !== -2){
            $this.toggleClass('active');
        }
    })
})

   jQuery(document).ready(function(){
    $('a#sidr-1-button').click(function(){
        $(this).toggleClass("active");
    });
});
    
// Menu Scroll
$(window).scroll(function() { 
   $(".region-body-top").addClass("shrink");
   var scroll = $(window).scrollTop();
   if (scroll <= 100) {
      $(".region-body-top").removeClass("shrink");
   }
    $("#sidr-wrapper-1").addClass("shrink");
   var scroll = $(window).scrollTop();
   if (scroll <= 100) {
      $("#sidr-wrapper-1").removeClass("shrink");
   }
});
    
$(document).ready(function() {
   $(".region-body-top").addClass("adjust");
});

// Add a Placeholder to exposed filters
jQuery(function($){
	var search_label=$(".[view-class] .views-exposed-widget label").text();//replace [view-class] with the class of your view
	search_label=search_label.replace(/ +(?= )/g,'');//for some reason there are some multiple spaces in the label text that need to be cleaned
	$(".[view-class] .views-exposed-widget .form-text").attr("placeholder",search_label);//I use bootstarp theme but you can replace .form-text with the class of your input type
});

// Pull out a second sidebar with book details
    $('#slide').click(function(e){
        e.preventDefault();
        var hidden = $('.det');
        if (hidden.hasClass('visible')){
            hidden.animate({left: "-200%"}, "500").removeClass('visible');
            $("#slide").removeClass("open");
        } else {
            hidden.animate({left: "0"}, "500").addClass('visible');
            $("#slide").addClass("open");
        }
    });

// Random position and width for blocks
    var t=0, ft=0, l=0, r=0, fl=0, fr=0, b=0, fx=0, x=0, i=0;
 
    while( i++ <= 1000) {
    t = Math.floor(Math.random() * 250) + -100;
    ft = Math.floor(Math.random() * 100) + -100;
    l = Math.floor(Math.random() * 250) + 15;
    fl = Math.floor(Math.random() * 100) + -50;
    r = Math.floor(Math.random() * -550) + 0;
    fr = Math.floor(Math.random() * -10) + 100;
    b = Math.floor(Math.random() * 50) + 650;
    x = Math.floor(Math.random() * 550) + 0;
        jQuery('.random .views-row-' + i).css({
            top: ft,
            left: fl,
            right: fr,
            bottom: b,
            width: x,
        });
        jQuery('.news-list .views-row-' + i).css({
            top: t,
            left: fl,
            right: fr,
            bottom: b,
            width: x,
        });
    }    
    
// Sidebar book is stycky when scroll to bottom
$(function() {
    $.fn.scrollBottom = function() {
        return $(document).height() - this.scrollTop() - this.height();
    };

    var $el = $('body.node-type-book #sidebar>div');
    var $window = $(window);

    $window.bind("scroll resize", function() {
        var gap = $window.height() - $el.height() - 10;
        var visibleFoot = 250 - $window.scrollBottom();
        var scrollTop = $window.scrollTop()
        
        if(scrollTop < 200 + 0){
            $el.css({
                top: (5 - scrollTop) + "px",
                bottom: "auto",
                transition: "all 0.5s ease"
            });
        }else if (visibleFoot > gap) {
            $el.css({
                top: "auto",
                bottom: visibleFoot + "px",
                transition: "all 1s ease"
            });
        } else {
            $el.css({
                top: 0,
                bottom: "auto",
                transition: "all 0.5s ease"
            });
        }
    });
});

$(function() {
    $.fn.scrollBottom = function() {
        return $(document).height() - this.scrollTop() - this.height();
    };

    var $el = $('body.node-type-article #sidebar>div');
    var $window = $(window);

    $window.bind("scroll resize", function() {
        var gap = $window.height() - $el.height() - 10;
        var visibleFoot = 250 - $window.scrollBottom();
        var scrollTop = $window.scrollTop()
        
        if(scrollTop < 200 + 0){
            $el.css({
                top: (5 - scrollTop) + "px",
                bottom: "auto",
                transition: "all 0.5s ease"
            });
        }else if (visibleFoot > gap) {
            $el.css({
                top: "auto",
                bottom: visibleFoot + "px",
                transition: "all 1s ease"
            });
        } else {
            $el.css({
                top: 0,
                bottom: "auto",
                transition: "all 0.5s ease"
            });
        }
    });
});
    
});