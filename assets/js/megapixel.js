var is_touch_device = false;
var floorWidth = "-500px";
var floorRight = 0;
$(document).ready(function() {
    if ("ontouchstart" in window || navigator.msMaxTouchPoints) {
        is_touch_device = true;
        if (currentBootstrapBreakPoint === 'xs' || currentBootstrapBreakPoint === 'sm') {
            MobileControl();
            MobileMenu()
        } else {
            setTimeout('MainMenuOffset()', 500)
        }
    } else {
        is_touch_device = false;
        Tooltip();
        MainMenu();
        MenuHover()
    }
    MenuButton();
    Language();
    Fullscreen();
    Sound();
    Autorotate();
    ActiveVrMode();
    ShowInfo('.info');
    ShowHelp('.help');
    GoogleMap('.location');
    EbookShow('.brochure-link', 'brochure.pdf');
    VideoShow();
    panoFloor();
    ShowFloor();
    if (currentBootstrapBreakPoint === 'xs' && is_touch_device) {}
    MenuActive();
    showControl();
    MenuItemButton();
    GetWeather();
    setTimeout("$('.loading').fadeOut()", 1800);
    LeftMenuIframe();
});

function EbookShow(a, b) {
    $(a).flipBook({
        pdfUrl: "assets/media/" + b,
        lightBox: true,
        lightboxBackground: "#062943 url(assets/media/bg.png) left bottom no-repeat",
        menuTransparent: true,
        menuOverBook: true,
        viewMode: 'webgl',
        menuMargin: 17,
        btnSelect: false,
        btnBookmark: false,
        btnToc: false,
        btnThumbs: false,
        btnShare: false,
        btnPrint: false,
        btnDownloadPages: false,
        btnPrev: {
            title: "Trang trước",
            icon: "fa-angle-left",
        },
        btnNext: {
            title: "Trang sau",
            icon: "fa-angle-right",
        },
        btnZoomIn: {
            title: "Phóng lớn",
        },
        btnZoomOut: {
            title: "Thu nhỏ",
        },
        btnAutoplay: {
            title: "Tự động lật trang",
        },
        btnSound: {
            title: "Âm thanh",
        },
        btnExpand: false,
        btnDownloadPdf: {
            title: "Tải xuống file PDF",
            icon: "fa-download",
        },
        btnClose: {
            title: "Đóng",
            icon: "flaticon-close",
        }
    })
}

function VideoShow() {
    $('.video-item').fancybox({
        padding: [0, 0, 0, 0],
        width: 960,
        height: 540,
        aspectRatio: true,
        scrolling: 'no',
    });
    $('.video-link').click(function() {
        $(".video-item.intro").click()
    })
}

function LeftMenuIframe() {
    $('.sub_menu_bg .iframe_btn').click(function() {
        var a = $(this);
        var b = $('.iframe-bg');
        var c = a.attr('data-iframe');
        b.find('iframe').attr('src', c);
        if (currentBootstrapBreakPoint === 'lg' || currentBootstrapBreakPoint === 'md') {
            $('.hide_on_load').fadeOut(500)
        } else {
            $('.hide_on_load_mobile').fadeOut(500)
        }
        if (currentBootstrapBreakPoint === 'sm') {
            $('.tablet-widget-bg, .top_title').fadeOut(500)
        }
        b.fadeIn(500)
    });
    $('.iframe-close-btn').click(function() {
        var a = $('.iframe-bg');
        a.fadeOut(500);
        if (currentBootstrapBreakPoint === 'lg' || currentBootstrapBreakPoint === 'md') {
            $('.hide_on_load').fadeIn(500)
        } else {
            $('.hide_on_load_mobile').fadeIn(500)
        }
        if (currentBootstrapBreakPoint === 'sm') {
            $('.tablet-widget-bg, .top_title').fadeIn(500)
        }
    })
}

function ShowIframe(a) {
    var b = $('.iframe-bg');
    var c = "";
    $(".iframe_btn").each(function() {
        if ($(this).attr("data-houseID") === a) {
            c = $(this).attr('data-iframe')
        }
    });
    b.find('iframe').attr('src', c);
    if (currentBootstrapBreakPoint === 'lg' || currentBootstrapBreakPoint === 'md') {
        $('.hide_on_load').fadeOut(500)
    } else {
        $('.hide_on_load_mobile').fadeOut(500)
    }
    if (currentBootstrapBreakPoint === 'sm') {
        $('.tablet-widget-bg, .top_title').fadeOut(500)
    }
    b.fadeIn(500)
}

