/* VimeoPlayer - v4.44.4 - 2025-09-29 - https://player.vimeo.com/NOTICE.txt */
const e = {
    MANIFEST: "manifest",
    SEGMENT: "segment"
}
  , t = {
    method: "GET",
    async: !0,
    retry: 0,
    throwHttpErrors: !0,
    headers: {},
    hooks: {
        beforeRequest: [],
        beforeRetry: [],
        afterResponse: []
    },
    validateStatus: function(e) {
        return e >= 200 && e < 300
    },
    retryStatus: function(e) {
        return [408, 413, 429].includes(e) || e >= 500 && e < 600
    }
};
function n(e, t) {
    (null == t || t > e.length) && (t = e.length);
    for (var n = 0, r = Array(t); n < t; n++)
        r[n] = e[n];
    return r
}
function r(e, t, n) {
    if ("function" == typeof e ? e === t : e.has(t))
        return arguments.length < 3 ? t : n;
    throw new TypeError("Private element is not present on this object")
}
function i(e, t) {
    if (t.has(e))
        throw new TypeError("Cannot initialize the same private elements twice on an object")
}
function o(e, t) {
    return e.get(r(e, t))
}
function s(e, t, n) {
    i(e, t),
    t.set(e, n)
}
function a(e, t, n) {
    return e.set(r(e, t), n),
    n
}
function u(e, t) {
    i(e, t),
    t.add(e)
}
function c(e, t) {
    for (var n = 0; n < t.length; n++) {
        var r = t[n];
        r.enumerable = r.enumerable || !1,
        r.configurable = !0,
        "value"in r && (r.writable = !0),
        Object.defineProperty(e, S(r.key), r)
    }
}
function l(e, t, n) {
    return t && c(e.prototype, t),
    n && c(e, n),
    Object.defineProperty(e, "prototype", {
        writable: !1
    }),
    e
}
function d(e, t) {
    var n = "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
    if (n)
        return (n = n.call(e)).next.bind(n);
    if (Array.isArray(e) || (n = b(e)) || t && e && "number" == typeof e.length) {
        n && (e = n);
        var r = 0;
        return function() {
            return r >= e.length ? {
                done: !0
            } : {
                done: !1,
                value: e[r++]
            }
        }
    }
    throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
}
function h(e, t, n) {
    return (t = S(t))in e ? Object.defineProperty(e, t, {
        value: n,
        enumerable: !0,
        configurable: !0,
        writable: !0
    }) : e[t] = n,
    e
}
function f(e) {
    return f = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(e) {
        return e.__proto__ || Object.getPrototypeOf(e)
    }
    ,
    f(e)
}
function _(e, t) {
    e.prototype = Object.create(t.prototype),
    e.prototype.constructor = e,
    y(e, t)
}
function p() {
    try {
        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {}
        )))
    } catch (e) {}
    return (p = function() {
        return !!e
    }
    )()
}
function v(e) {
    if (null == e)
        throw new TypeError("Cannot destructure " + e)
}
function m(e, t) {
    var n = Object.keys(e);
    if (Object.getOwnPropertySymbols) {
        var r = Object.getOwnPropertySymbols(e);
        t && (r = r.filter((function(t) {
            return Object.getOwnPropertyDescriptor(e, t).enumerable
        }
        ))),
        n.push.apply(n, r)
    }
    return n
}
function g(e) {
    for (var t = 1; t < arguments.length; t++) {
        var n = null != arguments[t] ? arguments[t] : {};
        t % 2 ? m(Object(n), !0).forEach((function(t) {
            h(e, t, n[t])
        }
        )) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : m(Object(n)).forEach((function(t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
        }
        ))
    }
    return e
}
function E(e, t) {
    if (null == e)
        return {};
    var n, r, i = function(e, t) {
        if (null == e)
            return {};
        var n = {};
        for (var r in e)
            if ({}.hasOwnProperty.call(e, r)) {
                if (t.includes(r))
                    continue;
                n[r] = e[r]
            }
        return n
    }(e, t);
    if (Object.getOwnPropertySymbols) {
        var o = Object.getOwnPropertySymbols(e);
        for (r = 0; r < o.length; r++)
            n = o[r],
            t.includes(n) || {}.propertyIsEnumerable.call(e, n) && (i[n] = e[n])
    }
    return i
}
function y(e, t) {
    return y = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(e, t) {
        return e.__proto__ = t,
        e
    }
    ,
    y(e, t)
}
function T(e) {
    return function(e) {
        if (Array.isArray(e))
            return n(e)
    }(e) || function(e) {
        if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"])
            return Array.from(e)
    }(e) || b(e) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
    }()
}
function S(e) {
    var t = function(e) {
        if ("object" != typeof e || !e)
            return e;
        var t = e[Symbol.toPrimitive];
        if (void 0 !== t) {
            var n = t.call(e, "string");
            if ("object" != typeof n)
                return n;
            throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return String(e)
    }(e);
    return "symbol" == typeof t ? t : t + ""
}
function b(e, t) {
    if (e) {
        if ("string" == typeof e)
            return n(e, t);
        var r = {}.toString.call(e).slice(8, -1);
        return "Object" === r && e.constructor && (r = e.constructor.name),
        "Map" === r || "Set" === r ? Array.from(e) : "Arguments" === r || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? n(e, t) : void 0
    }
}
function A(e) {
    var t = "function" == typeof Map ? new Map : void 0;
    return A = function(e) {
        if (null === e || !function(e) {
            try {
                return -1 !== Function.toString.call(e).indexOf("[native code]")
            } catch (n_) {
                return "function" == typeof e
            }
        }(e))
            return e;
        if ("function" != typeof e)
            throw new TypeError("Super expression must either be null or a function");
        if (void 0 !== t) {
            if (t.has(e))
                return t.get(e);
            t.set(e, n)
        }
        function n() {
            return function(e, t, n) {
                if (p())
                    return Reflect.construct.apply(null, arguments);
                var r = [null];
                r.push.apply(r, t);
                var i = new (e.bind.apply(e, r));
                return n && y(i, n.prototype),
                i
            }(e, arguments, f(this).constructor)
        }
        return n.prototype = Object.create(e.prototype, {
            constructor: {
                value: n,
                enumerable: !1,
                writable: !0,
                configurable: !0
            }
        }),
        y(n, e)
    }
    ,
    A(e)
}
function w(e) {
    return e.filter(( (e, t, n) => n.indexOf(e) === t))
}
function I(e, t) {
    return e.reduce(( (e, n, r, i) => e.concat(t(n, r, i))), [])
}
function k(e) {
    return (t, ...n) => (n.forEach((n => {
        for (const r in n) {
            const i = Object.getOwnPropertyDescriptor(n, r);
            Object.defineProperty(t, r, Object.assign(i, e))
        }
    }
    )),
    t)
}
const R = k({
    enumerable: !1,
    configurable: !0,
    writeable: !1
})
  , P = k({
    enumerable: !1,
    configurable: !1,
    writeable: !1
})
  , D = k({
    enumerable: !0,
    configurable: !0,
    writeable: !1
})
  , L = e => new Promise((t => setTimeout(t, e)))
  , O = function(e) {
    return function() {
        for (var t = [], n = 0; n < arguments.length; n++)
            t[n] = arguments[n];
        try {
            return Promise.resolve(e.apply(this, t))
        } catch (e_) {
            return Promise.reject(e_)
        }
    }
}((function(e) {
    let t = !1;
    return function(n, r) {
        var i = function() {
            if (/json=1/.test(e))
                return function(e, t) {
                    return void 0 ? t ? t(e) : e : (e && e.then || (e = Promise.resolve(e)),
                    t ? e.then(t) : e)
                }(Qe(e).json(), (function(e) {
                    const n = e.url;
                    return t = !0,
                    n
                }
                ))
        }();
        return i && i.then ? i.then(r) : r(i)
    }(0, (function(n) {
        return t ? n : e
    }
    ))
}
));
function C(e) {
    const t = be(e)
      , n = t && t.pathname.match(/^\/(exp=)?(\d{10,})/);
    if (n && n[2])
        return 1e3 * Number(n[2])
}
function N(e) {
    e.substring(0, e.lastIndexOf("/") + 1)
}
const M = (e, t=!1) => new Promise(( (n, r) => {
    if (t) {
        const t = document.querySelector(`script[src="${e}"]`);
        if (t && !t.dataset.error)
            return void setTimeout(n, 0)
    }
    const i = document.createElement("script");
    i.src = e,
    i.addEventListener("load", n),
    i.addEventListener("error", (e => {
        i.dataset.error = "true",
        r(e.error)
    }
    )),
    document.head.appendChild(i)
}
))
  , x = e => Math.pow(e, 2)
  , U = e => Math.sqrt(e)
  , F = (e, t) => {
    const n = (n, ...r) => {
        [`%c${e}`, t].concat(r)
    }
      , r = e => (...t) => {
        n.apply(void 0, [e].concat(t))
    }
      , i = r("log")
      , o = (...e) => {
        i.apply(void 0, e)
    }
    ;
    return Object.assign(o, {
        log: i,
        warn: r("warn"),
        error: r("error")
    }),
    o
}
;
function V(e, ...t) {
    return t.reduce(( (e, t) => (Object.keys(t || {}).forEach((n => {
        const r = e[n]
          , i = t[n];
        r && void 0 === i || (Array.isArray(i) ? e[n] = (r || []).concat(i) : (e => e && "object" == typeof e)(i) ? e[n] = V({}, r, i) : e[n] = i)
    }
    )),
    e)), e)
}
const j = (e=!1) => e ? window.MediaSource : H
  , H = void 0 !== window.ManagedMediaSource ? window.ManagedMediaSource : window.MediaSource
  , B = navigator.userAgent.toLowerCase()
  , X = ["googlebot", "google-inspectiontool"]
  , W = ["bingbot", "bingpreview", "yandex", "slurp", "facebookexternalhit", "msnbot", "feedly", "parse.ly"];
function q(e) {
    e = e.toLowerCase();
    const t = new RegExp(e).test(B);
    return "safari" === e ? t && new RegExp("version").test(B) : t
}
function G(e) {
    const t = document.createElement("div")
      , n = e.charAt(0).toUpperCase() + e.slice(1)
      , r = (e + " " + ["Webkit", "Moz", "O", "ms"].join(n + " ") + n).split(" ");
    for (let i in r) {
        const e = r[i];
        if (void 0 !== t.style[e])
            return e
    }
    return e
}
const K = !!q("android") && (parseFloat(B.replace(/^.* android (\d+)\.(\d+).*$/, "$1.$2")) || !0)
  , Y = window.devicePixelRatio || 1
  , $ = !(!q("windows phone") && !q("iemobile")) && (parseFloat(B.replace(/^.* windows phone (os )?(\d+)\.(\d+).*$/, "$2.$3")) || !0)
  , z = !!q("msie") && parseFloat(B.replace(/^.*msie (\d+).*$/, "$1"))
  , Q = !!q("trident") && parseFloat(B.replace(/^.*trident\/(\d+)\.(\d+).*$/, "$1.$2")) + 4
  , J = q("ipad;") || q("iphone;") || q("ipod touch;") ? parseFloat(B.replace(/^.* os (\d+)_(\d+).*$/, "$1.$2")) : navigator.userAgent.includes("Mac") && "ontouchend"in document
  , Z = /(iPhone|iPod|iPad).*AppleWebKit(?!.*Version)/i.test(navigator.userAgent)
  , ee = "MacIntel" === navigator.platform && navigator.maxTouchPoints > 1
  , te = q("opera") || q("opr")
  , ne = /^Mozilla\/5\.0 \(.* Mac OS X.*\(KHTML, like Gecko\)(?: Mobile\/[\S]*|)$/i.test(B)
  , re = (q("safari") || Z) && q("apple") && !q("chrome") && !q("android");
function ie(e) {
    if (!re)
        return !1;
    const t = e.split(".")
      , n = function() {
        if (!q("safari"))
            return [];
        const e = B.split(" ").find((function(e) {
            return /version\//.test(e)
        }
        ));
        return e ? e.replace("version/", "").split(".").map((function(e) {
            return parseInt(e, 10)
        }
        )) : []
    }();
    for (let r = 0; r < 3; r++) {
        const e = parseInt(t[r], 10) || 0
          , i = n[r] || 0;
        if (e < i)
            return !0;
        if (e > i)
            return !1
    }
    return !0
}
const oe = {
    autoplayPolicy: ie("11"),
    hevc: ie("11"),
    dolbyVision: ie("14.1"),
    spatial: ie("11.0.2"),
    fullscreenRequiresDataLoaded: ie("17.2")
}
  , se = {
    airPlay: "WebKitPlaybackTargetAvailabilityEvent"in window,
    android: K,
    appleMail: ne,
    hasAutoplayPolicy: K || J || oe.autoplayPolicy || function() {
        if (!q("chrome"))
            return [];
        const e = B.split(" ").find((function(e) {
            return J ? /CriOS\//.test(e) : /chrome\//.test(e)
        }
        ));
        return e ? e.replace("chrome/", "").split(".").map((function(e) {
            return parseInt(e, 10)
        }
        )) : []
    }()[0] >= 66,
    iOS: J,
    iPadOS: ee,
    mobileAndroid: K && q("mobile"),
    browser: {
        bb10: q("bb10"),
        chrome: q("chrome"),
        firefox: q("firefox"),
        ie: z || Q,
        edge: q("edge"),
        opera: te,
        safari: re,
        chromium: "chrome"in window && !q("crios"),
        webKit: re || q("crios")
    },
    mse: H,
    devicePixelRatio: Y,
    iPhone: q("iphone;") || q("ipod touch;") || q("ipod;"),
    iPad: q("ipad;"),
    iPadNonRetina: q("ipad;") && Y < 2,
    mac: q("mac os"),
    navigatorConnectionDownlink: !!window.navigator.connection?.downlink,
    pictureInPictureSupportType: function() {
        if ("pictureInPictureEnabled"in document)
            return "pip-api";
        const e = document.createElement("video");
        return !("function" != typeof e.webkitSetPresentationMode || !e.webkitSupportsPresentationMode("picture-in-picture")) && "webkit-presentation-mode"
    }(),
    pointerEvents: window.navigator.pointerEnabled || window.navigator.msPointerEnabled || !1,
    passiveEvents: function() {
        let e = !1;
        try {
            const t = Object.defineProperty({}, "passive", {
                get: function() {
                    e = !0
                }
            });
            window.addEventListener("testPassive", null, t),
            window.removeEventListener("testPassive", null, t)
        } catch (e_) {}
        return e
    }(),
    svg: !!document.createElementNS && !!document.createElementNS("http://www.w3.org/2000/svg", "svg").createSVGRect,
    touch: "ontouchstart"in window || window.DocumentTouch && document instanceof DocumentTouch || q("windows phone") || window.navigator.maxTouchPoints > 1 || window.navigator.msMaxTouchPoints || !1,
    transformProperty: G("transform"),
    transitionProperty: G("transition"),
    webp: function() {
        const e = document.createElement("canvas");
        return !(!e.getContext || !e.getContext("2d")) && 0 === e.toDataURL("image/webp").indexOf("data:image/webp")
    }(),
    windowsPhone: $,
    mediaCapabilities: "mediaCapabilities"in navigator,
    webShare: "canShare"in navigator && "share"in navigator,
    isGoogleBot: ( () => {
        const e = B.toLowerCase();
        return X.some((t => e.includes(t)))
    }
    )(),
    isCrawler: ( () => {
        const e = B.toLowerCase();
        return W.some((t => e.includes(t)))
    }
    )(),
    storageAccessAPI: "requestStorageAccess"in document && "hasStorageAccess"in document,
    clipboardAPI: "clipboard"in navigator && "write"in navigator.clipboard,
    videoContentPreload: !q("iphone"),
    intersectionObserver: "IntersectionObserver"in window
}
  , ae = e => {
    se.mse = e
}
  , ue = /mac os x 10_13/.test(B)
  , ce = se.iOS && se.iOS >= 11
  , le = "undefined" != typeof matchMedia && (matchMedia("(color-gamut: p3)").matches && screen.pixelDepth > 24 || matchMedia("(dynamic-range: high), (video-dynamic-range: high)").matches);
se.hevc = function(e="hvc1") {
    return void 0 !== H ? H.isTypeSupported(`video/mp4; codecs="${e}"`) : oe.hevc && (ue || ce)
}("hvc1.2.4.H150.90"),
se.hdr = le,
se.dolbyVision = function() {
    const e = 'video/mp4; codecs="dvh1"';
    let t = void 0 !== H && H.isTypeSupported(e);
    if (!t) {
        const n = document.createElement("video");
        "canPlayType"in n && (t = "probably" === n.canPlayType(e))
    }
    return !((ee || se.iOS) && !oe.dolbyVision) && t
}(),
se.vp9hdr = (window.matchMedia("(color-gamut: p3)").matches || window.matchMedia("(color-gamut: rec2020)").matches) && screen.colorDepth >= 48 && (H.isTypeSupported('video/webm; codecs="vp09.02.10.10.01.09.16.09.00"') || H.isTypeSupported('video/webm; codecs="vp09.02.10.10.01.09.16.09.01"') || H.isTypeSupported('video/webm; codecs="vp09.02.10.10.01.09.18.09.00"') || H.isTypeSupported('video/webm; codecs="vp09.02.10.10.01.09.18.09.01"')),
se.av1 = void 0 !== H && H.isTypeSupported('video/mp4; codecs="av01.0.31M.08.0.110.01.01.01.0"'),
se.webvr = !(!window.navigator || !("getVRDisplays"in window.navigator)),
se.webxr = !!(window.navigator && "xr"in window.navigator && "supportsSession"in window.navigator.xr),
se.spatialPlayback = !!se.mse,
se.stereoscopic = se.spatialPlayback && se.mobileAndroid,
se.fullscreenRequiresDataLoaded = se.iOS >= 17 || se.iPadOS && oe.fullscreenRequiresDataLoaded;
const de = function(e) {
    return function() {
        for (var t = [], n = 0; n < arguments.length; n++)
            t[n] = arguments[n];
        try {
            return Promise.resolve(e.apply(this, t))
        } catch (e_) {
            return Promise.reject(e_)
        }
    }
}((function(e) {
    return new Promise((t => {
        const {cleanup: n} = he(e, (e => {
            e && (t(),
            n())
        }
        ))
    }
    ))
}
));
function he(e, t) {
    let n = !0
      , r = !0;
    function i() {
        return r = n && "visible" === document.visibilityState,
        r
    }
    if (!se.intersectionObserver)
        return null == t || t(!0),
        {
            cleanup: () => {}
            ,
            isInView: !0
        };
    const o = new IntersectionObserver((e => {
        const [o] = e;
        n = !(null == o || !o.isIntersecting),
        i(),
        null == t || t(r)
    }
    ),{
        threshold: .5
    });
    o.observe(e);
    const s = () => {
        i(),
        null == t || t(r)
    }
    ;
    return document.addEventListener("visibilitychange", s),
    {
        cleanup: () => {
            o.disconnect(),
            document.removeEventListener("visibilitychange", s)
        }
        ,
        get isInView() {
            return r
        }
    }
}
function fe() {
    let e, t, n = new Promise(( (n, r) => {
        e = n,
        t = r
    }
    ));
    return Object.assign(n, {
        resolve: e,
        reject: t
    }),
    n
}
function _e(e, t) {
    if (!t || !t.length)
        return 0;
    if (1 === t.length && t.end(0) - t.start(0) < 1e-6)
        return 0;
    let n = 0;
    for (let r = t.length - 1; r >= 0 && t.end(r) > e; --r)
        n += t.end(r) - Math.max(t.start(r), e);
    return n
}
function pe(e, t) {
    let n = e;
    for (let r = 0; r < t.length; r++)
        if (t.start(r) <= e && t.end(r) >= e) {
            n = t.end(r);
            break
        }
    return n - e
}
function ve() {
    return void 0 !== window.performance && "function" == typeof window.performance.now ? window.performance.now() : Date.now()
}
function me() {
    return Math.trunc(ve() / 1e3)
}
function ge(e) {
    return me() - e
}
function Ee(e) {
    return ve() - e
}
const ye = e => Math.trunc(Date.now() / 1e3) - e;
function Te(e) {
    try {
        const t = new URLSearchParams;
        return Object.entries(e).forEach(( ([e,n]) => {
            void 0 !== n && t.append(e, String(n))
        }
        )),
        t.toString()
    } catch (e_) {
        return ""
    }
}
function Se(e) {
    if ("string" != typeof e)
        return {};
    try {
        const t = new URLSearchParams(e)
          , n = {};
        return t.forEach(( (e, t) => {
            n[t] = e
        }
        )),
        n
    } catch (e_) {
        return {}
    }
}
function be(e) {
    try {
        return new URL(e)
    } catch (t) {
        return {}
    }
}
const Ae = (e, t, n=!1) => {
    try {
        const r = new URL(e);
        return Object.entries(t).forEach(( ([e,t]) => {
            var i;
            n && void 0 === t || r.searchParams.set(e, null !== (i = null == t ? void 0 : t.toString()) && void 0 !== i ? i : "")
        }
        )),
        r.toString()
    } catch (e_) {
        return e
    }
}
  , we = e => {
    try {
        const {username: t, password: n, host: r} = new URL(e);
        return r ? t || n ? `${t}:${n}@${r}` : r : null
    } catch (e_) {
        return null
    }
}
;
function Ie() {
    return ([1e7] + -1e3 + -4e3 + -8e3 + -1e11).replace(/[018]/g, (e => (e ^ 16 * Math.random() >> e / 4).toString(16)))
}
const ke = () => {
    var e;
    const t = null == (e = window.navigator.connection) ? void 0 : e.downlink;
    return void 0 === t ? null : 1e3 * t * 1e3
}
;
function Re(e, t) {
    this.headers = {},
    this.perfTimings = {},
    V(this, t),
    this.ok = 2 == (this.status / 100 | 0),
    this.body = e,
    this.text = () => Promise.resolve(e),
    this.json = () => Promise.resolve(JSON.parse(e)),
    this.blob = () => Promise.resolve(new Blob([e])),
    this.arrayBuffer = () => Promise.resolve(e),
    this.clone = () => new Re(e,this),
    this.isVimeoResponse = !0
}
let Pe = function(e) {
    function t() {
        var t;
        return (t = e.call(this, "The operation was aborted.") || this).name = "AbortError",
        t
    }
    return _(t, e),
    t
}(A(Error))
  , De = function(e) {
    function t(t) {
        var n;
        return (n = e.call(this, t.statusText) || this).name = "HTTPError",
        n.response = t,
        n
    }
    return _(t, e),
    t
}(A(Error))
  , Le = function(e) {
    function t() {
        var t;
        return (t = e.call(this, "A network error occurred.") || this).name = "NetworkError",
        t
    }
    return _(t, e),
    t
}(A(Error))
  , Oe = function(e) {
    function t(t) {
        var n;
        return (n = e.call(this, "Request timed out.") || this).name = "TimeoutError",
        n.timeoutMs = t,
        n
    }
    return _(t, e),
    t
}(A(Error));
function Ce(e, t) {
    let {url: n, method: r, body: i, onDownloadProgress: o} = e
      , s = 100;
    return new Promise((function(a, u) {
        const c = t ? new t : new XMLHttpRequest
          , l = window.performance;
        c.open(r.toUpperCase(), n, e.async),
        e.timeout && (c.timeout = e.timeout),
        c.onload = function() {
            if (0 === c.status && (!c.responseURL || 0 !== c.responseURL.indexOf("file:")))
                return;
            const e = {};
            c.getAllResponseHeaders().replace(/^(.*?):[^\S\n]*([\s\S]*?)$/gm, ( (t, n, r) => {
                e[n] = e[n] ? `${e[n]},${r}` : r
            }
            ));
            let t = {};
            if (window.performance && void 0 !== window.performance.getEntriesByType) {
                const e = window.performance.getEntriesByType("resource");
                if (e.length && e.length >= s && ("function" == typeof l.clearResourceTimings && l.clearResourceTimings(),
                "function" == typeof l.setResourceTimingBufferSize && (l.setResourceTimingBufferSize(500),
                s = 500)),
                e.length) {
                    const n = e.filter((e => e.name === c.responseURL)).sort(( (e, t) => e.connectStart - t.connectStart));
                    n.length && (t = n[n.length - 1].toJSON())
                }
            }
            a(new Re(c.response,{
                headers: e,
                statusText: c.statusText,
                status: c.status,
                url: c.responseURL,
                perfTimings: t
            }))
        }
        ,
        c.onabort = function() {
            u(new Pe)
        }
        ,
        c.onerror = function() {
            u(new Le)
        }
        ,
        c.ontimeout = function() {
            u(new Oe(e.timeout))
        }
        ,
        "function" == typeof o && c.addEventListener("progress", o);
        for (let t in e.headers)
            c.setRequestHeader(t, e.headers[t]);
        e.withCredentials && (c.withCredentials = !0),
        e.responseType && (c.responseType = e.responseType),
        e.abort = c.abort.bind(c),
        c.send(i || null)
    }
    ))
}
const Ne = .3;
function Me() {}
function xe(e, t, n) {
    if (!e.s) {
        if (n instanceof Ue) {
            if (!n.s)
                return void (n.o = xe.bind(null, e, t));
            1 & t && (t = n.s),
            n = n.v
        }
        if (n && n.then)
            return void n.then(xe.bind(null, e, t), xe.bind(null, e, 2));
        e.s = t,
        e.v = n;
        const r = e.o;
        r && r(e)
    }
}
const Ue = function() {
    function e() {}
    return e.prototype.then = function(t, n) {
        const r = new e
          , i = this.s;
        if (i) {
            const e = 1 & i ? t : n;
            if (e) {
                try {
                    xe(r, 1, e(this.v))
                } catch (e_) {
                    xe(r, 2, e_)
                }
                return r
            }
            return this
        }
        return this.o = function(e) {
            try {
                const i = e.v;
                1 & e.s ? xe(r, 1, t ? t(i) : i) : n ? xe(r, 1, n(i)) : xe(r, 2, i)
            } catch (e_) {
                xe(r, 2, e_)
            }
        }
        ,
        r
    }
    ,
    e
}();
function Fe(e) {
    return e instanceof Ue && 1 & e.s
}
function Ve(e) {
    const t = function(e) {
        return function() {
            for (var t = [], n = 0; n < arguments.length; n++)
                t[n] = arguments[n];
            try {
                return Promise.resolve(e.apply(this, t))
            } catch (e_) {
                return Promise.reject(e_)
            }
        }
    }((function(r) {
        return function(e, t) {
            try {
                var n = e()
            } catch (e_) {
                return t(e_)
            }
            return n && n.then ? n.then(void 0, t) : n
        }(r, (function(i) {
            let o = !1;
            const s = function(t) {
                if (!e.retryAbortErrors && t instanceof Pe)
                    return 0;
                if (t instanceof Oe)
                    return 0;
                if (n >= e.retry)
                    return 0;
                if (t instanceof De) {
                    if (!e.retryStatus(t.response.status))
                        return 0;
                    const n = function(e) {
                        const t = "retry-after".toLowerCase();
                        for (const n in e)
                            if (n.toLowerCase() === t)
                                return e[n];
                        return null
                    }(t.response.headers);
                    if (n && e.retryStatus(t.response.status)) {
                        let e = Number(n);
                        return isNaN(e) ? e = Date.parse(n) - Date.now() : e *= 1e3,
                        e
                    }
                    if (413 === t.response.status)
                        return 0
                }
                return Ne * 2 ** (n - 1) * 1e3
            }(i);
            return n++,
            function(a, u) {
                var c = function() {
                    if (0 !== s && n > 0)
                        return function(e, t) {
                            return void 0 ? t ? t(e) : e : (e && e.then || (e = Promise.resolve(e)),
                            t ? e.then(t) : e)
                        }(L(s), (function() {
                            var s;
                            const a = (null == e || null == (s = e.hooks) ? void 0 : s.beforeRetry) || [];
                            return function(e, t) {
                                return e && e.then ? e.then(t) : t(e)
                            }(function(e, t, n) {
                                var r, i, o = -1;
                                return function s(a) {
                                    try {
                                        for (; ++o < e.length && (!n || !n()); )
                                            if ((a = t(o)) && a.then) {
                                                if (!Fe(a))
                                                    return void a.then(s, i || (i = xe.bind(null, r = new Ue, 2)));
                                                a = a.v
                                            }
                                        r ? xe(r, 1, a) : r = a
                                    } catch (e_) {
                                        xe(r || (r = new Ue), 2, e_)
                                    }
                                }(),
                                r
                            }(a, (function(t) {
                                return function(e) {
                                    if (!void 0)
                                        return e && e.then ? e.then(Me) : Promise.resolve()
                                }((0,
                                a[t])(e, i, n))
                            }
                            )), (function() {
                                const e = t(r);
                                return o = !0,
                                e
                            }
                            ))
                        }
                        ))
                }();
                return c && c.then ? c.then(u) : u(c)
            }(0, (function(t) {
                if (o)
                    return t;
                if (e.throwHttpErrors)
                    throw i
            }
            ))
        }
        ))
    }
    ));
    let n = 0;
    return t
}
function je(e, t) {
    const n = e.then.bind(e);
    return Object.assign(e, {
        abort: t,
        then: (...e) => je(n.apply(void 0, e), t)
    })
}
function He(e, t, n) {
    return n ? t ? t(e) : e : (e && e.then || (e = Promise.resolve(e)),
    t ? e.then(t) : e)
}
function Be(e) {
    return function() {
        for (var t = [], n = 0; n < arguments.length; n++)
            t[n] = arguments[n];
        try {
            return Promise.resolve(e.apply(this, t))
        } catch (e_) {
            return Promise.reject(e_)
        }
    }
}
function Xe(e, t, n) {
    if (!e.s) {
        if (n instanceof We) {
            if (!n.s)
                return void (n.o = Xe.bind(null, e, t));
            1 & t && (t = n.s),
            n = n.v
        }
        if (n && n.then)
            return void n.then(Xe.bind(null, e, t), Xe.bind(null, e, 2));
        e.s = t,
        e.v = n;
        const r = e.o;
        r && r(e)
    }
}
const We = function() {
    function e() {}
    return e.prototype.then = function(t, n) {
        const r = new e
          , i = this.s;
        if (i) {
            const e = 1 & i ? t : n;
            if (e) {
                try {
                    Xe(r, 1, e(this.v))
                } catch (e_) {
                    Xe(r, 2, e_)
                }
                return r
            }
            return this
        }
        return this.o = function(e) {
            try {
                const i = e.v;
                1 & e.s ? Xe(r, 1, t ? t(i) : i) : n ? Xe(r, 1, n(i)) : Xe(r, 2, i)
            } catch (e_) {
                Xe(r, 2, e_)
            }
        }
        ,
        r
    }
    ,
    e
}();
function qe(e) {
    return e instanceof We && 1 & e.s
}
function Ge(e, t, n) {
    var r, i, o = -1;
    return function s(a) {
        try {
            for (; ++o < e.length && (!n || !n()); )
                if ((a = t(o)) && a.then) {
                    if (!qe(a))
                        return void a.then(s, i || (i = Xe.bind(null, r = new We, 2)));
                    a = a.v
                }
            r ? Xe(r, 1, a) : r = a
        } catch (e_) {
            Xe(r || (r = new We), 2, e_)
        }
    }(),
    r
}
function Ke(e, t) {
    return e && e.then ? e.then(t) : t(e)
}
const Ye = ["get", "post", "put", "patch", "head", "delete"]
  , $e = {
    json: "application/json",
    text: "text/plain",
    arrayBuffer: "*/*",
    blob: "*/*"
}
  , ze = ["get"];
function Qe(e, t) {
    const n = Be((function() {
        let e = !1
          , n = !1;
        const r = t.hooks.beforeRequest || [];
        return Ke(Ge(r, (function(i) {
            return He((0,
            r[i])(t), (function(r) {
                if (r instanceof Je)
                    return t = r,
                    void (n = !0);
                if (null != r && r.isVimeoResponse) {
                    const n = Promise.resolve(r).then(Ze(t));
                    return e = !0,
                    n
                }
            }
            ))
        }
        ), (function() {
            return n || e
        }
        )), (function(n) {
            return e ? n : Ce(t).then(Ze(t))
        }
        ))
    }
    ));
    t = new Je(e,t);
    const {method: r, json: i, jwt: o, searchParams: s} = t;
    i && (t.headers["Content-Type"] = $e.json,
    t.body = JSON.stringify(i)),
    o && (t.headers.Authorization = `jwt ${o}`),
    s && (t.url = Ae(t.url, s));
    const a = -1 !== ze.indexOf(r.toLowerCase()) ? Ve(t)(n) : n();
    for (const u in $e)
        a[u] = Be((function() {
            return t.headers["Content-Type"] = $e[u],
            He(a, (function(e) {
                return e.clone()[u]()
            }
            ))
        }
        ));
    return je(a, ( () => t.abort()))
}
function Je(e, n) {
    V(this, t, e = "string" == typeof e ? {
        url: e
    } : e, n)
}
function Ze(e) {
    const {validateStatus: t, throwHttpErrors: n, hooks: r} = e;
    return Be((function(i) {
        const o = r.afterResponse || [];
        return Ke(Ge(o, (function(t) {
            return He((0,
            o[t])(e, i.clone()), (function(e) {
                e instanceof Re && (i = e)
            }
            ))
        }
        )), (function() {
            if (!t || t(i.status))
                return i;
            if (n)
                throw new De(i);
            return i
        }
        ))
    }
    ))
}
Ye.forEach((function(e) {
    return Qe[e] = (t, n) => Qe(t, g({
        method: e
    }, n)),
    Qe[e]
}
));
const {get: et, post: tt, put: nt, patch: rt, head: it} = Qe
  , ot = {
    ARRAY_BUFFER: "arraybuffer"
};
var st = Object.freeze({
    __proto__: null,
    ContentTypes: e,
    defaults: t,
    requestMethods: Ye,
    responseTypes: $e,
    retryMethods: ze,
    request: Qe,
    Request: Je,
    get: et,
    post: tt,
    put: nt,
    patch: rt,
    head: it,
    Response: Re,
    ResponseTypes: ot,
    AbortError: Pe,
    HTTPError: De,
    NetworkError: Le,
    TimeoutError: Oe,
    xhr: Ce
})
  , at = Array.isArray
  , ut = "object" == typeof global && global && global.Object === Object && global
  , ct = "object" == typeof self && self && self.Object === Object && self
  , lt = ut || ct || Function("return this")()
  , dt = lt.Symbol
  , ht = Object.prototype
  , ft = ht.hasOwnProperty
  , _t = ht.toString
  , pt = dt ? dt.toStringTag : void 0
  , vt = Object.prototype.toString
  , mt = dt ? dt.toStringTag : void 0;
function gt(e) {
    return null == e ? void 0 === e ? "[object Undefined]" : "[object Null]" : mt && mt in Object(e) ? function(e) {
        var t = ft.call(e, pt)
          , n = e[pt];
        try {
            e[pt] = void 0;
            var r = !0
        } catch (e_) {}
        var i = _t.call(e);
        return r && (t ? e[pt] = n : delete e[pt]),
        i
    }(e) : function(e) {
        return vt.call(e)
    }(e)
}
function Et(e) {
    return null != e && "object" == typeof e
}
function yt(e) {
    return "symbol" == typeof e || Et(e) && "[object Symbol]" == gt(e)
}
var Tt = /\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/
  , St = /^\w*$/;
function bt(e) {
    var t = typeof e;
    return null != e && ("object" == t || "function" == t)
}
function At(e) {
    if (!bt(e))
        return !1;
    var t = gt(e);
    return "[object Function]" == t || "[object GeneratorFunction]" == t || "[object AsyncFunction]" == t || "[object Proxy]" == t
}
var wt = lt["__core-js_shared__"]
  , It = function() {
    var e = /[^.]+$/.exec(wt && wt.keys && wt.keys.IE_PROTO || "");
    return e ? "Symbol(src)_1." + e : ""
}()
  , kt = Function.prototype.toString;
function Rt(e) {
    if (null != e) {
        try {
            return kt.call(e)
        } catch (e_) {}
        try {
            return e + ""
        } catch (e_) {}
    }
    return ""
}
var Pt = /^\[object .+?Constructor\]$/
  , Dt = Function.prototype
  , Lt = Object.prototype
  , Ot = Dt.toString
  , Ct = Lt.hasOwnProperty
  , Nt = RegExp("^" + Ot.call(Ct).replace(/[\\^$.*+?()[\]{}|]/g, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$");
function Mt(e, t) {
    var n = function(e, t) {
        return null == e ? void 0 : e[t]
    }(e, t);
    return function(e) {
        return !(!bt(e) || function(e) {
            return !!It && It in e
        }(e)) && (At(e) ? Nt : Pt).test(Rt(e))
    }(n) ? n : void 0
}
var xt = Mt(Object, "create")
  , Ut = Object.prototype.hasOwnProperty
  , Ft = Object.prototype.hasOwnProperty;
function Vt(e) {
    var t = -1
      , n = null == e ? 0 : e.length;
    for (this.clear(); ++t < n; ) {
        var r = e[t];
        this.set(r[0], r[1])
    }
}
function jt(e, t) {
    return e === t || e != e && t != t
}
function Ht(e, t) {
    for (var n = e.length; n--; )
        if (jt(e[n][0], t))
            return n;
    return -1
}
Vt.prototype.clear = function() {
    this.__data__ = xt ? xt(null) : {},
    this.size = 0
}
,
Vt.prototype.delete = function(e) {
    var t = this.has(e) && delete this.__data__[e];
    return this.size -= t ? 1 : 0,
    t
}
,
Vt.prototype.get = function(e) {
    var t = this.__data__;
    if (xt) {
        var n = t[e];
        return "__lodash_hash_undefined__" === n ? void 0 : n
    }
    return Ut.call(t, e) ? t[e] : void 0
}
,
Vt.prototype.has = function(e) {
    var t = this.__data__;
    return xt ? void 0 !== t[e] : Ft.call(t, e)
}
,
Vt.prototype.set = function(e, t) {
    var n = this.__data__;
    return this.size += this.has(e) ? 0 : 1,
    n[e] = xt && void 0 === t ? "__lodash_hash_undefined__" : t,
    this
}
;
var Bt = Array.prototype.splice;
function Xt(e) {
    var t = -1
      , n = null == e ? 0 : e.length;
    for (this.clear(); ++t < n; ) {
        var r = e[t];
        this.set(r[0], r[1])
    }
}
Xt.prototype.clear = function() {
    this.__data__ = [],
    this.size = 0
}
,
Xt.prototype.delete = function(e) {
    var t = this.__data__
      , n = Ht(t, e);
    return !(n < 0 || (n == t.length - 1 ? t.pop() : Bt.call(t, n, 1),
    --this.size,
    0))
}
,
Xt.prototype.get = function(e) {
    var t = this.__data__
      , n = Ht(t, e);
    return n < 0 ? void 0 : t[n][1]
}
,
Xt.prototype.has = function(e) {
    return Ht(this.__data__, e) > -1
}
,
Xt.prototype.set = function(e, t) {
    var n = this.__data__
      , r = Ht(n, e);
    return r < 0 ? (++this.size,
    n.push([e, t])) : n[r][1] = t,
    this
}
;
var Wt = Mt(lt, "Map");
function qt(e, t) {
    var n = e.__data__;
    return function(e) {
        var t = typeof e;
        return "string" == t || "number" == t || "symbol" == t || "boolean" == t ? "__proto__" !== e : null === e
    }(t) ? n["string" == typeof t ? "string" : "hash"] : n.map
}
function Gt(e) {
    var t = -1
      , n = null == e ? 0 : e.length;
    for (this.clear(); ++t < n; ) {
        var r = e[t];
        this.set(r[0], r[1])
    }
}
function Kt(e, t) {
    if ("function" != typeof e || null != t && "function" != typeof t)
        throw new TypeError("Expected a function");
    var n = function n() {
        var r = arguments
          , i = t ? t.apply(this, r) : r[0]
          , o = n.cache;
        if (o.has(i))
            return o.get(i);
        var s = e.apply(this, r);
        return n.cache = o.set(i, s) || o,
        s
    };
    return n.cache = new (Kt.Cache || Gt),
    n
}
Gt.prototype.clear = function() {
    this.size = 0,
    this.__data__ = {
        hash: new Vt,
        map: new (Wt || Xt),
        string: new Vt
    }
}
,
Gt.prototype.delete = function(e) {
    var t = qt(this, e).delete(e);
    return this.size -= t ? 1 : 0,
    t
}
,
Gt.prototype.get = function(e) {
    return qt(this, e).get(e)
}
,
Gt.prototype.has = function(e) {
    return qt(this, e).has(e)
}
,
Gt.prototype.set = function(e, t) {
    var n = qt(this, e)
      , r = n.size;
    return n.set(e, t),
    this.size += n.size == r ? 0 : 1,
    this
}
,
Kt.Cache = Gt;
var Yt = /[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g
  , $t = /\\(\\)?/g
  , zt = function() {
    var e = Kt((function(e) {
        var t = [];
        return 46 === e.charCodeAt(0) && t.push(""),
        e.replace(Yt, (function(e, n, r, i) {
            t.push(r ? i.replace($t, "$1") : n || e)
        }
        )),
        t
    }
    ), (function(e) {
        return 500 === t.size && t.clear(),
        e
    }
    ))
      , t = e.cache;
    return e
}()
  , Qt = dt ? dt.prototype : void 0
  , Jt = Qt ? Qt.toString : void 0;
function Zt(e) {
    if ("string" == typeof e)
        return e;
    if (at(e))
        return function(e, t) {
            for (var n = -1, r = null == e ? 0 : e.length, i = Array(r); ++n < r; )
                i[n] = t(e[n], n, e);
            return i
        }(e, Zt) + "";
    if (yt(e))
        return Jt ? Jt.call(e) : "";
    var t = e + "";
    return "0" == t && 1 / e == -1 / 0 ? "-0" : t
}
function en(e) {
    return null == e ? "" : Zt(e)
}
function tn(e, t) {
    return at(e) ? e : function(e, t) {
        if (at(e))
            return !1;
        var n = typeof e;
        return !("number" != n && "symbol" != n && "boolean" != n && null != e && !yt(e)) || St.test(e) || !Tt.test(e) || null != t && e in Object(t)
    }(e, t) ? [e] : zt(en(e))
}
function nn(e) {
    if ("string" == typeof e || yt(e))
        return e;
    var t = e + "";
    return "0" == t && 1 / e == -1 / 0 ? "-0" : t
}
function rn(e, t) {
    for (var n = 0, r = (t = tn(t, e)).length; null != e && n < r; )
        e = e[nn(t[n++])];
    return n && n == r ? e : void 0
}
function on(e, t, n) {
    var r = null == e ? void 0 : rn(e, t);
    return void 0 === r ? n : r
}
var sn = "object" == typeof global && global && global.Object === Object && global
  , an = "object" == typeof self && self && self.Object === Object && self
  , un = (sn || an || Function("return this")()).Symbol
  , cn = Object.prototype
  , ln = cn.hasOwnProperty
  , dn = cn.toString
  , hn = un ? un.toStringTag : void 0
  , fn = Object.prototype.toString
  , _n = un ? un.toStringTag : void 0;
var pn = function(e, t) {
    return function(n) {
        return e(t(n))
    }
}(Object.getPrototypeOf, Object)
  , vn = Function.prototype
  , mn = Object.prototype
  , gn = vn.toString
  , En = mn.hasOwnProperty
  , yn = gn.call(Object)
  , Tn = function() {
    var e, t = ("undefined" != typeof self ? self : "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof module ? module : Function("return this")()).Symbol;
    return "function" == typeof t ? t.observable ? e = t.observable : (e = t("observable"),
    t.observable = e) : e = "@@observable",
    e
}()
  , Sn = "@@redux/INIT";
function bn(e, t, n) {
    var r;
    if ("function" == typeof t && void 0 === n && (n = t,
    t = void 0),
    void 0 !== n) {
        if ("function" != typeof n)
            throw new Error("Expected the enhancer to be a function.");
        return n(bn)(e, t)
    }
    if ("function" != typeof e)
        throw new Error("Expected the reducer to be a function.");
    var i = e
      , o = t
      , s = []
      , a = s
      , u = !1;
    function c() {
        a === s && (a = s.slice())
    }
    function l() {
        return o
    }
    function d(e) {
        if ("function" != typeof e)
            throw new Error("Expected listener to be a function.");
        var t = !0;
        return c(),
        a.push(e),
        function() {
            if (t) {
                t = !1,
                c();
                var n = a.indexOf(e);
                a.splice(n, 1)
            }
        }
    }
    function h(e) {
        if (!function(e) {
            if (!function(e) {
                return null != e && "object" == typeof e
            }(e) || "[object Object]" != function(e) {
                return null == e ? void 0 === e ? "[object Undefined]" : "[object Null]" : _n && _n in Object(e) ? function(e) {
                    var t = ln.call(e, hn)
                      , n = e[hn];
                    try {
                        e[hn] = void 0;
                        var r = !0
                    } catch (e_) {}
                    var i = dn.call(e);
                    return r && (t ? e[hn] = n : delete e[hn]),
                    i
                }(e) : function(e) {
                    return fn.call(e)
                }(e)
            }(e))
                return !1;
            var t = pn(e);
            if (null === t)
                return !0;
            var n = En.call(t, "constructor") && t.constructor;
            return "function" == typeof n && n instanceof n && gn.call(n) == yn
        }(e))
            throw new Error("Actions must be plain objects. Use custom middleware for async actions.");
        if (void 0 === e.type)
            throw new Error('Actions may not have an undefined "type" property. Have you misspelled a constant?');
        if (u)
            throw new Error("Reducers may not dispatch actions.");
        try {
            u = !0,
            o = i(o, e)
        } finally {
            u = !1
        }
        for (var t = s = a, n = 0; n < t.length; n++)
            (0,
            t[n])();
        return e
    }
    return h({
        type: Sn
    }),
    (r = {
        dispatch: h,
        subscribe: d,
        getState: l,
        replaceReducer: function(e) {
            if ("function" != typeof e)
                throw new Error("Expected the nextReducer to be a function.");
            i = e,
            h({
                type: Sn
            })
        }
    })[Tn] = function() {
        var e, t = d;
        return (e = {
            subscribe: function(e) {
                if ("object" != typeof e)
                    throw new TypeError("Expected the observer to be an object.");
                function n() {
                    e.next && e.next(l())
                }
                return n(),
                {
                    unsubscribe: t(n)
                }
            }
        })[Tn] = function() {
            return this
        }
        ,
        e
    }
    ,
    r
}
function An() {
    for (var e = arguments.length, t = Array(e), n = 0; n < e; n++)
        t[n] = arguments[n];
    return 0 === t.length ? function(e) {
        return e
    }
    : 1 === t.length ? t[0] : t.reduce((function(e, t) {
        return function() {
            return e(t.apply(void 0, arguments))
        }
    }
    ))
}
var wn = Object.assign || function(e) {
    for (var t = 1; t < arguments.length; t++) {
        var n = arguments[t];
        for (var r in n)
            Object.prototype.hasOwnProperty.call(n, r) && (e[r] = n[r])
    }
    return e
}
;
function In() {
    for (var e = arguments.length, t = Array(e), n = 0; n < e; n++)
        t[n] = arguments[n];
    return function(e) {
        return function(n, r, i) {
            var o, s = e(n, r, i), a = s.dispatch, u = {
                getState: s.getState,
                dispatch: function(e) {
                    return a(e)
                }
            };
            return o = t.map((function(e) {
                return e(u)
            }
            )),
            a = An.apply(void 0, o)(s.dispatch),
            wn({}, s, {
                dispatch: a
            })
        }
    }
}
var kn = new WeakMap
  , Rn = new WeakMap;
let Pn = function() {
    function e() {
        s(this, kn, Object.create(null)),
        s(this, Rn, void 0),
        h(this, "eventNames", ( () => Object.keys(o(kn, this)))),
        h(this, "fire", ( (e, ...t) => {
            if (!e)
                throw new Error("Tried to fire an undefined event.");
            if (e in o(kn, this)) {
                const n = o(kn, this)[e].slice(0);
                for (let e = 0, r = n.length; e < r; e++)
                    if (n[e].apply(this, t),
                    o(Rn, this)) {
                        a(Rn, this, !1);
                        break
                    }
            }
            return this
        }
        )),
        h(this, "halt", ( () => (a(Rn, this, !0),
        this))),
        h(this, "on", ( (e, t, n) => {
            const r = [].concat(e);
            for (let i = 0, s = r.length; i < s; i++) {
                const e = r[i];
                if (!e)
                    throw new Error("Tried to listen for an undefined event.");
                o(kn, this)[e] || (o(kn, this)[e] = []),
                n ? o(kn, this)[e].unshift(t) : o(kn, this)[e].push(t)
            }
            return this
        }
        )),
        h(this, "once", ( (e, t, n) => {
            const r = (...n) => {
                this.off(e, r),
                t.apply(this, n)
            }
            ;
            return r.handler = t,
            this.on(e, r, n)
        }
        )),
        h(this, "off", ( (e, t) => {
            if (!e)
                return a(kn, this, Object.create(null)),
                this;
            const n = [].concat(e);
            for (let r = 0, i = n.length; r < i; r++) {
                const e = n[r];
                if (!e)
                    throw new Error("Tried to remove an undefined event.");
                if (e in o(kn, this)) {
                    const n = o(kn, this)[e];
                    if (t) {
                        let r = n.indexOf(t);
                        if (-1 === r)
                            for (let e = 0, i = n.length; e < i; e++)
                                if (n[e].handler === t) {
                                    r = e;
                                    break
                                }
                        if (-1 === r)
                            return this;
                        n.splice(r, 1),
                        0 === n.length && delete o(kn, this)[e]
                    } else
                        delete o(kn, this)[e]
                }
            }
            return this
        }
        )),
        h(this, "prependOn", ( (e, t) => this.on(e, t, !0)))
    }
    return e.extend = function(t) {
        return Object.assign(t, new e),
        t
    }
    ,
    e
}();
function Dn(e) {
    var t = this.__data__ = new Xt(e);
    this.size = t.size
}
Dn.prototype.clear = function() {
    this.__data__ = new Xt,
    this.size = 0
}
,
Dn.prototype.delete = function(e) {
    var t = this.__data__
      , n = t.delete(e);
    return this.size = t.size,
    n
}
,
Dn.prototype.get = function(e) {
    return this.__data__.get(e)
}
,
Dn.prototype.has = function(e) {
    return this.__data__.has(e)
}
,
Dn.prototype.set = function(e, t) {
    var n = this.__data__;
    if (n instanceof Xt) {
        var r = n.__data__;
        if (!Wt || r.length < 199)
            return r.push([e, t]),
            this.size = ++n.size,
            this;
        n = this.__data__ = new Gt(r)
    }
    return n.set(e, t),
    this.size = n.size,
    this
}
;
var Ln = function() {
    try {
        var e = Mt(Object, "defineProperty");
        return e({}, "", {}),
        e
    } catch (e_) {}
}();
function On(e, t, n) {
    "__proto__" == t && Ln ? Ln(e, t, {
        configurable: !0,
        enumerable: !0,
        value: n,
        writable: !0
    }) : e[t] = n
}
var Cn = Object.prototype.hasOwnProperty;
function Nn(e, t, n) {
    var r = e[t];
    Cn.call(e, t) && jt(r, n) && (void 0 !== n || t in e) || On(e, t, n)
}
function Mn(e, t, n, r) {
    var i = !n;
    n || (n = {});
    for (var o = -1, s = t.length; ++o < s; ) {
        var a = t[o]
          , u = r ? r(n[a], e[a], a, n, e) : void 0;
        void 0 === u && (u = e[a]),
        i ? On(n, a, u) : Nn(n, a, u)
    }
    return n
}
function xn(e) {
    return Et(e) && "[object Arguments]" == gt(e)
}
var Un = Object.prototype
  , Fn = Un.hasOwnProperty
  , Vn = Un.propertyIsEnumerable
  , jn = xn(function() {
    return arguments
}()) ? xn : function(e) {
    return Et(e) && Fn.call(e, "callee") && !Vn.call(e, "callee")
}
  , Hn = "object" == typeof exports && exports && !exports.nodeType && exports
  , Bn = Hn && "object" == typeof module && module && !module.nodeType && module
  , Xn = Bn && Bn.exports === Hn ? lt.Buffer : void 0
  , Wn = (Xn ? Xn.isBuffer : void 0) || function() {
    return !1
}
  , qn = /^(?:0|[1-9]\d*)$/;
function Gn(e, t) {
    var n = typeof e;
    return !!(t = null == t ? 9007199254740991 : t) && ("number" == n || "symbol" != n && qn.test(e)) && e > -1 && e % 1 == 0 && e < t
}
function Kn(e) {
    return "number" == typeof e && e > -1 && e % 1 == 0 && e <= 9007199254740991
}
var Yn = {};
function $n(e) {
    return function(t) {
        return e(t)
    }
}
Yn["[object Float32Array]"] = Yn["[object Float64Array]"] = Yn["[object Int8Array]"] = Yn["[object Int16Array]"] = Yn["[object Int32Array]"] = Yn["[object Uint8Array]"] = Yn["[object Uint8ClampedArray]"] = Yn["[object Uint16Array]"] = Yn["[object Uint32Array]"] = !0,
Yn["[object Arguments]"] = Yn["[object Array]"] = Yn["[object ArrayBuffer]"] = Yn["[object Boolean]"] = Yn["[object DataView]"] = Yn["[object Date]"] = Yn["[object Error]"] = Yn["[object Function]"] = Yn["[object Map]"] = Yn["[object Number]"] = Yn["[object Object]"] = Yn["[object RegExp]"] = Yn["[object Set]"] = Yn["[object String]"] = Yn["[object WeakMap]"] = !1;
var zn = "object" == typeof exports && exports && !exports.nodeType && exports
  , Qn = zn && "object" == typeof module && module && !module.nodeType && module
  , Jn = Qn && Qn.exports === zn && ut.process
  , Zn = function() {
    try {
        return Qn && Qn.require && Qn.require("util").types || Jn && Jn.binding && Jn.binding("util")
    } catch (e_) {}
}()
  , er = Zn && Zn.isTypedArray
  , tr = er ? $n(er) : function(e) {
    return Et(e) && Kn(e.length) && !!Yn[gt(e)]
}
  , nr = Object.prototype.hasOwnProperty;
function rr(e, t) {
    var n = at(e)
      , r = !n && jn(e)
      , i = !n && !r && Wn(e)
      , o = !n && !r && !i && tr(e)
      , s = n || r || i || o
      , a = s ? function(e, t) {
        for (var n = -1, r = Array(e); ++n < e; )
            r[n] = t(n);
        return r
    }(e.length, String) : []
      , u = a.length;
    for (var c in e)
        !t && !nr.call(e, c) || s && ("length" == c || i && ("offset" == c || "parent" == c) || o && ("buffer" == c || "byteLength" == c || "byteOffset" == c) || Gn(c, u)) || a.push(c);
    return a
}
var ir = Object.prototype;
function or(e) {
    var t = e && e.constructor;
    return e === ("function" == typeof t && t.prototype || ir)
}
function sr(e, t) {
    return function(n) {
        return e(t(n))
    }
}
var ar = sr(Object.keys, Object)
  , ur = Object.prototype.hasOwnProperty;
function cr(e) {
    if (!or(e))
        return ar(e);
    var t = [];
    for (var n in Object(e))
        ur.call(e, n) && "constructor" != n && t.push(n);
    return t
}
function lr(e) {
    return null != e && Kn(e.length) && !At(e)
}
function dr(e) {
    return lr(e) ? rr(e) : cr(e)
}
var hr = Object.prototype.hasOwnProperty;
function fr(e) {
    return lr(e) ? rr(e, !0) : function(e) {
        if (!bt(e))
            return function(e) {
                var t = [];
                if (null != e)
                    for (var n in Object(e))
                        t.push(n);
                return t
            }(e);
        var t = or(e)
          , n = [];
        for (var r in e)
            ("constructor" != r || !t && hr.call(e, r)) && n.push(r);
        return n
    }(e)
}
var _r = "object" == typeof exports && exports && !exports.nodeType && exports
  , pr = _r && "object" == typeof module && module && !module.nodeType && module
  , vr = pr && pr.exports === _r ? lt.Buffer : void 0
  , mr = vr ? vr.allocUnsafe : void 0;
function gr(e, t) {
    if (t)
        return e.slice();
    var n = e.length
      , r = mr ? mr(n) : new e.constructor(n);
    return e.copy(r),
    r
}
function Er(e, t) {
    var n = -1
      , r = e.length;
    for (t || (t = Array(r)); ++n < r; )
        t[n] = e[n];
    return t
}
function yr() {
    return []
}
var Tr = Object.prototype.propertyIsEnumerable
  , Sr = Object.getOwnPropertySymbols
  , br = Sr ? function(e) {
    return null == e ? [] : (e = Object(e),
    function(e, t) {
        for (var n = -1, r = null == e ? 0 : e.length, i = 0, o = []; ++n < r; ) {
            var s = e[n];
            t(s) && (o[i++] = s)
        }
        return o
    }(Sr(e), (function(t) {
        return Tr.call(e, t)
    }
    )))
}
: yr;
function Ar(e, t) {
    for (var n = -1, r = t.length, i = e.length; ++n < r; )
        e[i + n] = t[n];
    return e
}
var wr = sr(Object.getPrototypeOf, Object)
  , Ir = Object.getOwnPropertySymbols ? function(e) {
    for (var t = []; e; )
        Ar(t, br(e)),
        e = wr(e);
    return t
}
: yr;
function kr(e, t, n) {
    var r = t(e);
    return at(e) ? r : Ar(r, n(e))
}
function Rr(e) {
    return kr(e, dr, br)
}
function Pr(e) {
    return kr(e, fr, Ir)
}
var Dr = Mt(lt, "DataView")
  , Lr = Mt(lt, "Promise")
  , Or = Mt(lt, "Set")
  , Cr = Mt(lt, "WeakMap")
  , Nr = "[object Map]"
  , Mr = "[object Promise]"
  , xr = "[object Set]"
  , Ur = "[object WeakMap]"
  , Fr = "[object DataView]"
  , Vr = Rt(Dr)
  , jr = Rt(Wt)
  , Hr = Rt(Lr)
  , Br = Rt(Or)
  , Xr = Rt(Cr)
  , Wr = gt;
(Dr && Wr(new Dr(new ArrayBuffer(1))) != Fr || Wt && Wr(new Wt) != Nr || Lr && Wr(Lr.resolve()) != Mr || Or && Wr(new Or) != xr || Cr && Wr(new Cr) != Ur) && (Wr = function(e) {
    var t = gt(e)
      , n = "[object Object]" == t ? e.constructor : void 0
      , r = n ? Rt(n) : "";
    if (r)
        switch (r) {
        case Vr:
            return Fr;
        case jr:
            return Nr;
        case Hr:
            return Mr;
        case Br:
            return xr;
        case Xr:
            return Ur
        }
    return t
}
);
var qr = Wr
  , Gr = Object.prototype.hasOwnProperty
  , Kr = lt.Uint8Array;
function Yr(e) {
    var t = new e.constructor(e.byteLength);
    return new Kr(t).set(new Kr(e)),
    t
}
var $r = /\w*$/
  , zr = dt ? dt.prototype : void 0
  , Qr = zr ? zr.valueOf : void 0;
function Jr(e, t) {
    var n = t ? Yr(e.buffer) : e.buffer;
    return new e.constructor(n,e.byteOffset,e.length)
}
var Zr = Object.create
  , ei = function() {
    function e() {}
    return function(t) {
        if (!bt(t))
            return {};
        if (Zr)
            return Zr(t);
        e.prototype = t;
        var n = new e;
        return e.prototype = void 0,
        n
    }
}();
function ti(e) {
    return "function" != typeof e.constructor || or(e) ? {} : ei(wr(e))
}
var ni = Zn && Zn.isMap
  , ri = ni ? $n(ni) : function(e) {
    return Et(e) && "[object Map]" == qr(e)
}
  , ii = Zn && Zn.isSet
  , oi = ii ? $n(ii) : function(e) {
    return Et(e) && "[object Set]" == qr(e)
}
  , si = "[object Arguments]"
  , ai = "[object Function]"
  , ui = "[object Object]"
  , ci = {};
function li(e, t, n, r, i, o) {
    var s, a = 1 & t, u = 2 & t, c = 4 & t;
    if (n && (s = i ? n(e, r, i, o) : n(e)),
    void 0 !== s)
        return s;
    if (!bt(e))
        return e;
    var l = at(e);
    if (l) {
        if (s = function(e) {
            var t = e.length
              , n = new e.constructor(t);
            return t && "string" == typeof e[0] && Gr.call(e, "index") && (n.index = e.index,
            n.input = e.input),
            n
        }(e),
        !a)
            return Er(e, s)
    } else {
        var d = qr(e)
          , h = d == ai || "[object GeneratorFunction]" == d;
        if (Wn(e))
            return gr(e, a);
        if (d == ui || d == si || h && !i) {
            if (s = u || h ? {} : ti(e),
            !a)
                return u ? function(e, t) {
                    return Mn(e, Ir(e), t)
                }(e, function(e, t) {
                    return e && Mn(t, fr(t), e)
                }(s, e)) : function(e, t) {
                    return Mn(e, br(e), t)
                }(e, function(e, t) {
                    return e && Mn(t, dr(t), e)
                }(s, e))
        } else {
            if (!ci[d])
                return i ? e : {};
            s = function(e, t, n) {
                var r = e.constructor;
                switch (t) {
                case "[object ArrayBuffer]":
                    return Yr(e);
                case "[object Boolean]":
                case "[object Date]":
                    return new r(+e);
                case "[object DataView]":
                    return function(e, t) {
                        var n = t ? Yr(e.buffer) : e.buffer;
                        return new e.constructor(n,e.byteOffset,e.byteLength)
                    }(e, n);
                case "[object Float32Array]":
                case "[object Float64Array]":
                case "[object Int8Array]":
                case "[object Int16Array]":
                case "[object Int32Array]":
                case "[object Uint8Array]":
                case "[object Uint8ClampedArray]":
                case "[object Uint16Array]":
                case "[object Uint32Array]":
                    return Jr(e, n);
                case "[object Map]":
                case "[object Set]":
                    return new r;
                case "[object Number]":
                case "[object String]":
                    return new r(e);
                case "[object RegExp]":
                    return function(e) {
                        var t = new e.constructor(e.source,$r.exec(e));
                        return t.lastIndex = e.lastIndex,
                        t
                    }(e);
                case "[object Symbol]":
                    return function(e) {
                        return Qr ? Object(Qr.call(e)) : {}
                    }(e)
                }
            }(e, d, a)
        }
    }
    o || (o = new Dn);
    var f = o.get(e);
    if (f)
        return f;
    o.set(e, s),
    oi(e) ? e.forEach((function(r) {
        s.add(li(r, t, n, r, e, o))
    }
    )) : ri(e) && e.forEach((function(r, i) {
        s.set(i, li(r, t, n, i, e, o))
    }
    ));
    var _ = l ? void 0 : (c ? u ? Pr : Rr : u ? fr : dr)(e);
    return function(e, t) {
        for (var n = -1, r = null == e ? 0 : e.length; ++n < r && !1 !== t(e[n], n); )
            ;
    }(_ || e, (function(r, i) {
        _ && (r = e[i = r]),
        Nn(s, i, li(r, t, n, i, e, o))
    }
    )),
    s
}
function di(e) {
    return li(e, 5)
}
function hi(e, t, n) {
    switch (n.length) {
    case 0:
        return e.call(t);
    case 1:
        return e.call(t, n[0]);
    case 2:
        return e.call(t, n[0], n[1]);
    case 3:
        return e.call(t, n[0], n[1], n[2])
    }
    return e.apply(t, n)
}
function fi(e) {
    return e
}
ci[si] = ci["[object Array]"] = ci["[object ArrayBuffer]"] = ci["[object DataView]"] = ci["[object Boolean]"] = ci["[object Date]"] = ci["[object Float32Array]"] = ci["[object Float64Array]"] = ci["[object Int8Array]"] = ci["[object Int16Array]"] = ci["[object Int32Array]"] = ci["[object Map]"] = ci["[object Number]"] = ci[ui] = ci["[object RegExp]"] = ci["[object Set]"] = ci["[object String]"] = ci["[object Symbol]"] = ci["[object Uint8Array]"] = ci["[object Uint8ClampedArray]"] = ci["[object Uint16Array]"] = ci["[object Uint32Array]"] = !0,
ci["[object Error]"] = ci[ai] = ci["[object WeakMap]"] = !1;
var _i = Math.max;
function pi(e, t, n) {
    return t = _i(void 0 === t ? e.length - 1 : t, 0),
    function() {
        for (var r = arguments, i = -1, o = _i(r.length - t, 0), s = Array(o); ++i < o; )
            s[i] = r[t + i];
        i = -1;
        for (var a = Array(t + 1); ++i < t; )
            a[i] = r[i];
        return a[t] = n(s),
        hi(e, this, a)
    }
}
function vi(e) {
    return function() {
        return e
    }
}
var mi = Ln ? function(e, t) {
    return Ln(e, "toString", {
        configurable: !0,
        enumerable: !1,
        value: vi(t),
        writable: !0
    })
}
: fi
  , gi = Date.now
  , Ei = function(e) {
    var t = 0
      , n = 0;
    return function() {
        var r = gi()
          , i = 16 - (r - n);
        if (n = r,
        i > 0) {
            if (++t >= 800)
                return arguments[0]
        } else
            t = 0;
        return e.apply(void 0, arguments)
    }
}(mi);
function yi(e, t) {
    return Ei(pi(e, t, fi), e + "")
}
function Ti(e, t, n) {
    (void 0 !== n && !jt(e[t], n) || void 0 === n && !(t in e)) && On(e, t, n)
}
var Si = function(e, t, n) {
    for (var r = -1, i = Object(e), o = n(e), s = o.length; s--; ) {
        var a = o[++r];
        if (!1 === t(i[a], a, i))
            break
    }
    return e
}
  , bi = Function.prototype
  , Ai = Object.prototype
  , wi = bi.toString
  , Ii = Ai.hasOwnProperty
  , ki = wi.call(Object);
function Ri(e) {
    if (!Et(e) || "[object Object]" != gt(e))
        return !1;
    var t = wr(e);
    if (null === t)
        return !0;
    var n = Ii.call(t, "constructor") && t.constructor;
    return "function" == typeof n && n instanceof n && wi.call(n) == ki
}
function Pi(e, t) {
    if (("constructor" !== t || "function" != typeof e[t]) && "__proto__" != t)
        return e[t]
}
function Di(e, t, n, r, i) {
    e !== t && Si(t, (function(o, s) {
        if (i || (i = new Dn),
        bt(o))
            !function(e, t, n, r, i, o, s) {
                var a = Pi(e, n)
                  , u = Pi(t, n)
                  , c = s.get(u);
                if (c)
                    Ti(e, n, c);
                else {
                    var l = o ? o(a, u, n + "", e, t, s) : void 0
                      , d = void 0 === l;
                    if (d) {
                        var h = at(u)
                          , f = !h && Wn(u)
                          , _ = !h && !f && tr(u);
                        l = u,
                        h || f || _ ? at(a) ? l = a : function(e) {
                            return Et(e) && lr(e)
                        }(a) ? l = Er(a) : f ? (d = !1,
                        l = gr(u, !0)) : _ ? (d = !1,
                        l = Jr(u, !0)) : l = [] : Ri(u) || jn(u) ? (l = a,
                        jn(a) ? l = function(e) {
                            return Mn(e, fr(e))
                        }(a) : bt(a) && !At(a) || (l = ti(u))) : d = !1
                    }
                    d && (s.set(u, l),
                    i(l, u, r, o, s),
                    s.delete(u)),
                    Ti(e, n, l)
                }
            }(e, t, s, n, Di, r, i);
        else {
            var a = r ? r(Pi(e, s), o, s + "", e, t, i) : void 0;
            void 0 === a && (a = o),
            Ti(e, s, a)
        }
    }
    ), fr)
}
function Li(e, t, n, r, i, o) {
    return bt(e) && bt(t) && (o.set(t, e),
    Di(e, t, void 0, Li, o),
    o.delete(t)),
    e
}
function Oi(e) {
    return yi((function(t, n) {
        var r = -1
          , i = n.length
          , o = i > 1 ? n[i - 1] : void 0
          , s = i > 2 ? n[2] : void 0;
        for (o = e.length > 3 && "function" == typeof o ? (i--,
        o) : void 0,
        s && function(e, t, n) {
            if (!bt(n))
                return !1;
            var r = typeof t;
            return !!("number" == r ? lr(n) && Gn(t, n.length) : "string" == r && t in n) && jt(n[t], e)
        }(n[0], n[1], s) && (o = i < 3 ? void 0 : o,
        i = 1),
        t = Object(t); ++r < i; ) {
            var a = n[r];
            a && e(t, a, r, o)
        }
        return t
    }
    ))
}
var Ci = Oi((function(e, t, n, r) {
    Di(e, t, n, r)
}
))
  , Ni = yi((function(e) {
    return e.push(void 0, Li),
    hi(Ci, void 0, e)
}
));
const Mi = {
    h264: "video/mp4",
    hls: "application/vnd.apple.mpegurl",
    hlsLive: "application/x-mpegURL",
    dash: "application/vnd.vimeo.dash+json",
    dashMpd: "video/vnd.mpeg.dash.mpd",
    vp6: "video/x-flv",
    vp8: "video/webm",
    webm: "video/webm",
    hds: "application/f4m"
};
let xi = function(e) {
    function t(t) {
        var n;
        return (n = e.call(this) || this)._available = !1,
        n._active = !1,
        n._video = t,
        n
    }
    _(t, e);
    var n = t.prototype;
    return n.showPicker = function() {}
    ,
    n.getFile = function() {
        var e;
        const t = this.constructor.displayName.replace("ExternalDisplay", "");
        if (null != (e = this._video.externalDisplayFiles) && e[t])
            return this._video.externalDisplayFiles[t];
        const n = this.constructor.supportedVideoTypes
          , r = this._video.files.filter((e => -1 !== n.indexOf(e.mime))).sort(( (e, t) => e.mime === t.mime ? e.priority - t.priority : n.indexOf(e.mime) - n.indexOf(t.mime)));
        if (!r.length)
            throw new Error(`No files available for ${this.constructor.displayName} external display.`);
        return r[0]
    }
    ,
    l(t, [{
        key: "active",
        get: function() {
            return this._active
        }
    }, {
        key: "available",
        get: function() {
            return this._available
        }
    }, {
        key: "element",
        get: function() {
            return document.createElement("div")
        }
    }], [{
        key: "displayName",
        get: function() {
            return "ExternalDisplay"
        }
    }, {
        key: "supported",
        get: function() {
            return !1
        }
    }, {
        key: "supportedVideoTypes",
        get: function() {
            return []
        }
    }])
}(Pn);
const Ui = {
    ABORT: "abort",
    CAN_PLAY: "canplay",
    CAN_PLAY_THROUGH: "canplaythrough",
    DURATION_CHANGE: "durationchange",
    EMPTIED: "emptied",
    ENDED: "ended",
    ENTER_PICTURE_IN_PICTURE: "enterpictureinpicture",
    LEAVE_PICTURE_IN_PICTURE: "leavepictureinpicture",
    ERROR: "error",
    LOADED_DATA: "loadeddata",
    LOADED_METADATA: "loadedmetadata",
    LOAD_START: "loadstart",
    PAUSE: "pause",
    PLAY: "play",
    PLAYING: "playing",
    PROGRESS: "progress",
    RATE_CHANGE: "ratechange",
    RESIZE: "resize",
    SEEKED: "seeked",
    SEEKING: "seeking",
    STALLED: "stalled",
    SUSPEND: "suspend",
    TIME_UPDATE: "timeupdate",
    VOLUME_CHANGE: "volumechange",
    WAITING: "waiting",
    WEBKIT_BEGIN_FULLSCREEN: "webkitbeginfullscreen",
    WEBKIT_END_FULLSCREEN: "webkitendfullscreen",
    WEBKIT_PRESENTATION_MODE_CHANGED: "webkitpresentationmodechanged"
}
  , Fi = {
    ADD_TRACK: "addtrack",
    REMOVE_TRACK: "removetrack",
    CHANGE: "change"
}
  , Vi = {
    AVAILABLE: "externaldisplayavailable",
    UNAVAILABLE: "externaldisplayunavailable",
    ACTIVATED: "externaldisplayactivated",
    DEACTIVATED: "externaldisplaydeactivated"
}
  , ji = {
    AIRPLAY_AVAILABLE: "available",
    AIRPLAY_UNAVAILABLE: "unavailable",
    AIRPLAY_ACTIVATED: "activated",
    AIRPLAY_DEACTIVATED: "deactivated"
}
  , Hi = {
    SCANNER_CHANGE: "scannerchange",
    SCANNER_ERROR: "scannererror",
    FILE_ERROR: "fileerror",
    FILE_SRC_UPDATE: "filesrcupdate",
    DOWNLOAD_START: "downloadstart",
    DOWNLOAD_END: "downloadend",
    DOWNLOAD_ERROR: "downloaderror",
    DOWNLOAD_TIMEOUT: "downloadtimeout",
    DRM_AUTH_FAILURE: "drmauthfailure",
    DRM_AUTH_SUCCESS: "drmauthsuccess",
    DRM_CDM_CHANGE: "drmcdmchange",
    DRM_FAILURE: "drmfailure",
    DRM_KEY_SWITCH: "drmkeyswitch",
    DRM_OUTPUT_RESTRICTED: "drmoutputrestricted",
    EME_UNSUPPORTED: "emeunsupported",
    NO_SUPPORTED_CDM: "nosupportedcdm",
    CURRENT_FILE_CHANGE: "currentfilechange",
    MEDIA_URL_EXPIRED: "mediaurlexpired",
    MEDIA_URL_BAD_REQUEST: "mediaurlbadrequest",
    STREAM_CHANGE: "streamchange",
    STREAM_CHANGE_START: "streamchangestart",
    STREAM_UPDATED: "streamupdated",
    STREAM_BUFFER_START: "streambufferstart",
    STREAM_BUFFER_END: "streambufferend",
    AVAILABLE_STREAMS_CHANGED: "availablestreamschanged",
    MEDIA_CAPABILITY_STREAMS_UNSUPPORTED: "mediacapabilitystreamsunsupported",
    DROPPED_FRAMES: "droppedframes",
    BANDWIDTH: "bandwidth",
    STREAM_TARGET_CHANGE: "streamtargetchange",
    CUE_POINT: "cuepoint",
    BUFFER_OCCUPANCY: "bufferoccupancy",
    MANIFEST_TIMEOUT: "manifesttimeout",
    MANIFEST_LOADED: "manifestloaded",
    STREAMS_LOADED: "streamsloaded",
    TEXT_SRC_UPDATE: "texttracksrcupdate",
    TEXT_TRACKS_AVAILABLE: "texttracksavailable",
    AV_DURATION_MISMATCH: "avdurationmismatch",
    BUFFER_STARTED: "bufferstarted",
    BUFFER_ENDED: "bufferended",
    QUOTA_EXCEEDED_ERROR: "quotaexceedederror",
    CHAPTER_CUES_UPDATED: "chaptercuesupdated",
    APPEND_BUFFER_END: "appendbufferend",
    DROPPED_FRAME_PERCENT_EXCEEDED: "droppedframepercentexceeded",
    LOAD_SEGMENT_FAILED: "loadsegmentfailed",
    AUDIO_TRACK_CHANGED: "audiotrackchanged",
    SEGMENT_CUES_LOADED: "segmentcuesloaded",
    HLS_JS_ERROR: "hlsjserror"
}
  , Bi = {
    STREAM_ONLINE: "livestreamonline",
    STREAM_OFFLINE: "livestreamoffline",
    BUFFER_GAP_JUMP: "livebuffergapjump",
    BUFFER_GAP_JUMP_PREVENT: "livebuffergapjumpprevent",
    STALL_JUMP: "livestalljump",
    LATENCY_UPDATED: "latencyupdated"
}
  , Xi = {
    CAMERA_UPDATE: "cameraupdate",
    CAMERA_CHANGE: "camerachange",
    MOTION_START: "motionstart",
    MOTION_END: "motionend",
    SPATIAL_UNSUPPORTED: "spatialunsupported",
    WEBVR_ENTER: "entervr",
    WEBVR_EXIT: "exitvr",
    WEBVR_HARDWARE_AVAILABLE: "webvrhardwareavailable",
    AMBISONIC_UNSUPPORTED: "ambisonicunsupported"
}
  , Wi = {
    MEDIASESSION_PLAY: "mediasessionplay",
    MEDIASESSION_PAUSE: "mediasessionpause",
    MEDIASESSION_SEEK_FORWARD: "mediasessionseekforward",
    MEDIASESSION_SEEK_TO: "mediasessionseekto",
    MEDIASESSION_SEEK_BACKWARD: "mediasessionseekbackward"
}
  , qi = Object.assign({}, Ui, Fi, Vi, ji, Hi, Xi, Bi, Wi)
  , Gi = "webkitplaybacktargetavailabilitychanged"
  , Ki = "webkitcurrentplaybacktargetiswirelesschanged";
function Yi(e, t, n) {
    return n ? t ? t(e) : e : (e && e.then || (e = Promise.resolve(e)),
    t ? e.then(t) : e)
}
let $i = function(e) {
    function t(t) {
        var n;
        return (n = e.call(this, t) || this)._listenerLoadedMetadata = null,
        n._listenerAvailability = null,
        n._listenerTarget = null,
        n._videoElement = document.createElement("video"),
        n.createEventListeners(),
        n.addVideoEventListeners(),
        n
    }
    _(t, e);
    var n = t.prototype;
    return n.createEventListeners = function() {
        this._listenerLoadedMetadata = e => {
            this.fire(Ui.LOADED_METADATA, e)
        }
        ,
        this._listenerAvailability = e => {
            switch (e.availability) {
            case "available":
                this._available || (this._available = !0,
                this.fire(ji.AIRPLAY_AVAILABLE));
                break;
            case "not-available":
                this._available && (this._available = !1,
                this.fire(ji.AIRPLAY_UNAVAILABLE))
            }
        }
        ,
        this._listenerTarget = e => {
            this._active = !!e.target.webkitCurrentPlaybackTargetIsWireless,
            this.fire(this._active ? ji.AIRPLAY_ACTIVATED : ji.AIRPLAY_DEACTIVATED)
        }
    }
    ,
    n.addVideoEventListeners = function(e=this._videoElement) {
        e.addEventListener(Ui.LOADED_METADATA, this._listenerLoadedMetadata),
        e.addEventListener(Gi, this._listenerAvailability),
        e.addEventListener(Ki, this._listenerTarget)
    }
    ,
    n.removeVideoEventListeners = function(e=this._videoElement) {
        e.removeEventListener(Ui.LOADED_METADATA, this._listenerLoadedMetadata),
        e.removeEventListener(Gi, this._listenerAvailability),
        e.removeEventListener(Ki, this._listenerTarget)
    }
    ,
    n.showPicker = function() {
        this._videoElement.webkitShowPlaybackTargetPicker(),
        this.loadMetadata().then(( () => this._videoElement.webkitShowPlaybackTargetPicker())).catch((e => {}
        ))
    }
    ,
    n.loadMetadata = function() {
        try {
            const e = this;
            return e._videoElement.readyState >= 1 ? Promise.resolve() : Yi(new Promise(function(e) {
                return function() {
                    for (var t = [], n = 0; n < arguments.length; n++)
                        t[n] = arguments[n];
                    try {
                        return Promise.resolve(e.apply(this, t))
                    } catch (e_) {
                        return Promise.reject(e_)
                    }
                }
            }((function(t, n) {
                return e._videoElement.addEventListener(Ui.LOADED_METADATA, ( () => {
                    t()
                }
                ), {
                    once: !0
                }),
                function(e) {
                    if (e && e.then)
                        return e.then(zi)
                }(function(t, n) {
                    try {
                        var r = function() {
                            let {src: t, mime: n} = e.getFile();
                            const r = document.createElement("source");
                            return r.type = n,
                            Yi(O(t), (function(t) {
                                r.src = t,
                                e._videoElement.appendChild(r),
                                e._videoElement.load()
                            }
                            ))
                        }()
                    } catch (e_) {
                        return n(e_)
                    }
                    return r && r.then ? r.then(void 0, n) : r
                }(0, (function(e) {
                    n(e)
                }
                )))
            }
            ))))
        } catch (e_) {
            return Promise.reject(e_)
        }
    }
    ,
    l(t, [{
        key: "element",
        get: function() {
            return this._videoElement
        },
        set: function(e) {
            if (!(e instanceof HTMLVideoElement))
                throw new TypeError("The element for AirPlay must be a <video>.");
            e !== this._videoElement && (this.removeVideoEventListeners(this._videoElement),
            this._videoElement = e,
            this.addVideoEventListeners(e))
        }
    }], [{
        key: "displayName",
        get: function() {
            return "AirPlayExternalDisplay"
        }
    }, {
        key: "supported",
        get: function() {
            return "WebKitPlaybackTargetAvailabilityEvent"in window
        }
    }, {
        key: "supportedVideoTypes",
        get: function() {
            return [Mi.hls, Mi.h264]
        }
    }])
}(xi);
function zi() {}
const Qi = ( () => {
    const e = navigator.userAgent.match(/Chrom(?:e|ium)\/([0-9]+)\.([0-9]+)\./);
    return !!e && {
        major: parseInt(e[1], 10),
        minor: parseInt(e[2], 10)
    }
}
)()
  , Ji = function(e) {
    for (let t = 0, n = this.length; t < n; t++)
        if (this[t].id === `${e}`)
            return this[t];
    return null
};
function Zi(e=[]) {
    return e.item = function(e) {
        return this[e]
    }
    ,
    e.getTrackById = Ji,
    e
}
function eo(e) {
    const t = window.atob(e)
      , n = t.length
      , r = new Uint8Array(n);
    for (let i = 0; i < n; i++)
        r[i] = t.charCodeAt(i);
    return r
}
function to(e, t, n, r) {
    let i = 0
      , o = 0
      , s = 0
      , a = 0;
    const u = e
      , c = t
      , l = n / r;
    return u / c >= l ? (o = c,
    i = (l * c).toFixed(2)) : (i = u,
    o = (u / l).toFixed(2)),
    s = Math.max((u - i) / 2, 0),
    a = Math.max((c - o) / 2, 0),
    {
        width: i,
        height: o,
        left: s,
        top: a
    }
}
function no(e) {
    return "webkitDisplayingFullscreen"in e && e.webkitDisplayingFullscreen
}
function ro(e) {
    if (no(e))
        return !0;
    const t = [document.fullscreenElement, document.webkitFullscreenElement, document.webkitCurrentFullScreenElement, document.mozFullScreenElement, document.msFullscreenElement].find((e => void 0 !== e));
    return Boolean(t)
}
function io(e, t) {
    let n = e;
    return t && (n += `;codecs="${t}"`),
    n
}
function oo(e, t=3) {
    if (e = parseFloat(e),
    isNaN(e))
        return 0;
    const n = Math.pow(10, t);
    return Math.round(e * n) / n
}
const so = "telecine-snapshot"
  , ao = `[${so}]`
  , uo = (e, t) => {
    let n = t.querySelector(ao);
    n || (n = document.createElement("canvas"),
    n.setAttribute(so, ""),
    t.appendChild(n)),
    n.setAttribute("width", `${t.clientWidth}px`),
    n.setAttribute("height", `${t.clientHeight}px`),
    n.style.display = "";
    const {width: r, height: i, left: o, top: s} = to(e.clientWidth, e.clientHeight, e.videoWidth, e.videoHeight);
    n.style.cssText = `position:absolute;width:${r}px;height:${i}px;left:${o}px;top:${s}px`;
    const a = n.getContext("2d");
    n.width > 0 && n.height > 0 && a.drawImage(e, 0, 0, n.width, n.height)
}
  , co = e => {
    const t = e.querySelector(ao);
    t && (t.style.display = "none")
}
;
let lo = function(e, t) {
    this.name = e,
    this.message = t,
    Object.freeze(this)
};
const ho = new WeakMap;
let fo = function() {
    function e(e, t={}) {
        const n = parseFloat(e);
        if (isNaN(n))
            throw new TypeError("Time must be a number.");
        if (n < 0)
            throw new TypeError("Time must be a positive number.");
        this.time = e,
        this.data = t,
        this.id = Ie();
        try {
            const n = "undefined" == typeof VTTCue ? TextTrackCue : VTTCue;
            this.vttCue = new n(e,e + .25,JSON.stringify(t)),
            this.vttCue.id = this.id
        } catch (e_) {
            throw new lo("CuePointsNotSupported","Cue points are not supported in this browser.")
        }
        ho.set(this.vttCue, this),
        Object.freeze(this)
    }
    return e.fromVTTCue = function(t) {
        if (ho.has(t))
            return ho.get(t);
        let n = {};
        try {
            n = JSON.parse(t.text)
        } catch (e_) {}
        return new e(t.startTime,n)
    }
    ,
    e
}();
function _o(e, t, n) {
    let r;
    try {
        document.removeChild({})
    } catch (e_) {
        r = Object.create(Object.getPrototypeOf(e_), {
            name: {
                value: t,
                configurable: !0,
                writable: !0
            },
            code: {
                value: e,
                configurable: !0,
                writable: !0
            },
            message: {
                value: n,
                configurable: !0,
                writable: !0
            },
            toString: {
                value: () => `${t}: DOM Exception ${e}`,
                configurable: !0,
                writable: !0
            }
        })
    }
    return Object.freeze(r)
}
const po = (e, t) => {
    if (!e || void 0 === e[t])
        throw _o(1, "INDEX_SIZE_ERR");
    return e[t]
}
;
function vo(e=[], t=[]) {
    return Object.freeze({
        get length() {
            return e.length
        },
        start: t => po(e, t),
        end: e => po(t, e),
        [Symbol.iterator]: () => function(e, t) {
            let n = 0;
            return {
                [Symbol.iterator]() {
                    return this
                },
                next: () => n < e.length ? {
                    done: !1,
                    value: t ? [e[n], t[n++]] : e[n++]
                } : {
                    done: !0
                }
            }
        }(e, t)
    })
}
vo.from = function(e) {
    if (!(e instanceof TimeRanges))
        throw new TypeError("Can only create a TelecineTimeRange from a TimeRanges object.");
    const t = []
      , n = [];
    for (let r = 0, i = e.length; r < i; r++)
        t.push(e.start(r)),
        n.push(e.end(r));
    return vo(t, n)
}
;
const mo = "DRMFailure"
  , go = "MediaUnknownError"
  , Eo = "MediaUrlBadRequest"
  , yo = "PlayInterrupted"
  , To = "TextTracksNotSupported"
  , So = "NoSupportedCDM"
  , bo = "inline"
  , Ao = "picture-in-picture";
function wo() {}
const Io = document.createElement("video")
  , ko = {
    "application/vnd.apple.mpegurl": "application/vnd.apple.mpegurl",
    "video/mp4": 'video/mp4; codecs="avc1.64001E"',
    "video/webm": 'video/webm; codecs="vp8, vorbis"',
    "video/x-flv": 'video/x-flv; codecs="vp6"'
}
  , Ro = function() {
    const e = "undefined" == typeof TextTrack ? {} : TextTrack;
    return {
        disabled: "DISABLED"in e ? e.DISABLED : "disabled",
        hidden: "HIDDEN"in e ? e.HIDDEN : "hidden",
        showing: "SHOWING"in e ? e.SHOWING : "showing"
    }
}();
function Po(e, t, n) {
    return n ? t ? t(e) : e : (e && e.then || (e = Promise.resolve(e)),
    t ? e.then(t) : e)
}
const Do = function() {
    const e = document.createElement("track");
    return "track"in e && "oncuechange"in e.track
}()
  , Lo = new WeakMap;
let Oo = function(e) {
    function t(t, n={}) {
        var r;
        (r = e.call(this) || this)._element = t,
        r._options = n,
        r._telecineVideo = null,
        r._currentFile = null,
        r._externalDisplays = [];
        let i = t.querySelector("video");
        return i || (i = document.createElement("video"),
        i.preload = "none",
        r._element.appendChild(i)),
        i.setAttribute("tabindex", "-1"),
        r._video = i,
        n.playRequest && (r._playRequest = n.playRequest,
        r._playRequest.video = i),
        n.htmlScanner && n.htmlScanner.controls && (r._video.controls = !0),
        r._boundHandleVideoEvent = r.handleVideoEvent.bind(r),
        r._boundHandleAudioEvent = r.handleAudioEvent.bind(r),
        r.addVideoEventListeners(),
        r.addAudioEventListeners(),
        r._preload = "none",
        r._externalDisplayActivated = !1,
        r._inFullscreen = !1,
        r._lastCurrentTime = -1,
        r._switchingVideo = !1,
        r._resetInViewTracking(),
        r
    }
    _(t, e),
    t.supported = function() {
        return t.supportedVideoTypes.length > 0
    }
    ;
    var n = t.prototype;
    return n.deactivate = function() {
        this._telecineVideo && (this._telecineVideo.off(Hi.FILE_SRC_UPDATE),
        this._telecineVideo.off("texttracksrcupdate")),
        this.removeVideoEventListeners(),
        this.removeAudioEventListeners(),
        this._switchingVideo || this.removeSnapshot(),
        this._video.style.display = "none",
        this._cleanUpInViewTracking()
    }
    ,
    n.reactivate = function() {
        this.addVideoEventListeners(),
        this.addAudioEventListeners(),
        this._video.style.display = "",
        this._resetInViewTracking()
    }
    ,
    n.addVideoEventListeners = function(e=this._video) {
        Object.keys(Ui).forEach((t => {
            const n = Ui[t];
            e.addEventListener(n, this._boundHandleVideoEvent)
        }
        ))
    }
    ,
    n.addAudioEventListeners = function(e=this._video) {
        var t;
        null != e && e.audioTracks && "function" == typeof (null == (t = e.audioTracks) ? void 0 : t.addEventListener) && (e.audioTracks.addEventListener(Fi.ADD_TRACK, this._boundHandleAudioEvent),
        e.audioTracks.addEventListener(Fi.REMOVE_TRACK, this._boundHandleAudioEvent),
        e.audioTracks.addEventListener(Fi.CHANGE, this._boundHandleAudioEvent))
    }
    ,
    n.removeVideoEventListeners = function(e=this._video) {
        Object.keys(Ui).forEach((t => {
            const n = Ui[t];
            e.removeEventListener(n, this._boundHandleVideoEvent)
        }
        ))
    }
    ,
    n.removeAudioEventListeners = function(e=this._video) {
        var t;
        null != e && e.audioTracks && "function" == typeof (null == (t = e.audioTracks) ? void 0 : t.removeEventListener) && (e.audioTracks.removeEventListener(Fi.ADD_TRACK, this._boundHandleAudioEvent),
        e.audioTracks.removeEventListener(Fi.REMOVE_TRACK, this._boundHandleAudioEvent),
        e.audioTracks.removeEventListener(Fi.CHANGE, this._boundHandleAudioEvent))
    }
    ,
    n.play = function(e) {
        return this._playRequest.start(e).catch((e => {
            var t;
            if ("sd-fallback" !== (null == (t = this._telecineVideo.drmHandler) ? void 0 : t.state) || "AbortError" !== e.name)
                throw this._onPlayError(e),
                e
        }
        ))
    }
    ,
    n._onPlayError = function(e) {
        this.fire(Ui.ERROR, new lo(null == e ? void 0 : e.name,null == e ? void 0 : e.message))
    }
    ,
    n.pause = function() {
        this._playRequest.cancel(),
        this._video.pause()
    }
    ,
    n.onpause = function() {}
    ,
    n.ontimeupdate = function() {
        this._lastCurrentTime = this.currentTime
    }
    ,
    n.addTextTrack = function(e) {
        let t, n;
        return e.src ? (t = document.createElement("track"),
        t.kind = e.kind,
        t.src = e.src,
        t.id = `telecine-track-${e.id}`,
        t.srclang = e.language,
        t.label = e.label,
        this._video.appendChild(t),
        n = t.track) : (n = this._video.addTextTrack(e.kind, e.label, e.language),
        this._textTracks = this._textTracks || {},
        this._textTracks[`telecine-track-${e.id}`] = n),
        this._addTextTrackListeners(e, n, t),
        n
    }
    ,
    n._addTextTrackListeners = function(e, t, n) {
        t.addEventListener("cuechange", ( () => e.dispatchEvent("cuechange"))),
        this._video.addEventListener(Ui.TIME_UPDATE, ( () => {
            ro(this._video) && (e.mode = t.mode)
        }
        ));
        const r = () => {
            const n = se.iOS && ro(this._video);
            !e._modeHasBeenSet || n ? e.mode = t.mode : t.mode = Ro[e.mode]
        }
          , i = [];
        if (n ? n.addEventListener("load", r) : r(),
        [Ui.LOADED_DATA, Ui.SEEKING].forEach((e => {
            this._video.addEventListener(e, r),
            i.push([e, r])
        }
        )),
        e._modeHasBeenSet && (t.mode = Ro[e.mode]),
        !Do) {
            let n = [];
            const r = () => {
                if (t && "disabled" !== Ro[t.mode]) {
                    if (n.length !== t.activeCues.length)
                        return e.dispatchEvent("cuechange"),
                        void (n = Array.from(t.activeCues));
                    for (let r = 0, i = t.activeCues.length; r < i; r++)
                        if (t.activeCues[r].startTime !== n[r].startTime)
                            return e.dispatchEvent("cuechange"),
                            void (n = Array.from(e.activeCues))
                }
            }
            ;
            this._video.addEventListener(Ui.TIME_UPDATE, r),
            i.push([Ui.TIME_UPDATE, r])
        }
        return Lo.set(e, i),
        t
    }
    ,
    n.removeTextTrack = function(e) {
        const t = this._video.querySelector(`#telecine-track-${e.id}`);
        t && this._video.removeChild(t);
        const n = Lo.get(e);
        Array.isArray(n) && n.forEach(( ([e,t]) => {
            this._video.removeEventListener(e, t)
        }
        ))
    }
    ,
    n.getCuesForTrack = function(e) {
        const t = this.getTrackById(`telecine-track-${e.id}`);
        return t ? Array.from(t.cues) : []
    }
    ,
    n.getActiveCuesForTrack = function(e) {
        const t = this.getTrackById(`telecine-track-${e.id}`);
        return t && t.activeCues ? Array.from(t.activeCues) : []
    }
    ,
    n.setModeForTrack = function(e, t) {
        const n = this.getTrackById(`telecine-track-${e.id}`);
        return n && n.mode !== Ro[t] && (n.mode = Ro[t],
        Do || "disabled" === t || e.dispatchEvent("cuechange")),
        this
    }
    ,
    n.setSrcForTrack = function(e, t) {
        const n = this._video.querySelector(`#telecine-track-${e.id}`);
        return n && null === n.track.cues && (n.src = t),
        this
    }
    ,
    n.enableAudioTrack = function(e) {
        if (!this.constructor.supportsVideoElementAudioTracks || !this.audioTracks)
            return null;
        if (!e)
            return null;
        if (!this.audioTracks.getTrackById(e))
            return null;
        let t = null;
        for (let n = 0; n < this.audioTracks.length; n++) {
            const r = this.audioTracks[n].id === e;
            this.audioTracks[n].enabled = r,
            r && (t = this.audioTracks[n])
        }
        return t
    }
    ,
    n._createChapterCue = function(e, t, n=null) {
        let r;
        this._chaptersTrack || (this._chaptersTrack = this._video.addTextTrack("chapters"),
        this._chaptersTrack.mode = "hidden");
        const i = e.timecode
          , o = n ? n.timecode : t
          , s = window.VTTCue || window.TextTrackCue;
        try {
            r = new s(i,o,e.title)
        } catch (e_) {
            throw new lo("ChaptersNotSupported","Chapters are not supported in this browser.")
        }
        r.size = (o - i) / t,
        r.id = i,
        this._chaptersTrack.addCue(r)
    }
    ,
    n.addChapter = function(e, t) {
        const n = this.video.chapters
          , r = {
            timecode: e,
            title: t
        };
        n.push(r),
        n.sort(( (e, t) => e.timecode - t.timecode));
        const i = n[n.indexOf(r) + 1];
        this._createChapterCue(r, this.video.duration, i),
        this._updateChapterCues(this._chaptersTrack, this.video.duration)
    }
    ,
    n.removeChapter = function(e) {
        try {
            this._chaptersTrack.removeCue(e)
        } catch (e_) {
            throw new lo("ChaptersNotSupported","Chapters are not supported in this browser.")
        }
        const t = this.video.chapters.find((t => t.timecode === e.timecode));
        this.video.chapters.splice(t, 1),
        this._updateChapterCues(this._chaptersTrack, this.video.duration)
    }
    ,
    n._updateChapterCues = function(e, t) {
        for (let n = 0; n < e.cues.length; n++) {
            let r = e.cues[n]
              , i = e.cues[n + 1];
            const o = i ? i.startTime : t;
            r.endTime = o,
            r.size = (o - r.startTime) / t
        }
        this.fire(Hi.CHAPTER_CUES_UPDATED)
    }
    ,
    n.addChapters = function(e, t) {
        0 !== e.length && t && (e = e.filter((e => this._isValidChapter(e, t)))).sort(( (e, t) => e.timecode - t.timecode)).forEach(( (n, r) => this._createChapterCue(n, t, e[r + 1])))
    }
    ,
    n.addCuePoint = function(e, t={}) {
        if (this._cuePointTrack || (this._cuePointTrack = this._video.addTextTrack("metadata"),
        this._cuePointTrack.mode = "hidden",
        this._cuePointTrack.addEventListener("cuechange", (e => {
            Array.from(e.target.activeCues).forEach((e => {
                this.fire(Hi.CUE_POINT, fo.fromVTTCue(e))
            }
            ))
        }
        )),
        this._video.addEventListener(Ui.CAN_PLAY, (e => {
            this._cuePointTrack.mode = "hidden"
        }
        ))),
        e = parseFloat(e),
        isNaN(e))
            throw new TypeError("Time must be a number.");
        if (e < 0 || e >= this.duration)
            throw new TypeError("Time must be a positive number less than the duration of the video.");
        const n = new fo(e,t);
        return this._cuePointTrack.addCue(n.vttCue),
        n
    }
    ,
    n.removeCuePoint = function(e) {
        if (!e)
            throw new lo("InvalidCuePoint","The specified cue point is not valid.");
        return this._cuePointTrack.removeCue(e.vttCue),
        !0
    }
    ,
    n.removeAllCuePoints = function() {
        return this._cuePointTrack && this._cuePointTrack.length && Array.from(this._cuePointTrack.cues).forEach((e => {
            this._cuePointTrack.removeCue(e)
        }
        )),
        !0
    }
    ,
    n.requestPictureInPicture = function() {
        try {
            const e = this;
            return Po(function(t, n) {
                var r = function() {
                    if (e._video.readyState < 1)
                        return function(e) {
                            if (!void 0)
                                return e && e.then ? e.then(wo) : Promise.resolve()
                        }(e._initPreload())
                }();
                return r && r.then ? r.then(n) : n()
            }(0, (function() {
                switch (se.pictureInPictureSupportType) {
                case "pip-api":
                    return e._video.requestPictureInPicture();
                case "webkit-presentation-mode":
                    return e._video.webkitSetPresentationMode(Ao);
                default:
                    throw new Error("Picture-in-picture is not supported by this browser")
                }
            }
            )))
        } catch (e_) {
            return Promise.reject(e_)
        }
    }
    ,
    n._initPreload = function() {
        return this.preload = "auto",
        new Promise((e => {
            this.once(Ui.LOADED_METADATA, e)
        }
        ))
    }
    ,
    n.exitPictureInPicture = function() {
        try {
            const e = this;
            switch (se.pictureInPictureSupportType) {
            case "pip-api":
                return Po(document.exitPictureInPicture());
            case "webkit-presentation-mode":
                return Po(e._video.webkitSetPresentationMode(bo));
            default:
                throw new Error("Picture-in-picture is not supported by this browser")
            }
        } catch (e_) {
            return Promise.reject(e_)
        }
    }
    ,
    n.isInView = function() {
        var e, t;
        return null === (e = null == (t = this._playerInViewTracker) ? void 0 : t.isInView) || void 0 === e || e
    }
    ,
    n.onerror = function() {
        if (!this._video.error)
            return !1;
        switch (this._video.error.code) {
        case this._video.error.MEDIA_ERR_SRC_NOT_SUPPORTED:
            return this._fireVideoError("MediaSrcNotSupportedError", "The media was not suitable."),
            this._switchToNextFile(),
            !1;
        case this._video.error.MEDIA_ERR_DECODE:
            return -1 !== this._lastCurrentTime && se.iOS ? (this._video.load(),
            this.currentTime = this._lastCurrentTime,
            this._lastCurrentTime = -1,
            !1) : (this._fireVideoError("MediaDecodeError", "The media could not be decoded."),
            this._switchToNextFile(),
            !1);
        case this._video.error.MEDIA_ERR_NETWORK:
            return this._fireVideoError("MediaNetworkError", "A network error occurred while fetching the media."),
            !1;
        case this._video.error.MEDIA_ERR_ABORTED:
            return this._fireVideoError("MediaAbortedError", "The user agent aborted the fetching of the media."),
            !1;
        default:
            return this._fireVideoError(go, "An unknown error occurred."),
            !1
        }
    }
    ,
    n._fireVideoError = function(e, t) {
        this.fire(Ui.ERROR, new lo(e,t))
    }
    ,
    n.onended = function() {
        if (this._video.paused || this._video.pause(),
        this.currentTime < this._video.duration)
            return !1
    }
    ,
    n.onwaiting = function() {
        return !1
    }
    ,
    n.onwebkitbeginfullscreen = function() {
        this._inFullscreen = !0
    }
    ,
    n.onwebkitendfullscreen = function() {
        this._video.webkitPresentationMode === bo && !0 === this._video.controls && (this._video.controls = !1),
        this._inFullscreen = !1
    }
    ,
    n.onwebkitpresentationmodechanged = function() {
        this.fire(this.pictureInPictureActive ? Ui.ENTER_PICTURE_IN_PICTURE : Ui.LEAVE_PICTURE_IN_PICTURE)
    }
    ,
    n.shouldHandleVideoEvent = function(e) {
        return !0
    }
    ,
    n.handleVideoEvent = function(e) {
        e.target === this._video && !1 !== this.shouldHandleVideoEvent(e) && ("function" == typeof this[`on${e.type}`] && !1 === this[`on${e.type}`](e) || this.fire(e.type))
    }
    ,
    n.handleAudioEvent = function() {
        this.fire(Hi.AUDIO_TRACK_CHANGED)
    }
    ,
    n.swapVideo = function(e, t) {
        const n = e.paused;
        this.removeVideoEventListeners(e),
        this.removeAudioEventListeners(e),
        e.parentElement.replaceChild(t, e),
        e.pause(),
        this._playRequest && (this._playRequest.video = t),
        t.currentTime = e.currentTime,
        n || t.play(),
        this.addVideoEventListeners(t),
        this.addAudioEventListeners(t),
        this._video = t
    }
    ,
    n.onexternaldisplayactivated = function(e) {
        this._externalDisplayActivated || (this._video !== e.element && (this._originalVideo = this._video,
        this.swapVideo(this._video, e.element)),
        this._externalDisplayActivated = !0)
    }
    ,
    n.onexternaldisplaydeactivated = function(e) {
        this._externalDisplayActivated && (this._originalVideo && (this.swapVideo(e.element, this._originalVideo),
        this._originalVideo = null),
        this._externalDisplayActivated = !1)
    }
    ,
    n.setVideoSrc = function(e) {
        this._video.src = e
    }
    ,
    n.canSeekTo = function(e) {
        const t = this.duration;
        if (t && e > t && (e = t),
        this._video.seekable.length > 0)
            for (let n = 0, r = this._video.seekable.length; n < r; n++)
                if (this._video.seekable.start(n) <= e && this._video.seekable.end(n) >= e)
                    return !0;
        return !1
    }
    ,
    n.seekToTime = function(e) {
        return this.canSeekTo(e) ? (this._video.currentTime = e,
        Promise.resolve(this._video.currentTime)) : new Promise((t => {
            const n = () => {
                this.canSeekTo(e) && (Object.keys(Ui).forEach((e => {
                    const t = Ui[e];
                    this._video.removeEventListener(t, n)
                }
                )),
                this._video.currentTime = e,
                t(this._video.currentTime))
            }
            ;
            Object.keys(Ui).forEach((e => {
                const t = Ui[e];
                this._video.addEventListener(t, n)
            }
            ))
        }
        ))
    }
    ,
    n.takeSnapshot = function() {
        uo(this._video, this._element)
    }
    ,
    n.removeSnapshot = function() {
        co(this._element)
    }
    ,
    n.getTrackById = function(e) {
        if (this._textTracks && this._textTracks[e])
            return this._textTracks[e];
        if ("function" == typeof this._video.textTracks.getTrackById)
            return this._video.textTracks.getTrackById(e);
        const t = document.getElementById(e);
        return t ? t.track : null
    }
    ,
    n.initDrm = function() {
        const e = this._telecineVideo.drmHandler;
        e && e.init(this)
    }
    ,
    n.showExternalDisplayPicker = function(e) {
        if (!this._externalDisplays.length)
            throw new lo("ExternalDisplayUnavailable","No external displays are available.");
        if (!e)
            return void this._externalDisplays[0].showPicker();
        const t = this._externalDisplays.filter((t => t.constructor.displayName.replace("ExternalDisplay", "") === e))[0];
        if (!t)
            throw new lo("InvalidExternalDisplay","The specified external display is not available.");
        t.showPicker()
    }
    ,
    n.setCaptionsShouldDisplay = function(e) {}
    ,
    n.setCaptionsShouldLoad = function(e) {}
    ,
    n._pickFile = function() {
        if (this._files.length < 1)
            return null;
        const e = this._files.slice(0).sort(( (e, t) => e.priority - t.priority));
        return e[0]
    }
    ,
    n._updateCurrentFile = function() {
        const e = this._pickFile();
        e ? this.currentFile = e : this.fire(Hi.SCANNER_ERROR, {
            reason: "all files failed"
        })
    }
    ,
    n._isValidChapter = function(e, t) {
        return void 0 !== e.timecode && e.timecode >= 0 && e.timecode <= t && void 0 !== e.title
    }
    ,
    n._switchToNextFile = function() {
        const e = this._files.indexOf(this._currentFile);
        this._files.splice(e, 1),
        this._updateCurrentFile()
    }
    ,
    n._cleanUpInViewTracking = function() {
        var e;
        null == (e = this._playerInViewTracker) || e.cleanup()
    }
    ,
    n._resetInViewTracking = function() {
        this._cleanUpInViewTracking(),
        this._playerInViewTracker = he(this._element)
    }
    ,
    l(t, [{
        key: "audioTracks",
        get: function() {
            return this._video.audioTracks
        }
    }, {
        key: "chaptersTrack",
        get: function() {
            return this._chaptersTrack
        }
    }, {
        key: "manifest",
        get: function() {
            return this._manifest
        }
    }, {
        key: "manifestLoaded",
        get: function() {
            return !!this._manifest
        }
    }, {
        key: "buffered",
        get: function() {
            return vo.from(this._video.buffered)
        }
    }, {
        key: "cuePoints",
        get: function() {
            var e, t;
            return null != (e = this._cuePointTrack) && e.cues && "function" == typeof (null == (t = this._cuePointTrack) ? void 0 : t.cues[Symbol.iterator]) ? Array.from(this._cuePointTrack.cues).map((e => fo.fromVTTCue(e))) : []
        }
    }, {
        key: "currentFile",
        get: function() {
            return this._currentFile
        },
        set: function(e) {
            const n = !this._video.paused
              , r = this.currentTime
              , i = !this._currentFile || e.video.id !== this._currentFile.video.id;
            if (i || this.takeSnapshot(),
            this._currentFile = e,
            i && (this._video.preload = this._preload),
            this.constructor === t && this._video.readyState > 0 && (this._video.currentTime = 0),
            (se.iOS || se.android) && this._currentFile.video.title) {
                let e = this._currentFile.video.title;
                this._currentFile.video.subtitle && (e = `${e} ${this._currentFile.video.subtitle}`),
                this._video.setAttribute("title", e)
            } else
                this._video.removeAttribute("title");
            this.setVideoSrc(this._currentFile.src, i),
            this.fire(Hi.CURRENT_FILE_CHANGE, e),
            se.iOS && !i && this.play().catch(this._onPlayError.bind(this)),
            this.constructor !== t || i ? n && this.play().catch(this._onPlayError.bind(this)) : (this.seekToTime(r).then((e => (n && this.play().catch(this._onPlayError.bind(this)),
            e))).catch(( () => {}
            )),
            this.once(Ui.CAN_PLAY, ( () => this.removeSnapshot())),
            this.once(Ui.PLAYING, ( () => this.removeSnapshot())))
        }
    }, {
        key: "currentTime",
        get: function() {
            return this._video.currentTime
        },
        set: function(e) {
            this.seekToTime(e)
        }
    }, {
        key: "duration",
        get: function() {
            return this._video.duration
        }
    }, {
        key: "ended",
        get: function() {
            return this._video.ended
        }
    }, {
        key: "externalDisplayAvailable",
        get: function() {
            return this._externalDisplays.some((e => e.available))
        }
    }, {
        key: "externalDisplayActive",
        get: function() {
            return this._externalDisplays.some((e => e.active))
        }
    }, {
        key: "loop",
        get: function() {
            return this._video.loop
        },
        set: function(e) {
            this._video.loop = e
        }
    }, {
        key: "isLowerProfileAvailable",
        get: function() {
            return null
        }
    }, {
        key: "muted",
        get: function() {
            return this._video.muted
        },
        set: function(e) {
            this._video.muted = e
        }
    }, {
        key: "playsinline",
        get: function() {
            return this._video.playsinline
        },
        set: function(e) {
            this._video.playsinline = e,
            e ? this._video.setAttribute("playsinline", "") : this._video.removeAttribute("playsinline")
        }
    }, {
        key: "paused",
        get: function() {
            return this._video.paused
        }
    }, {
        key: "defaultPlaybackRate",
        get: function() {
            return this._video.defaultPlaybackRate
        },
        set: function(e) {
            this._video.defaultPlaybackRate = e
        }
    }, {
        key: "playbackRate",
        get: function() {
            return this._video.playbackRate
        },
        set: function(e) {
            this._video.playbackRate = e
        }
    }, {
        key: "played",
        get: function() {
            return this._video.played
        }
    }, {
        key: "seekable",
        get: function() {
            return this._video.seekable
        }
    }, {
        key: "seeking",
        get: function() {
            return this._video.seeking
        }
    }, {
        key: "preload",
        get: function() {
            return this._preload
        },
        set: function(e) {
            this._video.preload = e,
            this._preload = e
        }
    }, {
        key: "autoPictureInPicture",
        get: function() {
            return this._video.autoPictureInPicture
        },
        set: function(e) {
            this._video.autoPictureInPicture = e
        }
    }, {
        key: "disablePictureInPicture",
        get: function() {
            return this._video.disablePictureInPicture
        },
        set: function(e) {
            this._video.disablePictureInPicture = e
        }
    }, {
        key: "pictureInPictureActive",
        get: function() {
            return this._video.webkitPresentationMode === Ao || !!document.pictureInPictureElement
        }
    }, {
        key: "isPlayRequestActive",
        get: function() {
            var e, t;
            return null !== (e = null == (t = this._playRequest) ? void 0 : t.active) && void 0 !== e && e
        }
    }, {
        key: "pictureInPictureEnabled",
        get: function() {
            if (this.disablePictureInPicture)
                return !1;
            switch (se.pictureInPictureSupportType) {
            case "pip-api":
                return document.pictureInPictureEnabled;
            case "webkit-presentation-mode":
                return !0;
            default:
                return !1
            }
        }
    }, {
        key: "video",
        get: function() {
            return this._telecineVideo
        },
        set: function(e) {
            if (this.reactivate(),
            this._telecineVideo !== e) {
                if (this._telecineVideo && (this._telecineVideo.off(Hi.FILE_SRC_UPDATE),
                this._telecineVideo.off("texttracksrcupdate")),
                this.removeAllCuePoints(),
                this._telecineVideo = e,
                this._files = e.files.filter((e => -1 !== this.constructor.supportedVideoTypes.indexOf(e.mime))),
                this._telecineVideo.on(Hi.FILE_SRC_UPDATE, (e => {
                    e === this._currentFile && this._updateCurrentFile()
                }
                )),
                this._telecineVideo.on("texttracksrcupdate", (e => {
                    this.video.currentScanner && this.video.currentScanner.setSrcForTrack(e, e.src)
                }
                )),
                this._options.externalDisplays && this._options.externalDisplays.length) {
                    this._externalDisplays = [];
                    let t = this.constructor.supportedExternalDisplays;
                    Array.isArray(t) || (t = []);
                    const n = t.map((e => e.displayName));
                    this._options.externalDisplays.filter((e => e.supported && -1 !== n.indexOf(e.displayName))).forEach((t => {
                        const n = new t(e)
                          , r = t.displayName.replace("ExternalDisplay", "");
                        n.on(Ui.LOADED_METADATA, (e => this.fire(Ui.LOADED_METADATA, e))),
                        n.on("available", ( () => this.fire(Vi.AVAILABLE, {
                            type: r
                        }))),
                        n.on("unavailable", ( () => this.fire(Vi.UNAVAILABLE, {
                            type: r
                        }))),
                        n.on("activated", ( () => {
                            "function" == typeof this.onexternaldisplayactivated && this.onexternaldisplayactivated(n),
                            this.fire(Vi.ACTIVATED, {
                                type: r
                            })
                        }
                        )),
                        n.on("deactivated", ( () => {
                            "function" == typeof this.onexternaldisplaydeactivated && this.onexternaldisplaydeactivated(n),
                            this.fire(Vi.DEACTIVATED, {
                                type: r
                            })
                        }
                        )),
                        this._externalDisplays.push(n)
                    }
                    ))
                }
                this._updateCurrentFile(),
                se.iOS && this._externalDisplays.forEach((e => {
                    "AirPlay" === e.constructor.displayName && (e.element = this._video)
                }
                )),
                this.initDrm()
            }
        }
    }, {
        key: "videoElement",
        get: function() {
            return this._video
        }
    }, {
        key: "videoWidth",
        get: function() {
            return this._video.videoWidth
        }
    }, {
        key: "videoHeight",
        get: function() {
            return this._video.videoHeight
        }
    }, {
        key: "volume",
        get: function() {
            return U(this._video.volume)
        },
        set: function(e) {
            this._video.volume = x(e)
        }
    }, {
        key: "readyState",
        get: function() {
            return this._video.readyState
        }
    }], [{
        key: "displayName",
        get: function() {
            return "HTMLScanner"
        }
    }, {
        key: "supportsMse",
        get: function() {
            return !1
        }
    }, {
        key: "supportsLive",
        get: function() {
            return !1
        }
    }, {
        key: "supportedVideoTypes",
        get: function() {
            const e = [];
            if ("function" != typeof Io.canPlayType)
                return e;
            for (const t in ko) {
                const n = ko[t];
                se.android && t === Mi.hls || (se.android && !se.mobileAndroid && t === Mi.h264 && se.android instanceof String ? parseInt(se.android.split(".")[0], 10) > 3 && e.push(t) : Io.canPlayType(n).replace(/^no$/, "") && e.push(t))
            }
            return e
        }
    }, {
        key: "supportedAudioTypes",
        get: function() {
            return []
        }
    }, {
        key: "supportedExternalDisplays",
        get: function() {
            return [$i]
        }
    }, {
        key: "supportsVideoElementAudioTracks",
        get: function() {
            return void 0 !== Io.audioTracks && this.supportedVideoTypes.includes(Mi.hls)
        }
    }])
}(Pn);
function Co(e, t=[]) {
    if (0 === e.length)
        return 0;
    let n = 0
      , r = 0;
    for (let i = 0; i < e.length; i++) {
        const o = t[i] || 1;
        r += o,
        n += e[i] * o
    }
    return n / r
}
function No(e) {
    const t = T(e).sort(( (e, t) => e - t))
      , n = Math.floor(t.length / 2);
    return t.length % 2 ? t[n] : (t[n - 1] + t[n]) / 2
}
let Mo = function(e) {
    function t() {
        return e.apply(this, arguments) || this
    }
    return _(t, e),
    t
}(A(Error));
function xo(e, t, n) {
    return n ? t ? t(e) : e : (e && e.then || (e = Promise.resolve(e)),
    t ? e.then(t) : e)
}
const Uo = Fo((function(e, t) {
    const n = this;
    return function(e, t) {
        var i = function() {
            if (!o(zo, n))
                return xo(r(is, n, gs).call(n), (function(e) {
                    a(zo, n, new e({
                        keepOriginalTimestamps: !0
                    }))
                }
                ))
        }();
        return i && i.then ? i.then(t) : t()
    }(0, (function() {
        return new Promise((r => {
            o(zo, n).on("data", (t => {
                o(zo, n).off("data");
                let i = new Uint8Array(t.initSegment.byteLength + t.data.byteLength);
                i.set(t.initSegment, 0),
                i.set(t.data, t.initSegment.byteLength),
                r(e.data.isInitSegmentRequest ? t.initSegment : i)
            }
            )),
            o(zo, n).push(new Uint8Array(t)),
            o(zo, n).flush()
        }
        ))
    }
    ))
}
));
function Fo(e) {
    return function() {
        for (var t = [], n = 0; n < arguments.length; n++)
            t[n] = arguments[n];
        try {
            return Promise.resolve(e.apply(this, t))
        } catch (e_) {
            return Promise.reject(e_)
        }
    }
}
const Vo = Fo((function() {
    const e = this;
    return function() {
        var t = function() {
            if (o(Qo, e))
                return function(e) {
                    if (!void 0)
                        return e && e.then ? e.then(jo) : Promise.resolve()
                }(o(Qo, e))
        }();
        if (t && t.then)
            return t.then(jo)
    }()
}
));
function jo() {}
var Ho = new WeakMap
  , Bo = new WeakMap
  , Xo = new WeakMap
  , Wo = new WeakMap
  , qo = new WeakMap
  , Go = new WeakMap
  , Ko = new WeakMap
  , Yo = new WeakMap
  , $o = new WeakMap
  , zo = new WeakMap
  , Qo = new WeakMap
  , Jo = new WeakMap
  , Zo = new WeakMap
  , es = new WeakMap
  , ts = new WeakMap
  , ns = new WeakMap
  , rs = new WeakMap
  , is = new WeakSet;
let os = function(e) {
    function t(t={}) {
        var n;
        u(n = e.call(this) || this, is),
        s(n, Ho, void 0),
        s(n, Bo, void 0),
        s(n, Xo, 100),
        s(n, Wo, void 0),
        s(n, qo, void 0),
        s(n, Go, void 0),
        s(n, Ko, new Set),
        s(n, Yo, void 0),
        s(n, $o, !1),
        s(n, zo, void 0),
        s(n, Qo, void 0),
        s(n, Jo, !1),
        s(n, Zo, []),
        s(n, es, []),
        s(n, ts, []),
        s(n, ns, []),
        s(n, rs, []),
        a(Ho, n, F("Fetcher", "color: #586e75"));
        const {parallel: i=1, retryAbortErrors: o=!0, retryCount: c=3, timeout: l=0} = t;
        return a(Bo, n, i),
        a(Wo, n, o),
        a(qo, n, c),
        a(Go, n, l),
        r(is, n, as).call(n),
        n
    }
    _(t, e);
    var n = t.prototype;
    return n.getPercentileSpeed = function(e=5, t=.8) {
        return function(e, t) {
            if (0 === e.length)
                return 0;
            const n = T(e).sort(( (e, t) => e - t));
            if (t <= 0)
                return n[0];
            if (t >= 1)
                return n[n.length - 1];
            const r = n.length * t
              , i = Math.floor(r)
              , o = i + 1
              , s = r % 1;
            return o >= n.length ? n[i] : n[i] * (1 - s) + n[o] * s
        }(o(rs, this).slice(-e), t)
    }
    ,
    n.getAverageSpeed = function(e=5, t=[]) {
        return Co(o(rs, this).slice(-e), t)
    }
    ,
    n.getHarmonicAverageSpeed = function(e=5) {
        return function(e) {
            if (0 === e.length)
                return 0;
            let t = 0;
            for (let n = 0; n < e.length; n++)
                t += 1 / e[n];
            return e.length / t
        }(o(rs, this).slice(-e))
    }
    ,
    n.getMedianSpeed = function(e=5) {
        return No(o(rs, this).slice(-e))
    }
    ,
    n.getResponseSpeeds = function() {
        return o(rs, this)
    }
    ,
    n.getProgressSpeeds = function() {
        return o(ns, this)
    }
    ,
    n.getFailedSegments = function() {
        return o(es, this)
    }
    ,
    n.getSuccessfulSegments = function() {
        return o(ts, this)
    }
    ,
    n.resetResponseSpeeds = function() {
        o(rs, this).length = 0
    }
    ,
    n.add = function(e) {
        return new Promise(( (t, n) => {
            const i = r(is, this, ls).call(this, e, t, n);
            r(is, this, us).call(this, i),
            o($o, this) && !o(Jo, this) && r(is, this, cs).call(this)
        }
        ))
    }
    ,
    n.abort = function(e=null) {
        o(Zo, this).filter((t => !e || e === t.stream)).forEach((e => {
            e.reject(new Mo("Stream manually aborted")),
            this.fire("downloadabort", e.identifier)
        }
        )),
        a(Zo, this, o(Zo, this).filter((t => e && e !== t.stream))),
        o(Ko, this).forEach((t => {
            e && e !== t.stream || t.request.abort()
        }
        ))
    }
    ,
    n.start = function() {
        o($o, this) || (a($o, this, !0),
        r(is, this, cs).call(this))
    }
    ,
    n.stop = function() {
        a($o, this, !1)
    }
    ,
    n.saveResponseSpeeds = function(e, t, n) {
        if (!e.includeWithBandwidthChecks)
            return;
        const i = r(is, this, ps).call(this, e, t, n)
          , s = n < 15e4 && se.navigatorConnectionDownlink ? Math.max(ke(), i) : i;
        o(rs, this).push(s),
        o(rs, this).length > 100 && o(rs, this).shift()
    }
    ,
    l(t, [{
        key: "pendingFetches",
        get: function() {
            const e = [];
            return o(Ko, this).forEach((t => {
                const n = o(Yo, this).get(t);
                n && (n.elapsedTime = ve() - t.data.requestSendTime,
                e.push(n))
            }
            )),
            e
        }
    }])
}(Pn);
function ss(e) {
    let t = 0;
    for (; t < o(Zo, this).length && !(o(Zo, this)[t].priority > e.priority); t++)
        ;
    o(Zo, this).splice(t, 0, e)
}
function as() {
    if (a(Yo, this, new WeakMap),
    window.addEventListener("online", ( () => {
        this.start(),
        o(Qo, this) && (o(Qo, this).resolve(),
        a(Qo, this, null))
    }
    )),
    window.addEventListener("offline", ( () => {
        this.stop(),
        this.abort(),
        a(Qo, this, fe())
    }
    )),
    se.navigatorConnectionDownlink) {
        const e = ke();
        o(rs, this).push(e)
    }
}
function us(e) {
    e.hasOwnProperty("priority") ? r(is, this, ss).call(this, e) : o(Zo, this).push(e)
}
function cs() {
    if (!o($o, this))
        return;
    a(Jo, this, !0);
    const e = o(Bo, this) - o(Ko, this).size;
    for (let t = 0; t < e; t++)
        r(is, this, hs).call(this)
}
function ls(e, t, n) {
    let r = e;
    return "object" == typeof e && e.id && (r = e.id),
    Object.assign({}, e, {
        identifier: r,
        resolve: t,
        reject: n
    })
}
function ds() {
    0 !== o(Ko, this).size || 0 !== o(Zo, this).length ? o(Ko, this).size < o(Bo, this) && r(is, this, cs).call(this) : a(Jo, this, !1)
}
function hs() {
    if (0 === o(Zo, this).length)
        return void a(Jo, this, !1);
    const t = o(Zo, this).shift()
      , {url: n, byteRange: i, isInitSegmentRequest: s, identifier: u, stream: c, timeout: l} = t
      , d = {
        stream: c,
        data: {
            url: n,
            isInitSegmentRequest: s,
            requestSendTime: ve(),
            uuid: Ie()
        }
    };
    let h = o(Go, this);
    "number" == typeof l && l >= 0 && (h = l);
    const f = {
        url: n,
        type: e.SEGMENT,
        responseType: ot.ARRAY_BUFFER,
        retry: o(qo, this),
        hooks: {
            beforeRetry: [r(is, this, Vo).bind(this)]
        },
        onDownloadProgress: r(is, this, fs).call(this, u, d),
        headers: i && {
            Range: `bytes=${i}`
        },
        retryAbortErrors: o(Wo, this),
        timeout: h
    };
    this.fire("downloadstart", u),
    d.request = Qe(f).then(r(is, this, _s).call(this, d, t)).catch(r(is, this, ms).call(this, d, t)),
    o(Ko, this).add(d)
}
function fs(e, t) {
    let n = 0
      , r = 0
      , i = ve();
    return s => {
        if (s.lengthComputable) {
            const a = 8 * (s.loaded - r)
              , u = ve()
              , c = u - i
              , l = {
                startTime: i,
                length: c,
                bitrate: a / (c / 1e3),
                index: n
            };
            n > 0 && (o(ns, this).length >= o(Xo, this) && o(ns, this).shift(),
            o(ns, this).push(l)),
            i = u,
            r = s.loaded,
            n += 1,
            o(Yo, this).set(t, {
                bytesTotal: s.total,
                bytesLoaded: s.loaded,
                percent: s.loaded / s.total,
                identifier: e
            }),
            this.fire("progress", e)
        }
    }
}
function _s(e, t) {
    const n = this
      , i = ve()
      , {identifier: s, resolve: a} = t;
    return Fo((function(u) {
        let c = ve() - i;
        return xo(u.arrayBuffer(), (function(i) {
            return Object.prototype.hasOwnProperty.call(u, "perfTimings") && Object.prototype.hasOwnProperty.call(u.perfTimings, "responseStart") && (t.perfTimings = u.perfTimings),
            e.data.duration = ve() - e.data.requestSendTime,
            o(Ko, n).delete(e),
            o(Yo, n).delete(e),
            n.saveResponseSpeeds(t, c, i.byteLength),
            n.fire("downloadend", s, {
                request: e,
                response: u
            }),
            o(ts, n).push({
                url: e.data.url,
                status: 200,
                duration: e.data.duration
            }),
            xo(r(is, n, vs).call(n, e, i), (function(e) {
                a(i = e),
                r(is, n, ds).call(n)
            }
            ))
        }
        ))
    }
    ))
}
function ps(e, t, n) {
    const r = 2e5
      , i = t / 1e3
      , o = e.perfTimings;
    let s = n / i;
    const a = o && n <= 16e3;
    if (e.excludeConnectTime && n > 16e3 && n <= r) {
        const e = (50 * Math.max(0, 1 - n / r) + 150) / 1e3;
        s = n / Math.max(.1, i - e)
    } else if (a) {
        const e = o.fetchStart || o.workerStart || o.requestStart || 0;
        s = n / (i - Math.max(0, o.responseStart - e) / 1e3)
    }
    return 8 * s
}
function vs(e, t) {
    return e.data.url && e.data.url.split("?")[0].endsWith(".ts") ? r(is, this, Uo).call(this, e, t) : Promise.resolve(new Uint8Array(t))
}
function ms(e, t) {
    const {identifier: n, reject: i, size: s} = t;
    return t => {
        const a = ve() - e.data.requestSendTime;
        if (e.data.duration = a,
        t instanceof Pe)
            o(es, this).push({
                url: e.data.url,
                status: "abort",
                duration: a
            }),
            this.fire("downloadabort", n);
        else if (t instanceof De) {
            const r = t.response.status;
            o(es, this).push({
                url: e.data.url,
                status: r,
                duration: a
            }),
            this.fire("downloaderror", n, r)
        } else if (t instanceof Oe) {
            if (o(es, this).push({
                url: e.data.url,
                status: "timeout",
                duration: a
            }),
            "number" == typeof s && s > 0 && t.timeoutMs > 0) {
                let e = 8 * s / (t.timeoutMs / 1e3);
                e *= .5,
                o(Ho, this).call(this, "Adding degraded speed of", e, "after timeout of", t.timeoutMs, "ms"),
                o(rs, this).push(e)
            }
            this.fire("downloadtimeout", n, {
                timeoutMs: t.timeoutMs
            })
        }
        o(Yo, this).delete(e),
        o(Ko, this).delete(e),
        i(t),
        r(is, this, ds).call(this)
    }
}
function gs() {
    return import("./mux-mp4.module.js").then(( ({default: e}) => e))
}
var Es = new WeakMap
  , ys = new WeakMap
  , Ts = new WeakMap
  , Ss = new WeakMap
  , bs = new WeakMap
  , As = new WeakMap
  , ws = new WeakMap
  , Is = new WeakMap
  , ks = new WeakMap
  , Rs = new WeakMap
  , Ps = new WeakMap
  , Ds = new WeakMap
  , Ls = new WeakMap
  , Os = new WeakMap
  , Cs = new WeakMap
  , Ns = new WeakMap
  , Ms = new WeakMap
  , xs = new WeakMap
  , Us = new WeakMap
  , Fs = new WeakMap
  , Vs = new WeakMap
  , js = new WeakMap
  , Hs = new WeakMap
  , Bs = new WeakSet;
let Xs = function(e) {
    function t(t, n) {
        var i;
        return u(i = e.call(this) || this, Bs),
        s(i, Es, void 0),
        s(i, ys, void 0),
        s(i, Ts, void 0),
        s(i, Ss, void 0),
        s(i, bs, void 0),
        s(i, As, void 0),
        s(i, ws, -1),
        s(i, Is, !1),
        s(i, ks, !1),
        s(i, Rs, {}),
        s(i, Ps, void 0),
        s(i, Ds, !0),
        s(i, Ls, null),
        s(i, Os, !0),
        s(i, Cs, !1),
        s(i, Ns, !1),
        s(i, Ms, void 0),
        s(i, xs, null),
        s(i, Us, void 0),
        s(i, Fs, null),
        s(i, Vs, []),
        s(i, js, void 0),
        s(i, Hs, []),
        a(As, i, F("Buffer", "color: #586e75")),
        a(bs, i, n),
        a(Us, i, t),
        a(Es, i, r(Bs, i, qs).bind(i)),
        a(ys, i, r(Bs, i, zs).bind(i)),
        a(Ts, i, r(Bs, i, $s).bind(i)),
        a(Ss, i, r(Bs, i, ea).bind(i)),
        o(Us, i).on("durationset", o(Es, i)),
        i
    }
    _(t, e);
    var n = t.prototype;
    return n.addStream = function(e) {
        e.on("segmentadd", o(Ss, this));
        const t = o(Vs, this).push(e) - 1;
        e.index = t,
        -1 === o(ws, this) && (r(Bs, this, Ys).call(this, t),
        a(Cs, this, !0))
    }
    ,
    n.getBufferState = function() {
        return o(Rs, this)
    }
    ,
    n.setBufferState = function(e) {
        a(Rs, this, e)
    }
    ,
    n.streamIndexAtTime = function(e) {
        if (o(Rs, this)[void 0])
            return this.activeStreamIndex;
        const t = r(Bs, this, Ws).call(this, e) - 1
          , n = o(Rs, this)[t];
        return (null == n ? void 0 : n.stream) || -1
    }
    ,
    n.switchTo = function(e, t=!0, n={}) {
        let i;
        i = "number" == typeof e ? e : e.index;
        let s = o(ws, this) !== i;
        const u = s;
        if (!s && o(Cs, this) && (s = !0),
        s) {
            a(Cs, this, !1);
            const e = o(ws, this)
              , n = o(Vs, this)[e];
            this.fire("streamchangestart", e, i),
            n && u && t && n.abort(),
            a(js, this, i),
            r(Bs, this, Ys).call(this, i)
        }
        return r(Bs, this, ea).call(this),
        new Promise((e => {
            s ? a(xs, this, ( () => {
                o(js, this) === i && (a(xs, this, null),
                e(),
                this.fire("streamchange", i, n))
            }
            )) : e()
        }
        ))
    }
    ,
    n.isTimeInBuffer = function(e) {
        if (!o(Fs, this))
            return o(As, this).warn("SourceBuffer is not set."),
            !1;
        for (let t = 0; t < o(Fs, this).buffered.length; t++) {
            const n = o(Fs, this).buffered.start(t)
              , r = o(Fs, this).buffered.end(t);
            if (n <= e && r >= e)
                return !0
        }
        return !1
    }
    ,
    n.hasAppendedFinalSegment = function() {
        return void 0 !== o(Ps, this) && this.isTimeInBuffer(o(Ps, this))
    }
    ,
    n.clear = function() {
        o(Vs, this).forEach((e => e.clear()))
    }
    ,
    n.remove = function(e, t=o(Us, this).mediaSource.duration) {
        return new Promise((n => {
            o(Hs, this).push([e, t, n]),
            r(Bs, this, ea).call(this)
        }
        ))
    }
    ,
    n.removeEventListeners = function() {
        o(Fs, this) && (o(Fs, this).removeEventListener("updateend", o(Ts, this)),
        r(Bs, this, Ks).call(this, o(Fs, this)) && o(Fs, this).removeEventListener("bufferedchange", o(ys, this)))
    }
    ,
    n.removeSorcerer = function() {
        o(Us, this).off("durationset", o(Es, this)),
        a(Us, this, null)
    }
    ,
    l(t, [{
        key: "activeStream",
        get: function() {
            return o(Vs, this)[o(ws, this)] || null
        }
    }, {
        key: "activeStreamIndex",
        get: function() {
            return o(ws, this)
        }
    }, {
        key: "endTime",
        get: function() {
            if (!o(Fs, this))
                return void o(As, this).warn("SourceBuffer is not set.");
            const e = o(Fs, this).buffered;
            return e.length > 0 ? e.end(e.length - 1) : void 0
        }
    }, {
        key: "sourceBuffer",
        get: function() {
            return o(Fs, this)
        },
        set: function(e) {
            a(Fs, this, e),
            r(Bs, this, Gs).call(this),
            this.fire("sourcebufferattach")
        }
    }, {
        key: "streams",
        get: function() {
            return o(Vs, this)
        }
    }])
}(Pn);
function Ws(e) {
    let t = Math.floor(e / 6);
    return e > 6 && e % 6 >= 2 ? t += 1 : e < 8 && (t = 1),
    t
}
function qs() {
    const e = o(Us, this).mediaSource.duration
      , t = r(Bs, this, Ws).call(this, e);
    for (let n = 0; n < t; n++)
        o(Rs, this)[n] = {
            segment: n,
            stream: null,
            type: o(bs, this)
        }
}
function Gs() {
    o(Fs, this) ? (o(Fs, this).addEventListener("updateend", o(Ts, this)),
    r(Bs, this, Ks).call(this, o(Fs, this)) && o(Fs, this).addEventListener("bufferedchange", o(ys, this))) : o(As, this).warn("SourceBuffer is not set.")
}
function Ks(e) {
    return "undefined" != typeof ManagedSourceBuffer && e instanceof ManagedSourceBuffer
}
function Ys(e) {
    a(Os, this, !0),
    a(ws, this, e),
    o(Us, this).setStreamIndex(e)
}
function $s() {
    r(Bs, this, Js).call(this),
    r(Bs, this, Zs).call(this),
    r(Bs, this, ea).call(this)
}
function zs(e) {
    var t;
    (null == (t = e.removedRanges) ? void 0 : t.length) > 0 && o(As, this).call(this, "Browser removed %s buffer:", o(bs, this), (e => {
        const t = [];
        for (let n = 0; n < e.length; n++)
            t.push(`${e.start(n)}-${e.end(n)}`);
        return t.join(", ")
    }
    )(e.removedRanges))
}
function Qs() {
    if (o(Fs, this))
        try {
            const e = o(Fs, this).buffered
              , t = o(Us, this)._video.buffered;
            if (e.length && t.length) {
                const n = e.start(0)
                  , r = t.start(0);
                n < r && o(Us, this).removeBuffer(0, r)
            }
        } catch (e) {
            o(As, this).error("Error failed to handle mismatch between video and sourceBuffer.")
        }
    else
        o(As, this).warn("SourceBuffer is not set.")
}
function Js() {
    if (o(ks, this) && this.endTime)
        return a(ks, this, !1),
        a(Ps, this, this.endTime),
        o(Us, this).checkEndOfStream(),
        void r(Bs, this, Qs).call(this);
    this.activeStream && !this.activeStream.hasNextSegment() && void 0 !== o(Ps, this) && o(Ps, this) > 0 && "open" === o(Us, this).readyState && o(Us, this).checkEndOfStream()
}
function Zs() {
    o(Ls, this) && (this.fire("appendbufferend", o(Ls, this)),
    a(Ls, this, null),
    o(xs, this) && o(xs, this).call(this))
}
function ea() {
    if (!o(Fs, this))
        return o(As, this).log("SourceBuffer is not set. Waiting for sourcebufferattach event."),
        void this.on("sourcebufferattach", o(Ss, this));
    this.activeStream && "closed" !== o(Us, this).readyState && (o(Fs, this).updating || (o(Hs, this).length ? r(Bs, this, ta).call(this) : o(Ns, this) || o(Is, this) || (o(Os, this) ? r(Bs, this, na).call(this) : r(Bs, this, ra).call(this))))
}
function ta() {
    const e = o(Fs, this)
      , t = o(Hs, this).shift();
    if (!t || !e)
        return void o(As, this).warn("No entries to remove or sourceBuffer is not set.");
    const [n,i,s] = t
      , u = () => {
        e.removeEventListener("updateend", u),
        s(),
        void 0 !== o(Ms, this) && clearTimeout(o(Ms, this)),
        a(Ms, this, setTimeout(( () => {
            a(Ns, this, !1),
            r(Bs, this, ea).call(this)
        }
        ), 5e3))
    }
    ;
    e.addEventListener("updateend", u),
    e.remove(n, i)
}
function na() {
    a(Os, this, !1),
    a(Is, this, !0),
    this.activeStream ? this.activeStream.getInitSegment().then((e => (a(Ls, this, null),
    o(Fs, this) && e && o(Fs, this).appendBuffer(e),
    a(Is, this, !1),
    e))).catch((e => {
        o(As, this).error("Error appending init segment to the buffer:", e),
        a(Os, this, !0),
        a(Is, this, !1)
    }
    )) : o(As, this).error("No active stream to append init segment.")
}
function ra() {
    if (!this.activeStream || !o(Fs, this))
        return void o(As, this).error("No active stream or sourceBuffer to append segment.");
    const e = this.activeStream.getNextSegment();
    if (!e)
        return;
    const t = this.activeStream.getIdForSegment(e);
    this.activeStream.isFinal(e) && a(ks, this, !0),
    a(Ls, this, t),
    this.fire("appendbufferstart", t);
    try {
        o(Fs, this).appendBuffer(e),
        o(Rs, this)[t.segment] = t,
        o(Ds, this) && (a(Ds, this, !1),
        this.fire("initialbufferstart"))
    } catch (n) {
        if ("QuotaExceededError" === n.name) {
            a(Ns, this, !0),
            this.fire("quotaexceedederror", o(Fs, this).buffered),
            o(As, this).error("Error QuotaExceededError.");
            const t = 6;
            if (o(Us, this)._video.currentTime > t) {
                const e = 0
                  , n = o(Us, this)._video.currentTime - t;
                o(As, this).call(this, `Removing buffer from ${e} to ${n}…`),
                o(Us, this).removeBuffer(e, n)
            }
            this.activeStream.dequeueSegment(e)
        }
    }
}
function ia() {}
var oa = new WeakMap
  , sa = new WeakMap
  , aa = new WeakMap
  , ua = new WeakMap
  , ca = new WeakMap
  , la = new WeakMap
  , da = new WeakMap;
let ha = function(e) {
    function t(t, n="", r=new os) {
        var i;
        return h(i = e.call(this) || this, "codec", void 0),
        h(i, "index", NaN),
        s(i, oa, void 0),
        s(i, sa, new WeakMap),
        s(i, aa, void 0),
        s(i, ua, void 0),
        s(i, ca, !0),
        s(i, la, []),
        s(i, da, {}),
        a(oa, i, F("Stream", "color: #586e75")),
        a(ua, i, t),
        i.codec = n,
        a(aa, i, r),
        o(aa, i).start(),
        i
    }
    _(t, e),
    t.isValidSegmentUrl = function(e) {
        return "string" == typeof e || "object" == typeof e && "url"in e && "byteRange"in e && "string" == typeof e.url && "string" == typeof e.byteRange
    }
    ;
    var n = t.prototype;
    return n.getIdForSegment = function(e) {
        return t.isValidSegmentUrl(e) ? o(da, this)[e] : o(sa, this).get(e).id
    }
    ,
    n.getSegmentUrl = function(e) {
        return "object" == typeof e && "url"in e ? e.url : e
    }
    ,
    n.getSegmentByteRange = function(e) {
        return "object" == typeof e && "byteRange"in e ? e.byteRange : void 0
    }
    ,
    n.isFinal = function(e) {
        return o(sa, this).get(e).final
    }
    ,
    n.addSegment = function(e, {identifier: n=null, isFinalSegment: r=!1, loadOnly: i=!1, priority: s=0, includeWithBandwidthChecks: a=!0, excludeConnectTime: u=!1, timeout: c=null, size: l=null}={}) {
        if (o(ca, this) && this.getInitSegment(),
        t.isValidSegmentUrl(e)) {
            o(da, this)[e] = n || e;
            const t = this.getIdForSegment(e);
            return this.fire("queued", t),
            o(aa, this).add({
                byteRange: this.getSegmentByteRange(e),
                excludeConnectTime: u,
                id: t,
                includeWithBandwidthChecks: a,
                isInitSegmentRequest: !1,
                priority: s,
                size: l,
                stream: this,
                timeout: c,
                url: this.getSegmentUrl(e)
            }).then((s => {
                o(sa, this).set(s, {
                    id: n || e,
                    final: r
                }),
                o(la, this).push(s),
                this.fire("bufferqueueadd", t),
                i || this.fire("segmentadd")
            }
            ))
        }
        return o(sa, this).set(e, {
            id: n,
            final: r
        }),
        o(la, this).push(e),
        this.fire("bufferqueueadd", n),
        Promise.resolve()
    }
    ,
    n.clear = function() {
        a(la, this, [])
    }
    ,
    n.abort = function() {
        try {
            const e = this;
            return function(e) {
                return e && e.then || (e = Promise.resolve(e)),
                e
            }(function(t, n) {
                var r = function() {
                    if (o(ca, e))
                        return function(e) {
                            if (e && e.then)
                                return e.then(ia)
                        }(function(e, t) {
                            try {
                                var n = e()
                            } catch (e_) {
                                return t(e_)
                            }
                            return n && n.then ? n.then(void 0, t) : n
                        }((function() {
                            return function(e) {
                                if (!void 0)
                                    return e && e.then ? e.then(ia) : Promise.resolve()
                            }(e.getInitSegment())
                        }
                        ), (function(t) {
                            o(oa, e).error("Error getting init segment:", t)
                        }
                        )))
                }();
                return r && r.then ? r.then(n) : n()
            }(0, (function() {
                o(aa, e).abort(e)
            }
            )))
        } catch (e_) {
            return Promise.reject(e_)
        }
    }
    ,
    n.hasNextSegment = function() {
        return o(la, this).length > 0
    }
    ,
    n.getNextSegment = function() {
        return o(la, this).shift()
    }
    ,
    n.dequeueSegment = function(e) {
        o(la, this).unshift(e)
    }
    ,
    n.getInitSegment = function() {
        const e = this.getSegmentUrl(o(ua, this));
        return e ? (a(ca, this, !1),
        t.isValidSegmentUrl(e) ? o(aa, this).add({
            byteRange: this.getSegmentByteRange(o(ua, this)),
            id: null,
            isInitSegmentRequest: !0,
            priority: 0,
            stream: this,
            url: e
        }).then((e => (a(ua, this, e),
        o(ua, this)))) : Promise.resolve(o(ua, this))) : Promise.resolve(null)
    }
    ,
    l(t, [{
        key: "pendingFetches",
        get: function() {
            return o(aa, this).pendingFetches
        }
    }])
}(Pn);
var fa = new WeakMap
  , _a = new WeakMap
  , pa = new WeakMap
  , va = new WeakMap
  , ma = new WeakMap
  , ga = new WeakMap
  , Ea = new WeakMap
  , ya = new WeakMap
  , Ta = new WeakMap
  , Sa = new WeakMap
  , ba = new WeakMap
  , Aa = new WeakSet;
let wa = function() {
    function e(e, t=-1) {
        u(this, Aa),
        h(this, "streamIndex", void 0),
        s(this, fa, void 0),
        s(this, _a, void 0),
        s(this, pa, void 0),
        s(this, va, void 0),
        s(this, ma, !1),
        s(this, ga, void 0),
        s(this, Ea, {}),
        s(this, ya, {}),
        s(this, Ta, 0),
        s(this, Sa, 0),
        s(this, ba, !1),
        a(va, this, e),
        this.streamIndex = t,
        a(fa, this, this.start.bind(this)),
        a(_a, this, this.stop.bind(this)),
        a(pa, this, r(Aa, this, Pa).bind(this))
    }
    var t = e.prototype;
    return t.init = function() {
        r(Aa, this, Ia).call(this)
    }
    ,
    t.start = function() {
        a(ma, this, !0),
        r(Aa, this, Ra).call(this)
    }
    ,
    t.stop = function() {
        a(ma, this, !1)
    }
    ,
    t.destroy = function() {
        this.stop(),
        r(Aa, this, ka).call(this)
    }
    ,
    t.getDroppedFrameRate = function(e, t=-1, n="average") {
        const r = o(Ea, this)[t];
        if (!r || r.length < e)
            return 0;
        const i = r.slice(-e);
        return "median" === n ? No(i) : Co(i)
    }
    ,
    t.getDroppedFrameTotal = function() {
        return {
            dropped: r(Aa, this, Da).call(this),
            total: r(Aa, this, La).call(this)
        }
    }
    ,
    e
}();
function Ia() {
    o(ba, this) || (o(va, this).addEventListener("playing", o(fa, this)),
    o(va, this).addEventListener("pause", o(_a, this)),
    o(va, this).addEventListener("ended", o(_a, this)),
    document.addEventListener("visibilitychange", o(pa, this)),
    a(ba, this, !0))
}
function ka() {
    o(va, this).removeEventListener("playing", o(fa, this)),
    o(va, this).removeEventListener("pause", o(_a, this)),
    o(va, this).removeEventListener("ended", o(_a, this)),
    document.removeEventListener("visibilitychange", o(pa, this)),
    a(ba, this, !1)
}
function Ra() {
    if (!o(ma, this) || -1 === this.streamIndex)
        return;
    if (se.browser.safari && (document.hidden || "hidden" === document.visibilityState))
        return;
    void 0 !== o(ga, this) && clearTimeout(o(ga, this));
    const e = r(Aa, this, Da).call(this)
      , t = e - o(Ta, this);
    a(Ta, this, e);
    const n = r(Aa, this, Oa).call(this)
      , i = n - o(Sa, this);
    a(Sa, this, n),
    o(Ea, this)[this.streamIndex] || (o(Ea, this)[this.streamIndex] = []),
    o(ya, this)[this.streamIndex] || (o(ya, this)[this.streamIndex] = []),
    o(Ea, this)[this.streamIndex].length > 100 && o(Ea, this)[this.streamIndex].shift(),
    o(ya, this)[this.streamIndex].length > 100 && o(ya, this)[this.streamIndex].shift(),
    o(Ea, this)[this.streamIndex].push(t),
    o(ya, this)[this.streamIndex].push(i),
    a(ga, this, setTimeout(( () => {
        r(Aa, this, Ra).call(this)
    }
    ), 1e3))
}
function Pa() {
    !se.browser.safari || document.hidden && "hidden" === document.visibilityState || r(Aa, this, Ra).call(this)
}
function Da() {
    return "function" == typeof o(va, this).getVideoPlaybackQuality ? o(va, this).getVideoPlaybackQuality().droppedVideoFrames : o(va, this).webkitDroppedFrameCount || 0
}
function La() {
    return "function" == typeof o(va, this).getVideoPlaybackQuality ? o(va, this).getVideoPlaybackQuality().totalVideoFrames : o(va, this).webkitDecodedFrameCount || 0
}
function Oa() {
    if ("function" == typeof o(va, this).getVideoPlaybackQuality) {
        const e = o(va, this).getVideoPlaybackQuality();
        return e.totalVideoFrames - e.droppedVideoFrames
    }
    return o(va, this).webkitDecodedFrameCount || 0
}
var Ca = new WeakMap
  , Na = new WeakMap
  , Ma = new WeakMap
  , xa = new WeakMap
  , Ua = new WeakMap
  , Fa = new WeakMap
  , Va = new WeakMap
  , ja = new WeakMap
  , Ha = new WeakMap
  , Ba = new WeakMap
  , Xa = new WeakMap;
let Wa = function(e) {
    function t(t, n={}) {
        var r;
        h(r = e.call(this) || this, "_video", void 0),
        h(r, "allowSegmentRequests", void 0),
        s(r, Ca, void 0),
        s(r, Na, void 0),
        s(r, Ma, void 0),
        s(r, xa, void 0),
        s(r, Ua, void 0),
        s(r, Fa, void 0),
        s(r, Va, void 0),
        s(r, ja, void 0),
        s(r, Ha, void 0),
        s(r, Ba, void 0),
        s(r, Xa, void 0),
        h(r, "isInstanceofManagedMediaSource", (e => "undefined" != typeof ManagedMediaSource && e instanceof ManagedMediaSource)),
        a(Fa, r, F("MediaSorcerer", "color: #586e75")),
        r._video = t,
        a(ja, r, n),
        r.allowSegmentRequests = !0;
        const i = o(ja, r).disableMMS;
        a(Va, r, new (j(i))),
        o(Fa, r).log("Media Source API: " + r._mediaSourceAPIName(o(Va, r)));
        const {fetcherTimeout: u=0, fetcherRetryAbortErrors: c=!0} = o(ja, r);
        return a(Ha, r, new wa(t)),
        a(Ua, r, new os({
            parallel: 1,
            timeout: u,
            retryAbortErrors: c
        })),
        a(Ca, r, r._onMSSourceClose.bind(r)),
        a(Na, r, r._onMSSourceOpen.bind(r)),
        a(xa, r, {
            audio: null,
            video: null
        }),
        a(Ma, r, []),
        a(Xa, r, null),
        r._attachEvents(),
        r
    }
    _(t, e);
    var n = t.prototype;
    return n.setStreamIndex = function(e) {
        o(Ha, this).streamIndex = e
    }
    ,
    n.getCurrentSpeed = function({type: e="average", howMany: t=10, weights: n=[], percentile: r}={}) {
        switch (e) {
        case "harmonicAverage":
            return o(Ua, this).getHarmonicAverageSpeed(t);
        case "percentile":
            return o(Ua, this).getPercentileSpeed(t, r);
        case "median":
            return o(Ua, this).getMedianSpeed(t);
        case "average":
            return o(Ua, this).getAverageSpeed(t, n)
        }
    }
    ,
    n.getResponseSpeeds = function() {
        return o(Ua, this).getResponseSpeeds()
    }
    ,
    n.getFailedSegments = function() {
        return o(Ua, this).getFailedSegments()
    }
    ,
    n.getSuccessfulSegments = function() {
        return o(Ua, this).getSuccessfulSegments()
    }
    ,
    n.getDroppedFrameRate = function(e, t=this.activeStreamIndex, n="average") {
        return o(Ha, this).getDroppedFrameRate(e, t, n)
    }
    ,
    n.getDroppedFrameTotal = function() {
        return o(Ha, this).getDroppedFrameTotal()
    }
    ,
    n.clear = function() {
        o(Ma, this).forEach((e => e.clear()))
    }
    ,
    n.initFrameDropper = function() {
        o(Ha, this).init()
    }
    ,
    n.streamIndexAtTime = function(e, t) {
        const n = o(xa, this)[t];
        return n ? n.streamIndexAtTime(e) : -1
    }
    ,
    n.removeBuffer = function(e=0, t=this._video.duration) {
        if (e >= (t = t || 0))
            return Promise.resolve();
        const n = o(Ma, this).map((n => n.remove(e, t)));
        return Promise.all(n)
    }
    ,
    n.setLiveSeekableRange = function(e, t) {
        var n;
        "open" === (null == (n = o(Va, this)) ? void 0 : n.readyState) && o(Va, this).setLiveSeekableRange(e, t)
    }
    ,
    n.addStream = function(e, t) {
        const n = this._getCodecType(e);
        if (!o(xa, this)[n]) {
            const t = new Xs(this,n);
            o(xa, this)[n] = t,
            o(Ma, this).push(t),
            o(Ba, this).then(( () => {
                let r;
                try {
                    r = o(Va, this).addSourceBuffer(e)
                } catch (i) {
                    if (22 !== i.code)
                        return o(Fa, this).error(i),
                        void this.fire("srcnotsupported", i);
                    r = o(xa, this)[n]
                }
                if (o(ja, this).duration) {
                    const e = .1;
                    r.appendWindowEnd = o(ja, this).duration + e
                }
                t.sourceBuffer = r
            }
            )).catch((e => {
                o(Fa, this).error(e)
            }
            )),
            ["appendbufferstart", "appendbufferend", "streamchange", "streamchangestart", "initialbufferstart", "quotaexceedederror"].forEach((e => {
                t.on(e, ( (...t) => {
                    this.fire.apply(this, [e].concat(t))
                }
                ))
            }
            ))
        }
        const r = new ha(t,e,o(Ua, this));
        ["queued", "bufferqueueadd"].forEach((e => {
            r.on(e, (t => {
                this.fire(e, t)
            }
            ))
        }
        ));
        const i = o(xa, this)[n];
        return i && i.addStream(r),
        r
    }
    ,
    n.checkEndOfStream = function() {
        if (!o(Ma, this).every((e => e.hasAppendedFinalSegment())))
            return;
        const e = () => {
            this._video.removeEventListener("timeupdate", e),
            this.endOfStream()
        }
        ;
        this._video.addEventListener("timeupdate", e)
    }
    ,
    n.abortFetches = function() {
        o(Ua, this).abort()
    }
    ,
    n.endOfStream = function() {
        if (!o(Ma, this).every((e => e.isTimeInBuffer(this._video.currentTime)))) {
            const e = 1;
            if (!(se.browser.firefox && this._video.currentTime < e))
                return
        }
        "open" === o(Va, this).readyState && (this._sourceBuffersAreUpdating() || (o(Fa, this).log("Firing MediaSource.endOfStream()"),
        o(Va, this).endOfStream(),
        this.fire("endofstream")))
    }
    ,
    n.destroy = function() {
        this.clear(),
        this._removeEventListeners(),
        this.off(),
        o(Ha, this).destroy(),
        o(Ua, this).abort();
        const e = this._video.querySelectorAll("source");
        (this._video.src || e.length > 0) && (this._video.removeAttribute("src"),
        e.forEach((e => {
            this._video.removeChild(e)
        }
        )),
        this._video.load())
    }
    ,
    n._mediaSourceAPIName = function(e) {
        return this.isInstanceofManagedMediaSource(e) ? "ManagedMediaSource" : "MediaSource"
    }
    ,
    n._attachEvents = function() {
        a(Ba, this, new Promise((e => {
            a(Xa, this, e),
            o(Va, this).addEventListener("sourceopen", o(Na, this)),
            o(Va, this).addEventListener("sourceclose", o(Ca, this))
        }
        ))),
        ["downloadstart", "downloadend", "downloadabort", "downloaderror", "downloadtimeout", "progress"].forEach((e => {
            o(Ua, this).on(e, ( (...t) => {
                this.fire.apply(this, [e].concat(t))
            }
            ))
        }
        )),
        this.isInstanceofManagedMediaSource(o(Va, this)) && (o(Va, this).addEventListener("startstreaming", ( () => {
            o(Fa, this).log("startstreaming event fired"),
            this.allowSegmentRequests = !0
        }
        )),
        o(Va, this).addEventListener("endstreaming", ( () => {
            o(Fa, this).log("endstreaming event fired"),
            this.allowSegmentRequests = !1
        }
        )))
    }
    ,
    n._sourceBuffersAreUpdating = function() {
        for (let e = 0; e < o(Va, this).sourceBuffers.length; e++)
            if (o(Va, this).sourceBuffers[e].updating)
                return !0;
        return !1
    }
    ,
    n._onMSSourceOpen = function() {
        o(Fa, this).log("MediaSource open"),
        o(Va, this).removeEventListener("sourceopen", o(Na, this)),
        URL.revokeObjectURL(this._video.src),
        this._video.querySelectorAll("source").forEach((e => {
            var t;
            0 === (null == (t = e.src) ? void 0 : t.indexOf("blob")) && URL.revokeObjectURL(e.src)
        }
        )),
        o(ja, this).duration && (o(Va, this).duration = o(ja, this).duration,
        this.fire("durationset")),
        o(Xa, this) && o(Xa, this).call(this)
    }
    ,
    n._onMSSourceClose = function() {
        o(Fa, this).log("MediaSource closed"),
        o(Va, this).removeEventListener("sourceclose", o(Ca, this)),
        this.fire("sourceclose")
    }
    ,
    n._removeEventListeners = function() {
        o(Ma, this).forEach((e => e.removeEventListeners()))
    }
    ,
    n._getCodecType = function(e) {
        return 0 === e.indexOf("audio") ? "audio" : "video"
    }
    ,
    l(t, [{
        key: "activeStreamIndex",
        get: function() {
            return 1 === o(Ma, this).length && this.video ? this.video.activeStreamIndex : (o(Fa, this).warn("The activeStreamIndex property on MediaSorcerer only works with single streams"),
            -1)
        }
    }, {
        key: "mediaSource",
        get: function() {
            return o(Va, this)
        }
    }, {
        key: "pendingFetches",
        get: function() {
            return o(Ua, this).pendingFetches
        }
    }, {
        key: "readyState",
        get: function() {
            return o(Va, this).readyState
        }
    }, {
        key: "streams",
        get: function() {
            return 1 === o(Ma, this).length && this.video ? this.video.streams : (o(Fa, this).warn("The streams property on MediaSorcerer only works with single streams"),
            !1)
        }
    }, {
        key: "audio",
        get: function() {
            return o(xa, this).audio ? o(xa, this).audio : (o(Fa, this).warn("No audio streams have been added to MediaSorcerer"),
            !1)
        }
    }, {
        key: "video",
        get: function() {
            return o(xa, this).video ? o(xa, this).video : (o(Fa, this).warn("No video streams have been added to MediaSorcerer"),
            !1)
        }
    }])
}(Pn)
  , qa = function(e) {
    function t(t, n={}) {
        var r;
        return (r = e.call(this, t) || this)._options = n,
        r.blacklisted = [],
        r.whitelisted = [],
        r.SEGMENT_DURATION = 6,
        r._bufferTargetSeconds = n.bufferTarget || 6,
        r
    }
    _(t, e);
    var n = t.prototype;
    return n.isTimeInBuffer = function(e, t, n) {
        return this._timesAreInRange(e, e, t, n, 1)
    }
    ,
    n.getDistanceFromBuffer = function(e, t) {
        let n = e;
        for (let r = 0; r < t.length; r++)
            if (t.start(r) <= e && t.end(r) >= e) {
                n = t.end(r);
                break
            }
        return n - e
    }
    ,
    n.blacklist = function(e) {
        this.blacklisted[e] = 1
    }
    ,
    n.lock = function(e=[]) {
        this.whitelisted = e
    }
    ,
    n.filterStreams = function(e, t, n, r=null) {
        const i = [];
        let o, s = !1;
        for (let a = 0; a < e.length; a++)
            if (o && o[0] === e[a].width && o[1] === e[a].height)
                i.push(e[a]);
            else {
                if (s)
                    break;
                this.blacklisted[a] && -1 === this.whitelisted.indexOf(a) || this.whitelisted.length && -1 === this.whitelisted.indexOf(a) || (this.whitelisted.length ? i.push(e[a]) : (this._getScaleFromDimensions(t, n, e[a].width, e[a].height, r) >= (n < 1e3 / (window.devicePixelRatio || 1) ? 1.75 : 1) && (s = !0),
                i.push(e[a]),
                o = [e[a].width, e[a].height]))
            }
        return i
    }
    ,
    n.getCurrentSpeed = function(e="average") {
        let t = 3
          , n = [1, 2, 5];
        return this._options.tests && this._options.tests.harmonic_average && this._options.tests.harmonic_average.group && (e = "harmonicAverage",
        t = this._getMaxLoadableSegmentsAuto(),
        n = []),
        this.scanner.sorcerer.getCurrentSpeed({
            type: e,
            howMany: t,
            weights: n
        })
    }
    ,
    n.shouldUseSurroundSound = function(e, t) {
        return "240p" !== e[t].quality
    }
    ,
    n.getAudioIndexFromVideo = function(e, t, n) {
        if (0 === t.length)
            return !1;
        if (!e[n])
            return 0;
        const r = t.filter(( ({channels: e}) => e > 2));
        if (r.length > 0 && this.shouldUseSurroundSound(e, n)) {
            const e = r[r.length - 1];
            return t.indexOf(e)
        }
        return t.length > 1 && 0 === n && e[n].height <= 360 && e.length > 1 ? "mp4a.40.2" === t[0].codecs && t[0].bitrate < 8e4 && "240p" !== e[n].quality ? 1 : 0 : t.length - 1
    }
    ,
    n._getVisibleDimensions = function(e, t, n, r) {
        const i = n / r
          , o = e - t * i
          , s = t - e / i;
        let a = e - o
          , u = t - s;
        return o > 0 && (u = t),
        s > 0 && (a = e),
        [a, u]
    }
    ,
    n._getScaleFromDimensions = function(e, t, n, r, i=null) {
        const o = this._getVisibleDimensions(e, t, n, r);
        let s = n * r;
        i && (s *= i);
        const a = window.devicePixelRatio || 1;
        return s / (o[0] * o[1] * a * a)
    }
    ,
    n._getMaxLoadableSegmentsAuto = function() {
        const e = function(e, t) {
            return e && e.tests && e.tests[t] ? e.tests[t] : null
        }(this._options, "lookahead_count");
        return e && e.group && e.data.count ? e.data.count : e && e.data.segment_lookahead_count ? e.data.segment_lookahead_count : 3
    }
    ,
    n.getBufferTarget = function() {
        return this._bufferTargetSeconds
    }
    ,
    n._getSecondsToLoadAhead = function(e, t, n, r=!1) {
        if (r)
            this._bufferTargetSeconds = 1 * this.SEGMENT_DURATION;
        else if (1 === this.whitelisted.length) {
            const e = 11e6
              , t = n && n.bitrate > e;
            this._bufferTargetSeconds = t ? 30 : 15 * this.SEGMENT_DURATION
        } else
            this._bufferTargetSeconds = this._getMaxLoadableSegmentsAuto() * this.SEGMENT_DURATION;
        return this._bufferTargetSeconds
    }
    ,
    n._timesAreInRange = function(e, t, n, r, i=0) {
        if (!n)
            return !1;
        t = Math.min(t, r);
        for (let o = 0; o < n.length; o++) {
            const r = n.start(o)
              , s = n.end(o)
              , a = oo(r) - i
              , u = oo(s) + i;
            if (a <= e && u >= t) {
                if (t < r || e > s)
                    continue;
                return !0
            }
        }
        return !1
    }
    ,
    n._hasSeparateStreams = function(e) {
        return e.video.length > 0 && e.audio.length > 0
    }
    ,
    n._isSegmentInBuffer = function(e, t, n, r) {
        let i = 1;
        return this._hasSeparateStreams(r) && (i = .1),
        this._timesAreInRange(e.start, e.end, t, n, i)
    }
    ,
    l(t, [{
        key: "displayName",
        get: function() {
            return "MediaSource"
        }
    }])
}(function() {
    function e(e) {
        this.scanner = e,
        this.STREAM_TYPE_VIDEO = "video",
        this.STREAM_TYPE_AUDIO = "audio"
    }
    var t = e.prototype;
    return t.destroy = function() {}
    ,
    t.shouldPowerUp = function(e, t) {
        return !1
    }
    ,
    t.shouldPowerDown = function(e, t) {
        return !1
    }
    ,
    t.canPowerUp = function(e, t) {
        return 1 !== e.length && t < e.length - 1
    }
    ,
    t.canPowerDown = function(e, t) {
        return 1 !== e.length && t > 0
    }
    ,
    t.filterStreams = function(e) {
        return e
    }
    ,
    l(e, [{
        key: "displayName",
        get: function() {
            return "Brain"
        }
    }])
}());
let Ga = function(e) {
    function t(t, n={}) {
        var r;
        return (r = e.call(this, t, n) || this).BANDWIDTH_UPSWITCH_THRESHOLD = .85,
        r.BANDWIDTH_DOWNSWITCH_THRESHOLD = .9,
        r.DEFAULT_TIMEOUT = 8e3,
        r.SEGMENT_RELATIVE_TIMEOUT_RATIO = 4 / 3,
        r.MINIMUM_TIMEOUT = 1e3,
        r.FRAME_DROP_WINDOW_SECONDS = 10,
        r
    }
    _(t, e);
    var n = t.prototype;
    return n.shouldPowerUp = function(e, t, n) {
        n && this._options.startingBandwidthThreshold && (this.BANDWIDTH_UPSWITCH_THRESHOLD = this._options.startingBandwidthThreshold);
        let r = e.indexOf(t);
        if (-1 === r && (r = 0),
        !this.canPowerUp(e, r))
            return Promise.resolve({
                index: !1,
                reasonForSwitch: null
            });
        const i = this.getCurrentSpeed();
        if (!i)
            return Promise.resolve({
                index: !1,
                reasonForSwitch: null
            });
        const o = this.getStreamFromSpeed(i, e, this.BANDWIDTH_UPSWITCH_THRESHOLD);
        return o === r || !n && o > r && pe(this.scanner.currentTime, this.scanner._video.buffered) < 1.5 * this.SEGMENT_DURATION ? Promise.resolve({
            index: !1,
            reasonForSwitch: null
        }) : Promise.resolve({
            index: o,
            reasonForSwitch: 3
        })
    }
    ,
    n.shouldPowerDown = function(e, t) {
        const n = e.indexOf(t);
        if (-1 === n) {
            const t = this.isTimeInBuffer(this.scanner._video.duration, this.scanner._video.buffered, this.scanner._video.duration);
            return this.whitelisted.length || this.blacklisted.length || !t ? Promise.resolve({
                index: e.length - 1,
                reasonForSwitch: 6
            }) : Promise.resolve({
                index: !1,
                reasonForSwitch: null
            })
        }
        if (!this.canPowerDown(e, n))
            return Promise.resolve({
                index: !1,
                reasonForSwitch: null
            });
        const r = this.getCurrentSpeed();
        if (!r)
            return Promise.resolve({
                index: !1,
                reasonForSwitch: null
            });
        if (this.hasTooManyDroppedFrames(n, t, this._options.droppedFrameSwitchPercent))
            return this.blacklist(n),
            Promise.resolve({
                index: n - 1,
                reasonForSwitch: 2
            });
        const i = this.getStreamFromSpeed(r, e, this.BANDWIDTH_DOWNSWITCH_THRESHOLD);
        return i === n ? Promise.resolve({
            index: !1,
            reasonForSwitch: null
        }) : Promise.resolve({
            index: i,
            reasonForSwitch: 1
        })
    }
    ,
    n.hasTooManyDroppedFrames = function(e, t, n) {
        return this.scanner.sorcerer.getDroppedFrameRate(this.FRAME_DROP_WINDOW_SECONDS, e, "median") / t.framerate * 100 >= n
    }
    ,
    n.getTimeEstimateToLoad = function(e, t) {
        var n;
        const r = null == t || null == (n = t.segments) ? void 0 : n[e];
        if (!r)
            return 3;
        const i = this.getCurrentSpeed()
          , o = r.end - r.start;
        return r.size ? (8 * r.size + t.audioBitrate * o) / i * 1.3 : o * (t.avg_bitrate + t.audioBitrate) / i * 1.3
    }
    ,
    n.canPlayFromTimeInStream = function(e, t) {
        if (!this.isTimeInBuffer(e, this.scanner._video.buffered, this.scanner._video.duration))
            return !1;
        if (!t)
            return !1;
        const n = this.getSegmentsToLoad(!1, this.STREAM_TYPE_VIDEO, t);
        if (0 === n.length)
            return !0;
        const r = pe(e, this.scanner._video.buffered);
        return this.getTimeEstimateToLoad(n[0], t) < r
    }
    ,
    n.getSegmentsToLoad = function(e, t=this.STREAM_TYPE_VIDEO, n, r=!1) {
        const i = this.scanner._video;
        if (i.webkitCurrentPlaybackTargetIsWireless)
            return [];
        const o = this.scanner.currentTime
          , s = []
          , a = o + this._getSecondsToLoadAhead(o, i.duration, n, r)
          , u = this.scanner.sorcerer[t].activeStreamIndex
          , c = this.scanner._streams[t][u];
        if (!c)
            return s;
        const l = this.scanner.sorcerer[t].sourceBuffer;
        let d = null;
        l && (d = l.buffered);
        for (let h = 0; h < c.segments.length; h++) {
            const t = c.segments[h];
            if (t.end < o || t.start > a)
                continue;
            const n = o >= t.start && o < t.end
              , r = this._isSegmentInBuffer(t, d, this.scanner._video.duration, this.scanner._streams);
            !e && r || e && r && n || (n || a >= t.start) && s.push(h)
        }
        return s
    }
    ,
    n.getSegmentRelativeTimeout = function(e, t, n) {
        var r;
        const i = null == t ? void 0 : t.avg_bitrate
          , o = null == (r = e[0]) ? void 0 : r.avg_bitrate;
        if (!i || !o || !n)
            return this.DEFAULT_TIMEOUT;
        if (i === o)
            return this.DEFAULT_TIMEOUT;
        const s = n * this.SEGMENT_RELATIVE_TIMEOUT_RATIO;
        return Math.max(this.MINIMUM_TIMEOUT, Math.min(this.DEFAULT_TIMEOUT, s))
    }
    ,
    n.getStreamFromSpeed = function(e, t, n=this.BANDWIDTH_UPSWITCH_THRESHOLD) {
        let r = 0;
        for (let i = r; i < t.length; i++)
            e * n > t[i].avg_bitrate + t[i].audioBitrate && (r = i);
        return r
    }
    ,
    l(t, [{
        key: "displayName",
        get: function() {
            return "Skyfire"
        }
    }])
}(qa)
  , Ka = function() {
    function e(e, t) {
        this._video = e,
        this._getCurrentStream = t
    }
    var t = e.prototype;
    return t.start = function() {
        return clearInterval(this._checkGapInterval),
        this._checkGapInterval = setInterval(this._checkGap.bind(this), 200),
        this._checkGap()
    }
    ,
    t.stop = function() {
        clearInterval(this._checkGapInterval)
    }
    ,
    t.onSegmentAppended = function() {
        this._checkGap()
    }
    ,
    t._checkGap = function() {
        const e = this._video.buffered
          , t = this._video.currentTime
          , n = this._getGapIndex(e, t);
        if (0 === this._video.readyState)
            return !1;
        if (this._video.paused)
            return !1;
        const r = this._video.duration;
        if (t >= r)
            return this._video.currentTime = r - .1,
            !0;
        if (e.length <= n)
            return !1;
        const i = e.start(n);
        return !(i >= r) && !(i - t > .5 || 0 !== n || (this.stop(),
        this._correctFirstSegmentStart("audio", i),
        this._correctFirstSegmentStart("video", i),
        this._video.currentTime = i,
        0))
    }
    ,
    t._getGapIndex = function(e, t) {
        if (!e || !e.length)
            return null;
        let n = 0;
        for (; n < e.length; n++) {
            const r = e.start(n)
              , i = e.end(n);
            if (r > t && (0 === n || i - t <= .1))
                break
        }
        return n >= 0 ? n : null
    }
    ,
    t._correctFirstSegmentStart = function(e, t) {
        const n = this._getCurrentStream(0, e);
        n && n.segments && n.segments[0] && (n.segments[0].start = t)
    }
    ,
    e
}();
const Ya = "br"
  , $a = "bl"
  , za = "pr"
  , Qa = "sid"
  , Ja = "cid"
  , Za = "sf"
  , eu = "st"
  , tu = "ot"
  , nu = "HLSLiveScanner"
  , ru = "HlsJsScanner"
  , iu = "HTMLScanner"
  , ou = "MediaSourceScanner"
  , su = "NativeHLSLiveScanner";
let au = function() {
    function e(e, t={}) {
        this._scanner = e,
        this.sessionId = t.sessionId,
        this.clipId = t.clipId
    }
    var t = e.prototype;
    return t.getLogAsQueryParam = function(e, t) {
        return this._buildCMCDQueryParam(this._getLog(e, t))
    }
    ,
    t._getLog = function(e, t) {
        let n = {};
        return Object.assign(n, this._getStaticSessionData()),
        Object.assign(n, this._getDynamicSessionData(e, t)),
        n
    }
    ,
    t._buildCMCDQueryParam = function(e) {
        return Te({
            CMCD: this._getObjectAsAlphabetizedString(e)
        })
    }
    ,
    t._getStaticSessionData = function() {
        return {
            [Qa]: `"${this.sessionId}"`,
            [Ja]: `"${this.clipId}"`,
            [eu]: this._getStreamType(),
            [Za]: this._getStreamingFormat()
        }
    }
    ,
    t._getDynamicSessionData = function(e, t) {
        return {
            [za]: this._scanner.playbackRate,
            [Ya]: this._scanner.getBitrateAtTime(this._scanner.currentTime, t, "max") / 1e3,
            [tu]: this._getObjectType(t),
            [$a]: this._getBufferLength(e)
        }
    }
    ,
    t._getObjectType = function(e) {
        switch (e) {
        case "audio":
            return "a";
        case "video":
            return "v";
        default:
            return "av"
        }
    }
    ,
    t._getBufferLength = function(e) {
        return Math.round(1e3 * (parseFloat(e.end) - parseFloat(e.start)))
    }
    ,
    t._getStreamType = function() {
        switch (this._scanner.displayName) {
        case nu:
        case su:
        case ru:
            return "l";
        default:
            return "v"
        }
    }
    ,
    t._getStreamingFormat = function() {
        switch (this._scanner.displayName) {
        case nu:
        case su:
        case ru:
            return '"hls"';
        default:
            return '"dash"'
        }
    }
    ,
    t._getObjectAsAlphabetizedString = function(e) {
        let t = []
          , n = "";
        for (var r = 0, i = Object.entries(e); r < i.length; r++) {
            const [e,n] = i[r];
            t.push({
                key: e,
                value: n
            })
        }
        return t.sort(( (e, t) => e.key.localeCompare(t.key))).forEach(( ({key: e, value: t}) => {
            n += `${e}=${t},`
        }
        )),
        n.replace(/,\s*$/, "")
    }
    ,
    e
}();
function uu(e, t, n) {
    return n ? t ? t(e) : e : (e && e.then || (e = Promise.resolve(e)),
    t ? e.then(t) : e)
}
const cu = ["supported"];
function lu(e, t) {
    var n = e();
    return n && n.then ? n.then(t) : t(n)
}
const du = new Map;
function hu(e) {
    return function() {
        for (var t = [], n = 0; n < arguments.length; n++)
            t[n] = arguments[n];
        try {
            return Promise.resolve(e.apply(this, t))
        } catch (e_) {
            return Promise.reject(e_)
        }
    }
}
const fu = F("MediaCapabilities", "color: white; background-color: green")
  , _u = hu((function(e) {
    let t;
    const n = mu(e);
    return du.get(n) || lu((function() {
        if (se.mediaCapabilities) {
            const r = e.codecs.replace(/,.+/, "")
              , i = {
                type: "media-source",
                video: {
                    contentType: `${e.mime_type}; codecs=${r}`,
                    width: e.width,
                    height: e.height,
                    bitrate: e.bitrate,
                    framerate: e.framerate
                }
            };
            return uu(navigator.mediaCapabilities.decodingInfo(i), (function(e) {
                t = e,
                du.set(n, t)
            }
            ))
        }
    }
    ), (function() {
        return t
    }
    ))
}
))
  , pu = hu((function(e=[]) {
    let t = !1
      , n = e
      , r = []
      , i = [];
    return lu((function() {
        if (se.mediaCapabilities)
            return function() {
                if (0 !== e.length)
                    return function(o, s) {
                        try {
                            var a = uu(Promise.all(e.map((function(e) {
                                return uu(_u(e))
                            }
                            ))), (function(o) {
                                if (o) {
                                    if (n = function(e, t) {
                                        return e.filter(( (e, n) => cu.every((e => t[n][e])) || (fu(`Stream ${e.quality} is not supported`, t[n]),
                                        !1)))
                                    }(e, o),
                                    0 === n.length)
                                        return fu("No compatible streams found. Returning all available streams as safeguard."),
                                        t = !0,
                                        {
                                            compatibleStreams: e,
                                            incompatibleStreams: r,
                                            incompatibleStreamsAttributes: i
                                        };
                                    n.length < e.length ? (r = e.filter((e => -1 === n.indexOf(e))),
                                    i = r.map(vu),
                                    fu("Some streams are not supported. Returning compatible streams.")) : fu("All streams are supported.")
                                }
                            }
                            ))
                        } catch (e_) {
                            return s(e_)
                        }
                        return a && a.then ? a.then(void 0, s) : a
                    }(0, (function(e) {
                        fu("Error checking stream capabilities", e)
                    }
                    ));
                fu("No streams to check for MediaCapabilities support")
            }();
        fu("MediaCapabilities API not supported")
    }
    ), (function(e) {
        return t ? e : {
            compatibleStreams: n,
            incompatibleStreams: r,
            incompatibleStreamsAttributes: i
        }
    }
    ))
}
));
function vu(e) {
    const t = mu(e)
      , n = du.get(t);
    return n ? cu.filter((e => !n[e])) : []
}
function mu(e) {
    return `${e.mime_type};${e.codecs};${e.width};${e.height};${e.bitrate};${e.framerate}`
}
function gu() {}
function Eu(e, t) {
    try {
        var n = e()
    } catch (e_) {
        return t(e_)
    }
    return n && n.then ? n.then(void 0, t) : n
}
function yu(e) {
    return function() {
        for (var t = [], n = 0; n < arguments.length; n++)
            t[n] = arguments[n];
        try {
            return Promise.resolve(e.apply(this, t))
        } catch (e_) {
            return Promise.reject(e_)
        }
    }
}
function Tu(e, t, n) {
    return n ? t ? t(e) : e : (e && e.then || (e = Promise.resolve(e)),
    t ? e.then(t) : e)
}
const Su = yu((function(e, t, n) {
    const r = function(e) {
        const t = e.audio || []
          , n = e.video || [];
        return [{
            video: "HW_SECURE_ALL",
            audio: "SW_SECURE_CRYPTO"
        }, {
            video: "HW_SECURE_DECODE",
            audio: "SW_SECURE_CRYPTO"
        }, {
            video: "HW_SECURE_CRYPTO",
            audio: "SW_SECURE_CRYPTO"
        }, {
            video: "SW_SECURE_DECODE",
            audio: "SW_SECURE_CRYPTO"
        }, {
            video: "SW_SECURE_CRYPTO",
            audio: "SW_SECURE_CRYPTO"
        }].map((e => {
            const r = {
                persistentState: "optional",
                sessionTypes: ["temporary"],
                videoCapabilities: [],
                audioCapabilities: []
            };
            return n.length && (r.videoCapabilities = n.map((t => ({
                contentType: t,
                robustness: e.video
            })))),
            t.length && (r.audioCapabilities = t.map((t => ({
                contentType: t,
                robustness: e.audio
            })))),
            r
        }
        ))
    }(n);
    return Promise.all(Object.keys(e).map(yu((function(n) {
        const i = e[n].id;
        let o = null;
        return function(e, t) {
            return e && e.then ? e.then(t) : t()
        }(Eu((function() {
            return function() {
                var e = function() {
                    if (!t)
                        return Tu(navigator.requestMediaKeySystemAccess(i, r), (function(e) {
                            return Tu(e.createMediaKeys(), (function(e) {
                                o = e
                            }
                            ))
                        }
                        ));
                    o = new window.WebKitMediaKeys(i)
                }();
                if (e && e.then)
                    return e.then(gu)
            }()
        }
        ), (function(e) {}
        )), (function() {
            return {
                name: i,
                mediaKeys: o
            }
        }
        ))
    }
    ))))
}
));
const bu = yu((function(e, t) {
    return function(e) {
        if (e && e.then)
            return e.then(gu)
    }(Eu((function() {
        return function(e) {
            return e && e.then ? e.then(gu) : Promise.resolve()
        }(t.setServerCertificate(eo(e)))
    }
    ), (function(e) {}
    )))
}
));
function Au(e, t, n) {
    return n ? t ? t(e) : e : (e && e.then || (e = Promise.resolve(e)),
    t ? e.then(t) : e)
}
function wu(e) {
    return function() {
        for (var t = [], n = 0; n < arguments.length; n++)
            t[n] = arguments[n];
        try {
            return Promise.resolve(e.apply(this, t))
        } catch (e_) {
            return Promise.reject(e_)
        }
    }
}
const Iu = "video"
  , ku = "audio";
let Ru = function(t) {
    function n(e, n={}) {
        var r;
        return (r = t.call(this, e, n) || this).reset(),
        r.manifestLoadDurations = [],
        r._preserveCurrentTime = !1,
        r._preloadStreamIndex = null,
        r
    }
    _(n, t),
    n.supported = function(e) {
        const t = j(e);
        return void 0 !== t && t.isTypeSupported
    }
    ;
    var r = n.prototype;
    return r.deactivate = function() {
        t.prototype.deactivate.call(this),
        this.sorcerer && this.sorcerer.destroy(),
        this.reset()
    }
    ,
    r.reset = function() {
        this._waitingOnSet = new Set,
        this._streamsForSegment = {},
        se.browser.safari && (this._gapJumper = new Ka(this._video,this._getCurrentStream.bind(this))),
        this.resetBrain(),
        this._setupCMCDLogger(),
        this._ready = !1,
        this._startedPlaying = !1,
        this._manifest = null,
        this._streams = {},
        this._streams[ku] = [],
        this._streams[Iu] = [],
        this._audioStreams = [],
        this._onReady = null,
        this._baseUrl = null,
        this._lastTargetStreamId = null,
        this._timeToSeekTo = null,
        this._seekInProgressPromise = null,
        this._resolveSeek = null,
        this._resolveStartPreload = null,
        this._reloadingExistingVideo = !1,
        this._lastStreamIndex = null,
        this._checkSwitchUp = !1,
        this._clearBufferAtTime = !1,
        this._preloadStream = null,
        this._removeBufferPromise = null,
        this._ranIntoBuffer = !1,
        this._restrictedStreamIndexes = [],
        this._switching = {},
        this._lastDownloadBitrate = 0,
        this._preloadSegmentStreamIndex = null,
        this._preserveCurrentTime = !1,
        this._preloadStreamIndex = null,
        clearInterval(this._loadSegmentsInterval),
        clearTimeout(this._slowLoadSegmentTimeout)
    }
    ,
    r.resetBrain = function() {
        const e = this._options.mediaSourceScanner || {};
        e.tests = this._options.tests,
        this._brain && this._brain.destroy(),
        this._brain = new Ga(this,e)
    }
    ,
    r.preloadStream = function() {
        if (this._preloadStream)
            return this._preloadStream;
        let e = 0
          , t = 1;
        this._streams.audio.length && (t = 2);
        let n = this._getStartingStreamIndex()
          , r = 0;
        const i = this._brain.getSegmentsToLoad(!1, Iu, n);
        i.length > 0 && (r = i[0]);
        let o = () => {}
        ;
        const s = (e=!1) => {
            e && (n = this.sorcerer.video.activeStreamIndex),
            this._preloadSegmentStreamIndex = n,
            this._restartLoadSegmentsIntervalWithBackoff(!0)
        }
          , a = n => {
            e += 1,
            e < t || (n.segment === r && 1 !== this._restrictedStreamIndexes.length && null === this._preloadStreamIndex ? this._getStreamIndexToLoadAndSwitchReason(!0).then((t => {
                let {index: r, reasonForSwitch: i} = t
                  , a = {
                    reasonForSwitch: i
                };
                if (!1 !== r && r > n.stream) {
                    if (this.sorcerer.video.switchTo(r, !1, a),
                    this._streams.audio.length) {
                        const e = this._brain.getAudioIndexFromVideo(this._streams.video, this._streams.audio, r);
                        this.sorcerer.audio.switchTo(e, !1)
                    }
                    return e = 0,
                    void s(!0)
                }
                o()
            }
            )).catch(console.error) : o())
        }
        ;
        return this._preloadStream = new Promise((e => {
            o = () => {
                const t = this._getCurrentStream(n).segments[0].end
                  , r = this._getDuration(!0);
                if (this.currentTime >= r && (this.currentTime = r),
                this.currentTime > t && (this.sorcerer.clear(),
                this._waitingOnSet = new Set),
                this.sorcerer.video.switchTo(n, !1),
                this._streams.audio.length) {
                    const e = this._brain.getAudioIndexFromVideo(this._streams.video, this._streams.audio, n);
                    this.sorcerer.audio.switchTo(e, !1)
                }
                this.sorcerer.off("bufferqueueadd", a),
                this._preloadSegmentStreamIndex = null,
                this._ready = !0,
                e()
            }
            ,
            this.sorcerer.on("bufferqueueadd", a),
            s()
        }
        )),
        this._preloadStream
    }
    ,
    r.loadManifest = function(t) {
        try {
            const n = this;
            return Au(n.video.metadata.p2pReady, (function() {
                const r = Date.now();
                return se.browser.ie && t && -1 !== t.indexOf("archive_playlist") ? (setTimeout(( () => {
                    n._fireVideoError(go, "An unknown error occurred.")
                }
                ), 250),
                new Promise(( () => {}
                ))) : Qe({
                    url: t,
                    timeout: 1e4,
                    type: e.MANIFEST
                }).then((e => (e.url && e.url !== t && -1 !== e.url.indexOf("live-archive") && (n._baseUrl = e.url.split("/").slice(0, -2).join("/")),
                n.manifestLoadDurations.push({
                    url: t,
                    status: e.status,
                    duration: Date.now() - r
                }),
                n.fire(Hi.MANIFEST_LOADED),
                e.text()))).then(wu((function(e) {
                    let r;
                    return function(i, o) {
                        var s = function() {
                            if (-1 !== t.indexOf(".mpd"))
                                return Au(n._loadMediaManifest(), (function({parseMPD: i}) {
                                    const o = n._telecineVideo.enabledAudioTrack
                                      , s = {
                                        audioLang: null == o ? void 0 : o.language
                                    };
                                    r = i(e, t, s)
                                }
                                ));
                            r = JSON.parse(e)
                        }();
                        return s && s.then ? s.then(o) : o()
                    }(0, (function() {
                        return r
                    }
                    ))
                }
                ))).catch((e => {
                    if (n.manifestLoadDurations.push({
                        url: t,
                        status: e.response && e.response.status,
                        duration: Date.now() - r
                    }),
                    n.reset(),
                    e instanceof De && 410 === e.response.status)
                        return n.fire(Hi.MEDIA_URL_EXPIRED),
                        new Promise(( () => {}
                        ));
                    throw e instanceof De && 400 === e.response.status ? n.fire(Hi.MEDIA_URL_BAD_REQUEST, e.response.url) : e instanceof Oe && n.fire(Hi.MANIFEST_TIMEOUT),
                    e
                }
                ))
            }
            ))
        } catch (e_) {
            return Promise.reject(e_)
        }
    }
    ,
    r.setVideoSrc = function(e, t, n=!0) {
        if (n && !t && this._onReady) {
            if (("metadata" === this._preload || "none" === this._preload && !this.paused) && !this._ready)
                return void this._onReady.then(( () => {
                    const t = this.paused;
                    this.setVideoSrc(e, t, !1)
                }
                )).catch(console.error);
            const t = this._telecineVideo.drmHandler;
            if (t && "sd-fallback" === t.state && !t.hasFallbackSourceUpdated)
                return void this._onReady.then(( () => {
                    this.setVideoSrc(e, !0, !1)
                }
                )).catch(console.error);
            if ("auto" === this._preload)
                return void this._onReady.then(( () => {
                    this.setVideoSrc(e, !1, !1)
                }
                )).catch(console.error)
        }
        t && this.reset(),
        t || !this.paused || this.sorcerer || (t = !0);
        let r = this._initializeManifest;
        t && (r = this._initialize);
        const i = e.split("/");
        i.pop();
        const o = `${i.join("/")}/`;
        this._reloadingExistingVideo = !t,
        this._onReady = this._startPreload(e, this._preload).then(this.loadManifest.bind(this)).then((e => "string" == typeof this._baseUrl && -1 !== this._baseUrl.indexOf("live-archive") ? e : (this._baseUrl = o,
        {
            manifest: e,
            isConfigRefresh: !t
        }))).then(r.bind(this)),
        t && "auto" === this._preload && (this._onReady = this._addCallbackToPromise(this._onReady, this.preloadStream.bind(this), !1)),
        this._onReady = this._addCatchToPromise(this._onReady)
    }
    ,
    r.getBufferTarget = function() {
        if (this._brain && this._brain.getBufferTarget)
            return this._brain.getBufferTarget()
    }
    ,
    r.getBitrateAtTime = function(e, t="video", n="average") {
        if (!this.sorcerer)
            return 0;
        const r = this.sorcerer.streamIndexAtTime(e, t)
          , i = this._streams[t][r];
        var o;
        return i ? null !== (o = i["average" === n ? "avg_bitrate" : "bitrate"]) && void 0 !== o ? o : i.bitrate : 0
    }
    ,
    r.lockStreamIndexes = function() {
        const e = this._restrictedStreamIndexes.map((e => this._streams[Iu].indexOf(this._streams[Iu][e])))
          , t = !this.paused;
        if (t && (this._ignorePauseEvent = !0,
        this._video.pause()),
        this._switching[Iu] = !1,
        this._brain.lock(e),
        !this._startedPlaying && "auto" !== this._preload)
            return;
        const n = Math.max(this.currentTime - 7, 0)
          , r = Math.min(this.currentTime + 7, this._video.duration);
        this.sorcerer.removeBuffer(n, r).then(( () => {
            !this._startedPlaying && "auto" === this._preload || this.ended ? this._loadSegments() : (this.seekToTime(this.currentTime),
            t && this.paused && (this._ignorePlayEvent = !0,
            this._video.play()))
        }
        )).catch(console.error)
    }
    ,
    r.seekToTime = function(e) {
        if (e === this.currentTime)
            return Promise.resolve();
        if (null === this._timeToSeekTo || (this._lastSeekReject && (this._lastSeekReject(),
        this._lastSeekReject = null),
        this._seekInProgressPromise = null,
        this._timeToSeekTo = null,
        this._resolveSeek = null),
        this._timeToSeekTo = e,
        this._handleScrubbing(),
        this._ready)
            for (const t in this._streams)
                if (this._streams[t].length > 0) {
                    const e = this.sorcerer[t].activeStreamIndex;
                    this.sorcerer[t].streams[e].abort()
                }
        return this._seekInProgressPromise = this._getSeekReadyPromiseForTime(e),
        Promise.all([this._onReady, this._removeBufferPromise]).then(( () => {
            this._loadSegments()
        }
        )).catch(console.error),
        this._paused && 0 === e && this.fire(Ui.SEEKING),
        this._onReady.then(( () => this._seekInProgressPromise)).catch((e => {}
        ))
    }
    ,
    r.takeSnapshot = function() {
        this._switchingVideo && t.prototype.takeSnapshot.call(this)
    }
    ,
    r.initDrm = function() {}
    ,
    r.onstalled = function() {
        return !1
    }
    ,
    r.onseeked = function(e) {
        this._startedPlaying && this._restartLoadSegmentsIntervalWithBackoff()
    }
    ,
    r.onended = function(e) {
        return t.prototype.onended.call(this, e),
        !0
    }
    ,
    r.onseeking = function(e) {
        this._startedPlaying
    }
    ,
    r._handleScrubbing = function() {
        this._scrubStart(),
        clearTimeout(this._scrubTimeout),
        this._scrubTimeout = setTimeout(( () => {
            this._scrubEnd()
        }
        ), 200)
    }
    ,
    r._scrubStart = function() {
        this._scrubbing || (this._scrubbing = !0)
    }
    ,
    r._scrubEnd = function() {
        this._scrubbing = !1
    }
    ,
    r.ontimeupdate = function(e) {
        if (!this.sorcerer)
            return !1;
        if (t.prototype.ontimeupdate.call(this),
        this._gapJumper && this._gapJumper.stop(),
        0 === this.currentTime)
            return this._startedPlaying;
        if (this._timeToSeekTo)
            return !1;
        if (this._startedPlaying || (this._startedPlaying = !0),
        this._clearBufferAtTime && this.currentTime >= this._clearBufferAtTime) {
            const e = 2;
            this.sorcerer.removeBuffer(0, this._clearBufferAtTime - e),
            this._clearBufferAtTime = !1
        }
        const n = this.sorcerer.getDroppedFrameTotal();
        this.fire(Hi.DROPPED_FRAMES, n);
        const r = this.sorcerer.getResponseSpeeds()
          , i = this._streams[Iu][this.sorcerer.video.activeStreamIndex]
          , o = this._options.tests && this._options.tests.download_bitrate;
        if ((!o || !o.group) && i && this._brain.getCurrentSpeed) {
            const e = {
                speed: this._brain.getCurrentSpeed(),
                bitrate: i.avg_bitrate,
                speeds: r
            };
            this.fire(Hi.BANDWIDTH, e)
        }
        const s = this._video.buffered.length;
        if (!s)
            return !0;
        const a = this._video.buffered.end(s - 1);
        return Math.ceil(a) === Math.ceil(this._video.duration) || (Math.abs(this.currentTime - a) < .2 ? (this._ranIntoBuffer || (this.fire(Hi.STREAM_BUFFER_START, {
            hasLowerStreamIndex: this.sorcerer[Iu].activeStreamIndex > 0
        }),
        this._ranIntoBuffer = !0),
        !1) : void 0)
    }
    ,
    r._isEnded = function() {
        return !!this.ended || Math.ceil(this.currentTime) === Math.ceil(this._video.duration)
    }
    ,
    r._loadSegmentsIntervalTick = function() {
        if (!this.sorcerer)
            return !1;
        if ("closed" === this.sorcerer.readyState)
            return !1;
        if (this._video.webkitCurrentPlaybackTargetIsWireless)
            return !1;
        if (this._isEnded())
            return !1;
        if (null !== this._preloadSegmentStreamIndex) {
            try {
                this._loadPreloadSegments()
            } catch (e_) {
                return this._handleLoadSegmentFailures(e_),
                !1
            }
            return !0
        }
        if (0 === this.currentTime && !this._ready)
            return this._startedPlaying;
        const e = this._loadSegments();
        return e && "function" == typeof e.catch && e.catch(this._handleLoadSegmentFailures.bind(this)),
        !0
    }
    ,
    r._handleLoadSegmentFailures = function(e) {
        e.code === DOMException.INVALID_STATE_ERR ? this.fire(Hi.SCANNER_ERROR, {
            reason: e
        }) : this.fire(Hi.LOAD_SEGMENT_FAILED, new lo(`${Hi.LOAD_SEGMENT_FAILED} - ${e.name}`,e.message)),
        clearInterval(this._loadSegmentsInterval)
    }
    ,
    r.onprogress = function() {
        this._brain.canPlayFromTimeInStream(this.currentTime, this._getCurrentStream()) && this._ranIntoBuffer && (this.fire(Hi.STREAM_BUFFER_END),
        this._ranIntoBuffer = !1)
    }
    ,
    r.onwaiting = function() {
        return !this._gapJumper || !this._gapJumper.start()
    }
    ,
    r.onerror = function() {
        return !!this._video.error && (this._video.error.code === this._video.error.MEDIA_ERR_DECODE ? (this.fire(Hi.SCANNER_ERROR, {
            reason: `encountered media decode error. Message: "${this._video.error.message}"`
        }),
        !1) : this._video.error.code === this._video.error.MEDIA_ERR_SRC_NOT_SUPPORTED ? (this._preserveCurrentTime = !0,
        this.fire(Hi.SCANNER_ERROR, {
            reason: `encountered media source not supported error. Message: "${this._video.error.message}"`
        }),
        !1) : t.prototype.onerror.call(this))
    }
    ,
    r.pause = function() {
        t.prototype.pause.call(this)
    }
    ,
    r.play = function() {
        return this._restartLoadSegmentsIntervalWithBackoff(),
        t.prototype.play.call(this, ( () => (this._resolveStartPreload && this._resolveStartPreload(),
        this._reloadingExistingVideo || this._ready || "auto" === this._preload || (this._onReady = this._addCallbackToPromise(this._onReady, this.preloadStream.bind(this))),
        this._onReady.then(( () => Promise.resolve(this._seekInProgressPromise))))))
    }
    ,
    r.onpause = function() {
        return this._ignorePauseEvent ? (this._ignorePauseEvent = !1,
        !1) : (t.prototype.onpause.call(this),
        !0)
    }
    ,
    r.onplay = function() {
        return !this._ignorePlayEvent || (this._ignorePlayEvent = !1,
        !1)
    }
    ,
    r._addCallbackToPromise = function(e, t, n=!0) {
        let r = e.then(t);
        return n && (r = this._addCatchToPromise(r)),
        r
    }
    ,
    r._addCatchToPromise = function(e) {
        return e.catch((e => (this.fire(Hi.FILE_ERROR, {
            reason: e
        }),
        new Promise(( () => {}
        )))))
    }
    ,
    r._handleBufferForSeek = function() {
        this._ready && this._streams[Iu][this.sorcerer.video.activeStreamIndex].bitrate / 1e3 > 12e3 && (this._removeBufferPromise = this.sorcerer.removeBuffer())
    }
    ,
    r._startPreload = function(e, t) {
        return new Promise((n => {
            var r;
            "none" !== t || this._reloadingExistingVideo && !this.paused || "sd-fallback" === (null == (r = this._telecineVideo.drmHandler) ? void 0 : r.state) ? n(e) : this._resolveStartPreload = () => {
                n(e),
                this._resolveStartPreload = null
            }
        }
        ))
    }
    ,
    r._getSeekReadyPromiseForTime = function(e=this._timeToSeekTo) {
        return new Promise((t => {
            const n = this._startedPlaying && 0 === e
              , r = this._brain.canPlayFromTimeInStream(e, this._getCurrentStream());
            n || r ? t(e) : (this._handleBufferForSeek(),
            this._resolveSeek = t)
        }
        )).then((e => {
            this._timeToSeekTo = null,
            this._seekInProgressPromise = null;
            const t = new Promise(( (e, t) => {
                this._lastSeekReject = t;
                const n = () => {
                    e(this._video.currentTime),
                    this._video.removeEventListener("seeked", n)
                }
                ;
                this._video.addEventListener("seeked", n)
            }
            ));
            return this._video.currentTime = e,
            t
        }
        ))
    }
    ,
    r._handlePreloadChanged = function(e, t) {
        "auto" !== e && "auto" === t && (this._onReady = this._addCallbackToPromise(this._onReady, this.preloadStream.bind(this))),
        e !== t && "none" !== t && this._resolveStartPreload && this._resolveStartPreload()
    }
    ,
    r._avDurationDifference = function(e) {
        const t = e.audio.reduce(( (e, t) => e + t.duration), 0)
          , n = e.video.reduce(( (e, t) => e + t.duration), 0)
          , r = t / e.audio.length
          , i = n / e.video.length;
        return r + 4 < i ? i - r : 0
    }
    ,
    r._checkAVMismatch = function(e) {
        if (!e.audio)
            return;
        const t = this._avDurationDifference(e);
        t > 0 && (this._hasAudioVideoMismatch = !0,
        this.fire(Hi.AV_DURATION_MISMATCH, t),
        this._audioDuration = e.audio.reduce(( (e, t) => Math.max(e, t.duration)), 0))
    }
    ,
    r._processVideoStreams = function(e) {
        const t = this;
        return new Promise(wu((function(n) {
            return Au(pu(e), (function({compatibleStreams: e, incompatibleStreams: r, incompatibleStreamsAttributes: i}) {
                r.length && (t.fire(Hi.AVAILABLE_STREAMS_CHANGED),
                t.fire(Hi.MEDIA_CAPABILITY_STREAMS_UNSUPPORTED, {
                    incompatibleStreams: r,
                    incompatibleStreamsAttributes: i
                })),
                n(e)
            }
            ))
        }
        )))
    }
    ,
    r._manifestContainsSegmentSizes = function(e) {
        return e.video.every((e => e.segments.every((e => "size"in e))))
    }
    ,
    r._initializeManifest = function(e) {
        const t = this;
        return new Promise(wu((function(n, r) {
            const {manifest: i, isConfigRefresh: o} = e;
            return t._manifest = i,
            t._checkAVMismatch(i),
            Au(t._processVideoStreams(i.video), (function(e) {
                t._streams[Iu] = t._sortVideoStreams(e);
                const r = (e => {
                    if (!e || !e.length)
                        return [];
                    const t = (e => e.filter((e => "opus" === e.codecs && (!e.ambisonic_order || !se.browser.chromium || e.ambisonic_order <= 1))))(e)
                      , n = e.filter((e => "opus" !== e.codecs));
                    return se.browser.safari || se.iOS || se.iPadOS || !j().isTypeSupported('audio/mp4; codecs="opus"') || !t.length ? n : t
                }
                )(i.audio);
                t._streams[ku] = t._sortAudioStreams(r);
                for (let n = 0; n < t._streams[Iu].length; n++) {
                    let e = 0;
                    if (i.audio) {
                        const r = t._brain.getAudioIndexFromVideo(t._streams.video, t._streams.audio, n)
                          , i = t._streams[ku][r];
                        i && (e = i.avg_bitrate)
                    }
                    t._streams[Iu][n].audioBitrate = e
                }
                o || t._initDrm(t._streams[Iu], t._streams[ku], t._manifest.key_info),
                t._manifestContainsSegmentSizes(i) || t.resetBrain(),
                t.fire(Hi.STREAMS_LOADED, t._streams),
                n()
            }
            ))
        }
        )))
    }
    ,
    r._setUpSorcerer = function(e, t) {
        if (this.sorcerer && this.sorcerer.destroy(),
        this.sorcerer = new Wa(e,t),
        this.sorcerer.isInstanceofManagedMediaSource(this.sorcerer.mediaSource)) {
            const t = document.createElement("source");
            t.type = "video/mp4",
            t.src = URL.createObjectURL(this.sorcerer.mediaSource),
            e.appendChild(t);
            const {src: n, mime: r} = this._telecineVideo.externalDisplayFiles.AirPlay
              , i = document.createElement("source");
            i.type = r,
            i.src = n,
            e.appendChild(i)
        } else
            e.src = URL.createObjectURL(this.sorcerer.mediaSource);
        this.successfulSegments = this.sorcerer.getSuccessfulSegments(),
        this.failedSegments = this.sorcerer.getFailedSegments(),
        this._restartLoadSegmentsIntervalWithBackoff()
    }
    ,
    r._restartLoadSegmentsIntervalWithBackoff = function(e=!1) {
        this._restartLoadSegmentsInterval(500),
        clearTimeout(this._slowLoadSegmentTimeout),
        this._slowLoadSegmentTimeout = setTimeout(( () => {
            this._restartLoadSegmentsInterval(5e3)
        }
        ), 6e4),
        e && this._loadSegmentsIntervalTick()
    }
    ,
    r._restartLoadSegmentsInterval = function(e) {
        clearInterval(this._loadSegmentsInterval),
        this._loadSegmentsInterval = setInterval(( () => {
            this._loadSegmentsIntervalTick()
        }
        ), e)
    }
    ,
    r._getDuration = function(e=!1) {
        let t = e ? 1 / 0 : 0;
        for (const n in this._streams)
            this._streams[n].length && (t = Math[e ? "min" : "max"](t, this._streams[n][0].duration));
        return t
    }
    ,
    r._initialize = function(e) {
        return this._initializeManifest(e).then(( () => {
            this._setUpSorcerer(this._video, {
                duration: this._getDuration(),
                fetcherTimeout: 8e3,
                fetcherRetryAbortErrors: !1,
                disableMMS: this._options.disableMMS
            }),
            this.sorcerer.on("srcnotsupported", ( () => {
                this.fire(Hi.SCANNER_ERROR, {
                    reason: "this codec is not supported for mediasource playback"
                })
            }
            )),
            this._video.addEventListener(Ki, (e => {
                const t = !this._video.webkitCurrentPlaybackTargetIsWireless
                  , n = "closed" === this.sorcerer.readyState;
                t && n && this.fire(Hi.SCANNER_ERROR, {
                    reason: "MediaSource was closed during AirPlay, falling back to Native HLS playback."
                })
            }
            ));
            const e = this._getStartingStreamIndex();
            for (const t in this._streams)
                this._streams[t].forEach(( (e, n) => {
                    let r = this._getSegmentUrl(n, "init", t);
                    this._useRangeRequests(n, t) && this._streams[t][n].init_segment_range && (r = {
                        url: r,
                        byteRange: this._getRangeForSegment(n, "init", t)
                    }),
                    this.sorcerer.addStream(`${e.mime_type}; codecs="${this._streams[t][n].codecs}"`, r)
                }
                ));
            this.sorcerer.video.switchTo(e, !0, {
                reasonForSwitch: 7
            }),
            this.sorcerer.on("queued", this._handleQueued.bind(this)),
            this.sorcerer.on("downloadabort", this._handleAborted.bind(this)),
            this.sorcerer.on("appendbufferend", this._handleAppendBufferEnd.bind(this)),
            this.sorcerer.on("downloadstart", this._handleDownloadStart.bind(this)),
            this.sorcerer.on("downloadend", this._handleDownloadEnd.bind(this)),
            this.sorcerer.on("downloaderror", this._handleDownloadError.bind(this)),
            this.sorcerer.on("downloadtimeout", this._handleDownloadTimeout.bind(this)),
            this.sorcerer.on("quotaexceedederror", this._handleQuotaExceededError.bind(this)),
            this.sorcerer.video.on("streamchange", this._handleStreamChange.bind(this)),
            this.sorcerer.video.on("streamchangestart", this._handleStreamChangeStart.bind(this)),
            this.sorcerer.mediaSource.addEventListener("sourceended", ( () => {
                this.fire(Ui.PROGRESS)
            }
            ))
        }
        ))
    }
    ,
    r._getStartingStreamIndex = function() {
        if (null !== this._preloadStreamIndex)
            return this._preloadStreamIndex;
        let e = this._streams[Iu]
          , t = this.sorcerer.video.activeStreamIndex > 0 ? this.sorcerer.video.activeStreamIndex : 0;
        this._restrictedStreamIndexes.length && (e = this._restrictedStreamIndexes.map((e => this._streams[Iu][e])),
        t = this._restrictedStreamIndexes.includes(this.sorcerer.video.activeStreamIndex) ? this._restrictedStreamIndexes.indexOf(this.sorcerer.video.activeStreamIndex) : 0);
        const n = this._brain.getCurrentSpeed();
        n && (t = this._brain.getStreamFromSpeed(n, e));
        const r = e[t];
        return this._streams[Iu].indexOf(r)
    }
    ,
    r._sortVideoStreams = function(e) {
        const t = e.slice(0);
        return t.sort((function(e, t) {
            const n = e.width * e.height * e.avg_bitrate
              , r = t.width * t.height * t.avg_bitrate;
            return e.width === t.width && e.height === t.height ? e.framerate - t.framerate : n - r
        }
        )),
        t
    }
    ,
    r._sortAudioStreams = function(e) {
        const t = e.slice(0);
        return t.sort((function(e, t) {
            return e.avg_bitrate * e.channels - t.avg_bitrate * t.channels
        }
        )),
        t
    }
    ,
    r._useRangeRequests = function(e, t) {
        return !!this._streams[t][e].segments[0].range
    }
    ,
    r._getRangeForSegment = function(e, t, n) {
        return "init" === t ? this._streams[n][e].init_segment_range : this._streams[n][e].segments[t].range
    }
    ,
    r._getSegmentPriority = function(e, t, n=Iu) {
        return "init" === t ? 0 : this._streams[n][e].segments[t].start
    }
    ,
    r._getSegmentUrl = function(e, t, n=Iu, r=!1) {
        if ("init" === t && !this._streams[n][e].init_segment_url)
            return function(e) {
                return eo(e).buffer
            }(this._streams[n][e].init_segment);
        let i = this._baseUrl;
        const o = this._manifest.base_url && -1 !== this._manifest.base_url.indexOf("//");
        if (o && (i = this._manifest.base_url),
        this._manifest.base_url && !o && (i += this._manifest.base_url),
        this._streams[n][e].base_url && (i += this._streams[n][e].base_url),
        this._useRangeRequests(e, n))
            return i;
        if ("init" === t)
            return i += this._streams[n][e].init_segment_url,
            i;
        const s = this._streams[n][e].segments[t];
        s.url && (i += s.url);
        const a = "akfire_interconnect_quic" === this._telecineVideo.currentFile.metadata.cdn
          , u = -1 === i.indexOf("?") ? "?" : "&";
        return r && this.CMCDLogger && a && (i += `${u}${this.CMCDLogger.getLogAsQueryParam(s, n)}`),
        i
    }
    ,
    r._key = function(e, t, n) {
        return `${e}:${t}:${n}`
    }
    ,
    r._isFinalSegment = function(e, t, n) {
        return t === this._streams[n][e].segments.length - 1
    }
    ,
    r._getCurrentlyLoadingStreamsForSegment = function(e, t) {
        const n = []
          , r = this._streamsForSegment[e];
        if (!r)
            return n;
        for (let i = 0; i < r.length; i++)
            this._waitingOnSet.has(this._key(r[i], e, t)) && n.push(r[i]);
        return n
    }
    ,
    r.getCurrentStream = function(e="video") {
        return this._getCurrentStream(0, e)
    }
    ,
    r._getCurrentStream = function(e=0, t=Iu) {
        return void 0 !== this.sorcerer && (e = this.sorcerer[t].activeStreamIndex),
        this._streams[t][e]
    }
    ,
    r._getStreamIndexToLoadAndSwitchReason = function(e) {
        let t = this._streams[Iu];
        const n = this.video && this.video.metadata.percentShown ? this.video.metadata.percentShown : null;
        if (t = this._brain.filterStreams(t, this._video.clientWidth, this._video.clientHeight, n),
        0 === t.length)
            return Promise.resolve({
                index: !1,
                reasonForSwitch: null
            });
        if (this._switching[Iu])
            return Promise.resolve({
                index: !1,
                reasonForSwitch: null
            });
        const r = t[t.length - 1];
        if (r.id !== this._lastTargetStreamId) {
            this._lastTargetStreamId = r.id;
            const e = {
                index: this._streams[Iu].indexOf(r),
                streams: this._streams[Iu]
            };
            this.fire(Hi.STREAM_TARGET_CHANGE, e)
        }
        const i = this._getCurrentStream();
        return this._brain.shouldPowerUp(t, i, e).then((e => !1 === e.index ? this._brain.shouldPowerDown(t, i).then((e => !1 === e.index ? {
            index: e.index,
            reasonForSwitch: e.reasonForSwitch
        } : {
            index: this._streams[Iu].indexOf(t[e.index]),
            reasonForSwitch: e.reasonForSwitch
        })) : {
            index: this._streams[Iu].indexOf(t[e.index]),
            reasonForSwitch: e.reasonForSwitch
        }))
    }
    ,
    r._loadSegmentsForType = function(e=Iu) {
        return this.sorcerer.allowSegmentRequests ? this._getStreamIndexToLoadAndSwitchReason(!1).then((t => {
            let {index: n, reasonForSwitch: r} = t
              , i = {
                reasonForSwitch: r
            };
            e === ku && (!1 === n && (n = this.sorcerer[Iu].activeStreamIndex),
            n = this._brain.getAudioIndexFromVideo(this._streams.video, this._streams.audio, n),
            this.sorcerer[ku].activeStreamIndex === n && (n = !1));
            let o = !1;
            !1 !== n && (o = n > this.sorcerer[e].activeStreamIndex,
            this._switching[e] = !0,
            this.sorcerer[e].switchTo(n, !0, i).then(( () => {
                this._switching[e] = !1
            }
            )).catch(console.error));
            let s = o;
            const a = "auto" === this._preload && !this._startedPlaying
              , u = this._brain.getSegmentsToLoad(s, e, this._getCurrentStream(), a)
              , c = this.sorcerer[e].activeStreamIndex;
            for (let l = 0; l < u.length; l++) {
                const t = this._getSegmentUrl(c, u[l], e, !0)
                  , n = this._getCurrentlyLoadingStreamsForSegment(u[l], e);
                if (n.length > 1)
                    continue;
                if (1 === n.length && c <= n[0])
                    continue;
                const r = this._isFinalSegment(c, u[l], e)
                  , i = {
                    stream: c,
                    segment: u[l],
                    type: e
                }
                  , o = this.sorcerer[e].streams[c];
                let s = t;
                this._useRangeRequests(c, e) && (s = {
                    url: s,
                    byteRange: this._getRangeForSegment(c, u[l], e)
                });
                const a = this._getSegmentPriority(c, u[l], e)
                  , d = e === Iu;
                let h = null;
                0 === c && e === Iu && (h = 16e3);
                let f = null;
                try {
                    f = this._streams[e][c].segments[u[l]].size
                } catch (e_) {}
                o.addSegment(s, {
                    identifier: i,
                    isFinalSegment: r,
                    priority: a,
                    includeWithBandwidthChecks: d,
                    timeout: h,
                    size: f
                }).catch((e => {}
                ))
            }
        }
        )).catch((e => {
            throw e
        }
        )) : Promise.resolve()
    }
    ,
    r._loadPreloadSegments = function() {
        for (const e in this._streams) {
            if (0 === this._streams[e].length)
                continue;
            let t = 0;
            const n = this._brain.getSegmentsToLoad(!1, e, this._getCurrentStream());
            n.length > 0 && (t = n[0]);
            let r = this._preloadSegmentStreamIndex;
            e === ku && (r = this._brain.getAudioIndexFromVideo(this._streams.video, this._streams.audio, this._preloadSegmentStreamIndex));
            const i = this._key(r, t, e);
            if (this._waitingOnSet.has(i))
                continue;
            const o = this._getSegmentUrl(r, t, e)
              , s = this._isFinalSegment(r, t, e)
              , a = this.sorcerer[e].streams[r]
              , u = {
                stream: r,
                segment: t,
                type: e
            }
              , c = !0;
            let l = o;
            this._useRangeRequests(r, e) && (l = {
                url: l,
                byteRange: this._getRangeForSegment(r, t, e)
            }),
            a.addSegment(l, {
                identifier: u,
                isFinalSegment: s,
                loadOnly: c,
                priority: 0
            }).catch((e => {}
            ))
        }
    }
    ,
    r._loadSegments = function() {
        const e = this._video.webkitCurrentPlaybackTargetIsWireless
          , t = "closed" === this.sorcerer.readyState;
        return e || t ? Promise.resolve() : this._onReady && this._onReady.then(( () => {
            const e = [];
            for (const t in this._streams)
                this._streams[t].length > 0 && e.push(this._loadSegmentsForType(t));
            return Promise.all(e)
        }
        ))
    }
    ,
    r._handleQueued = function(e) {
        this._waitingOnSet.add(this._key(e.stream, e.segment, e.type)),
        this._streamsForSegment[e.segment] || (this._streamsForSegment[e.segment] = []),
        -1 === this._streamsForSegment[e.segment].indexOf(e.stream) && this._streamsForSegment[e.segment].push(e.stream)
    }
    ,
    r._clearWaitingOn = function(e) {
        (this._streamsForSegment[e.segment] || []).forEach((t => {
            this._waitingOnSet.delete(this._key(t, e.segment, e.type))
        }
        ))
    }
    ,
    r._handleAborted = function(e) {
        this._streamsForSegment[e.segment] && this._clearWaitingOn(e)
    }
    ,
    r._handleAppendBufferEnd = function(e) {
        this.fire(Hi.APPEND_BUFFER_END, {
            identifier: e
        }),
        this.preloadStreamIndex = null,
        this._restartLoadSegmentsIntervalWithBackoff(),
        this._checkSwitchUp && e.stream === this._lastStreamIndex && (this._checkSwitchUp = !1,
        this._clearBufferAtTime = this._streams[Iu][e.stream].segments[e.segment].start),
        this._streamsForSegment[e.segment] && this._clearWaitingOn(e);
        const t = this._brain.canPlayFromTimeInStream(this._timeToSeekTo, this._getCurrentStream());
        null !== this._timeToSeekTo && this._resolveSeek && t && (this._resolveSeek(this._timeToSeekTo),
        this._resolveSeek = null),
        this._gapJumper && this._gapJumper.onSegmentAppended()
    }
    ,
    r._handleDownloadStart = function(e) {
        this.fire(Hi.DOWNLOAD_START, {
            identifier: e
        })
    }
    ,
    r._handleDownloadEnd = function(e, t) {
        this.fire(Hi.DOWNLOAD_END, {
            identifier: e,
            data: t
        })
    }
    ,
    r._handleDownloadError = function(e, t) {
        this._clearWaitingOn(e);
        let n = Hi.DOWNLOAD_ERROR;
        410 === t && (n = Hi.MEDIA_URL_EXPIRED),
        502 === t && this.video.metadata.drm && (n = Hi.DRM_FAILURE),
        this.fire(n, {
            identifier: e,
            status: t
        })
    }
    ,
    r._handleDownloadTimeout = function(e, t) {
        this.fire(Hi.DOWNLOAD_TIMEOUT, {
            identifier: e,
            data: t
        }),
        this._streamsForSegment[e.segment] && this._clearWaitingOn(e),
        e.type === Iu ? this._switching[Iu] = !1 : e.type === ku && (this._switching[ku] = !1)
    }
    ,
    r._handleQuotaExceededError = function(e) {
        this.fire(Hi.QUOTA_EXCEEDED_ERROR, {
            buffered: e
        })
    }
    ,
    r._handleStreamChangeStart = function(e, t) {
        const n = {
            previousStreamIndex: this._manifest.video.indexOf(this._streams[Iu][e]),
            index: this._manifest.video.indexOf(this._streams[Iu][t]),
            streams: this._manifest.video
        };
        this.fire(Hi.STREAM_CHANGE_START, n)
    }
    ,
    r._handleStreamChange = function(e, t) {
        var n;
        if (null == (n = this._manifest) || !n.video)
            return;
        e > this._lastStreamIndex && this.currentTime > 0 && (this._checkSwitchUp = !0),
        this._lastStreamIndex = e;
        const r = {
            index: this._manifest.video.indexOf(this._streams[Iu][e]),
            streams: this._manifest.video,
            metadata: t
        };
        this.fire(Hi.STREAM_CHANGE, r)
    }
    ,
    r._initDrm = function(e=[], t=[], n={}) {
        const r = this._telecineVideo.drmHandler;
        if (!r)
            return;
        const i = function(e, t) {
            const n = {
                audio: e.map((e => `${e.mime_type};codecs="${e.codecs}"`)),
                video: []
            };
            for (let r = 0; r < t.length; r++) {
                const [e,i] = t[r].codecs.split(",");
                n.video[r] = `${t[r].mime_type};codecs="${e}"`,
                i && n.audio.push(`audio/mp4;codecs="${i}"`)
            }
            return n
        }(t, e);
        r.init(this, i, n).catch((e => (e === So && this.fire(Hi.NO_SUPPORTED_CDM),
        Promise.reject(e)))),
        r.setFallbackCallback(( () => {
            this.paused || (this._video.pause(),
            this.once(Hi.CURRENT_FILE_CHANGE, ( () => {
                this.play()
            }
            )))
        }
        ))
    }
    ,
    r._setupCMCDLogger = function() {
        var e;
        (null != (e = this._options.tests) && null != (e = e.cmcd) && e.group || this._options.enableCMCD) && (this.CMCDLogger = new au(this,this._options.sessionMetadata))
    }
    ,
    r._loadMediaManifest = function() {
        return import("./media-manifest.module.js")
    }
    ,
    l(n, [{
        key: "preload",
        get: function() {
            return this._preload
        },
        set: function(e) {
            this._handlePreloadChanged(this._preload, e),
            this._preload = e
        }
    }, {
        key: "videoElement",
        get: function() {
            return this._video
        }
    }, {
        key: "videoWidth",
        get: function() {
            const e = this._getCurrentStream();
            return e ? e.width : this._video.videoWidth
        }
    }, {
        key: "videoHeight",
        get: function() {
            const e = this._getCurrentStream();
            return e ? e.height : this._video.videoHeight
        }
    }, {
        key: "restrictedStreamIndexes",
        get: function() {
            return this._restrictedStreamIndexes
        },
        set: function(e) {
            this._restrictedStreamIndexes.join(",") !== e.join(",") && (this._restrictedStreamIndexes = e,
            this._onReady.then(( () => this.lockStreamIndexes())).catch(console.error))
        }
    }, {
        key: "preloadStreamIndex",
        get: function() {
            return this._preloadStreamIndex
        },
        set: function(e) {
            this._preloadStreamIndex = e;
            const t = null !== e ? [this._preloadStreamIndex] : this._restrictedStreamIndexes;
            this._brain.lock(t)
        }
    }, {
        key: "currentTime",
        get: function() {
            return null !== this._timeToSeekTo ? this._timeToSeekTo : this._video.currentTime
        },
        set: function(e) {
            (this._startedPlaying || 0 !== e) && (this._hasAudioVideoMismatch && this._audioDuration && e > this._audioDuration - 1 && !this._brain.isTimeInBuffer(e, this._video.buffered, this._video.duration) && (e = this._audioDuration - 1),
            this.seekToTime(e))
        }
    }, {
        key: "downloadSpeed",
        get: function() {
            return this._lastDownloadBitrate
        }
    }, {
        key: "brainDebug",
        get: function() {
            const e = this.sorcerer && this._brain && this._brain.getCurrentSpeed ? this._brain.getCurrentSpeed() : null;
            let t = this.sorcerer && this.sorcerer.getResponseSpeeds ? this.sorcerer.getResponseSpeeds() : null;
            return t = t ? t.slice(-20) : [],
            {
                currentSpeed: e,
                responseSpeeds: t
            }
        }
    }, {
        key: "isLowerProfileAvailable",
        get: function() {
            return this.sorcerer ? this.sorcerer[Iu].activeStreamIndex > 0 : null
        }
    }, {
        key: "videoStreams",
        get: function() {
            return this._streams[Iu]
        }
    }], [{
        key: "displayName",
        get: function() {
            return "MediaSourceScanner"
        }
    }, {
        key: "supportsMse",
        get: function() {
            return !0
        }
    }, {
        key: "supportsLive",
        get: function() {
            return !1
        }
    }, {
        key: "supportedVideoTypes",
        get: function() {
            return [Mi.dash, Mi.dashMpd]
        }
    }])
}(Oo)
  , Pu = function() {
    function e(e) {
        this._scanner = e,
        this._currentTime = 0,
        this._latencyInterval = setInterval(this._onLatencyInterval.bind(this), 500)
    }
    var t = e.prototype;
    return t.destroy = function() {
        clearInterval(this._latencyInterval)
    }
    ,
    t._onLatencyInterval = function() {
        const e = this._scanner.videoElement
          , t = this._scanner.getCurrentStream();
        if (!e || !t)
            return;
        this._currentTime = e.currentTime;
        const n = this._computeLatency();
        null !== n && (this._latency = n,
        this._scanner.fire(Bi.LATENCY_UPDATED, n),
        this._scanner.lowLatencyMode && (se.browser.ie || se.browser.safari || null !== this._scanner.presentationDelay && (e.playbackRate = 1)))
    }
    ,
    t._estimateLiveEdge = function() {
        const e = this._scanner.getCurrentStream();
        return e ? e.edge + e.age : null
    }
    ,
    t._computeLatency = function() {
        const e = this._estimateLiveEdge();
        return null === e || 0 === this._currentTime ? null : e - this._currentTime
    }
    ,
    t._getForwardBufferLength = function() {
        const e = this._scanner.videoElement
          , t = this._scanner.getCurrentStream();
        if (!e || !t)
            return 0;
        const n = e.buffered.length;
        return n ? e.buffered.end(n - 1) : t.edge - this._currentTime
    }
    ,
    l(e, [{
        key: "latency",
        get: function() {
            return this._latency
        }
    }, {
        key: "liveSyncPosition",
        get: function() {
            const e = this._estimateLiveEdge()
              , t = this._scanner.presentationDelay
              , n = this._scanner.getCurrentStream();
            return null === e || null === t || null === n ? 0 : e - t - this.edgeStalled
        }
    }, {
        key: "edgeStalled",
        get: function() {
            const e = this._scanner.getCurrentStream();
            if (!e)
                return 0;
            const t = 3 * (this._scanner.lowLatencyMode && e.partTargetDuration || e.targetDuration);
            return Math.max(e.age - t, 0)
        }
    }])
}();
const Du = [1, 2, 5];
let Lu = function(e) {
    function t(t, n={}) {
        var r;
        return (r = e.call(this, t, n) || this)._UPSHIFT_BANDWIDTH_THRESHOLD = .4,
        r._DOWNSHIFT_BANDWIDTH_THRESHOLD = .6,
        r.consecutiveStreamIndex = {},
        r.isNewPlayback = !0,
        r
    }
    _(t, e);
    var n = t.prototype;
    return n.optimalStream = function(e, t) {
        var n, r;
        this.isNewPlayback && ((null == (r = this.scanner.sorcerer) ? void 0 : r.getResponseSpeeds().length) >= 2 && (this.isNewPlayback = !1));
        if (1 === e.length)
            return {
                index: 0,
                reasonForSwitch: 6
            };
        if (this.isNewPlayback) {
            let t = 0
              , n = 0
              , r = this.scanner.videoElement.clientHeight
              , i = [];
            for (let o = 0; o < e.length; o++) {
                let s = e[o].height;
                i.push(s),
                s < r && s > n && (t = o,
                n = e[o].height)
            }
            return t = Math.max(0, t - 1),
            {
                index: t,
                reasonForSwitch: 4
            }
        }
        const i = this.getCurrentSpeed();
        let o = t
          , s = t;
        for (let f = 0; f < e.length; f++)
            i * this._UPSHIFT_BANDWIDTH_THRESHOLD > e[f].bandwidth && (o = f),
            i * this._DOWNSHIFT_BANDWIDTH_THRESHOLD > e[f].bandwidth && (s = f);
        const a = t < o ? o : s;
        this._clearConsecutiveStreamIndexes(a),
        this.consecutiveStreamIndex[a]++;
        const u = this.scanner.lowLatencyMode ? .5 : 1.5
          , c = this.scanner.segmentLength * u
          , l = this.scanner.videoElement
          , d = l.buffered
          , h = null == (n = this._options.mediaSourceScanner) ? void 0 : n.droppedFrameSwitchPercent;
        return d && 0 !== d.length ? d.end(d.length - 1) - l.currentTime < c ? {
            index: 0 !== t ? t - 1 : 0,
            reasonForSwitch: 1
        } : t > 0 && !isNaN(h) && this.hasTooManyDroppedFrames(t, this.scanner.getCurrentStream(), h) ? (this.blacklist(t),
        this.scanner.fire(Hi.DROPPED_FRAME_PERCENT_EXCEEDED),
        {
            index: t - 1,
            reasonForSwitch: 2
        }) : this.consecutiveStreamIndex[a] > 2 && a !== t ? {
            index: a,
            reasonForSwitch: 3
        } : {
            index: t,
            reasonForSwitch: null
        } : {
            index: 0,
            reasonForSwitch: 5
        }
    }
    ,
    n.getCurrentSpeed = function() {
        var e;
        return null == (e = this.scanner.sorcerer) ? void 0 : e.getCurrentSpeed({
            type: "average",
            howMany: 5,
            weights: Du
        })
    }
    ,
    n._clearConsecutiveStreamIndexes = function(e) {
        this.consecutiveStreamIndex[e] || (this.consecutiveStreamIndex[e] = 0);
        for (const t in this.consecutiveStreamIndex)
            this.consecutiveStreamIndex.hasOwnProperty(t) && parseInt(t, 10) !== e && (this.consecutiveStreamIndex[t] = 0)
    }
    ,
    n.getAvailabilityStart = function(e, t) {
        return this._getSegmentAvailabilityStart(e, t.edge)
    }
    ,
    n.getAvailabilityEnd = function(e, t) {
        return this._getSegmentAvailabilityEnd(e, t.edge)
    }
    ,
    n.canPlayFromTimeInStream = function(e, t) {
        return !!t && this.isTimeInBuffer(e, this.scanner._video.buffered, this.scanner._video.duration)
    }
    ,
    n.getSegmentsToLoad = function(e, t, n) {
        var r, i, o;
        const {currentTime: s, liveTailTime: a, sorcerer: u, bufferTarget: c, atLiveEdge: l} = this.scanner
          , d = null == (r = u[t]) || null == (r = r.sourceBuffer) ? void 0 : r.buffered
          , h = null != d && d.length ? d.start(d.length - 1) : 0
          , f = _e(Math.max(s, h), d);
        if (!e && f >= c)
            return [];
        const _ = Math.max(s, a)
          , p = l ? n.edge : _
          , v = this._getSegmentAvailabilityStart(p, n.edge)
          , m = this._getSegmentAvailabilityEnd(p, n.edge)
          , g = this.scanner.lowLatencyMode && (null == (i = n.parts) ? void 0 : i.length)
          , E = [].concat(T(n.segments), T(null !== (o = n.parts) && void 0 !== o ? o : []))
          , y = (g ? n.parts : E).filter((t => !!t.uri && (e || !this.scanner.isSegmentAdded(t)) && !(t.end < v || t.start > m)));
        return g && y.forEach(( (e, t) => {
            for (; e = e.dependentOn; )
                y.includes(e) || this.scanner.isStreamSegmentAdded(e) || y.splice(t, 0, e)
        }
        )),
        u[t].activeStreamIndex,
        y
    }
    ,
    n._getSegmentAvailabilityStart = function(e, t) {
        const n = t - this._getPresentationDelay();
        return Math.max(0, Math.min(e, n))
    }
    ,
    n._getSegmentAvailabilityEnd = function(e, t) {
        const n = e + this.scanner.bufferTarget;
        return Math.min(n, t)
    }
    ,
    n._getPresentationDelay = function() {
        return this.scanner.presentationDelay || this.scanner.manifest.presentationDelay
    }
    ,
    l(t, [{
        key: "displayName",
        get: function() {
            return "Live"
        }
    }])
}(Ga);
const Ou = ["disabled", "hidden", "showing"]
  , Cu = ["subtitles", "captions", "descriptions", "chapters", "metadata"]
  , Nu = ["ar", "fa", "he", "iw", "ku", "ps", "sd", "ur", "yi"]
  , Mu = new WeakMap
  , xu = new WeakMap;
let Uu = function(e) {
    function t({kind: t, src: n=null, label: r="", language: i="", id: o=Ie(), provenance: s=""}, a) {
        var u;
        if (u = e.call(this) || this,
        -1 === Cu.indexOf(t))
            throw _o(12, "SYNTAX_ERR", "Syntax Error");
        return Object.defineProperties(u, {
            kind: {
                value: t,
                enumerable: !0
            },
            label: {
                value: r,
                enumerable: !0
            },
            language: {
                value: i,
                enumerable: !0
            },
            id: {
                value: `${o}`,
                enumerable: !0
            },
            rtl: {
                value: -1 !== Nu.indexOf(i.substr(0, 2)),
                enumerable: !0
            },
            provenance: {
                value: s,
                enumerable: !0
            }
        }),
        u.video = a,
        u.src = n,
        u._modeHasBeenSet = !1,
        Mu.set(u, "disabled"),
        u
    }
    return _(t, e),
    t.prototype.dispatchEvent = function(e) {
        this.fire(e, {
            target: this
        })
    }
    ,
    l(t, [{
        key: "mode",
        get: function() {
            return Mu.get(this)
        },
        set: function(e) {
            if (Ou.indexOf(e) > -1) {
                if (this._modeHasBeenSet = !0,
                Mu.get(this) === e)
                    return;
                Mu.set(this, e),
                this.video.currentScanner && this.video.currentScanner.setModeForTrack(this, e),
                this.dispatchEvent("modechange")
            }
        }
    }, {
        key: "src",
        get: function() {
            return xu.get(this)
        },
        set: function(e) {
            xu.set(this, e),
            this.video.fire(Hi.TEXT_SRC_UPDATE, this)
        }
    }, {
        key: "cues",
        get: function() {
            return this.video.currentScanner ? this.video.currentScanner.getCuesForTrack(this) : []
        }
    }, {
        key: "activeCues",
        get: function() {
            return this.video.currentScanner ? this.video.currentScanner.getActiveCuesForTrack(this) : []
        }
    }, {
        key: "trackElement",
        get: function() {
            return document.getElementById(`telecine-track-${this.id}`)
        }
    }])
}(Pn);
function Fu(e) {
    var t = /^(?:(\d{2,}):)?(\d{2}):(\d{2})[,.](\d{3})$/.exec(e);
    if (!t)
        return -1;
    var n = parseInt(t[4], 10) / 1e3;
    return n += parseInt(t[3], 10),
    t[2] && (n += 60 * parseInt(t[2], 10)),
    t[1] && (n += 60 * parseInt(t[1], 10) * 60),
    n
}
function Vu(e) {
    var t = 0
      , n = e.split(/(?:(?:\r\n|\n){2,})/)
      , r = []
      , i = null;
    do {
        0 === t && /^\uFEFF?WEBVTT(?: .*)?/.test(n[t]) && t++,
        (i = /^(?:(.*)(?:\r\n|\n))?([\d:,.]+) --> ([\d:,.]+)(.*)?(?:\r\n|\n)([\s\S]*)/.exec(n[t])) && r.push({
            startTime: Fu(i[2]),
            endTime: Fu(i[3]),
            text: i[5]
        }),
        t++
    } while (t < n.length);
    return r
}
function ju(e, t, n) {
    return n ? t ? t(e) : e : (e && e.then || (e = Promise.resolve(e)),
    t ? e.then(t) : e)
}
function Hu(e, t) {
    try {
        var n = e()
    } catch (e_) {
        return t(e_)
    }
    return n && n.then ? n.then(void 0, t) : n
}
function Bu(e, t) {
    return e && e.then ? e.then(t) : t(e)
}
function Xu() {}
function Wu(e, t) {
    var n = e();
    return n && n.then ? n.then(t) : t(n)
}
function qu(e) {
    return function() {
        for (var t = [], n = 0; n < arguments.length; n++)
            t[n] = arguments[n];
        try {
            return Promise.resolve(e.apply(this, t))
        } catch (e_) {
            return Promise.reject(e_)
        }
    }
}
function Gu(e, t) {
    if (!t)
        return e && e.then ? e.then(Xu) : Promise.resolve()
}
const Ku = se.browser.ie || se.browser.edge ? .5 : .2
  , Yu = 8e3;
let $u = function(e) {
    function t(t, n={}) {
        var r, i, o, s, a, u, c;
        return (c = e.call(this, t, n) || this)._playInitiated = !1,
        c._captionsVisible = !1,
        c._captionsLoading = !1,
        c._atLiveEdge = !0,
        c._atLiveTail = !1,
        c._STREAM_SWITCH_CHECK_INTERVAL = 2e3,
        c._DOWN_SHIFT_CHECK_INTERVAL = 1e4,
        c.reset(),
        c.defaultPresentationDelay = null !== (r = n.presentationDelay) && void 0 !== r ? r : n.lowLatencyMode ? 3 : 12,
        c.defaultBufferTarget = n.lowLatencyMode ? 3 : 12,
        c.bufferTarget = c.defaultBufferTarget,
        c.presentationDelay = c.defaultPresentationDelay,
        c.lowLatencyMode = null !== (i = n.lowLatencyMode) && void 0 !== i && i,
        c.disableDeltaUpdates = null !== (o = n.disableDeltaUpdates) && void 0 !== o && o,
        c._preloadStreamIndex = null,
        Object.defineProperty(c, "eventIsLowLatency", {
            value: null !== (s = n.lowLatencyMode) && void 0 !== s && s,
            writable: !1
        }),
        Object.defineProperty(c, "eventHasDVREnabled", {
            value: null !== (a = n.dvrEnabled) && void 0 !== a && a,
            writable: !1
        }),
        c._timeoutTest = null == (u = c._options.tests) || null == (u = u.llhls_timeout) ? void 0 : u.group,
        window.addEventListener("online", ( () => {
            c.play()
        }
        )),
        c
    }
    _(t, e),
    t.supported = function(e) {
        const t = j(e);
        return void 0 !== t && t.isTypeSupported
    }
    ;
    var n = t.prototype;
    return n.deactivate = function() {
        e.prototype.deactivate.call(this),
        this.reset()
    }
    ,
    n.reset = function() {
        var e, t, n;
        null == (e = this._sorcerer) || e.destroy(),
        null == (t = this._manifestLoader) || t.stop(),
        null == (n = this._latencyController) || n.destroy(),
        this._videoReady = fe(),
        this._sorcerer = null,
        this._streams = {},
        this._streams.video = [],
        this._streams.audio = [],
        this._lastStreamIndex = 0,
        this._isOnline = !1,
        this._hasLiveEventEnded = !1,
        this._timeSinceLastStreamSwitchCheck = 0,
        this._timeSinceLastDownShift = Number.NEGATIVE_INFINITY,
        this._lastStallCurrentTime = -1,
        this._timeToSeekTo = null,
        this._resolveSeek = null,
        this._abr = new Lu(this,this._options),
        this._latencyController = new Pu(this),
        this._restrictedStreamIndexes = [],
        this._preloadStreamIndex = null,
        this._switching = {},
        this._segmentsAdded = {},
        this._captionsAddedToTextTrack = {},
        this._captionsAddedToTranscript = {},
        this._fetchedCues = {}
    }
    ,
    n.endLive = function() {
        var t;
        this._isOnline = !1,
        this._hasLiveEventEnded = !0,
        this.eventHasDVREnabled && !this.atLiveEdge || (null == (t = this._manifestLoader) || t.stop(),
        this._sorcerer && (this._sorcerer.abortFetches(),
        this._sorcerer.endOfStream()),
        this.eventHasDVREnabled || e.prototype.deactivate.call(this),
        this.fire(Ui.ENDED))
    }
    ,
    n._signalOnline = function() {
        this._isOnline || (this._isOnline = !0,
        this.fire(Bi.STREAM_ONLINE))
    }
    ,
    n._signalOffline = function() {
        this._isOnline && (this._isOnline = !1,
        this.fire(Bi.STREAM_OFFLINE))
    }
    ,
    n._setConnection = function(e) {
        e ? this._signalOnline() : this._signalOffline()
    }
    ,
    n._loadManifest = function(e) {
        try {
            const t = this;
            if (t._hasLiveEventEnded)
                return ju();
            t._manifestLoader && (t._manifestLoader.stop(),
            t._manifestLoader.off());
            let n = [t._loadMediaManifest()];
            return t.video.metadata.p2pReady && n.push(t.video.metadata.p2pReady),
            ju(Promise.allSettled(n), (function([n]) {
                const {M3U8Loader: r, PLAYLIST_UPDATE: i, PLAYLIST_ERROR: o, convertTsCodecs: s} = n.value;
                return t._manifestLoader = new r({
                    disableDeltaUpdates: t.disableDeltaUpdates
                }),
                t._manifestLoader.lowLatencyMode = t.lowLatencyMode,
                t._manifestLoader.dvrEnabled = t.eventHasDVREnabled,
                t._manifestLoader.on(i, t._onPlaylistUpdate.bind(t)),
                t._manifestLoader.on(o, (e => {
                    t._signalOffline()
                }
                )),
                Bu(Hu((function() {
                    const n = t.video.metadata.playlistRefreshUrl;
                    return ju(t._manifestLoader.start(e, n), (function(e) {
                        t._manifest = e,
                        t._signalOnline()
                    }
                    ))
                }
                ), (function(e) {
                    throw t._signalOffline(),
                    t.endLive(),
                    e
                }
                )), (function(e) {
                    t._streams.video = zu(function(e) {
                        return e.filter((t => t.codecs.split(".")[0] === e[0].codecs.split(".")[0]))
                    }(function(e) {
                        const t = e.slice(0);
                        return t.sort((function(e, t) {
                            const n = e.width * e.height * e.avg_bitrate
                              , r = t.width * t.height * t.avg_bitrate;
                            return e.width === t.width && e.height === t.height ? e.framerate - t.framerate : n - r
                        }
                        )),
                        t
                    }(t._manifest.video))),
                    t._streams.audio = zu(w(I(t._streams.video, ( ({audio: e}) => e))));
                    const {index: n, reasonForSwitch: r} = t._getStream("video", !0);
                    let i = {
                        reasonForSwitch: r
                    };
                    return ju(t._manifestLoader.switchTo("video", n), (function() {
                        let e, r = [];
                        if (t._streams.audio.length) {
                            let {index: n} = t._getStream("audio", !0);
                            e = n,
                            r.push(t._manifestLoader.switchTo("audio", e))
                        }
                        if (t.manifest.captions && t.manifest.captions.length > 0) {
                            const {index: e} = t._getStream("subtitles", !0);
                            r.push(t._manifestLoader.switchTo("subtitles", e))
                        }
                        return ju(Promise.all(r), (function() {
                            var r, o;
                            null == (r = t._sorcerer) || r.destroy(),
                            t._sorcerer = new Wa(t._video,{
                                fetcherRetryAbortErrors: !1,
                                fetcherTimeout: Yu,
                                disableMMS: t._options.disableMMS
                            }),
                            t._sorcerer.initFrameDropper(),
                            t._streams.video.forEach((e => {
                                t._sorcerer.addStream(s(io(t._manifestLoader.activeStream("video").mimeType, e.codecs)), e.initSegment)
                            }
                            )),
                            t._streams.audio.forEach((e => {
                                t._sorcerer.addStream(s(io(t._manifestLoader.activeStream("audio").mimeType, e.codecs)), e.initSegment)
                            }
                            )),
                            t.fire(Hi.STREAMS_LOADED, t._streams),
                            t.manifest.captions && t.manifest.captions.length > 0 && (t.manifest.captions.forEach(t._loadTextTrack.bind(t)),
                            t.fire(Hi.TEXT_TRACKS_AVAILABLE)),
                            t._setUpMediaSorcererEvents(),
                            t._sorcerer.video.switchTo(n, !1, i),
                            t._streams.audio.length && (null == (o = t._sorcerer.audio) || o.switchTo(e, !1))
                        }
                        ))
                    }
                    ))
                }
                ))
            }
            ))
        } catch (e_) {
            return Promise.reject(e_)
        }
    }
    ,
    n._refreshManifest = function() {
        try {
            const e = this;
            return ju(function(e) {
                if (e && e.then)
                    return e.then(Xu)
            }(Hu((function() {
                return ju(e._manifestLoader.update(), (function() {
                    e._signalOnline()
                }
                ))
            }
            ), (function() {
                e._signalOffline()
            }
            ))))
        } catch (e_) {
            return Promise.reject(e_)
        }
    }
    ,
    n._setUpMediaSorcererEvents = function() {
        this._sorcerer.video.on("streamchange", this._handleStreamChange.bind(this)),
        this._sorcerer.video.on("streamchangestart", this._handleStreamChangeStart.bind(this)),
        this._sorcerer.on("downloadend", this._handleDownloadEnd.bind(this)),
        this._sorcerer.on("downloadtimeout", this._handleDownloadTimeout.bind(this)),
        this._sorcerer.on("downloadabort", this._handleDownloadAbort.bind(this)),
        this._sorcerer.on("appendbufferend", this._handleBufferAppend.bind(this))
    }
    ,
    n._handleDownloadEnd = function(e, t) {
        if (e && e.isInitSegmentRequest)
            return;
        const n = this._getCurrentStream();
        t.extraContext = {
            liveAvail: {
                start: this._abr.getAvailabilityStart(this.currentTime, n),
                end: this._abr.getAvailabilityEnd(this.currentTime, n)
            }
        },
        this.fire(Hi.DOWNLOAD_END, {
            identifier: e,
            data: t
        })
    }
    ,
    n._handleDownloadTimeout = function(e, t) {
        e && e.isInitSegmentRequest || (this._key(e),
        this._clearSegment(e),
        this._switching[e.type] = !1,
        this.fire(Hi.DOWNLOAD_TIMEOUT, {
            identifier: e,
            data: t
        }))
    }
    ,
    n._handleDownloadAbort = function(e) {
        e && e.isInitSegmentRequest || (this._key(e),
        this._clearSegment(e))
    }
    ,
    n._handleStreamChangeStart = function(e, t) {
        const n = {
            previousStreamIndex: this._streams.video.indexOf(this._streams.video[e]),
            index: this._streams.video.indexOf(this._streams.video[t]),
            streams: this._streams.video
        };
        this.fire(Hi.STREAM_CHANGE_START, n)
    }
    ,
    n._handleStreamChange = function(e, t={}) {
        this.fire(Hi.STREAM_CHANGE, {
            index: e,
            streams: this._streams.video,
            metadata: t
        })
    }
    ,
    n._firstBufferAheadIndex = function(e, t) {
        for (let n = 0; n < (null == t ? void 0 : t.length); n++)
            if (t.start(n) > e)
                return n
    }
    ,
    n._handleBufferAppend = function(e) {
        var t;
        const {type: n, stream: r} = e
          , i = this.sorcerer[n].sourceBuffer.buffered
          , o = this._getSegmentById(e);
        if (o && i.length && (this._streams[n][r].playlist.timeOffset = i.end(i.length - 1) - (o.end - o.timeOffset)),
        null === this._timeToSeekTo || !this._resolveSeek)
            return;
        const s = this._firstBufferAheadIndex(this.currentTime, i)
          , a = null !== (t = null == i ? void 0 : i.start(s)) && void 0 !== t ? t : 0
          , u = _e(a, i);
        if (void 0 !== s && u > this.bufferTarget)
            return Number((a - this.currentTime).toFixed(3)),
            void (this.currentTime = a);
        this._timeToSeekTo < this.liveTailTime && (this._timeToSeekTo = this.liveTailTime),
        this._abr.canPlayFromTimeInStream(this._timeToSeekTo, this._getCurrentStream()) && (this._resolveSeek(this._timeToSeekTo),
        this._resolveSeek = null)
    }
    ,
    n._key = function({type: e, segment: t, part: n}) {
        return `${e}_${t}_${n}`
    }
    ,
    n._getSegmentById = function({type: e, stream: t, segment: n, part: r}) {
        const i = this._streams[e][t].getSegmentBySN(n);
        return (null == i ? void 0 : i.getPart(r)) || i
    }
    ,
    n._clearSegment = function(e) {
        if (e.part > 0) {
            const t = g(g({}, e), {}, {
                part: e.part - 1
            });
            this._clearSegment(t)
        }
        const t = this._key(e);
        delete this._segmentsAdded[t]
    }
    ,
    n.isSegmentAdded = function(e) {
        return !!this._segmentsAdded[this._key(e)]
    }
    ,
    n.isStreamSegmentAdded = function(e) {
        const t = this._key(e)
          , n = this._sorcerer[e.type].activeStreamIndex;
        return !!this._segmentsAdded[t] && this._segmentsAdded[t].stream === n
    }
    ,
    n._onPlaylistUpdate = function(e, t) {
        try {
            const i = this
              , {type: o} = e;
            var n, r;
            if (i.eventHasDVREnabled && (null == (n = i._sorcerer) || n.setLiveSeekableRange(i.liveTailTime, i.liveEdgeTime)),
            i.fire(Hi.STREAM_UPDATED, e),
            "subtitles" === o)
                return (i._captionsVisible || i._captionsLoading) && (null == (r = i.manifest.captions) ? void 0 : r.length) > 0 && i._addTextTrackCue(),
                ju();
            t || i._loadSegmentsForType(o);
            const s = i._hasNewSegments(o) || !i._atDurationEnd();
            return i._setConnection(s),
            i._checkForPlaybackGap(),
            (i.lowLatencyMode || i.video.metadata.p2pReady) && i._checkForPlaybackStall(),
            ju()
        } catch (e_) {
            return Promise.reject(e_)
        }
    }
    ,
    n._loadTextTrack = function({label: e, language: t}, n) {
        if (!this._captionsTrack) {
            const r = new Uu({
                label: e,
                id: n,
                kind: "captions",
                language: t
            },this._telecineVideo);
            this._telecineVideo.textTracks = Zi([r]),
            this._captionsTrack = this.addTextTrack(r)
        }
    }
    ,
    n._getSegmentIdentifier = function(e) {
        return `${e.type}_${e.mediaSequenceNumber}`
    }
    ,
    n._getVideoTimeOffset = function() {
        return this._getCurrentStream("video").playlist.timeOffset
    }
    ,
    n._shouldAddSegmentCuesToTextTrack = function(e) {
        const t = this._getSegmentIdentifier(e)
          , n = this._captionsAddedToTextTrack[t]
          , r = this._getVideoTimeOffset()
          , i = e.end + r >= this.currentTime && e.start + r <= this.currentTime + this.bufferTarget;
        return this._captionsVisible && !n && i
    }
    ,
    n._shouldAddSegmentCuesToTranscript = function(e) {
        const t = this._getSegmentIdentifier(e)
          , n = this._captionsAddedToTranscript[t]
          , r = this._getVideoTimeOffset()
          , i = e.end + r >= this.liveEdgeTime - e.duration && e.start + r <= this.liveEdgeTime + this.bufferTarget;
        return this._captionsLoading && !n && i
    }
    ,
    n._getSegmentCues = function(e) {
        try {
            const t = this
              , n = t._getSegmentIdentifier(e);
            return ju(Wu((function() {
                if (!t._fetchedCues[n])
                    return ju(Qe(e.url).text(), (function(e) {
                        const r = Vu(e)
                          , i = function(e) {
                            const t = e.match(/=MPEGTS:(\d+),/);
                            return (t && t[1] || 0) / 9e4
                        }(e)
                          , o = r.map((e => (e.startTime = i + e.startTime,
                        e.endTime = i + e.endTime,
                        new (window.VTTCue || window.TextTrackCue)(e.startTime,e.endTime,e.text))));
                        t._fetchedCues[n] = o
                    }
                    ))
            }
            ), (function() {
                return t._fetchedCues[n]
            }
            )))
        } catch (e_) {
            return Promise.reject(e_)
        }
    }
    ,
    n._addTextTrackCue = function() {
        try {
            const e = this;
            return ju(e._videoReady, (function() {
                e.manifest.captions && e.manifest.captions[0].segments.forEach(qu((function(t) {
                    const n = e._getSegmentIdentifier(t)
                      , r = e._shouldAddSegmentCuesToTextTrack(t)
                      , i = e._shouldAddSegmentCuesToTranscript(t);
                    return function() {
                        var o = function() {
                            if (r || i)
                                return ju(e._getSegmentCues(t), (function(t) {
                                    r && (e._captionsAddedToTextTrack[n] = !0,
                                    t.forEach((t => {
                                        e._captionsTrack.addCue(t)
                                    }
                                    ))),
                                    i && (e._captionsAddedToTranscript[n] = !0,
                                    e.fire(Hi.SEGMENT_CUES_LOADED, t))
                                }
                                ))
                        }();
                        if (o && o.then)
                            return o.then(Xu)
                    }()
                }
                )))
            }
            ))
        } catch (e_) {
            return Promise.reject(e_)
        }
    }
    ,
    n._hasNewSegments = function(e) {
        var t;
        const n = this._getCurrentStream(e)
          , r = 3 * (this.lowLatencyMode ? 3 : 1);
        return (null == (t = n.playlist) ? void 0 : t.misses) < r
    }
    ,
    n._loadSegments = function() {
        try {
            const e = this;
            return ju(e._videoReady, (function() {
                const t = e._video.webkitCurrentPlaybackTargetIsWireless
                  , n = "closed" === e._sorcerer.readyState;
                if (!t && !n)
                    for (const r in e._streams)
                        e._streams[r].length > 0 && e._loadSegmentsForType(r)
            }
            ))
        } catch (e_) {
            return Promise.reject(e_)
        }
    }
    ,
    n._loadSegmentsForType = function(e) {
        try {
            const t = this;
            return ju(t._videoReady, (function() {
                if (!t._sorcerer.allowSegmentRequests)
                    return;
                const {index: n, reasonForSwitch: r} = t._getStream(e);
                let i;
                return Wu((function() {
                    if (n >= 0 && n !== t.sorcerer[e].activeStreamIndex)
                        return i = n > t.sorcerer[e].activeStreamIndex,
                        t._switching[e] = !0,
                        ju(t._manifestLoader.switchTo(e, n), (function() {
                            let i = {
                                reasonForSwitch: r
                            };
                            t.sorcerer[e].switchTo(n, !0, i).then(( () => {
                                t._switching[e] = !1
                            }
                            )).catch(console.error)
                        }
                        ))
                }
                ), (function() {
                    return ju(L(0), (function() {
                        const n = t.lowLatencyMode && void 0 !== i
                          , r = t._sorcerer[e].activeStreamIndex
                          , o = t._getCurrentStream(e, r)
                          , s = t._abr.getSegmentsToLoad(n, e, o)
                          , a = t._getSegmentTimeoutMs();
                        s.forEach((n => {
                            const i = t._key(n)
                              , s = {
                                type: e,
                                stream: r,
                                segment: n.segment,
                                part: n.part
                            }
                              , u = "video" === e && !n.hint;
                            let c = a;
                            if (n.hint && t._playInitiated && n.start > t.currentTime) {
                                const e = 1e3 * (n.start - t.currentTime);
                                c = Math.min(Yu, e + a)
                            }
                            const l = o.avg_bitrate / 8 * n.duration
                              , d = t.sorcerer[e].streams[r]
                              , h = t._preventExpiredSegmentUsage(n);
                            d.addSegment(h, {
                                identifier: s,
                                includeWithBandwidthChecks: u,
                                priority: n.programDateTime,
                                excludeConnectTime: t.lowLatencyMode,
                                timeout: t._timeoutTest || t.lowLatencyMode ? c : Yu,
                                size: t._timeoutTest || t.lowLatencyMode ? l : void 0
                            }).catch((e => {
                                e instanceof Mo || e instanceof Pe || t._clearSegment(s)
                            }
                            )),
                            t._segmentsAdded[i] = s
                        }
                        ))
                    }
                    ))
                }
                ))
            }
            ))
        } catch (e_) {
            return Promise.reject(e_)
        }
    }
    ,
    n._preventExpiredSegmentUsage = function(e) {
        var t;
        let n = null == e ? void 0 : e.url;
        const r = null == (t = this._manifestLoader) ? void 0 : t.baseUrl;
        return r && n && !n.startsWith(r) && (n = `${r}${e.uri}`),
        n
    }
    ,
    n._getStream = function(e, t=!1) {
        var n;
        let r;
        if (this._switching[e])
            return {
                index: -1,
                reasonForSwitch: null
            };
        if ("subtitles" === e)
            return r = this._manifestLoader.activeStream("video"),
            {
                index: r.subtitles[r.currentRenditions.subtitles].index,
                reasonForSwitch: null
            };
        if ("audio" === e)
            return r = this._manifestLoader.activeStream("video"),
            {
                index: r.audio[r.currentRenditions.audio].index,
                reasonForSwitch: null
            };
        if (!t && Ee(this._timeSinceLastStreamSwitchCheck) < this._STREAM_SWITCH_CHECK_INTERVAL)
            return {
                index: this._lastStreamIndex,
                reasonForSwitch: null
            };
        this._timeSinceLastStreamSwitchCheck = ve();
        const i = null == (n = this.video) || null == (n = n.metadata) ? void 0 : n.percentShown
          , o = this._abr.filterStreams(this._streams.video, this._video.clientWidth, this._video.clientHeight, i);
        if (0 === o.length)
            return {
                index: this._lastStreamIndex,
                reasonForSwitch: null
            };
        const {index: s, reasonForSwitch: a} = this._abr.optimalStream(o, this._lastStreamIndex)
          , u = o[s]
          , c = this._streams.video.indexOf(u);
        if (c >= 0 && (t || c !== this._lastStreamIndex)) {
            if (c > this._lastStreamIndex && Ee(this._timeSinceLastDownShift) < this._DOWN_SHIFT_CHECK_INTERVAL)
                return {
                    index: this._lastStreamIndex,
                    reasonForSwitch: a
                };
            c < this._lastStreamIndex && (this._timeSinceLastDownShift = ve());
            const e = {
                index: c,
                streams: this._streams.video
            };
            return this.fire(Hi.STREAM_TARGET_CHANGE, e),
            this._lastStreamIndex = c,
            {
                index: c,
                reasonForSwitch: a
            }
        }
        return {
            index: this._lastStreamIndex,
            reasonForSwitch: a
        }
    }
    ,
    n.getCurrentStream = function(e="video") {
        return this._getCurrentStream(e)
    }
    ,
    n._getCurrentStream = function(e="video", t=0) {
        return void 0 !== this._sorcerer && null !== this._sorcerer && (t = this._sorcerer[e].activeStreamIndex),
        this._streams[e][t]
    }
    ,
    n._checkForPlaybackStall = function() {
        if (this._video.currentTime === this._lastStallCurrentTime && ve() - this._lastStallCheckTime >= 1e3 && this._shouldBeMakingProgress()) {
            const e = `Jumping forward 0.1s because of stall at time of ${this._video.currentTime}`;
            this.fire(Bi.STALL_JUMP, {
                msg: e
            }),
            this._video.currentTime += .1
        }
        this._lastStallCurrentTime = this._video.currentTime,
        this._lastStallCheckTime = ve()
    }
    ,
    n._shouldBeMakingProgress = function() {
        return this._video.readyState !== this._video.HAVE_NOTHING && !!this._video.buffered.length && !this._video.paused && this._hasContentFor(this._video.buffered, this._video.currentTime)
    }
    ,
    n._hasContentFor = function(e, t) {
        for (let n = 0; n < e.length; n++)
            if (!(t < e.start(n) - .1 || t > e.end(n) - .5))
                return !0;
        return !1
    }
    ,
    n._checkForPlaybackGap = function() {
        const e = this.buffered;
        if (!e.length)
            return;
        const t = e.length
          , n = this._video.currentTime;
        let r, i, o, s;
        try {
            r = function(e, t) {
                if (!e || !e.length)
                    return null;
                if (1 === e.length && e.end(0) - e.start(0) < 1e-6)
                    return null;
                let n;
                for (let r = 0; r < e.length; r++)
                    if (e.start(r) > t && (0 === r || e.end(r - 1) - t <= .5)) {
                        n = r;
                        break
                    }
                return n >= 0 ? n : null
            }(e, n)
        } catch (e_) {
            throw DOMException,
            e_
        }
        if (null === r)
            return;
        if (this._video.readyState === this._video.HAVE_NOTHING)
            return;
        if (this._video.paused)
            return;
        if (t <= r)
            return;
        try {
            i = e.start(r),
            o = e.end(t - 1)
        } catch (e_) {
            throw DOMException,
            e_
        }
        const a = i - n
          , u = o - i
          , c = this.lowLatencyMode ? 1 : 2;
        if (u > 0 && u <= this.segmentLength * c)
            return s = `Preventing jump too close to buffered end time. Would have jumped to: ${i}. Last buffered end time ${o}.`,
            void this.fire(Bi.BUFFER_GAP_JUMP_PREVENT, {
                msg: s
            });
        0 === r ? (s = `Jumping forward ${a} seconds because of gap before start time of ${i}`,
        this.fire(Bi.BUFFER_GAP_JUMP, {
            msg: s
        })) : (s = `Jumping forward ${a} seconds because of gap starting at ${e.end(r - 1)} and ending at ${i}`,
        this.fire(Bi.BUFFER_GAP_JUMP, {
            msg: s
        })),
        this._video.currentTime = i + .1
    }
    ,
    n._atDurationEnd = function() {
        const e = this.buffered;
        return !!(e && e.length && this._video.currentTime + Ku > e.end(e.length - 1))
    }
    ,
    n.setVideoSrc = function(e) {
        try {
            const t = this;
            return ju(t._startPreload(t._preload), (function() {
                return ju(t._loadManifest(e), (function() {
                    return Wu((function() {
                        if (t.sorcerer.isInstanceofManagedMediaSource(t.sorcerer.mediaSource)) {
                            const e = document.createElement("source");
                            e.type = "video/mp4",
                            e.src = URL.createObjectURL(t.sorcerer.mediaSource),
                            t._video.appendChild(e);
                            let {src: n, mime: r} = t._telecineVideo.externalDisplayFiles.AirPlay;
                            const i = document.createElement("source");
                            return i.type = r,
                            ju(O(n), (function(e) {
                                i.src = e,
                                t._video.appendChild(i)
                            }
                            ))
                        }
                        t._video.src = URL.createObjectURL(t.sorcerer.mediaSource)
                    }
                    ), (function() {
                        t._videoReady.resolve()
                    }
                    ))
                }
                ))
            }
            ))
        } catch (e_) {
            return Promise.reject(e_)
        }
    }
    ,
    n._startPreload = function(e) {
        try {
            const t = this;
            return t._preloadReady = fe(),
            "none" === e && t.paused || t._preloadReady.resolve(),
            ju(t._preloadReady)
        } catch (e_) {
            return Promise.reject(e_)
        }
    }
    ,
    n.getBitrateAtTime = function(e, t="video", n="average") {
        if (!this._sorcerer)
            return 0;
        const r = this._sorcerer.streamIndexAtTime(e, t)
          , i = this._streams[t][r];
        var o;
        return i ? null !== (o = i["average" === n ? "avg_bitrate" : "bitrate"]) && void 0 !== o ? o : i.bitrate : 0
    }
    ,
    n.onprogress = function() {
        this._checkForPlaybackGap()
    }
    ,
    n.ondurationchange = function() {
        this._checkForPlaybackGap()
    }
    ,
    n.ontimeupdate = function() {
        if (!this._sorcerer)
            return;
        if (e.prototype.ontimeupdate.call(this),
        null !== this._timeToSeekTo)
            return;
        this.atLiveTail = this._isNearLiveTail(this._video.currentTime),
        this._shouldSnapToLiveEdge(this._video.currentTime) ? this.atLiveEdge = !0 : (this._video.playbackRate < 1 || this._hasDriftedBehindLiveEdge()) && (this.atLiveEdge = !1),
        this.fire(Hi.DROPPED_FRAMES, this._sorcerer.getDroppedFrameTotal());
        const t = this._getCurrentStream();
        if (t) {
            const e = {
                speed: this._abr.getCurrentSpeed(),
                bitrate: t.avg_bitrate,
                speeds: this._sorcerer.getResponseSpeeds()
            };
            this.fire(Hi.BANDWIDTH, e)
        }
        !this._isOnline && this._atDurationEnd() && this.fire(Bi.STREAM_OFFLINE),
        !this.lowLatencyMode && Ee(this._timeSinceLastStreamSwitchCheck) > this._STREAM_SWITCH_CHECK_INTERVAL && this._loadSegments()
    }
    ,
    n._shouldSnapToLiveEdge = function(e) {
        return e >= this.liveEdgeTime - 1 * this.segmentLength
    }
    ,
    n._hasDriftedBehindLiveEdge = function(e) {
        return e >= this.liveEdgeTime - 2 * this.segmentLength
    }
    ,
    n._isNearLiveTail = function(e) {
        return e <= this.liveTailTime + 2 * this.segmentLength
    }
    ,
    n._getSeekReadyPromiseForTime = function(e=this._timeToSeekTo) {
        return new Promise((t => {
            this._abr.canPlayFromTimeInStream(e, this._getCurrentStream()) ? t(e) : this._resolveSeek = t
        }
        )).then((e => (this._timeToSeekTo = null,
        this._seekInProgressPromise = null,
        this._video.currentTime = e,
        new Promise(( (e, t) => {
            this._lastSeekReject = t;
            const n = () => {
                e(this._video.currentTime),
                this._video.removeEventListener("seeked", n)
            }
            ;
            this._video.addEventListener("seeked", n)
        }
        )))))
    }
    ,
    n.seekToTime = function(e) {
        if (!this.eventHasDVREnabled || e === this.currentTime)
            return Promise.resolve();
        let t;
        if (null === this._timeToSeekTo || (this._lastSeekReject && (this._lastSeekReject(),
        this._lastSeekReject = null),
        this._seekInProgressPromise = null,
        this._timeToSeekTo = null,
        this._resolveSeek = null),
        this._timeToSeekTo = e,
        !this._abr.canPlayFromTimeInStream(e, this._getCurrentStream()))
            try {
                this._segmentsAdded = {};
                for (const e in this._streams)
                    if (this._streams[e].length > 0) {
                        const t = this.sorcerer[e].activeStreamIndex;
                        this.sorcerer[e].streams[t].abort()
                    }
                t = this._sorcerer.removeBuffer()
            } catch (n) {}
        return this._seekInProgressPromise = this._getSeekReadyPromiseForTime(e),
        Promise.all([this._videoReady, t]).then(( () => (this._loadSegments(),
        this._seekInProgressPromise))).catch((e => {}
        ))
    }
    ,
    n.onpause = function() {
        var t;
        e.prototype.onpause.call(this),
        this.eventHasDVREnabled ? this.atLiveEdge = !1 : (null == (t = this._manifestLoader) || t.stop(),
        this._sorcerer && (this._sorcerer.abortFetches(),
        this._segmentsAdded = {},
        this._sorcerer.removeBuffer().catch(( () => {}
        ))))
    }
    ,
    n.onplay = function() {
        this.eventHasDVREnabled || this._playInitiated && this._refreshManifest()
    }
    ,
    n.pause = function() {
        this.eventHasDVREnabled && (this.atLiveEdge = !1),
        e.prototype.pause.call(this)
    }
    ,
    n.play = function() {
        const t = this;
        return e.prototype.play.call(this, qu((function() {
            return t._preloadReady.resolve(),
            null !== t._timeToSeekTo ? Promise.resolve(t._seekInProgressPromise) : Wu((function() {
                if (t._playInitiated && !t.eventHasDVREnabled)
                    return t._segmentsAdded = {},
                    Bu(Hu((function() {
                        return Gu(t._sorcerer.removeBuffer())
                    }
                    ), (function(e) {}
                    )), (function() {
                        return Gu(t._refreshManifest())
                    }
                    ))
            }
            ), (function() {
                return ju(t._videoReady, (function() {
                    return t._loadSegments(),
                    ju(t._bufferAvailable(), (function() {
                        const e = Math.max(t._latencyController.liveSyncPosition, t._video.buffered.start(0));
                        return t._atLiveEdge ? t.currentTime = e : t.currentTime = t._video.currentTime,
                        t._playInitiated = !0,
                        Promise.resolve()
                    }
                    ))
                }
                ))
            }
            ))
        }
        )))
    }
    ,
    n._bufferAvailable = function() {
        return new Promise((e => {
            const t = () => {
                this.buffered.length && (this._sorcerer.off("appendbufferend", t),
                this.preloadStreamIndex = null,
                e())
            }
            ;
            this._sorcerer.on("appendbufferend", t),
            t()
        }
        ))
    }
    ,
    n._getSegmentTimeoutMs = function() {
        return this._abr.getSegmentRelativeTimeout(this._streams.video, this._getCurrentStream("video"), 1e3 * this.segmentLength)
    }
    ,
    n._loadMediaManifest = function() {
        return import("./media-manifest.module.js")
    }
    ,
    n.setCaptionsShouldDisplay = function(e) {
        this._captionsVisible = e
    }
    ,
    n.setCaptionsShouldLoad = function(e) {
        this._captionsLoading = e
    }
    ,
    l(t, [{
        key: "preload",
        get: function() {
            return this._preload
        },
        set: function(e) {
            this._preload !== e && "none" !== e && this._preloadReady.resolve(),
            this._preload = e
        }
    }, {
        key: "latency",
        get: function() {
            var e;
            return null == (e = this._latencyController) ? void 0 : e.latency
        }
    }, {
        key: "lowLatencyMode",
        get: function() {
            return this._lowLatencyMode
        },
        set: function(e) {
            this._lowLatencyMode = e,
            this._manifestLoader && (this._manifestLoader.lowLatencyMode = e)
        }
    }, {
        key: "downloadSpeed",
        get: function() {
            return this._abr.getCurrentSpeed()
        }
    }, {
        key: "restrictedStreamIndexes",
        get: function() {
            return this._restrictedStreamIndexes
        },
        set: function(e) {
            this._restrictedStreamIndexes.join(",") !== e.join(",") && (this._restrictedStreamIndexes = e,
            this._abr.lock(this._restrictedStreamIndexes))
        }
    }, {
        key: "preloadStreamIndex",
        get: function() {
            return this._preloadStreamIndex
        },
        set: function(e) {
            this._preloadStreamIndex = e;
            const t = null !== e ? [this._preloadStreamIndex] : this._restrictedStreamIndexes;
            this._abr.lock(t)
        }
    }, {
        key: "videoWidth",
        get: function() {
            return this._stream ? this._stream.width : this._video.videoWidth
        }
    }, {
        key: "videoHeight",
        get: function() {
            return this._stream ? this._stream.height : this._video.videoHeight
        }
    }, {
        key: "currentTime",
        get: function() {
            return null !== this._timeToSeekTo ? this._timeToSeekTo : this._video.currentTime
        },
        set: function(e) {
            this._video.readyState <= this._video.HAVE_NOTHING || (this.eventHasDVREnabled && this._playInitiated ? this._shouldSnapToLiveEdge(e) ? (this.atLiveEdge = !0,
            this.seekToTime(this.liveEdgeTime)) : (this.atLiveEdge = !1,
            this.seekToTime(Math.max(e, this.liveTailTime))) : this._video.currentTime = e)
        }
    }, {
        key: "liveEdgeTime",
        get: function() {
            return this._latencyController.liveSyncPosition
        }
    }, {
        key: "atLiveEdge",
        get: function() {
            return this._atLiveEdge
        },
        set: function(e) {
            this.atLiveEdge !== e && this.eventHasDVREnabled && (this._atLiveEdge = e,
            this._video.playbackRate > 1 && e && (this._video.playbackRate = 1),
            this.lowLatencyMode = !!this.eventIsLowLatency && e,
            this.bufferTarget = e ? this.defaultBufferTarget : 18,
            e && (this.presentationDelay = this.defaultPresentationDelay))
        }
    }, {
        key: "atLiveTail",
        get: function() {
            return this._atLiveTail
        },
        set: function(e) {
            this.atLiveTail !== e && this.eventHasDVREnabled && (this._atLiveTail = e,
            this._video.playbackRate < 1 && e && (this._video.playbackRate = 1))
        }
    }, {
        key: "liveTailTime",
        get: function() {
            var e, t;
            const n = null !== (e = null == (t = this._getCurrentStream()) || null == (t = t.segments) || null == (t = t[0]) ? void 0 : t.start) && void 0 !== e ? e : 0;
            return Math.max(n, 0)
        }
    }, {
        key: "ended",
        get: function() {
            return this._hasLiveEventEnded
        }
    }, {
        key: "isLowerProfileAvailable",
        get: function() {
            return this._sorcerer ? this._sorcerer.video.activeStreamIndex > 0 : null
        }
    }, {
        key: "sorcerer",
        get: function() {
            return this._sorcerer
        }
    }, {
        key: "segmentLength",
        get: function() {
            var e, t;
            return this.lowLatencyMode && (null == (e = this._manifestLoader) || null == (e = e.activeStream("video")) ? void 0 : e.partTargetDuration) || (null == (t = this._manifestLoader) || null == (t = t.activeStream("video")) ? void 0 : t.targetDuration)
        }
    }], [{
        key: "displayName",
        get: function() {
            return "HLSLiveScanner"
        }
    }, {
        key: "supportsMse",
        get: function() {
            return !0
        }
    }, {
        key: "supportsLive",
        get: function() {
            return !0
        }
    }, {
        key: "supportedVideoTypes",
        get: function() {
            return [Mi.hlsLive]
        }
    }])
}(Oo);
function zu(e) {
    return e.forEach(( (e, t) => {
        e.index = t
    }
    )),
    e
}
function Qu(e, t) {
    return e.bitrate - t.bitrate
}
const Ju = (e, t) => ({
    audio: e.map(( (t, n) => {
        var r;
        return g(g({}, t), {}, {
            avg_bitrate: t.bitrate,
            codec: t.audioCodec,
            codecs: t.audioCodec,
            id: t.attrs.URI,
            index: e.length - n,
            isDefault: t.default,
            label: t.name,
            language: t.attrs.LANGUAGE,
            segments: [],
            type: null !== (r = t.attrs.TYPE) && void 0 !== r ? r : "audio",
            uri: t.attrs.URI
        })
    }
    )).sort(Qu),
    video: t.map(( (e, n) => g(g({}, e), {}, {
        avg_bitrate: e.bitrate,
        bitrate: e.bitrate,
        codec: e.videoCodec,
        codecs: e.videoCodec,
        framerate: parseInt(e.attrs["FRAME-RATE"]),
        height: e.height,
        id: n,
        index: t.length - n,
        label: e.name || `${e.height}p`,
        segments: [],
        width: e.width
    }))).sort(Qu)
});
function Zu(e) {
    const t = {};
    for (var n, r = d(e.split("\r\n").map((e => null == e ? void 0 : e.trim())).filter(Boolean)); !(n = r()).done; ) {
        const e = n.value
          , [r,i] = e.split(": ");
        t[r] = i
    }
    return t
}
function ec(e, t, n) {
    return n ? t ? t(e) : e : (e && e.then || (e = Promise.resolve(e)),
    t ? e.then(t) : e)
}
function tc() {
    const e = function(e) {
        return function() {
            for (var t = [], n = 0; n < arguments.length; n++)
                t[n] = arguments[n];
            try {
                return Promise.resolve(e.apply(this, t))
            } catch (e_) {
                return Promise.reject(e_)
            }
        }
    }((function() {
        return function(e, r) {
            try {
                var i = function() {
                    if (n)
                        return ec(Qe(n).json(), (function(e) {
                            return ec(O(e.url.hls), (function(e) {
                                t = function(e) {
                                    return e.split("/").slice(0, -2).join("/")
                                }(e)
                            }
                            ))
                        }
                        ))
                }()
            } catch (e_) {
                return
            }
            return i && i.then ? i.then(void 0, r) : i
        }(0, (function(e) {}
        ))
    }
    ));
    let t = null
      , n = null;
    return {
        setPlaylistRefreshUrl(e) {
            n = e
        },
        createCustomLoader: ({baseLoader: n}) => function({baseLoader: n}) {
            let r = function(n) {
                function r() {
                    return n.apply(this, arguments) || this
                }
                return _(r, n),
                r.prototype.load = function(r, i, o) {
                    var s;
                    const a = function(e, t) {
                        return !!e && e - t < Date.now()
                    }(C(null !== (s = t) && void 0 !== s ? s : r.url), 12e4)
                      , u = "type"in r && "level" === r.type;
                    a && u && e(),
                    r.url = function(e, t) {
                        if (!t)
                            return e;
                        const n = e.split("/")
                          , r = t.split("/");
                        return t + "/" + n.slice(r.length).join("/")
                    }(r.url, t),
                    n.prototype.load.call(this, r, i, o)
                }
                ,
                r
            }(n);
            return r
        }({
            baseLoader: n
        })
    }
}
function nc(e, t) {
    return Array.from(e).indexOf(t)
}
function rc(e, t, n) {
    return n ? t ? t(e) : e : (e && e.then || (e = Promise.resolve(e)),
    t ? e.then(t) : e)
}
function ic(e, t) {
    try {
        var n = e()
    } catch (e_) {
        return t(e_)
    }
    return n && n.then ? n.then(void 0, t) : n
}
let oc = function(e) {
    function t(t, n) {
        var r, i;
        return h(i = e.call(this) || this, "_airPlayAvailable", void 0),
        h(i, "_airPlayVideoElement", void 0),
        h(i, "_brain", void 0),
        h(i, "_captionsLoading", void 0),
        h(i, "_captionsTrack", void 0),
        h(i, "_captionsVisible", void 0),
        h(i, "_currentFile", void 0),
        h(i, "_customLoader", void 0),
        h(i, "_debugMode", void 0),
        h(i, "_eventHandlers", void 0),
        h(i, "_eventStartTimeOffset", void 0),
        h(i, "_externalDisplayActivated", void 0),
        h(i, "_files", void 0),
        h(i, "_hls", void 0),
        h(i, "_hlsConfig", void 0),
        h(i, "_hlsEventHandlers", void 0),
        h(i, "_listenerAirPlay", void 0),
        h(i, "_listenerCaptionsCue", void 0),
        h(i, "_listenerWebKitFullscreenEnter", void 0),
        h(i, "_listenerWebKitFullscreenExit", void 0),
        h(i, "_options", void 0),
        h(i, "_originalVideo", void 0),
        h(i, "_playerInViewTracker", void 0),
        h(i, "_pollingTimeoutId", void 0),
        h(i, "_preload", void 0),
        h(i, "_streamOnline", void 0),
        h(i, "_streams", void 0),
        h(i, "_telecineVideo", void 0),
        h(i, "_totalFrames", void 0),
        h(i, "_video", void 0),
        h(i, "_videoWrapper", void 0),
        h(i, "_AirPlayListenerAvailability", void 0),
        h(i, "_AirPlayListenerLoadedMetadata", void 0),
        h(i, "_AirPlayListenerTarget", void 0),
        h(i, "hlsJsError", ( (e, t) => {
            t.fatal && i._handleFatalError(t.type),
            i.fire(Hi.HLS_JS_ERROR, t)
        }
        )),
        h(i, "handleManifestLoaded", ( (e, t) => {
            i._streams = Ju(t.audioTracks, t.levels),
            i.fire(Hi.STREAMS_LOADED, i._streams),
            i._streamOnline = !0,
            i.fire(Bi.STREAM_ONLINE),
            i._loadAirPlayMetadata().catch((e => {}
            ))
        }
        )),
        h(i, "handleLevelLoaded", ( (e, t) => {
            0 === i._eventStartTimeOffset && i._setEventStartTimeOffset();
            const n = i._options.lowLatencyMode ? 9 : 3
              , r = t.details.misses < n;
            (!t.details.live || i._streamOnline && !r) && (i._streamOnline = !1,
            i.fire(Bi.STREAM_OFFLINE)),
            !i._streamOnline && r && (i._streamOnline = !0,
            i.fire(Bi.STREAM_ONLINE))
        }
        )),
        h(i, "handleLevelSwitched", ( (e, t) => {
            const n = i._streams.video.findIndex((e => e.bitrate === i._hls.levels[t.level].bitrate));
            i.fire(Hi.STREAM_CHANGE, {
                index: n,
                streams: i._streams.video,
                metadata: null
            })
        }
        )),
        h(i, "handleFPSDrop", ( (e, {currentDropped: t, currentDecoded: n, totalDroppedFrames: r}) => {
            i._totalFrames = i._totalFrames + t + n,
            i.fire(Hi.DROPPED_FRAMES, {
                dropped: r,
                total: i._totalFrames
            })
        }
        )),
        h(i, "handleNonNativeTextTracksFound", ( (e, t) => {
            t.tracks.forEach(( (e, t) => {
                var n;
                return i.loadTextTrack(e.label, null == (n = e.subtitleTrack) ? void 0 : n.lang, t)
            }
            )),
            i.fire(Hi.TEXT_TRACKS_AVAILABLE)
        }
        )),
        h(i, "handleCuesParsed", ( (e, t) => {
            t.cues.length && (i._video.textTracks.length > 0 && t.cues.forEach((e => {
                i._video.textTracks[0].addCue(e)
            }
            )),
            (i._captionsVisible || i._captionsLoading) && i.fire(Hi.SEGMENT_CUES_LOADED, t.cues))
        }
        )),
        h(i, "handleFragmentLoaded", ( (e, t) => {
            var n;
            const {frag: r} = t;
            if (!r)
                return;
            const o = i.getCurrentStream("video");
            var s;
            o && i.fire(Hi.BANDWIDTH, {
                speed: (null == (s = i._hls) ? void 0 : s.bandwidthEstimate) || 0,
                bitrate: o.avg_bitrate || 0
            });
            const a = null == (n = t.networkDetails) ? void 0 : n.getAllResponseHeaders();
            i.fire(Hi.DOWNLOAD_END, ( ({frag: e, liveEdge: t, liveTail: n, headers: r}) => {
                var i, o;
                return {
                    identifier: {
                        type: "main" === e.type ? "video" : e.type,
                        stream: e.level,
                        segment: e.sn
                    },
                    data: {
                        request: {
                            data: {
                                url: e.url,
                                duration: (null == (i = e.stats) ? void 0 : i.loading.end) - (null == (o = e.stats) ? void 0 : o.loading.start)
                            }
                        },
                        response: {
                            headers: r ? Zu(r) : {},
                            arrayBuffer: () => ({
                                byteLength: e.byteLength
                            })
                        },
                        extraContext: {
                            liveAvail: {
                                start: n,
                                end: t
                            }
                        }
                    }
                }
            }
            )({
                frag: r,
                liveEdge: i.liveEdgeTime,
                liveTail: i.liveTailTime,
                headers: a
            }))
        }
        )),
        h(i, "handleBufferAppended", ( (e, t) => {
            var n;
            const r = "initSegment" === (null == t || null == (n = t.frag) ? void 0 : n.sn);
            "video" !== t.type || r || null === i.preloadStreamIndex || (i.preloadStreamIndex = null)
        }
        )),
        i._videoWrapper = t,
        i._options = n,
        i._video = t.querySelector("video"),
        i._airPlayAvailable = !1,
        i._airPlayVideoElement = null,
        i._captionsLoading = !1,
        i._captionsTrack = null,
        i._captionsVisible = !1,
        i._currentFile = null,
        i._customLoader = null,
        i._debugMode = null !== (r = i._options.hlsJsDebugMode) && void 0 !== r ? r : null,
        i._eventHandlers = {},
        i._eventStartTimeOffset = 0,
        i._externalDisplayActivated = !1,
        i._files = [],
        i._hls = null,
        i._hlsEventHandlers = {},
        i._listenerAirPlay = null,
        i._listenerCaptionsCue = null,
        i._listenerWebKitFullscreenEnter = null,
        i._listenerWebKitFullscreenExit = null,
        i._originalVideo = i._video,
        i._playerInViewTracker = null,
        i._streamOnline = !1,
        i._telecineVideo = null,
        i._totalFrames = 0,
        i._streams = {
            video: [],
            audio: []
        },
        i._video || (i._video = document.createElement("video"),
        i._video.preload = "none",
        i._videoWrapper.appendChild(i._video)),
        i._updatePlayRequestVideo(),
        i.reactivate(),
        i
    }
    _(t, e),
    t.supported = function(e) {
        var t;
        return null == (t = window.Hls) ? void 0 : t.isSupported()
    }
    ;
    var n = t.prototype;
    return n.deactivate = function() {
        this._detachEventProxies(this._video),
        this._detachHlsJsEvents(),
        this._cleanUpAirPlay(),
        this._detachAirPlayEvents(),
        this._cleanUpInViewTracking(),
        this._hls && (this._hls.destroy(),
        this._hls = null)
    }
    ,
    n.reactivate = function() {
        this._initHlsJs(),
        this._initVideoEventHandlers(),
        this._attachEventProxies(this._video),
        this._attachHlsJsEvents(),
        this._setUpAirPlay(),
        this._attachAirPlayEvents(),
        this._setUpInViewTracking(),
        this._video.style.display = ""
    }
    ,
    n.isInView = function() {
        var e, t;
        return null === (e = null == (t = this._playerInViewTracker) ? void 0 : t.isInView) || void 0 === e || e
    }
    ,
    n._cleanUpAirPlay = function() {
        this._airPlayVideoElement && (this._airPlayVideoElement.removeEventListener(Ui.LOADED_METADATA, this._AirPlayListenerLoadedMetadata),
        this._airPlayVideoElement.removeEventListener(Gi, this._AirPlayListenerAvailability),
        this._airPlayVideoElement.removeEventListener(Ki, this._AirPlayListenerTarget),
        this._airPlayVideoElement = null)
    }
    ,
    n._setUpAirPlay = function() {
        const e = "AirPlay";
        this._airPlayVideoElement = document.createElement("video"),
        this._airPlayVideoElement.playsInline = !0,
        this._AirPlayListenerLoadedMetadata = e => {
            this.fire(Ui.LOADED_METADATA, e)
        }
        ,
        this._AirPlayListenerAvailability = t => {
            switch (t.availability) {
            case "available":
                this._airPlayAvailable || (this._airPlayAvailable = !0,
                this.fire(ji.AIRPLAY_AVAILABLE),
                this.fire(Vi.AVAILABLE, {
                    type: e
                }));
                break;
            case "not-available":
                this._airPlayAvailable && (this._airPlayAvailable = !1,
                this.fire(ji.AIRPLAY_UNAVAILABLE),
                this.fire(Vi.UNAVAILABLE, {
                    type: e
                }))
            }
        }
        ,
        this._AirPlayListenerTarget = t => {
            t.target.webkitCurrentPlaybackTargetIsWireless ? (this.onexternaldisplayactivated(),
            this.fire(ji.AIRPLAY_ACTIVATED),
            this.fire(Vi.ACTIVATED, {
                type: e
            })) : (this.onexternaldisplaydeactivated(),
            this.fire(ji.AIRPLAY_DEACTIVATED),
            this.fire(Vi.DEACTIVATED, {
                type: e
            }))
        }
        ,
        this._airPlayVideoElement.addEventListener(Ui.LOADED_METADATA, this._AirPlayListenerLoadedMetadata),
        this._airPlayVideoElement.addEventListener(Gi, this._AirPlayListenerAvailability),
        this._airPlayVideoElement.addEventListener(Ki, this._AirPlayListenerTarget)
    }
    ,
    n._attachAirPlayEvents = function() {
        this._listenerAirPlay = () => {
            this._video.webkitCurrentPlaybackTargetIsWireless ? this._hls.stopLoad() : this._hls.startLoad()
        }
        ,
        this._video.addEventListener(Ki, this._listenerAirPlay)
    }
    ,
    n._detachAirPlayEvents = function() {
        this._video.removeEventListener(Ki, this._listenerAirPlay),
        this._listenerAirPlay = null
    }
    ,
    n._initHlsJs = function() {
        var e;
        const t = window.Hls;
        if (!t)
            return;
        this._brain = function() {
            let e = null
              , t = []
              , n = []
              , r = null;
            return {
                lock: e => {
                    n = e || [],
                    o()
                }
                ,
                createAugmentedController: ({baseABRController: n}) => function({baseABRController: n}) {
                    let r = function(r) {
                        function i(t) {
                            var n;
                            return n = r.call(this, t) || this,
                            t && (e = t),
                            n
                        }
                        return _(i, r),
                        l(i, [{
                            key: "nextAutoLevel",
                            get: function() {
                                var r;
                                if (1 === t.length)
                                    return t[0];
                                const i = Object.getOwnPropertyDescriptor(n.prototype, "nextAutoLevel").get.call(this);
                                if (0 === t.length || t.includes(i))
                                    return i;
                                const o = (null == (r = e.levels[i]) ? void 0 : r.bitrate) || 0
                                  , s = t.map((t => {
                                    var n;
                                    return (null == (n = e.levels[t]) ? void 0 : n.bitrate) || 0
                                }
                                ))
                                  , a = Math.min.apply(Math, T(s))
                                  , u = Math.max.apply(Math, T(s));
                                return o < a ? t[s.indexOf(a)] : o > u ? t[s.indexOf(u)] : i
                            },
                            set: function(e) {
                                Object.getOwnPropertyDescriptor(n.prototype, "nextAutoLevel").set.call(this, e)
                            }
                        }])
                    }(n);
                    return r
                }({
                    baseABRController: n
                }),
                setPreloadStreamIndex: e => {
                    if (r = e,
                    null !== e) {
                        const n = i([e]);
                        t = n.length ? [n[0]] : []
                    } else
                        o()
                }
                ,
                getPreloadStreamIndex: () => r,
                getWhitelist: () => n
            };
            function i(t) {
                var n;
                const r = (null == (n = e) ? void 0 : n.levels) || [];
                if (!e || !r.length || null == t || !t.length)
                    return [];
                const i = Ju(e.audioTracks || [], e.levels).video.filter(( (e, n) => t.includes(n)));
                return ( (e, t) => e.map((e => t.findIndex((t => t.bitrate === e.bitrate)))))(i, e.levels)
            }
            function o() {
                t = i(n)
            }
        }();
        const n = this._brain.createAugmentedController({
            baseABRController: t.DefaultConfig.abrController
        });
        this._customLoader = tc();
        const r = this._customLoader.createCustomLoader({
            baseLoader: t.DefaultConfig.loader
        });
        this._hlsConfig = {
            debug: "debug" === this._debugMode,
            liveDurationInfinity: !0,
            lowLatencyMode: null === (e = this._options.lowLatencyMode) || void 0 === e || e,
            capLevelToPlayerSize: !0,
            capLevelOnFPSDrop: !0,
            renderTextTracksNatively: !1,
            liveSyncMode: this._options.dvrEnabled ? "buffered" : "edge",
            loader: r,
            abrController: n,
            ignorePlaylistParsingErrors: !0,
            backBufferLength: 30
        },
        this._hls = new t(this._hlsConfig),
        this._hls.attachMedia(this._video),
        this._hls.subtitleDisplay = !1,
        this._video.webkitCurrentPlaybackTargetIsWireless && this._hls.stopLoad(),
        "window" !== this._debugMode && "debug" !== this._debugMode || (window._hls = this._hls)
    }
    ,
    n._synchronizeTextTracksState = function(e, t) {
        const n = nc(e.textTracks, t);
        "showing" === t.mode && -1 === this._hls.subtitleTrack && (this._hls.subtitleTrack = n),
        "disabled" === t.mode && -1 !== this._hls.subtitleTrack && (this._captionsTrack.mode = "hidden"),
        "disabled" === t.mode && this._telecineVideo.textTracks[n].dispatchEvent("cuechange")
    }
    ,
    n._handleNativeFullscreenEnter = function() {
        if (this._captionsTrack) {
            this._hls.subtitleDisplay = !0;
            const e = () => {
                no(this._video) && (this._synchronizeTextTracksState(this._video, this._captionsTrack),
                this._pollingTimeoutId = setTimeout(e, 250))
            }
            ;
            e()
        }
    }
    ,
    n._handleNativeFullscreenExit = function() {
        if (this._captionsTrack) {
            const e = nc(this._video.textTracks, this._captionsTrack);
            this._telecineVideo.textTracks[e].mode = "hidden",
            this._hls.subtitleDisplay = !1
        }
        clearTimeout(this._pollingTimeoutId),
        this._pollingTimeoutId = null
    }
    ,
    n._cleanUpInViewTracking = function() {
        var e;
        null == (e = this._playerInViewTracker) || e.cleanup()
    }
    ,
    n._setUpInViewTracking = function() {
        this._cleanUpInViewTracking(),
        this._playerInViewTracker = he(this._video)
    }
    ,
    n._updatePlayRequestVideo = function() {
        var e;
        null != (e = this._options) && e.playRequest && (this._options.playRequest.video = this._video)
    }
    ,
    n._setEventStartTimeOffset = function() {
        var e;
        if (null == (e = this._hls) || !e.latestLevelDetails)
            return;
        const {startSN: t, targetduration: n, age: r} = this._hls.latestLevelDetails;
        this._eventStartTimeOffset = t * n + r
    }
    ,
    n._getAirPlayFile = function() {
        var e;
        const t = "AirPlay";
        if (null != (e = this._telecineVideo.externalDisplayFiles) && e[t])
            return this._telecineVideo.externalDisplayFiles[t];
        const n = this.constructor.prototype.supportedVideoTypes
          , r = this._telecineVideo.files.filter((e => -1 !== n.indexOf(e.mime))).sort(( (e, t) => e.mime === t.mime ? e.priority - t.priority : n.indexOf(e.mime) - n.indexOf(t.mime)));
        if (!r.length)
            throw new Error("No files available for AirPlay.");
        return r[0]
    }
    ,
    n._loadAirPlayMetadata = function() {
        try {
            const e = this;
            return e._airPlayVideoElement.readyState >= e._airPlayVideoElement.HAVE_METADATA ? Promise.resolve() : rc(new Promise(function(e) {
                return function() {
                    for (var t = [], n = 0; n < arguments.length; n++)
                        t[n] = arguments[n];
                    try {
                        return Promise.resolve(e.apply(this, t))
                    } catch (e_) {
                        return Promise.reject(e_)
                    }
                }
            }((function(t, n) {
                return e._airPlayVideoElement.addEventListener(Ui.LOADED_METADATA, ( () => t()), {
                    once: !0
                }),
                ac(ic((function() {
                    let {src: t, mime: n} = e._getAirPlayFile();
                    const r = document.createElement("source");
                    return r.type = n,
                    rc(O(t), (function(t) {
                        r.src = t,
                        e._airPlayVideoElement.appendChild(r),
                        e._airPlayVideoElement.load()
                    }
                    ))
                }
                ), (function(e) {
                    n(e)
                }
                )))
            }
            ))))
        } catch (e_) {
            return Promise.reject(e_)
        }
    }
    ,
    n._initVideoEventHandlers = function() {
        void 0 !== this._video.webkitPresentationMode && this._video.addEventListener(Ui.WEBKIT_PRESENTATION_MODE_CHANGED, ( () => {
            this.fire(this.pictureInPictureActive ? Ui.ENTER_PICTURE_IN_PICTURE : Ui.LEAVE_PICTURE_IN_PICTURE)
        }
        ))
    }
    ,
    n._attachEventProxies = function(e) {
        Object.values(Ui).forEach((t => {
            const n = e => this._onVideoEvent(t, e);
            e.addEventListener(t, n),
            this._eventHandlers[t] = n
        }
        )),
        this._listenerWebKitFullscreenEnter = () => {
            this._handleNativeFullscreenEnter()
        }
        ,
        this._listenerWebKitFullscreenExit = () => {
            this._handleNativeFullscreenExit()
        }
        ,
        this._video.addEventListener(Ui.WEBKIT_BEGIN_FULLSCREEN, this._listenerWebKitFullscreenEnter),
        this._video.addEventListener(Ui.WEBKIT_END_FULLSCREEN, this._listenerWebKitFullscreenExit)
    }
    ,
    n._detachEventProxies = function(e) {
        Object.entries(this._eventHandlers).forEach(( ([t,n]) => {
            e.removeEventListener(t, n)
        }
        )),
        this._eventHandlers = {},
        this._video.removeEventListener(Ui.WEBKIT_BEGIN_FULLSCREEN, this._listenerWebKitFullscreenEnter),
        this._video.removeEventListener(Ui.WEBKIT_END_FULLSCREEN, this._listenerWebKitFullscreenExit),
        clearTimeout(this._pollingTimeoutId),
        this._pollingTimeoutId = null
    }
    ,
    n._onVideoEvent = function(e, t) {
        this.fire(e, t)
    }
    ,
    n.requestPictureInPicture = function() {
        try {
            const e = this;
            return rc(function(t, n) {
                var r = function() {
                    if (e._video.readyState < e._video.HAVE_METADATA)
                        return function(e) {
                            if (!void 0)
                                return e && e.then ? e.then(sc) : Promise.resolve()
                        }(e._initPreload())
                }();
                return r && r.then ? r.then(n) : n()
            }(0, (function() {
                try {
                    var t;
                    return null !== (t = e._video.requestPictureInPicture()) && void 0 !== t ? t : e._video.webkitSetPresentationMode("picture-in-picture")
                } catch (n) {
                    throw new Error("Picture-in-picture is not supported by this browser",n)
                }
            }
            )))
        } catch (e_) {
            return Promise.reject(e_)
        }
    }
    ,
    n.play = function() {
        return this._video.play()
    }
    ,
    n.pause = function() {
        this._video.pause()
    }
    ,
    n.setVideoSrc = function(e) {
        try {
            const t = this;
            return rc(ac(ic((function() {
                return rc(O(e), (function(e) {
                    t.fire(Hi.CURRENT_FILE_CHANGE, t._currentFile),
                    t._hls.loadSource(e),
                    t._video.webkitCurrentPlaybackTargetIsWireless && t._hls.stopLoad()
                }
                ))
            }
            ), (function(e) {
                t._handleFatalError(`error setting video src: ${e}`)
            }
            ))))
        } catch (e_) {
            return Promise.reject(e_)
        }
    }
    ,
    n.getCurrentStream = function(e="video") {
        var t, n;
        let r = null == (t = this._hls) ? void 0 : t.currentLevel;
        var i, o;
        return "audio" === e ? (r = null == (i = this._hls) ? void 0 : i.audioTrack,
        (null == (o = this._streams.audio) ? void 0 : o[r]) || null) : (null == (n = this._streams.video) ? void 0 : n[r]) || null
    }
    ,
    n._pickFile = function() {
        if (this._files.length < 1)
            return null;
        const e = this._files.slice(0).sort(( (e, t) => e.priority - t.priority));
        return e[0]
    }
    ,
    n._updateCurrentFile = function() {
        const e = this._pickFile();
        e ? this.currentFile = e : this._handleFatalError("all files failed")
    }
    ,
    n._initPreload = function() {
        return new Promise((e => {
            this.once(Ui.LOADED_METADATA, e)
        }
        ))
    }
    ,
    n._isNearLiveEdge = function(e) {
        return e >= this.liveEdgeTime - 3
    }
    ,
    n._isNearLiveTail = function(e) {
        return e <= this.liveTailTime + 3
    }
    ,
    n.exitPictureInPicture = function() {
        try {
            const e = this;
            return "picture-in-picture" === e._video.webkitPresentationMode ? rc(e._video.webkitSetPresentationMode("inline")) : rc(document.exitPictureInPicture())
        } catch (e_) {
            return Promise.reject(e_)
        }
    }
    ,
    n.getBitrateAtTime = function(e, t="video", n="average") {
        var r;
        const i = null == (r = this._hls) ? void 0 : r.currentLevel;
        if (-1 === i || void 0 === i)
            return 0;
        const o = "average" === n ? "averageBitrate" : "bitrate";
        var s;
        return "video" === t ? null == (s = this._hls.levels[i]) ? void 0 : s[o] : this._hls.audioTracks[this._hls.audioTrack].bitrate
    }
    ,
    n.getHlsJs = function() {
        return this._hls
    }
    ,
    n.endLive = function() {
        this._streamOnline = !1,
        this.fire(Ui.ENDED)
    }
    ,
    n.takeSnapshot = function() {
        uo(this._video, this._videoWrapper)
    }
    ,
    n.removeSnapshot = function() {
        co(this._videoWrapper)
    }
    ,
    n.swapVideo = function(e, t) {
        const n = e.paused;
        e.pause(),
        this._detachEventProxies(e),
        e.parentElement.replaceChild(t, e),
        this._updatePlayRequestVideo(),
        this._attachEventProxies(t),
        this._video = t,
        t.currentTime = e.currentTime,
        n || t.play()
    }
    ,
    n.onexternaldisplayactivated = function() {
        this._externalDisplayActivated || (this._video !== this._airPlayVideoElement && (this._originalVideo = this._video,
        this.swapVideo(this._video, this._airPlayVideoElement)),
        this._externalDisplayActivated = !0)
    }
    ,
    n.onexternaldisplaydeactivated = function() {
        this._externalDisplayActivated && (this._originalVideo && (this.swapVideo(this._airPlayVideoElement, this._originalVideo),
        this._originalVideo = null),
        this._externalDisplayActivated = !1)
    }
    ,
    n.showExternalDisplayPicker = function() {
        this._airPlayVideoElement.webkitShowPlaybackTargetPicker(),
        this._loadAirPlayMetadata().then(( () => this._airPlayVideoElement.webkitShowPlaybackTargetPicker())).catch((e => {}
        ))
    }
    ,
    n.addTextTrack = function(e) {
        return this._captionsTrack || this.loadTextTrack(e.label, e.language, e.id),
        this._captionsTrack
    }
    ,
    n.removeTextTrack = function(e) {}
    ,
    n.getCuesForTrack = function(e) {
        return this._video.textTracks[e.id].cues || []
    }
    ,
    n.getActiveCuesForTrack = function(e) {
        var t;
        return (null == (t = this._video.textTracks[e.id]) ? void 0 : t.activeCues) || []
    }
    ,
    n.setModeForTrack = function(e, t) {
        this._captionsTrack.mode = t;
        const n = "disabled" === t && !this._captionsLoading;
        this._hls.subtitleTrack = n ? -1 : parseInt(e.id)
    }
    ,
    n.loadTextTrack = function(e, t, n) {
        if (!this._captionsTrack) {
            const r = new Uu({
                label: e,
                id: `${n}`,
                kind: "captions",
                language: t
            },this._telecineVideo);
            this._telecineVideo.textTracks = Zi([r]),
            this._captionsTrack = this._video.addTextTrack(r.kind, r.label, r.language),
            this._listenerCaptionsCue = () => {
                this._telecineVideo.textTracks[0].dispatchEvent("cuechange")
            }
            ,
            this._captionsTrack.addEventListener("cuechange", this._listenerCaptionsCue)
        }
    }
    ,
    n.setCaptionsShouldDisplay = function(e) {
        this._captionsVisible = e
    }
    ,
    n.setCaptionsShouldLoad = function(e) {
        this._captionsLoading = e,
        this._hls.subtitleTrack = 0
    }
    ,
    n._handleFatalError = function(e) {
        this.fire(Hi.SCANNER_ERROR, {
            reason: `hls.js fatal error: ${e}`
        })
    }
    ,
    n._attachHlsJsEvents = function() {
        const e = window.Hls.Events
          , t = {
            [e.ERROR]: this.hlsJsError,
            [e.MANIFEST_LOADED]: this.handleManifestLoaded,
            [e.LEVEL_LOADED]: this.handleLevelLoaded,
            [e.LEVEL_SWITCHED]: this.handleLevelSwitched,
            [e.FPS_DROP]: this.handleFPSDrop,
            [e.FRAG_LOADED]: this.handleFragmentLoaded,
            [e.NON_NATIVE_TEXT_TRACKS_FOUND]: this.handleNonNativeTextTracksFound,
            [e.CUES_PARSED]: this.handleCuesParsed,
            [e.BUFFER_APPENDED]: this.handleBufferAppended
        };
        for (const n in t) {
            const e = t[n];
            e && (this._hls.on(n, e),
            this._hlsEventHandlers[n] = e)
        }
    }
    ,
    n._detachHlsJsEvents = function() {
        if (!this._hls)
            return;
        const e = window.Hls.Events;
        Object.entries(this._hlsEventHandlers).forEach(( ([t,n]) => {
            this._hls.off(e[t], n)
        }
        )),
        this._hlsEventHandlers = {}
    }
    ,
    l(t, [{
        key: "preload",
        get: function() {
            return this._preload
        },
        set: function(e) {
            this._preload = e
        }
    }, {
        key: "currentTime",
        get: function() {
            return this._video ? this._video.currentTime + this._eventStartTimeOffset : 0
        },
        set: function(e) {
            this._isNearLiveEdge(e) && (e = this.liveEdgeTime),
            this._video.currentTime = Math.max(e - this._eventStartTimeOffset, 0)
        }
    }, {
        key: "paused",
        get: function() {
            return this._video.paused
        }
    }, {
        key: "ended",
        get: function() {
            return this._video.ended
        }
    }, {
        key: "videoWidth",
        get: function() {
            return this._video.videoWidth
        }
    }, {
        key: "videoHeight",
        get: function() {
            return this._video.videoHeight
        }
    }, {
        key: "duration",
        get: function() {
            return this._video.duration
        }
    }, {
        key: "buffered",
        get: function() {
            return this._video.buffered
        }
    }, {
        key: "playbackRate",
        get: function() {
            return this._video.playbackRate
        },
        set: function(e) {
            this._video.playbackRate = e
        }
    }, {
        key: "muted",
        get: function() {
            return this._video.muted
        },
        set: function(e) {
            this._video.muted = e
        }
    }, {
        key: "volume",
        get: function() {
            return U(this._video.volume)
        },
        set: function(e) {
            this._video.volume = x(e)
        }
    }, {
        key: "played",
        get: function() {
            return this._video.played
        }
    }, {
        key: "autoPictureInPicture",
        get: function() {
            return this._video.autoPictureInPicture
        },
        set: function(e) {
            this._video.autoPictureInPicture = e
        }
    }, {
        key: "disablePictureInPicture",
        get: function() {
            return this._video.disablePictureInPicture
        },
        set: function(e) {
            this._video.disablePictureInPicture = e
        }
    }, {
        key: "currentFile",
        get: function() {
            return this._currentFile
        },
        set: function(e) {
            this._currentFile = e,
            this.setVideoSrc(e.src)
        }
    }, {
        key: "video",
        get: function() {
            return this._telecineVideo
        },
        set: function(e) {
            this._telecineVideo !== e && (this._captionsTrack && this._captionsTrack.removeEventListener("cuechange", this._listenerCaptionsCue),
            this._telecineVideo = e,
            this._files = e.files.filter((e => -1 !== t.supportedVideoTypes.indexOf(e.mime))),
            this._customLoader.setPlaylistRefreshUrl(e.metadata.playlistRefreshUrl),
            this._updateCurrentFile())
        }
    }, {
        key: "externalDisplayAvailable",
        get: function() {
            return !0
        }
    }, {
        key: "externalDisplayActive",
        get: function() {
            return this._externalDisplayActivated
        }
    }, {
        key: "latency",
        get: function() {
            var e;
            return (null == (e = this._hls) ? void 0 : e.latency) || 0
        }
    }, {
        key: "lowLatencyMode",
        get: function() {
            var e, t;
            return null !== (e = null == (t = this._hls) ? void 0 : t.lowLatencyMode) && void 0 !== e && e
        },
        set: function(e) {
            this._hls && (this._hls.lowLatencyMode = e)
        }
    }, {
        key: "presentationDelay",
        get: function() {
            var e;
            return (null == (e = this._hls) ? void 0 : e.targetLatency) || 0
        }
    }, {
        key: "videoElement",
        get: function() {
            return this._video
        }
    }, {
        key: "manifest",
        get: function() {
            const {audio: e, video: t} = this._streams;
            return {
                audio: e.toReversed(),
                video: t.toReversed()
            }
        }
    }, {
        key: "atLiveEdge",
        get: function() {
            return this._isNearLiveEdge(this.currentTime)
        }
    }, {
        key: "liveEdgeTime",
        get: function() {
            var e;
            return ((null == (e = this._hls) ? void 0 : e.liveSyncPosition) || 0) + this._eventStartTimeOffset
        }
    }, {
        key: "atLiveTail",
        get: function() {
            return this._isNearLiveTail(this.currentTime)
        }
    }, {
        key: "liveTailTime",
        get: function() {
            var e;
            if (null != (e = this._hls) && e.latestLevelDetails) {
                const e = this._hls.latestLevelDetails.fragments[0];
                return ((null == e ? void 0 : e.start) || 0) + this._eventStartTimeOffset
            }
            return this._eventStartTimeOffset
        }
    }, {
        key: "pictureInPictureActive",
        get: function() {
            return "picture-in-picture" === this._video.webkitPresentationMode || !!document.pictureInPictureElement
        }
    }, {
        key: "restrictedStreamIndexes",
        get: function() {
            var e;
            return null == (e = this._brain) ? void 0 : e.getWhitelist()
        },
        set: function(e) {
            var t;
            null == (t = this._brain) || t.lock(e)
        }
    }, {
        key: "preloadStreamIndex",
        get: function() {
            var e;
            return null == (e = this._brain) ? void 0 : e.getPreloadStreamIndex()
        },
        set: function(e) {
            var t;
            null == (t = this._brain) || t.setPreloadStreamIndex(e)
        }
    }], [{
        key: "displayName",
        get: function() {
            return "HlsJsScanner"
        }
    }, {
        key: "supportsMse",
        get: function() {
            return !0
        }
    }, {
        key: "supportsLive",
        get: function() {
            return !0
        }
    }, {
        key: "supportedVideoTypes",
        get: function() {
            return [Mi.hlsLive]
        }
    }])
}(Pn);
function sc() {}
function ac(e) {
    if (e && e.then)
        return e.then(sc)
}
const uc = document.createElement("video");
let cc = function(e) {
    function t(t, n={}) {
        var r, i;
        return (i = e.call(this, t, n) || this)._apiManifestUrl = null,
        i._playInitiated = !1,
        i._atLiveEdge = !0,
        i._atLiveTail = !1,
        i._secondsBehindPlaylistStart = 0,
        i._playlistOffsetSet = !1,
        i.reset(),
        i.dvrEnabled = null !== (r = n.dvrEnabled) && void 0 !== r && r,
        i.getLiveEventStartTimeEpoch = n.getLiveEventStartTimeEpoch,
        window.addEventListener("online", ( () => {
            i.play()
        }
        )),
        i
    }
    _(t, e),
    t.supported = function() {
        return t.supportedVideoTypes.length > 0
    }
    ;
    var n = t.prototype;
    return n.deactivate = function() {
        e.prototype.deactivate.call(this),
        this.reset()
    }
    ,
    n.reset = function() {
        this._manifestRefreshTimeout && clearTimeout(this._manifestRefreshTimeout),
        this._onReady = null,
        this._isOnline = !1,
        this._hasLiveEventEnded = !1,
        this._hlsAvailabilityCheckTimeout = null,
        this._manifestRefreshTimeout = null,
        this._secondsBehindPlaylistStart = 0,
        this._playlistOffsetSet = !1,
        this._abr = new Lu(this,this._options),
        this._restrictedStreamIndexes = []
    }
    ,
    n.endLive = function() {
        this._isOnline = !1,
        this._hasLiveEventEnded = !0,
        clearTimeout(this._manifestRefreshTimeout),
        this._video.pause(),
        function(e) {
            setTimeout(e, 0)
        }(( () => {
            e.prototype.deactivate.call(this),
            this.fire(Ui.ENDED)
        }
        ))
    }
    ,
    n._setUpRefreshTimer = function() {
        const e = Se(this.video.metadata.playlistRefreshUrl.split("?")[1]);
        e.expires && (this._manifestRefreshTimeout = setTimeout(( () => {
            this._refreshLiveApiPlaylistUrl()
        }
        ), 1e3 * (e.expires - 10)))
    }
    ,
    n._refreshLiveApiPlaylistUrl = function(e=0) {
        const t = this.video.metadata.playlistRefreshUrl;
        return Qe(t).json().then((n => {
            if (!("url"in n))
                throw new Error(`Error parsing 'url' key from player live API refresh endpoint: ${t} ${n}`);
            return this._loadNativeHlsManifest(n.url.hls).then(( () => (this.play(),
            this._checkHlsAvailability(5e3),
            null))).catch(( () => this._refreshLiveApiPlaylistUrl(++e)))
        }
        )).catch(( () => {
            if (e >= 3)
                throw new Error(`Manifest failed to load after ${e} attempts.`);
            return ++e,
            this._refreshLiveApiPlaylistUrl(e)
        }
        ))
    }
    ,
    n._setUpLiveEventListeners = function() {
        this.on(Bi.STREAM_OFFLINE, ( () => {
            this._isOnline = !1
        }
        ))
    }
    ,
    n._setUpNativeHls = function(e) {
        return this._setUpLiveEventListeners(),
        this._isOnline = !0,
        this.fire(Bi.STREAM_ONLINE),
        this._checkHlsAvailability(5e3),
        Promise.resolve(e)
    }
    ,
    n._loadNativeHlsManifest = function(e) {
        return this._apiManifestUrl = e,
        /json=1/.test(e) ? Qe(e).json().then((e => {
            if (!("url"in e))
                throw new Error(`Error parsing 'url' key from Live API manifest endpoint: ${this._apiManifestUrl} ${e}`);
            this._video.src = this._getUrlWithMinSecondsParam(e.url),
            this._setUpRefreshTimer()
        }
        )).catch((e => {
            const t = this.video.metadata.playlistRefreshUrl;
            return Qe(t).json().then((e => {
                if (!("url"in e))
                    throw new Error(`Error parsing 'url' key from player live API refresh endpoint: ${t} ${e}`);
                this._apiManifestUrl = e.url.ios,
                this._video.src = this._getUrlWithMinSecondsParam(e.url.ios),
                this._setUpRefreshTimer()
            }
            ))
        }
        )) : (this._video.src = this._getUrlWithMinSecondsParam(e),
        this._setUpRefreshTimer(),
        Promise.resolve())
    }
    ,
    n._getUrlWithMinSecondsParam = function(e) {
        if (this.dvrEnabled)
            return e;
        const t = new URL(e);
        return t.searchParams.set("min_seconds", "30"),
        t.toString()
    }
    ,
    n._loadTextTracks = function() {
        const e = this._video.textTracks;
        if (null != e && e.length)
            for (let t = 0; t < e.length; t++) {
                const n = e[t];
                this._loadTextTrack(n)
            }
    }
    ,
    n._loadTextTrack = function(e) {
        if (e && !this._captionsTrack) {
            const {label: t, kind: n, language: r, id: i} = e
              , o = new Uu({
                label: t,
                kind: n,
                language: r,
                id: i
            },this._telecineVideo);
            this._telecineVideo.textTracks = Zi([o]),
            this._addTextTrackListeners(o, e),
            this.fire(Hi.TEXT_TRACKS_AVAILABLE),
            this._captionsTrack = e
        }
    }
    ,
    n.setModeForTrack = function(e, t) {
        return this._captionsTrack && this._captionsTrack.mode !== t && (this._captionsTrack.mode = t),
        this
    }
    ,
    n.getActiveCuesForTrack = function(e) {
        return this._captionsTrack && "disabled" !== this._captionsTrack.mode ? this._captionsTrack.activeCues : []
    }
    ,
    n.addTextTrack = function(e) {
        return this._captionsTrack || this._loadTextTracks(),
        this._captionsTrack
    }
    ,
    n._checkHlsAvailability = function(e) {
        "number" == typeof se.iOS && se.iOS < 9 || this._hlsAvailabilityCheckTimeout || (this._hlsAvailabilityCheckTimeout = setTimeout(( () => {
            if (!this._isOnline)
                return;
            const e = new XMLHttpRequest;
            e.onload = () => {
                410 !== e.status ? (200 !== e.status && this.fire(Bi.STREAM_OFFLINE),
                e.response.match(/^#EXTM3U\n#EXT-X-VERSION:3\n$/) && this.fire(Bi.STREAM_OFFLINE)) : this._refreshLiveApiPlaylistUrl()
            }
            ,
            e.onerror = () => {
                this.fire(Bi.STREAM_OFFLINE)
            }
            ,
            /json=1/.test(this._apiManifestUrl) ? Qe(this._apiManifestUrl).json().then((t => {
                "url"in t || this.fire(Bi.STREAM_OFFLINE),
                e.open("GET", t.url),
                e.send()
            }
            )).catch(( () => {
                e.open("GET", this._apiManifestUrl),
                e.send()
            }
            )) : (e.open("GET", this._apiManifestUrl),
            e.send())
        }
        ), e))
    }
    ,
    n._shouldSnapToLiveEdge = function(e) {
        return e >= this.liveEdgeTime - 3
    }
    ,
    n._hasDriftedBehindLiveEdge = function(e) {
        return e >= this.liveEdgeTime - 6
    }
    ,
    n._isNearLiveTail = function(e) {
        return e <= this.liveTailTime + 6
    }
    ,
    n.setVideoSrc = function(e) {
        this._onReady = this._setUpNativeHls(e).then(( () => (this._apiManifestUrl = e,
        this._loadNativeHlsManifest(e))))
    }
    ,
    n.ontimeupdate = function() {
        e.prototype.ontimeupdate.call(this),
        this.atLiveTail = this._isNearLiveTail(this._video.currentTime),
        this._shouldSnapToLiveEdge(this._video.currentTime) ? this.atLiveEdge = !0 : (this._video.playbackRate < 1 || this._hasDriftedBehindLiveEdge()) && (this.atLiveEdge = !1)
    }
    ,
    n.onplaying = function() {
        this._playInitiated = !0
    }
    ,
    n.oncanplay = function() {
        if (!this._playInitiated) {
            const e = this._video.seekable.length;
            e > 0 && (this._video.currentTime = this._video.seekable.end(e - 1))
        }
        if (!this._playlistOffsetSet) {
            this._playlistOffsetSet = !0;
            const e = this._video.getStartDate().getTime() / 1e3;
            this._secondsBehindPlaylistStart = e - this.getLiveEventStartTimeEpoch()
        }
        this._loadTextTracks()
    }
    ,
    n.onprogress = function() {
        this._hlsAvailabilityCheckTimeout && (clearTimeout(this._hlsAvailabilityCheckTimeout),
        this._hlsAvailabilityCheckTimeout = null)
    }
    ,
    n.onstalled = function() {
        this._checkHlsAvailability(1e4)
    }
    ,
    n.onerror = function() {
        return this._video.error.code === this._video.error.MEDIA_ERR_SRC_NOT_SUPPORTED ? (Qe(this._apiManifestUrl).then(( () => {
            e.prototype.onerror.call(this)
        }
        )).catch((t => {
            t instanceof Le ? this.fire(Ui.ERROR, new lo("MediaNetworkError","A network error ocurred while fetching the media.")) : e.prototype.onerror.call(this)
        }
        )),
        !1) : e.prototype.onerror.call(this)
    }
    ,
    n.onwaiting = function() {
        this._checkHlsAvailability(1e4)
    }
    ,
    n.pause = function() {
        this.dvrEnabled && (this.atLiveEdge = !1),
        e.prototype.pause.call(this)
    }
    ,
    n.play = function() {
        return e.prototype.play.call(this, ( () => this._onReady))
    }
    ,
    l(t, [{
        key: "currentTime",
        get: function() {
            return this._secondsBehindPlaylistStart + this._video.currentTime
        },
        set: function(e) {
            if (this.liveEdgeTime) {
                const t = e >= this.liveEdgeTime - 3;
                this.atLiveEdge = t
            }
            this._video.currentTime = e - this._secondsBehindPlaylistStart
        }
    }, {
        key: "liveEdgeTime",
        get: function() {
            const e = this._video.seekable.length;
            return e > 0 ? this._secondsBehindPlaylistStart + this._video.seekable.end(e - 1) : 0
        }
    }, {
        key: "atLiveEdge",
        get: function() {
            return this._atLiveEdge
        },
        set: function(e) {
            this.dvrEnabled && (this._atLiveEdge = e,
            this._video.playbackRate > 1 && e && (this._video.playbackRate = 1))
        }
    }, {
        key: "atLiveTail",
        get: function() {
            return this._atLiveTail
        },
        set: function(e) {
            this.dvrEnabled && (this._atLiveTail = e,
            this._video.playbackRate < 1 && e && (this._video.playbackRate = 1))
        }
    }, {
        key: "liveTailTime",
        get: function() {
            return this._video.seekable.length > 0 ? this._secondsBehindPlaylistStart + this._video.seekable.start(0) : 0
        }
    }, {
        key: "ended",
        get: function() {
            return this._hasLiveEventEnded
        }
    }, {
        key: "supportsPlaybackRate",
        get: function() {
            return e.prototype.supportsPlaybackRate && this.dvrEnabled
        }
    }], [{
        key: "displayName",
        get: function() {
            return "NativeHLSLiveScanner"
        }
    }, {
        key: "supportsMse",
        get: function() {
            return !1
        }
    }, {
        key: "supportsLive",
        get: function() {
            return !0
        }
    }, {
        key: "supportedVideoTypes",
        get: function() {
            const e = [];
            return "function" != typeof uc.canPlayType || uc.canPlayType(Mi.hlsLive).replace(/^no$/, "") && e.push(Mi.hlsLive),
            e
        }
    }])
}(Oo)
  , lc = function() {
    function e(e, t={}) {
        this._telecine = e,
        this._element = e._element,
        this._options = t
    }
    var t = e.prototype;
    return t.activate = function() {
        throw new lo("NotImplemented","The effect must implement the activate method.")
    }
    ,
    t.deactivate = function() {
        throw new lo("NotImplemented","The effect must implement the deactivate method.")
    }
    ,
    l(e, null, [{
        key: "displayName",
        get: function() {
            return "Effect"
        }
    }, {
        key: "supported",
        get: function() {
            return !1
        }
    }, {
        key: "supportedScanners",
        get: function() {
            return []
        }
    }])
}();
const dc = new WeakMap
  , hc = new WeakMap;
let fc = function() {
    return l((function({src: e, mime: t, id: n=Ie(), priority: r=0, metadata: i={}}, o) {
        if (!e)
            throw new TypeError("Must provide a src for the file.");
        if (!t)
            throw new TypeError("Must provide a mime type for the file.");
        Object.defineProperties(this, {
            mime: {
                value: t,
                enumerable: !0
            },
            id: {
                value: `${n}`,
                enumerable: !0
            },
            metadata: {
                value: i,
                enumerable: !0
            }
        }),
        this.video = o,
        this.priority = r,
        this.src = e
    }
    ), [{
        key: "priority",
        get: function() {
            return dc.get(this)
        },
        set: function(e) {
            if (!("number" == typeof (e = parseInt(e, 10)) && isFinite(e) && Math.floor(e) === e && e >= 0))
                throw new TypeError("The file priority must be an integer greater than or equal to 0.");
            dc.set(this, e)
        }
    }, {
        key: "src",
        get: function() {
            return hc.get(this)
        },
        set: function(e) {
            hc.set(this, e),
            this.video.fire(Hi.FILE_SRC_UPDATE, this)
        }
    }, {
        key: "restrictedStreamIndexes",
        get: function() {
            if (!Object.getOwnPropertyDescriptor(Object.getPrototypeOf(this.video.currentScanner), "restrictedStreamIndexes"))
                throw new ReferenceError("The current scanner does not support streams.");
            return this.video.currentScanner.restrictedStreamIndexes
        },
        set: function(e) {
            if (!Array.isArray(e))
                throw new TypeError("Indexes must be an array.");
            if (!Object.getOwnPropertyDescriptor(Object.getPrototypeOf(this.video.currentScanner), "restrictedStreamIndexes"))
                throw new ReferenceError("The current scanner does not support streams.");
            this.video.currentScanner.restrictedStreamIndexes = e
        }
    }])
}()
  , _c = function(e) {
    function t({enabled: t=!1, id: n=Ie(), kind: r="", label: i="", language: o="", provenance: s=""}, a) {
        var u;
        return (u = e.call(this) || this)._enabled = t,
        Object.defineProperties(u, {
            kind: {
                value: r,
                enumerable: !0
            },
            label: {
                value: i,
                enumerable: !0
            },
            language: {
                value: o,
                enumerable: !0
            },
            id: {
                value: `${n}`,
                enumerable: !0
            },
            provenance: {
                value: s,
                enumerable: !0
            }
        }),
        u.video = a,
        u
    }
    return _(t, e),
    t.prototype.dispatchEvent = function(e) {
        this.fire(e, {
            target: this
        })
    }
    ,
    l(t, [{
        key: "enabled",
        get: function() {
            return this._enabled
        },
        set: function(e) {
            this._enabled = e
        }
    }, {
        key: "active",
        get: function() {
            return this._enabled
        }
    }])
}(Pn);
const pc = "default";
let vc = function() {
    function e() {
        this._cdmList = {},
        this._preferredKeySystems = {},
        this._licenseTokenUrls = {},
        this._licenseUrls = {},
        this._certificateUrls = {},
        this._keySessions = {},
        this._keyChainState = pc,
        this._keyTypes = {
            KEYCHAIN_DEFAULT: pc,
            KEYCHAIN_SD_FALLBACK: "sd-fallback"
        }
    }
    var t = e.prototype;
    return t.getAllKeySessions = function() {
        return Object.values(this._keySessions) || []
    }
    ,
    t.getCdms = function(e) {
        return this._cdmList[e]
    }
    ,
    t.getKeySystem = function(e) {
        return this._preferredKeySystems[e]
    }
    ,
    t.getAllPreferredKeySystems = function() {
        return this._preferredKeySystems
    }
    ,
    t.addCdms = function(e, t) {
        this._cdmList[t] = e
    }
    ,
    t.addKeySession = function(e, t) {
        this._keySessions[t] = e
    }
    ,
    t.addLicenseTokenUrl = function(e, t) {
        this._licenseTokenUrls[t] = e
    }
    ,
    t.addLicenseUrl = function(e, t) {
        this._licenseUrls[t] = e
    }
    ,
    t.addPreferredKeySystem = function(e, t) {
        this._preferredKeySystems[t] = e
    }
    ,
    t.closeAllKeySessions = function() {
        for (let e in this._keySessions)
            this._keySessions[e] && this._keySessions[e].sessionId && this._keySessions[e].close()
    }
    ,
    l(e, [{
        key: "state",
        get: function() {
            return this._keyChainState
        },
        set: function(e) {
            Object.values(this._keyTypes).indexOf(e) < 0 || (this._keyChainState = e)
        }
    }, {
        key: "activeKeySession",
        get: function() {
            return this._keySessions[this._keyChainState]
        }
    }, {
        key: "activeKeySystem",
        get: function() {
            return this._preferredKeySystems[this._keyChainState]
        }
    }, {
        key: "keyTypes",
        get: function() {
            return this._keyTypes
        }
    }, {
        key: "activeLicenseTokenUrl",
        get: function() {
            return this._licenseTokenUrls[this._keyChainState]
        }
    }, {
        key: "activeLicenseUrl",
        get: function() {
            return this._licenseUrls[this._keyChainState]
        }
    }])
}();
const mc = "com.apple.fps.1_0"
  , gc = "com.microsoft.playready";
function Ec(e, t, n) {
    return n ? t ? t(e) : e : (e && e.then || (e = Promise.resolve(e)),
    t ? e.then(t) : e)
}
let yc = function() {
    function e(e, t, n={}) {
        this.logPrefix = "DrmHandler 🔒:",
        this._hasFallbackAssets = !!e.fallback_asset,
        this._useHls = t,
        this._drmLaUrlParams = n,
        this._fallbackCallback = () => null,
        this._currentTime = 0,
        this._firstLaUrlRequest = !0,
        this._hasFallbackSourceUpdated = !1,
        this._encryptedEventName = null,
        this._boundGenerateRequest = this._generateRequest.bind(this),
        this._boundOnKeyStatus = this._onKeyStatus.bind(this),
        this._boundUpdateTimeRef = this.updateTimeRef.bind(this),
        this._keyChain = new vc,
        this._keyTypes = this._keyChain.keyTypes,
        this._keyChain.state = this._keyTypes.KEYCHAIN_DEFAULT,
        this.updateLAUrls(e)
    }
    var t = e.prototype;
    return t.init = function(e, t={}, n={}) {
        try {
            let r = !1;
            const i = this;
            return i._video = e._video,
            i._scanner = e,
            window.MediaKeys && window.navigator && window.navigator.requestMediaKeySystemAccess && window.MediaKeySystemAccess && window.MediaKeySystemAccess.prototype.getConfiguration || window.WebKitMediaKeys ? (n = i._initDataToArray(n),
            Ec(Tc((function() {
                if (i._keyChain.state === i._keyTypes.KEYCHAIN_SD_FALLBACK)
                    return i._scanner.once(Ui.SEEKING, i._boundUpdateTimeRef),
                    i._hasFallbackSourceUpdated = !0,
                    Ec(i.waitForPlayAttempt(), (function() {
                        const e = i.setUpKeySystem(t, n, i._keyTypes.KEYCHAIN_SD_FALLBACK).then(( () => {
                            i._scanner.currentTime = i._currentTime,
                            i._scanner.play()
                        }
                        ));
                        return r = !0,
                        e
                    }
                    ))
            }
            ), (function(e) {
                if (r)
                    return e;
                const o = i._keyChain.getCdms(i._keyTypes.KEYCHAIN_DEFAULT);
                return o ? Ec(Su(o, i._useHls, t), (function(e) {
                    let r = !1;
                    const s = i.getPreferredMediaKeySystem(e);
                    return s && s.mediaKeys ? (i._scanner.fire(Hi.DRM_CDM_CHANGE, s.name),
                    Tc((function() {
                        if (i._hasFallbackAssets) {
                            var e;
                            const t = s.name === o.widevine.id
                              , n = ( () => {
                                try {
                                    return window.location.origin !== window.parent.location.origin
                                } catch (e_) {
                                    return !0
                                }
                            }
                            )()
                              , a = null == (e = s.mediaKeys) ? void 0 : e.getStatusForPolicy;
                            return Ec(a ? s.mediaKeys.getStatusForPolicy({
                                minHdcpVersion: "1.0"
                            }) : "usable", (function(e) {
                                if (t && n || "output-restricted" === e) {
                                    const e = i._fallBackToSD();
                                    return r = !0,
                                    e
                                }
                            }
                            ), !a)
                        }
                    }
                    ), (function(e) {
                        return r ? e : Ec(i.waitForPlayAttempt(), (function() {
                            return i.setUpKeySystem(t, n)
                        }
                        ))
                    }
                    ))) : Promise.reject(So)
                }
                )) : Promise.reject("No CDMs set for keyType: " + i._keyTypes.KEYCHAIN_DEFAULT)
            }
            )))) : (i._scanner.fire(Hi.EME_UNSUPPORTED),
            Promise.reject("Encrypted Media Extensions are not supported!"))
        } catch (e_) {
            return Promise.reject(e_)
        }
    }
    ,
    t.updateTimeRef = function() {
        this._currentTime = this._scanner.currentTime
    }
    ,
    t.updateLAUrls = function(e) {
        this._keyChain.addCdms(e.cdms, this._keyTypes.KEYCHAIN_DEFAULT),
        e.fallback_asset && this._keyChain.addCdms(e.fallback_cdms, this._keyTypes.KEYCHAIN_SD_FALLBACK)
    }
    ,
    t.waitForPlayAttempt = function() {
        try {
            const e = this;
            return Ec(new Promise((t => {
                e._scanner.paused && !e._scanner.isPlayRequestActive ? (e._scanner.once(Ui.PLAY, ( () => t())),
                e._scanner.once(Ui.SEEKING, ( () => t()))) : t()
            }
            )))
        } catch (e_) {
            return Promise.reject(e_)
        }
    }
    ,
    t._initDataToArray = function(e={}) {
        if (void 0 === e || void 0 === e.inits)
            return e;
        const t = di(e);
        for (var n = 0, r = Object.entries(t.inits); n < r.length; n++) {
            const [t,s] = r[n];
            for (var i = 0, o = Object.entries(s); i < o.length; i++) {
                const [t,n] = o[i];
                if (void 0 === n || void 0 === n.initData)
                    return e;
                n.initData = eo(n.initData)
            }
        }
        return t
    }
    ,
    t.getPreferredMediaKeySystem = function(e) {
        let t = e.find((e => (e.name === mc || e.name === gc) && null !== e.mediaKeys));
        return t || (t = e.find((e => null !== e.mediaKeys))),
        t
    }
    ,
    t.setUpKeySystem = function(e, t, n=this._keyTypes.KEYCHAIN_DEFAULT) {
        const r = this
          , i = this._keyChain.getCdms(n);
        return i ? Su(i, this._useHls, e).then(function(e) {
            return function() {
                for (var t = [], n = 0; n < arguments.length; n++)
                    t[n] = arguments[n];
                try {
                    return Promise.resolve(e.apply(this, t))
                } catch (e_) {
                    return Promise.reject(e_)
                }
            }
        }((function(e) {
            const o = r.getPreferredMediaKeySystem(e);
            if (!o || !o.mediaKeys)
                throw r._scanner.fire(Hi.EME_UNSUPPORTED),
                new Error(So);
            r._keyChain.addPreferredKeySystem(o, n);
            const s = r._keyChain.activeKeySystem && function(e, t) {
                let n = null;
                return Object.keys(e).forEach((r => {
                    t.name === e[r].id && (n = e[r])
                }
                )),
                n
            }(i, r._keyChain.activeKeySystem);
            if (r._scanner.fire(Hi.DRM_CDM_CHANGE, o.name),
            !s)
                throw r._scanner.fire(Hi.EME_UNSUPPORTED),
                new Error("No valid key system was found.");
            return Tc((function() {
                if (s.certificate)
                    return function(e) {
                        return e && e.then ? e.then(Sc) : Promise.resolve()
                    }(bu(s.certificate, o.mediaKeys))
            }
            ), (function() {
                r._keyChain.addLicenseTokenUrl(s.license_url, n);
                const e = t && t.inits && t.inits[s.id];
                return e || r._addEncryptedHandler(s, n),
                r._setMediaKeys(n).then(( () => {
                    const t = r._keyChain.state === n;
                    return e && t && r._boundGenerateRequest(e.cenc, n)
                }
                ))
            }
            ))
        }
        ))) : Promise.reject("No CDMs set for keyType: " + n)
    }
    ,
    t.destroy = function() {
        this._keyChain && this._keyChain.closeAllKeySessions(),
        this._video && this._video.removeEventListener(this._encryptedEventName, this._boundGenerateRequest)
    }
    ,
    t._switchKeyChainState = function(e) {
        try {
            var t;
            const n = this;
            return n._keyChain.state = e,
            null == (t = n._keyChain.activeKeySession) || t.addEventListener("message", (e => n._getLicense(e))),
            Ec()
        } catch (e_) {
            return Promise.reject(e_)
        }
    }
    ,
    t._addEncryptedHandler = function(e, t) {
        this._encryptedEventName = "encrypted",
        this._keyChain.addLicenseUrl(e.license_url, t),
        this._useHls && (this._certificateUrl = e.certificate_url,
        this._encryptedEventName = "webkitneedkey"),
        this._video.addEventListener(this._encryptedEventName, this._boundGenerateRequest)
    }
    ,
    t._setMediaKeys = function(e) {
        if (this._useHls)
            this._video.webkitSetMediaKeys(this._keyChain.activeKeySystem.mediaKeys);
        else {
            this._video.mediaKeys;
            const t = this._video.mediaKeys || this._keyChain.activeKeySystem.mediaKeys;
            if (this._keyChain.addKeySession(this._createSession(t), e),
            e === this._keyChain.state && this._keyChain.activeKeySession.addEventListener("message", (e => this._getLicense(e))),
            !this._video.mediaKeys)
                return this._video.setMediaKeys(this._keyChain.activeKeySystem.mediaKeys)
        }
        return Promise.resolve()
    }
    ,
    t._createSession = function(e, t, n) {
        const r = t && n ? e.createSession(t, n) : e.createSession();
        if (!r)
            throw new Error("Could not create media key session");
        return r
    }
    ,
    t._generateRequest = function(e, t) {
        return t = t || this._keyChain.state,
        this._keyChain.activeKeySystem.name === mc ? (this._loadFairPlayCertificate(this._certificateUrl).then((n => {
            this._contentId = function(e) {
                const t = function(e) {
                    const t = new Uint16Array(e.buffer);
                    return String.fromCharCode.apply(null, t)
                }(e)
                  , n = document.createElement("a");
                return n.href = t,
                n.hostname
            }(e.initData);
            const r = function(e, t, n) {
                const r = new Uint8Array(function(e) {
                    const t = new ArrayBuffer(2 * e.length)
                      , n = new Uint16Array(t);
                    for (let r = 0, i = e.length; r < i; r++)
                        n[r] = e.charCodeAt(r);
                    return n
                }(t).buffer);
                let i = 0;
                const o = new ArrayBuffer(e.byteLength + 4 + r.byteLength + 4 + n.byteLength)
                  , s = new DataView(o);
                new Uint8Array(o,i,e.byteLength).set(e),
                i += e.byteLength,
                s.setUint32(i, r.byteLength, !0),
                i += 4;
                const a = new Uint8Array(o,i,r.byteLength);
                return a.set(r),
                i += a.byteLength,
                s.setUint32(i, n.byteLength, !0),
                i += 4,
                new Uint8Array(o,i,n.byteLength).set(n),
                new Uint8Array(o,0,o.byteLength)
            }(e.initData, this._contentId, n);
            return this._keyChain.addKeySession(this._createSession(this._keyChain.activeKeySystem.mediaKeys, "video/mp4", r), t),
            this._keyChain.activeKeySession.contentId = this._contentId,
            this._keyChain.activeKeySession.addEventListener("webkitkeymessage", (e => this._getLicense(e))),
            this._keyChain.activeKeySession.addEventListener("webkitkeyerror", (e => {
                this._hasFallbackAssets ? this._fallBackToSD() : this._scanner.fire(Hi.DRM_OUTPUT_RESTRICTED)
            }
            )),
            n
        }
        )).catch((e => {
            this._scanner.fire(e.error, e.payload)
        }
        )),
        !0) : !this._keyChain.activeKeySession.sessionId && !this._activeKeySession && (this._keyChain.activeKeySession.addEventListener("keystatuseschange", this._boundOnKeyStatus),
        this._activeKeySession = this._keyChain.activeKeySession.generateRequest(e.initDataType, e.initData).catch(( () => {
            this._scanner.fire(Hi.DRM_FAILURE)
        }
        )),
        !0)
    }
    ,
    t._onKeyStatus = function() {
        let e = !1;
        const t = Array.from(this._keyChain.activeKeySession.keyStatuses.values());
        if (t.forEach(( (t, n) => {
            "expired" === t && (e = !0)
        }
        )),
        t.length && t.every((e => "output-restricted" === e))) {
            if (this._hasFallbackAssets)
                return void this._fallBackToSD();
            this._scanner.fire(Hi.DRM_OUTPUT_RESTRICTED)
        }
        e && this._keyChain.activeKeySession.close()
    }
    ,
    t._getLicense = function(e) {
        return this._getLicenseUrl(this._keyChain.activeLicenseTokenUrl).then((t => new Promise(( (n, r) => {
            this._keyChain.addLicenseUrl(t, this._keyChain.state),
            this._activeKeySession = null;
            const i = new XMLHttpRequest;
            i.keySession = e.target,
            i.open("POST", this._keyChain.activeLicenseUrl),
            i.responseType = "arraybuffer";
            let o = e.message;
            if (this._keyChain.activeKeySystem.name === gc) {
                const t = function(e) {
                    const t = e
                      , n = String.fromCharCode.apply(null, new Uint16Array(t))
                      , r = (new DOMParser).parseFromString(n, "application/xml")
                      , i = {}
                      , o = r.getElementsByTagName("HttpHeader");
                    for (let s = 0; s < o.length; ++s) {
                        const e = o[s].querySelector("name")
                          , t = o[s].querySelector("value");
                        e && t && (i[e.textContent] = t.textContent)
                    }
                    return [i, eo(r.querySelector("Challenge").textContent)]
                }(e.message)
                  , n = t[0];
                Object.keys(n).forEach((e => {
                    i.setRequestHeader(e, n[e])
                }
                )),
                o = t[1]
            }
            this._keyChain.activeKeySystem.name === mc && (o = new Uint8Array(o),
            i.setRequestHeader("Content-type", "application/octet-stream")),
            i.onload = () => {
                if (403 !== i.status)
                    if (i.status >= 400)
                        r(new lo(Hi.DRM_FAILURE));
                    else
                        try {
                            this._scanner.fire(Hi.DRM_AUTH_SUCCESS);
                            const e = new Uint8Array(i.response);
                            i.keySession.update(e),
                            n()
                        } catch (e_) {
                            r(new lo(Hi.DRM_FAILURE,`Error updating key session: ${e_}`))
                        }
                else
                    r(new lo(Hi.DRM_AUTH_FAILURE))
            }
            ,
            i.onerror = r,
            i.send(o)
        }
        )).catch((e => {
            this._scanner.fire(e.name, {
                text: e.message || "License request failed."
            })
        }
        ))))
    }
    ,
    t._getLicenseUrl = function(e) {
        const t = ( (e, t) => {
            const {atid: n, dnt: r, context: i, leadUUID: o, playerLocation: s, firstLog: a, playbackRoute: u, referrer: c} = t;
            return Ae(e, {
                atid: n,
                context: i,
                referrer: c,
                dnt: 1 === r ? r : void 0,
                first_log: a ? "1" : void 0,
                lead_uuid: o,
                player_location: s,
                playback_route: u
            }, !0)
        }
        )(e, g(g({}, this._drmLaUrlParams), {}, {
            firstLog: this._firstLaUrlRequest
        }));
        return new Promise(( (e, n) => {
            const r = new XMLHttpRequest;
            r.withCredentials = !0,
            r.open("GET", t),
            r.onload = () => {
                if (r.status >= 400)
                    n(new lo(Hi.DRM_FAILURE));
                else
                    try {
                        try {
                            const t = JSON.parse(r.response)
                              , {licenseAcquisitionUrl: n, token: i} = t;
                            if (!n && !i)
                                throw new Error;
                            e(`${n}?ExpressPlayToken=${i}`)
                        } catch (t) {
                            e(r.response)
                        }
                    } catch (e_) {
                        n(new lo(Hi.DRM_FAILURE,`Error retrieving License Acquisition URL (LA_URL): ${e_}`))
                    }
            }
            ,
            r.onerror = n,
            r.send(),
            this._firstLaUrlRequest = !1
        }
        ))
    }
    ,
    t._loadFairPlayCertificate = function(e) {
        return new Promise(( (t, n) => {
            const r = new XMLHttpRequest;
            r.open("GET", e),
            r.responseType = "arraybuffer",
            r.setRequestHeader("Pragma", "no-cache"),
            r.setRequestHeader("Cache-Control", "max-age=0"),
            r.onload = () => {
                if (403 !== r.status)
                    if (r.status >= 400)
                        n({
                            error: Hi.DRM_FAILURE
                        });
                    else
                        try {
                            t(new Uint8Array(r.response))
                        } catch (e_) {
                            n(e_)
                        }
                else
                    n({
                        error: Hi.DRM_AUTH_FAILURE
                    })
            }
            ,
            r.onerror = n,
            r.send()
        }
        ))
    }
    ,
    t._switchKeyChainToFallback = function() {
        return this._switchKeyChainState(this._keyTypes.KEYCHAIN_SD_FALLBACK).then(( () => {
            this._fallbackCallback(),
            this._scanner.fire(Hi.DRM_KEY_SWITCH, this._keyTypes.KEYCHAIN_SD_FALLBACK)
        }
        )).catch((e => {
            this._scanner.fire(Hi.DRM_OUTPUT_RESTRICTED)
        }
        ))
    }
    ,
    t._fallBackToSD = function() {
        var e, t;
        this.updateTimeRef(),
        this._useHls ? (null == (e = this._keyChain) || e.closeAllKeySessions(),
        null == (t = this._video) || t.removeEventListener(this._encryptedEventName, this._boundGenerateRequest),
        this._scanner.once(Ui.SEEKING, this._boundUpdateTimeRef),
        this._hasFallbackSourceUpdated = !0,
        this._switchKeyChainToFallback(),
        this.waitForPlayAttempt().then(( () => {
            this.setUpKeySystem({}, {}, this._keyTypes.KEYCHAIN_SD_FALLBACK).then(( () => {
                this._scanner.currentTime = this._currentTime,
                this._scanner.play()
            }
            ))
        }
        ))) : this._switchKeyChainToFallback()
    }
    ,
    t.setFallbackCallback = function(e) {
        this._fallbackCallback = () => e()
    }
    ,
    l(e, [{
        key: "state",
        get: function() {
            return this._keyChain.state
        }
    }, {
        key: "hasFallbackAssets",
        get: function() {
            return this._hasFallbackAssets
        }
    }, {
        key: "hasFallbackSourceUpdated",
        get: function() {
            return this._hasFallbackSourceUpdated
        },
        set: function(e) {
            this._hasFallbackSourceUpdated = e
        }
    }])
}();
function Tc(e, t) {
    var n = e();
    return n && n.then ? n.then(t) : t(n)
}
function Sc() {}
const bc = document.createElement("video")
  , Ac = {
    settingPlaybackRate: ( () => {
        if (se.android && Qi && "object" == typeof Qi && Qi.major < 52)
            return !1;
        const e = bc.playbackRate;
        bc.playbackRate = .5 * e;
        const t = e !== bc.playbackRate;
        return bc.playbackRate = e,
        t
    }
    )(),
    settingVolume: ( () => {
        if (se.android || se.iOS || se.iPadOS)
            return !1;
        const e = bc.volume;
        return bc.volume = .5 * e,
        bc.volume !== e
    }
    )(),
    textTracks: void 0 !== bc.textTracks && "undefined" != typeof TextTrackList && bc.textTracks instanceof TextTrackList
}
  , wc = new WeakMap;
let Ic = function(e) {
    function t({files: t, id: n=Ie(), title: r=null, subtitle: i=null, metadata: o={}, textTracks: s=Zi(), audioTracks: a=Zi(), externalDisplayFiles: u={}, chapters: c=[], duration: l}) {
        var d;
        if (d = e.call(this) || this,
        !t || !Array.isArray(t))
            throw new TypeError("Must provide files for the video.");
        const h = function(e=[]) {
            return e.getFileById = Ji,
            e
        }(t.map((e => e instanceof fc ? (e.video = d,
        e) : new fc(e,d))))
          , f = Zi(s.map((e => e instanceof Uu ? (e.video = d,
        e) : new Uu(e,d))));
        if (d._audioTracksFromConfig = a,
        Object.keys(u).forEach((e => {
            !u[e] || u[e]instanceof fc || (u[e] = new fc(u[e],d))
        }
        )),
        Object.defineProperties(d, {
            id: {
                value: `${n}`,
                enumerable: !0
            },
            title: {
                value: r,
                enumerable: !0
            },
            subtitle: {
                value: i,
                enumerable: !0
            },
            metadata: {
                value: o,
                enumerable: !0
            },
            files: {
                value: h,
                enumerable: !0
            },
            textTracks: {
                value: f,
                enumerable: !0,
                writable: !0
            },
            chapters: {
                value: c,
                enumerable: !0
            },
            duration: {
                value: l,
                enumerable: !0
            },
            externalDisplayFiles: {
                value: u,
                enumerable: !0
            }
        }),
        o.drm) {
            const {drm: e, useHls: t, drmLaUrlParams: n} = o;
            d._drmHandler = new yc(e,t,n)
        }
        return d
    }
    return _(t, e),
    t.prototype.deactivate = function() {
        this._drmHandler && this._drmHandler.destroy(),
        this.textTracks.forEach((e => this.currentScanner.removeTextTrack(e)))
    }
    ,
    l(t, [{
        key: "drmHandler",
        get: function() {
            return this._drmHandler || null
        }
    }, {
        key: "currentFile",
        get: function() {
            return this.currentScanner.currentFile
        },
        set: function(e) {
            this.currentScanner.currentFile = e
        }
    }, {
        key: "currentScanner",
        get: function() {
            return wc.get(this)
        },
        set: function(e) {
            this.currentScanner && Ac.textTracks && this.textTracks.forEach((e => this.currentScanner.removeTextTrack(e))),
            Ac.textTracks && this.textTracks.forEach((t => e.addTextTrack(t))),
            wc.set(this, e)
        }
    }, {
        key: "audioTracks",
        get: function() {
            return Zi((this.currentScanner.constructor.supportsVideoElementAudioTracks ? Array.from(this.currentScanner.audioTracks) : this._audioTracksFromConfig).map((e => e instanceof _c ? (e.video = this,
            e) : new _c(e,this))))
        }
    }, {
        key: "enabledAudioTrack",
        get: function() {
            return this.audioTracks.find((e => !!e.enabled))
        }
    }])
}(Pn)
  , kc = function(e) {
    function t(t, n={}) {
        var r;
        return (r = e.call(this) || this)._telecine = t,
        r._options = n,
        r._bufferInterval = null,
        r._lastBufferCheckVideoTime = r._options.embedTime ? r._options.embedTime : 0,
        r._isBuffering = !1,
        r._isSeeking = !1,
        r._userPlayState = !1,
        r.playInitiated = !1,
        r._isLiveStreamOnline = !1,
        r._checkInterval = 250,
        r._boundEndBuffering = r._endBuffering.bind(r),
        r._boundOnPause = r._onPause.bind(r),
        r._boundOnSeeking = r._onSeeking.bind(r),
        r._boundOnSeeked = r._onSeeked.bind(r),
        r._boundOnLiveOnline = r._onLiveOnline.bind(r),
        r._boundOnLiveOffline = r._onLiveOffline.bind(r),
        r._toggleEvents(r._telecine.on),
        r._options.noInterval || r._setUpRebufferMonitor(),
        r
    }
    _(t, e);
    var n = t.prototype;
    return n.destroy = function() {
        clearInterval(this._bufferInterval),
        this._toggleEvents(this._telecine.off),
        this._endBuffering()
    }
    ,
    n._toggleEvents = function(e) {
        e(Ui.PAUSE, this._boundOnPause),
        e(Ui.PLAYING, this._boundEndBuffering),
        e(Ui.SEEKING, this._boundOnSeeking),
        e(Ui.SEEKED, this._boundOnSeeked),
        e(Bi.STREAM_ONLINE, this._boundOnLiveOnline),
        e(Bi.STREAM_OFFLINE, this._boundOnLiveOffline)
    }
    ,
    n._onPause = function() {
        this.userPlayState = !1
    }
    ,
    n._endBuffering = function() {
        this._isBuffering && (this._isBuffering = !1,
        this.fire(Hi.BUFFER_ENDED))
    }
    ,
    n._onSeeking = function() {
        this._isSeeking = !0
    }
    ,
    n._onSeeked = function() {
        this._isSeeking = !1
    }
    ,
    n._onLiveOnline = function() {
        this._isLiveStreamOnline = !0
    }
    ,
    n._onLiveOffline = function() {
        this._isLiveStreamOnline = !1
    }
    ,
    n._setUpRebufferMonitor = function() {
        clearInterval(this._bufferInterval),
        this._bufferInterval = setInterval(this.runIntervalCheck.bind(this), this._checkInterval)
    }
    ,
    n.runIntervalCheck = function() {
        if (!this._telecine.video)
            return;
        const e = this._telecine.video.currentScanner;
        if (!e)
            return;
        const t = this._telecine.isLive()
          , n = e.currentTime
          , r = this._checkInterval / 2 / 1e3;
        if (this.playInitiated && (!this._isSeeking || t) && (!this._telecine.paused || this.userPlayState) && !this._isBuffering && n < this._lastBufferCheckVideoTime + r) {
            if (t && !this._isLiveStreamOnline)
                return;
            const e = this._telecine.buffered;
            for (let t = 0; t < e.length; t++)
                if (n >= e.start(t) && n + .2 <= e.end(t))
                    return void (this._lastBufferCheckVideoTime = n);
            if (n + r >= this._telecine.duration)
                return;
            this._isBuffering = !0,
            this.fire(Hi.BUFFER_STARTED)
        }
        (this.playInitiated && this._isBuffering && n > this._lastBufferCheckVideoTime + r || t && !this._isLiveStreamOnline && this._isBuffering) && (this._isBuffering = !1,
        this.fire(Hi.BUFFER_ENDED)),
        this._lastBufferCheckVideoTime = n
    }
    ,
    l(t, [{
        key: "userPlayState",
        get: function() {
            return this._userPlayState
        },
        set: function(e) {
            this._userPlayState = e,
            e || this._endBuffering()
        }
    }])
}(Pn);
function Rc() {
    let e, t;
    function n() {
        if (!t)
            return Promise.reject();
        e.preload = "";
        let n = e.play();
        return void 0 === n && (n = new Promise((t => {
            e.addEventListener("playing", t)
        }
        ))),
        n
    }
    function r() {
        t && (t.resolve(),
        t = null)
    }
    function i(e) {
        t && (t.reject(e),
        t = null)
    }
    return {
        set video(t) {
            e = t
        },
        get video() {
            return e
        },
        get active() {
            return !!t
        },
        start: function(o=Promise.resolve.bind(Promise)) {
            return t || (t = fe()),
            e.currentSrc ? document.createElement("video").load() : e.load(),
            o().then(n).then(r).catch(i),
            t
        },
        cancel: function() {
            t && (t.reject(new lo(yo,"The play() request was interrupted by a call to pause()")),
            t = null)
        }
    }
}
let Pc = function(e) {
    function t(t, n, r={}) {
        var i;
        return (i = e.call(this) || this)._element = t,
        i._scanners = n,
        i._options = r,
        i._video = null,
        i._textTracks = Zi(),
        i._properties = {},
        i._currentScanner = new Oo(t),
        i._options.playRequest = new Rc,
        i._blacklistedScanners = [],
        i._activeEffects = [],
        i._previousScanner = null,
        i._switchingVideo = !1,
        i._snapshotDisplayed = !1,
        i
    }
    _(t, e);
    var n = t.prototype;
    return n.supportsEffect = function(e) {
        return !!e.supported && e.supportedScanners.some((e => this.currentScannerName === e.displayName))
    }
    ,
    n.getEffectByName = function(e) {
        let t = null;
        return this._activeEffects.forEach((n => {
            e === this._getEffectName(n) && (t = n)
        }
        )),
        t
    }
    ,
    n.activateEffect = function(e, t) {
        const n = new e(this,t);
        return n.activate(),
        this._activeEffects.push(n),
        n
    }
    ,
    n.deactivateEffect = function(e) {
        return this._activeEffects.some(( (t, n) => t.constructor === e && (t.deactivate(),
        this._activeEffects.splice(n, 1),
        !0)))
    }
    ,
    n.deactivateEffects = function() {
        this._activeEffects.forEach((e => this.deactivateEffect(e.constructor)))
    }
    ,
    n.play = function() {
        if (!this._video || this._video.files.length < 1)
            throw new lo("NoFiles","There are no files to play.");
        this._rebufferMonitor.playInitiated || (this._rebufferMonitor.playInitiated = !0),
        this._rebufferMonitor.userPlayState = !0;
        const e = this._currentScanner.play();
        return this._properties.paused = !1,
        e
    }
    ,
    n.pause = function() {
        if (!this._video || this._video.files.length < 1)
            throw new lo("NoFiles","There are no files to play.");
        return this._rebufferMonitor.userPlayState = !1,
        this._currentScanner.pause(),
        this._properties.paused = !0,
        this
    }
    ,
    n.isLive = function() {
        return this._currentScanner.constructor.supportsLive
    }
    ,
    n.endLive = function() {
        this._currentScanner.endLive()
    }
    ,
    n.getBitrateAtTime = function(e, t="video", n="average") {
        var r, i;
        return this._currentScanner.constructor.supportsMse ? "audio" === t && this._currentScanner._streams[t].length <= 1 ? 0 : (null == (r = (i = this._currentScanner).getBitrateAtTime) ? void 0 : r.call(i, e, t, n)) || 0 : 0
    }
    ,
    n.getCurrentStream = function(e="video") {
        var t, n;
        return null == (t = (n = this._currentScanner).getCurrentStream) ? void 0 : t.call(n, e)
    }
    ,
    n.showExternalDisplayPicker = function(e) {
        this._currentScanner.showExternalDisplayPicker(e)
    }
    ,
    n.requestPictureInPicture = function() {
        return this._currentScanner.requestPictureInPicture()
    }
    ,
    n.exitPictureInPicture = function() {
        return this._currentScanner.exitPictureInPicture()
    }
    ,
    n.addChapter = function(e, t) {
        this._currentScanner.addChapter(e, t)
    }
    ,
    n.removeChapter = function(e) {
        this._currentScanner.removeChapter(e)
    }
    ,
    n.addCuePoint = function(e, t) {
        return this._currentScanner.addCuePoint(e, t)
    }
    ,
    n.removeCuePoint = function(e) {
        return this._currentScanner.removeCuePoint(e)
    }
    ,
    n.removeAllCuePoints = function() {
        return this._currentScanner.removeAllCuePoints()
    }
    ,
    n.enableAudioTrack = function(e) {
        return this._currentScanner.enableAudioTrack(e)
    }
    ,
    n.addVideoEventListeners = function() {
        return this._currentScanner.addVideoEventListeners()
    }
    ,
    n.removeVideoEventListeners = function() {
        return this._currentScanner.removeVideoEventListeners()
    }
    ,
    n._findScanner = function({textTrackSupport: e=!1}={}) {
        if (e && !Ac.textTracks)
            return null;
        const t = this._video.files.sort(( (e, t) => e.priority - t.priority))
          , n = this._scanners;
        for (const r in t) {
            let e = t[r];
            for (const t in n) {
                let r = n[t];
                if (r.supported(this._options.disableMMS) && -1 === this._blacklistedScanners.indexOf(this._getScannerName(r)) && r.supportedVideoTypes.some((t => e.mime === t)))
                    return r
            }
        }
        return null
    }
    ,
    n.reactivate = function() {
        var e;
        null != (e = this._currentScanner) && e.reactivate && this._currentScanner.reactivate(),
        this.play()
    }
    ,
    n.checkRebuffer = function(e, t) {
        this._rebufferMonitor && (this._rebufferMonitor.playInitiated = e,
        this._rebufferMonitor.userPlayState = t,
        this._rebufferMonitor.runIntervalCheck())
    }
    ,
    n._initScanner = function(e, t) {
        var n;
        if (this._currentScanner.constructor === e && this._currentScanner.video === t)
            return;
        const r = !this.isLive() && this._currentScanner._preserveCurrentTime;
        this._switchingVideo ? (this._previousScanner = this._currentScanner,
        this._previousScanner._switchingVideo = !0,
        this._snapshotDisplayed || (uo(this._previousScanner.videoElement, this._element),
        this._snapshotDisplayed = !0),
        this._previousScanner.deactivate()) : this._currentScanner.deactivate();
        const i = new e(this._element,this._options);
        Object.keys(qi).forEach((e => {
            const t = qi[e];
            i.on(t, (e => this._handleEvent(t, e, i)))
        }
        )),
        this._currentScanner = i,
        t.currentScanner = i,
        this._currentScanner.video = t;
        const o = Object.keys(this._properties);
        for (let u = 0; u < o.length; u++) {
            const e = o[u];
            "paused" !== e ? ("currentTime" !== e || r) && (this._currentScanner[e] = this._properties[e]) : !1 === this._properties.paused && this._currentScanner.play()
        }
        var s, a;
        (null == (n = t.chapters) ? void 0 : n.length) > 0 && (null == (s = (a = this._currentScanner).addChapters) || s.call(a, t.chapters, t.duration)),
        this.fire(Hi.SCANNER_CHANGE, this.currentScannerName),
        this._currentScanner.on([Ui.CAN_PLAY, Ui.PLAYING], ( () => {
            this._previousScanner && (this._previousScanner._switchingVideo = !1,
            co(this._element),
            this._previousScanner = null,
            this._snapshotDisplayed = !1)
        }
        ))
    }
    ,
    n._updateScanner = function() {
        if (null === this._video)
            return;
        const e = this._findScanner({
            textTrackSupport: this._video.textTracks.length > 0
        });
        e ? this._initScanner(e, this._video) : this._fireVideoError("FilesNotPlayable", "None of the files could be played in this browser.")
    }
    ,
    n._resetScanner = function() {
        this._currentScanner.deactivate(),
        this._currentScanner = new Oo(this._element)
    }
    ,
    n._handleEvent = function(e, t, n) {
        if (n === this._currentScanner) {
            switch (e) {
            case Ui.ERROR:
                return void (t instanceof lo && this.fire(Ui.ERROR, t));
            case Hi.SCANNER_ERROR:
                this._fireVideoError("ScannerError", `The current scanner can no longer be used because ${t.reason}`),
                this._blacklistedScanners.push(this.currentScannerName),
                this._updateScanner([]);
                break;
            case Hi.FILE_ERROR:
                this._fireVideoError("FileError", `The current file can no longer be used because ${t.reason}`),
                this._currentScanner._switchToNextFile();
                break;
            case Hi.DOWNLOAD_ERROR:
                this._fireVideoError("DownloadError", t),
                this._currentScanner._switchToNextFile();
                break;
            case Hi.EME_UNSUPPORTED:
                this._fireVideoError(mo, {
                    text: null,
                    code: "emeunsupported"
                });
                break;
            case Hi.DRM_FAILURE:
            case Hi.DRM_AUTH_FAILURE:
                this._fireVideoError(mo, {
                    text: t.text,
                    code: t.code
                });
                break;
            case Hi.DRM_OUTPUT_RESTRICTED:
                this._fireVideoError(mo, {
                    text: null,
                    code: "outputrestricted"
                });
                break;
            case Hi.DRM_AUTH_SUCCESS:
                this.fire(Hi.DRM_AUTH_SUCCESS);
                break;
            case Ui.TIME_UPDATE:
                this._properties.currentTime = this._currentScanner.currentTime;
                break;
            case Hi.MEDIA_URL_EXPIRED:
                this._fireVideoError("MediaUrlExpired", t);
                break;
            case Hi.MEDIA_URL_BAD_REQUEST:
                this._fireVideoError(Eo, t);
                break;
            case Xi.SPATIAL_UNSUPPORTED:
                this.getEffectByName("ThreeSixtyEffect").deactivate();
                break;
            case Ui.ENDED:
                const e = !this._options.dvrEnabled || this.atLiveEdge;
                this._properties.paused = e;
                break;
            case Ui.WAITING:
                this.fire(Ui.WAITING)
            }
            this._activeEffects.forEach((t => {
                "function" == typeof t[`on${e}`] && t[`on${e}`]()
            }
            )),
            this.fire(e, t)
        }
    }
    ,
    n._fireVideoError = function(e, t) {
        this.fire(Ui.ERROR, new lo(e,t))
    }
    ,
    n._getScannerName = function(e) {
        var t;
        return null !== (t = e.constructor.displayName) && void 0 !== t ? t : e.prototype.constructor.displayName
    }
    ,
    n._setUpRebufferMonitor = function() {
        this._rebufferMonitor && this._rebufferMonitor.destroy(),
        this._rebufferMonitor = new kc(this,this._options),
        this._rebufferMonitor.on(Hi.BUFFER_STARTED, ( () => {
            this.fire(Hi.BUFFER_STARTED)
        }
        )),
        this._rebufferMonitor.on(Hi.BUFFER_ENDED, ( () => {
            this.fire(Hi.BUFFER_ENDED)
        }
        ))
    }
    ,
    n._getEffectName = function(e) {
        return e instanceof lc ? e.constructor.displayName : e.prototype.constructor.displayName
    }
    ,
    n._isLiveMse = function() {
        return this._currentScanner.constructor.supportsMse && this._currentScanner.constructor.supportsLive
    }
    ,
    n.updateBufferTarget = function() {
        this._currentScanner && this._currentScanner.getBufferTarget && (this.bufferTarget = this._currentScanner.getBufferTarget())
    }
    ,
    n.setCaptionsShouldDisplay = function(e) {
        this._isLiveMse() && this._currentScanner.setCaptionsShouldDisplay(e)
    }
    ,
    n.setCaptionsShouldLoad = function(e) {
        this._isLiveMse() && this._currentScanner.setCaptionsShouldLoad(e)
    }
    ,
    l(t, [{
        key: "element",
        get: function() {
            return this._element
        }
    }, {
        key: "videoElement",
        get: function() {
            return this._currentScanner.videoElement
        }
    }, {
        key: "manifest",
        get: function() {
            return this._currentScanner.manifest || {
                video: []
            }
        }
    }, {
        key: "supportsVideoElementAudioTracks",
        get: function() {
            return this._currentScanner.constructor.supportsVideoElementAudioTracks
        }
    }, {
        key: "activeEffects",
        get: function() {
            return this._activeEffects
        }
    }, {
        key: "latency",
        get: function() {
            return this._currentScanner.latency
        }
    }, {
        key: "downloadSpeed",
        get: function() {
            return this._currentScanner.downloadSpeed || 0
        }
    }, {
        key: "pictureInPictureActive",
        get: function() {
            return this._currentScanner.pictureInPictureActive
        }
    }, {
        key: "pictureInPictureEnabled",
        get: function() {
            return this._currentScanner.pictureInPictureEnabled
        }
    }, {
        key: "isLowerProfileAvailable",
        get: function() {
            return this._currentScanner.isLowerProfileAvailable
        }
    }, {
        key: "buffered",
        get: function() {
            return this._currentScanner.buffered
        }
    }, {
        key: "bufferTarget",
        get: function() {
            return this._currentScanner.bufferTarget
        },
        set: function(e) {
            this._properties.bufferTarget = e,
            this._currentScanner.bufferTarget = e
        }
    }, {
        key: "presentationDelay",
        get: function() {
            return this._currentScanner.presentationDelay
        },
        set: function(e) {
            this._properties.presentationDelay = e,
            this._currentScanner.presentationDelay = e
        }
    }, {
        key: "lowLatencyMode",
        get: function() {
            return this._currentScanner.lowLatencyMode
        },
        set: function(e) {
            this._properties.lowLatencyMode = e,
            this._currentScanner.lowLatencyMode = e
        }
    }, {
        key: "manifestLoadDurations",
        get: function() {
            return this._currentScanner.manifestLoadDurations ? this._currentScanner.manifestLoadDurations : []
        }
    }, {
        key: "successfulSegments",
        get: function() {
            return this._currentScanner.successfulSegments ? this._currentScanner.successfulSegments : []
        }
    }, {
        key: "failedSegments",
        get: function() {
            return this._currentScanner.failedSegments ? this._currentScanner.failedSegments : []
        }
    }, {
        key: "cuePoints",
        get: function() {
            return this._currentScanner.cuePoints
        }
    }, {
        key: "currentChapterID",
        get: function() {
            if (this._currentScanner && this._currentScanner.chaptersTrack && this._currentScanner.chaptersTrack.activeCues.length) {
                const {activeCues: e} = this._currentScanner.chaptersTrack;
                return e[e.length - 1].id
            }
            return null
        }
    }, {
        key: "chapters",
        get: function() {
            return this._currentScanner.chaptersTrack ? this._currentScanner.chaptersTrack.cues : []
        }
    }, {
        key: "chaptersTrack",
        get: function() {
            return this._currentScanner.chaptersTrack
        }
    }, {
        key: "currentFile",
        get: function() {
            return this._currentScanner.currentFile
        },
        set: function(e) {
            if ("string" == typeof e && (e = this._files.filter((t => t.id === e))[0]),
            !e)
                throw new lo("FileNotValid","The file is not valid.");
            this._currentScanner.currentFile = e
        }
    }, {
        key: "currentScannerName",
        get: function() {
            return this._getScannerName(this._currentScanner)
        }
    }, {
        key: "currentScanner",
        get: function() {
            return this._currentScanner
        }
    }, {
        key: "currentTime",
        get: function() {
            return this._currentScanner.currentTime
        },
        set: function(e) {
            this._properties.currentTime = e,
            this._currentScanner.currentTime = e
        }
    }, {
        key: "liveEdgeTime",
        get: function() {
            const e = this._currentScanner.liveEdgeTime;
            return null == e ? this._previousLiveEdgeTime : (this._previousLiveEdgeTime = e,
            e)
        }
    }, {
        key: "atLiveEdge",
        get: function() {
            var e;
            return null !== (e = this._currentScanner.atLiveEdge) && void 0 !== e ? e : this.isLive()
        }
    }, {
        key: "liveTailTime",
        get: function() {
            const e = this._currentScanner.liveTailTime;
            return null == e ? this._previousLiveTailTime : (this._previousLiveTailTime = e,
            e)
        }
    }, {
        key: "atLiveTail",
        get: function() {
            var e;
            return null !== (e = this._currentScanner.atLiveTail) && void 0 !== e && e
        }
    }, {
        key: "duration",
        get: function() {
            return this._currentScanner.duration
        }
    }, {
        key: "ended",
        get: function() {
            return this._currentScanner.ended
        }
    }, {
        key: "externalDisplayAvailable",
        get: function() {
            return this._currentScanner.externalDisplayAvailable
        }
    }, {
        key: "externalDisplayActive",
        get: function() {
            return this._currentScanner.externalDisplayActive
        }
    }, {
        key: "loop",
        get: function() {
            return this._currentScanner.loop
        },
        set: function(e) {
            this._properties.loop = e,
            this._currentScanner.loop = e
        }
    }, {
        key: "muted",
        get: function() {
            return this._currentScanner.muted
        },
        set: function(e) {
            this._properties.muted = !!e,
            this._currentScanner.muted = !!e
        }
    }, {
        key: "playsinline",
        get: function() {
            return this._currentScanner.playsinline
        },
        set: function(e) {
            this._properties.playsinline = !!e,
            this._currentScanner.playsinline = !!e
        }
    }, {
        key: "paused",
        get: function() {
            return this._currentScanner.paused
        }
    }, {
        key: "played",
        get: function() {
            return this._currentScanner.played
        }
    }, {
        key: "seekable",
        get: function() {
            return this._currentScanner.seekable
        }
    }, {
        key: "seeking",
        get: function() {
            return this._currentScanner.seeking
        }
    }, {
        key: "defaultPlaybackRate",
        get: function() {
            return this._currentScanner.defaultPlaybackRate
        },
        set: function(e) {
            this._properties.defaultPlaybackRate = e,
            this._currentScanner.defaultPlaybackRate = e
        }
    }, {
        key: "playbackRate",
        get: function() {
            return this._currentScanner.playbackRate
        },
        set: function(e) {
            this._properties.playbackRate = e,
            this._currentScanner.playbackRate = e
        }
    }, {
        key: "preload",
        get: function() {
            return this._currentScanner.preload
        },
        set: function(e) {
            this._properties.preload = e,
            this._currentScanner.preload = e
        }
    }, {
        key: "autoPictureInPicture",
        get: function() {
            return this._currentScanner.autoPictureInPicture
        },
        set: function(e) {
            this._properties.autoPictureInPicture = !!e,
            this._currentScanner.autoPictureInPicture = !!e
        }
    }, {
        key: "disablePictureInPicture",
        get: function() {
            return this._currentScanner.disablePictureInPicture
        },
        set: function(e) {
            this._properties.disablePictureInPicture = !!e,
            this._currentScanner.disablePictureInPicture = !!e
        }
    }, {
        key: "video",
        get: function() {
            return this._video
        },
        set: function(e) {
            this._video && this._video.deactivate(),
            this._blacklistedScanners = [],
            this._setUpRebufferMonitor(),
            null === e ? (this._video = null,
            this._resetScanner()) : (this._video = new Ic(e),
            this._updateScanner())
        }
    }, {
        key: "videoWidth",
        get: function() {
            return this._currentScanner.videoWidth
        }
    }, {
        key: "videoHeight",
        get: function() {
            return this._currentScanner.videoHeight
        }
    }, {
        key: "volume",
        get: function() {
            return this._currentScanner.volume
        },
        set: function(e) {
            if (e < 0 || e > 1)
                throw new lo("IndexSizeError",`Failed to set the 'volume' property: The volume provided (${e}) is outside of the range [0, 1].`);
            this._properties.volume = e,
            this._currentScanner.volume = e
        }
    }, {
        key: "videoElementAudioTracks",
        get: function() {
            return this._currentScanner.audioTracks
        }
    }, {
        key: "brainDebug",
        get: function() {
            return this._currentScanner.brainDebug
        }
    }])
}(Pn)
  , Dc = function(e) {
    function t(t, n={}) {
        var r;
        return (r = e.call(this, t, n) || this)._activated = !1,
        r._video = r._telecine._currentScanner._video,
        r
    }
    _(t, e);
    var n = t.prototype;
    return n.activate = function() {
        this._activated = !0,
        this._canvas = document.createElement("canvas"),
        this._canvas.className = "vp-canvas-effect",
        this._canvas.style.cssText = "\n            position: absolute;\n            top:0;\n            left:0;\n            bottom:0;\n            right:0;\n        ",
        this._ctx = this._canvas.getContext("2d", {
            alpha: !1
        }),
        this._element.appendChild(this._canvas),
        this._startRendering()
    }
    ,
    n.deactivate = function() {
        this._canvas && this._element.removeChild(this._canvas),
        this._stopRendering(),
        this._activated = !1
    }
    ,
    n._startRendering = function() {
        this._requestFrame()
    }
    ,
    n._requestFrame = function() {
        this._animationFrame = window.requestAnimationFrame(this._renderFrame.bind(this))
    }
    ,
    n._renderFrame = function() {
        const e = this._video
          , t = this._canvas;
        t.width = e.clientWidth,
        t.height = e.clientHeight;
        const n = Math.floor(this._videoContentWidth())
          , r = Math.floor(this._videoContentHeight())
          , i = Math.floor((e.clientWidth - n) / 2)
          , o = Math.floor((e.clientHeight - r) / 2);
        this._ctx.fillStyle = "#000",
        this._ctx.fillRect(0, 0, t.width, t.height),
        this._ctx.drawImage(e, i, o, n, r),
        this._requestFrame()
    }
    ,
    n._videoRatio = function() {
        return this._video.videoHeight / this._video.videoWidth
    }
    ,
    n._videoContentWidth = function() {
        return Math.min(this._video.clientHeight / this._videoRatio(), this._video.clientWidth)
    }
    ,
    n._videoContentHeight = function() {
        return Math.min(this._video.clientWidth * this._videoRatio(), this._video.clientHeight)
    }
    ,
    n._stopRendering = function() {
        this._animationFrame && (window.cancelAnimationFrame(this._animationFrame),
        this._animationFrame = null)
    }
    ,
    l(t, null, [{
        key: "displayName",
        get: function() {
            return "CanvasEffect"
        }
    }, {
        key: "supported",
        get: function() {
            return !0
        }
    }, {
        key: "supportedScanners",
        get: function() {
            return [Oo, Ru]
        }
    }])
}(lc)
  , Lc = function() {
    return l((function() {}
    ), null, [{
        key: "Equirect",
        get: function() {
            return "equirectangular"
        }
    }])
}()
  , Oc = function() {
    return l((function() {}
    ), null, [{
        key: "Mono",
        get: function() {
            return "mono"
        }
    }, {
        key: "TopBottom",
        get: function() {
            return "top-bottom"
        }
    }, {
        key: "LeftRight",
        get: function() {
            return "left-right"
        }
    }])
}()
  , Cc = function() {
    function e(e, t, n) {
        this.isStereo = t !== Oc.Mono,
        this._leftEye = null,
        this._rightEye = null,
        e === Lc.Equirect ? this.createEquirectProjection(n, t) : this.createEquirectProjection(n, Oc.Mono)
    }
    var t = e.prototype;
    return t.createEquirectProjection = function(e, t) {
        t !== Oc.Mono ? (this._leftEye = this._createEquirectangularSphereMesh(e),
        this._rightEye = this._createEquirectangularSphereMesh(e),
        this._leftEye.layers.set(1),
        this._rightEye.layers.set(2),
        t === Oc.TopBottom && (this._chopGeometryUvs(this._leftEye.geometry, .5, .5),
        this._chopGeometryUvs(this._rightEye.geometry, .5, 0)),
        t === Oc.LeftRight && (this._chopGeometryUvs(this._leftEye.geometry, .5, 0, 0),
        this._chopGeometryUvs(this._rightEye.geometry, .5, .5, 0))) : this._leftEye = this._createEquirectangularSphereMesh(e)
    }
    ,
    t._createEquirectangularSphereMesh = function(t, n, r, i) {
        const o = new THREE.SphereBufferGeometry(n || e.SPHERE_RADIUS,r || e.TESSELATION_WIDTH,i || e.TESSELATION_HEIGHT);
        o.scale(-1, 1, 1);
        const s = new THREE.MeshBasicMaterial({
            map: t
        });
        return new THREE.Mesh(o,s)
    }
    ,
    t._chopGeometryUvs = function(e, t, n, r=1) {
        for (let i = 0; i < e.attributes.uv.array.length; i += 2)
            e.attributes.uv.array[i + r] *= t,
            e.attributes.uv.array[i + r] += n
    }
    ,
    l(e, [{
        key: "left",
        get: function() {
            return this._leftEye
        }
    }, {
        key: "right",
        get: function() {
            return this._rightEye
        }
    }], [{
        key: "TESSELATION_WIDTH",
        get: function() {
            return 120
        }
    }, {
        key: "TESSELATION_HEIGHT",
        get: function() {
            return 80
        }
    }, {
        key: "SPHERE_RADIUS",
        get: function() {
            return 500
        }
    }])
}()
  , Nc = function() {
    function e(e) {
        this._renderer = e
    }
    var t = e.prototype;
    return t.hasVRHeadset = function() {
        return se.webvr ? navigator.getVRDisplays().then((e => e.length > 0 ? (this._renderer.vr.setDevice(e[0]),
        e[0]) : null)) : null
    }
    ,
    t.enter = function() {
        return this._renderer.vr.getDevice() && this._renderer.vr.getDevice().requestPresent([{
            source: this._renderer.domElement
        }])
    }
    ,
    t.exit = function() {
        return this._renderer.vr.getDevice() && this._renderer.vr.getDevice().exitPresent()
    }
    ,
    l(e, [{
        key: "supported",
        get: function() {
            return se.webvr
        }
    }, {
        key: "device",
        get: function() {
            return this._renderer && this._renderer.vr.getDevice() ? this._renderer.vr.getDevice() : null
        }
    }, {
        key: "isPresenting",
        get: function() {
            return !(!this._renderer || !this._renderer.vr.getDevice()) && this._renderer.vr.getDevice().isPresenting
        }
    }])
}()
  , Mc = function(e) {
    function t(t, n={}) {
        var r;
        return (r = e.call(this, t, n) || this)._activated = !1,
        r._camera = null,
        r._scene = null,
        r._renderer = null,
        r.isUserInteracting = !1,
        r._onMouseDownMouseX = 0,
        r._onMouseDownMouseY = 0,
        r._coordinates = {
            lat: 0,
            long: 0
        },
        r._previousCoordinates = {
            lat: 0,
            long: 0
        },
        r._onMouseDownCoordinates = {
            lat: 0,
            long: 0
        },
        r._previousCameraProps = r.cameraProps,
        r._phi = 0,
        r._theta = 0,
        r._rotation = 0,
        r._video = r._telecine._currentScanner._video,
        r._videoRefreshLoop = null,
        r._gyroVector = {
            x: 0,
            y: 0
        },
        r._offset = {
            lat: 0,
            long: 0
        },
        r._writeSpeeds = {
            videoFps: r._options.fps,
            motionRenderSpeed: 60
        },
        r._maxTimeBetweenWrites = 1e3 / r._writeSpeeds.videoFps,
        r._motionTimeouts = [],
        r._movingAutomatically = !1,
        r._deviceMotionHasOccurred = !1,
        r._updateFromGyroscopePending = !1,
        r._keysPressed = {
            up: !1,
            down: !1,
            left: !1,
            right: !1
        },
        r
    }
    _(t, e),
    t.frustumSurfaceArea = function(e, t, n) {
        const r = 2 * Cc.SPHERE_RADIUS * 2 * Math.sin(Math.PI / 180 * (e / 2));
        return r * (r * t / n) / (4 * Math.PI * Math.pow(Cc.SPHERE_RADIUS, 2))
    }
    ;
    var n = t.prototype;
    return n.activate = function() {
        return new Promise((e => {
            if (window.THREE)
                return void e();
            const t = document.createElement("script");
            t.src = this._options.threeUrl,
            document.body.appendChild(t),
            t.onload = () => {
                e()
            }
        }
        )).then(( () => this._initialize()))
    }
    ,
    n._initialize = function() {
        this._activated = !0,
        this._camera = new THREE.PerspectiveCamera(this._options.fieldOfView,this._video.clientWidth / this._video.clientHeight,1,2 * Cc.SPHERE_RADIUS),
        this._camera.target = new THREE.Vector3(0,0,0),
        this._camera.layers.enable(1),
        this._initializeAutoMovement(this._options.directorTimeline),
        this._scene = new THREE.Scene,
        this._texture = new THREE.VideoTexture(this._video),
        this._texture.generateMipmaps = !1,
        this._texture.minFilter = THREE.NearestFilter,
        this._texture.maxFilter = THREE.NearestFilter,
        this._texture.format = THREE.RGBFormat,
        this._projector = new Cc(this._options.projection,this._options.stereoMode,this._texture),
        this._projector.isStereo && this._scene.add(this._projector.right),
        this._scene.add(this._projector.left),
        this._renderer = new THREE.WebGLRenderer,
        this._renderer.vr.enabled = !0,
        this._renderer.setPixelRatio(window.devicePixelRatio),
        this._output = document.createElement("div"),
        this._renderer.domElement.style.margin = "0 auto",
        this._output.appendChild(this._renderer.domElement),
        this._element.appendChild(this._output),
        this._hideOutput(),
        this._telecine._currentScanner._video.setAttribute("crossorigin", "anonymous"),
        this._startRendering(),
        this._telecine._currentScanner.paused || this._showOutput(),
        this._webvr = new Nc(this._renderer),
        this._webvr.supported && this._webvr.hasVRHeadset().then((e => {
            setTimeout(( () => {
                this._telecine.fire(Xi.WEBVR_HARDWARE_AVAILABLE, this._webvr.device)
            }
            ), 100)
        }
        )).catch((e => {}
        ))
    }
    ,
    n.toggleVR = function() {
        if (this._webvr.isPresenting)
            this._webvr.exit().then(( () => {
                this.adjustRenderSize()
            }
            )).catch((e => {}
            ));
        else {
            if (this._telecine._currentScanner.paused)
                return;
            this._webvr.enter().then(( () => {
                this.adjustRenderSize()
            }
            )).catch((e => {}
            ))
        }
    }
    ,
    n.onplay = function() {
        this._activated && (this._showOutput(),
        this.adjustRenderSize())
    }
    ,
    n.deactivate = function() {
        this._output && this._element.removeChild(this._output),
        this._stopRendering(),
        this._activated = !1
    }
    ,
    n.snapToCenter = function() {
        this._motionTimeouts.forEach((e => clearTimeout(e)));
        const e = ((this._coordinates.long >= 180 ? 360 : 0) - this._coordinates.long) / 11
          , t = (0 - this._coordinates.lat) / 11;
        this._rotation = 0;
        for (let n = 0; n < 50; n++)
            this._motionTimeouts.push(setTimeout(( () => {
                0 === n && (this._movingAutomatically = !0,
                this._options.isMobile || (this._maxTimeBetweenWrites = 1e3 / this._writeSpeeds.motionRenderSpeed)),
                49 === n && (this._movingAutomatically = !1,
                this._options.isMobile || (this._maxTimeBetweenWrites = 1e3 / this._writeSpeeds.videoFps)),
                this._updateViewpoint(this._coordinates.lat + t / Math.pow(1.1, n), this._coordinates.long + e / Math.pow(1.1, n)),
                this._offset.lat = THREE.Math.radToDeg(this._gyroVector.x) + this._coordinates.lat + t / Math.pow(1.1, n),
                this._offset.long = THREE.Math.radToDeg(this._gyroVector.y) + this._coordinates.long + t / Math.pow(1.1, n)
            }
            ), n * this._maxTimeBetweenWrites))
    }
    ,
    n.isStereo = function() {
        return !!this._projector && this._projector.isStereo
    }
    ,
    n._initializeAutoMovement = function(e) {
        e && e[0] && void 0 !== e[0].p && "undefined" !== e[0].y && this._updateViewpoint(e[0].p, e[0].y)
    }
    ,
    n._updateViewpoint = function(e, t) {
        this._previousCoordinates.long = this._coordinates.long,
        this._previousCoordinates.lat = this._coordinates.lat,
        e %= 360,
        this._coordinates.lat = Math.max(-85, Math.min(85, e)),
        t = (t %= 360) >= 0 ? t : 360 + t,
        this._coordinates.long = t
    }
    ,
    n.makeContact = function(e) {
        this.isUserInteracting = !0,
        this._motionTimeouts.forEach((e => clearTimeout(e))),
        this._movingAutomatically = !1,
        this._contactPoint = {
            x: e.x,
            y: e.y
        },
        this._onMouseDownCoordinates.long = this._coordinates.long,
        this._onMouseDownCoordinates.lat = this._coordinates.lat,
        this._motionStart = {
            long: this._coordinates.long,
            lat: this._coordinates.lat
        },
        this._options.isMobile || (this._maxTimeBetweenWrites = 1e3 / this._writeSpeeds.motionRenderSpeed)
    }
    ,
    n.move = function(e) {
        this._offset.lat = THREE.Math.radToDeg(this._gyroVector.x) + this._previousCoordinates.lat,
        this._offset.long = THREE.Math.radToDeg(this._gyroVector.y) + this._previousCoordinates.long;
        const t = this._motionStart.lat - .2 * (this._contactPoint.y - e.y)
          , n = .2 * (this._contactPoint.x - e.x) + this._motionStart.long;
        this._updateViewpoint(t, n)
    }
    ,
    n.moveWheel = function(e) {
        this._offset.lat = THREE.Math.radToDeg(this._gyroVector.x) + this._previousCoordinates.lat,
        this._offset.long = THREE.Math.radToDeg(this._gyroVector.y) + this._previousCoordinates.long;
        const t = this._coordinates.lat - .1 * e.y
          , n = this._coordinates.long + .1 * e.x;
        this._updateViewpoint(t, n)
    }
    ,
    n.moveDevice = function(e, t, n, r) {
        this._updateFromGyroscopePending = !0;
        const i = new THREE.Quaternion;
        let o = window.orientation;
        null === o && (o = this._video.clientWidth > this._video.clientHeight ? 90 : 0),
        e = e ? THREE.Math.degToRad(e) : 0,
        t = t ? THREE.Math.degToRad(t) : 0,
        n = n ? THREE.Math.degToRad(n) : 0;
        const s = o ? THREE.Math.degToRad(o) : 0
          , a = new THREE.Vector3(0,0,1)
          , u = new THREE.Euler
          , c = new THREE.Quaternion
          , l = new THREE.Quaternion(-Math.sqrt(.5),0,0,Math.sqrt(.5));
        u.set(t, e, -n, "YXZ"),
        i.setFromEuler(u),
        i.multiply(l),
        i.multiply(c.setFromAxisAngle(a, -s)),
        this._gyroVector = (new THREE.Euler).setFromQuaternion(i, "YXZ"),
        this._rotation = this._gyroVector.z,
        this.isUserInteracting || this._movingAutomatically || this._updateViewpoint(THREE.Math.radToDeg(this._gyroVector.x) - this._offset.lat, -THREE.Math.radToDeg(this._gyroVector.y) + this._offset.long),
        this._deviceMotionHasOccurred || (this.snapToCenter(),
        this._telecine.fire(Xi.MOTION_START),
        this._deviceMotionHasOccurred = !0)
    }
    ,
    n.releaseContact = function(e) {
        if (this._offset.lat = THREE.Math.radToDeg(this._gyroVector.x) - this._coordinates.lat,
        this._offset.long = THREE.Math.radToDeg(this._gyroVector.y) + this._coordinates.long,
        this.isUserInteracting = !1,
        this._motionStart && !e) {
            const e = Math.hypot(this._coordinates.long - this._motionStart.long, this._coordinates.lat - this._motionStart.lat);
            this._moveDueToMomentum(e)
        }
    }
    ,
    n.abandonMotion = function() {
        this.isUserInteracting = !1,
        this._motionStart = null
    }
    ,
    n.keyPress = function(e) {
        this._options.keyboardDisabled || (this._keyIsDown() || (this.isUserInteracting = !0,
        this._motionTimeouts && this._motionTimeouts.forEach((e => clearTimeout(e)))),
        this._keysPressed[e] || (this._keysPressed[e] = !0))
    }
    ,
    n.keyUp = function(e) {
        this._keysPressed[e] = !1,
        this._keyIsDown() || (this.isUserInteracting = !1,
        this._moveDueToMomentum(1 / 0))
    }
    ,
    n._moveFromKeyPress = function() {
        Object.keys(this._keysPressed).forEach((e => {
            if (this._keysPressed[e])
                switch (e) {
                case "up":
                    this._updateViewpoint(this._coordinates.lat + 2, this._coordinates.long);
                    break;
                case "down":
                    this._updateViewpoint(this._coordinates.lat - 2, this._coordinates.long);
                    break;
                case "left":
                    this._updateViewpoint(this._coordinates.lat, this._coordinates.long - 2);
                    break;
                case "right":
                    this._updateViewpoint(this._coordinates.lat, this._coordinates.long + 2)
                }
        }
        ))
    }
    ,
    n._keyIsDown = function() {
        return Object.keys(this._keysPressed).map((e => this._keysPressed[e])).some((e => e))
    }
    ,
    n._moveDueToMomentum = function(e) {
        if (e >= 20) {
            const t = {
                long: this._coordinates.long - this._previousCoordinates.long,
                lat: this._coordinates.lat - this._previousCoordinates.lat
            };
            e === 1 / 0 && (t.long /= 2,
            t.lat /= 2);
            for (let e = 1; e < 50; e++)
                this._motionTimeouts.push(setTimeout(( () => {
                    1 === e && (this._movingAutomatically = !0),
                    49 === e && (this._movingAutomatically = !1,
                    this._maxTimeBetweenWrites = 1e3 / this._writeSpeeds.videoFps);
                    const n = 2 / Math.pow(e, 1.5);
                    this._offset.lat = THREE.Math.radToDeg(this._gyroVector.x) + this._coordinates.lat + t.lat,
                    this._offset.long = THREE.Math.radToDeg(this._gyroVector.y) + this._coordinates.long + t.long,
                    this._updateViewpoint(this._coordinates.lat + t.lat * n, this._coordinates.long + t.long * n)
                }
                ), e * this._maxTimeBetweenWrites))
        }
    }
    ,
    n.onseeked = function() {
        this._activated && this._update()
    }
    ,
    n.onresize = function() {
        this.adjustRenderSize(),
        this.isUserInteracting = !1
    }
    ,
    n._update = function() {
        if (!this.isVRPresenting) {
            this._phi = THREE.Math.degToRad(90 + this._coordinates.lat),
            this._theta = THREE.Math.degToRad(this._coordinates.long),
            this._camera.position.set(Math.sin(this._phi) * Math.cos(this._theta), Math.cos(this._phi), Math.sin(this._phi) * Math.sin(this._theta)),
            this._camera.lookAt(this._camera.target),
            this._camera.rotation.z += this._rotation;
            const e = this.cameraProps;
            this._telecine.fire(Xi.CAMERA_UPDATE, e),
            this._previousCameraProps.yaw === e.yaw && this._previousCameraProps.pitch === e.pitch && this._previousCameraProps.roll === e.roll && this._previousCameraProps.fov === e.fov || (this._previousCameraProps = e,
            this._telecine.fire(Xi.CAMERA_CHANGE, e))
        }
        this._renderer.render(this._scene, this._camera)
    }
    ,
    n.adjustRenderSize = function() {
        if (this.isVRPresenting)
            this._camera.aspect = this._video.clientWidth / this._video.clientHeight,
            this._camera.updateProjectionMatrix(),
            this._renderer.setSize(this._video.clientWidth, this._video.clientHeight);
        else {
            this._video.clientWidth > this._video.clientHeight ? this._camera.aspect = Math.max(1, Math.min(2, this._video.clientWidth / this._video.clientHeight)) : this._camera.aspect = Math.max(1 / 3, Math.min(3, this._video.clientWidth / this._video.clientHeight)),
            this._camera.updateProjectionMatrix();
            const e = to(this._video.clientWidth, this._video.clientHeight, this._camera.aspect, 1);
            this._renderer.setSize(e.width, e.height),
            this._output.style.paddingTop = `${e.top}px`
        }
    }
    ,
    n._startRendering = function() {
        this._renderer.setAnimationLoop(( () => {
            this._keyIsDown() && this._moveFromKeyPress(),
            this._update()
        }
        ))
    }
    ,
    n._stopRendering = function() {
        this._renderer.setAnimationLoop(null)
    }
    ,
    n._showOutput = function() {
        this._styleOutput({
            backgroundColor: "#000",
            display: "block"
        })
    }
    ,
    n._hideOutput = function() {
        this._styleOutput({
            backgroundColor: "#000",
            display: "none"
        })
    }
    ,
    n._styleOutput = function({backgroundColor: e, display: t}={}) {
        this._output.style.cssText = `position:absolute;left:0;top:0;margin-left:auto;margin-right:auto;padding:0;background:${e};width:100%;height:100%;text-align:center;display:${t}`
    }
    ,
    l(t, [{
        key: "isUserInteracting",
        get: function() {
            return this._isUserInteracting
        },
        set: function(e) {
            e !== this._isUserInteracting && (this._isUserInteracting = e,
            e ? this._options.isMobile || this._telecine.fire(Xi.MOTION_START) : this._options.isMobile || this._telecine.fire(Xi.MOTION_END))
        }
    }, {
        key: "currentCoordinates",
        get: function() {
            return this._coordinates
        },
        set: function([e,t]) {
            if (e > 90 || e < -90)
                throw new RangeError("Latitude should be a float between -90 and 90.");
            if (t < 0 || t > 360)
                throw new RangeError("Longitude should be a float between 0 and 360.");
            this._updateViewpoint(e, t),
            this._update()
        }
    }, {
        key: "cameraProps",
        get: function() {
            return {
                yaw: this._coordinates.long,
                pitch: this._coordinates.lat,
                roll: this.roll,
                fov: this.fieldOfView
            }
        },
        set: function(e) {
            e = g(g({}, this.cameraProps), e),
            this.fieldOfView = e.fov,
            this.roll = e.roll,
            this.currentCoordinates = [e.pitch, e.yaw]
        }
    }, {
        key: "roll",
        get: function() {
            return 180 * this._rotation / Math.PI
        },
        set: function(e) {
            if (e < -180 || e > 180)
                throw new RangeError("Roll should be a float between -180 and 180.");
            this._rotation = THREE.Math.degToRad(e)
        }
    }, {
        key: "isVRPresenting",
        get: function() {
            return this._webvr && this._webvr.isPresenting
        }
    }, {
        key: "fieldOfView",
        get: function() {
            return this._camera ? this._camera.fov : this._options.fieldOfView
        },
        set: function(e) {
            this._camera.fov = e,
            this._camera.updateProjectionMatrix(),
            this._renderer.render(this._scene, this._camera)
        }
    }, {
        key: "hasVRHeadset",
        get: function() {
            return this._webvr && !!this._webvr.device
        }
    }], [{
        key: "displayName",
        get: function() {
            return "ThreeSixtyEffect"
        }
    }, {
        key: "supported",
        get: function() {
            try {
                const e = document.createElement("canvas");
                return !!window.WebGLRenderingContext && (e.getContext("webgl") || e.getContext("experimental-webgl"))
            } catch (e_) {
                return this._telecine._currentScanner.fire(Xi.SPATIAL_UNSUPPORTED),
                !1
            }
        }
    }, {
        key: "supportedScanners",
        get: function() {
            return [Oo, Ru]
        }
    }])
}(lc)
  , xc = function(e) {
    function t(t, n={}) {
        var r;
        return (r = e.call(this, t, n) || this).connected = !1,
        r._context = null,
        r._source = null,
        r._mirror = null,
        r._rotator = null,
        r._decoder = null,
        r
    }
    _(t, e);
    var n = t.prototype;
    return n.activate = function() {
        return this._context = new AudioContext,
        new Promise(( (e, t) => {
            if ("undefined" != typeof ambisonics)
                return void e();
            const n = document.createElement("script");
            n.src = this._options.ambisonicsUrl,
            document.body.appendChild(n),
            n.onload = () => e(),
            n.onerror = () => t()
        }
        )).then(( () => this.toggleAmbisonics())).catch(( () => {
            this._telecine._currentScanner.fire(Xi.AMBISONIC_UNSUPPORTED)
        }
        ))
    }
    ,
    n.deactivate = function() {
        this._disconnect(!0)
    }
    ,
    n.toggleAmbisonics = function() {
        var e, t;
        (null !== (e = null == (t = this._telecine.getCurrentStream("audio")) ? void 0 : t.ambisonic_order) && void 0 !== e ? e : 0) < 1 ? this._disconnect() : this._connect()
    }
    ,
    n._connect = function() {
        var e, t;
        if (!this._context)
            return;
        const n = null !== (e = null == (t = this._telecine.getCurrentStream("audio")) ? void 0 : t.ambisonic_order) && void 0 !== e ? e : 0;
        if (this.connected || n < 1)
            return;
        const r = this._telecine._currentScanner._video;
        this._source = this._context.createMediaElementSource(r),
        this._mirror = new ambisonics.sceneMirror(this._context,n),
        this._rotator = new ambisonics.sceneRotator(this._context,n),
        this._decoder = new ambisonics.binDecoder(this._context,n),
        this._source.connect(this._mirror.in),
        this._mirror.out.connect(this._rotator.in),
        this._rotator.out.connect(this._decoder.in),
        this._decoder.out.connect(this._context.destination),
        this._mirror.mirror(1),
        this.connected = !0
    }
    ,
    n._disconnect = function(e=!1) {
        this._source && this._source.disconnect(),
        e && this._context && (this._context.close(),
        this._context = null),
        this._source = null,
        this._mirror = null,
        this._rotator = null,
        this._decoder = null,
        this.connected = !1
    }
    ,
    n.updateRotation = function(e, t, n) {
        this._rotator && (this._rotator.yaw !== e || this._rotator.pitch !== t || this._rotator.roll !== n) && (this._rotator.yaw = e,
        this._rotator.pitch = t,
        this._rotator.roll = n,
        this._rotator.updateRotMtx())
    }
    ,
    l(t, null, [{
        key: "displayName",
        get: function() {
            return "AmbisonicEffect"
        }
    }, {
        key: "supported",
        get: function() {
            return void 0 !== window.AudioContext
        }
    }, {
        key: "supportedScanners",
        get: function() {
            return [Oo, Ru]
        }
    }])
}(lc);
function Uc() {
    return import("./hls-js.module.js").then(( ({default: e}) => e))
}
const Fc = {
    "application/vnd.apple.mpegurl": "hls",
    "application/vnd.vimeo.dash+json": "dash",
    "video/vnd.mpeg.dash.mpd": "dash",
    "video/mp4": "progressive",
    "video/webm": "progressive",
    "video/x-flv": "progressive",
    "application/x-mpegURL": "hlslive"
}
  , Vc = "pending"
  , jc = "active"
  , Hc = "started"
  , Bc = "ended"
  , Xc = "started"
  , Wc = "done"
  , qc = "error";
var Gc = /\s/
  , Kc = /^\s+/;
var Yc = /^[-+]0x[0-9a-f]+$/i
  , $c = /^0b[01]+$/i
  , zc = /^0o[0-7]+$/i
  , Qc = parseInt;
function Jc(e) {
    if ("number" == typeof e)
        return e;
    if (yt(e))
        return NaN;
    if (bt(e)) {
        var t = "function" == typeof e.valueOf ? e.valueOf() : e;
        e = bt(t) ? t + "" : t
    }
    if ("string" != typeof e)
        return 0 === e ? e : +e;
    e = function(e) {
        return e ? e.slice(0, function(e) {
            for (var t = e.length; t-- && Gc.test(e.charAt(t)); )
                ;
            return t
        }(e) + 1).replace(Kc, "") : e
    }(e);
    var n = $c.test(e);
    return n || zc.test(e) ? Qc(e.slice(2), n ? 2 : 8) : Yc.test(e) ? NaN : +e
}
var Zc = 1 / 0;
var el = lt.isFinite
  , tl = Math.min
  , nl = function() {
    var e = Math.round;
    return function(t, n) {
        if (t = Jc(t),
        (n = null == n ? 0 : tl(function(e) {
            var t = function(e) {
                return e ? (e = Jc(e)) === Zc || e === -1 / 0 ? 17976931348623157e292 * (e < 0 ? -1 : 1) : e == e ? e : 0 : 0 === e ? e : 0
            }(e)
              , n = t % 1;
            return t == t ? n ? t - n : t : 0
        }(n), 292)) && el(t)) {
            var r = (en(t) + "e").split("e");
            return +((r = (en(e(r[0] + "e" + (+r[1] + n))) + "e").split("e"))[0] + "e" + (+r[1] - n))
        }
        return e(t)
    }
}();
function rl(e) {
    return !isNaN(e)
}
function il(e) {
    return nl(e, 3)
}
function ol(e) {
    return "webkitDisplayingFullscreen"in e && e.webkitDisplayingFullscreen
}
let sl = 0;
function al(e="b") {
    return `${e}${++sl}`
}
al(),
al();
const ul = al()
  , cl = al()
  , ll = al()
  , dl = al()
  , hl = al()
  , fl = al()
  , _l = Symbol("CONFIG_CHANGED")
  , pl = Symbol("TELECINE_READY")
  , vl = Symbol("TELECINE_VIDEO_INIT")
  , ml = Symbol("PLAY_INITIATED")
  , gl = Symbol("QUALITY_CHANGED")
  , El = Symbol("CUE_CHANGED")
  , yl = Symbol("CAPTIONS_CHANGED")
  , Tl = Symbol("SPATIAL_PLAYBACK_TOGGLED")
  , Sl = Symbol("PICTURE_IN_PICTURE_AVAILABLE_SAFARI")
  , bl = Symbol("HLS_QUALITY_CHANGED")
  , Al = Symbol("REQUEST_COMPLETE_LIVE_SUBTITLES")
  , wl = Symbol("COMPLETE_LIVE_SUBTITLES_LOADED")
  , Il = Symbol("COMPLETE_LIVE_SUBTITLES_ERROR");
var kl = Object.freeze({
    __proto__: null,
    CONFIG_CHANGED: _l,
    TELECINE_READY: pl,
    TELECINE_VIDEO_INIT: vl,
    PLAY_INITIATED: ml,
    QUALITY_CHANGED: gl,
    CUE_CHANGED: El,
    CAPTIONS_CHANGED: yl,
    SPATIAL_PLAYBACK_TOGGLED: Tl,
    PICTURE_IN_PICTURE_AVAILABLE_SAFARI: Sl,
    HLS_QUALITY_CHANGED: bl,
    REQUEST_COMPLETE_LIVE_SUBTITLES: Al,
    COMPLETE_LIVE_SUBTITLES_LOADED: wl,
    COMPLETE_LIVE_SUBTITLES_ERROR: Il
});
const Rl = Symbol("liveeventpending")
  , Pl = Symbol("liveeventactive")
  , Dl = Symbol("liveeventstarting")
  , Ll = Symbol("liveeventstarted")
  , Ol = Symbol("liveeventended")
  , Cl = Symbol("livearchivestarted")
  , Nl = Symbol("livearchivedone")
  , Ml = Symbol("livearchiveerror")
  , xl = Symbol("livesettingsupdated")
  , Ul = Symbol("lowlatencyfallback")
  , Fl = Symbol("livestatssuccess")
  , Vl = Symbol("livestatsfailure");
var jl = Object.freeze({
    __proto__: null,
    EVENT_PENDING: Rl,
    EVENT_ACTIVE: Pl,
    EVENT_STARTING: Dl,
    EVENT_STARTED: Ll,
    EVENT_ENDED: Ol,
    ARCHIVE_STARTED: Cl,
    ARCHIVE_DONE: Nl,
    ARCHIVE_ERROR: Ml,
    SETTINGS_UPDATED: xl,
    LOW_LATENCY_FALLBACK: Ul,
    LIVE_STATS_SUCCESS: Fl,
    LIVE_STATS_FAILURE: Vl
});
g(g(g(g(g(g(g(g({}, Ui), Hi), Bi), jl), Xi), Vi), Wi), kl);
const Hl = g(g({}, Bi), jl);
function Bl(e) {
    var t;
    return (null == e || null == (t = e.archive) ? void 0 : t.status) === Wc
}
function Xl(e) {
    return (null == e ? void 0 : e.status) === Vc
}
function Wl(e) {
    return (null == e ? void 0 : e.status) === Hc
}
function ql(e) {
    return (null == e ? void 0 : e.status) === Bc
}
function Gl(e, t) {
    var n;
    const r = null == (n = e.request.files.hls) ? void 0 : n.default_cdn
      , {signature: i, timestamp: o, expires: s} = e.request;
    return `https://${e.player_url}/live/${e.video.id}${t}?signature=${i}&time=${o}&expires=${s}&cdn=${r}`
}
var Kl = Object.prototype.hasOwnProperty;
function Yl(e) {
    if (null == e)
        return !0;
    if (lr(e) && (at(e) || "string" == typeof e || "function" == typeof e.splice || Wn(e) || tr(e) || jn(e)))
        return !e.length;
    var t = qr(e);
    if ("[object Map]" == t || "[object Set]" == t)
        return !e.size;
    if (or(e))
        return !cr(e).length;
    for (var n in e)
        if (Kl.call(e, n))
            return !1;
    return !0
}
function $l(e) {
    const t = this;
    let n = {};
    const r = {
        get attributes() {
            return Object.assign({}, t)
        },
        get previousAttributes() {
            return n
        },
        clear() {
            i();
            var e = t.attributes;
            for (var n in e)
                delete t[n]
        },
        set(e) {
            for (var n in i(),
            e = di(e))
                t[n] = e[n]
        },
        clone: () => new $l(t.attributes),
        toJSON: () => di(t.attributes)
    };
    function i() {
        Yl(t.attributes) || (n = di(t.attributes))
    }
    return r.set(e),
    R(t, r)
}
function zl(e, t) {
    const n = new $l(Ni(e, t));
    let r = !1;
    return P(n, {
        reset: function(e) {
            return n.clear(),
            function(e) {
                r = !0,
                n.set(e),
                Ni(n, t)
            }(e),
            n
        },
        isNewVideo: function() {
            const e = n.previousAttributes;
            return !r || e.video.id !== n.video.id || e.video.version.current !== n.video.version.current || !!e.video.live_event && !Bl(e.video.live_event) && (!n.video.live_event || Bl(n.video.live_event))
        }
    })
}
function Ql(e, t, n) {
    return void 0 === n && (n = t,
    t = void 0),
    void 0 !== n && (n = (n = Jc(n)) == n ? n : 0),
    void 0 !== t && (t = (t = Jc(t)) == t ? t : 0),
    function(e, t, n) {
        return e == e && (void 0 !== n && (e = e <= n ? e : n),
        void 0 !== t && (e = e >= t ? e : t)),
        e
    }(Jc(e), t, n)
}
function Jl(e=[], t=null, n=null) {
    if (!t && !n)
        return e;
    if (!e.length)
        return e;
    if (t === n && -1 !== e.indexOf(t))
        return [t];
    const r = parseFloat(t)
      , i = parseFloat(n);
    if (r && i && i < r)
        return e;
    const o = e.filter((e => {
        const t = parseFloat(e);
        return !(r && t < r || i && t > i)
    }
    ));
    return o.length ? o : e
}
function Zl(e=[], t=null) {
    const n = Jl(e, t, t);
    return 1 === n.length ? n[0] : null
}
function ed(e) {
    return e.quality || e.metadata.quality
}
function td(e, t, n=!1) {
    return n ? nd(e, t) : function(e, t) {
        e.embed.settings.audio_tracks || (t = null);
        const n = e.request.files
          , r = ad(n)
          , i = fd(e)
          , o = e.request.cookie.quality || i || function(e) {
            const t = ad(e.request.files);
            let n = t.some(dd);
            se.mobileAndroid && (n = !1);
            let r = "720p";
            if (n) {
                const e = t.map(ed);
                -1 !== e.indexOf("1080p") && -1 === e.indexOf("720p") && (r = "1080p")
            }
            return e.request.cookie.hd || e.video.default_to_hd ? r : "360p"
        }(e);
        let s = function({files: e=[], preference: t="360p", priorityOffset: n=0}) {
            (e = Array.from(e)).sort(_d());
            const r = e.map(ed);
            if (t) {
                -1 === r.indexOf(t) && (r.push(t),
                r.sort(( (e, t) => hd(t) - hd(e))));
                const e = r.indexOf(t)
                  , n = r.splice(0, e);
                n.reverse(),
                r.push.apply(r, T(n))
            }
            return e.map((e => ({
                id: e.id,
                src: e.url,
                mime: e.mime,
                priority: r.indexOf(e.quality) + 1 + n,
                metadata: {
                    profile: e.profile,
                    cdn: e.cdn,
                    origin: e.origin,
                    quality: e.quality,
                    fps: e.fps
                }
            })))
        }({
            files: r,
            preference: o,
            priorityOffset: 3
        });
        return n.hls && (s = s.concat(od(e, !1, t)),
        e.request.drm && se.browser.webKit) || n.dash && (s = s.concat(sd(e, !1, t))),
        s
    }(e, t)
}
function nd(e, t) {
    const n = e.request.files;
    let r = [];
    const i = e.request.drm && se.browser.webKit;
    return (n.hls && (se.iPhone || se.iPad) || i) && (r = r.concat(od(e, !0, t))),
    n.dash && !i && (r = r.concat(sd(e, !0, t))),
    r
}
function rd(e, t=!1, n=!1) {
    let r = e.url;
    if ("avc_url"in e && (r = e.avc_url),
    t)
        return r;
    const i = se.dolbyVision
      , o = se.hdr && se.hevc
      , s = se.hevc;
    return n || (i && "hevc_dvh1_url"in e ? r = e.hevc_dvh1_url : o && "hevc_hdr_url"in e ? r = e.hevc_hdr_url : s && "hevc_sdr_url"in e && (r = e.hevc_sdr_url)),
    se.av1 && "av1_url"in e && (r = e.av1_url),
    r
}
function id(e) {
    return e.fallback_url
}
function od(e, t=!1, n=null) {
    var r;
    const i = e.request.files
      , o = i.hls.default_cdn
      , s = e.request.drm
      , a = i.hls.cdns[o]
      , u = (null == a || null == (r = a.alternatives) ? void 0 : r[n]) || a
      , c = t ? id(u) : rd(u, s);
    return {
        id: `hls-${o}-${e.video.id}`,
        src: c,
        mime: Mi.hls,
        priority: 3,
        metadata: {
            cdn: o,
            origin: i.hls.cdns[o].origin,
            quality: "sd"
        }
    }
}
function sd(e, t=!1, n=null) {
    const r = e.request.files;
    return Yl(r.dash) ? [] : Object.keys(r.dash.cdns).map((i => {
        var o;
        const s = r.dash.cdns[i]
          , a = (null == s || null == (o = s.alternatives) ? void 0 : o[n]) || s
          , u = (se.browser.chrome || se.browser.firefox) && e.request.drm
          , c = t ? id(a) : rd(a, !1, u);
        return {
            id: `dash-${i}-${e.video.id}`,
            src: c,
            mime: e.request.drm ? Mi.dashMpd : Mi.dash,
            priority: i === r.dash.default_cdn ? 1 : 2,
            metadata: {
                cdn: i,
                origin: r.dash.cdns[i].origin,
                quality: "sd"
            }
        }
    }
    ))
}
function ad(e) {
    if (Yl(e.progressive))
        return [];
    let t = e.progressive;
    return "progressive_avc"in e && (t = e.progressive_avc),
    t.filter(cd(t))
}
function ud(e) {
    if ("number" == typeof e)
        return e;
    const t = e.split("-");
    return 5 === t.length ? t[0] : parseInt(t[0], 10)
}
function cd(e) {
    const t = e.filter(ld).map(ed);
    return e => -1 === t.indexOf(ed(e)) || ld(e)
}
function ld(e) {
    let t = e.fps;
    return "metadata"in e && (t = e.metadata.fps),
    t > 30
}
function dd(e) {
    return hd(e) >= 720
}
function hd(e) {
    return "string" != typeof e && (e = ed(e)),
    parseInt(e, 10)
}
function fd(e) {
    const t = ad(e.request.files).map((e => e.quality));
    return e.embed.on_site ? null : Zl(t, e.embed.quality)
}
function _d(e="desc") {
    return (t, n) => {
        const r = hd(t)
          , i = pd(t)
          , o = hd(n)
          , s = pd(n);
        return "asc" === e ? r - o || i - s : o - r || s - i
    }
}
function pd(e) {
    return "object" != typeof e ? 0 : "fps"in e ? e.fps : "metadata"in e && "fps"in e.metadata ? e.metadata.fps : 0
}
function vd(e) {
    const t = e.video.live_event
      , n = e.request.files;
    if (!Yl(n.hls)) {
        var r, i;
        const o = n.hls.default_cdn
          , s = n.hls.cdns[o].hevc_url || (null == t || null == (r = t.playback_urls) || null == (r = r[o]) || null == (r = r.codecs) || null == (r = r.hevc) ? void 0 : r.hls_noredirect)
          , a = !!s && se.hevc
          , u = a ? s : n.hls.cdns[o].json_url || function(e, t) {
            var n, r;
            const i = t ? "hevc" : "avc"
              , o = e.dvr
              , s = e.low_latency;
            var a, u;
            return o ? null == (a = e.playback_urls) || null == (a = a["akamai-fmp4"]) || null == (a = a.codecs) || null == (a = a[i]) ? void 0 : a.hls_noredirect : s ? null == (u = e.playback_urls) || null == (u = u["akamai-low-latency"]) || null == (u = u.codecs) || null == (u = u[i]) ? void 0 : u.hls_noredirect : null != (n = e.playback) && null != (n = n.codecs) && null != (n = n[i]) && n.hls_noredirect ? e.playback.codecs[i].hls_noredirect : null == (r = e.playback) ? void 0 : r.hls_noredirect
        }(t, a)
          , c = null != (i = e.request.flags) && i.live_dash ? 2 : 1;
        return {
            id: `hls-${o}-${e.video.id}`,
            src: u,
            mime: Mi.hlsLive,
            priority: c,
            metadata: {
                cdn: o,
                origin: n.hls.cdns[o].origin,
                quality: "sd",
                codec: a ? "hevc" : "avc"
            }
        }
    }
    return null
}
function md(e, t) {
    let n = [];
    if (t.video) {
        const i = t.video.currentFile.mime;
        if (i === Mi.hlsLive)
            return t.manifest.video.map((e => g(g({}, e), {}, {
                quality: `${e.height}p`
            })));
        if ([Mi.dash, Mi.dashMpd].includes(i)) {
            var r;
            const i = !!t.video.drmHandler
              , o = i && "sd-fallback" === t.video.drmHandler.state;
            n = function(e, t=!1) {
                if (!e)
                    return [];
                let n = e.streams;
                "streams_avc"in e && (n = e.streams_avc);
                const r = se.dolbyVision
                  , i = se.hevc && se.hdr
                  , o = se.hevc;
                return r && "streams_hevc_dvh1"in e ? n = e.streams_hevc_dvh1 : i && "streams_hevc_hdr"in e ? n = e.streams_hevc_hdr : o && "streams_hevc_sdr"in e ? n = e.streams_hevc_sdr : se.av1 && "streams_av1"in e && (n = e.streams_av1),
                t && "streams_fallback"in e && (n = e.streams_fallback),
                n
            }(e.request.files.dash, o),
            !i && null != t && null != (r = t.currentScanner) && r.manifestLoaded && (n = function(e, t) {
                const n = t.map((e => e.id));
                return e.filter((e => {
                    const t = ud(e.id);
                    return n.includes(e.id) || n.includes(t)
                }
                ))
            }(n, t.currentScanner.videoStreams))
        } else
            n = t.video.files.filter((e => "progressive" === Fc[e.mime]))
    }
    return n.filter(cd(n)).sort(_d())
}
function gd(e) {
    let t = ed(e);
    const n = {
        "1440p": "2K",
        "2160p": "4K",
        "2700p": "5K",
        "3240p": "6K",
        "3780p": "7K",
        "4320p": "8K"
    };
    for (const r in n)
        t = t.replace(r, n[r]);
    return t
}
function Ed(e) {
    return se.spatialPlayback && e.video.spatial ? 35 : 75
}
function yd(e) {
    return e.request.text_tracks.map((e => ({
        id: e.id,
        src: e.url,
        kind: e.kind,
        label: e.label,
        language: e.lang,
        provenance: e.provenance
    })))
}
let Td = {
    captureException(e) {},
    captureMessage(e) {},
    captureBreadcrumb() {}
}
  , Sd = Td;
var bd = {
    set: function(e) {
        Sd = Object.assign({}, Td, e)
    },
    captureException: function(e, t) {
        return Sd.captureException(e, t)
    },
    captureMessage: function(e, t) {
        return Sd.captureMessage(e, t)
    },
    captureBreadcrumb: function(e, t, n="backbone", r="info") {
        return Sd.captureBreadcrumb(e, t, n, r)
    }
};
function Ad(e, t, n) {
    let r = !1
      , i = !1
      , o = !1
      , s = !0
      , a = "auto";
    function u(e) {
        if (!s && n.buffered && n.buffered.length > 0) {
            e = e || n.currentTime;
            const i = function(e, t) {
                var n = e.length - 1;
                if (e.length > 1)
                    for (var r = 0, i = e.length; r < i; r++)
                        if (e.start(r) <= t && e.end(r) >= t) {
                            n = r;
                            break
                        }
                return n
            }(n.buffered, e)
              , s = n.buffered.end(i)
              , a = s / n.duration
              , u = n.duration;
            if (t.fire(Ui.PROGRESS, {
                loaded: s,
                duration: u,
                loadProgress: a
            }),
            o && r && s === n.duration)
                return void (r && n.paused && n.play().catch(bd.captureException))
        }
    }
    function c(t=[]) {
        const r = md(e, n).reverse().map((e => e.quality))
          , i = t.filter((e => -1 !== r.indexOf(e))).sort(( (e, t) => r.indexOf(e) - r.indexOf(t)));
        return i.map((e => r.indexOf(e)))
    }
    function l(e=[], t=null) {
        if (e.includes("auto"))
            n.video.currentFile.restrictedStreamIndexes = [];
        else {
            const t = c(e);
            t.length && (bd.captureBreadcrumb(`Switched to ${e[0]}`, {}, "video"),
            n.video.currentFile.restrictedStreamIndexes = t)
        }
        if (t) {
            const e = c([t])
              , r = e.length ? e[0] : null;
            n._currentScanner.preloadStreamIndex = r
        } else
            n._currentScanner.preloadStreamIndex = null
    }
    function d() {
        if (e.embed.on_site)
            return;
        const t = md(e, n).map((e => e.quality))
          , r = Jl(t, e.embed.quality || e.embed.min_quality, e.embed.quality || e.embed.max_quality)
          , i = Zl(t, e.embed.initial_quality);
        l(r.length && r.length !== t.length ? r : ["auto"], i)
    }
    return t.on(vl, (function() {
        var t;
        n.playsinline = e.embed.playsinline,
        n.muted = e.embed.muted,
        n.lowLatencyMode = null == (t = e.video.live_event) ? void 0 : t.low_latency
    }
    )),
    t.on(cl, (function() {
        s = !0,
        n.paused || n.pause(),
        i = !1,
        r = !1,
        n.currentTime = 0
    }
    )),
    t.on(ll, (function() {
        n.paused || n.pause(),
        n.video = null
    }
    )),
    n.on(Ui.PLAY, (function() {
        s = !1,
        t.fire(Ui.PLAY, n.currentTime)
    }
    )),
    n.on(Ui.PAUSE, (function() {
        r = !1,
        t.fire(Ui.PAUSE, n.currentTime, n.ended)
    }
    )),
    n.on(Ui.PLAYING, (function(e) {
        u()
    }
    )),
    n.on(Ui.TIME_UPDATE, (function() {
        if (s)
            return;
        const {currentTime: e, liveEdgeTime: r, atLiveEdge: i, liveTailTime: o, atLiveTail: a, duration: u, playbackRate: c} = n
          , l = e / u;
        t.fire(Ui.TIME_UPDATE, {
            currentTime: e,
            liveEdgeTime: r,
            atLiveEdge: i,
            liveTailTime: o,
            atLiveTail: a,
            duration: u,
            playbackRate: c,
            timeProgress: l
        })
    }
    )),
    n.on(Ui.ENDED, (function(e) {
        n.loop ? n.play().catch(bd.captureException) : (r = !1,
        t.fire(Ui.ENDED, e))
    }
    )),
    n.on(Ui.LOADED_METADATA, (function(t) {
        const r = n.duration;
        if (isFinite(r) && r > 0) {
            if (r < e.video.duration - 1 || r > e.video.duration + 1)
                return;
            e.video.duration = r
        }
        e.video.video_width = n.videoWidth,
        e.video.video_height = n.videoHeight
    }
    )),
    n.on(Ui.DURATION_CHANGE, (function(t) {
        const r = n.duration;
        isFinite(r) && (e.video.duration > 0 && (r < e.video.duration - 1 || r > e.video.duration + 1) || (e.video.duration = r))
    }
    )),
    n.on(Ui.PROGRESS, u),
    n.on(Hi.BUFFER_STARTED, ( () => {
        o = !0
    }
    )),
    n.on(Hi.BUFFER_ENDED, ( () => {
        o = !1
    }
    )),
    t.on(ul, (function(t) {
        n.isLive() && 0 === n.liveEdgeTime || (t = Ql(t, il(n.isLive() ? n.liveTailTime : 0), il(n.isLive() ? n.liveEdgeTime : n.duration || e.video.duration)),
        n.currentTime = t)
    }
    )),
    n.on(Ui.SEEKING, (function() {
        const e = n.currentTime
          , r = n.duration
          , i = e / r;
        t.fire(Ui.SEEKING, {
            currentTime: e,
            duration: r,
            timeProgress: i
        })
    }
    )),
    n.on(Ui.SEEKED, (function() {
        u();
        const e = n.currentTime
          , r = n.duration
          , i = e / r;
        t.fire(Ui.SEEKED, {
            currentTime: e,
            duration: r,
            timeProgress: i
        })
    }
    )),
    n.on(Hi.CURRENT_FILE_CHANGE, (function(t) {
        bd.captureBreadcrumb("Current file changed", {
            id: t.id,
            mime: t.mime,
            src: t.src,
            metadata: t.metadata
        }, "video"),
        [Mi.dash, Mi.dashMpd].includes(t.mime) && d(),
        [Mi.hlsLive].includes(t.mime) ? n.once(Hi.STREAMS_LOADED, ( () => {
            d()
        }
        )) : fd(e)
    }
    )),
    n.on(Ui.RESIZE, (function() {
        n.video.currentFile.mime === Mi.hls && n.videoHeight && t.fire(bl, {
            height: n.videoHeight
        })
    }
    )),
    {
        play: function() {
            return r = !0,
            i || (t.fire(ml),
            i = !0),
            n.play()
        },
        pause: function() {
            r = !1,
            n.pause()
        },
        get quality() {
            return a
        },
        set quality(r) {
            !function(r) {
                const i = n.video.currentFile.mime;
                if ([Mi.dash, Mi.dashMpd, Mi.hlsLive].includes(i))
                    l([r]);
                else {
                    const t = md(e, n).filter((e => e.metadata.quality === r));
                    t.length > 0 && (s = !0,
                    n.video.currentFile = t[0])
                }
                a = r,
                t.fire(gl, r)
            }(r)
        }
    }
}
function wd(e, t, n) {
    let r = null;
    se.spatialPlayback && (t.on(vl, (function() {
        r && (n.deactivateEffect(Mc),
        r = null,
        t.fire(Tl, r));
        const i = e.video.spatial;
        i && (e.request.drm || n.supportsEffect(Mc) && (r = n.activateEffect(Mc, {
            threeUrl: e.request.urls.three_js,
            fps: e.video.fps,
            fieldOfView: i.fov,
            directorTimeline: i.director_timeline,
            projection: i.projection,
            stereoMode: i.stereo_mode,
            initialView: i.initial_view,
            isMobile: se.android,
            dimensions: e.embed.on_site ? {
                width: 1080,
                height: 540
            } : {
                width: 640,
                height: 360
            },
            keyboardDisabled: !e.embed.keyboard
        }),
        t.fire(Tl, r)))
    }
    )),
    n.on(Xi.SPATIAL_UNSUPPORTED, (function() {
        r && (n.deactivateEffect(Mc),
        r = null,
        t.fire(Tl, r))
    }
    )))
}
function Id(e, t, n) {
    let r = null;
    t.on(vl, (function() {
        r && (n.deactivateEffect(Dc),
        r = null),
        e.video.canvas && (e.request.drm || n.supportsEffect(Dc) && (r = n.activateEffect(Dc)))
    }
    ))
}
var kd = Oi((function(e, t, n) {
    Di(e, t, n)
}
));
function Rd(e, t, n) {
    return n ? t ? t(e) : e : (e && e.then || (e = Promise.resolve(e)),
    t ? e.then(t) : e)
}
const Pd = 5e3;
function Dd(e, t) {
    try {
        var n = e()
    } catch (e_) {
        return t(e_)
    }
    return n && n.then ? n.then(void 0, t) : n
}
let Ld = function(e) {
    function n(t, n, r, i) {
        var o;
        return (o = e.call(this) || this)._liveEventHasID = fe(),
        o._liveEvent = di(t),
        o._sessionUrl = t.session_url || t.sessionUrl,
        o._subtitleUrl = t.subtitleUrl,
        o._sessionRefreshUrl = n,
        o._subtitleRefreshUrl = i,
        o._appPollUrl = r,
        o._forcedPoll = !1,
        o._disabled = !1,
        o._dvrEnabled = t.dvr,
        o._setupPolling(),
        o
    }
    _(n, e);
    var r = n.prototype;
    return r.requestCompleteLiveSubtitles = function() {
        try {
            const e = this;
            return Rd(Dd((function() {
                return Rd(Qe({
                    url: e._subtitleUrl,
                    retry: 3,
                    retryStatus: e => [410].includes(e) || t.retryStatus(e),
                    hooks: {
                        beforeRetry: [e._beforeSubtitleRetry.bind(e)]
                    }
                }).json(), (function(e) {
                    if (null == e || !e.url)
                        throw new Error("No webvtt url was available to fetch");
                    return Rd(Qe(e.url).text(), Vu)
                }
                ))
            }
            ), (function(e) {
                throw e
            }
            )))
        } catch (e_) {
            return Promise.reject(e_)
        }
    }
    ,
    r._beforeSubtitleRetry = function(e) {
        try {
            return Rd(this._refreshSubtitleUrl(), (function(t) {
                e.url = t
            }
            ))
        } catch (e_) {
            return Promise.reject(e_)
        }
    }
    ,
    r._refreshSubtitleUrl = function() {
        try {
            const e = this;
            return Rd(Qe(e._subtitleRefreshUrl).json(), (function(t) {
                return e._subtitleUrl = t.url,
                t.url
            }
            ))
        } catch (e_) {
            return Promise.reject(e_)
        }
    }
    ,
    r.disable = function() {
        this._disabled = !0
    }
    ,
    r.forcePolling = function() {
        this.isForcePolling || (this._forcedPoll = !0,
        this._setupPolling())
    }
    ,
    r.unforcePolling = function() {
        this._forcedPoll = !1
    }
    ,
    r._setupPolling = function() {
        !1 !== this._liveEvent.polling && (this._liveEvent.id && this._liveEventHasID.resolve(),
        this._shouldPollApp() ? this._pollApp() : this._shouldPoll() && this._pollLiveApi())
    }
    ,
    r._shouldPoll = function() {
        var e;
        return !(ql(this._liveEvent) && (null == (e = this._liveEvent.archive) ? void 0 : e.status) !== Xc || !this.isForcePolling && Wl(this._liveEvent))
    }
    ,
    r._shouldPollApp = function() {
        return !this._sessionUrl || !(!Xl(this._liveEvent) || null !== this._liveEvent.id)
    }
    ,
    r._refreshSessionUrl = function() {
        try {
            const e = this;
            return Rd(Qe(e._sessionRefreshUrl).json(), (function(t) {
                return e._sessionUrl = t.url,
                t.url
            }
            ))
        } catch (e_) {
            return Promise.reject(e_)
        }
    }
    ,
    r._pollLiveApi = function() {
        try {
            const e = this;
            if (e._disabled)
                return Rd();
            let n, r = {};
            return se.browser.ie && (r = {
                Pragma: "no-cache",
                "Cache-Control": "no-cache"
            }),
            Rd(function(e, t) {
                return e && e.then ? e.then(t) : t()
            }(Dd((function() {
                return Rd(Qe({
                    url: e._sessionUrl,
                    retry: 3,
                    retryStatus: e => [410].includes(e) || t.retryStatus(e),
                    hooks: {
                        beforeRetry: [e._beforeRetry.bind(e)]
                    },
                    headers: r
                }).json(), (function(e) {
                    n = e
                }
                ))
            }
            ), (function() {
                throw new Error(`Hit max retries polling ${e._sessionUrl}`)
            }
            )), (function(t) {
                if (e._dvrEnabled && (n.dvr = e._dvrEnabled),
                n.status !== e._liveEvent.status) {
                    if (ql(n) && "provision_expire" === n.terminate_reason)
                        return e._sessionUrl = null,
                        e._liveEvent.id = null,
                        void setTimeout(e._setupPolling.bind(e), Pd);
                    const t = {
                        [jc]: Hl.EVENT_ACTIVE,
                        [Vc]: Hl.EVENT_PENDING,
                        [Hc]: Hl.EVENT_STARTED,
                        [Bc]: Hl.EVENT_ENDED
                    }[n.status];
                    try {
                        e.fire(t, n)
                    } catch (r) {
                        throw new Error(`Error firing live event status change ${r}`)
                    }
                }
                if (n.archive && (!e._liveEvent.archive || n.archive.status !== e._liveEvent.archive.status)) {
                    const t = {
                        [Xc]: Hl.ARCHIVE_STARTED,
                        [Wc]: Hl.ARCHIVE_DONE,
                        [qc]: Hl.ARCHIVE_ERROR
                    }[n.archive.status];
                    e.fire(t, n)
                }
                e._liveEvent = kd(e._liveEvent, n),
                e._shouldPoll() && setTimeout(e._pollLiveApi.bind(e), Pd)
            }
            )))
        } catch (e_) {
            return Promise.reject(e_)
        }
    }
    ,
    r._beforeRetry = function(e) {
        try {
            return Rd(this._refreshSessionUrl(), (function(t) {
                e.url = t
            }
            ))
        } catch (e_) {
            return Promise.reject(e_)
        }
    }
    ,
    r._pollApp = function() {
        try {
            const e = this;
            return e._disabled ? Rd() : Rd(Qe(e._appPollUrl).json(), (function(t) {
                let n = !1;
                return function(r, i) {
                    var o = function() {
                        if (null !== t.ingest.session_id)
                            return e._liveEventHasID.resolve(),
                            e._liveEvent.id = t.ingest.session_id,
                            Rd(e._refreshSessionUrl(), (function() {
                                e._pollLiveApi(),
                                n = !0
                            }
                            ))
                    }();
                    return o && o.then ? o.then(i) : i(o)
                }(0, (function(t) {
                    if (n)
                        return t;
                    setTimeout(e._pollApp.bind(e), Pd)
                }
                ))
            }
            ))
        } catch (e_) {
            return Promise.reject(e_)
        }
    }
    ,
    l(n, [{
        key: "isForcePolling",
        get: function() {
            return this._forcedPoll
        }
    }, {
        key: "liveEventIDReady",
        get: function() {
            return this._liveEventHasID
        }
    }])
}(Pn);
function Od() {}
function Cd(e) {
    return function() {
        for (var t = [], n = 0; n < arguments.length; n++)
            t[n] = arguments[n];
        try {
            return Promise.resolve(e.apply(this, t))
        } catch (e_) {
            return Promise.reject(e_)
        }
    }
}
function Nd(e, t, n) {
    const r = Cd((function() {
        return function(e) {
            return e && e.then ? e.then(Od) : Promise.resolve()
        }({
            hive: () => {}
            ,
            kollective: () => {}
        }[e.video.ecdn.ecdn_provider]())
    }
    ));
    let i, o, s, a = !1, u = 0, c = 0;
    function l() {
        o && (o.disable(),
        o = null)
    }
    function d() {
        n.endLive()
    }
    return t.on(_l, (function() {
        i && !e.isNewVideo() || (i = !0,
        l(),
        e.video.live_event && !Bl(e.video.live_event) && (function(n) {
            o = new Ld(n,function(e) {
                return Gl(e, "/session/refresh")
            }(e),function(e) {
                return `https://${e.vimeo_url}/live_event/status?clip_id=${e.video.id}`
            }(e),function(e) {
                return Gl(e, "/subtitle/refresh")
            }(e)),
            o.on(Hl.EVENT_ENDED, d),
            Object.keys(Hl).forEach((e => {
                const n = Hl[e];
                o.on(n, (e => {
                    t.fire(n, e)
                }
                ))
            }
            )),
            t.on(Al, Cd((function() {
                return function(e) {
                    if (e && e.then)
                        return e.then(Od)
                }(function(e, n) {
                    try {
                        var r = function() {
                            var e;
                            return function(e, t) {
                                return void 0 ? t ? t(e) : e : (e && e.then || (e = Promise.resolve(e)),
                                t ? e.then(t) : e)
                            }(null == (e = o) ? void 0 : e.requestCompleteLiveSubtitles(), (function(e) {
                                t.fire(wl, e)
                            }
                            ))
                        }()
                    } catch (e_) {
                        return n()
                    }
                    return r && r.then ? r.then(void 0, n) : r
                }(0, (function(e) {
                    t.fire(Il)
                }
                )))
            }
            )))
        }(e.video.live_event),
        function() {
            u = 0,
            c = 0;
            let e = !1;
            n.once(Ui.PLAYING, ( () => e = !0));
            let r = ve();
            clearInterval(s),
            s = setInterval(( () => {
                n.paused || (u += Ee(r) / 1e3),
                e && a && (c += Ee(r) / 1e3),
                function(e) {
                    if (n.lowLatencyMode && e > 12 && n.latency > 10 && a) {
                        const e = "Rebuffer ratio > 12% and latency > 10s, fallback to normal HLS w/ target latency of 12s.";
                        t.fire(Hl.LOW_LATENCY_FALLBACK, {
                            msg: e
                        }),
                        n.lowLatencyMode = !1,
                        n.presentationDelay = 12,
                        n.bufferTarget = 12
                    }
                }(c / u * 100),
                r = ve()
            }
            ), 500)
        }()),
        e.video.ecdn && r())
    }
    )),
    t.on(ll, (function() {
        l()
    }
    )),
    n.on(Hl.STREAM_ONLINE, (function() {
        o.isForcePolling && o.unforcePolling()
    }
    )),
    n.on(Hl.STREAM_OFFLINE, (function() {
        o.isForcePolling || o.forcePolling()
    }
    )),
    n.on(Hi.BUFFER_STARTED, (function() {
        a = !0
    }
    )),
    n.on(Hi.BUFFER_ENDED, (function() {
        a = !1
    }
    )),
    {
        get p2pReady() {}
    }
}
function Md(e, t, n) {
    if (n)
        return t ? t(e()) : e();
    try {
        var r = Promise.resolve(e());
        return t ? r.then(t) : r
    } catch (e_) {
        return Promise.reject(e_)
    }
}
function xd(e, t) {
    var n = e();
    return n && n.then ? n.then(t) : t(n)
}
function Ud(e, t) {
    try {
        var n = e()
    } catch (e_) {
        return t(e_)
    }
    return n && n.then ? n.then(void 0, t) : n
}
function Fd(e) {
    return function() {
        for (var t = [], n = 0; n < arguments.length; n++)
            t[n] = arguments[n];
        try {
            return Promise.resolve(e.apply(this, t))
        } catch (e_) {
            return Promise.reject(e_)
        }
    }
}
function Vd(e, t, n) {
    var r;
    const i = Fd((function() {
        return Ud((function() {
            return Md(v, (function(t) {
                return t(n, e)
            }
            ))
        }
        ), (function(e) {
            throw bd.captureException(e),
            new Error("Failed to create Hive Module",e)
        }
        ))
    }
    ))
      , o = Fd((function() {
        return Ud((function() {
            return Md(p, (function(e) {
                return e(n)
            }
            ))
        }
        ), (function(e) {
            return bd.captureException(e),
            null
        }
        ))
    }
    ))
      , s = function() {
        return function(e) {
            return e && e.then || (e = Promise.resolve(e)),
            e
        }(xd((function() {
            if (!u)
                return Md(o, (function(e) {
                    u = e
                }
                ))
        }
        ), (function() {
            var t;
            return null == (t = u) ? void 0 : t.setUp(e)
        }
        )))
    }
      , a = Fd((function() {
        return Ud((function() {
            return xd((function() {
                if (!c)
                    return Md(i, (function(e) {
                        c = e
                    }
                    ))
            }
            ), (function() {
                var e;
                return null == (e = c) ? void 0 : e.setUp(d)
            }
            ))
        }
        ), (function(e) {
            var t;
            return null == (t = c) || t.stop(),
            null
        }
        ))
    }
    ));
    let u, c, l = !1, d = !1, h = !1;
    const f = null == (r = e.video.ecdn) ? void 0 : r.ecdn_provider;
    let _;
    function p() {
        return import("./kollective.module.js").then(( ({default: e}) => e))
    }
    function v() {
        return import("./hive.module.js").then(( ({default: e}) => e))
    }
    function m() {
        try {
            u && (u.destroy(),
            u = null),
            c && (c.destroy(),
            c = null)
        } catch (e) {}
    }
    return t.on(_l, (function() {
        var t;
        e.isNewVideo() && (l = !1),
        !0 !== e.preload || !1 !== h || "kollective" !== f ? l || ((null == (t = e.video.live_event) ? void 0 : t.status) !== Vc ? (l = !0,
        m(),
        f && (_ = {
            hive: a,
            kollective: s
        }[f]())) : d = !0) : h = !0
    }
    )),
    t.on(ll, m),
    {
        get p2pReady() {
            return _
        }
    }
}
function jd(e, t, n) {
    let r = null;
    function i() {
        n.deactivateEffect(xc),
        r = null
    }
    t.on(ml, (function() {
        var t;
        r && i(),
        (null == (t = e.video.channel_layout) ? void 0 : t.startsWith("ambisonic")) && n.supportsEffect(xc) && (r = n.activateEffect(xc, {
            ambisonicsUrl: e.request.urls.ambisonics_js
        }))
    }
    )),
    n.on(Xi.CAMERA_UPDATE, (function({yaw: e, pitch: t, roll: n}) {
        r && r.updateRotation(e, t, n)
    }
    )),
    n.on(Xi.AMBISONIC_UNSUPPORTED, (function() {
        r && i()
    }
    )),
    n.on(Hi.STREAM_CHANGE, (function() {
        r && r.toggleAmbisonics()
    }
    ))
}
function Hd(e, t=[]) {
    if (!e || "null" === e || 0 === t.length)
        return {
            track: null
        };
    const [n,r] = e.split(".")
      , [i] = n.split(/[-_]/)
      , o = n !== i
      , s = t.filter((e => o && e.language === n || e.language === i)).sort(( (e, t) => {
        const o = 2 * (e.language === i && e.kind === r) + 2 * (e.language === n) + 1 * (e.kind === r);
        return 2 * (t.language === i && t.kind === r) + 2 * (t.language === n) + 1 * (t.kind === r) - o
    }
    ));
    return s.length > 0 ? {
        track: s[0],
        exactMatch: s[0].language === n && s[0].kind === r
    } : {
        track: null
    }
}
function Bd(e) {
    const t = e.split(/\n/g);
    let n = []
      , r = [];
    return t.forEach((e => {
        let t = e.match(/<[a-zA-Z]+ ?.*?>/g) || []
          , i = e.match(/<\/[a-zA-Z]+ ?.*?>/g) || [];
        const o = r.map(( ({startTag: e}) => e));
        r = [],
        t = o.concat(t),
        t.forEach((e => {
            let[t] = e.replace(/<|>/g, "").split(" ");
            const n = i.indexOf(`</${t}>`);
            -1 !== n ? i.splice(n, 1) : r.push({
                startTag: e,
                closeTag: `</${t}>`
            })
        }
        ));
        const s = r.map(( ({closeTag: e}) => e)).reverse().join("")
          , a = `${o.join("")}${e}${s}`;
        n.push(a)
    }
    )),
    n.join("<br>")
}
function Xd(e) {
    return e ? e.split(/\n/g).join("↵") : e
}
function Wd(e, t) {
    let n;
    function r() {
        return t.pictureInPictureActive || ol(t.videoElement) ? "showing" : "hidden"
    }
    function i() {
        if (0 !== t.video.textTracks.length) {
            if (t.video.textTracks.forEach((e => {
                e.on("cuechange", o),
                e.on("modechange", s)
            }
            )),
            t.video.textTracks.language) {
                const [n] = t.video.textTracks.language.split(/[-_]/)
                  , [r] = t.video.textTracks.language.split(/[-_]/);
                if (n !== r) {
                    const n = `${t.video.textTracks.language}.subtitles`
                      , {track: r} = Hd(n, t.video.textTracks);
                    if (r)
                        return void e.fire(dl, n)
                }
            }
            e.fire(hl)
        } else
            e.fire(hl)
    }
    function o(t) {
        const n = t.target
          , r = n.activeCues || []
          , i = [];
        let o;
        for (var s = 0, a = r.length; s < a; s++)
            "" !== r[s].text.replace(/^\s+|\s+$/gm, "") && (o = document.createElement("span"),
            o.appendChild(r[s].getCueAsHTML()),
            i.push({
                html: Bd(o.innerHTML),
                text: Xd(r[s].text)
            }));
        e.fire(El, n, i)
    }
    function s(n) {
        const r = n.target;
        ol(t.videoElement) && "showing" === r.mode && e.fire(yl, r)
    }
    e.on(vl, i),
    e.on(dl, (function(i) {
        if (n && n.id === i)
            return;
        let o = t.video.textTracks.getTrackById(i)
          , s = !0;
        o || ({track: o, exactMatch: s} = Hd(i, t.video.textTracks)),
        o !== n && setTimeout(( () => {
            t.video && t.video.textTracks.forEach((e => {
                e.mode = e === o ? r() : "disabled"
            }
            )),
            e.fire(yl, o, !s),
            n = o
        }
        ), 0)
    }
    )),
    e.on(hl, (function() {
        setTimeout(( () => {
            t.video && t.video.textTracks && t.video.textTracks.forEach((e => {
                e.mode = "disabled"
            }
            )),
            e.fire(El),
            n && (n = null,
            e.fire(yl, null))
        }
        ), 0)
    }
    )),
    e.on(Hi.TEXT_TRACKS_AVAILABLE, i),
    e.on([Ui.ENTER_PICTURE_IN_PICTURE, Ui.LEAVE_PICTURE_IN_PICTURE], (function() {
        !function(e) {
            n && n.mode !== e && (n.mode = e)
        }(r())
    }
    ))
}
const qd = ["main", "translation"];
function Gd(e, t) {
    return Array.from(e).map((e => g(g({}, e), {}, {
        enabled: e.id === t
    })))
}
function Kd(e) {
    return Array.from(e).find((e => e.enabled))
}
function Yd(e, t) {
    let n = "translation";
    return "1" === e.id ? n = "main" : e.label.includes("(Audio description)") ? n = "descriptions" : e.label.includes("(Commentary)") && (n = "commentary"),
    e.language === t.language && n === t.kind
}
function $d(e, t, n, r=[]) {
    let i, o, s, a, u, c;
    function l() {
        var t, n;
        const r = e.video.live_event
          , o = null == r ? void 0 : r.dvr;
        if (Xl(r) || function(e) {
            return (null == e ? void 0 : e.status) === jc
        }(r) || ql(r) && !Bl(r))
            return void (i.video = null);
        if (Wl(r) && i.video && !e.isNewVideo())
            return;
        const s = e.request.audio_tracks || []
          , a = null == (t = Kd(s)) ? void 0 : t.id
          , c = "sd-fallback" === (null == (n = i.video) || null == (n = n.drmHandler) ? void 0 : n.state)
          , l = Wl(r) ? function(e) {
            const t = []
              , n = vd(e);
            n && t.push(n);
            const r = function(e) {
                var t, n;
                const r = e.video.live_event
                  , i = e.request.files;
                if (Yl(i.dash))
                    return null;
                const o = i.dash.default_cdn
                  , s = i.dash.cdns[o].url || (null == (t = r.playback) ? void 0 : t.dash_noredirect)
                  , a = null != (n = e.request.flags) && n.live_dash ? 2 : 1;
                return {
                    id: `dash-${o}-${e.video.id}`,
                    src: s,
                    mime: Mi.dashMpd,
                    priority: a,
                    metadata: {
                        cdn: o,
                        origin: i.dash.cdns[o].origin,
                        quality: "sd"
                    }
                }
            }(e);
            return r && t.push(r),
            t
        }(e) : td(e, a, c)
          , f = yd(e);
        var _;
        if (i.video && !e.isNewVideo() && !u && (!o || Bl(r)))
            return null == (_ = i.video.drmHandler) || _.updateLAUrls(e.request.drm),
            void d(l, f);
        h({
            files: l,
            textTracks: f,
            audioTracks: s,
            switchingVideo: o,
            startTime: o && i.currentTime
        })
    }
    function d(e, t) {
        e.forEach((e => {
            const t = i.video.files.getFileById(e.id);
            t && t.src !== e.src && (t.src = e.src)
        }
        )),
        t.forEach((e => {
            const t = i.video.textTracks.getTrackById(e.id);
            t && t.src !== e.src && (t.src = e.src)
        }
        ))
    }
    function h({files: r, textTracks: o, audioTracks: u=[], switchingVideo: l=!1, startTime: d}) {
        var h, f, _, p, v, m;
        const g = e.video.live_event
          , E = n.getBoundingClientRect()
          , y = Wl(g) ? vd(e) : function(e) {
            const t = e.request.files;
            if (!Yl(t.hls)) {
                const e = t.hls.default_cdn
                  , n = t.hls.cdns[e]
                  , r = n.captions || n.url;
                return r ? {
                    src: r,
                    mime: Mi.hls,
                    metadata: {
                        cdn: e,
                        origin: n.origin,
                        quality: "sd"
                    }
                } : null
            }
            return null
        }(e);
        var T;
        c || (c = (null == (T = i.played) ? void 0 : T.length) > 0);
        const S = !i.paused || (null == (h = i._rebufferMonitor) ? void 0 : h._isBuffering);
        i._switchingVideo = l,
        i.video = {
            id: e.video.id,
            title: e.video.title,
            subtitle: `from ${e.video.owner.name}`,
            files: r,
            textTracks: o,
            audioTracks: u,
            chapters: on(e, "embed.chapters", []),
            duration: e.video.duration,
            externalDisplayFiles: {
                AirPlay: y
            },
            metadata: {
                playlistRefreshUrl: Gl(e, `/playlist/refresh/${y.metadata.codec}`),
                useHls: e.request.drm && se.browser.webKit,
                drm: e.request.drm,
                drmLaUrlParams: e.request.drm && {
                    atid: e.request.atid,
                    leadUUID: null == (f = e.user.lead) ? void 0 : f.id,
                    playbackRoute: null != (_ = e.request.flags) && _.ott ? "player_embed_ott" : "player_embed",
                    playerLocation: e.embed.on_site ? "onsite" : "embed",
                    dnt: null !== (p = null == (v = e.request.flags) ? void 0 : v.dnt) && void 0 !== p ? p : e.embed.dnt,
                    embedContext: e.embed.context,
                    referrer: e.request.referrer
                },
                p2pReady: e.video.ecdn && (null !== (m = s.p2pReady) && void 0 !== m ? m : a.p2pReady),
                percentShown: Mc.frustumSurfaceArea(e.video.spatial.fov, E.width, E.height)
            }
        },
        l ? i.checkRebuffer(c, S) : t.fire(vl),
        "number" == typeof d && (i.currentTime = d),
        i.updateBufferTarget()
    }
    return function() {
        var t, o, s, a, u, c;
        const l = window.Hls && r.some((e => "hls_js_live" === e.test && "variant" === e.group))
          , d = [Ru, $u, cc, Oo];
        l && d.splice(d.indexOf($u), 0, oc);
        const h = e.video.ecdn && !(null != (t = e.request.flags) && t.ecdn_delta_updates);
        i = new Pc(n,d,{
            externalDisplays: [$i],
            mediaSourceScanner: {
                droppedFrameSwitchPercent: Ed(e)
            },
            tests: e.request.ab_tests,
            fileCodecs: e.request.file_codecs,
            presentationDelay: e.video.presentation_delay,
            lowLatencyMode: null == (o = e.video.live_event) ? void 0 : o.low_latency,
            dvrEnabled: null == (s = e.video.live_event) ? void 0 : s.dvr,
            disableDeltaUpdates: h,
            getLiveEventStartTimeEpoch: () => function(e) {
                var t;
                return null != e && e.started_on ? new Date(e.started_on).getTime() / 1e3 : null == e || null == (t = e.ingest) ? void 0 : t.start_time
            }(e.video.live_event),
            sessionMetadata: {
                clipId: e.video.id,
                sessionId: e.request.session
            },
            disableMMS: !(null == (a = e.request.flags) || !a.disable_mms) || !se.iOS,
            enableCMCD: null == (u = e.request.flags) ? void 0 : u.cmcd,
            hlsJsDebugMode: null == (c = e.request.flags) ? void 0 : c.hls_js_debug
        })
    }(),
    Object.values(Ui).filter((e => ![Ui.TIME_UPDATE, Ui.PROGRESS, Ui.SUSPEND, Ui.ERROR].includes(e))).forEach((e => {
        i.on(e, ( (t="") => {
            bd.captureBreadcrumb(e, t, "video event")
        }
        ))
    }
    )),
    i.on(Hi.STREAMS_LOADED, (function(t) {
        t.video.forEach((t => {
            const n = function(e, t) {
                return t.find((t => ud(t.id) === String(e) || ud(t.id) === ud(e)))
            }(t.id, md(e, i));
            n ? (t.profile = n.profile,
            t.quality = n.quality,
            t.fps = n.fps) : (t.profile = null,
            t.quality = `${t.height}p`,
            t.fps = t.framerate)
        }
        ))
    }
    )),
    i.on(Hi.STREAM_CHANGE, (function({index: e, streams: n, metadata: r}) {
        const o = n[e];
        bd.captureBreadcrumb("Stream changed", o, "video"),
        i.updateBufferTarget(),
        t.fire(Hi.STREAM_CHANGE, o, e, n, r)
    }
    )),
    i.on(Hi.STREAM_TARGET_CHANGE, (function({index: e, streams: n}) {
        const r = n[e];
        i.updateBufferTarget(),
        t.fire(Hi.STREAM_TARGET_CHANGE, r, e, n)
    }
    )),
    i.on(Hi.DRM_KEY_SWITCH, (function() {
        var t;
        if (!e.request.drm.fallback_asset)
            return;
        const n = yd(e)
          , r = null == (t = Kd(i.video.audioTracks)) ? void 0 : t.id;
        d(nd(e, r), n)
    }
    )),
    function(e, t) {
        [Vi.ACTIVATED, Vi.AVAILABLE, Vi.DEACTIVATED, Vi.UNAVAILABLE, Bi.STREAM_OFFLINE, Bi.STREAM_ONLINE, Bi.BUFFER_GAP_JUMP, Bi.BUFFER_GAP_JUMP_PREVENT, Bi.STALL_JUMP, Bi.LATENCY_UPDATED, Wi.MEDIASESSION_PAUSE, Wi.MEDIASESSION_PLAY, Wi.MEDIASESSION_SEEK_BACKWARD, Wi.MEDIASESSION_SEEK_FORWARD, Wi.MEDIASESSION_SEEK_TO, Hi.AUDIO_TRACK_CHANGED, Hi.AV_DURATION_MISMATCH, Hi.BANDWIDTH, Hi.BUFFER_ENDED, Hi.BUFFER_OCCUPANCY, Hi.BUFFER_STARTED, Hi.CHAPTER_CUES_UPDATED, Hi.CUE_POINT, Hi.NO_SUPPORTED_CDM, Hi.CURRENT_FILE_CHANGE, Hi.DOWNLOAD_END, Hi.DOWNLOAD_TIMEOUT, Hi.DRM_AUTH_SUCCESS, Hi.DRM_CDM_CHANGE, Hi.DRM_KEY_SWITCH, Hi.DROPPED_FRAMES, Hi.MANIFEST_LOADED, Hi.MANIFEST_TIMEOUT, Hi.QUOTA_EXCEEDED_ERROR, Hi.SCANNER_CHANGE, Hi.STREAM_CHANGE_START, Hi.STREAM_BUFFER_END, Hi.STREAM_BUFFER_START, Hi.AVAILABLE_STREAMS_CHANGED, Hi.MEDIA_CAPABILITY_STREAMS_UNSUPPORTED, Hi.TEXT_TRACKS_AVAILABLE, Hi.DROPPED_FRAME_PERCENT_EXCEEDED, Hi.LOAD_SEGMENT_FAILED, Hi.SEGMENT_CUES_LOADED, Hi.HLS_JS_ERROR, Xi.CAMERA_UPDATE, Xi.CAMERA_CHANGE, Xi.MOTION_END, Xi.MOTION_START, Xi.SPATIAL_UNSUPPORTED, Xi.WEBVR_ENTER, Xi.WEBVR_EXIT, Xi.WEBVR_HARDWARE_AVAILABLE, Ui.DURATION_CHANGE, Ui.ERROR, Ui.LOAD_START, Ui.LOADED_DATA, Ui.LOADED_METADATA, Ui.PLAYING, Ui.RATE_CHANGE, Ui.RESIZE, Ui.STALLED, Ui.VOLUME_CHANGE, Ui.WAITING, Ui.ENTER_PICTURE_IN_PICTURE, Ui.LEAVE_PICTURE_IN_PICTURE, Ui.WEBKIT_BEGIN_FULLSCREEN, Ui.WEBKIT_END_FULLSCREEN].forEach((n => {
            e(n, ( (...e) => {
                t.apply(void 0, [n].concat(e))
            }
            ))
        }
        ))
    }(i.on, t.fire),
    t.fire(pl),
    new Wd(t,i),
    new wd(e,t,i),
    new Id(e,t,i),
    new jd(e,t,i),
    s = new Nd(e,t,i),
    o = new Ad(e,t,i),
    a = new Vd(e,t,i),
    t.on(_l, l),
    t.on(fl, (function(n) {
        var r, o;
        if (null == (r = e.embed) || null == (r = r.settings) || !r.audio_tracks)
            return;
        if (i.supportsVideoElementAudioTracks)
            return void i.enableAudioTrack(null == n ? void 0 : n.id);
        const s = function(e, t={}) {
            if (null == e || !e.length)
                return [];
            const n = t.language
              , r = t.kind;
            let i = null == t ? void 0 : t.id;
            if (i)
                return Gd(e, i);
            if (r && n) {
                const t = e.find((e => e.language === n && e.kind === r));
                if (i = null == t ? void 0 : t.id,
                i)
                    return Gd(e, i)
            }
            if (n) {
                const t = e.find((e => e.language === n && qd.includes(e.kind)));
                if (i = null == t ? void 0 : t.id,
                i)
                    return Gd(e, i)
            }
            const o = e.find((e => "main" === e.kind));
            return i = null == o ? void 0 : o.id,
            Gd(e, i)
        }(e.request.audio_tracks, n)
          , a = Kd(s)
          , u = "sd-fallback" === (null == (o = i.video) || null == (o = o.drmHandler) ? void 0 : o.state);
        h({
            files: td(e, null == a ? void 0 : a.id, u),
            textTracks: i.video.textTracks,
            audioTracks: s,
            switchingVideo: !0,
            startTime: i.currentTime
        }),
        t.fire(Hi.AUDIO_TRACK_CHANGED)
    }
    )),
    t.on(Ui.LOADED_DATA, (function() {
        var t, n;
        if (i.supportsVideoElementAudioTracks && null != e && null != (t = e.request) && null != (t = t.audio_tracks) && t.length && null != (n = i.videoElementAudioTracks) && n.length) {
            const t = Kd(e.request.audio_tracks || [])
              , n = function(e, t) {
                for (let n = 0; n < e.length; n++) {
                    const r = e[n];
                    if (Yd(r, t))
                        return r
                }
                return null
            }(i.videoElementAudioTracks, t);
            n && i.enableAudioTrack(n.id)
        }
    }
    )),
    se.browser.safari && window.addEventListener("pageshow", (e => {
        e.persisted && (u = !0,
        l())
    }
    )),
    D({
        telecine: i
    }, o)
}
function zd(e, t, n) {
    this.constructorName = "BackboneError",
    this.message = e,
    this.name = t,
    this.source = n
}
zd.prototype = new Error;
var Qd = {
    embed: {},
    request: {
        cookie: {},
        files: {},
        flags: {},
        urls: {},
        text_tracks: [],
        file_codecs: {}
    },
    video: {
        owner: {},
        thumbnail_url: "",
        version: {}
    },
    user: {}
};
function Jd(e, t, n=[]) {
    let r;
    const i = new Pn;
    let o, s, a = null, u = new zl(t,Qd);
    function c(e, t) {
        return i.fire(_l, e, t),
        e
    }
    const l = {
        play: () => o.play(),
        pause: () => o.pause(),
        get currentTime() {
            return s.currentTime > .1 ? il(s.currentTime) : 0
        },
        set currentTime(e) {
            if (e = parseFloat(e),
            isNaN(e) || e < 0)
                throw new zd("Seconds must be a positive number less than the duration of the video.","RangeError","setCurrentTime");
            i.fire(ul, e)
        },
        get liveEdgeTime() {
            return s.liveEdgeTime
        },
        get atLiveEdge() {
            return s.atLiveEdge
        },
        get liveTailTime() {
            return s.liveTailTime
        },
        get atLiveTail() {
            return s.atLiveTail
        },
        get duration() {
            return il(u.video.duration)
        },
        get enabledTextTrack() {
            return a
        },
        loadVideo(e) {
            const t = di(u);
            return u.reset(e),
            u = c(u, t),
            this
        },
        reactivate() {
            var e;
            return null != (e = s) && e.reactivate && s.reactivate(),
            this
        },
        unload() {
            return i.fire(cl),
            this
        },
        destroy() {
            return i.fire(ll),
            this
        },
        on(e, t) {
            return i.on(e, t),
            this
        },
        once(e, t) {
            return i.once(e, t),
            this
        },
        off(e, t) {
            return i.off(e, t),
            this
        },
        get events() {
            return i
        },
        hasTextTrack(e) {
            let t, n, r = this.textTracks;
            if (rl(e))
                n = r.getTrackById(e);
            else {
                let n = e.split(".")[0];
                t = r.some((e => e.language.toLowerCase() === n.toLowerCase()))
            }
            return !(!n && !t)
        },
        enableTextTrack(e, t=null) {
            let n, r, o = this.textTracks;
            if (rl(e))
                a = o.getTrackById(e);
            else {
                if ([n,r=t] = e.split("."),
                !this.hasTextTrack(e))
                    throw new zd(`There are no tracks for “${n.toUpperCase()}”.`,"InvalidTrackLanguageError","enableTextTrack");
                a = Hd(r ? `${n}.${r}` : n, o).track
            }
            if (!a || r && a.kind !== r)
                throw new zd(`There are no ${r} tracks for “${n.toUpperCase()}”.`,"InvalidTrackError","enableTextTrack");
            s.setCaptionsShouldDisplay(!0),
            i.fire(dl, a.id)
        },
        disableTextTrack() {
            a = null,
            s.setCaptionsShouldDisplay(!1),
            i.fire(hl)
        },
        enableAudioTrack(e) {
            i.fire(fl, e)
        },
        get qualities() {
            return function(e) {
                var t;
                const n = e.representations.map((t => {
                    const n = ed(t);
                    return {
                        id: n,
                        label: gd(t),
                        active: e.quality === n
                    }
                }
                ))
                  , r = null == (t = e.video) ? void 0 : t.currentFile.mime;
                return [Mi.dash, Mi.dashMpd, Mi.hlsLive, Mi.hls].includes(r) && n.unshift({
                    id: "auto",
                    label: "Auto",
                    active: !e.quality || "auto" === e.quality
                }),
                n
            }(this)
        },
        get quality() {
            return o.quality
        },
        set quality(e) {
            o.quality = e
        },
        get playbackRate() {
            return s ? s.playbackRate : 1
        },
        set playbackRate(e) {
            s.playbackRate = e,
            s.defaultPlaybackRate = e
        },
        get textTracks() {
            return s.video ? s.video.textTracks : []
        },
        get representations() {
            return md(u, s)
        },
        get volume() {
            return s ? s.volume : il(u.request.cookie.volume)
        },
        set volume(e) {
            if (e = parseFloat(e),
            isNaN(e) || e < 0 || e > 1)
                throw new zd("Volume should be a number between 0 and 1.","RangeError","setVolume");
            s.volume = e
        },
        get videoId() {
            return u.video.id
        },
        get videoWidth() {
            return s.videoWidth || u.video.width
        },
        get videoHeight() {
            return s.videoHeight || u.video.height
        },
        get readyState() {
            return s.videoElement.readyState
        },
        get telecine() {
            return s
        },
        get audioTracks() {
            var e;
            return (null == (e = s) || null == (e = e.video) ? void 0 : e.audioTracks) || []
        },
        get enabledAudioTrack() {
            var e;
            return null == (e = s) || null == (e = e.video) ? void 0 : e.enabledAudioTrack
        },
        requestCompleteLiveSubtitles() {
            i.fire(Al)
        },
        get hasAudio() {
            var e, t;
            return !(null == (e = s) || null == (e = e.video) || null == (e = e.audioTracks) || !e.length) || !(null == (t = s.manifest) || null == (t = t.audio) || !t.length)
        }
    };
    return u = c(u),
    o = new $d(u,i,e,n),
    s = o.telecine,
    r = Object.create(s),
    D(r, l)
}
function Zd(e) {
    return "string" == typeof e || !at(e) && Et(e) && "[object String]" == gt(e)
}
function eh(e) {
    return Math.round(parseInt(e, 16) / 255 * 100) / 100
}
function th(...e) {
    if (1 === e.length && e[0]instanceof th) {
        var t = e[0];
        return this.red = t.red,
        this.green = t.green,
        this.blue = t.blue,
        this.alpha = t.alpha,
        this.hue = t.hue,
        this.saturation = t.saturation,
        this.lightness = t.lightness,
        this
    }
    if (1 === e.length) {
        if ("string" == typeof e[0] && e[0].indexOf("rgb") >= 0)
            return this.rgba = function(e) {
                var t = /rgba?\((\d{1,3}),\s*(\d{1,3}),\s*(\d{1,3})(,\s*([\d.]+))?\)/.exec(e);
                if (!t)
                    throw new Error("Invalid rgb value");
                return {
                    red: parseInt(t[1], 10),
                    green: parseInt(t[2], 10),
                    blue: parseInt(t[3], 10),
                    alpha: parseFloat(t[5]) || 1
                }
            }(e[0]),
            this;
        if (!function(e) {
            return "string" == typeof (e = e.replace("#", "")) && [3, 4, 6, 8].includes(e.length) && !isNaN(parseInt(e, 16))
        }(`${e[0]}`))
            throw new Error("Invalid hex value");
        const {hex: t, alpha: n} = function(e) {
            let t = 1;
            return 4 === (e = e.replace("#", "")).length && (t = eh(e.slice(3) + e.slice(3)),
            e = e.slice(0, 3)),
            8 === e.length && (t = eh(e.slice(6, 8)),
            e = e.slice(0, 6)),
            {
                hex: e,
                alpha: t
            }
        }(`${e[0]}`);
        return this.hex = t,
        this.alpha = n,
        this
    }
    if (3 === e.length || 4 === e.length) {
        for (var n = 0; n < 3; n++)
            if (isNaN(parseInt(e[n], 10)) || parseInt(e[n], 10) < 0 || parseInt(e[n], 10) > 255)
                throw new Error("Invalid rgb value");
        if (e[3] && parseFloat(e[3]) < 0 || parseFloat(e[3]) > 1)
            throw new Error("Invalid alpha value");
        return this.rgba = {
            red: e[0],
            green: e[1],
            blue: e[2],
            alpha: parseFloat(e[3]) || 1
        },
        this
    }
    throw new Error("Invalid color")
}
function nh() {
    let e = 0
      , t = null
      , n = 0
      , r = !1;
    function i() {
        return e / 1e3
    }
    return {
        trackBufferStart: function(e, i) {
            t = ve(),
            n++,
            r = !0,
            e(i)
        },
        trackBufferEnd: function(n, i={}) {
            if (!r)
                return;
            const o = Ee(t);
            e += o,
            i.buffer_duration = o / 1e3,
            r = !1,
            n(i)
        },
        trackVideoExit: function(n) {
            r && !n && (e += Ee(t))
        },
        resetLastBufferTime: function() {
            t = null
        },
        getBufferRatio: function(e) {
            const t = i() / e * 100;
            return isNaN(t) ? 0 : Math.round(100 * t) / 100
        },
        getBufferCount: function() {
            return n
        },
        getTotalBufferDuration: i,
        isVideoBuffering: function() {
            return r
        }
    }
}
th.prototype = {
    get complement() {
        var e = this.clone();
        return e.rgb = {
            red: 255 - this.red,
            green: 255 - this.green,
            blue: 255 - this.blue
        },
        e
    },
    get hex() {
        return th.rgbToHex(this.red, this.green, this.blue)
    },
    get hexWithAlpha() {
        const e = ("0" + Math.round(255 * this.alpha).toString(16)).slice(-2);
        return th.rgbToHex(this.red, this.green, this.blue) + e
    },
    set hex(e) {
        return this.rgba = th.hexToRgb(e),
        this
    },
    get hsl() {
        return "hsl(" + this.hue + "," + this.saturation + "%," + Math.round(this.lightness) + "%)"
    },
    set hsl(e) {
        this.hue = e.hue,
        this.saturation = e.saturation,
        this.lightness = e.lightness;
        var t = th.hslToRgb(e.hue, e.saturation, e.lightness);
        return this.red = t.red,
        this.green = t.green,
        this.blue = t.blue,
        this.alpha = t.alpha,
        this
    },
    get luminance() {
        function e(e) {
            return e <= .03928 ? e / 12.92 : Math.pow((e + .055) / 1.055, 2.4)
        }
        return .2126 * e(this.red / 255) + .7152 * e(this.green / 255) + .0722 * e(this.blue / 255)
    },
    get rgb() {
        return "rgb(" + this.red + "," + this.green + "," + this.blue + ")"
    },
    set rgb(e) {
        return this.rgba = e,
        this
    },
    get rgba() {
        return "rgba(" + this.red + "," + this.green + "," + this.blue + "," + this.alpha + ")"
    },
    set rgba(e) {
        this.red = e.red,
        this.green = e.green,
        this.blue = e.blue,
        this.alpha = e.alpha || 1;
        var t = th.rgbToHsl(e.red, e.green, e.blue);
        return this.hue = t.hue,
        this.saturation = t.saturation,
        this.lightness = t.lightness,
        this
    },
    get yiq() {
        return (299 * this.red + 587 * this.green + 114 * this.blue) / 1e3
    },
    clone: function() {
        return new th(this)
    },
    lighten: function(e, t, n) {
        if (this.hsl = {
            hue: this.hue,
            saturation: this.saturation,
            lightness: this.lightness + e
        },
        t && n)
            for (var r = n.contrast(this).ratio; r < t && (this.lighten(5),
            r = n.contrast(this).ratio,
            !(this.lightness >= 100)); )
                ;
        return this
    },
    darken: function(e, t, n) {
        if (this.hsl = {
            hue: this.hue,
            saturation: this.saturation,
            lightness: this.lightness - e
        },
        t && n)
            for (var r = n.contrast(this).ratio; r < t && (this.darken(5),
            r = n.contrast(this).ratio,
            !(this.lightness <= 0)); )
                ;
        return this
    },
    overlayOn: function(e) {
        if (this.alpha >= 1)
            return this;
        var t = this.clone();
        return t.rgba = {
            red: t.red * this.alpha + e.red * e.alpha * (1 - this.alpha),
            green: t.green * this.alpha + e.green * e.alpha * (1 - this.alpha),
            blue: t.blue * this.alpha + e.blue * e.alpha * (1 - this.alpha),
            alpha: t.alpha + e.alpha * (1 - this.alpha)
        },
        t
    },
    contrast: function(e) {
        var t = this.alpha;
        if (t >= 1) {
            e.alpha < 1 && (e = e.overlayOn(this));
            var n = this.luminance + .05
              , r = e.luminance + .05
              , i = n / r;
            return r > n && (i = 1 / i),
            {
                ratio: i = Math.round(10 * i) / 10,
                error: 0,
                min: i,
                max: i
            }
        }
        var o = this.overlayOn(th.white).contrast(e).ratio
          , s = this.overlayOn(th.black).contrast(e).ratio
          , a = Math.max(o, s)
          , u = {
            red: Math.min(Math.max(0, (e.red - this.red * t) / (1 - t)), 255),
            green: Math.min(Math.max(0, (e.green - this.green * t) / (1 - t)), 255),
            blue: Math.min(Math.max(0, (e.blue - this.blue * t) / (1 - t)), 255)
        }
          , c = this.clone();
        c.rgb = u;
        var l = this.overlayOn(c).contrast(e).ratio;
        return {
            ratio: Math.round((l + a) / 2 * 10) / 10,
            error: Math.round((a - l) / 2 * 10) / 10,
            min: l,
            max: a,
            closest: c,
            farthest: s === a ? th.white : th.black
        }
    },
    wcagAACompliant: function(e) {
        return this.contrast(e).ratio >= 4.5
    },
    wcagAAACompliant: function(e) {
        return this.contrast(e).ratio >= 7
    },
    yiqContrastColor: function() {
        return this.yiq >= 120 ? new th(0,0,0) : new th(255,255,255)
    }
},
th.hexToRgb = function(e) {
    var t;
    return 3 === (e = String(e)).length || 4 === e.length ? (t = /^#?([A-Fa-f0-9])([A-Fa-f0-9])([A-Fa-f0-9])$/i.exec(e)) && (t[1] += t[1],
    t[2] += t[2],
    t[3] += t[3]) : t = /^#?([A-Fa-f0-9]{2})([A-Fa-f0-9]{2})([A-Fa-f0-9]{2})$/i.exec(e),
    t ? {
        red: parseInt(t[1], 16),
        green: parseInt(t[2], 16),
        blue: parseInt(t[3], 16),
        alpha: 1
    } : null
}
,
th.rgbToHex = function(e, t, n) {
    return "#" + ((1 << 24) + (Math.round(e) << 16) + (Math.round(t) << 8) + Math.round(n)).toString(16).slice(1)
}
,
th.rgbToHsl = function(e, t, n) {
    e /= 255,
    t /= 255,
    n /= 255;
    var r, i = Math.max(e, t, n), o = Math.min(e, t, n), s = (i + o) / 2, a = s;
    if (i === o)
        return {
            hue: 0,
            saturation: 0,
            lightness: 100 * a
        };
    var u = i - o;
    return r = a > .5 ? u / (2 - i - o) : u / (i + o),
    i === e ? s = (t - n) / u + (t < n ? 6 : 0) : i === t ? s = (n - e) / u + 2 : i === n && (s = (e - t) / u + 4),
    s /= 6,
    {
        hue: Math.round(360 * s),
        saturation: Math.round(100 * r),
        lightness: Math.round(100 * a)
    }
}
,
th.hslToRgb = function(e, t, n) {
    function r(e, t, n) {
        return n < 0 && (n += 1),
        n > 1 && (n -= 1),
        6 * n < 1 ? e + 6 * (t - e) * n : 2 * n < 1 ? t : 3 * n < 2 ? e + 6 * (2 / 3 - n) * (t - e) : e
    }
    if (e /= 360,
    n /= 100,
    0 == (t /= 100))
        return {
            red: Math.floor(255 * n),
            green: Math.floor(255 * n),
            blue: Math.floor(255 * n)
        };
    var i = n < .5 ? n * (1 + t) : n + t - t * n
      , o = 2 * n - i;
    return {
        red: Math.floor(255 * r(o, i, e + 1 / 3)),
        green: Math.floor(255 * r(o, i, e)),
        blue: Math.floor(255 * r(o, i, e - 1 / 3))
    }
}
,
th.hslToHex = function(e, t, n) {
    var r = th.hslToRgb(e, t, n);
    return th.rgbToHex(r.red, r.green, r.blue)
}
,
th.white = new th("fff"),
th.black = new th("000");
const rh = {
    VIDEO_BUFFER_END: "video-buffer-end",
    VIDEO_BUFFER_START: "video-buffer-start",
    VIDEO_ENDED: "video-ended",
    VIDEO_EXIT: "video-exit",
    VIDEO_LOAD_FAILURE: "video-load-failure",
    VIDEO_MINUTE_WATCHED: "video-minute-watched",
    VIDEO_PAUSED: "video-paused",
    VIDEO_PLAYED: "video-played",
    VIDEO_PLAYBACK_ERROR: "video-playback-error",
    VIDEO_READY: "video-ready",
    VIDEO_START_ATTEMPT: "video-start-attempt",
    VIDEO_START_FAILURE: "video-start-failure",
    VIDEO_START_TIME: "video-start-time",
    VIDEO_SEEK: "video-seek",
    VIDEO_SEEKED: "video-seeked",
    CHUNK_DOWNLOADED: "chunk-downloaded"
};
function ih(e) {
    function t(e, t, n=!0, r="POST") {
        return new Promise(( (i, o) => {
            "POST" === r && navigator.sendBeacon ? i({
                status: navigator.sendBeacon(e, t)
            }) : Qe({
                url: e,
                body: t,
                method: r,
                async: n,
                headers: {
                    "Content-Type": "text/plain; charset=UTF-8"
                }
            }).then((e => {
                i({
                    response: e,
                    status: e.status
                })
            }
            )).catch(o)
        }
        ))
    }
    return {
        log: function(n, r=!0, i=!0) {
            i && (n.event_time = n.event_time || ve());
            const o = [n];
            return t(e, JSON.stringify(o), r)
        },
        logRequestPromiseWithUrl: t
    }
}
const oh = "playing";
function sh(e, t=3) {
    if (e = parseFloat(e),
    isNaN(e))
        return 0;
    var n = Math.pow(10, t);
    return Math.round(e * n) / n
}
function ah(e, t) {
    let n, r, i, o, s, a, u, c, l, d, h, f, _, p, v = 0;
    function m() {
        n = 0,
        r = 0,
        i = 0,
        o = 0,
        s = 0,
        a = null,
        u = 0,
        c = !1,
        l = !1,
        d = null,
        h = !1,
        f = function(e) {
            let t = 0
              , n = 0
              , r = 0
              , i = 0
              , o = !1
              , s = -1
              , a = null
              , u = null
              , c = null
              , l = {
                satisfied: 0,
                tolerable: 0,
                frustrated: 0
            }
              , d = null;
            function h() {
                const t = e.getBoundingClientRect()
                  , n = e.videoWidth
                  , r = e.videoHeight;
                if (0 === n && 0 === r)
                    return;
                const i = "satisfied";
                let o = i;
                if (t.width > n && t.height > r && (n / t.width < .4 ? o = i : n / t.width < 1 ? o = "tolerable" : n / t.width > 1 && (o = "frustrated")),
                u) {
                    const e = Ee(u);
                    l[c] += e
                }
                c = o,
                u = ve()
            }
            function f() {
                return o ? 0 : 1
            }
            function _() {
                return -1 === s ? null : s > 8e3 || -1 === s ? 0 : s > 2e3 ? .5 : 1
            }
            function p() {
                return d ? (i = r / Ee(d),
                t >= 4 || i >= .12 ? 0 : t < 4 && 0 !== t ? i < .12 ? .5 : 0 : 1) : null
            }
            function v() {
                if (-1 === s)
                    return null;
                h();
                const e = Object.keys(l).reduce(( (e, t) => l[e] > l[t] ? e : t));
                switch (e) {
                case "satisfied":
                    return 1;
                case "tolerable":
                    return .5;
                case "frustrated":
                    return 0
                }
                return null
            }
            return e.addEventListener(oh, ( () => {
                -1 === s && (a = ve())
            }
            )),
            e.addEventListener("progress", ( () => {
                -1 === s && (d = ve(),
                s = Ee(a)),
                h()
            }
            )),
            {
                startupTimeScore: _,
                rebufferScore: p,
                failureScore: f,
                videoQualityScore: v,
                overallScore: function() {
                    return Math.min(f(), _(), p(), v())
                },
                trackBufferStart: function() {
                    -1 !== s && (t++,
                    n = ve())
                },
                trackBufferEnd: function() {
                    -1 !== s && (r += Ee(n))
                },
                onError: function(e) {
                    e.final && (o = !0)
                }
            }
        }(e),
        _ = nh(),
        p = {
            bufferTracker: _,
            videoBufferCheck: () => {
                setInterval(( () => {
                    let t = e.currentTime;
                    l && !h && !e.paused && !p.bufferTracker.isVideoBuffering() && t < s + .125 && p.bufferTracker.trackBufferStart(E),
                    l && !e.paused && p.bufferTracker.isVideoBuffering() && t > s + .125 && (p.bufferTracker.trackBufferEnd(y),
                    p.bufferTracker.resetLastBufferTime()),
                    s = t
                }
                ), 250)
            }
            ,
            addEventData: e => null,
            playbackSessionTimer: () => {
                let t = ve();
                setInterval(( () => {
                    (!e.paused && c || h || p.bufferTracker.isVideoBuffering()) && (u += Ee(t) / 1e3),
                    t = ve()
                }
                ), 500)
            }
            ,
            customMinuteTracker: {
                shouldCount: () => !1,
                onCount: () => {}
            }
        }
    }
    function g(e, n={}) {
        0 === v && (n = Object.assign(n, p.addEventData(e)),
        t(e, n))
    }
    function E(e={}) {
        f.trackBufferStart(),
        g(rh.VIDEO_BUFFER_START, e)
    }
    function y(e={}) {
        f.trackBufferEnd(),
        g(rh.VIDEO_BUFFER_END, e)
    }
    return m(),
    g(rh.VIDEO_READY),
    function() {
        let t = Math.ceil(59 * Math.random());
        setInterval(( () => {
            var s, a, u;
            function l(e, n) {
                return 0 === e ? n === t : n >= 60
            }
            !e.paused && c && (n++,
            null != (s = p.customMinuteTracker) && null != s.shouldCount && s.shouldCount() && r++,
            l(i, n) && (n = 0,
            i++,
            g(rh.VIDEO_MINUTE_WATCHED)),
            l(o, r) && null != (a = p.customMinuteTracker) && null != a.shouldCount && a.shouldCount() && (r = 0,
            o++,
            null == (u = p.customMinuteTracker) || null == u.onCount || u.onCount(o)))
        }
        ), 1e3)
    }(),
    window.addEventListener("pagehide", (t => {
        p.bufferTracker.trackVideoExit(e.paused);
        const n = {
            startup: f.startupTimeScore(),
            rebuffer: f.rebufferScore(),
            failure: f.failureScore(),
            quality: f.videoQualityScore(),
            overall: f.overallScore()
        };
        d && g(rh.VIDEO_EXIT, {
            vxs: n
        })
    }
    ), !1),
    e.addEventListener(oh, ( () => {
        c = !0,
        h || l && g(rh.VIDEO_PLAYED)
    }
    )),
    e.addEventListener("timeupdate", ( () => {
        if (l)
            return;
        let e = {
            startup_duration: d ? sh(Ee(d) / 1e3, 2) : null
        };
        g(rh.VIDEO_START_TIME, e),
        l = !0
    }
    )),
    e.addEventListener("pause", ( () => {
        c = !1,
        g(rh.VIDEO_PAUSED)
    }
    )),
    e.addEventListener("seeking", ( () => {
        h || (a = ve(),
        h = !0,
        c = !1,
        g(rh.VIDEO_SEEK))
    }
    )),
    e.addEventListener("seeked", ( () => {
        h = !1,
        e.paused || (c = !0),
        g(rh.VIDEO_SEEKED, {
            seek_duration: Ee(a) / 1e3
        }),
        a = null
    }
    )),
    e.addEventListener("ended", ( () => {
        g(rh.VIDEO_ENDED)
    }
    )),
    e.addEventListener("waiting", ( () => {
        c = !1
    }
    )),
    e.addEventListener("canplay", ( () => {
        h || p.bufferTracker.isVideoBuffering() && !c && (p.bufferTracker.trackBufferEnd(y),
        p.bufferTracker.resetLastBufferTime())
    }
    )),
    {
        globalProperties: function() {
            return {
                autoplay: e.autoplay,
                buffer_count: p.bufferTracker.getBufferCount(),
                total_buffer_duration: p.bufferTracker.getTotalBufferDuration(),
                buffer_ratio: p.bufferTracker.getBufferRatio(u),
                client_time: ve(),
                is_buffering: p.bufferTracker.isVideoBuffering(),
                looping: e.loop,
                minutes_watched: i,
                muted: e.muted,
                network_state: e.networkState,
                playback_rate: e.playbackRate,
                player_width: e.getBoundingClientRect().width,
                player_height: e.getBoundingClientRect().height,
                session_playback_duration: sh(u, 2),
                video_time: e.currentTime,
                video_height: e.videoHeight,
                video_width: e.videoWidth,
                volume: sh(e.volume, 2)
            }
        },
        logStartRequest: function() {
            d = ve(),
            g(rh.VIDEO_START_ATTEMPT)
        },
        customizeHooks: function(e) {
            p = Object.assign(p, e)
        },
        initHooks: function() {
            p.videoBufferCheck(),
            p.playbackSessionTimer()
        },
        logBufferStart: E,
        logBufferEnd: y,
        setDisplayContext: function(e) {
            v = e
        },
        handleExternalError: function(e, t) {
            c = !1,
            f.onError(t),
            g(l ? rh.VIDEO_PLAYBACK_ERROR : l ? rh.VIDEO_START_FAILURE : rh.VIDEO_LOAD_FAILURE, e)
        },
        reset: m
    }
}
var uh = function() {
    return lt.Date.now()
}
  , ch = Math.max
  , lh = Math.min;
function dh(e, t, n) {
    var r, i, o, s, a, u, c = 0, l = !1, d = !1, h = !0;
    if ("function" != typeof e)
        throw new TypeError("Expected a function");
    function f(t) {
        var n = r
          , o = i;
        return r = i = void 0,
        c = t,
        s = e.apply(o, n)
    }
    function _(e) {
        var n = e - u;
        return void 0 === u || n >= t || n < 0 || d && e - c >= o
    }
    function p() {
        var e = uh();
        if (_(e))
            return v(e);
        a = setTimeout(p, function(e) {
            var n = t - (e - u);
            return d ? lh(n, o - (e - c)) : n
        }(e))
    }
    function v(e) {
        return a = void 0,
        h && r ? f(e) : (r = i = void 0,
        s)
    }
    function m() {
        var e = uh()
          , n = _(e);
        if (r = arguments,
        i = this,
        u = e,
        n) {
            if (void 0 === a)
                return function(e) {
                    return c = e,
                    a = setTimeout(p, t),
                    l ? f(e) : s
                }(u);
            if (d)
                return clearTimeout(a),
                a = setTimeout(p, t),
                f(u)
        }
        return void 0 === a && (a = setTimeout(p, t)),
        s
    }
    return t = Jc(t) || 0,
    bt(n) && (l = !!n.leading,
    o = (d = "maxWait"in n) ? ch(Jc(n.maxWait) || 0, t) : o,
    h = "trailing"in n ? !!n.trailing : h),
    m.cancel = function() {
        void 0 !== a && clearTimeout(a),
        c = 0,
        r = u = i = a = void 0
    }
    ,
    m.flush = function() {
        return void 0 === a ? s : v(uh())
    }
    ,
    m
}
function hh(e, t, n) {
    var r = !0
      , i = !0;
    if ("function" != typeof e)
        throw new TypeError("Expected a function");
    return bt(n) && (r = "leading"in n ? !!n.leading : r,
    i = "trailing"in n ? !!n.trailing : i),
    dh(e, t, {
        leading: r,
        maxWait: t,
        trailing: i
    })
}
var fh, _h = 0, ph = 0, vh = {}, mh = {};
function gh(e, t, n) {
    return "_root" == t ? n : e !== n ? function(e) {
        return fh || (fh = e.matches ? e.matches : e.webkitMatchesSelector ? e.webkitMatchesSelector : e.mozMatchesSelector ? e.mozMatchesSelector : e.msMatchesSelector ? e.msMatchesSelector : e.oMatchesSelector ? e.oMatchesSelector : Sh.matchesSelector)
    }(e).call(e, t) ? e : e.parentNode ? (_h++,
    gh(e.parentNode, t, n)) : void 0 : void 0
}
function Eh(e, t, n, r) {
    vh[e.id] || (vh[e.id] = {}),
    vh[e.id][t] || (vh[e.id][t] = {}),
    vh[e.id][t][n] || (vh[e.id][t][n] = []),
    vh[e.id][t][n].push(r)
}
function yh(e, t, n, r) {
    if (vh[e.id])
        if (t)
            if (r || n)
                if (r) {
                    if (vh[e.id][t][n])
                        for (var i = 0; i < vh[e.id][t][n].length; i++)
                            if (vh[e.id][t][n][i] === r) {
                                vh[e.id][t][n].splice(i, 1);
                                break
                            }
                } else
                    delete vh[e.id][t][n];
            else
                vh[e.id][t] = {};
        else
            for (var o in vh[e.id])
                vh[e.id].hasOwnProperty(o) && (vh[e.id][o] = {})
}
function Th(e, t, n, r) {
    if (this.element) {
        e instanceof Array || (e = [e]),
        n || "function" != typeof t || (n = t,
        t = "_root");
        var i, o = this.id;
        for (i = 0; i < e.length; i++)
            r ? yh(this, e[i], t, n) : (vh[o] && vh[o][e[i]] || Sh.addEvent(this, e[i], s(e[i])),
            Eh(this, e[i], t, n));
        return this
    }
    function s(e) {
        return function(t) {
            !function(e, t, n) {
                if (vh[e][n]) {
                    var r, i, o = t.target || t.srcElement, s = {}, a = 0, u = 0;
                    for (r in _h = 0,
                    vh[e][n])
                        vh[e][n].hasOwnProperty(r) && (i = gh(o, r, mh[e].element)) && Sh.matchesEvent(n, mh[e].element, i, "_root" == r, t) && (_h++,
                        vh[e][n][r].match = i,
                        s[_h] = vh[e][n][r]);
                    for (t.stopPropagation = function() {
                        t.cancelBubble = !0
                    }
                    ,
                    a = 0; a <= _h; a++)
                        if (s[a])
                            for (u = 0; u < s[a].length; u++) {
                                if (!1 === s[a][u].call(s[a].match, t))
                                    return void Sh.cancel(t);
                                if (t.cancelBubble)
                                    return
                            }
                }
            }(o, t, e)
        }
    }
}
function Sh(e, t) {
    if (!(this instanceof Sh)) {
        for (var n in mh)
            if (mh[n].element === e)
                return mh[n];
        return ph++,
        mh[ph] = new Sh(e,ph),
        mh[ph]
    }
    this.element = e,
    this.id = t
}
Sh.prototype.on = function(e, t, n) {
    return Th.call(this, e, t, n)
}
,
Sh.prototype.off = function(e, t, n) {
    return Th.call(this, e, t, n, !0)
}
,
Sh.matchesSelector = function() {}
,
Sh.cancel = function(e) {
    e.preventDefault(),
    e.stopPropagation()
}
,
Sh.addEvent = function(e, t, n) {
    var r = "blur" == t || "focus" == t
      , i = se.passiveEvents ? {
        capture: r,
        passive: !1
    } : r;
    e.element.addEventListener(t, n, i)
}
,
Sh.matchesEvent = function() {
    return !0
}
;
const bh = Sh.addEvent
  , Ah = void 0 === window.PointerEvent && void 0 !== window.MSPointerEvent
  , wh = {
    pointerdown: "MSPointerDown",
    pointerup: "MSPointerUp",
    pointercancel: "MSPointerCancel",
    pointermove: "MSPointerMove",
    pointerenter: "MSPointerEnter",
    pointerleave: "MSPointerLeave",
    pointerover: "MSPointerOver",
    pointerout: "MSPointerOut"
}
  , Ih = "onmspointerenter"in document
  , kh = "onmspointerleave"in document;
Sh.addEvent = function(e, t, n) {
    Ah && wh[t] && (t = wh[t]),
    "transitionend" === t && (bh(e, "webkitTransitionEnd", n),
    bh(e, "otransitionend", n)),
    "mouseenter" === t && (t = "mouseover"),
    "mouseleave" === t && (t = "mouseout"),
    "MSPointerEnter" !== t || Ih || (t = "MSPointerOver"),
    "MSPointerLeave" !== t || kh || (t = "MSPointerOut"),
    bh(e, t, n)
}
,
Sh.matchesEvent = function(e, t, n, r, i) {
    return !("mouseenter" === e || "mouseleave" === e || !Ih && "MSPointerEnter" === e || !kh && "MSPointerLeave" === e) || function(e, t, n, r) {
        return !r.relatedTarget || (!n || e === t) && t !== r.relatedTarget && !t.contains(r.relatedTarget)
    }(t, n, r, i)
}
;
const Rh = {
    SETUP_DONE: "SETUP_DONE",
    NOT_SETUP: "NOT_SETUP"
};
let Ph = function() {
    function e() {
        this.version = "1.2.36",
        this.remotePlayer = null,
        this.remotePlayerController = null,
        this.CastContextEventType = null,
        this.RemotePlayerEventType = null,
        this.CastState = Rh,
        this.SessionState = null,
        this.PlayerState = null,
        this.currentLoadRequestId = null,
        this.currentLoadingMediaPromise = null
    }
    var t = e.prototype;
    return t.init = function({receiverApplicationId: e="", resumeSavedSession: t=!0, language: n=null, autoJoinPolicy: r="TAB_AND_ORIGIN_SCOPED"}={}) {
        if (!this.isGCastApiAvailable)
            throw new Error("CAF is not available. Call setup() first.");
        if ("string" != typeof e || "" === e.trim())
            throw new Error("Parameter 'receiverApplicationId' must be valid.");
        switch (r) {
        case chrome.cast.AutoJoinPolicy.TAB_AND_ORIGIN_SCOPED:
        case chrome.cast.AutoJoinPolicy.ORIGIN_SCOPED:
        case chrome.cast.AutoJoinPolicy.PAGE_SCOPED:
            break;
        default:
            r = chrome.cast.AutoJoinPolicy.TAB_AND_ORIGIN_SCOPED
        }
        return this.CastContextEventType = cast.framework.CastContextEventType,
        this.RemotePlayerEventType = cast.framework.RemotePlayerEventType,
        this.CastState = Object.assign(this.CastState, cast.framework.CastState),
        this.SessionState = cast.framework.SessionState,
        this.PlayerState = chrome.cast.media.PlayerState,
        cast.framework.CastContext.getInstance().setOptions({
            receiverApplicationId: e.trim(),
            resumeSavedSession: t,
            language: n,
            autoJoinPolicy: r
        }),
        this.isInitialized ? this.remotePlayerController : this.initRemotePlayer()
    }
    ,
    t.initRemotePlayer = function() {
        if (!this.isGCastApiAvailable)
            throw new ReferenceError("CAF is not available. Call setup() first.");
        return this.remotePlayer = new cast.framework.RemotePlayer,
        this.remotePlayerController = new cast.framework.RemotePlayerController(this.remotePlayer),
        this.remotePlayerController
    }
    ,
    t.setup = function({loadLibrary: e=!0}={}) {
        return new Promise(( (t, n) => {
            if (this.isGCastApiAvailable)
                return this.AutoJoinPolicy = chrome.cast.AutoJoinPolicy,
                void t(!0);
            window.__onGCastApiAvailable = (e, r) => {
                let i;
                r ? (i = new Error(r),
                n(i)) : chrome.cast ? (this.AutoJoinPolicy = chrome.cast.AutoJoinPolicy,
                t(e)) : (i = new ReferenceError("Cast is not available on this browser."),
                n(i))
            }
            ;
            try {
                if (!1 === e)
                    throw new ReferenceError("Cast is not available. Make sure the library has been loaded.");
                this.loadLibrary() || t(!1)
            } catch (r) {
                const e = new Error(r);
                n(e)
            }
        }
        ))
    }
    ,
    t.loadLibrary = function() {
        if (this.isGCastApiAvailable)
            return !0;
        if (null !== window.chrome && void 0 !== window.chrome && "Google Inc." === window.navigator.vendor) {
            let e = "//www.gstatic.com/cv/js/sender/v1/cast_sender.js";
            if (!(document.querySelectorAll('script[src^="' + e + '"]').length > 0)) {
                e += "?loadCastFramework=1";
                const t = document.createElement("script");
                return t.src = e,
                t.async = !0,
                t.defer = !0,
                document.head.appendChild(t),
                !0
            }
        }
        return !1
    }
    ,
    t.loadMedia = function({contentId: e, contentType: t, currentTime: n=0, duration: r=0, requestCustomData: i=null, mediaCustomData: o=null, autoRequest: s=!1, tracks: a=[], ottCastOptions: u}) {
        return e ? this.isSessionEstablished ? this.loadMediaOnSession(this.currentSession, {
            contentId: e,
            contentType: t,
            currentTime: n,
            duration: r,
            requestCustomData: i,
            mediaCustomData: o,
            tracks: a,
            ottCastOptions: u
        }) : !0 !== s ? Promise.reject(new TypeError("Option 'autoRequest' must be true when session is not connected.")) : this.requestSession().then((s => this.loadMediaOnSession(s, {
            contentId: e,
            contentType: t,
            currentTime: n,
            duration: r,
            requestCustomData: i,
            mediaCustomData: o,
            tracks: a,
            ottCastOptions: u
        }))) : Promise.reject(new TypeError("Option 'contentId' must be valid."))
    }
    ,
    t.loadMediaOnSession = function(e, {contentId: t, contentType: n, currentTime: r=0, duration: i, requestCustomData: o=null, mediaCustomData: s=null, tracks: a=[], ottCastOptions: u}) {
        if (e && e instanceof cast.framework.CastSession) {
            const c = e.getSessionState();
            if (c !== this.SessionState.SESSION_STARTING && c !== this.SessionState.SESSION_STARTED && c !== this.SessionState.SESSION_RESUMED)
                return Promise.reject(new ReferenceError("Session must be established."));
            const l = this.createLoadRequest(t, n, r, i, o, s, a, u);
            return null !== this.currentLoadRequestId && this.currentLoadRequestId === l.requestId || (this.currentLoadRequestId = l.requestId,
            this.currentLoadingMediaPromise = e.loadMedia(l).finally(( () => {
                this.currentLoadRequestId = null,
                this.currentLoadingMediaPromise = null
            }
            ))),
            this.currentLoadingMediaPromise
        }
        return Promise.reject(new ReferenceError("Session must be cast.framework.CastSession."))
    }
    ,
    t.requestSession = function() {
        return this.isSessionEstablished ? Promise.resolve(this.currentSession) : this.castContext ? this.castContext.requestSession().then(( () => this.currentSession)) : Promise.reject(new Error("CastContext is not available. Call setup() first."))
    }
    ,
    t.sendMessage = function({namespace: e, data: t={}, autoRequest: n=!1}) {
        return this.isSessionEstablished ? this.sendMessageOnSession(this.currentSession, {
            namespace: e,
            data: t
        }) : !0 !== n ? Promise.reject(new TypeError("Option 'autoRequest' must be true when session is not connected.")) : this.requestSession().then((n => this.sendMessageOnSession(n, {
            namespace: e,
            data: t
        })))
    }
    ,
    t.sendMessageOnSession = function(e, {namespace: t, data: n={}}) {
        if (e || !(e instanceof cast.framework.CastSession)) {
            const r = e.getSessionState();
            return r !== this.SessionState.SESSION_STARTING && r !== this.SessionState.SESSION_STARTED && r !== this.SessionState.SESSION_RESUMED ? Promise.reject(new ReferenceError("Session must be established.")) : e.sendMessage(t, n)
        }
        return Promise.reject(new ReferenceError("Session must be cast.framework.CastSession."))
    }
    ,
    t.createCastButton = function(e) {
        const t = document.createElement("button", "google-cast-button");
        return e && e.style && (null === e.style["--disconnected-color"] && (e.style["--disconnected-color"] = "#00ADEF"),
        null === e.style["--connected-color"] && (e.style["--connected-color"] = "#E5E500")),
        e && Object.keys(e).forEach((n => {
            if ("string" == typeof e[n])
                t.setAttribute(n, e[n]);
            else if ("style" === n && "object" == typeof e[n]) {
                let r = "";
                Object.keys(e[n]).forEach((t => {
                    r += t + ":" + e[n][t] + ";"
                }
                )),
                t.setAttribute(n, r)
            }
        }
        )),
        t
    }
    ,
    t.createLoadRequest = function(e, t, n, r, i, o, s, a) {
        const u = a ? new chrome.cast.media.MediaInfo(a.contentId) : new chrome.cast.media.MediaInfo(e.toString(),t);
        u.customData = o,
        u.duration = r;
        const c = {
            subtitles: chrome.cast.media.TextTrackType.SUBTITLES,
            captions: chrome.cast.media.TextTrackType.CAPTIONS
        };
        u.tracks = s.map((e => {
            const t = new chrome.cast.media.Track(e.id,chrome.cast.media.TrackType.TEXT);
            return t.trackContentId = e.url,
            t.trackContentType = "text/vtt",
            t.subtype = c[e.kind],
            t.name = e.label,
            t.language = e.lang,
            t
        }
        ));
        const l = new chrome.cast.media.LoadRequest(u);
        return l.customData = a ? a.customData : i,
        l.currentTime = n || 0,
        a && (l.credentials = a.credentials,
        l.credentialsType = a.credentialsType),
        l
    }
    ,
    l(e, [{
        key: "isGCastApiAvailable",
        get: function() {
            return !!("undefined" != typeof cast && cast && cast.framework && cast.framework.VERSION)
        }
    }, {
        key: "castState",
        get: function() {
            return this.castContext ? this.castContext.getCastState() : this.isGCastApiAvailable ? this.CastState.SETUP_DONE : this.CastState.NOT_SETUP
        }
    }, {
        key: "versionGCastApi",
        get: function() {
            return this.isGCastApiAvailable ? cast.framework.VERSION : null
        }
    }, {
        key: "castContext",
        get: function() {
            return this.isGCastApiAvailable ? cast.framework.CastContext.getInstance() : null
        }
    }, {
        key: "currentSession",
        get: function() {
            return this.castContext ? this.castContext.getCurrentSession() : null
        }
    }, {
        key: "currentSessionObj",
        get: function() {
            const e = this.currentSession;
            return e ? e.getSessionObj() : null
        }
    }, {
        key: "isInitialized",
        get: function() {
            return !(!this.isGCastApiAvailable || !this.remotePlayerController)
        }
    }, {
        key: "isSessionEstablished",
        get: function() {
            const e = this.currentSessionObj;
            return !!e && e.status === chrome.cast.SessionStatus.CONNECTED
        }
    }, {
        key: "isCastConnected",
        get: function() {
            return this.castState === this.CastState.CONNECTED
        }
    }])
}();
function Dh(e, t) {
    return null == e || e != e ? t : e
}
function Lh(e, t, n) {
    this.constructorName = "MessageApiError",
    this.message = e,
    this.name = t,
    this.source = n
}
function Oh(e) {
    return e
}
function Ch(e) {
    if (!e || "" === e)
        return {};
    if ("object" == typeof e)
        return e;
    try {
        return JSON.parse(e)
    } catch (t) {
        return {}
    }
}
function Nh(e) {}
new Ph,
Lh.prototype = new Error;
let Mh = {
    captureException(e) {},
    captureMessage(e) {},
    captureBreadcrumb() {}
}
  , xh = Mh;
var Uh = {
    set: function(e) {
        xh = Object.assign({}, Mh, e)
    },
    captureException: function(e, t) {
        return xh.captureException(e, t)
    },
    captureMessage: function(e, t) {
        return xh.captureMessage(e, t)
    },
    captureBreadcrumb: function(e, t, n="backbone", r="info") {
        return xh.captureBreadcrumb(e, t, n, r)
    }
};
function Fh(e={
    hidePrivateMethods: !0
}) {
    const t = {}
      , n = {}
      , r = {
        parseMessage: Ch,
        buildMessage: Oh,
        logError: Nh
    };
    let i, o, s = {};
    const a = {
        get methods() {
            return t
        },
        extendMethods(...e) {
            D.apply(void 0, [t].concat(e))
        },
        get listeners() {
            return s
        },
        set listeners(e) {
            s = e
        },
        emit(e, ...t) {
            u.apply(void 0, [e].concat(t)) && d(c.apply(void 0, [e].concat(t)))
        },
        emitMethodEvent(e, t) {
            d({
                method: e,
                value: t
            })
        },
        filter(e, t) {
            t || "function" != typeof e || (t = e,
            e = null),
            e ? function(e, t) {
                n.event = n.event || {},
                n.event[e] = n.event[e] || [],
                n.event[e].push(t)
            }(e, t) : function(e) {
                n.global = n.global || [],
                n.global.push(e)
            }(t)
        },
        hooks: (...e) => D.apply(void 0, [r].concat(e)),
        configureClient(e, t) {
            i = e,
            o = t
        },
        tearDown() {
            window.removeEventListener("message", l)
        }
    };
    function u(...e) {
        if (n) {
            let t, r;
            if (n.global && n.global.length)
                for (t = 0; t < n.global.length; t++)
                    if (r = n.global[t],
                    !r.apply(r, e))
                        return !1;
            let i = e[0];
            if (n.event && n.event[i] && n.event[i].length)
                for (t = 0; t < n.event[i].length; t++)
                    if (r = n.event[i][t],
                    !r.apply(r, e))
                        return !1
        }
        return !0
    }
    function c(e, ...t) {
        const n = {
            event: e
        };
        return t && void 0 !== t[0] && (n.data = t[0]),
        n
    }
    function l(n) {
        if (i !== n.source)
            return;
        let o = r.parseMessage(n.data)
          , {method: s, value: a, id: u} = o;
        if (!(void 0 === s || "string" != typeof s || e.hidePrivateMethods && s.indexOf("_") > -1))
            try {
                let e, i = function(e, t) {
                    if (!e)
                        return null;
                    let n = Object.getOwnPropertyDescriptor(t, e);
                    if (n && "function" == typeof n.value)
                        return n.value;
                    if (n && "function" == typeof n.get)
                        return n.get;
                    const r = e.substr(0, 3)
                      , i = e.substr(3, 1).toLowerCase() + e.substr(4);
                    return n = Object.getOwnPropertyDescriptor(t, i),
                    "get" === r && n && "function" == typeof n.get ? n.get : "set" === r && n && "function" == typeof n.set ? n.set : null
                }(s, t);
                if (!i)
                    throw new Lh(`“${n}” is not a valid method. Valid methods are: ${function(e) {
                        return Object.keys(e).reduce(( (t, n) => {
                            if (n.indexOf("_") > -1)
                                return t;
                            const r = Object.getOwnPropertyDescriptor(e, n);
                            return "function" == typeof r.value ? (t.push(n),
                            t) : ("function" == typeof r.get && t.push("get" + n.charAt(0).toUpperCase() + n.slice(1)),
                            "function" == typeof r.set && t.push("set" + n.charAt(0).toUpperCase() + n.slice(1)),
                            t)
                        }
                        ), []).sort()
                    }(t).join(", ")}.`,"TypeError",s);
                Uh.captureBreadcrumb("API message received", o, "api"),
                e = Array.isArray(a) ? a : null == a ? [] : [a],
                Promise.resolve(i.call.apply(i, [n].concat(T(e), [u]))).then((e => {
                    d({
                        method: s,
                        value: null == e ? a : e
                    })
                }
                )).catch(r.logError)
            } catch (c) {
                r.logError(c)
            }
    }
    function d(e) {
        if (o && function(e=window.parent) {
            return !(!window.postMessage || !e.postMessage)
        }(i)) {
            e = r.buildMessage(e);
            try {
                i.postMessage(e, o)
            } catch (t) {}
        }
    }
    return window.addEventListener("message", l, !1),
    a
}
var Vh = self !== top
  , jh = function() {
    var e = document.createElement("video")
      , t = {
        request: ["requestFullscreen", "webkitRequestFullscreen", "webkitRequestFullScreen", "mozRequestFullScreen", "msRequestFullscreen"],
        exit: ["exitFullscreen", "webkitCancelFullScreen", "webkitExitFullscreen", "mozCancelFullScreen", "msExitFullscreen"],
        enabled: ["fullscreenEnabled", "webkitFullscreenEnabled", "mozFullScreenEnabled", "msFullscreenEnabled"],
        element: ["fullscreenElement", "webkitFullscreenElement", "webkitCurrentFullScreenElement", "mozFullScreenElement", "msFullscreenElement"],
        change: ["fullscreenchange", "webkitfullscreenchange", "mozfullscreenchange", "MSFullscreenChange"],
        error: ["fullscreenerror", "webkitfullscreenerror", "mozfullscreenerror", "MSFullscreenError"]
    }
      , n = {};
    for (var r in t)
        for (var i = 0, o = t[r].length; i < o; i++)
            if (t[r][i]in e || t[r][i]in document || "on" + t[r][i].toLowerCase()in document) {
                n[r] = t[r][i];
                break
            }
    return n
}()
  , Hh = {
    ENTER: "enter",
    EXIT: "exit",
    CHANGE: "change",
    ERROR: "error"
}
  , Bh = []
  , Xh = {};
function Wh() {
    var e = Array.prototype.slice.apply(arguments)
      , t = e.shift();
    Xh[t].forEach((function(t) {
        "function" == typeof t && t.apply(t, e)
    }
    ))
}
function qh(e) {
    return function(t, n) {
        -1 !== Bh.indexOf(t) && e.call(this, t, n)
    }
}
function Gh(e) {
    var t = null;
    if ("VIDEO" === e.tagName)
        t = e;
    else {
        var n = e.getElementsByTagName("video");
        n[0] && (t = n[0])
    }
    return t
}
Object.keys(Hh).forEach((function(e) {
    Bh.push(Hh[e]),
    Xh[Hh[e]] = []
}
));
var Kh = null
  , Yh = function() {}
  , $h = [];
function zh(e) {
    var t = Gh(e);
    if (t && t.webkitEnterFullscreen) {
        try {
            t.readyState < t.HAVE_CURRENT_DATA ? t.addEventListener("loadeddata", (function n() {
                t.removeEventListener("loadeddata", n, !1);
                try {
                    t.webkitEnterFullscreen()
                } catch (r) {
                    return Zh("cannot_enter_fullscreen", e)
                }
            }
            ), !1) : t.webkitEnterFullscreen(),
            Kh = t
        } catch (n) {
            return Zh("not_supported", e)
        }
        return !0
    }
    return Zh(void 0 === jh.request ? "not_supported" : "not_enabled", e)
}
var Qh = function(e) {
    var t = $h[$h.length - 1];
    t && (e !== t.element && e !== Kh || !t.hasEntered) && ("VIDEO" === e.tagName && (Kh = e),
    1 === $h.length && ef.onenter(ef.element),
    t.enter.call(t.element, e || t.element),
    t.hasEntered = !0,
    Wh(Hh.ENTER, ef.element))
}
  , Jh = function() {
    Kh = null;
    var e = $h.pop();
    e && (e.exit.call(e.element),
    Wh(Hh.EXIT, e.element),
    ef.element || ($h.forEach((function(e) {
        e.exit.call(e.element),
        Wh(Hh.EXIT, e.element)
    }
    )),
    $h = [],
    ef.onexit()))
}
  , Zh = function(e, t) {
    if ($h.length > 0) {
        var n = $h.pop();
        t = t || n.element,
        n.error.call(t, e),
        ef.onerror(t, e),
        Wh(Hh.ERROR, t, e)
    }
}
  , ef = {
    request: function(e, t, n, r) {
        if (e = e || document.body,
        $h.push({
            element: e,
            enter: t || Yh,
            exit: n || Yh,
            error: r || Yh
        }),
        void 0 === jh.request)
            return zh(e);
        if (Vh && !1 === document[jh.enabled])
            return zh(e);
        try {
            e[jh.request]()
        } catch (i) {
            Zh("not_enabled", e)
        }
    },
    exit: function() {
        !document[jh.exit] && ef.element ? ef.element[jh.exit]() : document[jh.exit]()
    },
    toggle: function(e, t, n, r) {
        ef.element ? ef.exit() : ef.request(e, t, n, r)
    },
    videoEnabled: function(e) {
        if (ef.enabled)
            return !0;
        var t = Gh(e = e || document.body);
        return !(!t || void 0 === t.webkitSupportsFullscreen) && (t.readyState < t.HAVE_METADATA ? "maybe" : t.webkitSupportsFullscreen)
    },
    on: qh((function(e, t) {
        Xh[e].push(t)
    }
    )),
    off: qh((function(e, t) {
        var n = Xh[e].indexOf(t);
        n > -1 && Xh[e].splice(n, 1)
    }
    )),
    onenter: Yh,
    onexit: Yh,
    onchange: Yh,
    onerror: Yh
};
try {
    Object.defineProperties(ef, {
        element: {
            enumerable: !0,
            get: function() {
                return Kh && Kh.webkitDisplayingFullscreen ? Kh : document[jh.element] || null
            }
        },
        enabled: {
            enumerable: !0,
            get: function() {
                return document[jh.enabled] || !1
            }
        }
    })
} catch (hm) {
    ef.element = null,
    ef.enabled = !1
}
function tf() {
    return window.parent != window
}
jh.change && document.addEventListener(jh.change, (function(e) {
    if (ef.onchange(ef.element),
    Wh(Hh.CHANGE, ef.element),
    ef.element) {
        var t = $h[$h.length - 2];
        t && t.element === ef.element ? Jh() : Qh(ef.element)
    } else
        Jh()
}
), !1),
document.addEventListener("webkitbeginfullscreen", (function(e) {
    var t = !0;
    if ($h.length > 0)
        for (var n = 0, r = $h.length; n < r; n++)
            if (Gh($h[n].element) === e.srcElement) {
                t = !1;
                break
            }
    t && $h.push({
        element: e.srcElement,
        enter: Yh,
        exit: Yh,
        error: Yh
    }),
    ef.onchange(e.srcElement),
    Wh(Hh.CHANGE, ef.srcElement),
    Qh(e.srcElement)
}
), !0),
document.addEventListener("webkitendfullscreen", (function(e) {
    ef.onchange(e.srcElement),
    Wh(Hh.CHANGE, e.srcElement),
    Jh(e.srcElement)
}
), !0),
jh.error && document.addEventListener(jh.error, (function(e) {
    Zh("not_allowed")
}
), !1);
var nf = Object.prototype.hasOwnProperty
  , rf = Oi((function(e, t) {
    if (or(t) || lr(t))
        Mn(t, dr(t), e);
    else
        for (var n in t)
            nf.call(t, n) && Nn(e, n, t[n])
}
))
  , of = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {};
function sf(e, t, n) {
    return e(n = {
        path: t,
        exports: {},
        require: function(e, t) {
            return function() {
                throw new Error("Dynamic requires are not currently supported by @rollup/plugin-commonjs")
            }(null == t && n.path)
        }
    }, n.exports),
    n.exports
}
var af = sf((function(e, t) {
    Object.defineProperty(t, "__esModule", {
        value: !0
    }),
    t.Tracker = void 0;
    var n = function() {
        function e() {}
        return e.getAttributeTypeMap = function() {
            return e.attributeTypeMap
        }
        ,
        e.attributeTypeMap = [{
            name: "name",
            baseName: "name",
            type: "string"
        }, {
            name: "version",
            baseName: "version",
            type: "string"
        }],
        e
    }();
    t.Tracker = n
}
));
let uf;
const cf = new Uint8Array(16);
function lf() {
    if (!uf && (uf = "undefined" != typeof crypto && crypto.getRandomValues && crypto.getRandomValues.bind(crypto),
    !uf))
        throw new Error("crypto.getRandomValues() not supported. See https://github.com/uuidjs/uuid#getrandomvalues-not-supported");
    return uf(cf)
}
var df = /^(?:[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}|00000000-0000-0000-0000-000000000000)$/i;
function hf(e) {
    return "string" == typeof e && df.test(e)
}
const ff = [];
for (let fm = 0; fm < 256; ++fm)
    ff.push((fm + 256).toString(16).slice(1));
function _f(e, t=0) {
    return ff[e[t + 0]] + ff[e[t + 1]] + ff[e[t + 2]] + ff[e[t + 3]] + "-" + ff[e[t + 4]] + ff[e[t + 5]] + "-" + ff[e[t + 6]] + ff[e[t + 7]] + "-" + ff[e[t + 8]] + ff[e[t + 9]] + "-" + ff[e[t + 10]] + ff[e[t + 11]] + ff[e[t + 12]] + ff[e[t + 13]] + ff[e[t + 14]] + ff[e[t + 15]]
}
let pf, vf, mf = 0, gf = 0;
function Ef(e) {
    if (!hf(e))
        throw TypeError("Invalid UUID");
    let t;
    const n = new Uint8Array(16);
    return n[0] = (t = parseInt(e.slice(0, 8), 16)) >>> 24,
    n[1] = t >>> 16 & 255,
    n[2] = t >>> 8 & 255,
    n[3] = 255 & t,
    n[4] = (t = parseInt(e.slice(9, 13), 16)) >>> 8,
    n[5] = 255 & t,
    n[6] = (t = parseInt(e.slice(14, 18), 16)) >>> 8,
    n[7] = 255 & t,
    n[8] = (t = parseInt(e.slice(19, 23), 16)) >>> 8,
    n[9] = 255 & t,
    n[10] = (t = parseInt(e.slice(24, 36), 16)) / 1099511627776 & 255,
    n[11] = t / 4294967296 & 255,
    n[12] = t >>> 24 & 255,
    n[13] = t >>> 16 & 255,
    n[14] = t >>> 8 & 255,
    n[15] = 255 & t,
    n
}
function yf(e, t, n) {
    function r(e, r, i, o) {
        var s;
        if ("string" == typeof e && (e = function(e) {
            e = unescape(encodeURIComponent(e));
            const t = [];
            for (let n = 0; n < e.length; ++n)
                t.push(e.charCodeAt(n));
            return t
        }(e)),
        "string" == typeof r && (r = Ef(r)),
        16 !== (null === (s = r) || void 0 === s ? void 0 : s.length))
            throw TypeError("Namespace must be array-like (16 iterable integer values, 0-255)");
        let a = new Uint8Array(16 + e.length);
        if (a.set(r),
        a.set(e, r.length),
        a = n(a),
        a[6] = 15 & a[6] | t,
        a[8] = 63 & a[8] | 128,
        i) {
            o = o || 0;
            for (let e = 0; e < 16; ++e)
                i[o + e] = a[e];
            return i
        }
        return _f(a)
    }
    try {
        r.name = e
    } catch (hm) {}
    return r.DNS = "6ba7b810-9dad-11d1-80b4-00c04fd430c8",
    r.URL = "6ba7b811-9dad-11d1-80b4-00c04fd430c8",
    r
}
function Tf(e) {
    return 14 + (e + 64 >>> 9 << 4) + 1
}
function Sf(e, t) {
    const n = (65535 & e) + (65535 & t);
    return (e >> 16) + (t >> 16) + (n >> 16) << 16 | 65535 & n
}
function bf(e, t, n, r, i, o) {
    return Sf(function(e, t) {
        return e << t | e >>> 32 - t
    }(Sf(Sf(t, e), Sf(r, o)), i), n)
}
function Af(e, t, n, r, i, o, s) {
    return bf(t & n | ~t & r, e, t, i, o, s)
}
function wf(e, t, n, r, i, o, s) {
    return bf(t & r | n & ~r, e, t, i, o, s)
}
function If(e, t, n, r, i, o, s) {
    return bf(t ^ n ^ r, e, t, i, o, s)
}
function kf(e, t, n, r, i, o, s) {
    return bf(n ^ (t | ~r), e, t, i, o, s)
}
const Rf = yf("v3", 48, (function(e) {
    if ("string" == typeof e) {
        const t = unescape(encodeURIComponent(e));
        e = new Uint8Array(t.length);
        for (let n = 0; n < t.length; ++n)
            e[n] = t.charCodeAt(n)
    }
    return function(e) {
        const t = []
          , n = 32 * e.length
          , r = "0123456789abcdef";
        for (let i = 0; i < n; i += 8) {
            const n = e[i >> 5] >>> i % 32 & 255
              , o = parseInt(r.charAt(n >>> 4 & 15) + r.charAt(15 & n), 16);
            t.push(o)
        }
        return t
    }(function(e, t) {
        e[t >> 5] |= 128 << t % 32,
        e[Tf(t) - 1] = t;
        let n = 1732584193
          , r = -271733879
          , i = -1732584194
          , o = 271733878;
        for (let s = 0; s < e.length; s += 16) {
            const t = n
              , a = r
              , u = i
              , c = o;
            n = Af(n, r, i, o, e[s], 7, -680876936),
            o = Af(o, n, r, i, e[s + 1], 12, -389564586),
            i = Af(i, o, n, r, e[s + 2], 17, 606105819),
            r = Af(r, i, o, n, e[s + 3], 22, -1044525330),
            n = Af(n, r, i, o, e[s + 4], 7, -176418897),
            o = Af(o, n, r, i, e[s + 5], 12, 1200080426),
            i = Af(i, o, n, r, e[s + 6], 17, -1473231341),
            r = Af(r, i, o, n, e[s + 7], 22, -45705983),
            n = Af(n, r, i, o, e[s + 8], 7, 1770035416),
            o = Af(o, n, r, i, e[s + 9], 12, -1958414417),
            i = Af(i, o, n, r, e[s + 10], 17, -42063),
            r = Af(r, i, o, n, e[s + 11], 22, -1990404162),
            n = Af(n, r, i, o, e[s + 12], 7, 1804603682),
            o = Af(o, n, r, i, e[s + 13], 12, -40341101),
            i = Af(i, o, n, r, e[s + 14], 17, -1502002290),
            r = Af(r, i, o, n, e[s + 15], 22, 1236535329),
            n = wf(n, r, i, o, e[s + 1], 5, -165796510),
            o = wf(o, n, r, i, e[s + 6], 9, -1069501632),
            i = wf(i, o, n, r, e[s + 11], 14, 643717713),
            r = wf(r, i, o, n, e[s], 20, -373897302),
            n = wf(n, r, i, o, e[s + 5], 5, -701558691),
            o = wf(o, n, r, i, e[s + 10], 9, 38016083),
            i = wf(i, o, n, r, e[s + 15], 14, -660478335),
            r = wf(r, i, o, n, e[s + 4], 20, -405537848),
            n = wf(n, r, i, o, e[s + 9], 5, 568446438),
            o = wf(o, n, r, i, e[s + 14], 9, -1019803690),
            i = wf(i, o, n, r, e[s + 3], 14, -187363961),
            r = wf(r, i, o, n, e[s + 8], 20, 1163531501),
            n = wf(n, r, i, o, e[s + 13], 5, -1444681467),
            o = wf(o, n, r, i, e[s + 2], 9, -51403784),
            i = wf(i, o, n, r, e[s + 7], 14, 1735328473),
            r = wf(r, i, o, n, e[s + 12], 20, -1926607734),
            n = If(n, r, i, o, e[s + 5], 4, -378558),
            o = If(o, n, r, i, e[s + 8], 11, -2022574463),
            i = If(i, o, n, r, e[s + 11], 16, 1839030562),
            r = If(r, i, o, n, e[s + 14], 23, -35309556),
            n = If(n, r, i, o, e[s + 1], 4, -1530992060),
            o = If(o, n, r, i, e[s + 4], 11, 1272893353),
            i = If(i, o, n, r, e[s + 7], 16, -155497632),
            r = If(r, i, o, n, e[s + 10], 23, -1094730640),
            n = If(n, r, i, o, e[s + 13], 4, 681279174),
            o = If(o, n, r, i, e[s], 11, -358537222),
            i = If(i, o, n, r, e[s + 3], 16, -722521979),
            r = If(r, i, o, n, e[s + 6], 23, 76029189),
            n = If(n, r, i, o, e[s + 9], 4, -640364487),
            o = If(o, n, r, i, e[s + 12], 11, -421815835),
            i = If(i, o, n, r, e[s + 15], 16, 530742520),
            r = If(r, i, o, n, e[s + 2], 23, -995338651),
            n = kf(n, r, i, o, e[s], 6, -198630844),
            o = kf(o, n, r, i, e[s + 7], 10, 1126891415),
            i = kf(i, o, n, r, e[s + 14], 15, -1416354905),
            r = kf(r, i, o, n, e[s + 5], 21, -57434055),
            n = kf(n, r, i, o, e[s + 12], 6, 1700485571),
            o = kf(o, n, r, i, e[s + 3], 10, -1894986606),
            i = kf(i, o, n, r, e[s + 10], 15, -1051523),
            r = kf(r, i, o, n, e[s + 1], 21, -2054922799),
            n = kf(n, r, i, o, e[s + 8], 6, 1873313359),
            o = kf(o, n, r, i, e[s + 15], 10, -30611744),
            i = kf(i, o, n, r, e[s + 6], 15, -1560198380),
            r = kf(r, i, o, n, e[s + 13], 21, 1309151649),
            n = kf(n, r, i, o, e[s + 4], 6, -145523070),
            o = kf(o, n, r, i, e[s + 11], 10, -1120210379),
            i = kf(i, o, n, r, e[s + 2], 15, 718787259),
            r = kf(r, i, o, n, e[s + 9], 21, -343485551),
            n = Sf(n, t),
            r = Sf(r, a),
            i = Sf(i, u),
            o = Sf(o, c)
        }
        return [n, r, i, o]
    }(function(e) {
        if (0 === e.length)
            return [];
        const t = 8 * e.length
          , n = new Uint32Array(Tf(t));
        for (let r = 0; r < t; r += 8)
            n[r >> 5] |= (255 & e[r / 8]) << r % 32;
        return n
    }(e), 8 * e.length))
}
));
var Pf = {
    randomUUID: "undefined" != typeof crypto && crypto.randomUUID && crypto.randomUUID.bind(crypto)
};
function Df(e, t, n, r) {
    switch (e) {
    case 0:
        return t & n ^ ~t & r;
    case 1:
    case 3:
        return t ^ n ^ r;
    case 2:
        return t & n ^ t & r ^ n & r
    }
}
function Lf(e, t) {
    return e << t | e >>> 32 - t
}
const Of = yf("v5", 80, (function(e) {
    const t = [1518500249, 1859775393, 2400959708, 3395469782]
      , n = [1732584193, 4023233417, 2562383102, 271733878, 3285377520];
    if ("string" == typeof e) {
        const t = unescape(encodeURIComponent(e));
        e = [];
        for (let n = 0; n < t.length; ++n)
            e.push(t.charCodeAt(n))
    } else
        Array.isArray(e) || (e = Array.prototype.slice.call(e));
    e.push(128);
    const r = e.length / 4 + 2
      , i = Math.ceil(r / 16)
      , o = new Array(i);
    for (let s = 0; s < i; ++s) {
        const t = new Uint32Array(16);
        for (let n = 0; n < 16; ++n)
            t[n] = e[64 * s + 4 * n] << 24 | e[64 * s + 4 * n + 1] << 16 | e[64 * s + 4 * n + 2] << 8 | e[64 * s + 4 * n + 3];
        o[s] = t
    }
    o[i - 1][14] = 8 * (e.length - 1) / Math.pow(2, 32),
    o[i - 1][14] = Math.floor(o[i - 1][14]),
    o[i - 1][15] = 8 * (e.length - 1) & 4294967295;
    for (let s = 0; s < i; ++s) {
        const e = new Uint32Array(80);
        for (let t = 0; t < 16; ++t)
            e[t] = o[s][t];
        for (let t = 16; t < 80; ++t)
            e[t] = Lf(e[t - 3] ^ e[t - 8] ^ e[t - 14] ^ e[t - 16], 1);
        let r = n[0]
          , i = n[1]
          , a = n[2]
          , u = n[3]
          , c = n[4];
        for (let n = 0; n < 80; ++n) {
            const o = Math.floor(n / 20)
              , s = Lf(r, 5) + Df(o, i, a, u) + c + t[o] + e[n] >>> 0;
            c = u,
            u = a,
            a = Lf(i, 30) >>> 0,
            i = r,
            r = s
        }
        n[0] = n[0] + r >>> 0,
        n[1] = n[1] + i >>> 0,
        n[2] = n[2] + a >>> 0,
        n[3] = n[3] + u >>> 0,
        n[4] = n[4] + c >>> 0
    }
    return [n[0] >> 24 & 255, n[0] >> 16 & 255, n[0] >> 8 & 255, 255 & n[0], n[1] >> 24 & 255, n[1] >> 16 & 255, n[1] >> 8 & 255, 255 & n[1], n[2] >> 24 & 255, n[2] >> 16 & 255, n[2] >> 8 & 255, 255 & n[2], n[3] >> 24 & 255, n[3] >> 16 & 255, n[3] >> 8 & 255, 255 & n[3], n[4] >> 24 & 255, n[4] >> 16 & 255, n[4] >> 8 & 255, 255 & n[4]]
}
));
var Cf = Object.freeze({
    __proto__: null,
    v1: function(e, t, n) {
        let r = t && n || 0;
        const i = t || new Array(16);
        let o = (e = e || {}).node || pf
          , s = void 0 !== e.clockseq ? e.clockseq : vf;
        if (null == o || null == s) {
            const t = e.random || (e.rng || lf)();
            null == o && (o = pf = [1 | t[0], t[1], t[2], t[3], t[4], t[5]]),
            null == s && (s = vf = 16383 & (t[6] << 8 | t[7]))
        }
        let a = void 0 !== e.msecs ? e.msecs : Date.now()
          , u = void 0 !== e.nsecs ? e.nsecs : gf + 1;
        const c = a - mf + (u - gf) / 1e4;
        if (c < 0 && void 0 === e.clockseq && (s = s + 1 & 16383),
        (c < 0 || a > mf) && void 0 === e.nsecs && (u = 0),
        u >= 1e4)
            throw new Error("uuid.v1(): Can't create more than 10M uuids/sec");
        mf = a,
        gf = u,
        vf = s,
        a += 122192928e5;
        const l = (1e4 * (268435455 & a) + u) % 4294967296;
        i[r++] = l >>> 24 & 255,
        i[r++] = l >>> 16 & 255,
        i[r++] = l >>> 8 & 255,
        i[r++] = 255 & l;
        const d = a / 4294967296 * 1e4 & 268435455;
        i[r++] = d >>> 8 & 255,
        i[r++] = 255 & d,
        i[r++] = d >>> 24 & 15 | 16,
        i[r++] = d >>> 16 & 255,
        i[r++] = s >>> 8 | 128,
        i[r++] = 255 & s;
        for (let h = 0; h < 6; ++h)
            i[r + h] = o[h];
        return t || _f(i)
    },
    v3: Rf,
    v4: function(e, t, n) {
        if (Pf.randomUUID && !t && !e)
            return Pf.randomUUID();
        const r = (e = e || {}).random || (e.rng || lf)();
        if (r[6] = 15 & r[6] | 64,
        r[8] = 63 & r[8] | 128,
        t) {
            n = n || 0;
            for (let e = 0; e < 16; ++e)
                t[n + e] = r[e];
            return t
        }
        return _f(r)
    },
    v5: Of,
    NIL: "00000000-0000-0000-0000-000000000000",
    version: function(e) {
        if (!hf(e))
            throw TypeError("Invalid UUID");
        return parseInt(e.slice(14, 15), 16)
    },
    validate: hf,
    stringify: function(e, t=0) {
        const n = _f(e, t);
        if (!hf(n))
            throw TypeError("Stringified UUID is invalid");
        return n
    },
    parse: Ef
})
  , Nf = function(e) {
    return e && e.default || e
}(Cf)
  , Mf = sf((function(e, t) {
    Object.defineProperty(t, "__esModule", {
        value: !0
    }),
    t.Envelope = void 0;
    var n = function() {
        function e(e, t) {
            this.event = e,
            this.eid = (0,
            Nf.v4)(),
            this.ts_ms = Date.now(),
            this.created_at = Date.now(),
            this._tracker = new af.Tracker,
            this._globalBPO = t
        }
        return Object.defineProperty(e.prototype, "tracker", {
            get: function() {
                return this._tracker
            },
            enumerable: !1,
            configurable: !0
        }),
        Object.defineProperty(e.prototype, "global", {
            get: function() {
                return this._globalBPO
            },
            enumerable: !1,
            configurable: !0
        }),
        e.getAttributeTypeMap = function() {
            return e.attributeTypeMap
        }
        ,
        e.attributeTypeMap = [{
            name: "eid",
            baseName: "eid",
            type: "string"
        }, {
            name: "ts_ms",
            baseName: "ts_ms",
            type: "number"
        }, {
            name: "created_at",
            baseName: "created_at",
            type: "number"
        }, {
            name: "event",
            baseName: "event",
            type: "Event"
        }, {
            name: "global",
            baseName: "global",
            type: "Event"
        }, {
            name: "tracker",
            baseName: "tracker",
            type: "Tracker"
        }],
        e
    }();
    t.Envelope = n
}
))
  , xf = sf((function(e, t) {
    Object.defineProperty(t, "__esModule", {
        value: !0
    }),
    t.Event = void 0;
    var n = function() {
        function e(e, t, n) {
            this.name = e,
            this.ts_ms = Date.now(),
            this.version = t,
            this.fields = n
        }
        return e.getAttributeTypeMap = function() {
            return e.attributeTypeMap
        }
        ,
        e.attributeTypeMap = [{
            name: "name",
            baseName: "name",
            type: "string"
        }, {
            name: "ts_ms",
            baseName: "ts_ms",
            type: "number"
        }, {
            name: "version",
            baseName: "version",
            type: "number"
        }, {
            name: "fields",
            baseName: "fields",
            type: "object"
        }],
        e
    }();
    t.Event = n
}
))
  , Uf = sf((function(e, t) {
    Object.defineProperty(t, "__esModule", {
        value: !0
    }),
    t.EventContext = void 0;
    var n = function() {
        function e(e, t, n) {
            this.name = e,
            this.ts_ms = Date.now(),
            this.version = t,
            this.fields = n
        }
        return e.getAttributeTypeMap = function() {
            return e.attributeTypeMap
        }
        ,
        e.attributeTypeMap = [{
            name: "name",
            baseName: "name",
            type: "string"
        }, {
            name: "ts_ms",
            baseName: "ts_ms",
            type: "number"
        }, {
            name: "version",
            baseName: "version",
            type: "number"
        }, {
            name: "fields",
            baseName: "fields",
            type: "object"
        }],
        e
    }();
    t.EventContext = n
}
))
  , Ff = sf((function(e, t) {
    Object.defineProperty(t, "__esModule", {
        value: !0
    }),
    t.GlobalContext = void 0;
    t.GlobalContext = function(e, t, n) {
        this.name = e,
        this.ts_ms = Date.now(),
        this.version = t,
        this.fields = n
    }
}
))
  , Vf = sf((function(e, t) {
    var n = of && of.__createBinding || (Object.create ? function(e, t, n, r) {
        void 0 === r && (r = n);
        var i = Object.getOwnPropertyDescriptor(t, n);
        i && !("get"in i ? !t.__esModule : i.writable || i.configurable) || (i = {
            enumerable: !0,
            get: function() {
                return t[n]
            }
        }),
        Object.defineProperty(e, r, i)
    }
    : function(e, t, n, r) {
        void 0 === r && (r = n),
        e[r] = t[n]
    }
    )
      , r = of && of.__exportStar || function(e, t) {
        for (var r in e)
            "default" === r || Object.prototype.hasOwnProperty.call(t, r) || n(t, e, r)
    }
    ;
    Object.defineProperty(t, "__esModule", {
        value: !0
    }),
    t.ObjectSerializer = void 0,
    r(Mf, t),
    r(xf, t),
    r(Uf, t),
    r(af, t),
    r(Ff, t);
    var i = xf
      , o = Uf
      , s = af
      , a = ["string", "boolean", "double", "integer", "long", "float", "number", "any"]
      , u = {}
      , c = {
        Envelope: Mf.Envelope,
        Event: i.Event,
        Tracker: s.Tracker,
        EventContext: o.EventContext
    }
      , l = function() {
        function e() {}
        return e.findCorrectType = function(e, t) {
            if (null == e)
                return t;
            if (-1 !== a.indexOf(t.toLowerCase()))
                return t;
            if ("Date" === t)
                return t;
            if (u[t])
                return t;
            if (!c[t])
                return t;
            var n = c[t].discriminator;
            if (null == n)
                return t;
            if (e[n]) {
                var r = e[n];
                return c[r] ? r : t
            }
            return t
        }
        ,
        e.serialize = function(t, n) {
            if (null == t)
                return t;
            if (-1 !== a.indexOf(n.toLowerCase()))
                return t;
            if (0 === n.lastIndexOf("Array<", 0)) {
                var r = n.replace("Array<", "");
                r = r.substring(0, r.length - 1);
                var i = [];
                for (var o in t) {
                    var s = t[o];
                    i.push(e.serialize(s, r))
                }
                return i
            }
            if ("Date" === n)
                return t.toISOString();
            if (u[n])
                return t;
            if (!c[n])
                return t;
            n = this.findCorrectType(t, n);
            var l = c[n].getAttributeTypeMap()
              , d = {};
            for (var o in l) {
                var h = l[o];
                d[h.baseName] = e.serialize(t[h.name], h.type)
            }
            return d
        }
        ,
        e.deserialize = function(t, n) {
            if (n = e.findCorrectType(t, n),
            null == t)
                return t;
            if (-1 !== a.indexOf(n.toLowerCase()))
                return t;
            if (0 === n.lastIndexOf("Array<", 0)) {
                var r = n.replace("Array<", "");
                r = r.substring(0, r.length - 1);
                var i = [];
                for (var o in t) {
                    var s = t[o];
                    i.push(e.deserialize(s, r))
                }
                return i
            }
            if ("Date" === n)
                return new Date(t);
            if (u[n])
                return t;
            if (!c[n])
                return t;
            var l = new c[n]
              , d = c[n].getAttributeTypeMap();
            for (var o in d) {
                var h = d[o];
                l[h.name] = e.deserialize(t[h.baseName], h.type)
            }
            return l
        }
        ,
        e
    }();
    t.ObjectSerializer = l
}
))
  , jf = sf((function(e, t) {
    Object.defineProperty(t, "__esModule", {
        value: !0
    }),
    t.formatRequestEvent = t.parseJwt = t.getCookie = void 0,
    t.getCookie = function(e) {
        if ("undefined" == typeof document)
            return null;
        var t = document.cookie.match(new RegExp("(;\\s)?".concat(e, "=")));
        if (!t || 0 == t.length || void 0 === t.index)
            return null;
        var n = document.cookie.indexOf(";", t.index + 1)
          , r = t.index + t[0].length
          , i = -1 === n ? document.cookie.substr(r) : document.cookie.substring(r, n);
        return decodeURIComponent(i)
    }
    ,
    t.parseJwt = function(e) {
        var t = e.split(".")[1].replace(/-/g, "+").replace(/_/g, "/")
          , n = decodeURIComponent(atob(t).split("").map((function(e) {
            return "%" + ("00" + e.charCodeAt(0).toString(16)).slice(-2)
        }
        )).join(""));
        return JSON.parse(n)
    }
    ,
    t.formatRequestEvent = function(e) {
        var t = e.split(".");
        if (t.length <= 2)
            return e;
        var n = t.pop();
        return "".concat(t.join("_"), ".").concat(n)
    }
}
))
  , Hf = sf((function(e, t) {
    var n, r = of && of.__awaiter || function(e, t, n, r) {
        return new (n || (n = Promise))((function(i, o) {
            function s(e) {
                try {
                    u(r.next(e))
                } catch (e_) {
                    o(e_)
                }
            }
            function a(e) {
                try {
                    u(r.throw(e))
                } catch (e_) {
                    o(e_)
                }
            }
            function u(e) {
                e.done ? i(e.value) : function(e) {
                    return e instanceof n ? e : new n((function(t) {
                        t(e)
                    }
                    ))
                }(e.value).then(s, a)
            }
            u((r = r.apply(e, t || [])).next())
        }
        ))
    }
    , i = of && of.__generator || function(e, t) {
        var n, r, i, o, s = {
            label: 0,
            sent: function() {
                if (1 & i[0])
                    throw i[1];
                return i[1]
            },
            trys: [],
            ops: []
        };
        return o = {
            next: a(0),
            throw: a(1),
            return: a(2)
        },
        "function" == typeof Symbol && (o[Symbol.iterator] = function() {
            return this
        }
        ),
        o;
        function a(a) {
            return function(u) {
                return function(a) {
                    if (n)
                        throw new TypeError("Generator is already executing.");
                    for (; o && (o = 0,
                    a[0] && (s = 0)),
                    s; )
                        try {
                            if (n = 1,
                            r && (i = 2 & a[0] ? r.return : a[0] ? r.throw || ((i = r.return) && i.call(r),
                            0) : r.next) && !(i = i.call(r, a[1])).done)
                                return i;
                            switch (r = 0,
                            i && (a = [2 & a[0], i.value]),
                            a[0]) {
                            case 0:
                            case 1:
                                i = a;
                                break;
                            case 4:
                                return s.label++,
                                {
                                    value: a[1],
                                    done: !1
                                };
                            case 5:
                                s.label++,
                                r = a[1],
                                a = [0];
                                continue;
                            case 7:
                                a = s.ops.pop(),
                                s.trys.pop();
                                continue;
                            default:
                                if (!((i = (i = s.trys).length > 0 && i[i.length - 1]) || 6 !== a[0] && 2 !== a[0])) {
                                    s = 0;
                                    continue
                                }
                                if (3 === a[0] && (!i || a[1] > i[0] && a[1] < i[3])) {
                                    s.label = a[1];
                                    break
                                }
                                if (6 === a[0] && s.label < i[1]) {
                                    s.label = i[1],
                                    i = a;
                                    break
                                }
                                if (i && s.label < i[2]) {
                                    s.label = i[2],
                                    s.ops.push(a);
                                    break
                                }
                                i[2] && s.ops.pop(),
                                s.trys.pop();
                                continue
                            }
                            a = t.call(e, s)
                        } catch (e_) {
                            a = [6, e_],
                            r = 0
                        } finally {
                            n = i = 0
                        }
                    if (5 & a[0])
                        throw a[1];
                    return {
                        value: a[0] ? a[1] : void 0,
                        done: !0
                    }
                }([a, u])
            }
        }
    }
    , o = of && of.__values || function(e) {
        var t = "function" == typeof Symbol && Symbol.iterator
          , n = t && e[t]
          , r = 0;
        if (n)
            return n.call(e);
        if (e && "number" == typeof e.length)
            return {
                next: function() {
                    return e && r >= e.length && (e = void 0),
                    {
                        value: e && e[r++],
                        done: !e
                    }
                }
            };
        throw new TypeError(t ? "Object is not iterable." : "Symbol.iterator is not defined.")
    }
    , s = of && of.__read || function(e, t) {
        var n = "function" == typeof Symbol && e[Symbol.iterator];
        if (!n)
            return e;
        var r, i, o = n.call(e), s = [];
        try {
            for (; (void 0 === t || t-- > 0) && !(r = o.next()).done; )
                s.push(r.value)
        } catch (a) {
            i = {
                error: a
            }
        } finally {
            try {
                r && !r.done && (n = o.return) && n.call(o)
            } finally {
                if (i)
                    throw i.error
            }
        }
        return s
    }
    ;
    Object.defineProperty(t, "__esModule", {
        value: !0
    }),
    t.BigPictureClient = t.Configuration = t.Service = void 0,
    function(e) {
        e.FRESNEL_PROD = "https://fresnel-events.vimeocdn.com",
        e.FRESNEL_PROD_CN = "https://fresnel-events.videoji.cn",
        e.FRESNEL_DEV = "https://fresnel-event-staging.vimeows.com",
        e.EVENTS_PROD = "https://lensflare.vimeo.com"
    }(n = t.Service || (t.Service = {}));
    var a = function(e, t, n, r) {
        void 0 === t && (t = null),
        void 0 === n && (n = null),
        void 0 === r && (r = ""),
        this.service = e,
        this.globalBPO = t,
        this.contexts = n,
        this.endpoint = r
    };
    t.Configuration = a;
    var u = function() {
        function e() {}
        return Object.defineProperty(e, "isInitalized", {
            get: function() {
                return Boolean(e.conf.globalBPO)
            },
            enumerable: !1,
            configurable: !0
        }),
        e.configure = function(t) {
            e.conf = t,
            e.WAIT_QUEUE.length > 0 && (e.WAIT_QUEUE.map((function(t) {
                var n = t.event
                  , r = t.contexts;
                r ? e.sendEventWithContexts(n, r) : e.sendEvent(n)
            }
            )),
            e.WAIT_QUEUE = [])
        }
        ,
        e.updateObject = function(t, n) {
            return r(this, void 0, void 0, (function() {
                var r, a, u, c, l, d, h;
                return i(this, (function(i) {
                    try {
                        for (r = o(Object.entries(t)),
                        a = r.next(); !a.done; a = r.next())
                            if (u = s(a.value, 2),
                            c = u[0],
                            l = u[1],
                            c in n) {
                                if (l instanceof Object)
                                    return n[c]instanceof Object ? (e.updateObject(l, n[c]),
                                    [2]) : (n[c] = l,
                                    [2]);
                                n[c] = l
                            }
                    } catch (f) {
                        d = {
                            error: f
                        }
                    } finally {
                        try {
                            a && !a.done && (h = r.return) && h.call(r)
                        } finally {
                            if (d)
                                throw d.error
                        }
                    }
                    return [2]
                }
                ))
            }
            ))
        }
        ,
        e.updateContext = function(t) {
            return r(this, void 0, void 0, (function() {
                return i(this, (function(n) {
                    return "global" == t.context && e.conf.globalBPO && e.updateObject(t.fields, e.conf.globalBPO.fields),
                    [2]
                }
                ))
            }
            ))
        }
        ,
        e.sendEvent = function(t, n) {
            return r(this, void 0, void 0, (function() {
                var r, o, s, a, u, c;
                return i(this, (function(i) {
                    switch (i.label) {
                    case 0:
                        if (null == t)
                            throw new Error("Required parameter event was null or undefined when calling sendEvent.");
                        return e.isInitalized ? (r = JSON.stringify(Vf.ObjectSerializer.serialize([new Mf.Envelope(t,this.conf.globalBPO)], "Array<Envelope>")),
                        o = (0,
                        jf.formatRequestEvent)(t.name),
                        s = "" !== this.conf.endpoint ? this.conf.endpoint : this.conf.service,
                        a = "".concat(s, "/add/").concat(encodeURIComponent(o)),
                        navigator.sendBeacon && !n ? [3, 2] : (u = {
                            method: "POST",
                            headers: {
                                "Content-Type": "application/json",
                                "User-Agent": navigator.userAgent,
                                Origin: location.origin,
                                Referer: document.referrer
                            },
                            body: r
                        },
                        n && (u.headers.Authorization = n),
                        [4, fetch(a, u)])) : (e.WAIT_QUEUE.push({
                            event: t
                        }),
                        e.waitAndFlushQueue(),
                        [2]);
                    case 1:
                        return i.sent(),
                        [3, 3];
                    case 2:
                        c = new Blob([r]),
                        navigator.sendBeacon(a, c),
                        i.label = 3;
                    case 3:
                        return [2]
                    }
                }
                ))
            }
            ))
        }
        ,
        e.sendEventWithContexts = function(t, n, a) {
            return r(this, void 0, void 0, (function() {
                var r, u, c, l, d, h, f, _, p, v, m, g, E, y, T, S;
                return i(this, (function(i) {
                    switch (i.label) {
                    case 0:
                        if (null == t)
                            throw new Error("Required parameter event was null or undefined when calling sendEvent.");
                        if (!e.isInitalized)
                            return e.WAIT_QUEUE.push({
                                event: t,
                                contexts: n
                            }),
                            e.waitAndFlushQueue(),
                            [2];
                        r = new Mf.Envelope(t,this.conf.globalBPO),
                        (u = Vf.ObjectSerializer.serialize([r], "Array<Envelope>"))[0].contexts = {};
                        try {
                            for (c = o(Object.entries(n)),
                            l = c.next(); !l.done; l = c.next())
                                d = s(l.value, 2),
                                h = d[0],
                                f = d[1],
                                _ = Vf.ObjectSerializer.serialize(f, "EventContext"),
                                u[0].contexts[h] = _
                        } catch (b) {
                            T = {
                                error: b
                            }
                        } finally {
                            try {
                                l && !l.done && (S = c.return) && S.call(c)
                            } finally {
                                if (T)
                                    throw T.error
                            }
                        }
                        return p = JSON.stringify(u),
                        v = (0,
                        jf.formatRequestEvent)(t.name),
                        m = "" !== this.conf.endpoint ? this.conf.endpoint : this.conf.service,
                        g = "".concat(m, "/add/").concat(encodeURIComponent(v)),
                        navigator.sendBeacon && !a ? [3, 2] : (E = {
                            method: "POST",
                            headers: {
                                "Content-Type": "application/json",
                                "User-Agent": navigator.userAgent,
                                Origin: location.origin,
                                Referer: document.referrer
                            },
                            body: p
                        },
                        a && (E.headers.Authorization = a),
                        [4, fetch(g, E)]);
                    case 1:
                        return i.sent(),
                        [3, 3];
                    case 2:
                        y = new Blob([p]),
                        navigator.sendBeacon(g, y),
                        i.label = 3;
                    case 3:
                        return [2]
                    }
                }
                ))
            }
            ))
        }
        ,
        e.waitAndFlushQueue = function() {
            e.flushQueueTimeoutHandler || (e.flushQueueTimeoutHandler = setTimeout((function() {
                e.WAIT_QUEUE.length > 0 && (e.WAIT_QUEUE = [])
            }
            ), e.FLUSH_QUEUE_TIMEOUT))
        }
        ,
        e.FLUSH_QUEUE_TIMEOUT = 1e4,
        e.conf = new a(n.FRESNEL_PROD),
        e.WAIT_QUEUE = [],
        e
    }();
    t.BigPictureClient = u
}
))
  , Bf = sf((function(e, t) {
    Object.defineProperty(t, "__esModule", {
        value: !0
    })
}
))
  , Xf = sf((function(e, t) {
    var n = of && of.__createBinding || (Object.create ? function(e, t, n, r) {
        void 0 === r && (r = n);
        var i = Object.getOwnPropertyDescriptor(t, n);
        i && !("get"in i ? !t.__esModule : i.writable || i.configurable) || (i = {
            enumerable: !0,
            get: function() {
                return t[n]
            }
        }),
        Object.defineProperty(e, r, i)
    }
    : function(e, t, n, r) {
        void 0 === r && (r = n),
        e[r] = t[n]
    }
    )
      , r = of && of.__exportStar || function(e, t) {
        for (var r in e)
            "default" === r || Object.prototype.hasOwnProperty.call(t, r) || n(t, e, r)
    }
    ;
    Object.defineProperty(t, "__esModule", {
        value: !0
    }),
    r(Hf, t),
    r(Vf, t),
    r(Bf, t)
}
));
const Wf = function(e) {
    return (t, ...n) => (n.forEach((n => {
        for (const r in n) {
            const i = Object.getOwnPropertyDescriptor(n, r);
            Object.defineProperty(t, r, Object.assign(i, e))
        }
    }
    )),
    t)
}({
    enumerable: !0,
    configurable: !0,
    writeable: !1
})
  , qf = {
    AD_BUFFERING: "ad-buffering",
    AD_CAN_PLAY: "ad-can-play",
    AD_COMPLETE: "ad-complete",
    AD_CLICK: "ad-click",
    AD_SKIPPED: "ad-skipped",
    ALL_ADS_COMPLETED: "all-ads-completed",
    AD_ERROR: "ad-error",
    AD_STARTED: "ad-started",
    ADS_MANAGER_LOADED: "ads-manager-loaded",
    CONTENT_PAUSE_REQUESTED: "content-pause-requested",
    CONTENT_RESUME_REQUESTED: "content-resume-requested"
};
function Gf(e, t) {
    const n = new Pn;
    let r, i, o, s, a, u, c = !1, l = 1, d = !1;
    function h() {
        return se.iOS ? t.videoPlayer.videoElement : t.videoPlayer
    }
    function f() {
        s = new u.AdsRequest,
        t.adUrl && (s.adTagUrl = t.adUrl),
        s.linearAdSlotWidth = t.width.linear,
        s.linearAdSlotHeight = t.height.linear,
        s.nonLinearAdSlotWidth = t.width.nonlinear,
        s.nonLinearAdSlotHeight = t.height.nonlinear,
        s.setAdWillAutoPlay(t.autoplay),
        s.setAdWillPlayMuted(t.muted),
        i.requestAds(s)
    }
    function _(e) {
        const t = new u.AdsRenderingSettings;
        t.restoreCustomPlaybackStateOnAdBreakComplete = !0,
        t.uiElements = [],
        t.enablePreloading = !0,
        o = e.getAdsManager(h(), t);
        const r = d && a ? 0 : 1;
        o.setVolume(r),
        n.fire(qf.ADS_MANAGER_LOADED),
        o.addEventListener(u.AdErrorEvent.Type.AD_ERROR, R),
        o.addEventListener(u.AdEvent.Type.CONTENT_PAUSE_REQUESTED, E),
        o.addEventListener(u.AdEvent.Type.CONTENT_RESUME_REQUESTED, y),
        o.addEventListener(u.AdEvent.Type.AD_BUFFERING, T),
        o.addEventListener(u.AdEvent.Type.AD_CAN_PLAY, S),
        o.addEventListener(u.AdEvent.Type.STARTED, b),
        o.addEventListener(u.AdEvent.Type.COMPLETE, A),
        o.addEventListener(u.AdEvent.Type.CLICK, w),
        o.addEventListener(u.AdEvent.Type.SKIPPED, I),
        o.addEventListener(u.AdEvent.Type.ALL_ADS_COMPLETED, k)
    }
    function p() {
        t.videoPlayer.pause(),
        d = !0,
        a = !1,
        f()
    }
    function v() {
        t.videoPlayer.volume = 0,
        t.videoPlayer.muted = !0;
        const e = t.videoPlayer.play();
        void 0 !== e && e.then(m).catch(g)
    }
    function m() {
        t.videoPlayer.pause(),
        d = !0,
        a = !0,
        f()
    }
    function g() {
        t.videoPlayer.volume = 1,
        t.videoPlayer.muted = !1,
        d = !1,
        a = !1,
        f()
    }
    function E(e) {
        n.fire(qf.CONTENT_PAUSE_REQUESTED, e)
    }
    function y(e) {
        n.fire(qf.CONTENT_RESUME_REQUESTED, e)
    }
    function T(e) {
        n.fire(qf.AD_BUFFERING, e)
    }
    function S(e) {
        n.fire(qf.AD_CAN_PLAY, e)
    }
    function b(e) {
        n.fire(qf.AD_STARTED, e)
    }
    function A(e) {
        n.fire(qf.AD_COMPLETE, e)
    }
    function w(e) {
        o.pause(),
        n.fire(qf.AD_CLICK, e)
    }
    function I(e) {
        n.fire(qf.AD_SKIPPED, e)
    }
    function k(e) {
        n.fire(qf.ALL_ADS_COMPLETED, e)
    }
    function R(e) {
        n.fire(qf.AD_ERROR, e.getError()),
        o && o.destroy()
    }
    const P = {
        isAutoPlayAllowed: () => d,
        start: (e, t) => (c || (r.initialize(),
        c = !0),
        o.init(e, t, u.ViewMode.NORMAL),
        o.start()),
        stop: () => o.stop(),
        pause: () => o.pause(),
        play: () => o.resume(),
        skip: () => o.skip(),
        resize: (e, t, n) => n ? o.resize(e, t, u.ViewMode.FULLSCREEN) : o.resize(e, t, u.ViewMode.NORMAL),
        destroy() {
            n.off(),
            o.destroy(),
            i.destroy(),
            r.destroy()
        },
        get volume() {
            return U(o.getVolume())
        },
        set volume(e) {
            l = x(e),
            o.setVolume(l)
        },
        get muted() {
            return 0 === o.getVolume()
        },
        set muted(e) {
            e ? o.setVolume(0) : o.setVolume(l)
        },
        get remainingTime() {
            return o.getRemainingTime()
        },
        setContentComplete() {
            i && i.contentComplete()
        },
        on(e, t) {
            return n.on(e, t),
            this
        },
        off(e, t) {
            return n.off(e, t),
            this
        }
    };
    return function(e, t, n) {
        if (document.getElementById(e))
            n && n();
        else {
            const t = document.createElement("script");
            t.id = e,
            t.src = "https://imasdk.googleapis.com/js/sdkloader/ima3.js",
            t.onload = () => {
                n && n()
            }
            ,
            document.getElementsByTagName("body")[0].appendChild(t)
        }
    }("vp-ima-sdk", 0, (function() {
        u = google.ima,
        r = new u.AdDisplayContainer(e,h()),
        i = new u.AdsLoader(r),
        i.addEventListener(u.AdsManagerLoadedEvent.Type.ADS_MANAGER_LOADED, _, !1),
        i.addEventListener(u.AdErrorEvent.Type.AD_ERROR, R, !1),
        function() {
            const e = t.videoPlayer.play();
            void 0 !== e && e.then(p).catch(v)
        }()
    }
    )),
    Wf(this, P)
}
function Kf(e, t, n, r) {
    if (!bt(e))
        return e;
    for (var i = -1, o = (t = tn(t, e)).length, s = o - 1, a = e; null != a && ++i < o; ) {
        var u = nn(t[i])
          , c = n;
        if ("__proto__" === u || "constructor" === u || "prototype" === u)
            return e;
        if (i != s) {
            var l = a[u];
            void 0 === (c = r ? r(l, u, a) : void 0) && (c = bt(l) ? l : Gn(t[i + 1]) ? [] : {})
        }
        Nn(a, u, c),
        a = a[u]
    }
    return e
}
function Yf(e, t) {
    return null != e && t in Object(e)
}
function $f(e, t) {
    return function(e, t, n) {
        for (var r = -1, i = t.length, o = {}; ++r < i; ) {
            var s = t[r]
              , a = rn(e, s);
            n(0, s) && Kf(o, tn(s, e), a)
        }
        return o
    }(e, t, (function(t, n) {
        return function(e, t) {
            return null != e && function(e, t, n) {
                for (var r = -1, i = (t = tn(t, e)).length, o = !1; ++r < i; ) {
                    var s = nn(t[r]);
                    if (!(o = null != e && n(e, s)))
                        break;
                    e = e[s]
                }
                return o || ++r != i ? o : !!(i = null == e ? 0 : e.length) && Kn(i) && Gn(s, i) && (at(e) || jn(e))
            }(e, t, Yf)
        }(e, n)
    }
    ))
}
var zf = dt ? dt.isConcatSpreadable : void 0;
function Qf(e) {
    return at(e) || jn(e) || !!(zf && e && e[zf])
}
function Jf(e, t, n, r, i) {
    var o = -1
      , s = e.length;
    for (n || (n = Qf),
    i || (i = []); ++o < s; ) {
        var a = e[o];
        t > 0 && n(a) ? t > 1 ? Jf(a, t - 1, n, r, i) : Ar(i, a) : r || (i[i.length] = a)
    }
    return i
}
function Zf(e) {
    return null != e && e.length ? Jf(e, 1) : []
}
var e_, t_, n_, r_, i_, o_, s_, a_, u_, c_, l_, d_ = function(e) {
    return Ei(pi(e, void 0, Zf), e + "")
}((function(e, t) {
    return null == e ? {} : $f(e, t)
}
)), h_ = function(e, t) {
    return {
        name: e,
        value: void 0 === t ? -1 : t,
        delta: 0,
        entries: [],
        id: "v2-".concat(Date.now(), "-").concat(Math.floor(8999999999999 * Math.random()) + 1e12)
    }
}, f_ = function(e, t) {
    try {
        if (PerformanceObserver.supportedEntryTypes.includes(e)) {
            if ("first-input" === e && !("PerformanceEventTiming"in self))
                return;
            var n = new PerformanceObserver((function(e) {
                return e.getEntries().map(t)
            }
            ));
            return n.observe({
                type: e,
                buffered: !0
            }),
            n
        }
    } catch (e) {}
}, __ = function(e, t) {
    var n = function n(r) {
        "pagehide" !== r.type && "hidden" !== document.visibilityState || (e(r),
        t && (removeEventListener("visibilitychange", n, !0),
        removeEventListener("pagehide", n, !0)))
    };
    addEventListener("visibilitychange", n, !0),
    addEventListener("pagehide", n, !0)
}, p_ = function(e) {
    addEventListener("pageshow", (function(t) {
        t.persisted && e(t)
    }
    ), !0)
}, v_ = function(e, t, n) {
    var r;
    return function(i) {
        t.value >= 0 && (i || n) && (t.delta = t.value - (r || 0),
        (t.delta || void 0 === r) && (r = t.value,
        e(t)))
    }
}, m_ = -1, g_ = function() {
    return "hidden" === document.visibilityState ? 0 : 1 / 0
}, E_ = function() {
    __((function(e) {
        var t = e.timeStamp;
        m_ = t
    }
    ), !0)
}, y_ = function() {
    return m_ < 0 && (m_ = g_(),
    E_(),
    p_((function() {
        setTimeout((function() {
            m_ = g_(),
            E_()
        }
        ), 0)
    }
    ))),
    {
        get firstHiddenTime() {
            return m_
        }
    }
}, T_ = function(e, t) {
    var n, r = y_(), i = h_("FCP"), o = function(e) {
        "first-contentful-paint" === e.name && (a && a.disconnect(),
        e.startTime < r.firstHiddenTime && (i.value = e.startTime,
        i.entries.push(e),
        n(!0)))
    }, s = window.performance && performance.getEntriesByName && performance.getEntriesByName("first-contentful-paint")[0], a = s ? null : f_("paint", o);
    (s || a) && (n = v_(e, i, t),
    s && o(s),
    p_((function(r) {
        i = h_("FCP"),
        n = v_(e, i, t),
        requestAnimationFrame((function() {
            requestAnimationFrame((function() {
                i.value = performance.now() - r.timeStamp,
                n(!0)
            }
            ))
        }
        ))
    }
    )))
}, S_ = !1, b_ = -1, A_ = function(e, t) {
    S_ || (T_((function(e) {
        b_ = e.value
    }
    )),
    S_ = !0);
    var n, r = function(t) {
        b_ > -1 && e(t)
    }, i = h_("CLS", 0), o = 0, s = [], a = function(e) {
        if (!e.hadRecentInput) {
            var t = s[0]
              , r = s[s.length - 1];
            o && e.startTime - r.startTime < 1e3 && e.startTime - t.startTime < 5e3 ? (o += e.value,
            s.push(e)) : (o = e.value,
            s = [e]),
            o > i.value && (i.value = o,
            i.entries = s,
            n())
        }
    }, u = f_("layout-shift", a);
    u && (n = v_(r, i, t),
    __((function() {
        u.takeRecords().map(a),
        n(!0)
    }
    )),
    p_((function() {
        o = 0,
        b_ = -1,
        i = h_("CLS", 0),
        n = v_(r, i, t)
    }
    )))
}, w_ = {
    passive: !0,
    capture: !0
}, I_ = new Date, k_ = function(e, t) {
    e_ || (e_ = t,
    t_ = e,
    n_ = new Date,
    D_(removeEventListener),
    R_())
}, R_ = function() {
    if (t_ >= 0 && t_ < n_ - I_) {
        var e = {
            entryType: "first-input",
            name: e_.type,
            target: e_.target,
            cancelable: e_.cancelable,
            startTime: e_.timeStamp,
            processingStart: e_.timeStamp + t_
        };
        r_.forEach((function(t) {
            t(e)
        }
        )),
        r_ = []
    }
}, P_ = function(e) {
    if (e.cancelable) {
        var t = (e.timeStamp > 1e12 ? new Date : performance.now()) - e.timeStamp;
        "pointerdown" == e.type ? function(e, t) {
            var n = function() {
                k_(e, t),
                i()
            }
              , r = function() {
                i()
            }
              , i = function() {
                removeEventListener("pointerup", n, w_),
                removeEventListener("pointercancel", r, w_)
            };
            addEventListener("pointerup", n, w_),
            addEventListener("pointercancel", r, w_)
        }(t, e) : k_(t, e)
    }
}, D_ = function(e) {
    ["mousedown", "keydown", "touchstart", "pointerdown"].forEach((function(t) {
        return e(t, P_, w_)
    }
    ))
}, L_ = function(e, t) {
    var n, r = y_(), i = h_("FID"), o = function(e) {
        e.startTime < r.firstHiddenTime && (i.value = e.processingStart - e.startTime,
        i.entries.push(e),
        n(!0))
    }, s = f_("first-input", o);
    n = v_(e, i, t),
    s && __((function() {
        s.takeRecords().map(o),
        s.disconnect()
    }
    ), !0),
    s && p_((function() {
        var r;
        i = h_("FID"),
        n = v_(e, i, t),
        r_ = [],
        t_ = -1,
        e_ = null,
        D_(addEventListener),
        r = o,
        r_.push(r),
        R_()
    }
    ))
}, O_ = {}, C_ = function(e, t) {
    var n, r = y_(), i = h_("LCP"), o = function(e) {
        var t = e.startTime;
        t < r.firstHiddenTime && (i.value = t,
        i.entries.push(e),
        n())
    }, s = f_("largest-contentful-paint", o);
    if (s) {
        n = v_(e, i, t);
        var a = function() {
            O_[i.id] || (s.takeRecords().map(o),
            s.disconnect(),
            O_[i.id] = !0,
            n(!0))
        };
        ["keydown", "click"].forEach((function(e) {
            addEventListener(e, a, {
                once: !0,
                capture: !0
            })
        }
        )),
        __(a, !0),
        p_((function(r) {
            i = h_("LCP"),
            n = v_(e, i, t),
            requestAnimationFrame((function() {
                requestAnimationFrame((function() {
                    i.value = performance.now() - r.timeStamp,
                    O_[i.id] = !0,
                    n(!0)
                }
                ))
            }
            ))
        }
        ))
    }
}, N_ = {}, M_ = [], x_ = /acit|ex(?:s|g|n|p|$)|rph|grid|ows|mnc|ntw|ine[ch]|zoo|^ord|itera/i;
function U_(e, t) {
    for (var n in t)
        e[n] = t[n];
    return e
}
function F_(e) {
    var t = e.parentNode;
    t && t.removeChild(e)
}
function V_(e, t, n) {
    var r, i, o, s = {};
    for (o in t)
        "key" == o ? r = t[o] : "ref" == o ? i = t[o] : s[o] = t[o];
    if (arguments.length > 2 && (s.children = arguments.length > 3 ? i_.call(arguments, 2) : n),
    "function" == typeof e && null != e.defaultProps)
        for (o in e.defaultProps)
            void 0 === s[o] && (s[o] = e.defaultProps[o]);
    return j_(e, s, r, i, null)
}
function j_(e, t, n, r, i) {
    var o = {
        type: e,
        props: t,
        key: n,
        ref: r,
        __k: null,
        __: null,
        __b: 0,
        __e: null,
        __d: void 0,
        __c: null,
        __h: null,
        constructor: void 0,
        __v: null == i ? ++s_ : i
    };
    return null == i && null != o_.vnode && o_.vnode(o),
    o
}
function H_(e) {
    return e.children
}
function B_(e, t) {
    this.props = e,
    this.context = t
}
function X_(e, t) {
    if (null == t)
        return e.__ ? X_(e.__, e.__.__k.indexOf(e) + 1) : null;
    for (var n; t < e.__k.length; t++)
        if (null != (n = e.__k[t]) && null != n.__e)
            return n.__e;
    return "function" == typeof e.type ? X_(e) : null
}
function W_(e) {
    var t, n;
    if (null != (e = e.__) && null != e.__c) {
        for (e.__e = e.__c.base = null,
        t = 0; t < e.__k.length; t++)
            if (null != (n = e.__k[t]) && null != n.__e) {
                e.__e = e.__c.base = n.__e;
                break
            }
        return W_(e)
    }
}
function q_(e) {
    (!e.__d && (e.__d = !0) && a_.push(e) && !G_.__r++ || c_ !== o_.debounceRendering) && ((c_ = o_.debounceRendering) || u_)(G_)
}
function G_() {
    for (var e; G_.__r = a_.length; )
        e = a_.sort((function(e, t) {
            return e.__v.__b - t.__v.__b
        }
        )),
        a_ = [],
        e.some((function(e) {
            var t, n, r, i, o, s;
            e.__d && (o = (i = (t = e).__v).__e,
            (s = t.__P) && (n = [],
            (r = U_({}, i)).__v = i.__v + 1,
            tp(s, i, r, t.__n, void 0 !== s.ownerSVGElement, null != i.__h ? [o] : null, n, null == o ? X_(i) : o, i.__h),
            np(n, i),
            i.__e != o && W_(i)))
        }
        ))
}
function K_(e, t, n, r, i, o, s, a, u, c) {
    var l, d, h, f, _, p, v, m = r && r.__k || M_, g = m.length;
    for (n.__k = [],
    l = 0; l < t.length; l++)
        if (null != (f = n.__k[l] = null == (f = t[l]) || "boolean" == typeof f ? null : "string" == typeof f || "number" == typeof f || "bigint" == typeof f ? j_(null, f, null, null, f) : Array.isArray(f) ? j_(H_, {
            children: f
        }, null, null, null) : f.__b > 0 ? j_(f.type, f.props, f.key, null, f.__v) : f)) {
            if (f.__ = n,
            f.__b = n.__b + 1,
            null === (h = m[l]) || h && f.key == h.key && f.type === h.type)
                m[l] = void 0;
            else
                for (d = 0; d < g; d++) {
                    if ((h = m[d]) && f.key == h.key && f.type === h.type) {
                        m[d] = void 0;
                        break
                    }
                    h = null
                }
            tp(e, f, h = h || N_, i, o, s, a, u, c),
            _ = f.__e,
            (d = f.ref) && h.ref != d && (v || (v = []),
            h.ref && v.push(h.ref, null, f),
            v.push(d, f.__c || _, f)),
            null != _ ? (null == p && (p = _),
            "function" == typeof f.type && f.__k === h.__k ? f.__d = u = Y_(f, u, e) : u = z_(e, f, h, m, _, u),
            "function" == typeof n.type && (n.__d = u)) : u && h.__e == u && u.parentNode != e && (u = X_(h))
        }
    for (n.__e = p,
    l = g; l--; )
        null != m[l] && ("function" == typeof n.type && null != m[l].__e && m[l].__e == n.__d && (n.__d = X_(r, l + 1)),
        op(m[l], m[l]));
    if (v)
        for (l = 0; l < v.length; l++)
            ip(v[l], v[++l], v[++l])
}
function Y_(e, t, n) {
    for (var r, i = e.__k, o = 0; i && o < i.length; o++)
        (r = i[o]) && (r.__ = e,
        t = "function" == typeof r.type ? Y_(r, t, n) : z_(n, r, r, i, r.__e, t));
    return t
}
function $_(e, t) {
    return t = t || [],
    null == e || "boolean" == typeof e || (Array.isArray(e) ? e.some((function(e) {
        $_(e, t)
    }
    )) : t.push(e)),
    t
}
function z_(e, t, n, r, i, o) {
    var s, a, u;
    if (void 0 !== t.__d)
        s = t.__d,
        t.__d = void 0;
    else if (null == n || i != o || null == i.parentNode)
        e: if (null == o || o.parentNode !== e)
            e.appendChild(i),
            s = null;
        else {
            for (a = o,
            u = 0; (a = a.nextSibling) && u < r.length; u += 2)
                if (a == i)
                    break e;
            e.insertBefore(i, o),
            s = o
        }
    return void 0 !== s ? s : i.nextSibling
}
function Q_(e, t, n) {
    "-" === t[0] ? e.setProperty(t, n) : e[t] = null == n ? "" : "number" != typeof n || x_.test(t) ? n : n + "px"
}
function J_(e, t, n, r, i) {
    var o;
    e: if ("style" === t)
        if ("string" == typeof n)
            e.style.cssText = n;
        else {
            if ("string" == typeof r && (e.style.cssText = r = ""),
            r)
                for (t in r)
                    n && t in n || Q_(e.style, t, "");
            if (n)
                for (t in n)
                    r && n[t] === r[t] || Q_(e.style, t, n[t])
        }
    else if ("o" === t[0] && "n" === t[1])
        o = t !== (t = t.replace(/Capture$/, "")),
        t = t.toLowerCase()in e ? t.toLowerCase().slice(2) : t.slice(2),
        e.l || (e.l = {}),
        e.l[t + o] = n,
        n ? r || e.addEventListener(t, o ? ep : Z_, o) : e.removeEventListener(t, o ? ep : Z_, o);
    else if ("dangerouslySetInnerHTML" !== t) {
        if (i)
            t = t.replace(/xlink[H:h]/, "h").replace(/sName$/, "s");
        else if ("href" !== t && "list" !== t && "form" !== t && "tabIndex" !== t && "download" !== t && t in e)
            try {
                e[t] = null == n ? "" : n;
                break e
            } catch (e) {}
        "function" == typeof n || (null != n && (!1 !== n || "a" === t[0] && "r" === t[1]) ? e.setAttribute(t, n) : e.removeAttribute(t))
    }
}
function Z_(e) {
    this.l[e.type + !1](o_.event ? o_.event(e) : e)
}
function ep(e) {
    this.l[e.type + !0](o_.event ? o_.event(e) : e)
}
function tp(e, t, n, r, i, o, s, a, u) {
    var c, l, d, h, f, _, p, v, m, g, E, y = t.type;
    if (void 0 !== t.constructor)
        return null;
    null != n.__h && (u = n.__h,
    a = t.__e = n.__e,
    t.__h = null,
    o = [a]),
    (c = o_.__b) && c(t);
    try {
        e: if ("function" == typeof y) {
            if (v = t.props,
            m = (c = y.contextType) && r[c.__c],
            g = c ? m ? m.props.value : c.__ : r,
            n.__c ? p = (l = t.__c = n.__c).__ = l.__E : ("prototype"in y && y.prototype.render ? t.__c = l = new y(v,g) : (t.__c = l = new B_(v,g),
            l.constructor = y,
            l.render = sp),
            m && m.sub(l),
            l.props = v,
            l.state || (l.state = {}),
            l.context = g,
            l.__n = r,
            d = l.__d = !0,
            l.__h = []),
            null == l.__s && (l.__s = l.state),
            null != y.getDerivedStateFromProps && (l.__s == l.state && (l.__s = U_({}, l.__s)),
            U_(l.__s, y.getDerivedStateFromProps(v, l.__s))),
            h = l.props,
            f = l.state,
            d)
                null == y.getDerivedStateFromProps && null != l.componentWillMount && l.componentWillMount(),
                null != l.componentDidMount && l.__h.push(l.componentDidMount);
            else {
                if (null == y.getDerivedStateFromProps && v !== h && null != l.componentWillReceiveProps && l.componentWillReceiveProps(v, g),
                !l.__e && null != l.shouldComponentUpdate && !1 === l.shouldComponentUpdate(v, l.__s, g) || t.__v === n.__v) {
                    l.props = v,
                    l.state = l.__s,
                    t.__v !== n.__v && (l.__d = !1),
                    l.__v = t,
                    t.__e = n.__e,
                    t.__k = n.__k,
                    t.__k.forEach((function(e) {
                        e && (e.__ = t)
                    }
                    )),
                    l.__h.length && s.push(l);
                    break e
                }
                null != l.componentWillUpdate && l.componentWillUpdate(v, l.__s, g),
                null != l.componentDidUpdate && l.__h.push((function() {
                    l.componentDidUpdate(h, f, _)
                }
                ))
            }
            l.context = g,
            l.props = v,
            l.state = l.__s,
            (c = o_.__r) && c(t),
            l.__d = !1,
            l.__v = t,
            l.__P = e,
            c = l.render(l.props, l.state, l.context),
            l.state = l.__s,
            null != l.getChildContext && (r = U_(U_({}, r), l.getChildContext())),
            d || null == l.getSnapshotBeforeUpdate || (_ = l.getSnapshotBeforeUpdate(h, f)),
            E = null != c && c.type === H_ && null == c.key ? c.props.children : c,
            K_(e, Array.isArray(E) ? E : [E], t, n, r, i, o, s, a, u),
            l.base = t.__e,
            t.__h = null,
            l.__h.length && s.push(l),
            p && (l.__E = l.__ = null),
            l.__e = !1
        } else
            null == o && t.__v === n.__v ? (t.__k = n.__k,
            t.__e = n.__e) : t.__e = rp(n.__e, t, n, r, i, o, s, u);
        (c = o_.diffed) && c(t)
    } catch (e) {
        t.__v = null,
        (u || null != o) && (t.__e = a,
        t.__h = !!u,
        o[o.indexOf(a)] = null),
        o_.__e(e, t, n)
    }
}
function np(e, t) {
    o_.__c && o_.__c(t, e),
    e.some((function(t) {
        try {
            e = t.__h,
            t.__h = [],
            e.some((function(e) {
                e.call(t)
            }
            ))
        } catch (e) {
            o_.__e(e, t.__v)
        }
    }
    ))
}
function rp(e, t, n, r, i, o, s, a) {
    var u, c, l, d = n.props, h = t.props, f = t.type, _ = 0;
    if ("svg" === f && (i = !0),
    null != o)
        for (; _ < o.length; _++)
            if ((u = o[_]) && "setAttribute"in u == !!f && (f ? u.localName === f : 3 === u.nodeType)) {
                e = u,
                o[_] = null;
                break
            }
    if (null == e) {
        if (null === f)
            return document.createTextNode(h);
        e = i ? document.createElementNS("http://www.w3.org/2000/svg", f) : document.createElement(f, h.is && h),
        o = null,
        a = !1
    }
    if (null === f)
        d === h || a && e.data === h || (e.data = h);
    else {
        if (o = o && i_.call(e.childNodes),
        c = (d = n.props || N_).dangerouslySetInnerHTML,
        l = h.dangerouslySetInnerHTML,
        !a) {
            if (null != o)
                for (d = {},
                _ = 0; _ < e.attributes.length; _++)
                    d[e.attributes[_].name] = e.attributes[_].value;
            (l || c) && (l && (c && l.__html == c.__html || l.__html === e.innerHTML) || (e.innerHTML = l && l.__html || ""))
        }
        if (function(e, t, n, r, i) {
            var o;
            for (o in n)
                "children" === o || "key" === o || o in t || J_(e, o, null, n[o], r);
            for (o in t)
                i && "function" != typeof t[o] || "children" === o || "key" === o || "value" === o || "checked" === o || n[o] === t[o] || J_(e, o, t[o], n[o], r)
        }(e, h, d, i, a),
        l)
            t.__k = [];
        else if (_ = t.props.children,
        K_(e, Array.isArray(_) ? _ : [_], t, n, r, i && "foreignObject" !== f, o, s, o ? o[0] : n.__k && X_(n, 0), a),
        null != o)
            for (_ = o.length; _--; )
                null != o[_] && F_(o[_]);
        a || ("value"in h && void 0 !== (_ = h.value) && (_ !== e.value || "progress" === f && !_ || "option" === f && _ !== d.value) && J_(e, "value", _, d.value, !1),
        "checked"in h && void 0 !== (_ = h.checked) && _ !== e.checked && J_(e, "checked", _, d.checked, !1))
    }
    return e
}
function ip(e, t, n) {
    try {
        "function" == typeof e ? e(t) : e.current = t
    } catch (e) {
        o_.__e(e, n)
    }
}
function op(e, t, n) {
    var r, i;
    if (o_.unmount && o_.unmount(e),
    (r = e.ref) && (r.current && r.current !== e.__e || ip(r, null, t)),
    null != (r = e.__c)) {
        if (r.componentWillUnmount)
            try {
                r.componentWillUnmount()
            } catch (e) {
                o_.__e(e, t)
            }
        r.base = r.__P = null
    }
    if (r = e.__k)
        for (i = 0; i < r.length; i++)
            r[i] && op(r[i], t, "function" != typeof e.type);
    n || null == e.__e || F_(e.__e),
    e.__e = e.__d = void 0
}
function sp(e, t, n) {
    return this.constructor(e, n)
}
function ap(e, t, n) {
    var r, i, o;
    o_.__ && o_.__(e, t),
    i = (r = "function" == typeof n) ? null : n && n.__k || t.__k,
    o = [],
    tp(t, e = (!r && n || t).__k = V_(H_, null, [e]), i || N_, N_, void 0 !== t.ownerSVGElement, !r && n ? [n] : i ? null : t.firstChild ? i_.call(t.childNodes) : null, o, !r && n ? n : i ? i.__e : t.firstChild, r),
    np(o, e)
}
function up(e, t) {
    ap(e, t, up)
}
function cp(e, t, n) {
    var r, i, o, s = U_({}, e.props);
    for (o in t)
        "key" == o ? r = t[o] : "ref" == o ? i = t[o] : s[o] = t[o];
    return arguments.length > 2 && (s.children = arguments.length > 3 ? i_.call(arguments, 2) : n),
    j_(e.type, s, r || e.key, i || e.ref, null)
}
function lp(e, t) {
    var n = {
        __c: t = "__cC" + l_++,
        __: e,
        Consumer: function(e, t) {
            return e.children(t)
        },
        Provider: function(e) {
            var n, r;
            return this.getChildContext || (n = [],
            (r = {})[t] = this,
            this.getChildContext = function() {
                return r
            }
            ,
            this.shouldComponentUpdate = function(e) {
                this.props.value !== e.value && n.some(q_)
            }
            ,
            this.sub = function(e) {
                n.push(e);
                var t = e.componentWillUnmount;
                e.componentWillUnmount = function() {
                    n.splice(n.indexOf(e), 1),
                    t && t.call(e)
                }
            }
            ),
            e.children
        }
    };
    return n.Provider.__ = n.Consumer.contextType = n
}
i_ = M_.slice,
o_ = {
    __e: function(e, t) {
        for (var n, r, i; t = t.__; )
            if ((n = t.__c) && !n.__)
                try {
                    if ((r = n.constructor) && null != r.getDerivedStateFromError && (n.setState(r.getDerivedStateFromError(e)),
                    i = n.__d),
                    null != n.componentDidCatch && (n.componentDidCatch(e),
                    i = n.__d),
                    i)
                        return n.__E = n
                } catch (t) {
                    e = t
                }
        throw e
    }
},
s_ = 0,
B_.prototype.setState = function(e, t) {
    var n;
    n = null != this.__s && this.__s !== this.state ? this.__s : this.__s = U_({}, this.state),
    "function" == typeof e && (e = e(U_({}, n), this.props)),
    e && U_(n, e),
    null != e && this.__v && (t && this.__h.push(t),
    q_(this))
}
,
B_.prototype.forceUpdate = function(e) {
    this.__v && (this.__e = !0,
    e && this.__h.push(e),
    q_(this))
}
,
B_.prototype.render = H_,
a_ = [],
u_ = "function" == typeof Promise ? Promise.prototype.then.bind(Promise.resolve()) : setTimeout,
G_.__r = 0,
l_ = 0;
var dp, hp, fp, _p = 0, pp = [], vp = o_.__b, mp = o_.__r, gp = o_.diffed, Ep = o_.__c, yp = o_.unmount;
function Tp(e, t) {
    o_.__h && o_.__h(hp, e, _p || t),
    _p = 0;
    var n = hp.__H || (hp.__H = {
        __: [],
        __h: []
    });
    return e >= n.__.length && n.__.push({}),
    n.__[e]
}
function Sp(e) {
    return _p = 1,
    bp(Up, e)
}
function bp(e, t, n) {
    var r = Tp(dp++, 2);
    return r.t = e,
    r.__c || (r.__ = [n ? n(t) : Up(void 0, t), function(e) {
        var t = r.t(r.__[0], e);
        r.__[0] !== t && (r.__ = [t, r.__[1]],
        r.__c.setState({}))
    }
    ],
    r.__c = hp),
    r.__
}
function Ap(e, t) {
    var n = Tp(dp++, 3);
    !o_.__s && xp(n.__H, t) && (n.__ = e,
    n.__H = t,
    hp.__H.__h.push(n))
}
function wp(e, t) {
    var n = Tp(dp++, 4);
    !o_.__s && xp(n.__H, t) && (n.__ = e,
    n.__H = t,
    hp.__h.push(n))
}
function Ip(e) {
    return _p = 5,
    kp((function() {
        return {
            current: e
        }
    }
    ), [])
}
function kp(e, t) {
    var n = Tp(dp++, 7);
    return xp(n.__H, t) && (n.__ = e(),
    n.__H = t,
    n.__h = e),
    n.__
}
function Rp(e, t) {
    return _p = 8,
    kp((function() {
        return e
    }
    ), t)
}
function Pp(e) {
    var t = hp.context[e.__c]
      , n = Tp(dp++, 9);
    return n.c = e,
    t ? (null == n.__ && (n.__ = !0,
    t.sub(hp)),
    t.props.value) : e.__
}
function Dp(e, t) {
    o_.useDebugValue && o_.useDebugValue(t ? t(e) : e)
}
function Lp(e) {
    var t = Tp(dp++, 10)
      , n = Sp();
    return t.__ = e,
    hp.componentDidCatch || (hp.componentDidCatch = function(e) {
        t.__ && t.__(e),
        n[1](e)
    }
    ),
    [n[0], function() {
        n[1](void 0)
    }
    ]
}
function Op() {
    for (var e; e = pp.shift(); )
        if (e.__P)
            try {
                e.__H.__h.forEach(Np),
                e.__H.__h.forEach(Mp),
                e.__H.__h = []
            } catch (p_) {
                e.__H.__h = [],
                o_.__e(p_, e.__v)
            }
}
o_.__b = function(e) {
    hp = null,
    vp && vp(e)
}
,
o_.__r = function(e) {
    mp && mp(e),
    dp = 0;
    var t = (hp = e.__c).__H;
    t && (t.__h.forEach(Np),
    t.__h.forEach(Mp),
    t.__h = [])
}
,
o_.diffed = function(e) {
    gp && gp(e);
    var t = e.__c;
    t && t.__H && t.__H.__h.length && (1 !== pp.push(t) && fp === o_.requestAnimationFrame || ((fp = o_.requestAnimationFrame) || function(e) {
        var t, n = function() {
            clearTimeout(r),
            Cp && cancelAnimationFrame(t),
            setTimeout(e)
        }, r = setTimeout(n, 100);
        Cp && (t = requestAnimationFrame(n))
    }
    )(Op)),
    hp = null
}
,
o_.__c = function(e, t) {
    t.some((function(e) {
        try {
            e.__h.forEach(Np),
            e.__h = e.__h.filter((function(e) {
                return !e.__ || Mp(e)
            }
            ))
        } catch (h_) {
            t.some((function(e) {
                e.__h && (e.__h = [])
            }
            )),
            t = [],
            o_.__e(h_, e.__v)
        }
    }
    )),
    Ep && Ep(e, t)
}
,
o_.unmount = function(e) {
    yp && yp(e);
    var t, n = e.__c;
    n && n.__H && (n.__H.__.forEach((function(e) {
        try {
            Np(e)
        } catch (e) {
            t = e
        }
    }
    )),
    t && o_.__e(t, n.__v))
}
;
var Cp = "function" == typeof requestAnimationFrame;
function Np(e) {
    var t = hp
      , n = e.__c;
    "function" == typeof n && (e.__c = void 0,
    n()),
    hp = t
}
function Mp(e) {
    var t = hp;
    e.__c = e.__(),
    hp = t
}
function xp(e, t) {
    return !e || e.length !== t.length || t.some((function(t, n) {
        return t !== e[n]
    }
    ))
}
function Up(e, t) {
    return "function" == typeof t ? t(e) : t
}
function Fp() {
    return Fp = Object.assign ? Object.assign.bind() : function(e) {
        for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var r in n)
                Object.prototype.hasOwnProperty.call(n, r) && (e[r] = n[r])
        }
        return e
    }
    ,
    Fp.apply(this, arguments)
}
function Vp(e, t) {
    return Vp = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(e, t) {
        return e.__proto__ = t,
        e
    }
    ,
    Vp(e, t)
}
var jp, Hp, Bp, Xp = function(e) {
    var t, n;
    function r() {
        return e.apply(this, arguments) || this
    }
    n = e,
    (t = r).prototype = Object.create(n.prototype),
    t.prototype.constructor = t,
    Vp(t, n);
    var i = r.prototype;
    return i.componentDidMount = function() {
        this.props.nodeRef.current = this.base
    }
    ,
    i.componentWillUnmount = function() {
        this.props.nodeRef.current = void 0
    }
    ,
    i.render = function() {
        return V_(H_, {}, this.props.children)
    }
    ,
    r
}(B_);
!function(e) {
    e.APPEAR = "appear",
    e.APPEAR_ACTIVE = "appearActive",
    e.APPEAR_DONE = "appearDone",
    e.ENTER = "enter",
    e.ENTER_ACTIVE = "enterActive",
    e.ENTER_DONE = "enterDone",
    e.EXIT = "exit",
    e.EXIT_ACTIVE = "exitActive",
    e.EXIT_DONE = "exitDone"
}(Hp || (Hp = {})),
function(e) {
    e.ENTER = "onEnter",
    e.ENTERING = "onEntering",
    e.ENTERED = "onEntered",
    e.EXIT = "onExit",
    e.EXITING = "onExiting",
    e.EXITED = "onExited"
}(Bp || (Bp = {}));
var Wp = ((jp = {})[Hp.APPEAR] = [Bp.ENTER, Hp.APPEAR_ACTIVE],
jp[Hp.APPEAR_ACTIVE] = [Bp.ENTERING, Hp.APPEAR_DONE, !0],
jp[Hp.APPEAR_DONE] = [Bp.ENTERED],
jp[Hp.ENTER] = [Bp.ENTER, Hp.ENTER_ACTIVE],
jp[Hp.ENTER_ACTIVE] = [Bp.ENTERING, Hp.ENTER_DONE, !0],
jp[Hp.ENTER_DONE] = [Bp.ENTERED],
jp[Hp.EXIT] = [Bp.EXIT, Hp.EXIT_ACTIVE],
jp[Hp.EXIT_ACTIVE] = [Bp.EXITING, Hp.EXIT_DONE, !0],
jp[Hp.EXIT_DONE] = [Bp.EXITED],
jp);
function qp(e) {
    var t = e.children
      , n = e.in
      , r = void 0 !== n && n
      , i = e.appear
      , o = void 0 !== i && i
      , s = e.enter
      , a = void 0 === s || s
      , u = e.exit
      , c = void 0 === u || u
      , l = e.duration
      , d = void 0 === l ? 500 : l
      , h = e.alwaysMounted
      , f = void 0 !== h && h
      , _ = e.addEndListener
      , p = Ip()
      , v = Ip()
      , m = !1
      , g = Sp((function() {
        return m = !0,
        r ? o ? Hp.APPEAR : Hp.APPEAR_DONE : Hp.EXIT_DONE
    }
    ))
      , E = g[0]
      , y = g[1];
    Ap((function() {
        var t = window
          , n = t.setTimeout
          , r = t.clearTimeout
          , i = Wp[E]
          , o = i[1]
          , s = i[2]
          , a = e[i[0]];
        return null == a || a(p.current),
        o && (s ? _ ? _(p.current, (function() {
            return y(o)
        }
        )) : v.current = n(y, d, o) : y(o)),
        function() {
            r(v.current)
        }
    }
    ), [E, d]),
    wp((function() {
        m || y(r ? a ? Hp.ENTER : Hp.ENTER_DONE : c ? Hp.EXIT : Hp.EXIT_DONE)
    }
    ), [r]);
    var T = kp((function() {
        var e = {};
        return Object.keys(Wp).forEach((function(t) {
            e[t] = E === t
        }
        )),
        e
    }
    ), [E]);
    return f || (c ? E !== Hp.EXIT_DONE : r) ? V_(Xp, {
        nodeRef: p,
        children: t(T, E)
    }) : null
}
var Gp, Kp = ["children", "styles"];
function Yp(e) {
    var t = e.children
      , n = e.styles
      , r = function(e, t) {
        if (null == e)
            return {};
        var n, r, i = {}, o = Object.keys(e);
        for (r = 0; r < o.length; r++)
            t.indexOf(n = o[r]) >= 0 || (i[n] = e[n]);
        return i
    }(e, Kp);
    return V_(qp, r, (function(e, r) {
        var i = t.props.style
          , o = kp((function() {
            return Fp({}, function(e, t) {
                var n = t[e];
                switch (e) {
                case Hp.APPEAR_ACTIVE:
                    return Fp({}, t[Hp.APPEAR], n);
                case Hp.ENTER_ACTIVE:
                    return Fp({}, t[Hp.ENTER], n);
                case Hp.EXIT_ACTIVE:
                    return Fp({}, t[Hp.EXIT], n);
                default:
                    return n
                }
            }(r, n), i)
        }
        ), [i, n, r]);
        return cp(t, {
            style: o
        })
    }
    ))
}
function $p(e, t) {
    for (var n in t)
        e[n] = t[n];
    return e
}
function zp(e, t) {
    for (var n in e)
        if ("__source" !== n && !(n in t))
            return !0;
    for (var r in t)
        if ("__source" !== r && e[r] !== t[r])
            return !0;
    return !1
}
function Qp(e) {
    this.props = e
}
(Gp = {})[Hp.APPEAR] = "-appear",
Gp[Hp.APPEAR_ACTIVE] = "-appear-active",
Gp[Hp.APPEAR_DONE] = "-appear-done",
Gp[Hp.ENTER] = "-enter",
Gp[Hp.ENTER_ACTIVE] = "-enter-active",
Gp[Hp.ENTER_DONE] = "-enter-done",
Gp[Hp.EXIT] = "-exit",
Gp[Hp.EXIT_ACTIVE] = "-exit-active",
Gp[Hp.EXIT_DONE] = "-exit-done",
(Qp.prototype = new B_).isPureReactComponent = !0,
Qp.prototype.shouldComponentUpdate = function(e, t) {
    return zp(this.props, e) || zp(this.state, t)
}
;
var Jp = o_.__b;
o_.__b = function(e) {
    e.type && e.type.__f && e.ref && (e.props.ref = e.ref,
    e.ref = null),
    Jp && Jp(e)
}
;
var Zp = "undefined" != typeof Symbol && Symbol.for && Symbol.for("react.forward_ref") || 3911;
function ev(e) {
    function t(t, n) {
        var r = $p({}, t);
        return delete r.ref,
        e(r, (n = t.ref || n) && ("object" != typeof n || "current"in n) ? n : null)
    }
    return t.$$typeof = Zp,
    t.render = t,
    t.prototype.isReactComponent = t.__f = !0,
    t.displayName = "ForwardRef(" + (e.displayName || e.name) + ")",
    t
}
var tv = function(e, t) {
    return null == e ? null : $_($_(e).map(t))
}
  , nv = {
    map: tv,
    forEach: tv,
    count: function(e) {
        return e ? $_(e).length : 0
    },
    only: function(e) {
        var t = $_(e);
        if (1 !== t.length)
            throw "Children.only";
        return t[0]
    },
    toArray: $_
}
  , rv = o_.__e;
o_.__e = function(e, t, n) {
    if (e.then)
        for (var r, i = t; i = i.__; )
            if ((r = i.__c) && r.__c)
                return null == t.__e && (t.__e = n.__e,
                t.__k = n.__k),
                r.__c(e, t);
    rv(e, t, n)
}
;
var iv = o_.unmount;
function ov() {
    this.__u = 0,
    this.t = null,
    this.__b = null
}
function sv(e) {
    var t = e.__.__c;
    return t && t.__e && t.__e(e)
}
function av() {
    this.u = null,
    this.o = null
}
o_.unmount = function(e) {
    var t = e.__c;
    t && t.__R && t.__R(),
    t && !0 === e.__h && (e.type = null),
    iv && iv(e)
}
,
(ov.prototype = new B_).__c = function(e, t) {
    var n = t.__c
      , r = this;
    null == r.t && (r.t = []),
    r.t.push(n);
    var i = sv(r.__v)
      , o = !1
      , s = function() {
        o || (o = !0,
        n.__R = null,
        i ? i(a) : a())
    };
    n.__R = s;
    var a = function() {
        if (!--r.__u) {
            if (r.state.__e) {
                var e = r.state.__e;
                r.__v.__k[0] = function e(t, n, r) {
                    return t && (t.__v = null,
                    t.__k = t.__k && t.__k.map((function(t) {
                        return e(t, n, r)
                    }
                    )),
                    t.__c && t.__c.__P === n && (t.__e && r.insertBefore(t.__e, t.__d),
                    t.__c.__e = !0,
                    t.__c.__P = r)),
                    t
                }(e, e.__c.__P, e.__c.__O)
            }
            var t;
            for (r.setState({
                __e: r.__b = null
            }); t = r.t.pop(); )
                t.forceUpdate()
        }
    }
      , u = !0 === t.__h;
    r.__u++ || u || r.setState({
        __e: r.__b = r.__v.__k[0]
    }),
    e.then(s, s)
}
,
ov.prototype.componentWillUnmount = function() {
    this.t = []
}
,
ov.prototype.render = function(e, t) {
    if (this.__b) {
        if (this.__v.__k) {
            var n = document.createElement("div")
              , r = this.__v.__k[0].__c;
            this.__v.__k[0] = function e(t, n, r) {
                return t && (t.__c && t.__c.__H && (t.__c.__H.__.forEach((function(e) {
                    "function" == typeof e.__c && e.__c()
                }
                )),
                t.__c.__H = null),
                null != (t = $p({}, t)).__c && (t.__c.__P === r && (t.__c.__P = n),
                t.__c = null),
                t.__k = t.__k && t.__k.map((function(t) {
                    return e(t, n, r)
                }
                ))),
                t
            }(this.__b, n, r.__O = r.__P)
        }
        this.__b = null
    }
    var i = t.__e && V_(H_, null, e.fallback);
    return i && (i.__h = null),
    [V_(H_, null, t.__e ? null : e.children), i]
}
;
var uv = function(e, t, n) {
    if (++n[1] === n[0] && e.o.delete(t),
    e.props.revealOrder && ("t" !== e.props.revealOrder[0] || !e.o.size))
        for (n = e.u; n; ) {
            for (; n.length > 3; )
                n.pop()();
            if (n[1] < n[0])
                break;
            e.u = n = n[2]
        }
};
function cv(e) {
    return this.getChildContext = function() {
        return e.context
    }
    ,
    e.children
}
function lv(e) {
    var t = this
      , n = e.i;
    t.componentWillUnmount = function() {
        ap(null, t.l),
        t.l = null,
        t.i = null
    }
    ,
    t.i && t.i !== n && t.componentWillUnmount(),
    e.__v ? (t.l || (t.i = n,
    t.l = {
        nodeType: 1,
        parentNode: n,
        childNodes: [],
        appendChild: function(e) {
            this.childNodes.push(e),
            t.i.appendChild(e)
        },
        insertBefore: function(e, n) {
            this.childNodes.push(e),
            t.i.appendChild(e)
        },
        removeChild: function(e) {
            this.childNodes.splice(this.childNodes.indexOf(e) >>> 1, 1),
            t.i.removeChild(e)
        }
    }),
    ap(V_(cv, {
        context: t.context
    }, e.__v), t.l)) : t.l && t.componentWillUnmount()
}
function dv(e, t) {
    return V_(lv, {
        __v: e,
        i: t
    })
}
(av.prototype = new B_).__e = function(e) {
    var t = this
      , n = sv(t.__v)
      , r = t.o.get(e);
    return r[0]++,
    function(i) {
        var o = function() {
            t.props.revealOrder ? (r.push(i),
            uv(t, e, r)) : i()
        };
        n ? n(o) : o()
    }
}
,
av.prototype.render = function(e) {
    this.u = null,
    this.o = new Map;
    var t = $_(e.children);
    e.revealOrder && "b" === e.revealOrder[0] && t.reverse();
    for (var n = t.length; n--; )
        this.o.set(t[n], this.u = [1, 0, this.u]);
    return e.children
}
,
av.prototype.componentDidUpdate = av.prototype.componentDidMount = function() {
    var e = this;
    this.o.forEach((function(t, n) {
        uv(e, n, t)
    }
    ))
}
;
var hv = "undefined" != typeof Symbol && Symbol.for && Symbol.for("react.element") || 60103
  , fv = /^(?:accent|alignment|arabic|baseline|cap|clip(?!PathU)|color|dominant|fill|flood|font|glyph(?!R)|horiz|marker(?!H|W|U)|overline|paint|stop|strikethrough|stroke|text(?!L)|underline|unicode|units|v|vector|vert|word|writing|x(?!C))[A-Z]/
  , _v = "undefined" != typeof document
  , pv = function(e) {
    return ("undefined" != typeof Symbol && "symbol" == typeof Symbol() ? /fil|che|rad/i : /fil|che|ra/i).test(e)
};
B_.prototype.isReactComponent = {},
["componentWillMount", "componentWillReceiveProps", "componentWillUpdate"].forEach((function(e) {
    Object.defineProperty(B_.prototype, e, {
        configurable: !0,
        get: function() {
            return this["UNSAFE_" + e]
        },
        set: function(t) {
            Object.defineProperty(this, e, {
                configurable: !0,
                writable: !0,
                value: t
            })
        }
    })
}
));
var vv = o_.event;
function mv() {}
function gv() {
    return this.cancelBubble
}
function Ev() {
    return this.defaultPrevented
}
o_.event = function(e) {
    return vv && (e = vv(e)),
    e.persist = mv,
    e.isPropagationStopped = gv,
    e.isDefaultPrevented = Ev,
    e.nativeEvent = e
}
;
var yv, Tv = {
    configurable: !0,
    get: function() {
        return this.class
    }
}, Sv = o_.vnode;
o_.vnode = function(e) {
    var t = e.type
      , n = e.props
      , r = n;
    if ("string" == typeof t) {
        var i = -1 === t.indexOf("-");
        for (var o in r = {},
        n) {
            var s = n[o];
            _v && "children" === o && "noscript" === t || "value" === o && "defaultValue"in n && null == s || ("defaultValue" === o && "value"in n && null == n.value ? o = "value" : "download" === o && !0 === s ? s = "" : /ondoubleclick/i.test(o) ? o = "ondblclick" : /^onchange(textarea|input)/i.test(o + t) && !pv(n.type) ? o = "oninput" : /^onfocus$/i.test(o) ? o = "onfocusin" : /^onblur$/i.test(o) ? o = "onfocusout" : /^on(Ani|Tra|Tou|BeforeInp|Compo)/.test(o) ? o = o.toLowerCase() : i && fv.test(o) ? o = o.replace(/[A-Z0-9]/, "-$&").toLowerCase() : null === s && (s = void 0),
            r[o] = s)
        }
        "select" == t && r.multiple && Array.isArray(r.value) && (r.value = $_(n.children).forEach((function(e) {
            e.props.selected = -1 != r.value.indexOf(e.props.value)
        }
        ))),
        "select" == t && null != r.defaultValue && (r.value = $_(n.children).forEach((function(e) {
            e.props.selected = r.multiple ? -1 != r.defaultValue.indexOf(e.props.value) : r.defaultValue == e.props.value
        }
        ))),
        e.props = r,
        n.class != n.className && (Tv.enumerable = "className"in n,
        null != n.className && (r.class = n.className),
        Object.defineProperty(r, "className", Tv))
    }
    e.$$typeof = hv,
    Sv && Sv(e)
}
;
var bv = o_.__r;
o_.__r = function(e) {
    bv && bv(e),
    yv = e.__c
}
;
var Av = {
    ReactCurrentDispatcher: {
        current: {
            readContext: function(e) {
                return yv.__n[e.__c].props.value
            }
        }
    }
};
function wv(e) {
    return !!e && e.$$typeof === hv
}
var Iv = {
    useState: Sp,
    useReducer: bp,
    useEffect: Ap,
    useLayoutEffect: wp,
    useRef: Ip,
    useImperativeHandle: function(e, t, n) {
        _p = 6,
        wp((function() {
            "function" == typeof e ? e(t()) : e && (e.current = t())
        }
        ), null == n ? n : n.concat(e))
    },
    useMemo: kp,
    useCallback: Rp,
    useContext: Pp,
    useDebugValue: Dp,
    version: "17.0.2",
    Children: nv,
    render: function(e, t, n) {
        return null == t.__k && (t.textContent = ""),
        ap(e, t),
        "function" == typeof n && n(),
        e ? e.__c : null
    },
    hydrate: function(e, t, n) {
        return up(e, t),
        "function" == typeof n && n(),
        e ? e.__c : null
    },
    unmountComponentAtNode: function(e) {
        return !!e.__k && (ap(null, e),
        !0)
    },
    createPortal: dv,
    createElement: V_,
    createContext: lp,
    createFactory: function(e) {
        return V_.bind(null, e)
    },
    cloneElement: function(e) {
        return wv(e) ? cp.apply(null, arguments) : e
    },
    createRef: function() {
        return {
            current: null
        }
    },
    Fragment: H_,
    isValidElement: wv,
    findDOMNode: function(e) {
        return e && (e.base || 1 === e.nodeType && e) || null
    },
    Component: B_,
    PureComponent: Qp,
    memo: function(e, t) {
        function n(e) {
            var n = this.props.ref
              , r = n == e.ref;
            return !r && n && (n.call ? n(null) : n.current = null),
            t ? !t(this.props, e) || !r : zp(this.props, e)
        }
        function r(t) {
            return this.shouldComponentUpdate = n,
            V_(e, t)
        }
        return r.displayName = "Memo(" + (e.displayName || e.name) + ")",
        r.prototype.isReactComponent = !0,
        r.__f = !0,
        r
    },
    forwardRef: ev,
    flushSync: function(e, t) {
        return e(t)
    },
    unstable_batchedUpdates: function(e, t) {
        return e(t)
    },
    StrictMode: H_,
    Suspense: ov,
    SuspenseList: av,
    lazy: function(e) {
        var t, n, r;
        function i(i) {
            if (t || (t = e()).then((function(e) {
                n = e.default || e
            }
            ), (function(e) {
                r = e
            }
            )),
            r)
                throw r;
            if (!n)
                throw t;
            return V_(n, i)
        }
        return i.displayName = "Lazy",
        i.__f = !0,
        i
    },
    __SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED: Av
};
const kv = "undefined" == typeof window || !window.navigator || /ServerSideRendering|^Deno\//.test(window.navigator.userAgent) ? Ap : wp;
function Rv(e) {
    const t = "function" == typeof e ? function(e) {
        let t;
        const n = new Set
          , r = (e, r) => {
            const i = "function" == typeof e ? e(t) : e;
            if (i !== t) {
                const e = t;
                t = r ? i : Object.assign({}, t, i),
                n.forEach((n => n(t, e)))
            }
        }
          , i = () => t
          , o = {
            setState: r,
            getState: i,
            subscribe: (e, r, o) => r || o ? ( (e, r=i, o=Object.is) => {
                let s = r(t);
                function a() {
                    const n = r(t);
                    if (!o(s, n)) {
                        const t = s;
                        e(s = n, t)
                    }
                }
                return n.add(a),
                () => n.delete(a)
            }
            )(e, r, o) : (n.add(e),
            () => n.delete(e)),
            destroy: () => n.clear()
        };
        return t = e(r, i, o),
        o
    }(e) : e
      , n = (e=t.getState, n=Object.is) => {
        const [,r] = bp((e => e + 1), 0)
          , i = t.getState()
          , o = Ip(i)
          , s = Ip(e)
          , a = Ip(n)
          , u = Ip(!1)
          , c = Ip();
        let l;
        void 0 === c.current && (c.current = e(i));
        let d = !1;
        (o.current !== i || s.current !== e || a.current !== n || u.current) && (l = e(i),
        d = !n(c.current, l)),
        kv(( () => {
            d && (c.current = l),
            o.current = i,
            s.current = e,
            a.current = n,
            u.current = !1
        }
        ));
        const h = Ip(i);
        kv(( () => {
            const e = () => {
                try {
                    const e = t.getState()
                      , n = s.current(e);
                    a.current(c.current, n) || (o.current = e,
                    c.current = n,
                    r())
                } catch (e) {
                    u.current = !0,
                    r()
                }
            }
              , n = t.subscribe(e);
            return t.getState() !== h.current && e(),
            n
        }
        ), []);
        const f = d ? l : c.current;
        return Dp(f),
        f
    }
    ;
    return Object.assign(n, t),
    n[Symbol.iterator] = function() {
        const e = [n, t];
        return {
            next() {
                const t = e.length <= 0;
                return {
                    value: e.shift(),
                    done: t
                }
            }
        }
    }
    ,
    n
}
function Pv() {
    const e = lp(void 0);
    return {
        Provider: ({initialStore: t, createStore: n, children: r}) => {
            const i = Ip();
            return i.current || (t && (n || (n = () => t)),
            i.current = n()),
            V_(e.Provider, {
                value: i.current
            }, r)
        }
        ,
        useStore: (t, n=Object.is) => {
            const r = Pp(e);
            if (!r)
                throw new Error("Seems like you have not used zustand provider as an ancestor.");
            return r(t, n)
        }
        ,
        useStoreApi: () => {
            const t = Pp(e);
            if (!t)
                throw new Error("Seems like you have not used zustand provider as an ancestor.");
            return kp(( () => ({
                getState: t.getState,
                setState: t.setState,
                subscribe: t.subscribe,
                destroy: t.destroy
            })), [t])
        }
    }
}
const Dv = e => (t, n, r) => {
    const i = r.subscribe;
    return r.subscribe = (e, t, n) => {
        let o = e;
        if (t) {
            const i = (null == n ? void 0 : n.equalityFn) || Object.is;
            let s = e(r.getState());
            o = n => {
                const r = e(n);
                if (!i(s, r)) {
                    const e = s;
                    t(s = r, e)
                }
            }
            ,
            (null == n ? void 0 : n.fireImmediately) && t(s, s)
        }
        return i(o)
    }
    ,
    e(t, n, r)
}
;
var Lv = 0;
function Ov(e, t, n, r, i) {
    var o, s, a = {};
    for (s in t)
        "ref" == s ? o = t[s] : a[s] = t[s];
    var u = {
        type: e,
        props: a,
        key: n,
        ref: o,
        __k: null,
        __: null,
        __b: 0,
        __e: null,
        __d: void 0,
        __c: null,
        __h: null,
        constructor: void 0,
        __v: --Lv,
        __source: r,
        __self: i
    };
    if ("function" == typeof e && (o = e.defaultProps))
        for (s in o)
            void 0 === a[s] && (a[s] = o[s]);
    return o_.vnode && o_.vnode(u),
    u
}
function Cv(e) {
    var t = -1
      , n = null == e ? 0 : e.length;
    for (this.__data__ = new Gt; ++t < n; )
        this.add(e[t])
}
function Nv(e, t) {
    for (var n = -1, r = null == e ? 0 : e.length; ++n < r; )
        if (t(e[n], n, e))
            return !0;
    return !1
}
function Mv(e, t) {
    return e.has(t)
}
function xv(e, t, n, r, i, o) {
    var s = 1 & n
      , a = e.length
      , u = t.length;
    if (a != u && !(s && u > a))
        return !1;
    var c = o.get(e)
      , l = o.get(t);
    if (c && l)
        return c == t && l == e;
    var d = -1
      , h = !0
      , f = 2 & n ? new Cv : void 0;
    for (o.set(e, t),
    o.set(t, e); ++d < a; ) {
        var _ = e[d]
          , p = t[d];
        if (r)
            var v = s ? r(p, _, d, t, e, o) : r(_, p, d, e, t, o);
        if (void 0 !== v) {
            if (v)
                continue;
            h = !1;
            break
        }
        if (f) {
            if (!Nv(t, (function(e, t) {
                if (!Mv(f, t) && (_ === e || i(_, e, n, r, o)))
                    return f.push(t)
            }
            ))) {
                h = !1;
                break
            }
        } else if (_ !== p && !i(_, p, n, r, o)) {
            h = !1;
            break
        }
    }
    return o.delete(e),
    o.delete(t),
    h
}
function Uv(e) {
    var t = -1
      , n = Array(e.size);
    return e.forEach((function(e, r) {
        n[++t] = [r, e]
    }
    )),
    n
}
function Fv(e) {
    var t = -1
      , n = Array(e.size);
    return e.forEach((function(e) {
        n[++t] = e
    }
    )),
    n
}
Cv.prototype.add = Cv.prototype.push = function(e) {
    return this.__data__.set(e, "__lodash_hash_undefined__"),
    this
}
,
Cv.prototype.has = function(e) {
    return this.__data__.has(e)
}
;
var Vv = dt ? dt.prototype : void 0
  , jv = Vv ? Vv.valueOf : void 0
  , Hv = Object.prototype.hasOwnProperty
  , Bv = "[object Arguments]"
  , Xv = "[object Array]"
  , Wv = "[object Object]"
  , qv = Object.prototype.hasOwnProperty;
function Gv(e, t, n, r, i) {
    return e === t || (null == e || null == t || !Et(e) && !Et(t) ? e != e && t != t : function(e, t, n, r, i, o) {
        var s = at(e)
          , a = at(t)
          , u = s ? Xv : qr(e)
          , c = a ? Xv : qr(t)
          , l = (u = u == Bv ? Wv : u) == Wv
          , d = (c = c == Bv ? Wv : c) == Wv
          , h = u == c;
        if (h && Wn(e)) {
            if (!Wn(t))
                return !1;
            s = !0,
            l = !1
        }
        if (h && !l)
            return o || (o = new Dn),
            s || tr(e) ? xv(e, t, n, r, i, o) : function(e, t, n, r, i, o, s) {
                switch (n) {
                case "[object DataView]":
                    if (e.byteLength != t.byteLength || e.byteOffset != t.byteOffset)
                        return !1;
                    e = e.buffer,
                    t = t.buffer;
                case "[object ArrayBuffer]":
                    return !(e.byteLength != t.byteLength || !o(new Kr(e), new Kr(t)));
                case "[object Boolean]":
                case "[object Date]":
                case "[object Number]":
                    return jt(+e, +t);
                case "[object Error]":
                    return e.name == t.name && e.message == t.message;
                case "[object RegExp]":
                case "[object String]":
                    return e == t + "";
                case "[object Map]":
                    var a = Uv;
                case "[object Set]":
                    var u = 1 & r;
                    if (a || (a = Fv),
                    e.size != t.size && !u)
                        return !1;
                    var c = s.get(e);
                    if (c)
                        return c == t;
                    r |= 2,
                    s.set(e, t);
                    var l = xv(a(e), a(t), r, i, o, s);
                    return s.delete(e),
                    l;
                case "[object Symbol]":
                    if (jv)
                        return jv.call(e) == jv.call(t)
                }
                return !1
            }(e, t, u, n, r, i, o);
        if (!(1 & n)) {
            var f = l && qv.call(e, "__wrapped__")
              , _ = d && qv.call(t, "__wrapped__");
            if (f || _) {
                var p = f ? e.value() : e
                  , v = _ ? t.value() : t;
                return o || (o = new Dn),
                i(p, v, n, r, o)
            }
        }
        return !!h && (o || (o = new Dn),
        function(e, t, n, r, i, o) {
            var s = 1 & n
              , a = Rr(e)
              , u = a.length;
            if (u != Rr(t).length && !s)
                return !1;
            for (var c = u; c--; ) {
                var l = a[c];
                if (!(s ? l in t : Hv.call(t, l)))
                    return !1
            }
            var d = o.get(e)
              , h = o.get(t);
            if (d && h)
                return d == t && h == e;
            var f = !0;
            o.set(e, t),
            o.set(t, e);
            for (var _ = s; ++c < u; ) {
                var p = e[l = a[c]]
                  , v = t[l];
                if (r)
                    var m = s ? r(v, p, l, t, e, o) : r(p, v, l, e, t, o);
                if (!(void 0 === m ? p === v || i(p, v, n, r, o) : m)) {
                    f = !1;
                    break
                }
                _ || (_ = "constructor" == l)
            }
            if (f && !_) {
                var g = e.constructor
                  , E = t.constructor;
                g == E || !("constructor"in e) || !("constructor"in t) || "function" == typeof g && g instanceof g && "function" == typeof E && E instanceof E || (f = !1)
            }
            return o.delete(e),
            o.delete(t),
            f
        }(e, t, n, r, i, o))
    }(e, t, n, r, Gv, i))
}
function Kv(e, t) {
    return Gv(e, t)
}
var Yv = []
  , $v = [];
function zv(e, t) {
    if (e && "undefined" != typeof document) {
        var n, r = !0 === t.prepend ? "prepend" : "append", i = !0 === t.singleTag, o = "string" == typeof t.container ? document.querySelector(t.container) : document.getElementsByTagName("head")[0];
        if (i) {
            var s = Yv.indexOf(o);
            -1 === s && (s = Yv.push(o) - 1,
            $v[s] = {}),
            n = $v[s] && $v[s][r] ? $v[s][r] : $v[s][r] = a()
        } else
            n = a();
        65279 === e.charCodeAt(0) && (e = e.substring(1)),
        n.styleSheet ? n.styleSheet.cssText += e : n.appendChild(document.createTextNode(e))
    }
    function a() {
        var e = document.createElement("style");
        if (e.setAttribute("type", "text/css"),
        t.attributes)
            for (var n = Object.keys(t.attributes), i = 0; i < n.length; i++)
                e.setAttribute(n[i], t.attributes[n[i]]);
        var s = "prepend" === r ? "afterbegin" : "beforeend";
        return o.insertAdjacentElement(s, e),
        e
    }
}
var Qv = sf((function(e, t) {
    /*! For license information please see hls-parser.min.js.LICENSE.txt */
    self,
    e.exports = function() {
        return e = {
            851: (e, t, n) => {
                var r = n(771)
                  , i = r.getOptions
                  , o = r.setOptions
                  , s = n(463)
                  , a = n(367)
                  , u = n(890);
                e.exports = {
                    parse: s,
                    stringify: a,
                    types: u,
                    getOptions: i,
                    setOptions: o
                }
            }
            ,
            463: (e, t, n) => {
                function r(e, t) {
                    var n;
                    if ("undefined" == typeof Symbol || null == e[Symbol.iterator]) {
                        if (Array.isArray(e) || (n = o(e)) || t && e && "number" == typeof e.length) {
                            n && (e = n);
                            var r = 0
                              , i = function() {};
                            return {
                                s: i,
                                n: function() {
                                    return r >= e.length ? {
                                        done: !0
                                    } : {
                                        done: !1,
                                        value: e[r++]
                                    }
                                },
                                e: function(e) {
                                    throw e
                                },
                                f: i
                            }
                        }
                        throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                    }
                    var s, a = !0, u = !1;
                    return {
                        s: function() {
                            n = e[Symbol.iterator]()
                        },
                        n: function() {
                            var e = n.next();
                            return a = e.done,
                            e
                        },
                        e: function(e) {
                            u = !0,
                            s = e
                        },
                        f: function() {
                            try {
                                a || null == n.return || n.return()
                            } finally {
                                if (u)
                                    throw s
                            }
                        }
                    }
                }
                function i(e, t) {
                    return function(e) {
                        if (Array.isArray(e))
                            return e
                    }(e) || function(e, t) {
                        if ("undefined" != typeof Symbol && Symbol.iterator in Object(e)) {
                            var n = []
                              , r = !0
                              , i = !1
                              , o = void 0;
                            try {
                                for (var s, a = e[Symbol.iterator](); !(r = (s = a.next()).done) && (n.push(s.value),
                                !t || n.length !== t); r = !0)
                                    ;
                            } catch (e) {
                                i = !0,
                                o = e
                            } finally {
                                try {
                                    r || null == a.return || a.return()
                                } finally {
                                    if (i)
                                        throw o
                                }
                            }
                            return n
                        }
                    }(e, t) || o(e, t) || function() {
                        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                    }()
                }
                function o(e, t) {
                    if (e) {
                        if ("string" == typeof e)
                            return s(e, t);
                        var n = Object.prototype.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name),
                        "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? s(e, t) : void 0
                    }
                }
                function s(e, t) {
                    (null == t || t > e.length) && (t = e.length);
                    for (var n = 0, r = new Array(t); n < t; n++)
                        r[n] = e[n];
                    return r
                }
                var a = n(771)
                  , u = n(890)
                  , c = u.Rendition
                  , l = u.Variant
                  , d = u.SessionData
                  , h = u.Key
                  , f = u.MediaInitializationSection
                  , _ = u.DateRange
                  , p = u.SpliceInfo
                  , v = u.MasterPlaylist
                  , m = u.MediaPlaylist
                  , g = u.Segment
                  , E = u.PartialSegment
                  , y = u.RenditionReport;
                function T(e) {
                    return a.trim(e, '"')
                }
                function S(e) {
                    var t = a.splitAt(e, ",");
                    return {
                        duration: a.toNumber(t[0]),
                        title: decodeURIComponent(escape(t[1]))
                    }
                }
                function b(e) {
                    var t = a.splitAt(e, "@");
                    return {
                        length: a.toNumber(t[0]),
                        offset: t[1] ? a.toNumber(t[1]) : -1
                    }
                }
                function A(e, t) {
                    t.IV && e.compatibleVersion < 2 && (e.compatibleVersion = 2),
                    (t.KEYFORMAT || t.KEYFORMATVERSIONS) && e.compatibleVersion < 5 && (e.compatibleVersion = 5)
                }
                function w(e) {
                    var t = a.splitByCommaWithPreservingQuotes(e)
                      , n = {};
                    return t.forEach((function(e) {
                        var t, r, o = i(a.splitAt(e, "="), 2), s = o[0], u = o[1], c = T(u);
                        switch (s) {
                        case "URI":
                            n[s] = c;
                            break;
                        case "START-DATE":
                        case "END-DATE":
                            n[s] = new Date(c);
                            break;
                        case "IV":
                            n[s] = (t = c,
                            16 !== (r = a.hexToByteSequence(t)).length && a.INVALIDPLAYLIST("IV must be a 128-bit unsigned integer"),
                            r);
                            break;
                        case "BYTERANGE":
                            n[s] = b(c);
                            break;
                        case "RESOLUTION":
                            n[s] = function(e) {
                                var t = a.splitAt(e, "x");
                                return {
                                    width: a.toNumber(t[0]),
                                    height: a.toNumber(t[1])
                                }
                            }(c);
                            break;
                        case "END-ON-NEXT":
                        case "DEFAULT":
                        case "AUTOSELECT":
                        case "FORCED":
                        case "PRECISE":
                        case "CAN-BLOCK-RELOAD":
                        case "INDEPENDENT":
                        case "GAP":
                            n[s] = "YES" === c;
                            break;
                        case "DURATION":
                        case "PLANNED-DURATION":
                        case "BANDWIDTH":
                        case "AVERAGE-BANDWIDTH":
                        case "FRAME-RATE":
                        case "TIME-OFFSET":
                        case "CAN-SKIP-UNTIL":
                        case "HOLD-BACK":
                        case "PART-HOLD-BACK":
                        case "PART-TARGET":
                        case "BYTERANGE-START":
                        case "BYTERANGE-LENGTH":
                        case "LAST-MSN":
                        case "LAST-PART":
                        case "SKIPPED-SEGMENTS":
                            n[s] = a.toNumber(c);
                            break;
                        default:
                            s.startsWith("SCTE35-") ? n[s] = a.hexToByteSequence(c) : s.startsWith("X-") ? n[s] = function(e) {
                                return e.startsWith('"') ? T(e) : e.startsWith("0x") || e.startsWith("0X") ? a.hexToByteSequence(e) : a.toNumber(e)
                            }(u) : n[s] = c
                        }
                    }
                    )),
                    n
                }
                function I() {
                    a.INVALIDPLAYLIST("The file contains both media and master playlist tags.")
                }
                function k(e, t, n) {
                    var i, o = (i = t.attributes,
                    new c({
                        type: i.TYPE,
                        uri: i.URI,
                        groupId: i["GROUP-ID"],
                        language: i.LANGUAGE,
                        assocLanguage: i["ASSOC-LANGUAGE"],
                        name: i.NAME,
                        isDefault: i.DEFAULT,
                        autoselect: i.AUTOSELECT,
                        forced: i.FORCED,
                        instreamId: i["INSTREAM-ID"],
                        characteristics: i.CHARACTERISTICS,
                        channels: i.CHANNELS
                    })), s = e[a.camelify(n)], u = function(e, t) {
                        var n, i = !1, o = r(e);
                        try {
                            for (o.s(); !(n = o.n()).done; ) {
                                var s = n.value;
                                if (s.name === t.name)
                                    return "All EXT-X-MEDIA tags in the same Group MUST have different NAME attributes.";
                                s.isDefault && (i = !0)
                            }
                        } catch (e) {
                            o.e(e)
                        } finally {
                            o.f()
                        }
                        return i && t.isDefault ? "EXT-X-MEDIA A Group MUST NOT have more than one member with a DEFAULT attribute of YES." : ""
                    }(s, o);
                    u && a.INVALIDPLAYLIST(u),
                    s.push(o),
                    o.isDefault && (e.currentRenditions[a.camelify(n)] = s.length - 1)
                }
                function R(e, t, n, i, o) {
                    var s, u = new l({
                        uri: n,
                        bandwidth: t.BANDWIDTH,
                        averageBandwidth: t["AVERAGE-BANDWIDTH"],
                        codecs: t.CODECS,
                        resolution: t.RESOLUTION,
                        frameRate: t["FRAME-RATE"],
                        hdcpLevel: t["HDCP-LEVEL"]
                    }), c = r(e);
                    try {
                        for (c.s(); !(s = c.n()).done; ) {
                            var d = s.value;
                            if ("EXT-X-MEDIA" === d.name) {
                                var h = d.attributes
                                  , f = h.TYPE;
                                if (f && h["GROUP-ID"] || a.INVALIDPLAYLIST("EXT-X-MEDIA TYPE attribute is REQUIRED."),
                                t[f] === h["GROUP-ID"] && (k(u, d, f),
                                "CLOSED-CAPTIONS" === f)) {
                                    var _, p = r(u.closedCaptions);
                                    try {
                                        for (p.s(); !(_ = p.n()).done; ) {
                                            var v = _.value.instreamId;
                                            if (v && v.startsWith("SERVICE") && o.compatibleVersion < 7) {
                                                o.compatibleVersion = 7;
                                                break
                                            }
                                        }
                                    } catch (e) {
                                        p.e(e)
                                    } finally {
                                        p.f()
                                    }
                                }
                            }
                        }
                    } catch (e) {
                        c.e(e)
                    } finally {
                        c.f()
                    }
                    return function(e, t, n) {
                        ["AUDIO", "VIDEO", "SUBTITLES", "CLOSED-CAPTIONS"].forEach((function(r) {
                            "CLOSED-CAPTIONS" === r && "NONE" === e[r] ? (n.isClosedCaptionsNone = !0,
                            t.closedCaptions = []) : e[r] && !t[a.camelify(r)].find((function(t) {
                                return t.groupId === e[r]
                            }
                            )) && a.INVALIDPLAYLIST("".concat(r, " attribute MUST match the value of the GROUP-ID attribute of an EXT-X-MEDIA tag whose TYPE attribute is ").concat(r, "."))
                        }
                        ))
                    }(t, u, o),
                    u.isIFrameOnly = i,
                    u
                }
                function P(e, t) {
                    if (e.method !== t.method)
                        return !1;
                    if (e.uri !== t.uri)
                        return !1;
                    if (e.iv) {
                        if (!t.iv)
                            return !1;
                        if (e.iv.length !== t.iv.length)
                            return !1;
                        for (var n = 0; n < e.iv.length; n++)
                            if (e.iv[n] !== t.iv[n])
                                return !1
                    } else if (t.iv)
                        return !1;
                    return e.format === t.format && e.formatVersion === t.formatVersion
                }
                function D(e, t, n, r, i, o, s) {
                    for (var u = new g({
                        uri: t,
                        mediaSequenceNumber: i,
                        discontinuitySequence: o
                    }), c = !1, l = !1, d = function(t) {
                        var n = e[t]
                          , r = n.name
                          , i = n.value
                          , o = n.attributes;
                        if ("EXTINF" === r)
                            !Number.isInteger(i.duration) && s.compatibleVersion < 3 && (s.compatibleVersion = 3),
                            Math.round(i.duration) > s.targetDuration && a.INVALIDPLAYLIST("EXTINF duration, when rounded to the nearest integer, MUST be less than or equal to the target duration"),
                            u.duration = i.duration,
                            u.title = i.title;
                        else if ("EXT-X-BYTERANGE" === r)
                            s.compatibleVersion < 4 && (s.compatibleVersion = 4),
                            u.byterange = i;
                        else if ("EXT-X-DISCONTINUITY" === r)
                            u.parts.length > 0 && a.INVALIDPLAYLIST("EXT-X-DISCONTINUITY must appear before the first EXT-X-PART tag of the Parent Segment."),
                            u.discontinuity = !0;
                        else if ("EXT-X-KEY" === r)
                            u.parts.length > 0 && a.INVALIDPLAYLIST("EXT-X-KEY must appear before the first EXT-X-PART tag of the Parent Segment."),
                            A(s, o),
                            u.key = new h({
                                method: o.METHOD,
                                uri: o.URI,
                                iv: o.IV,
                                format: o.KEYFORMAT,
                                formatVersion: o.KEYFORMATVERSIONS
                            });
                        else if ("EXT-X-MAP" === r)
                            u.parts.length > 0 && a.INVALIDPLAYLIST("EXT-X-MAP must appear before the first EXT-X-PART tag of the Parent Segment."),
                            s.compatibleVersion < 5 && (s.compatibleVersion = 5),
                            s.hasMap = !0,
                            u.map = new f({
                                uri: o.URI,
                                byterange: o.BYTERANGE
                            });
                        else if ("EXT-X-PROGRAM-DATE-TIME" === r)
                            u.programDateTime = i;
                        else if ("EXT-X-DATERANGE" === r) {
                            var d = {};
                            Object.keys(o).forEach((function(e) {
                                (e.startsWith("SCTE35-") || e.startsWith("X-")) && (d[e] = o[e])
                            }
                            )),
                            u.dateRange = new _({
                                id: o.ID,
                                classId: o.CLASS,
                                start: o["START-DATE"],
                                end: o["END-DATE"],
                                duration: o.DURATION,
                                plannedDuration: o["PLANNED-DURATION"],
                                endOnNext: o["END-ON-NEXT"],
                                attributes: d
                            })
                        } else if ("EXT-X-CUE-OUT" === r)
                            u.markers.push(new p({
                                type: "OUT",
                                duration: i
                            }));
                        else if ("EXT-X-CUE-IN" === r)
                            u.markers.push(new p({
                                type: "IN"
                            }));
                        else if ("EXT-X-CUE-OUT-CONT" === r || "EXT-X-CUE" === r || "EXT-OATCLS-SCTE35" === r || "EXT-X-ASSET" === r || "EXT-X-SCTE35" === r)
                            u.markers.push(new p({
                                type: "RAW",
                                tagName: r,
                                value: i
                            }));
                        else if ("EXT-X-PRELOAD-HINT" !== r || o.TYPE)
                            if ("EXT-X-PRELOAD-HINT" === r && "PART" === o.TYPE && l)
                                a.INVALIDPLAYLIST("Servers should not add more than one EXT-X-PRELOAD-HINT tag with the same TYPE attribute to a Playlist.");
                            else if ("EXT-X-PART" !== r && "EXT-X-PRELOAD-HINT" !== r || o.URI) {
                                if ("EXT-X-PRELOAD-HINT" === r && "MAP" === o.TYPE)
                                    c && a.INVALIDPLAYLIST("Servers should not add more than one EXT-X-PRELOAD-HINT tag with the same TYPE attribute to a Playlist."),
                                    c = !0,
                                    s.hasMap = !0,
                                    u.map = new f({
                                        hint: !0,
                                        uri: o.URI,
                                        byterange: {
                                            length: o["BYTERANGE-LENGTH"],
                                            offset: o["BYTERANGE-START"] || 0
                                        }
                                    });
                                else if ("EXT-X-PART" === r || "EXT-X-PRELOAD-HINT" === r && "PART" === o.TYPE) {
                                    "EXT-X-PART" !== r || o.DURATION || a.INVALIDPLAYLIST("EXT-X-PART: DURATION attribute is mandatory"),
                                    "EXT-X-PRELOAD-HINT" === r && (l = !0);
                                    var v = new E({
                                        hint: "EXT-X-PRELOAD-HINT" === r,
                                        uri: o.URI,
                                        byterange: "EXT-X-PART" === r ? o.BYTERANGE : {
                                            length: o["BYTERANGE-LENGTH"],
                                            offset: o["BYTERANGE-START"] || 0
                                        },
                                        duration: o.DURATION,
                                        independent: o.INDEPENDENT,
                                        gap: o.GAP
                                    });
                                    u.parts.push(v)
                                }
                            } else
                                a.INVALIDPLAYLIST("EXT-X-PART / EXT-X-PRELOAD-HINT: URI attribute is mandatory");
                        else
                            a.INVALIDPLAYLIST("EXT-X-PRELOAD-HINT: TYPE attribute is mandatory")
                    }, v = n; v <= r; v++)
                        d(v);
                    return u
                }
                function L(e, t, n, r, i) {
                    var o = t.discontinuity
                      , s = t.key
                      , u = t.map
                      , c = t.byterange
                      , l = t.uri;
                    if (o && (t.discontinuitySequence = n + 1),
                    s || (t.key = r),
                    u || (t.map = i),
                    c && -1 === c.offset) {
                        var d = e.segments;
                        if (d.length > 0) {
                            var h = d[d.length - 1];
                            h.byterange && h.uri === l ? c.offset = h.byterange.offset + h.byterange.length : a.INVALIDPLAYLIST("If offset of EXT-X-BYTERANGE is not present, a previous Media Segment MUST be a sub-range of the same media resource")
                        } else
                            a.INVALIDPLAYLIST("If offset of EXT-X-BYTERANGE is not present, a previous Media Segment MUST appear in the Playlist file")
                    }
                    return e.segments.push(t),
                    [t.discontinuitySequence, t.key, t.map]
                }
                function O(e, t) {
                    var n = i(function(e) {
                        var t = e.indexOf(":");
                        return -1 === t ? [e.slice(1).trim(), null] : [e.slice(1, t).trim(), e.slice(t + 1).trim()]
                    }(e), 2)
                      , r = n[0]
                      , o = n[1]
                      , s = function(e) {
                        switch (e) {
                        case "EXTM3U":
                        case "EXT-X-VERSION":
                            return "Basic";
                        case "EXTINF":
                        case "EXT-X-BYTERANGE":
                        case "EXT-X-DISCONTINUITY":
                        case "EXT-X-KEY":
                        case "EXT-X-MAP":
                        case "EXT-X-PROGRAM-DATE-TIME":
                        case "EXT-X-DATERANGE":
                        case "EXT-X-CUE-OUT":
                        case "EXT-X-CUE-IN":
                        case "EXT-X-CUE-OUT-CONT":
                        case "EXT-X-CUE":
                        case "EXT-OATCLS-SCTE35":
                        case "EXT-X-ASSET":
                        case "EXT-X-SCTE35":
                        case "EXT-X-PART":
                        case "EXT-X-PRELOAD-HINT":
                            return "Segment";
                        case "EXT-X-TARGETDURATION":
                        case "EXT-X-MEDIA-SEQUENCE":
                        case "EXT-X-DISCONTINUITY-SEQUENCE":
                        case "EXT-X-ENDLIST":
                        case "EXT-X-PLAYLIST-TYPE":
                        case "EXT-X-I-FRAMES-ONLY":
                        case "EXT-X-SERVER-CONTROL":
                        case "EXT-X-PART-INF":
                        case "EXT-X-RENDITION-REPORT":
                        case "EXT-X-SKIP":
                            return "MediaPlaylist";
                        case "EXT-X-MEDIA":
                        case "EXT-X-STREAM-INF":
                        case "EXT-X-I-FRAME-STREAM-INF":
                        case "EXT-X-SESSION-DATA":
                        case "EXT-X-SESSION-KEY":
                            return "MasterPlaylist";
                        case "EXT-X-INDEPENDENT-SEGMENTS":
                        case "EXT-X-START":
                            return "MediaorMasterPlaylist";
                        default:
                            return "Unknown"
                        }
                    }(r);
                    if (function(e, t) {
                        if ("Segment" === e || "MediaPlaylist" === e)
                            return void 0 === t.isMasterPlaylist ? void (t.isMasterPlaylist = !1) : void (t.isMasterPlaylist && I());
                        if ("MasterPlaylist" === e) {
                            if (void 0 === t.isMasterPlaylist)
                                return void (t.isMasterPlaylist = !0);
                            !1 === t.isMasterPlaylist && I()
                        }
                    }(s, t),
                    "Unknown" === s)
                        return null;
                    "MediaPlaylist" === s && "EXT-X-RENDITION-REPORT" !== r && (t.hash[r] && a.INVALIDPLAYLIST("There MUST NOT be more than one Media Playlist tag of each type in any Media Playlist"),
                    t.hash[r] = !0);
                    var u = i(function(e, t) {
                        switch (e) {
                        case "EXTM3U":
                        case "EXT-X-DISCONTINUITY":
                        case "EXT-X-ENDLIST":
                        case "EXT-X-I-FRAMES-ONLY":
                        case "EXT-X-INDEPENDENT-SEGMENTS":
                        case "EXT-X-CUE-IN":
                            return [null, null];
                        case "EXT-X-VERSION":
                        case "EXT-X-TARGETDURATION":
                        case "EXT-X-MEDIA-SEQUENCE":
                        case "EXT-X-DISCONTINUITY-SEQUENCE":
                        case "EXT-X-CUE-OUT":
                            return [a.toNumber(t), null];
                        case "EXT-X-KEY":
                        case "EXT-X-MAP":
                        case "EXT-X-DATERANGE":
                        case "EXT-X-MEDIA":
                        case "EXT-X-STREAM-INF":
                        case "EXT-X-I-FRAME-STREAM-INF":
                        case "EXT-X-SESSION-DATA":
                        case "EXT-X-SESSION-KEY":
                        case "EXT-X-START":
                        case "EXT-X-SERVER-CONTROL":
                        case "EXT-X-PART-INF":
                        case "EXT-X-PART":
                        case "EXT-X-PRELOAD-HINT":
                        case "EXT-X-RENDITION-REPORT":
                        case "EXT-X-SKIP":
                            return [null, w(t)];
                        case "EXTINF":
                            return [S(t), null];
                        case "EXT-X-BYTERANGE":
                            return [b(t), null];
                        case "EXT-X-PROGRAM-DATE-TIME":
                            return [new Date(t), null];
                        default:
                            return [t, null]
                        }
                    }(r, o), 2);
                    return {
                        name: r,
                        category: s,
                        value: u[0],
                        attributes: u[1]
                    }
                }
                function C(e, t) {
                    var n;
                    return t.isMasterPlaylist ? n = function(e, t) {
                        var n, o = new v, s = r(e.entries());
                        try {
                            for (s.s(); !(n = s.n()).done; ) {
                                var u = i(n.value, 2)
                                  , c = u[0]
                                  , l = u[1]
                                  , f = l.name
                                  , _ = l.value
                                  , p = l.attributes;
                                if ("EXT-X-VERSION" === f)
                                    o.version = _;
                                else if ("EXT-X-STREAM-INF" === f) {
                                    var m = e[c + 1];
                                    ("string" != typeof m || m.startsWith("#EXT")) && a.INVALIDPLAYLIST("EXT-X-STREAM-INF must be followed by a URI line");
                                    var g = R(e, p, m, !1, t);
                                    g && o.variants.push(g)
                                } else if ("EXT-X-I-FRAME-STREAM-INF" === f) {
                                    var E = R(e, p, p.URI, !0, t);
                                    E && o.variants.push(E)
                                } else
                                    "EXT-X-SESSION-DATA" === f ? function() {
                                        var e = new d({
                                            id: p["DATA-ID"],
                                            value: p.VALUE,
                                            uri: p.URI,
                                            language: p.LANGUAGE
                                        });
                                        o.sessionDataList.find((function(t) {
                                            return t.id === e.id && t.language === e.language
                                        }
                                        )) && a.INVALIDPLAYLIST("A Playlist MUST NOT contain more than one EXT-X-SESSION-DATA tag with the same DATA-ID attribute and the same LANGUAGE attribute."),
                                        o.sessionDataList.push(e)
                                    }() : "EXT-X-SESSION-KEY" === f ? function() {
                                        "NONE" === p.METHOD && a.INVALIDPLAYLIST("EXT-X-SESSION-KEY: The value of the METHOD attribute MUST NOT be NONE");
                                        var e = new h({
                                            method: p.METHOD,
                                            uri: p.URI,
                                            iv: p.IV,
                                            format: p.KEYFORMAT,
                                            formatVersion: p.KEYFORMATVERSIONS
                                        });
                                        o.sessionKeyList.find((function(t) {
                                            return P(t, e)
                                        }
                                        )) && a.INVALIDPLAYLIST("A Master Playlist MUST NOT contain more than one EXT-X-SESSION-KEY tag with the same METHOD, URI, IV, KEYFORMAT, and KEYFORMATVERSIONS attribute values."),
                                        A(t, p),
                                        o.sessionKeyList.push(e)
                                    }() : "EXT-X-INDEPENDENT-SEGMENTS" === f ? (o.independentSegments && a.INVALIDPLAYLIST("EXT-X-INDEPENDENT-SEGMENTS tag MUST NOT appear more than once in a Playlist"),
                                    o.independentSegments = !0) : "EXT-X-START" === f && (o.start && a.INVALIDPLAYLIST("EXT-X-START tag MUST NOT appear more than once in a Playlist"),
                                    "number" != typeof p["TIME-OFFSET"] && a.INVALIDPLAYLIST("EXT-X-START: TIME-OFFSET attribute is REQUIRED"),
                                    o.start = {
                                        offset: p["TIME-OFFSET"],
                                        precise: p.PRECISE || !1
                                    })
                            }
                        } catch (e) {
                            s.e(e)
                        } finally {
                            s.f()
                        }
                        if (t.isClosedCaptionsNone) {
                            var y, T = r(o.variants);
                            try {
                                for (T.s(); !(y = T.n()).done; )
                                    y.value.closedCaptions.length > 0 && a.INVALIDPLAYLIST("If there is a variant with CLOSED-CAPTIONS attribute of NONE, all EXT-X-STREAM-INF tags MUST have this attribute with a value of NONE")
                            } catch (e) {
                                T.e(e)
                            } finally {
                                T.f()
                            }
                        }
                        return o
                    }(e, t) : !(n = function(e, t) {
                        var n, o = new m, s = -1, u = 0, c = !1, l = 0, d = null, h = null, f = !1, _ = r(e.entries());
                        try {
                            for (_.s(); !(n = _.n()).done; ) {
                                var p = i(n.value, 2)
                                  , v = p[0]
                                  , g = p[1]
                                  , E = g.name
                                  , T = g.value
                                  , S = g.attributes;
                                if ("Segment" !== g.category) {
                                    if ("EXT-X-VERSION" === E)
                                        void 0 === o.version ? o.version = T : a.INVALIDPLAYLIST("A Playlist file MUST NOT contain more than one EXT-X-VERSION tag.");
                                    else if ("EXT-X-TARGETDURATION" === E)
                                        o.targetDuration = t.targetDuration = T;
                                    else if ("EXT-X-MEDIA-SEQUENCE" === E)
                                        o.segments.length > 0 && a.INVALIDPLAYLIST("The EXT-X-MEDIA-SEQUENCE tag MUST appear before the first Media Segment in the Playlist."),
                                        o.mediaSequenceBase = u = T;
                                    else if ("EXT-X-DISCONTINUITY-SEQUENCE" === E)
                                        o.segments.length > 0 && a.INVALIDPLAYLIST("The EXT-X-DISCONTINUITY-SEQUENCE tag MUST appear before the first Media Segment in the Playlist."),
                                        c && a.INVALIDPLAYLIST("The EXT-X-DISCONTINUITY-SEQUENCE tag MUST appear before any EXT-X-DISCONTINUITY tag."),
                                        o.discontinuitySequenceBase = l = T;
                                    else if ("EXT-X-ENDLIST" === E)
                                        o.endlist = !0;
                                    else if ("EXT-X-PLAYLIST-TYPE" === E)
                                        o.playlistType = T;
                                    else if ("EXT-X-I-FRAMES-ONLY" === E)
                                        t.compatibleVersion < 4 && (t.compatibleVersion = 4),
                                        o.isIFrame = !0;
                                    else if ("EXT-X-INDEPENDENT-SEGMENTS" === E)
                                        o.independentSegments && a.INVALIDPLAYLIST("EXT-X-INDEPENDENT-SEGMENTS tag MUST NOT appear more than once in a Playlist"),
                                        o.independentSegments = !0;
                                    else if ("EXT-X-START" === E)
                                        o.start && a.INVALIDPLAYLIST("EXT-X-START tag MUST NOT appear more than once in a Playlist"),
                                        "number" != typeof S["TIME-OFFSET"] && a.INVALIDPLAYLIST("EXT-X-START: TIME-OFFSET attribute is REQUIRED"),
                                        o.start = {
                                            offset: S["TIME-OFFSET"],
                                            precise: S.PRECISE || !1
                                        };
                                    else if ("EXT-X-SERVER-CONTROL" === E)
                                        S["CAN-BLOCK-RELOAD"] || a.INVALIDPLAYLIST("EXT-X-SERVER-CONTROL: CAN-BLOCK-RELOAD=YES is mandatory for Low-Latency HLS"),
                                        o.lowLatencyCompatibility = {
                                            canBlockReload: S["CAN-BLOCK-RELOAD"],
                                            canSkipUntil: S["CAN-SKIP-UNTIL"],
                                            holdBack: S["HOLD-BACK"],
                                            partHoldBack: S["PART-HOLD-BACK"]
                                        };
                                    else if ("EXT-X-PART-INF" === E)
                                        S["PART-TARGET"] || a.INVALIDPLAYLIST("EXT-X-PART-INF: PART-TARGET attribute is mandatory"),
                                        o.partTargetDuration = S["PART-TARGET"];
                                    else if ("EXT-X-RENDITION-REPORT" === E)
                                        S.URI || a.INVALIDPLAYLIST("EXT-X-RENDITION-REPORT: URI attribute is mandatory"),
                                        0 === S.URI.search(/^[a-z]+:/) && a.INVALIDPLAYLIST("EXT-X-RENDITION-REPORT: URI must be relative to the playlist uri"),
                                        o.renditionReports.push(new y({
                                            uri: S.URI,
                                            lastMSN: S["LAST-MSN"],
                                            lastPart: S["LAST-PART"]
                                        }));
                                    else if ("EXT-X-SKIP" === E)
                                        S["SKIPPED-SEGMENTS"] || a.INVALIDPLAYLIST("EXT-X-SKIP: SKIPPED-SEGMENTS attribute is mandatory"),
                                        t.compatibleVersion < 9 && (t.compatibleVersion = 9),
                                        o.skip = S["SKIPPED-SEGMENTS"],
                                        u += o.skip;
                                    else if ("string" == typeof g) {
                                        -1 === s && a.INVALIDPLAYLIST("A URI line is not preceded by any segment tags"),
                                        o.targetDuration || a.INVALIDPLAYLIST("The EXT-X-TARGETDURATION tag is REQUIRED");
                                        var b = D(e, g, s, v - 1, u++, l, t);
                                        if (b) {
                                            var A = i(L(o, b, l, d, h), 3);
                                            l = A[0],
                                            d = A[1],
                                            h = A[2],
                                            !f && b.parts.length > 0 && (f = !0)
                                        }
                                        s = -1
                                    }
                                } else
                                    -1 === s && (s = v),
                                    "EXT-X-DISCONTINUITY" === E && (c = !0)
                            }
                        } catch (e) {
                            _.e(e)
                        } finally {
                            _.f()
                        }
                        if (-1 !== s) {
                            var w = D(e, "", s, e.length - 1, u++, l, t);
                            if (w) {
                                var I = w.parts;
                                I.length > 0 && !o.endlist && !I[I.length - 1].hint && a.INVALIDPLAYLIST("If the Playlist contains EXT-X-PART tags and does not contain an EXT-X-ENDLIST tag, the Playlist must contain an EXT-X-PRELOAD-HINT tag with a TYPE=PART attribute"),
                                L(o, w, d, h),
                                !f && w.parts.length > 0 && (f = !0)
                            }
                        }
                        return function(e) {
                            for (var t = new Map, n = new Map, i = !1, o = !1, s = e.length - 1; s >= 0; s--) {
                                var u = e[s]
                                  , c = u.programDateTime
                                  , l = u.dateRange;
                                if (c && (o = !0),
                                l && l.start) {
                                    i = !0,
                                    l.endOnNext && (l.end || l.duration) && a.INVALIDPLAYLIST("An EXT-X-DATERANGE tag with an END-ON-NEXT=YES attribute MUST NOT contain DURATION or END-DATE attributes.");
                                    var d = l.start.getTime()
                                      , h = l.duration || 0;
                                    l.end && l.duration && d + 1e3 * h !== l.end.getTime() && a.INVALIDPLAYLIST("END-DATE MUST be equal to the value of the START-DATE attribute plus the value of the DURATION"),
                                    l.endOnNext && (l.end = t.get(l.classId)),
                                    t.set(l.classId, l.start);
                                    var f = l.end ? l.end.getTime() : l.start.getTime() + 1e3 * (l.duration || 0)
                                      , _ = n.get(l.classId);
                                    if (_) {
                                        var p, v = r(_);
                                        try {
                                            for (v.s(); !(p = v.n()).done; ) {
                                                var m = p.value;
                                                (m.start <= d && m.end > d || m.start >= d && m.start < f) && a.INVALIDPLAYLIST("DATERANGE tags with the same CLASS should not overlap")
                                            }
                                        } catch (e) {
                                            v.e(e)
                                        } finally {
                                            v.f()
                                        }
                                        _.push({
                                            start: d,
                                            end: f
                                        })
                                    } else
                                        n.set(l.classId, [{
                                            start: d,
                                            end: f
                                        }])
                                }
                            }
                            i && !o && a.INVALIDPLAYLIST("If a Playlist contains an EXT-X-DATERANGE tag, it MUST also contain at least one EXT-X-PROGRAM-DATE-TIME tag.")
                        }(o.segments),
                        o.lowLatencyCompatibility && function(e, t) {
                            var n = e.lowLatencyCompatibility
                              , o = e.targetDuration
                              , s = e.partTargetDuration
                              , u = e.segments
                              , c = e.renditionReports
                              , l = n.canSkipUntil
                              , d = n.holdBack
                              , h = n.partHoldBack;
                            if (l < 6 * o && a.INVALIDPLAYLIST("The Skip Boundary must be at least six times the EXT-X-TARGETDURATION."),
                            d < 3 * o && a.INVALIDPLAYLIST("HOLD-BACK must be at least three times the EXT-X-TARGETDURATION."),
                            t) {
                                void 0 === s && a.INVALIDPLAYLIST("EXT-X-PART-INF is required if a Playlist contains one or more EXT-X-PART tags"),
                                void 0 === h && a.INVALIDPLAYLIST("EXT-X-PART: PART-HOLD-BACK attribute is mandatory"),
                                h < s && a.INVALIDPLAYLIST("PART-HOLD-BACK must be at least PART-TARGET");
                                var f, _ = r(u.entries());
                                try {
                                    for (_.s(); !(f = _.n()).done; ) {
                                        var p = i(f.value, 2)
                                          , v = p[0]
                                          , m = p[1].parts;
                                        m.length > 0 && v < u.length - 3 && a.INVALIDPLAYLIST("Remove EXT-X-PART tags from the Playlist after they are greater than three target durations from the end of the Playlist.");
                                        var g, E = r(m.entries());
                                        try {
                                            for (E.s(); !(g = E.n()).done; ) {
                                                var y = i(g.value, 2)
                                                  , T = y[0]
                                                  , S = y[1].duration;
                                                void 0 !== S && (S > s && a.INVALIDPLAYLIST("PART-TARGET is the maximum duration of any Partial Segment"),
                                                T < m.length - 1 && S < .85 * s && a.INVALIDPLAYLIST("All Partial Segments except the last part of a segment must have a duration of at least 85% of PART-TARGET"))
                                            }
                                        } catch (e) {
                                            E.e(e)
                                        } finally {
                                            E.f()
                                        }
                                    }
                                } catch (e) {
                                    _.e(e)
                                } finally {
                                    _.f()
                                }
                            }
                            var b, A = r(c);
                            try {
                                for (A.s(); !(b = A.n()).done; ) {
                                    var w = b.value
                                      , I = u[u.length - 1];
                                    w.lastMSN || (w.lastMSN = I.mediaSequenceNumber),
                                    !w.lastPart && I.parts.length > 0 && (w.lastPart = I.parts.length - 1)
                                }
                            } catch (e) {
                                A.e(e)
                            } finally {
                                A.f()
                            }
                        }(o, f),
                        o
                    }(e, t)).isIFrame && t.hasMap && t.compatibleVersion < 6 && (t.compatibleVersion = 6),
                    t.compatibleVersion > 1 && (!n.version || n.version < t.compatibleVersion) && a.INVALIDPLAYLIST("EXT-X-VERSION needs to be ".concat(t.compatibleVersion, " or higher.")),
                    n
                }
                e.exports = function(e) {
                    var t = {
                        version: void 0,
                        isMasterPlaylist: void 0,
                        hasMap: !1,
                        targetDuration: 0,
                        compatibleVersion: 1,
                        isClosedCaptionsNone: !1,
                        hash: {}
                    }
                      , n = C(function(e, t) {
                        var n = [];
                        return e.split("\n").forEach((function(e) {
                            var r = e.trim();
                            if (r)
                                if (r.startsWith("#")) {
                                    if (r.startsWith("#EXT")) {
                                        var i = O(r, t);
                                        return void (i && n.push(i))
                                    }
                                } else
                                    n.push(r)
                        }
                        )),
                        0 !== n.length && "EXTM3U" === n[0].name || a.INVALIDPLAYLIST("The EXTM3U tag MUST be the first line."),
                        n
                    }(e, t), t);
                    return n.source = e,
                    n
                }
            }
            ,
            367: (e, t, n) => {
                function r(e) {
                    return (r = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                        return typeof e
                    }
                    : function(e) {
                        return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                    }
                    )(e)
                }
                function i(e, t) {
                    return function(e) {
                        if (Array.isArray(e))
                            return e
                    }(e) || function(e, t) {
                        if ("undefined" != typeof Symbol && Symbol.iterator in Object(e)) {
                            var n = []
                              , r = !0
                              , i = !1
                              , o = void 0;
                            try {
                                for (var s, a = e[Symbol.iterator](); !(r = (s = a.next()).done) && (n.push(s.value),
                                !t || n.length !== t); r = !0)
                                    ;
                            } catch (e) {
                                i = !0,
                                o = e
                            } finally {
                                try {
                                    r || null == a.return || a.return()
                                } finally {
                                    if (i)
                                        throw o
                                }
                            }
                            return n
                        }
                    }(e, t) || s(e, t) || function() {
                        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                    }()
                }
                function o(e, t) {
                    var n;
                    if ("undefined" == typeof Symbol || null == e[Symbol.iterator]) {
                        if (Array.isArray(e) || (n = s(e)) || t && e && "number" == typeof e.length) {
                            n && (e = n);
                            var r = 0
                              , i = function() {};
                            return {
                                s: i,
                                n: function() {
                                    return r >= e.length ? {
                                        done: !0
                                    } : {
                                        done: !1,
                                        value: e[r++]
                                    }
                                },
                                e: function(e) {
                                    throw e
                                },
                                f: i
                            }
                        }
                        throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                    }
                    var o, a = !0, u = !1;
                    return {
                        s: function() {
                            n = e[Symbol.iterator]()
                        },
                        n: function() {
                            var e = n.next();
                            return a = e.done,
                            e
                        },
                        e: function(e) {
                            u = !0,
                            o = e
                        },
                        f: function() {
                            try {
                                a || null == n.return || n.return()
                            } finally {
                                if (u)
                                    throw o
                            }
                        }
                    }
                }
                function s(e, t) {
                    if (e) {
                        if ("string" == typeof e)
                            return a(e, t);
                        var n = Object.prototype.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name),
                        "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? a(e, t) : void 0
                    }
                }
                function a(e, t) {
                    (null == t || t > e.length) && (t = e.length);
                    for (var n = 0, r = new Array(t); n < t; n++)
                        r[n] = e[n];
                    return r
                }
                function u(e, t, n) {
                    return (u = "undefined" != typeof Reflect && Reflect.get ? Reflect.get : function(e, t, n) {
                        var r = function(e, t) {
                            for (; !Object.prototype.hasOwnProperty.call(e, t) && null !== (e = _(e)); )
                                ;
                            return e
                        }(e, t);
                        if (r) {
                            var i = Object.getOwnPropertyDescriptor(r, t);
                            return i.get ? i.get.call(n) : i.value
                        }
                    }
                    )(e, t, n || e)
                }
                function c(e, t) {
                    return !t || "object" !== r(t) && "function" != typeof t ? function(e) {
                        if (void 0 === e)
                            throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
                        return e
                    }(e) : t
                }
                function l(e) {
                    var t = "function" == typeof Map ? new Map : void 0;
                    return (l = function(e) {
                        if (null === e || (n = e,
                        -1 === Function.toString.call(n).indexOf("[native code]")))
                            return e;
                        var n;
                        if ("function" != typeof e)
                            throw new TypeError("Super expression must either be null or a function");
                        if (void 0 !== t) {
                            if (t.has(e))
                                return t.get(e);
                            t.set(e, r)
                        }
                        function r() {
                            return d(e, arguments, _(this).constructor)
                        }
                        return r.prototype = Object.create(e.prototype, {
                            constructor: {
                                value: r,
                                enumerable: !1,
                                writable: !0,
                                configurable: !0
                            }
                        }),
                        f(r, e)
                    }
                    )(e)
                }
                function d(e, t, n) {
                    return (d = h() ? Reflect.construct : function(e, t, n) {
                        var r = [null];
                        r.push.apply(r, t);
                        var i = new (Function.bind.apply(e, r));
                        return n && f(i, n.prototype),
                        i
                    }
                    ).apply(null, arguments)
                }
                function h() {
                    if ("undefined" == typeof Reflect || !Reflect.construct)
                        return !1;
                    if (Reflect.construct.sham)
                        return !1;
                    if ("function" == typeof Proxy)
                        return !0;
                    try {
                        return Date.prototype.toString.call(Reflect.construct(Date, [], (function() {}
                        ))),
                        !0
                    } catch (e) {
                        return !1
                    }
                }
                function f(e, t) {
                    return (f = Object.setPrototypeOf || function(e, t) {
                        return e.__proto__ = t,
                        e
                    }
                    )(e, t)
                }
                function _(e) {
                    return (_ = Object.setPrototypeOf ? Object.getPrototypeOf : function(e) {
                        return e.__proto__ || Object.getPrototypeOf(e)
                    }
                    )(e)
                }
                var p = n(771)
                  , v = ["#EXTINF", "#EXT-X-BYTERANGE", "#EXT-X-DISCONTINUITY", "#EXT-X-STREAM-INF", "#EXT-X-CUE-OUT", "#EXT-X-CUE-IN", "#EXT-X-KEY", "#EXT-X-MAP"]
                  , m = ["#EXT-X-MEDIA"]
                  , g = function(e) {
                    !function(e, t) {
                        if ("function" != typeof t && null !== t)
                            throw new TypeError("Super expression must either be null or a function");
                        e.prototype = Object.create(t && t.prototype, {
                            constructor: {
                                value: e,
                                writable: !0,
                                configurable: !0
                            }
                        }),
                        t && f(e, t)
                    }(o, e);
                    var t, n, r, i = (t = o,
                    n = h(),
                    function() {
                        var e, r = _(t);
                        if (n) {
                            var i = _(this).constructor;
                            e = Reflect.construct(r, arguments, i)
                        } else
                            e = r.apply(this, arguments);
                        return c(this, e)
                    }
                    );
                    function o(e) {
                        var t;
                        return function(e, t) {
                            if (!(e instanceof t))
                                throw new TypeError("Cannot call a class as a function")
                        }(this, o),
                        (t = i.call(this)).baseUri = e,
                        t
                    }
                    return (r = [{
                        key: "push",
                        value: function() {
                            for (var e = this, t = arguments.length, n = new Array(t), r = 0; r < t; r++)
                                n[r] = arguments[r];
                            for (var i = function() {
                                var t = a[s];
                                if (!t.startsWith("#"))
                                    return u(_(o.prototype), "push", e).call(e, t),
                                    "continue";
                                if (v.some((function(e) {
                                    return t.startsWith(e)
                                }
                                )))
                                    return u(_(o.prototype), "push", e).call(e, t),
                                    "continue";
                                if (e.includes(t)) {
                                    if (m.some((function(e) {
                                        return t.startsWith(e)
                                    }
                                    )))
                                        return "continue";
                                    p.INVALIDPLAYLIST("Redundant item (".concat(t, ")"))
                                }
                                u(_(o.prototype), "push", e).call(e, t)
                            }, s = 0, a = n; s < a.length; s++)
                                i()
                        }
                    }]) && function(e, t) {
                        for (var n = 0; n < t.length; n++) {
                            var r = t[n];
                            r.enumerable = r.enumerable || !1,
                            r.configurable = !0,
                            "value"in r && (r.writable = !0),
                            Object.defineProperty(e, r.key, r)
                        }
                    }(o.prototype, r),
                    o
                }(l(Array));
                function E(e, t) {
                    var n = 1e3;
                    t && (n = Math.pow(10, t));
                    var r = Math.round(e * n) / n;
                    return t ? r.toFixed(t) : r
                }
                function y(e) {
                    var t = ['DATA-ID="'.concat(e.id, '"')];
                    return e.language && t.push('LANGUAGE="'.concat(e.language, '"')),
                    e.value ? t.push('VALUE="'.concat(e.value, '"')) : e.uri && t.push('URI="'.concat(e.uri, '"')),
                    "#EXT-X-SESSION-DATA:".concat(t.join(","))
                }
                function T(e, t) {
                    var n = t ? "#EXT-X-SESSION-KEY" : "#EXT-X-KEY"
                      , r = ["METHOD=".concat(e.method)];
                    return e.uri && r.push('URI="'.concat(e.uri, '"')),
                    e.iv && (16 !== e.iv.length && p.INVALIDPLAYLIST("IV must be a 128-bit unsigned integer"),
                    r.push("IV=".concat(p.byteSequenceToHex(e.iv)))),
                    e.format && r.push('KEYFORMAT="'.concat(e.format, '"')),
                    e.formatVersion && r.push('KEYFORMATVERSIONS="'.concat(e.formatVersion, '"')),
                    "".concat(n, ":").concat(r.join(","))
                }
                function S(e, t) {
                    var n = t.isIFrameOnly ? "#EXT-X-I-FRAME-STREAM-INF" : "#EXT-X-STREAM-INF"
                      , r = ["BANDWIDTH=".concat(t.bandwidth)];
                    if (t.averageBandwidth && r.push("AVERAGE-BANDWIDTH=".concat(t.averageBandwidth)),
                    t.isIFrameOnly && r.push('URI="'.concat(t.uri, '"')),
                    t.codecs && r.push('CODECS="'.concat(t.codecs, '"')),
                    t.resolution && r.push("RESOLUTION=".concat(t.resolution.width, "x").concat(t.resolution.height)),
                    t.frameRate && r.push("FRAME-RATE=".concat(E(t.frameRate, 3))),
                    t.hdcpLevel && r.push("HDCP-LEVEL=".concat(t.hdcpLevel)),
                    t.audio.length > 0) {
                        r.push('AUDIO="'.concat(t.audio[0].groupId, '"'));
                        var i, s = o(t.audio);
                        try {
                            for (s.s(); !(i = s.n()).done; ) {
                                var a = i.value;
                                e.push(b(a))
                            }
                        } catch (e) {
                            s.e(e)
                        } finally {
                            s.f()
                        }
                    }
                    if (t.video.length > 0) {
                        r.push('VIDEO="'.concat(t.video[0].groupId, '"'));
                        var u, c = o(t.video);
                        try {
                            for (c.s(); !(u = c.n()).done; ) {
                                var l = u.value;
                                e.push(b(l))
                            }
                        } catch (e) {
                            c.e(e)
                        } finally {
                            c.f()
                        }
                    }
                    if (t.subtitles.length > 0) {
                        r.push('SUBTITLES="'.concat(t.subtitles[0].groupId, '"'));
                        var d, h = o(t.subtitles);
                        try {
                            for (h.s(); !(d = h.n()).done; ) {
                                var f = d.value;
                                e.push(b(f))
                            }
                        } catch (e) {
                            h.e(e)
                        } finally {
                            h.f()
                        }
                    }
                    if (p.getOptions().allowClosedCaptionsNone && 0 === t.closedCaptions.length)
                        r.push("CLOSED-CAPTIONS=NONE");
                    else if (t.closedCaptions.length > 0) {
                        r.push('CLOSED-CAPTIONS="'.concat(t.closedCaptions[0].groupId, '"'));
                        var _, v = o(t.closedCaptions);
                        try {
                            for (v.s(); !(_ = v.n()).done; ) {
                                var m = _.value;
                                e.push(b(m))
                            }
                        } catch (e) {
                            v.e(e)
                        } finally {
                            v.f()
                        }
                    }
                    e.push("".concat(n, ":").concat(r.join(","))),
                    t.isIFrameOnly || e.push("".concat(t.uri))
                }
                function b(e) {
                    var t = ["TYPE=".concat(e.type), 'GROUP-ID="'.concat(e.groupId, '"'), 'NAME="'.concat(e.name, '"')];
                    return void 0 !== e.isDefault && t.push("DEFAULT=".concat(e.isDefault ? "YES" : "NO")),
                    void 0 !== e.autoselect && t.push("AUTOSELECT=".concat(e.autoselect ? "YES" : "NO")),
                    void 0 !== e.forced && t.push("FORCED=".concat(e.forced ? "YES" : "NO")),
                    e.language && t.push('LANGUAGE="'.concat(e.language, '"')),
                    e.assocLanguage && t.push('ASSOC-LANGUAGE="'.concat(e.assocLanguage, '"')),
                    e.instreamId && t.push('INSTREAM-ID="'.concat(e.instreamId, '"')),
                    e.characteristics && t.push('CHARACTERISTICS="'.concat(e.characteristics, '"')),
                    e.channels && t.push('CHANNELS="'.concat(e.channels, '"')),
                    e.uri && t.push('URI="'.concat(e.uri, '"')),
                    "#EXT-X-MEDIA:".concat(t.join(","))
                }
                function A(e, t, n, r) {
                    var i = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1
                      , o = !1;
                    if (t.byterange && e.push("#EXT-X-BYTERANGE:".concat(w(t.byterange))),
                    t.discontinuity && e.push("#EXT-X-DISCONTINUITY"),
                    t.key) {
                        var s = T(t.key);
                        s !== n && (e.push(s),
                        n = s)
                    }
                    if (t.map) {
                        var a = function(e) {
                            var t = ['URI="'.concat(e.uri, '"')];
                            return e.byterange && t.push('BYTERANGE="'.concat(w(e.byterange), '"')),
                            "#EXT-X-MAP:".concat(t.join(","))
                        }(t.map);
                        a !== r && (e.push(a),
                        r = a)
                    }
                    if (t.programDateTime && e.push("#EXT-X-PROGRAM-DATE-TIME:".concat(p.formatDate(t.programDateTime))),
                    t.dateRange && e.push(function(e) {
                        var t = ['ID="'.concat(e.id, '"')];
                        return e.start && t.push('START-DATE="'.concat(p.formatDate(e.start), '"')),
                        e.end && t.push('END-DATE="'.concat(e.end, '"')),
                        e.duration && t.push("DURATION=".concat(e.duration)),
                        e.plannedDuration && t.push("PLANNED-DURATION=".concat(e.plannedDuration)),
                        e.classId && t.push('CLASS="'.concat(e.classId, '"')),
                        e.endOnNext && t.push("END-ON-NEXT=YES"),
                        Object.keys(e.attributes).forEach((function(n) {
                            n.startsWith("X-") ? "number" == typeof e.attributes[n] ? t.push("".concat(n, "=").concat(e.attributes[n])) : t.push("".concat(n, '="').concat(e.attributes[n], '"')) : n.startsWith("SCTE35-") && t.push("".concat(n, "=").concat(p.byteSequenceToHex(e.attributes[n])))
                        }
                        )),
                        "#EXT-X-DATERANGE:".concat(t.join(","))
                    }(t.dateRange)),
                    t.markers.length > 0 && I(e, t.markers),
                    t.parts.length > 0 && (o = k(e, t.parts)),
                    o)
                        return [n, r];
                    var u = i < 3 ? Math.round(t.duration) : E(t.duration, function(e) {
                        var t = e.toString(10)
                          , n = t.indexOf(".");
                        return -1 === n ? 0 : t.length - n - 1
                    }(t.duration));
                    return e.push("#EXTINF:".concat(u, ",").concat(unescape(encodeURIComponent(t.title || "")))),
                    Array.prototype.push.call(e, "".concat(t.uri)),
                    [n, r]
                }
                function w(e) {
                    var t = e.offset
                      , n = e.length;
                    return "".concat(n, "@").concat(t)
                }
                function I(e, t) {
                    var n, r = o(t);
                    try {
                        for (r.s(); !(n = r.n()).done; ) {
                            var i = n.value;
                            if ("OUT" === i.type)
                                e.push("#EXT-X-CUE-OUT:".concat(i.duration));
                            else if ("IN" === i.type)
                                e.push("#EXT-X-CUE-IN");
                            else if ("RAW" === i.type) {
                                var s = i.value ? ":".concat(i.value) : "";
                                e.push("#".concat(i.tagName).concat(s))
                            }
                        }
                    } catch (e) {
                        r.e(e)
                    } finally {
                        r.f()
                    }
                }
                function k(e, t) {
                    var n, r = !1, i = o(t);
                    try {
                        for (i.s(); !(n = i.n()).done; ) {
                            var s = n.value;
                            if (s.hint) {
                                var a = [];
                                if (a.push("TYPE=PART"),
                                a.push('URI="'.concat(s.uri, '"')),
                                s.byterange) {
                                    var u = s.byterange
                                      , c = u.offset
                                      , l = u.length;
                                    a.push("BYTERANGE-START=".concat(c)),
                                    l && a.push("BYTERANGE-LENGTH=".concat(l))
                                }
                                e.push("#EXT-X-PRELOAD-HINT:".concat(a.join(","))),
                                r = !0
                            } else {
                                var d = [];
                                d.push("DURATION=".concat(s.duration)),
                                d.push('URI="'.concat(s.uri, '"')),
                                s.byterange && d.push("BYTERANGE=".concat(w(s.byterange))),
                                s.independent && d.push("INDEPENDENT=YES"),
                                s.gap && d.push("GAP=YES"),
                                e.push("#EXT-X-PART:".concat(d.join(",")))
                            }
                        }
                    } catch (e) {
                        i.e(e)
                    } finally {
                        i.f()
                    }
                    return r
                }
                e.exports = function(e) {
                    p.PARAMCHECK(e),
                    p.ASSERT("Not a playlist", "playlist" === e.type);
                    var t = new g(e.uri);
                    return t.push("#EXTM3U"),
                    e.version && t.push("#EXT-X-VERSION:".concat(e.version)),
                    e.independentSegments && t.push("#EXT-X-INDEPENDENT-SEGMENTS"),
                    e.start && t.push("#EXT-X-START:TIME-OFFSET=".concat(E(e.start.offset)).concat(e.start.precise ? ",PRECISE=YES" : "")),
                    e.isMasterPlaylist ? function(e, t) {
                        var n, r = o(t.sessionDataList);
                        try {
                            for (r.s(); !(n = r.n()).done; ) {
                                var i = n.value;
                                e.push(y(i))
                            }
                        } catch (e) {
                            r.e(e)
                        } finally {
                            r.f()
                        }
                        var s, a = o(t.sessionKeyList);
                        try {
                            for (a.s(); !(s = a.n()).done; ) {
                                var u = s.value;
                                e.push(T(u, !0))
                            }
                        } catch (e) {
                            a.e(e)
                        } finally {
                            a.f()
                        }
                        var c, l = o(t.variants);
                        try {
                            for (l.s(); !(c = l.n()).done; )
                                S(e, c.value)
                        } catch (e) {
                            l.e(e)
                        } finally {
                            l.f()
                        }
                    }(t, e) : function(e, t) {
                        var n = ""
                          , r = "";
                        if (t.targetDuration && e.push("#EXT-X-TARGETDURATION:".concat(t.targetDuration)),
                        t.lowLatencyCompatibility) {
                            var s = t.lowLatencyCompatibility
                              , a = s.canBlockReload
                              , u = s.canSkipUntil
                              , c = s.holdBack
                              , l = s.partHoldBack
                              , d = [];
                            d.push("CAN-BLOCK-RELOAD=".concat(a ? "YES" : "NO")),
                            void 0 !== u && d.push("CAN-SKIP-UNTIL=".concat(u)),
                            void 0 !== c && d.push("HOLD-BACK=".concat(c)),
                            void 0 !== l && d.push("PART-HOLD-BACK=".concat(l)),
                            e.push("#EXT-X-SERVER-CONTROL:".concat(d.join(",")))
                        }
                        t.partTargetDuration && e.push("#EXT-X-PART-INF:PART-TARGET=".concat(t.partTargetDuration)),
                        t.mediaSequenceBase && e.push("#EXT-X-MEDIA-SEQUENCE:".concat(t.mediaSequenceBase)),
                        t.discontinuitySequenceBase && e.push("#EXT-X-DISCONTINUITY-SEQUENCE:".concat(t.discontinuitySequenceBase)),
                        t.playlistType && e.push("#EXT-X-PLAYLIST-TYPE:".concat(t.playlistType)),
                        t.isIFrame && e.push("#EXT-X-I-FRAMES-ONLY"),
                        t.skip > 0 && e.push("#EXT-X-SKIP:SKIPPED-SEGMENTS=".concat(t.skip));
                        var h, f = o(t.segments);
                        try {
                            for (f.s(); !(h = f.n()).done; ) {
                                var _ = i(A(e, h.value, n, r, t.version), 2);
                                n = _[0],
                                r = _[1]
                            }
                        } catch (e) {
                            f.e(e)
                        } finally {
                            f.f()
                        }
                        t.endlist && e.push("#EXT-X-ENDLIST");
                        var p, v = o(t.renditionReports);
                        try {
                            for (v.s(); !(p = v.n()).done; ) {
                                var m = p.value
                                  , g = [];
                                g.push('URI="'.concat(m.uri, '"')),
                                g.push("LAST-MSN=".concat(m.lastMSN)),
                                void 0 !== m.lastPart && g.push("LAST-PART=".concat(m.lastPart)),
                                e.push("#EXT-X-RENDITION-REPORT:".concat(g.join(",")))
                            }
                        } catch (e) {
                            v.e(e)
                        } finally {
                            v.f()
                        }
                    }(t, e),
                    t.join("\n")
                }
            }
            ,
            890: (e, t, n) => {
                function r(e) {
                    return (r = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                        return typeof e
                    }
                    : function(e) {
                        return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                    }
                    )(e)
                }
                function i(e, t) {
                    if ("function" != typeof t && null !== t)
                        throw new TypeError("Super expression must either be null or a function");
                    e.prototype = Object.create(t && t.prototype, {
                        constructor: {
                            value: e,
                            writable: !0,
                            configurable: !0
                        }
                    }),
                    t && o(e, t)
                }
                function o(e, t) {
                    return (o = Object.setPrototypeOf || function(e, t) {
                        return e.__proto__ = t,
                        e
                    }
                    )(e, t)
                }
                function s(e) {
                    var t = function() {
                        if ("undefined" == typeof Reflect || !Reflect.construct)
                            return !1;
                        if (Reflect.construct.sham)
                            return !1;
                        if ("function" == typeof Proxy)
                            return !0;
                        try {
                            return Date.prototype.toString.call(Reflect.construct(Date, [], (function() {}
                            ))),
                            !0
                        } catch (e) {
                            return !1
                        }
                    }();
                    return function() {
                        var n, r = u(e);
                        if (t) {
                            var i = u(this).constructor;
                            n = Reflect.construct(r, arguments, i)
                        } else
                            n = r.apply(this, arguments);
                        return a(this, n)
                    }
                }
                function a(e, t) {
                    return !t || "object" !== r(t) && "function" != typeof t ? function(e) {
                        if (void 0 === e)
                            throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
                        return e
                    }(e) : t
                }
                function u(e) {
                    return (u = Object.setPrototypeOf ? Object.getPrototypeOf : function(e) {
                        return e.__proto__ || Object.getPrototypeOf(e)
                    }
                    )(e)
                }
                function c(e, t) {
                    if (!(e instanceof t))
                        throw new TypeError("Cannot call a class as a function")
                }
                var l = n(771)
                  , d = function e(t) {
                    c(this, e),
                    l.PARAMCHECK(t),
                    this.type = t
                }
                  , h = function(e) {
                    i(n, e);
                    var t = s(n);
                    function n(e) {
                        var r, i = e.isMasterPlaylist, o = e.uri, s = e.version, a = e.independentSegments, u = void 0 !== a && a, d = e.start, h = e.source;
                        return c(this, n),
                        r = t.call(this, "playlist"),
                        l.PARAMCHECK(i),
                        r.isMasterPlaylist = i,
                        r.uri = o,
                        r.version = s,
                        r.independentSegments = u,
                        r.start = d,
                        r.source = h,
                        r
                    }
                    return n
                }(d)
                  , f = function(e) {
                    i(n, e);
                    var t = s(n);
                    function n() {
                        var e, r = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
                        c(this, n),
                        r.isMasterPlaylist = !0,
                        e = t.call(this, r);
                        var i = r.variants
                          , o = void 0 === i ? [] : i
                          , s = r.currentVariant
                          , a = r.sessionDataList
                          , u = void 0 === a ? [] : a
                          , l = r.sessionKeyList
                          , d = void 0 === l ? [] : l;
                        return e.variants = o,
                        e.currentVariant = s,
                        e.sessionDataList = u,
                        e.sessionKeyList = d,
                        e
                    }
                    return n
                }(h)
                  , _ = function(e) {
                    i(n, e);
                    var t = s(n);
                    function n() {
                        var e, r = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
                        c(this, n),
                        r.isMasterPlaylist = !1,
                        e = t.call(this, r);
                        var i = r.targetDuration
                          , o = r.mediaSequenceBase
                          , s = void 0 === o ? 0 : o
                          , a = r.discontinuitySequenceBase
                          , u = void 0 === a ? 0 : a
                          , l = r.endlist
                          , d = void 0 !== l && l
                          , h = r.playlistType
                          , f = r.isIFrame
                          , _ = r.segments
                          , p = void 0 === _ ? [] : _
                          , v = r.lowLatencyCompatibility
                          , m = r.partTargetDuration
                          , g = r.renditionReports
                          , E = void 0 === g ? [] : g
                          , y = r.skip
                          , T = void 0 === y ? 0 : y
                          , S = r.hash;
                        return e.targetDuration = i,
                        e.mediaSequenceBase = s,
                        e.discontinuitySequenceBase = u,
                        e.endlist = d,
                        e.playlistType = h,
                        e.isIFrame = f,
                        e.segments = p,
                        e.lowLatencyCompatibility = v,
                        e.partTargetDuration = m,
                        e.renditionReports = E,
                        e.skip = T,
                        e.hash = S,
                        e
                    }
                    return n
                }(h)
                  , p = function(e) {
                    i(n, e);
                    var t = s(n);
                    function n(e) {
                        var r, i = e.uri, o = e.mimeType, s = e.data, a = e.duration, u = e.title, l = e.byterange, d = e.discontinuity, h = e.mediaSequenceNumber, f = void 0 === h ? 0 : h, _ = e.discontinuitySequence, p = void 0 === _ ? 0 : _, v = e.key, m = e.map, g = e.programDateTime, E = e.dateRange, y = e.markers, T = void 0 === y ? [] : y, S = e.parts, b = void 0 === S ? [] : S;
                        return c(this, n),
                        (r = t.call(this, "segment")).uri = i,
                        r.mimeType = o,
                        r.data = s,
                        r.duration = a,
                        r.title = u,
                        r.byterange = l,
                        r.discontinuity = d,
                        r.mediaSequenceNumber = f,
                        r.discontinuitySequence = p,
                        r.key = v,
                        r.map = m,
                        r.programDateTime = g,
                        r.dateRange = E,
                        r.markers = T,
                        r.parts = b,
                        r
                    }
                    return n
                }(d)
                  , v = function(e) {
                    i(n, e);
                    var t = s(n);
                    function n(e) {
                        var r, i = e.hint, o = void 0 !== i && i, s = e.uri, a = e.duration, u = e.independent, d = e.byterange, h = e.gap;
                        return c(this, n),
                        r = t.call(this, "part"),
                        l.PARAMCHECK(s),
                        r.hint = o,
                        r.uri = s,
                        r.duration = a,
                        r.independent = u,
                        r.duration = a,
                        r.byterange = d,
                        r.gap = h,
                        r
                    }
                    return n
                }(d);
                e.exports = {
                    Rendition: function e(t) {
                        var n = t.type
                          , r = t.uri
                          , i = t.groupId
                          , o = t.language
                          , s = t.assocLanguage
                          , a = t.name
                          , u = t.isDefault
                          , d = t.autoselect
                          , h = t.forced
                          , f = t.instreamId
                          , _ = t.characteristics
                          , p = t.channels;
                        c(this, e),
                        l.PARAMCHECK(n, i, a),
                        l.CONDITIONALASSERT(["SUBTITLES" === n, r], ["CLOSED-CAPTIONS" === n, f], ["CLOSED-CAPTIONS" === n, !r], [h, "SUBTITLES" === n]),
                        this.type = n,
                        this.uri = r,
                        this.groupId = i,
                        this.language = o,
                        this.assocLanguage = s,
                        this.name = a,
                        this.isDefault = u,
                        this.autoselect = d,
                        this.forced = h,
                        this.instreamId = f,
                        this.characteristics = _,
                        this.channels = p
                    },
                    Variant: function e(t) {
                        var n = t.uri
                          , r = t.isIFrameOnly
                          , i = void 0 !== r && r
                          , o = t.bandwidth
                          , s = t.averageBandwidth
                          , a = t.codecs
                          , u = t.resolution
                          , d = t.frameRate
                          , h = t.hdcpLevel
                          , f = t.audio
                          , _ = void 0 === f ? [] : f
                          , p = t.video
                          , v = void 0 === p ? [] : p
                          , m = t.subtitles
                          , g = void 0 === m ? [] : m
                          , E = t.closedCaptions
                          , y = void 0 === E ? [] : E
                          , T = t.currentRenditions
                          , S = void 0 === T ? {
                            audio: 0,
                            video: 0,
                            subtitles: 0,
                            closedCaptions: 0
                        } : T;
                        c(this, e),
                        l.PARAMCHECK(n, o),
                        this.uri = n,
                        this.isIFrameOnly = i,
                        this.bandwidth = o,
                        this.averageBandwidth = s,
                        this.codecs = a,
                        this.resolution = u,
                        this.frameRate = d,
                        this.hdcpLevel = h,
                        this.audio = _,
                        this.video = v,
                        this.subtitles = g,
                        this.closedCaptions = y,
                        this.currentRenditions = S
                    },
                    SessionData: function e(t) {
                        var n = t.id
                          , r = t.value
                          , i = t.uri
                          , o = t.language;
                        c(this, e),
                        l.PARAMCHECK(n, r || i),
                        l.ASSERT("SessionData cannot have both value and uri, shoud be either.", !(r && i)),
                        this.id = n,
                        this.value = r,
                        this.uri = i,
                        this.language = o
                    },
                    Key: function e(t) {
                        var n = t.method
                          , r = t.uri
                          , i = t.iv
                          , o = t.format
                          , s = t.formatVersion;
                        c(this, e),
                        l.PARAMCHECK(n),
                        l.CONDITIONALPARAMCHECK(["NONE" !== n, r]),
                        l.CONDITIONALASSERT(["NONE" === n, !(r || i || o || s)]),
                        this.method = n,
                        this.uri = r,
                        this.iv = i,
                        this.format = o,
                        this.formatVersion = s
                    },
                    MediaInitializationSection: function e(t) {
                        var n = t.hint
                          , r = void 0 !== n && n
                          , i = t.uri
                          , o = t.mimeType
                          , s = t.byterange;
                        c(this, e),
                        l.PARAMCHECK(i),
                        this.hint = r,
                        this.uri = i,
                        this.mimeType = o,
                        this.byterange = s
                    },
                    DateRange: function e(t) {
                        var n = t.id
                          , r = t.classId
                          , i = t.start
                          , o = t.end
                          , s = t.duration
                          , a = t.plannedDuration
                          , u = t.endOnNext
                          , d = t.attributes
                          , h = void 0 === d ? {} : d;
                        c(this, e),
                        l.PARAMCHECK(n),
                        l.CONDITIONALPARAMCHECK([!0 === u, r]),
                        l.CONDITIONALASSERT([o, i], [o, i <= o], [s, s >= 0], [a, a >= 0]),
                        this.id = n,
                        this.classId = r,
                        this.start = i,
                        this.end = o,
                        this.duration = s,
                        this.plannedDuration = a,
                        this.endOnNext = u,
                        this.attributes = h
                    },
                    SpliceInfo: function e(t) {
                        var n = t.type
                          , r = t.duration
                          , i = t.tagName
                          , o = t.value;
                        c(this, e),
                        l.PARAMCHECK(n),
                        l.CONDITIONALPARAMCHECK(["OUT" === n, r]),
                        l.CONDITIONALPARAMCHECK(["RAW" === n, i]),
                        this.type = n,
                        this.duration = r,
                        this.tagName = i,
                        this.value = o
                    },
                    Playlist: h,
                    MasterPlaylist: f,
                    MediaPlaylist: _,
                    Segment: p,
                    PartialSegment: v,
                    RenditionReport: function e(t) {
                        var n = t.uri
                          , r = t.lastMSN
                          , i = t.lastPart;
                        c(this, e),
                        l.PARAMCHECK(n),
                        this.uri = n,
                        this.lastMSN = r,
                        this.lastPart = i
                    }
                }
            }
            ,
            771: e => {
                function t(e, t) {
                    return function(e) {
                        if (Array.isArray(e))
                            return e
                    }(e) || function(e, t) {
                        if ("undefined" != typeof Symbol && Symbol.iterator in Object(e)) {
                            var n = []
                              , r = !0
                              , i = !1
                              , o = void 0;
                            try {
                                for (var s, a = e[Symbol.iterator](); !(r = (s = a.next()).done) && (n.push(s.value),
                                !t || n.length !== t); r = !0)
                                    ;
                            } catch (e) {
                                i = !0,
                                o = e
                            } finally {
                                try {
                                    r || null == a.return || a.return()
                                } finally {
                                    if (i)
                                        throw o
                                }
                            }
                            return n
                        }
                    }(e, t) || r(e, t) || function() {
                        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                    }()
                }
                function n(e, t) {
                    var n;
                    if ("undefined" == typeof Symbol || null == e[Symbol.iterator]) {
                        if (Array.isArray(e) || (n = r(e)) || t && e && "number" == typeof e.length) {
                            n && (e = n);
                            var i = 0
                              , o = function() {};
                            return {
                                s: o,
                                n: function() {
                                    return i >= e.length ? {
                                        done: !0
                                    } : {
                                        done: !1,
                                        value: e[i++]
                                    }
                                },
                                e: function(e) {
                                    throw e
                                },
                                f: o
                            }
                        }
                        throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                    }
                    var s, a = !0, u = !1;
                    return {
                        s: function() {
                            n = e[Symbol.iterator]()
                        },
                        n: function() {
                            var e = n.next();
                            return a = e.done,
                            e
                        },
                        e: function(e) {
                            u = !0,
                            s = e
                        },
                        f: function() {
                            try {
                                a || null == n.return || n.return()
                            } finally {
                                if (u)
                                    throw s
                            }
                        }
                    }
                }
                function r(e, t) {
                    if (e) {
                        if ("string" == typeof e)
                            return i(e, t);
                        var n = Object.prototype.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name),
                        "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? i(e, t) : void 0
                    }
                }
                function i(e, t) {
                    (null == t || t > e.length) && (t = e.length);
                    for (var n = 0, r = new Array(t); n < t; n++)
                        r[n] = e[n];
                    return r
                }
                var o = {};
                function s(e) {
                    if (o.strictMode)
                        throw e;
                    o.silent
                }
                function a(e) {
                    var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 10;
                    if ("number" == typeof e)
                        return e;
                    var n = 10 === t ? Number.parseFloat(e, t) : Number.parseInt(e, t);
                    return Number.isNaN(n) ? 0 : n
                }
                e.exports = {
                    THROW: s,
                    ASSERT: function(e) {
                        for (var r = arguments.length, i = new Array(r > 1 ? r - 1 : 0), o = 1; o < r; o++)
                            i[o - 1] = arguments[o];
                        var a, u = n(i.entries());
                        try {
                            for (u.s(); !(a = u.n()).done; ) {
                                var c = t(a.value, 2)
                                  , l = c[0];
                                c[1] || s(new Error("".concat(e, " : Failed at [").concat(l, "]")))
                            }
                        } catch (e) {
                            u.e(e)
                        } finally {
                            u.f()
                        }
                    },
                    CONDITIONALASSERT: function() {
                        for (var e = arguments.length, r = new Array(e), i = 0; i < e; i++)
                            r[i] = arguments[i];
                        var o, a = n(r.entries());
                        try {
                            for (a.s(); !(o = a.n()).done; ) {
                                var u = t(o.value, 2)
                                  , c = u[0]
                                  , l = t(u[1], 2)
                                  , d = l[0]
                                  , h = l[1];
                                d && (h || s(new Error("Conditional Assert : Failed at [".concat(c, "]"))))
                            }
                        } catch (e) {
                            a.e(e)
                        } finally {
                            a.f()
                        }
                    },
                    PARAMCHECK: function() {
                        for (var e = arguments.length, r = new Array(e), i = 0; i < e; i++)
                            r[i] = arguments[i];
                        var o, a = n(r.entries());
                        try {
                            for (a.s(); !(o = a.n()).done; ) {
                                var u = t(o.value, 2)
                                  , c = u[0];
                                void 0 === u[1] && s(new Error("Param Check : Failed at [".concat(c, "]")))
                            }
                        } catch (e) {
                            a.e(e)
                        } finally {
                            a.f()
                        }
                    },
                    CONDITIONALPARAMCHECK: function() {
                        for (var e = arguments.length, r = new Array(e), i = 0; i < e; i++)
                            r[i] = arguments[i];
                        var o, a = n(r.entries());
                        try {
                            for (a.s(); !(o = a.n()).done; ) {
                                var u = t(o.value, 2)
                                  , c = u[0]
                                  , l = t(u[1], 2)
                                  , d = l[0]
                                  , h = l[1];
                                d && void 0 === h && s(new Error("Conditional Param Check : Failed at [".concat(c, "]")))
                            }
                        } catch (e) {
                            a.e(e)
                        } finally {
                            a.f()
                        }
                    },
                    INVALIDPLAYLIST: function(e) {
                        s(new Error("Invalid Playlist : ".concat(e)))
                    },
                    toNumber: a,
                    hexToByteSequence: function(e) {
                        (e.startsWith("0x") || e.startsWith("0X")) && (e = e.slice(2));
                        for (var t = [], n = 0; n < e.length; n += 2)
                            t.push(a(e.slice(n, n + 2), 16));
                        return Buffer.from(t)
                    },
                    byteSequenceToHex: function(e) {
                        var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0
                          , n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : e.length;
                        n <= t && s(new Error("end must be larger than start : start=".concat(t, ", end=").concat(n)));
                        for (var r = [], i = t; i < n; i++)
                            r.push("0".concat((255 & e[i]).toString(16).toUpperCase()).slice(-2));
                        return "0x".concat(r.join(""))
                    },
                    tryCatch: function(e, t) {
                        try {
                            return e()
                        } catch (e) {
                            return t(e)
                        }
                    },
                    splitAt: function(e, t) {
                        for (var n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, r = -1, i = 0, o = 0; i < e.length; i++)
                            if (e[i] === t) {
                                if (o++ === n)
                                    return [e.slice(0, i), e.slice(i + 1)];
                                r = i
                            }
                        return -1 !== r ? [e.slice(0, r), e.slice(r + 1)] : [e]
                    },
                    trim: function(e) {
                        var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : " ";
                        return e ? (e = e.trim(),
                        " " === t || (e.startsWith(t) && (e = e.slice(1)),
                        e.endsWith(t) && (e = e.slice(0, -1))),
                        e) : e
                    },
                    splitByCommaWithPreservingQuotes: function(e) {
                        for (var t = [], n = !0, r = 0, i = [], o = 0; o < e.length; o++) {
                            var s = e[o];
                            n && "," === s ? (t.push(e.slice(r, o).trim()),
                            r = o + 1) : '"' !== s && "'" !== s || (n ? (i.push(s),
                            n = !1) : s === i[i.length - 1] ? (i.pop(),
                            n = !0) : i.push(s))
                        }
                        return t.push(e.slice(r).trim()),
                        t
                    },
                    camelify: function(e) {
                        var t, r = [], i = !1, o = n(e);
                        try {
                            for (o.s(); !(t = o.n()).done; ) {
                                var s = t.value;
                                "-" !== s && "_" !== s ? i ? (r.push(s.toUpperCase()),
                                i = !1) : r.push(s.toLowerCase()) : i = !0
                            }
                        } catch (e) {
                            o.e(e)
                        } finally {
                            o.f()
                        }
                        return r.join("")
                    },
                    formatDate: function(e) {
                        var t = e.getUTCFullYear()
                          , n = ("0" + (e.getUTCMonth() + 1)).slice(-2)
                          , r = ("0" + e.getUTCDate()).slice(-2)
                          , i = ("0" + e.getUTCHours()).slice(-2)
                          , o = ("0" + e.getUTCMinutes()).slice(-2)
                          , s = ("0" + e.getUTCSeconds()).slice(-2)
                          , a = ("00" + e.getUTCMilliseconds()).slice(-3);
                        return "".concat(t, "-").concat(n, "-").concat(r, "T").concat(i, ":").concat(o, ":").concat(s, ".").concat(a, "Z")
                    },
                    hasOwnProp: function(e, t) {
                        return Object.hasOwnProperty.call(e, t)
                    },
                    setOptions: function() {
                        var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
                        o = Object.assign(o, e)
                    },
                    getOptions: function() {
                        return Object.assign({}, o)
                    }
                }
            }
        },
        t = {},
        function n(r) {
            if (t[r])
                return t[r].exports;
            var i = t[r] = {
                exports: {}
            };
            return e[r](i, i.exports, n),
            i.exports
        }(851);
        var e, t
    }()
}
));
function Jv() {
    return Jv = Object.assign || function(e) {
        for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var r in n)
                Object.prototype.hasOwnProperty.call(n, r) && (e[r] = n[r])
        }
        return e
    }
    ,
    Jv.apply(this, arguments)
}
var Zv, em = ["bottom", "height", "left", "right", "top", "width"], tm = new Map, nm = function e() {
    var t = [];
    tm.forEach((function(e, n) {
        var r = n.getBoundingClientRect();
        (function(e, t) {
            return void 0 === e && (e = {}),
            void 0 === t && (t = {}),
            em.some((function(n) {
                return e[n] !== t[n]
            }
            ))
        }
        )(r, e.rect) && (e.rect = r,
        t.push(e))
    }
    )),
    t.forEach((function(e) {
        e.callbacks.forEach((function(t) {
            return t(e.rect)
        }
        ))
    }
    )),
    Zv = window.requestAnimationFrame(e)
}, rm = "undefined" != typeof window ? Iv.useLayoutEffect : Iv.useEffect;
function im(e, t) {
    void 0 === t && (t = {
        width: 0,
        height: 0
    });
    var n = Iv.useState(e.current)
      , r = n[0]
      , i = n[1]
      , o = Iv.useReducer(om, t)
      , s = o[0]
      , a = o[1]
      , u = Iv.useRef(!1);
    return rm((function() {
        e.current !== r && i(e.current)
    }
    )),
    rm((function() {
        if (r && !u.current) {
            u.current = !0;
            var e = r.getBoundingClientRect();
            a({
                rect: e
            })
        }
    }
    ), [r]),
    Iv.useEffect((function() {
        if (r) {
            var e = function(e, t) {
                return {
                    observe: function() {
                        var n = 0 === tm.size;
                        tm.has(e) ? tm.get(e).callbacks.push(t) : tm.set(e, {
                            rect: void 0,
                            hasRectChanged: !1,
                            callbacks: [t]
                        }),
                        n && nm()
                    },
                    unobserve: function() {
                        var n = tm.get(e);
                        if (n) {
                            var r = n.callbacks.indexOf(t);
                            r >= 0 && n.callbacks.splice(r, 1),
                            n.callbacks.length || tm.delete(e),
                            tm.size || cancelAnimationFrame(Zv)
                        }
                    }
                }
            }(r, (function(e) {
                a({
                    rect: e
                })
            }
            ));
            return e.observe(),
            function() {
                e.unobserve()
            }
        }
    }
    ), [r]),
    s
}
function om(e, t) {
    var n = t.rect;
    return e.height !== n.height || e.width !== n.width ? n : e
}
var sm = function() {
    return 50
}
  , am = function(e) {
    return e
}
  , um = function(e, t) {
    return e[t ? "offsetWidth" : "offsetHeight"]
}
  , cm = function(e) {
    for (var t = Math.max(e.start - e.overscan, 0), n = Math.min(e.end + e.overscan, e.size - 1), r = [], i = t; i <= n; i++)
        r.push(i);
    return r
};
function lm(e) {
    var t, n = e.size, r = void 0 === n ? 0 : n, i = e.estimateSize, o = void 0 === i ? sm : i, s = e.overscan, a = void 0 === s ? 1 : s, u = e.paddingStart, c = void 0 === u ? 0 : u, l = e.paddingEnd, d = void 0 === l ? 0 : l, h = e.parentRef, f = e.horizontal, _ = e.scrollToFn, p = e.useObserver, v = e.initialRect, m = e.onScrollElement, g = e.scrollOffsetFn, E = e.keyExtractor, y = void 0 === E ? am : E, T = e.measureSize, S = void 0 === T ? um : T, b = e.rangeExtractor, A = void 0 === b ? cm : b, w = f ? "width" : "height", I = f ? "scrollLeft" : "scrollTop", k = Iv.useRef({
        scrollOffset: 0,
        measurements: []
    }), R = Iv.useState(0), P = R[0], D = R[1];
    k.current.scrollOffset = P;
    var L = (p || im)(h, v)[w];
    k.current.outerSize = L;
    var O = Iv.useCallback((function(e) {
        h.current && (h.current[I] = e)
    }
    ), [h, I])
      , C = _ || O;
    _ = Iv.useCallback((function(e) {
        C(e, O)
    }
    ), [O, C]);
    var N = Iv.useState({})
      , M = N[0]
      , x = N[1]
      , U = Iv.useCallback((function() {
        return x({})
    }
    ), [])
      , F = Iv.useRef([])
      , V = Iv.useMemo((function() {
        var e = F.current.length > 0 ? Math.min.apply(Math, F.current) : 0;
        F.current = [];
        for (var t = k.current.measurements.slice(0, e), n = e; n < r; n++) {
            var i = y(n)
              , s = M[i]
              , a = t[n - 1] ? t[n - 1].end : c
              , u = "number" == typeof s ? s : o(n)
              , l = a + u;
            t[n] = {
                index: n,
                start: a,
                size: u,
                end: l,
                key: i
            }
        }
        return t
    }
    ), [o, M, c, r, y])
      , j = ((null == (t = V[r - 1]) ? void 0 : t.end) || c) + d;
    k.current.measurements = V,
    k.current.totalSize = j;
    var H = m ? m.current : h.current
      , B = Iv.useRef(g);
    B.current = g,
    rm((function() {
        if (H) {
            var e = function(e) {
                var t = B.current ? B.current(e) : H[I];
                D(t)
            };
            return e(),
            H.addEventListener("scroll", e, {
                capture: !1,
                passive: !0
            }),
            function() {
                H.removeEventListener("scroll", e)
            }
        }
        D(0)
    }
    ), [H, I]);
    var X = function(e) {
        for (var t = e.measurements, n = e.outerSize, r = e.scrollOffset, i = t.length - 1, o = dm(0, i, (function(e) {
            return t[e].start
        }
        ), r), s = o; s < i && t[s].end < r + n; )
            s++;
        return {
            start: o,
            end: s
        }
    }(k.current)
      , W = X.start
      , q = X.end
      , G = Iv.useMemo((function() {
        return A({
            start: W,
            end: q,
            overscan: a,
            size: V.length
        })
    }
    ), [W, q, a, V.length, A])
      , K = Iv.useRef(S);
    K.current = S;
    var Y = Iv.useMemo((function() {
        for (var e = [], t = function(t, n) {
            var r = G[t]
              , i = Jv(Jv({}, V[r]), {}, {
                measureRef: function(e) {
                    if (e) {
                        var t = K.current(e, f);
                        if (t !== i.size) {
                            var n = k.current.scrollOffset;
                            i.start < n && O(n + (t - i.size)),
                            F.current.push(r),
                            x((function(e) {
                                var n;
                                return Jv(Jv({}, e), {}, ((n = {})[i.key] = t,
                                n))
                            }
                            ))
                        }
                    }
                }
            });
            e.push(i)
        }, n = 0, r = G.length; n < r; n++)
            t(n);
        return e
    }
    ), [G, O, f, V])
      , $ = Iv.useRef(!1);
    rm((function() {
        $.current && x({}),
        $.current = !0
    }
    ), [o]);
    var z = Iv.useCallback((function(e, t) {
        var n = (void 0 === t ? {} : t).align
          , r = void 0 === n ? "start" : n
          , i = k.current
          , o = i.scrollOffset
          , s = i.outerSize;
        "auto" === r && (r = e <= o ? "start" : e >= o + s ? "end" : "start"),
        "start" === r ? _(e) : "end" === r ? _(e - s) : "center" === r && _(e - s / 2)
    }
    ), [_])
      , Q = Iv.useCallback((function(e, t) {
        var n = void 0 === t ? {} : t
          , i = n.align
          , o = void 0 === i ? "auto" : i
          , s = function(e, t) {
            if (null == e)
                return {};
            var n, r, i = {}, o = Object.keys(e);
            for (r = 0; r < o.length; r++)
                n = o[r],
                t.indexOf(n) >= 0 || (i[n] = e[n]);
            return i
        }(n, ["align"])
          , a = k.current
          , u = a.measurements
          , c = a.scrollOffset
          , l = a.outerSize
          , d = u[Math.max(0, Math.min(e, r - 1))];
        if (d) {
            if ("auto" === o)
                if (d.end >= c + l)
                    o = "end";
                else {
                    if (!(d.start <= c))
                        return;
                    o = "start"
                }
            var h = "center" === o ? d.start + d.size / 2 : "end" === o ? d.end : d.start;
            z(h, Jv({
                align: o
            }, s))
        }
    }
    ), [z, r])
      , J = Iv.useCallback((function() {
        for (var e = arguments.length, t = new Array(e), n = 0; n < e; n++)
            t[n] = arguments[n];
        Q.apply(void 0, t),
        requestAnimationFrame((function() {
            Q.apply(void 0, t)
        }
        ))
    }
    ), [Q]);
    return {
        virtualItems: Y,
        totalSize: j,
        scrollToOffset: z,
        scrollToIndex: J,
        measure: U
    }
}
var dm = function(e, t, n, r) {
    for (; e <= t; ) {
        var i = (e + t) / 2 | 0
          , o = n(i);
        if (o < r)
            e = i + 1;
        else {
            if (!(o > r))
                return i;
            t = i - 1
        }
    }
    return e > 0 ? e - 1 : 0
};
export {ao as $, El as A, Sl as B, th as C, pl as D, Pn as E, vl as F, Sh as G, bl as H, wl as I, Il as J, Vi as K, Hl as L, rh as M, Wi as N, Xi as O, ml as P, gl as Q, Al as R, Tl as S, Hi as T, Ac as U, Ui as V, yo as W, To as X, Eo as Y, mo as Z, T as _, Ae as a, s as a$, L as a0, ih as a1, Kt as a2, At as a3, Dh as a4, Lh as a5, Fh as a6, tf as a7, ef as a8, Ri as a9, Ip as aA, Rp as aB, Pv as aC, Lp as aD, Ov as aE, Rv as aF, Kv as aG, M as aH, Dv as aI, Yp as aJ, ev as aK, V_ as aL, v as aM, H_ as aN, Pp as aO, lp as aP, $_ as aQ, cp as aR, kp as aS, dv as aT, zv as aU, de as aV, ap as aW, Bi as aX, o as aY, Ql as aZ, a as a_, me as aa, he as ab, ah as ac, ge as ad, _e as ae, pc as af, nh as ag, _d as ah, ou as ai, iu as aj, we as ak, rf as al, Xf as am, Gf as an, qf as ao, d_ as ap, pe as aq, tt as ar, nu as as, ru as at, L_ as au, A_ as av, C_ as aw, Ie as ax, Ap as ay, Sp as az, g as b, bd as b0, bn as b1, In as b2, An as b3, Te as b4, Jd as b5, ae as b6, j as b7, N as b8, Uh as b9, Uc as ba, st as bb, Qv as bc, w as bd, I as be, O as bf, De as bg, t as bh, Pe as bi, C as bj, su as bk, lm as bl, di as c, Se as d, F as e, Yl as f, on as g, e as h, Zd as i, d as j, E as k, ve as l, hh as m, h as n, kd as o, be as p, il as q, Qe as r, se as s, ye as t, l as u, dh as v, _ as w, Ce as x, Ph as y, yl as z};
