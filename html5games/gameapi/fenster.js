"use strict";

"undefined" != typeof window && "undefined" == typeof fenster && void 0 === window.fenster && function (t, e) {
  var n = function () {
    var t = !1;
    try {
      var _e = new URL(window.location.href).searchParams;
      t = ["1", "true"].includes(_e.get("debug"));
    } catch (t) {}
    var e = window.innerWidth,
      n = window.innerHeight,
      i = null,
      o = null;
    function f() {
      if (void 0 === window.famobi || "function" != typeof window.famobi.getOffsets) return;
      window.famobi.getOffsets().top;
      var t = window.famobi.getOffsets().right || 0,
        i = window.famobi.getOffsets().bottom || 0;
      window.famobi.getOffsets().left;
      e = window.innerWidth - t, n = window.innerHeight - i, "function" == typeof o && o();
    }
    return addEventListener("resize", function (t) {
      f();
    }), i = setInterval(function () {
      void 0 !== window.famobi && void 0 !== window.famobi.adapters && "function" == typeof window.famobi.adapters.list && void 0 !== window.famobi.adapters.list().viewport && (clearInterval(i), window.famobi.adapters.add("viewport", "offsetChanged", function (t) {
        f();
      }), f());
    }, 250), {
      get innerHeight() {
        return n;
      },
      get innerWidth() {
        return e;
      },
      update: f,
      subscribeToOffsetUpdates: function subscribeToOffsetUpdates(t) {
        o = t;
      },
      test: function test() {
        var t = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : 0;
        var e = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 0;
        var n = {
          top: 0,
          right: t,
          bottom: e,
          left: 0
        };
        window.famobi.getOffsets = function () {
          return n;
        }, window.famobi.adapters.run("viewport", "offsetChanged", n);
      }
    };
  }();
  e.fenster = n;
}(0, window);