function HideLoading() {
    $('.loading').fadeOut()
}

function VideoHotSpot(a) {
    return a.indexOf("spotvideo")
}

function MenuItemButton() {
    $('.menu_item_btn').click(function() {
        loadpano($(this).attr("id"))
    });
    $('.logo').click(function() {
        loadpano($(this).attr("id"))
    })
}

function MobileControl() {
    $('.mobile_logo').append($('.logo_bg'));
    $('.mobile_logo').append($('.menu_btn'));
    $('.mobile_menu').append($('.menu_bg'));
    $('.menu_btn').removeClass("show");
    if (currentBootstrapBreakPoint === 'sm') {
        $('.tablet-widget-bg').append($('.weather_widget'))
    }
    if (currentBootstrapBreakPoint === 'xs') {
        $('.mobile_logo').append($('.weather_widget'))
    }
    $('.mobile_logo').append($('.logo_bg'));
    LeftMenuIframe()
}

function MenuButton() {
    if (currentBootstrapBreakPoint === 'lg' || currentBootstrapBreakPoint === 'md') {
        $('.menu_btn').stop().click(function() {
            if ($(this).hasClass("show")) {
                HideMenu()
            } else {
                ShowMenu()
            }
        })
    }
}

function ShowMenu() {
    $('.menu_bottom_bg').css({
        zIndex: '9999'
    });
    $('.weather_widget').removeClass('hide_menu');
    $('.left_panel').animate({
        left: 0
    }, 300);
    $('.menu_btn').addClass('show')
}

function HideMenu() {
    $('.left_panel').animate({
        left: "-260px"
    }, 300, function() {
        $('.menu_bottom_bg').css({
            zIndex: '9996'
        })
    });
    $('.sub_menu_bg').fadeOut();
    $('.menu_item_bg').removeClass('show_sub_menu');
    $('.weather_widget').addClass('hide_menu');
    $('.menu_btn').removeClass('show')
}
$(document).on('keypress', function(e) {
    if (e.which == 13) {
        if (tourA) {
            getKrPanoInstance().call("pauseautorotation();");
            tourA = false
        } else if (!tourA) {
            getKrPanoInstance().call("resumeautorotation();");
            tourA = true
        }
    }
});

function getPanoLinks() {
    if (getQueryString("s") != "") {
        PanoLinksControl()
    }
}

function PanoLinksControl() {
    $('.header_bar, .info, .location, .autotour, .vr, .floorplan, .share, .megapixel, .title_bg').css({
        display: 'none'
    })
}

function hideControl() {
    if (currentBootstrapBreakPoint === 'lg' || currentBootstrapBreakPoint === 'md') {
        $('.hide_on_load').css({
            display: 'none',
            visibility: 'hidden'
        })
    } else {
        $('.hide_on_load_mobile').css({
            display: 'none',
            visibility: 'hidden'
        })
    }
    if (currentBootstrapBreakPoint === 'sm') {
        $('.top_title').css({
            display: 'none',
            visibility: 'hidden'
        })
    }
}

function showControl() {
    if (currentBootstrapBreakPoint === 'lg' || currentBootstrapBreakPoint === 'md') {
        $('.hide_on_load').css({
            display: 'block',
            visibility: 'visible'
        })
    } else {
        $('.hide_on_load_mobile').css({
            display: 'block',
            visibility: 'visible'
        })
    }
    if (currentBootstrapBreakPoint === 'sm') {
        $('.top_title').css({
            display: 'block',
            visibility: 'visible'
        })
    }
}

function loadFloorBtn(a, b) {
    $('.floor_btn').removeClass('active');
    if (a === "panogroup16646") {
        if (b === "pano16642") {
            $('.floor_01').addClass('active')
        } else if (b === "pano16644" || b === "pano16645") {
            $('.floor_02').addClass('active')
        } else if (b === "pano16664" || b === "pano16665") {
            $('.floor_04').addClass('active')
        } else {
            $('.floor_03').addClass('active')
        }
    }
}

function panoFloor() {
    $('.spot').click(function() {
        $('.spot').removeClass('active');
        loadpano($(this).attr("data-id"));
        $(this).addClass('active');
        HideFloor($(this))
    })
}

