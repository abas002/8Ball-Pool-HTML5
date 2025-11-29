"use strict";

var detection = function () {
    var n,
        t = {
            is: {}
        },
        i = navigator.userAgent;
    for (n in t.detect = {
        html5: function html5() {
            return void 0 !== document.createElement("canvas").getContext;
        },
        touch: function touch() {
            return !!("ontouchstart" in window || navigator.msMaxTouchPoints);
        },
        android: function android() {
            return !!i.match(/Android/i);
        },
        ios: function ios() {
            return !!i.match(/iPhone|iPad|iPod/i);
        },
        ios7: function ios7() {
            return t.detect.ios && i.match(/version\/7\./i);
        },
        bb10: function bb10() {
            return !!i.match(/BB10/i);
        },
        windows: function windows() {
            return !!i.match(/Windows/i);
        },
        webkitVersion: function webkitVersion() {
            var n = new RegExp(/AppleWebKit\/([\d.]+)/).exec(i);
            return null !== n && parseFloat(n[1]);
        },
        androidStockBrowser: function androidStockBrowser() {
            return !!(t.is.android && t.is.webkitVersion && t.is.webkitVersion < 537);
        },
        standalone: function standalone() {
            return !!window.navigator.standalone;
        },
        smartphone: function smartphone() {
            return !!i.match(/Android.*Mobile|iPhone|IEMobile|WPDesktop|BB10/i);
        },
        tablet: function tablet() {
            var n = t.is.android && !t.is.smartphone,
                o = !!i.match(/iPad/i);
            return n || o;
        },
        pc: function pc() {
            return !t.is.smartphone && !t.is.tablet;
        },
        phantom: function phantom() {
            return !(!window.callPhantom && !i.match(/PhantomJS/));
        },
        iframe: function iframe() {
            return window.self != window.top;
        }
    }, t.detect) "function" == typeof t.detect[n] && (t.is[n] = t.detect[n]());
    return t;
}();