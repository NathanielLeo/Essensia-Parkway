document.addEventListener('DOMContentLoaded', function () {
    // Lấy tất cả các phần tử có class .hotspot-tooltip2
    var tooltip2s = document.querySelectorAll('.hotspot-tooltip2');
    tooltip2s.forEach(function (el) {
        // Tìm phần tử .hotspot-tooltip đầu tiên để lấy style tính toán
        var ref = document.querySelector('.hotspot-tooltip');
        if (ref) {
            var refStyle = window.getComputedStyle(ref);
            // Copy tất cả các thuộc tính style từ .hotspot-tooltip sang .hotspot-tooltip2
            for (var i = 0; i < refStyle.length; i++) {
                var prop = refStyle[i];
                el.style.setProperty(prop, refStyle.getPropertyValue(prop), refStyle.getPropertyPriority(prop));
            }
        }
    });
});