function ShowFloor() {
    $(".floor_bg .close_btn").stop().click(function() {
        var a = $(this).parents(".floor_bg");
        a.fadeOut().removeClass('show')
    });
    $('.floor_btn').click(function() {
        var a = $("#" + $(this).attr("data-floor"));
        if (a.hasClass('show')) {
            a.fadeOut();
            a.removeClass('show')
        } else {
            a.fadeIn(function() {
                a.find('.img_bg').css({
                    width: a.find('img').width() + 'px',
                    height: a.find('img').height() + 'px'
                })
            });
            a.addClass('show')
        }
    })
}

function HideFloor(a) {
    var b = a.parents(".floor_bg");
    b.fadeOut().removeClass('show')
}

function spotActive(a, b) {
    $('.spot').removeClass('active');
    $('.spot').stop().each(function() {
        if ($(this).attr("data-id") === a) {
            $(this).addClass('active')
        }
    })
}

function ShareButton() {
    $('#socialButton iframe').attr("title", "");
    if (currentBootstrapBreakPoint === 'sm') {
        $('#socialButton').css({
            opacity: "1",
            right: "auto",
            left: "280px"
        })
    } else if (currentBootstrapBreakPoint === 'xs') {
        $('#socialButton').css({
            opacity: "1",
            right: "auto",
            left: "180px",
            top: "15px"
        })
    }
}

function GetWeather() {
    try {
        $.getJSON("https://api.openweathermap.org/data/2.5/weather?id=1575788&appid=5663c9e937a412390ecf7ef69f452e9c&units=metric", function(a) {
            $('.weather_widget_temperature').html('<i class="wi wi-owm-' + a.weather[0].id + '"></i>' + Math.floor(a.main.temp) + "°C/" + +Math.floor(a.main.temp * 1.8 + 32) + "°F")
        })
    } catch (ex) {}
}

function SetLocalTime() {
    var g = new TimeZoneDB;
    g.getJSON({
        key: "DWXJXQY6XSXT",
        zone: "Asia/Ho_Chi_Minh"
    }, function(a) {
        var b = new Date(a.timestamp * 1000);
        var c = b.getUTCHours();
        var d = b.getUTCMinutes();
        var e = "AM";
        if (c > 12) {
            c = c - 12;
            e = "PM"
        }
        if (c < 10) c = "0" + c;
        if (d < 10) d = "0" + d;
        var f = c + ":" + d + " " + e;
        $('.weather_widget_time').html(f)
    })
}

function Sound() {
    $('.sound').click(function() {
        if ($(this).hasClass("active")) {
            getKrPanoInstance().call('stopBgSound');
            $(this).removeClass("active");
            updateTitle('.sound', window.lang.translate('Tắt nhạc nền'));
            $('.sound').attr("data-lang", 'Tắt nhạc nền');
            // console.log('play');
        } else {
            getKrPanoInstance().call('playBgSound');
            $(this).addClass("active");
            updateTitle('.sound', window.lang.translate('Bật nhạc nền'));
            $('.sound').attr("data-lang", 'Bật nhạc nền');
            // console.log('stop');
        }
    });
}

function Autorotate() {
    $('.auto_rotation').click(function() {
        if ($(this).hasClass("active")) {
            getKrPanoInstance().call("pl_pause_route();");
            $(this).removeClass("active");
            updateTitle('.auto_rotation', window.lang.translate('Tắt tham quan tự động'));
            $('.auto_rotation').attr("data-lang", 'Tắt tham quan tự động')
        } else {
            
            getKrPanoInstance().call("pl_resume_route();");
            $(this).addClass("active");
            updateTitle('.auto_rotation', window.lang.translate('Bật tham quan tự động'));
            $('.auto_rotation').attr("data-lang", 'Bật tham quan tự động')
        }
    })
}


function AutoTour() {
    $('.autotour').off("mousedown").mousedown(function() {
        StartAutotour()
    })
}

function StartAutotour() {
    if (screenfull.isEnabled) {
        $("#container").append($('.pano_tooltip'));
        screenfull.request();
        $('.footer_control_bg, .menu_bottom_bg, .top_title').hide();
        HideMenu()
    }
    $('.autotour_control').show();
    getKrPanoInstance().call("startautotour();hideHotspots();")
}

function StopAutotour() {
    $('.autotour_control').hide();
    getKrPanoInstance().call("stopautotour();showHotspots();");
    getKrPanoInstance().call("resumeautorotation();");
    if (currentBootstrapBreakPoint === 'lg' || currentBootstrapBreakPoint === 'md') {
        $('.footer_control_bg, .menu_bottom_bg, .top_title').show();
        ShowMenu()
    }
    currentScene = getKrPanoInstance().get('xml.scene');
    currentGroup = getKrPanoInstance().get("scene[" + currentScene + "].group")
}

function Fullscreen() {
    $('.fullscreen').stop().mousedown(function() {
        if (screenfull.isEnabled) {
            screenfull.toggle()
        }
    });
    $('.autotour_control.exit_fullscreen').stop().mousedown(function() {
        if (screenfull.isEnabled) {
            screenfull.exit()
        }
    })
}
document.addEventListener("fullscreenchange", function() {
    if (screenfull.isFullscreen) {
        $('.fullscreen').addClass("active");
        $('.fullscreen').attr("title", window.lang.translate('Thoát toàn màn hình'));
        $('.fullscreen').attr("data-lang", 'Thoát toàn màn hình')
    }
    if (!screenfull.isFullscreen) {
        $('.fullscreen').removeClass("active");
        StopAutotour();
        $('.fullscreen').attr("title", window.lang.translate('Xem toàn màn hình'));
        $('.fullscreen').attr("data-lang", 'Xem toàn màn hình')
    }
});

function MobileMenu() {
    menuRight = '-100vw';
    if (currentBootstrapBreakPoint === 'sm') menuRight = '-50vw';
    $('.menu_btn').click(function() {
        if ($(this).hasClass("show")) {
            $('.mobile_menu').css({
                right: menuRight,
                opacity: 0
            });
            $(this).removeClass('show');
            $('.footer_control_bg').fadeIn();
            $('.sub_menu_mobile_bg').slideUp(380)
        } else {
            $('.mobile_menu').css({
                right: 0,
                opacity: 1
            });
            $(this).addClass('show');
            HideControlBar();
            $('.sub_menu_item.active').parents('.sub_menu_mobile_bg').slideDown(380);
            $('.menu_item_bg').removeClass('active');
            $('.sub_menu_item.active').parents('.menu_item_bg').addClass('active')
        }
    });
    $('.menu_item').click(function() {
        menu = $(this).parent('.menu_item_bg');
        if (!menu.hasClass('active')) {
            $('.sub_menu_mobile_bg').slideUp(380);
            $('.menu_item_bg').removeClass('active');
            menu.children('.sub_menu_mobile_bg').slideDown(380, function() {
                menu.addClass('active')
            })
        } else {
            $('.sub_menu_mobile_bg').slideUp(380);
            $('.menu_item_bg').removeClass('active')
        }
    });
    $('.sub_menu_item').click(function() {
        $('.mobile_menu').css({
            right: menuRight,
            opacity: 0
        });
        $('.menu_btn').removeClass('show');
        $('.footer_control_bg').fadeIn()
    });
    $('.menu_item_btn').click(function() {
        $('.mobile_menu').css({
            right: menuRight,
            opacity: 0
        });
        $('.menu_btn').removeClass('show');
        $('.sub_menu_item').removeClass('active');
        $('.menu_item_bg').removeClass("active");
        $('.footer_control_bg').fadeIn()
    });

    // Tiện ích nội thất

    $( "#tien_ich_nt" ).click(function() {
       $('.block_noithat').slideToggle().toggleClass('noithat_moblie');
    });
    $('.elemnt_noithat').addClass('elemnt_noithat_mobile');
    $('.card_item').click(function() {
        $('.mobile_menu').css({
            right: menuRight,
            opacity: 0
        });
        $('.menu_btn').removeClass('show');
        $('.footer_control_bg').fadeIn()
    });
}

function MainMenu() {
    setTimeout('MainMenuOffset()', 500);
    $('.menu_item_bg').stop().hover(function() {
        $(this).find('.sub_menu_bg').stop().fadeIn(500);
        getKrPanoInstance().call("hide_hotspots();")
    }, function() {
        $(this).find('.sub_menu_bg').stop().fadeOut(500);
        getKrPanoInstance().call("show_hotspots();")
    });

    // Tiện ích nội thất
    $('#tien_ich_nt').stop().hover(function() {
        $(this).find('.block_noithat').stop().fadeIn(300);
        
    }, function() {
        $(this).find('.block_noithat').stop().fadeOut(300);

    });
}

function MenuHover() {
    $('.sub_menu_item').stop().hover(function() {
        mnt = $(this).parents(".sub_menu_bg").find(".menu_thumb_bg");
        mnt.stop().fadeIn();
        thi = mnt.find("img");
        tht = mnt.find("div");
        tit = $(this).text();
        img = $(this).attr("data-thumb");
        thi.attr("src", "assets/thumb/" + img);
        tht.text(tit)
    }, function() {
        mnt.stop().fadeOut()
    })
}

function MenuActive() {
    $('.sub_menu_item').click(function() {
        loadpano($(this).attr("id"));
        $(this).parents('.sub_menu_bg').stop().fadeOut(300)
    });
    if (is_touch_device) {
        if (currentBootstrapBreakPoint === 'xs' || currentBootstrapBreakPoint === 'sm') {
            $('.sub_menu_bg').addClass('sub_menu_mobile_bg', function() {
                $(this).removeClass('sub_menu_bg')
            })
            
        }
        $('.menu_item_bg').stop().click(function() {
            if (!$(this).hasClass("showSub")) {
                $(this).find('.sub_menu_bg').stop().fadeIn();
                $(this).addClass("showSub");
                $(this).addClass("showSpan");
                $('.sub_menu_bg').not($(this).find('.sub_menu_bg')).stop().fadeOut(function() {
                    $(this).parent('.menu_item_bg').removeClass("showSub");
                    $(this).parent('.menu_item_bg').removeClass("showSpan")
                })
            } else {
                $(this).find('.sub_menu_bg').stop().fadeOut(function() {
                    $('.menu_item_bg').removeClass("showSub");
                    $('.menu_item_bg').removeClass("showSpan")
                })
            }
        });
        $(document).click(function(e) {
            if ($(e.target).is('.menu_item_bg, .menu_item_bg *')) return;
            onTourFocus()
        })
    } else {
        $('.menu_item').click(function() {
            menu = $(this).parent('.menu_item_bg');
            menu.find('.sub_menu_item:first-child').click()
        })
    }
}

function onTourFocus() {
    $('.sub_menu_bg').fadeOut();
    $('.menu_item_bg.showSub').removeClass("showSpan")
}

function Language() {
    $('.lang_menu_bg a').click(function() {
        langs = $(this).attr('class');
        $('.lang_menu_bg a').removeClass("selected");
        $('.lang_menu_bg .' + langs).addClass("selected");
        SetLanguage(langs);
        if (is_touch_device === true) {
            $('.lang_menu').css({
                height: 0
            })
        }
    });
    if (is_touch_device === true) {
        $('.lang_menu_select').click(function() {
            $('.lang_menu').css({
                height: '76px'
            })
        })
    }
}

function TourLanguage() {
    langs = "vi";
    if (getQueryString("lang") != "") {
        langs = getQueryString("lang")
    }
    $('.lang_menu_bg a').removeClass("selected");
    $('.lang_menu_bg .' + langs).addClass("selected");
    SetLanguage(langs)
}

function SetLanguage(a) {
    window.lang.change(a, function() {
        AdvanceLanguage();
        updateTooltipLanguage();
        setTitle();
        setTimeout('MainMenuOffset()', 500);
        if (a === "en") {
            getKrPanoInstance().call("changeLanguageImageEN_pano10();");
        } else {
            getKrPanoInstance().call("changeLanguageImageVI_pano10();");
        }
    });
}

function MainMenuOffset() {
    $('.menu_item_bg').each(function() {
        sum = $(this);
        mih = ($(this).find('.sub_menu_item').length * 42) + 52;
        if (sum.offset().top + mih + 10 > $(window).height()) {
            smt = $(window).height() - ($(this).offset().top + mih) - 2;
            sum.find('.sub_menu_bg').css({
                top: smt
            })
        }
        if (sum.offset().top + 298 > $(window).height()) {
            $(this).find(".menu_thumb_bg").addClass("bottom_thumb")
        }
    })
}

function AdvanceLanguage() {
    $('.adlang_title').each(function(a) {
        t_title = $('.adlang_title').eq(a).attr("data-lang");
        $('.adlang_title').eq(a).attr("title", window.lang.translate(t_title))
    });
    $('.adlang_text').each(function(a) {
        t_text = $('.adlang_text').eq(a).attr("data-lang");
        $('.adlang_text').eq(a).text(window.lang.translate(t_text))
    })
}

function updateTooltipLanguage() {
    hotspotCount = getKrPanoInstance().get('hotspot.count');
    for (i = 0; i < hotspotCount; i++) {
        hotspotName = getKrPanoInstance().get('hotspot[' + i + '].name');
        if (ktools.I18N.getInstance().getMessage(hotspotName + "_tooltip") != null) {
            mes = ktools.I18N.getInstance().getMessage(hotspotName + "_tooltip");
            getKrPanoInstance().call('set(hotspot[' + i + '].tooltip, ' + mes.substring(0, mes.indexOf("[/div]") + 6) + window.lang.translate(mes.substring(mes.indexOf("[/div]") + 6)) + ')')
        }
    }
}

function updateHotspotLanguage() {
    currentScene = getKrPanoInstance().get('xml.scene');
    currentSceneName = getKrPanoInstance().get("scene[" + currentScene + "].name");
    langs = window.lang.currentLang
}

function ActiveVrMode() {
    $('.vr').click(function() {
        accessWebVr()
    })
}

function ShowInfo(a) {
    try {
        $(a).fancybox({
            width: '700',
            height: '460',
            autoScale: true,
            padding: 0,
            scrolling: 'no',
            fitToView: true,
            type: 'iframe',
            title: ""
        })
    } catch (ex) {}
}

function Help() {
    $('.help').stop().mousedown(function() {
        if ($(this).hasClass("close_help")) {
            $(this).removeClass("close_help")
        } else {
            $(this).addClass("close_help")
        }
    });
    ShowHelp('.help')
}

function ShowHelp(a) {
    try {
        $(a).fancybox({
            width: 'auto',
            height: 'auto',
            maxHeight: '86%',
            autoScale: true,
            padding: 0,
            scrolling: 'no',
            fitToView: true,
            type: 'image',
            title: false,
        })
    } catch (ex) {}
}

function GoogleMap(a) {
    $('.location').click(function() {
        getKrPanoInstance().call('openKolorArea_panotourmapsArea');
        $('.floor_btn.active').fadeOut(200);
        if (currentBootstrapBreakPoint === 'lg' || currentBootstrapBreakPoint === 'md') {
            $('.hide_on_load').fadeOut(300)
        } else {
            $('.hide_on_load').fadeOut(300);
            $('.hide_on_load_mobile, .tablet-widget-bg').fadeOut(300)
        }
    })
}

function MapsStyle() {
    $('.kolorAreaHeader').css({
        'margin': '0',
        'height': '0'
    });
    $('.kolorAreaCloseBtn').css({
        'width': '28px',
        'height': '28px',
        'overflow': 'visible',
        'z-index': '9999'
    });
    $('.kolorAreaCloseBtn').attr("title", window.lang.translate('Close'));
    if (currentBootstrapBreakPoint === 'lg' || currentBootstrapBreakPoint === 'md') {
        $('.kolorAreaContent').css({
            'width': 'calc(68vw)',
            'height': 'calc(86vh)'
        })
    } else if (currentBootstrapBreakPoint === 'xs') {
        $('.kolorArea').css({
            'width': 'calc(100vw)',
            'height': 'calc(100vh)',
            'left': '0',
            'top': '0'
        });
        $('.kolorAreaContent').css({
            'width': 'calc(100vw)',
            'height': 'calc(100vh)'
        })
    } else {
        $('.kolorArea').css({
            'width': 'calc(88vw)',
            'left': 'calc(6vw)'
        });
        $('.kolorAreaContent').css({
            'width': 'calc(88vw)',
            'height': 'calc(86vh)'
        })
    }
}

function CloseMap() {
    if (currentBootstrapBreakPoint === 'lg' || currentBootstrapBreakPoint === 'md') {
        $('.hide_on_load').fadeIn(300);
        $('.pano_tooltip').hide()
    } else {
        $('.hide_on_load').fadeIn(300);
        $('.hide_on_load_mobile, .tablet-widget-bg').fadeIn(300)
    }
    $('.floor_btn.active').fadeIn(200)
}

function SetLocalTime() {
    var g = new TimeZoneDB;
    g.getJSON({
        key: "DWXJXQY6XSXT",
        zone: "Asia/Ho_Chi_Minh"
    }, function(a) {
        var b = new Date(a.timestamp * 1000);
        var c = b.getUTCHours();
        var d = b.getUTCMinutes();
        var e = "AM";
        if (c > 12) {
            c = c - 12;
            e = "PM"
        }
        if (c < 10) c = "0" + c;
        if (d < 10) d = "0" + d;
        var f = c + ":" + d + " " + e;
        $('.weather_widget_time').html(f)
    })
}
equalheight = function(a) {
    var b = 0,
        currentRowStart = 0,
        rowDivs = new Array(),
        $el, topPosition = 0;
    $(a).each(function() {
        $el = $(this);
        $($el).height('auto');
        topPostion = $el.position().top;
        if (currentRowStart != topPostion) {
            for (currentDiv = 0; currentDiv < rowDivs.length; currentDiv++) {
                rowDivs[currentDiv].height(b)
            }
            rowDivs.length = 0;
            currentRowStart = topPostion;
            b = $el.height();
            rowDivs.push($el)
        } else {
            rowDivs.push($el);
            b = (b < $el.height()) ? ($el.height()) : (b)
        }
        for (currentDiv = 0; currentDiv < rowDivs.length; currentDiv++) {
            rowDivs[currentDiv].height(b)
        }
    })
};

function equal_cols(a) {
    var h = 0;
    $(a).each(function() {
        $(this).css({
            'height': 'auto'
        });
        if ($(this).outerHeight() > h) {
            h = $(this).outerHeight()
        }
        $(a).css({
            'height': h
        })
    })
}

function loadpano(a) {
    getKrPanoInstance().call("loadscene(" + a + ", null, MERGE, BLEND(0.5));")
}

function setTitle() {
   

    currentScene = getKrPanoInstance().get('xml.scene');
    currentGroup = getKrPanoInstance().get("scene[" + currentScene + "].group");
    $('.s_title').text(window.lang.translate(ktools.I18N.getInstance().getMessage(currentScene + "_title")));
    $('.g_title').text(window.lang.translate(ktools.I18N.getInstance().getMessage(currentGroup + "_title")));
    setMenuActive();
    spotActive(currentScene, currentGroup);
    loadFloorBtn(currentGroup, currentScene);
    if (currentScene === "pano42" || currentGroup === "panogroup10897") {
        $('.message').addClass('show');
    } else {
        $('.message').removeClass('show');
    }
     console.log("currentScene: " + currentScene);
    console.log("currentGroup: " + currentGroup);

    console.log("s_title: " + window.lang.translate(ktools.I18N.getInstance().getMessage(currentScene + "_title")));
}

function setMenuActive() {
    $('.sub_menu_item').each(function(a) {
        if ($(this).attr("id") === currentScene) {
            $('.sub_menu_item').removeClass('active');
            $('.menu_item_bg').removeClass("active");
            $(this).addClass('active');
            MobileMenuActive(this)
        }
    });
    $('.menu_item_bg').each(function(a) {
        if ($(this).attr("data-group") === currentGroup) {
            $('.menu_item_bg').removeClass('active');
            $(this).addClass('active')
        }
    })
}

function MobileMenuActive(a) {
    if (currentBootstrapBreakPoint === 'xs' || currentBootstrapBreakPoint === 'sm') {
        menuRight = '-100vw';
        if (currentBootstrapBreakPoint === 'sm') menuRight = '-50vw';
        $('.mobile_menu').css({
            right: menuRight,
            opacity: 0
        });
        $('.menu_btn').removeClass('show');
        $('.sub_menu_mobile_bg').slideUp(180);
        $('.noithat_moblie').slideUp(180);
        
    }
}

function HideControlBar() {
    if (currentBootstrapBreakPoint === 'xs') {
        $('.footer_control_bg').fadeOut()
    }
}

function Tooltip() {
    $('.pano_tooltip').hide();
    $('body').not('.autotour_control').tooltip({
        track: true,
        tooltipClass: "pano_tooltip"
    })
}

function updateTitle(a, b) {
    if (!is_touch_device) {
        $(a).tooltip().tooltip('close');
        $(a).attr("title", b);
        $(a).tooltip({
            track: true,
            tooltipClass: "pano_tooltip"
        }).tooltip('open')
    }
}
String.prototype.replaceAll = function(a, b) {
    var c = this;
    var d = c.indexOf(a);
    while (d != -1) {
        c = c.replace(a, b);
        d = c.indexOf(a)
    }
    return (c)
};

function getQueryString(a) {
    a = a.replace(/[\[]/, "\\\[").replace(/[\]]/, "\\\]");
    var b = a + "=([^&#]*)";
    var c = new RegExp(b);
    var d = c.exec(window.location.search.substring(1));
    if (d == null) return "";
    else return d[1]
}