/* VimeoPlayer - v4.44.4 - 2025-09-29 - https://player.vimeo.com/NOTICE.txt */
import {_ as e, d as t, a as n, i as o, s as i, b as r, C as a, c as l, e as s, M as c, f as d, g as u, h as _, x as p, j as m, k as v, t as f, l as h, V as E, m as g, T as b, n as C, r as T, o as y, P as L, G as A, p as S, q as I, u as O, v as P, E as R, w as N, y as D, z as w, A as k, B as M, Q as V, S as B, D as x, F as U, H, R as F, I as G, J as W, K as Y, L as $, N as K, O as q, U as z, W as j, X, Y as Z, Z as Q, $ as J, a0 as ee, a1 as te, a2 as ne, a3 as oe, a4 as ie, a5 as re, a6 as ae, a7 as le, a8 as se, a9 as ce, aa as de, ab as ue, ac as _e, ad as pe, ae as me, af as ve, ag as fe, ah as he, ai as Ee, aj as ge, ak as be, al as Ce, am as Te, an as ye, ao as Le, ap as Ae, aq as Se, ar as Ie, as as Oe, at as Pe, au as Re, av as Ne, aw as De, ax as we, ay as ke, az as Me, aA as Ve, aB as Be, aC as xe, aD as Ue, aE as He, aF as Fe, aG as Ge, aH as We, aI as Ye, aJ as $e, aK as Ke, aL as qe, aM as ze, aN as je, aO as Xe, aP as Ze, aQ as Qe, aR as Je, aS as et, aT as tt, aU as nt, aV as ot, aW as it, aX as rt, aY as at, aZ as lt, a_ as st, a$ as ct, b0 as dt, b1 as ut, b2 as _t, b3 as pt, b4 as mt, b5 as vt, b6 as ft, b7 as ht, b8 as Et, b9 as gt, ba as bt, bb as Ct} from "./vendor.module.js";
export {a8 as BigScreen, bb as requestModule} from "./vendor.module.js";
"classList"in SVGElement.prototype || Object.defineProperty(SVGElement.prototype, "classList", {
    get: function() {
        var e = this;
        return {
            contains: function(t) {
                return -1 !== e.className.baseVal.split(" ").indexOf(t)
            },
            add: function(t) {
                var n = (e.getAttribute("class") + " " + t).trim();
                return e.setAttribute("class", n)
            },
            remove: function(t) {
                var n = e.getAttribute("class") || ""
                  , o = new RegExp("(?:^|\\s)" + t + "(?!\\S)","g");
                n = n.replace(o, "").trim(),
                e.setAttribute("class", n)
            },
            toggle: function(e) {
                this.contains(e) ? this.remove(e) : this.add(e)
            }
        }
    }
});
const Tt = Symbol("_spatialUnsupported")
  , yt = Symbol("_spatialFailure")
  , Lt = "vimeo-logo"
  , At = "video-title"
  , St = "video-byline"
  , It = "video-portrait"
  , Ot = "chapter-share-base"
  , Pt = "anybody"
  , Rt = "nobody"
  , Nt = "password"
  , Dt = "disable"
  , wt = "ptv"
  , kt = "unlisted"
  , Mt = {
    h264: "video/mp4",
    hls: "application/vnd.apple.mpegurl",
    hlsLive: "application/x-mpegURL",
    dash: "application/vnd.vimeo.dash+json",
    dashMpd: "video/vnd.mpeg.dash.mpd",
    vp6: "video/x-flv",
    vp8: "video/webm",
    webm: "video/webm",
    hds: "application/f4m"
}
  , Vt = Symbol("_seek")
  , Bt = Symbol("_changeVolume")
  , xt = Symbol("_changeMuted")
  , Ut = Symbol("_showOverlay")
  , Ht = Symbol("_reset")
  , Ft = Symbol("_changeLoop")
  , Gt = Symbol("_changeQuality")
  , Wt = Symbol("_openVimeo")
  , Yt = Symbol("_changeColor")
  , $t = Symbol("_disableVolume")
  , Kt = Symbol("_enableVolume")
  , qt = Symbol("_disableCaptions")
  , zt = Symbol("_enableCaptions")
  , jt = Symbol("_forceFullscreen")
  , Xt = Symbol("_turnCaptionsOn")
  , Zt = Symbol("_turnCaptionsOff")
  , Qt = Symbol("_changeCaptionsStyles")
  , Jt = Symbol("_resetCaptionsStyles")
  , en = Symbol("_toggleNativeControls")
  , tn = Symbol("_showOutro")
  , nn = Symbol("_hideOutro")
  , on = Symbol("_setControlsVisibility")
  , rn = Symbol("_overrideControlbarBehavior")
  , an = Symbol("_activatePictureInPicture")
  , ln = Symbol("_deactivatePictureInPicture")
  , sn = Symbol("_attachSpatialPlaybackEvents")
  , cn = Symbol("_revealSpatialControls")
  , dn = Symbol("_setTime")
  , un = Symbol("_addCard")
  , _n = Symbol("_removeCard")
  , pn = Symbol("_changePlaybackRate")
  , mn = Symbol("_destroy")
  , vn = Symbol("_changeAudioTrack")
  , fn = Symbol("_requestCompleteLiveSubtitles")
  , hn = Symbol("_closeRemoteComponent")
  , En = Symbol("_updateLiveSubtitleRequests")
  , gn = Symbol("_showVideoThumbnail")
  , bn = Symbol("_hideVideoThumbnail")
  , Cn = Symbol("_showLocalAccessGate")
  , Tn = Symbol("_error")
  , yn = Symbol("_playRejected")
  , Ln = Symbol("_playResolved")
  , An = Symbol("_paused")
  , Sn = Symbol("_pausedForAd")
  , In = Symbol("_resumedAfterAd")
  , On = Symbol("_ended")
  , Pn = Symbol("_volumeChanged")
  , Rn = Symbol("_mutedChanged")
  , Nn = Symbol("_qualityChanged")
  , Dn = Symbol("_targetTimeReached")
  , wn = Symbol("_firstTimeUpdate")
  , kn = Symbol("_playbackRateChanged")
  , Mn = Symbol("_nudgeAttempted")
  , Vn = Symbol("_showNudgeNotification")
  , Bn = Symbol("_nudgeEnded")
  , xn = Symbol("_fragmentChanged")
  , Un = Symbol("_fullscreenButtonPressed")
  , Hn = Symbol("_pauseButtonPressed")
  , Fn = Symbol("_playButtonPressed")
  , Gn = Symbol("_prefsButtonPressed")
  , Wn = Symbol("_ccButtonPressed")
  , Yn = Symbol("_chapterSeekAttempted")
  , $n = Symbol("_chapterSeek")
  , Kn = Symbol("_chapterChanged")
  , qn = Symbol("_scrubbingStarted")
  , zn = Symbol("_scrubbingEnded")
  , jn = Symbol("_controlBarVisibilityChanged")
  , Xn = Symbol("_toastVisibilityChanged")
  , Zn = Symbol("_sidedockVisibilityChanged")
  , Qn = Symbol("_menuVisibilityChanged")
  , Jn = Symbol("_captionsChanged")
  , eo = Symbol("_cuePointAdded")
  , to = Symbol("_cuePointRemoved")
  , no = Symbol("_stereoscopicButtonPressed")
  , oo = Symbol("_menuPanelOpened")
  , io = Symbol("_badgePressed")
  , ro = Symbol("_willEnterFullscreen")
  , ao = Symbol("_didEnterFullscreen")
  , lo = Symbol("_willExitFullscreen")
  , so = Symbol("_didExitFullscreen")
  , co = Symbol("_likeButtonPressed")
  , uo = Symbol("_watchLaterButtonPressed")
  , _o = Symbol("_shareButtonPressed")
  , po = Symbol("_embedButtonPressed")
  , mo = Symbol("_vodButtonPressed")
  , vo = Symbol("_collectionsButtonPressed")
  , fo = Symbol("_followButtonPressed")
  , ho = Symbol("_overlayOpened")
  , Eo = Symbol("_overlayClosed")
  , go = Symbol("_facebookButtonPressed")
  , bo = Symbol("_twitterButtonPressed")
  , Co = Symbol("_emailButtonPressed")
  , To = Symbol("_popupOpened")
  , yo = Symbol("_debugButtonPressed")
  , Lo = Symbol("_popupClosed")
  , Ao = Symbol("_showAndroidVRDeepLink")
  , So = Symbol("_debugDataChange")
  , Io = Symbol("_mousedOut")
  , Oo = Symbol("_mousedOver")
  , Po = Symbol("_mouseTimeout")
  , Ro = Symbol("_liked")
  , No = Symbol("_unliked")
  , Do = Symbol("_addedToWatchLater")
  , wo = Symbol("_removedFromWatchLater")
  , ko = Symbol("_userLogIn")
  , Mo = Symbol("_userLoggedIn")
  , Vo = Symbol("_userLoggedOut")
  , Bo = Symbol("_loginFailure")
  , xo = Symbol("_configChanged")
  , Uo = Symbol("_liveEventSettingsChanged")
  , Ho = Symbol("_passwordUnlocked")
  , Fo = Symbol("_privateUnlocked")
  , Go = Symbol("_enteredTinyMode")
  , Wo = Symbol("_enteredMiniMode")
  , Yo = Symbol("_enteredNormalMode")
  , $o = Symbol("_assetUrlsRefreshed")
  , Ko = Symbol("_embedSettingChanged")
  , qo = Symbol("_createInteractiveChanged")
  , zo = Symbol("_ottMetadataSet")
  , jo = Symbol("_outroDisplayed")
  , Xo = Symbol("_outroHidden")
  , Zo = Symbol("_outroVideoPressed")
  , Qo = Symbol("_becameActive")
  , Jo = Symbol("_becameInactive")
  , ei = Symbol("_loadVideo")
  , ti = Symbol("_swapVideo")
  , ni = Symbol("_outroLinkPressed")
  , oi = Symbol("_followed")
  , ii = Symbol("_unfollowed")
  , ri = Symbol("_outroImagePressed")
  , ai = Symbol("_outroCtaPressed")
  , li = Symbol("_cardDisplayed")
  , si = Symbol("_cardPressed")
  , ci = Symbol("_spaceChanged")
  , di = Symbol("_displayContextChanged")
  , ui = Symbol("_videoModuleReady")
  , _i = Symbol("_statsModuleReady")
  , pi = Symbol("_apiModuleReady")
  , mi = Symbol("_ready")
  , vi = Symbol("_notificationHidden")
  , fi = Symbol("_airPlayAvailable")
  , hi = Symbol("_airPlayNotAvailable")
  , Ei = Symbol("_airPlayActivated")
  , gi = Symbol("_airPlayDeactivated")
  , bi = Symbol("_airPlayButtonPressed")
  , Ci = Symbol("_adBuffering")
  , Ti = Symbol("_adCanPlay")
  , yi = Symbol("_adComplete")
  , Li = Symbol("_adClicked")
  , Ai = Symbol("_adError")
  , Si = Symbol("_adPaused")
  , Ii = Symbol("_adResumed")
  , Oi = Symbol("_adStarted")
  , Pi = Symbol("_adSkipped")
  , Ri = Symbol("_allAdsCompleted")
  , Ni = Symbol("_logMetric")
  , Di = Symbol("_interactiveHotspotClicked")
  , wi = Symbol("_interactiveOverlayPanelClicked")
  , ki = Symbol("_interactiveMarkerClicked")
  , Mi = Symbol("_interactiveSeekCall")
  , Vi = Symbol("_transcriptChanged")
  , Bi = Symbol("_rightContentAreaVisibilityChange")
  , xi = Symbol("_rightContentAreaEnabled")
  , Ui = Symbol("_rightContentAreaDisabled")
  , Hi = Symbol("_transcriptNavActive")
  , Fi = Symbol("_transcriptSessionStarted")
  , Gi = Symbol("_transcriptKeyPressed")
  , Wi = Symbol("_aiWidgetKeyPressed")
  , Yi = Symbol("_qoeSurveyPresented")
  , $i = Symbol("_languagesToastPresented")
  , Ki = Symbol("_parentUrlAvailable")
  , qi = Symbol("_liveEventSafeToPlay")
  , zi = Symbol("_startTimeUpdated")
  , ji = Symbol("_endTimeUpdated")
  , Xi = Symbol("_remoteComponentMounted")
  , Zi = Symbol("_accessGateOpened")
  , Qi = Symbol("_accessGateClosed")
  , Ji = Symbol("_eventedStoreCreated")
  , er = Symbol("_outroDataReceived")
  , tr = Symbol("_videoThumbnailLoadComplete")
  , nr = Symbol("_privateLoginStatusUpdated")
  , or = Symbol("_frameCaptured")
  , ir = Symbol("_playbackLocked")
  , rr = Symbol("_playbackUnlocked");
let ar = {};
function lr(e="", t={}) {
    var n;
    if (null != (n = ar.en) && n[e] && (e = ar.en[e]),
    Object.keys(t).forEach((n => {
        e = e.replace(new RegExp(`{${n}}`,"g"), t[n])
    }
    )),
    e.match(/\{\w+}/))
        throw new Error("Missing token definition.");
    return e
}
function sr(e) {
    let t, n, o;
    return e = parseFloat(e),
    isNaN(e) || e < 0 ? "0" : e < 1e3 ? e.toString() : e >= 1e3 && e < 1e6 ? (o = Math.floor(e / 1e3),
    t = Math.round(e % 1e3 / 100),
    o + "." + t + "mil") : (n = Math.floor(e / 1e6),
    t = Math.round(e % 1e6 / 1e5),
    n + "." + t + "mi")
}
function cr(e) {
    return !isNaN(e) && parseInt(Number(e), 10) == e && !isNaN(parseInt(e, 10))
}
function dr(e) {
    return encodeURIComponent(e).replace(/%([0-9A-F]{2})/g, ( (e, t) => String.fromCharCode("0x" + t)))
}
const ur = function(t) {
    const n = o => o.length >= t.length ? t.apply(this, o) : (...t) => n([].concat(e(o), t));
    return n([])
}(( (e, t) => Object.keys(e).every((n => e[n] === t[n]))))
  , _r = (e=[]) => ({
    get: t => t ? e.find(ur(t)) : e,
    insert: t => (e = e.concat(t)).slice(-1).pop(),
    getOrInsert(e) {
        return this.get(e) || this.insert(e)
    },
    remove: t => e.splice(e.findIndex(ur(t)), 1).pop()
});
function pr(e) {
    let t = e.getBoundingClientRect();
    return document.msFullscreenElement && window.parent !== window && e.offsetWidth < e.clientWidth && (t = {
        bottom: 100 * t.bottom,
        left: 100 * t.left,
        top: 100 * t.top,
        right: 100 * t.right,
        width: 100 * t.width,
        height: 100 * t.height
    }),
    t
}
function mr(e) {
    try {
        return new URL(e).origin
    } catch (He) {}
    const t = document.createElement("a");
    return t.href = e,
    t.origin ? t.origin : `${t.protocol.replace(":", "")}://${t.host}`
}
function vr({width: e, height: t, elementWidth: n, elementHeight: o, threshold: i=10}) {
    let r = 1;
    const a = e / t
      , l = n - o * a
      , s = o - n / a;
    if (l > 0 && l < i || s > 0 && s < i) {
        const e = n / (n - l)
          , t = o / (o - s);
        r = Cr(Math.max(e, t), 3)
    }
    return {
        extraWidth: l,
        extraHeight: s,
        scaleFactor: r
    }
}
function fr(e, t, n) {
    return e > n ? n : t > e ? t : e
}
function hr(e, t, {width: n, height: o, scrollbars: i="yes", resizable: r="yes", toolbar: a="no"}) {
    let l = (window.screenY || window.screenTop || 0) + window.outerHeight / 2 - o / 2
      , s = (window.screenX || window.screenLeft || 0) + window.outerWidth / 2 - n / 2;
    window.chrome && -1 !== window.navigator.userAgent.toLowerCase().indexOf("mac os x") && (o += 27),
    window.safari && (o += 47);
    let c = `scrollbars=${i},resizable=${r},toolbar=${a}`;
    return window.open(e, t, `width=${n},height=${o},left=${s},top=${l},${c}`)
}
function Er(e) {
    return function(e) {
        return /^(https?:)?\/\/(.+)\.(((vimeo(ws)?|vimeo-(enterprise|work))\.(com|dev|work))|(videoji|videoshipinurl)\.(hk|cn))(?=$|\/)/.test(e)
    }(e) ? mr(e) : ""
}
function gr(e, o, i) {
    if (function(e) {
        return /^(https?:)?\/\/(.+)\.((vimeo(ws)?|vimeo-(enterprise|work))\.(com|dev|work)|(videoji|videoshipinurl)\.(hk|cn))\/video\/\d+\/config(?=$|\?)/.test(e)
    }(o))
        return o;
    const r = br(o)
      , a = t(window.location.search)
      , l = t(`${o}`.split("?")[1])
      , s = Object.assign(a, l, i);
    return n(`${e}/video/${r}/config`, s)
}
function br(e) {
    if (cr(e))
        return parseInt(e, 10);
    const t = e.match(/(video|\.com|\.dev)\/(\d+)/);
    if (!t || t.length < 3)
        throw new Error("Please provide a Vimeo URL with a valid clip id.");
    return parseInt(t[2], 10)
}
function Cr(e, t=3) {
    if (e = parseFloat(e),
    isNaN(e))
        return 0;
    var n = Math.pow(10, t);
    return Math.round(e * n) / n
}
function Tr(e, t) {
    return -1 !== Array.from(t).indexOf(e)
}
function yr(e, t, n) {
    if (void 0 !== n)
        e.style[t] = n;
    else if (o(t))
        e.setAttribute("style", t);
    else
        for (const o in t)
            yr(e, o, t[o])
}
function Lr(e, t, n) {
    n.forEach((n => {
        e(n, ( (...e) => {
            t.apply(void 0, [n].concat(e))
        }
        ))
    }
    ))
}
function Ar(e) {
    for (var t = Object.keys(e), n = t.length, o = [], i = 0; i < n; )
        o[i] = e[t[i]],
        i += 1;
    return o
}
function Sr(e, t) {
    return t && 0 === t.indexOf(e)
}
!function(...e) {
    e.reduce(( (e, t) => (...n) => e(t.apply(void 0, n))))
}((function(e) {
    return e ? Array.from(e.parentNode.children).indexOf(e) : -1
}
), (function(e, t) {
    for (; null != (n = e) && n.parentElement && !Tr(e, t); ) {
        var n;
        e = e.parentElement
    }
    return Tr(e, t) ? e : null
}
));
let Ir = 0;
function Or(e="p") {
    return `${e}${++Ir}`
}
const Pr = {
    _seek: Or(),
    _play: Or(),
    _pause: Or(),
    _playbackRateChange: Or()
}
  , Rr = "done"
  , Nr = "started"
  , Dr = {
    "application/vnd.apple.mpegurl": "hls",
    "application/vnd.vimeo.dash+json": "dash",
    "video/vnd.mpeg.dash.mpd": "dash",
    "video/mp4": "progressive",
    "video/webm": "progressive",
    "video/x-flv": "progressive",
    "application/x-mpegURL": "hlslive"
}
  , wr = {
    main: 1,
    privateLocked: 2,
    privateUnlocked: 3,
    privatePassword: 4,
    error: 7,
    contentRating: 9,
    geoBlocked: 14,
    drmPlaybackUnavailable: 15
}
  , kr = {
    AD_STARTED: "adstarted",
    AD_COMPLETED: "adcompleted",
    AD_ERROR: "aderror",
    AD_SKIPPED: "adskipped",
    AD_ALL_COMPLETED: "adallcompleted",
    AD_CLICKED: "adclicked",
    BUFFER_END: "bufferend",
    BUFFER_START: "bufferstart",
    CHAPTER_CHANGE: "chapterchange",
    CHROMECAST_CONNECTED: "chromecastconnected",
    CONTROL_BAR_VISIBILITY_CHANGED: "controlbarvisibilitychanged",
    TOAST_VISIBILITY_CHANGED: "toastvisibilitychanged",
    CUE_CHANGE: "cuechange",
    CUEPOINT: "cuepoint",
    DRM_INIT_FAILED: "drminitfailed",
    DURATION_CHANGE: "durationchange",
    ENDED: "ended",
    ERROR: "error",
    FULLSCREENCHANGE: "fullscreenchange",
    INTERACTIVE_HOTSPOT_CLICKED: "interactivehotspotclicked",
    INTERACTIVE_OVERLAY_PANEL_CLICKED: "interactiveoverlaypanelclicked",
    LIVE_EVENT_ENDED: "liveeventended",
    LIVE_EVENT_STARTED: "liveeventstarted",
    LIVE_STREAM_OFFLINE: "livestreamoffline",
    LIVE_STREAM_ONLINE: "livestreamonline",
    LOADED_DATA: "loadeddata",
    LOAD_START: "loadstart",
    LOADED_METADATA: "loadedmetadata",
    LOADED: "loaded",
    MOTION_END: "motionend",
    MOTION_START: "motionstart",
    CAMERA_CHANGE: "camerachange",
    WEBVR_HARDWARE_AVAILABLE: "webvrhardwareavailable",
    ENTER_WEBVR: "enterwebvr",
    EXIT_WEBVR: "exitwebvr",
    ENTER_PICTURE_IN_PICTURE: "enterpictureinpicture",
    LEAVE_PICTURE_IN_PICTURE: "leavepictureinpicture",
    SPATIAL_UNSUPPORTED: "spatialunsupported",
    PAUSE: "pause",
    PLAY: "play",
    PLAYING: "playing",
    PLAYBACK_RATE_CHANGE: "playbackratechange",
    RATE_CHANGE: "ratechange",
    PROGRESS: "progress",
    QUALITY_CHANGE: "qualitychange",
    READY: "ready",
    REMOTE_PLAYBACK_AVAILABILITY_CHANGE: "remoteplaybackavailabilitychange",
    REMOTE_PLAYBACK_CONNECTING: "remoteplaybackconnecting",
    REMOTE_PLAYBACK_CONNECT: "remoteplaybackconnect",
    REMOTE_PLAYBACK_DISCONNECT: "remoteplaybackdisconnect",
    RESIZE: "resize",
    SEEKING: "seeking",
    SEEKED: "seeked",
    SPACE_CHANGE: "spacechange",
    TEXT_TRACK_CHANGE: "texttrackchange",
    TIME_UPDATE: "timeupdate",
    VOLUME_CHANGE: "volumechange",
    WAITING: "waiting",
    PLAYER_LOGIN_SUCCESSFUL: "playerLoginSuccessful",
    PLAYER_LOGIN_FAILED: "playerLoginFailed",
    COMPONENT_VISIBILITY_CHANGE: "componentVisibilityChange",
    APP_BREAKPOINT_CHANGE: "appBreakpointChange",
    LOAD_VIDEO: "loadVideo"
}
  , Mr = {
    playProgress: "timeupdate",
    loadProgress: "progress",
    finish: "ended",
    seek: "seeked"
}
  , Vr = "4.44.4"
  , Br = "PROD"
  , xr = !0 === i.iOS
  , Ur = "chapter"
  , Hr = ["t", "start", "at"]
  , Fr = "vimeo_"
  , Gr = `${Fr}t_`
  , Wr = "preact-menu"
  , Yr = "one"
  , $r = "two"
  , Kr = "three"
  , qr = "four"
  , zr = {
    [Yr]: "000000",
    [$r]: "00adef",
    [Kr]: "ffffff",
    [qr]: "000000"
}
  , jr = {
    [Yr]: "color_one",
    [$r]: "color_two",
    [Kr]: "color_three",
    [qr]: "color_four"
}
  , Xr = {
    [Yr]: "colorOne",
    [$r]: "colorTwo",
    [Kr]: "colorThree",
    [qr]: "colorFour"
};
var Zr = function(e) {
    return e.POPUP = "popup",
    e.ON_SITE = "onsite",
    e
}(Zr || {});
const Qr = 12e3
  , Jr = [151656996, 85979044, 135306151, 84839100, 156281671, 71236980, 110717144];
let ea = function(e) {
    return e.VP_PLAYER_UI_OVERLAYS = "vp-player-ui-overlays",
    e.VP_PLAYER_UI_CONTAINER = "vp-player-ui-container",
    e.VP_VIDEO = "vp-video",
    e.VP_VIDEO_WRAPPER = "vp-video-wrapper",
    e.VP_TELECINE = "vp-telecine",
    e.VP_CONTROLS = "vp-controls",
    e.VP_CAST_BUTTON = "vp-cast-button",
    e.VP_CAPTIONS = "vp-captions",
    e.VP_MENU = "vp-menu",
    e.VP_SIDEDOCK = "vp-sidedock",
    e.VP_TITLE = "vp-title",
    e.VP_TARGET = "vp-target",
    e.VP_PREVIEW = "vp-preview",
    e.COMPASS_WRAPPER = "compass-wrapper",
    e.STEREOSCOPIC = "stereoscopic",
    e.CC = "cc",
    e.CUSTOM_LOGO = "custom-logo",
    e.FULLSCREEN = "fullscreen",
    e.THUMB = "thumb",
    e.LIKE_ICON = "like-icon",
    e.WATCH_LATER_ICON = "watch-later-icon",
    e.FILL = "fill",
    e.SHOWFOCUS = "showfocus",
    e.ADS_WRAPPER = "vp-ads-wrapper",
    e.ADS_TAG = "vp-ads-tag",
    e.ADS_COUNTDOWN = "vp-ads-countdown",
    e.VP_SPIN = "vp-spin",
    e.SCREEN_READER_ONLY = "vp-sr-only",
    e
}({})
  , ta = function(e) {
    return e.VP_OUTRO_WRAPPER = "vp-outro-wrapper",
    e.VP_PREFS = "vp-prefs",
    e.VP_PROGRESS = "vp-progress",
    e.PIP = "pip",
    e.VOLUME = "volume",
    e.VOD_BUTTON = "vod-button",
    e.LIKE_BUTTON = "like-button",
    e.WATCH_LATER_BUTTON = "watch-later-button",
    e
}({})
  , na = function(e) {
    return e.EXCLUDE_GLOBAL_BUTTON_STYLES = "exclude-global-button-styles",
    e.ENTER_FULLSCREEN_ICON = "enter-fullscreen-icon",
    e.EXIT_FULLSCREEN_ICON = "exit-fullscreen-icon",
    e.CONTENT_AREA_BACKGROUND_CONTAINER = "vp-content-area-background",
    e.REMOTE_ACCESS_GATE = "vp-remote-access-gate",
    e.SCRUBBING = "scrubbing",
    e
}({})
  , oa = function(e) {
    return e.RIGHT_CONTENT_AREA = "right-content-area",
    e.NEW_WINDOW_DESCRIPTION = "new-window",
    e.VP_OVERLAY_LABELLEDBY = "overlay-labelledby",
    e
}({})
  , ia = function(e) {
    return e.TRANSCRIPT_LIST = "transcript-list",
    e.TRANSCRIPT_CUE_PREFIX = "transcript-cue",
    e.TRANSCRIPT_MENU = "transcript-menu",
    e.TRANSCRIPT_VIEWER = "transcript-viewer",
    e.TRANSCRIPT_USAGE_DESCRIPTION = "transcript-usage-description",
    e
}({})
  , ra = function(e) {
    return e.AI_WIDGET_ID = "ai-widget",
    e
}({})
  , aa = function(e) {
    return e.QOE_SURVEY_TEXT = "qoe-survey-text",
    e.REPLAY = "replay",
    e.BROADCAST_OVER = "broadcast-over",
    e.FRAME_CAPTURED = "frame-captured",
    e.CHANGE_LANGUAGES = "change-languages",
    e
}({})
  , la = function(e) {
    return e.TITLE_TEXT = "title-text",
    e
}({})
  , sa = function(e) {
    return e.TEXT_TRACK_ID_PREFIX = "telecine-track-",
    e
}({})
  , ca = function(e) {
    return e.COLLAPSE = "collapse-control-bar-button",
    e.CC = "cc-control-bar-button",
    e.PREFS = "prefs-control-bar-button",
    e.CHAPTERS = "chapters-control-bar-button",
    e.TRANSCRIPT = "transcript-control-bar-button",
    e.FULLSCREEN = "fullscreen-control-bar-button",
    e.PIP = "pip-control-bar-button",
    e
}({})
  , da = function(e) {
    return e.FONT_FAMILY_ACCORDION = "font-family-accordion",
    e.EDGE_STYLE_ACCORDION = "edge-style-accordion",
    e.VP_CC_FONT_COLOR_LABEL = "vp-cc-font-color-label",
    e.VP_CC_BACKGROUND_COLOR_LABEL = "vp-cc-background-color-label",
    e.VP_CC_BACKGROUND_OPACITY_LABEL = "vp-cc-background-opacity-label",
    e.VP_CC_FONT_SIZE_LABEL = "vp-cc-font-size-label",
    e.VP_CC_FONT_OPACITY_LABEL = "vp-cc-font-opacity-label",
    e.VP_CC_FONT_EDGE_STYLE_LABEL = "vp-cc-font-edge-style-label",
    e.VP_CC_WINDOW_OPACITY_LABEL = "vp-cc-window-opacity-label",
    e.VP_CC_WINDOW_COLOR_LABEL = "vp-cc-window-color-label",
    e
}({})
  , ua = function(e) {
    return e.SEARCH_INPUT = "search-input",
    e
}({})
  , _a = function(e) {
    return e.CONTENT_AREA_SIBLING_ELIGIBLE = "data-content-area-sibling-eligible",
    e
}({})
  , pa = function(e) {
    return e.START_INPUT = "segment-share-start-input",
    e.END_INPUT = "segment-share-end-input",
    e
}({})
  , ma = function(e) {
    return e.NOT_SUPPORTED = "not-supported",
    e.DRM_FAILURE = "drm-failure",
    e.DECODE = "decode",
    e.NETWORK = "network",
    e.UNKNOWN = "unknown",
    e.TELECINE_FILE_ERROR = "telecine-file-error",
    e.TELECINE_DOWNLOAD_ERROR = "telecine-download-error",
    e.MEDIA_URL_EXPIRED = "media-url-expired",
    e.SCANNER_ERROR = "scanner-error",
    e.ERROR = "error",
    e.LOAD_VIDEO_VIA_CONFIG = "load-video-via-config-error",
    e.LOCAL_ACCESS_GATE_ERROR = "local-access-gate-error",
    e
}({});
const va = () => ({
    type: ma.NETWORK,
    title: "Erro de rede",
    message: 'Um probleminha na rede interrompeu a reprodução. Por favor <a href="javascript:window.location.reload()" rel="noopener">recarregue o player</a> e tente novamente.',
    final: !0
})
  , fa = () => ({
    type: ma.ERROR,
    title: "Erro do player",
    message: "O player está com problemas. Tentaremos voltar a funcionar assim que possível.",
    modal: !0,
    final: !0
});
var ha = Object.freeze({
    __proto__: null,
    BrowserNotSupported: () => ({
        type: ma.NOT_SUPPORTED,
        title: "Ambiente de visualização não-compatível",
        message: `Seu sistema está tendo problemas para reproduzir este vídeo. Para mais informações, consulte nossa <a href="https://help.vimeo.com/hc/en-us/articles/115015677227-Troubleshoot-player-error-messages" target="_blank" rel="noopener" aria-describedby="${oa.NEW_WINDOW_DESCRIPTION}">Central de Ajuda</a>.`,
        deferred: !0,
        final: !0
    }),
    DRMFailure: () => ({
        type: ma.DRM_FAILURE,
        title: "Questão de direitos",
        message: "Estamos tendo problemas para autorizar a reprodução deste vídeo. ",
        final: !0
    }),
    FilesNotPlayable: () => ({
        type: ma.NOT_SUPPORTED,
        title: "Erro do player",
        message: "O player está com problemas. Tentaremos voltar a funcionar assim que possível.",
        deferred: !0,
        final: !0
    }),
    MediaSrcNotSupportedError: () => ({
        type: ma.NOT_SUPPORTED,
        final: !1
    }),
    MediaDecodeError: () => ({
        type: ma.DECODE,
        final: !1
    }),
    MediaNetworkError: va,
    MediaUnknownError: () => ({
        type: ma.UNKNOWN,
        title: "Erro do navegador",
        message: 'Estamos tendo problemas na reprodução deste arquivo de vídeo. Por favor <a href="javascript:window.location.reload()" rel="noopener">recarregue o player</a> e tente novamente.',
        final: !0
    }),
    FileError: () => ({
        type: ma.TELECINE_FILE_ERROR,
        final: !1
    }),
    DownloadError: () => ({
        type: ma.TELECINE_DOWNLOAD_ERROR,
        final: !1
    }),
    MediaUrlExpired: () => ({
        type: ma.MEDIA_URL_EXPIRED,
        title: "Erro de reprodução",
        message: 'Estamos tendo problemas para reproduzir este vídeo. Por favo <a href="javascript:window.location.reload()" rel="noopener">recarregue o player</a> e tente novamente.',
        final: !1
    }),
    ScannerError: () => ({
        type: ma.SCANNER_ERROR,
        final: !1
    }),
    PlayerError: fa
});
const Ea = e => ({
    onClick: e,
    onKeyDown: t => {
        "Enter" !== t.key && " " !== t.key || e(t)
    }
})
  , ga = function(e) {
    return function() {
        for (var t = [], n = 0; n < arguments.length; n++)
            t[n] = arguments[n];
        try {
            return Promise.resolve(e.apply(this, t))
        } catch (He) {
            return Promise.reject(He)
        }
    }
}((function(e) {
    return i.clipboardAPI ? function(t, n) {
        try {
            var o = function(e, t) {
                return e && e.then || (e = Promise.resolve(e)),
                t ? e.then(t) : e
            }(navigator.clipboard.writeText(e), (function() {
                return !0
            }
            ))
        } catch (He) {
            return n()
        }
        return o && o.then ? o.then(void 0, n) : o
    }(0, (function(t) {
        return ba(e)
    }
    )) : ba(e)
}
));
function ba(e) {
    const t = document.createElement("textarea");
    t.value = e,
    document.body.appendChild(t),
    t.select();
    const n = document.execCommand("copy");
    return document.body.removeChild(t),
    n
}
const Ca = (e, t, n) => {
    var o;
    return null !== (o = t[n]) && void 0 !== o ? o : e[n]
}
;
function Ta(e, t) {
    return !e || 0 === e.length || -1 !== e.indexOf(t)
}
const ya = e => [wr.main, wr.privateUnlocked].includes(e)
  , La = (e, t) => e && (e.contains(t.target) || e === t.target)
  , Aa = (...e) => e.reduce(( (e, t) => t ? e ? `${e} ${t}` : t : e), null)
  , Sa = (e=[], t) => e.map((e => r(r({}, e), {}, {
    active: `${e.id}` === t
})))
  , Ia = e => {
    let t = 0
      , n = 0;
    if (e) {
        const {left: o, right: i} = pr(e)
          , {borderLeftWidth: r, borderRightWidth: a} = window.getComputedStyle(e, "");
        t = o + parseInt(r, 10),
        n = i - parseInt(a, 10)
    }
    return {
        leftOffsetValue: t,
        rightOffsetValue: n
    }
}
  , Oa = e => {
    let {clientX: t} = e;
    return e.targetTouches && e.targetTouches.length > 0 && (t = e.targetTouches[0].clientX,
    e.preventDefault()),
    t
}
  , Pa = (e, t) => Math.max(e - t.startTime, 0)
  , Ra = (e, t) => {
    const {startTime: n, endTime: o, duration: i} = t;
    return e < n ? 0 : e > o ? 1 : Pa(e, t) / i
}
  , Na = (e, t=!0) => {
    const n = 100 * (t ? Cr(e, 2) : e);
    return `${Math.max(Math.min(n, 100), 0)}%`
}
  , Da = (e, t) => {
    const {startTime: n, duration: o} = t;
    return n + o * e
}
  , wa = (e, t) => {
    const {duration: n} = t;
    return n * e || 0
}
  , ka = (e, t, n) => (n - t) * e + t
  , Ma = (e, t, n) => (e - t) / (n - t)
  , Va = (e, t) => e.filter((e => {
    const n = e.startTime >= t.startTime && e.startTime <= t.endTime
      , o = e.endTime >= t.startTime && e.endTime <= t.endTime
      , i = e.startTime < t.startTime && e.endTime >= t.endTime;
    return n || o || i
}
));
let Ba = function(e) {
    return e.EMPTY = "empty",
    e.SHARE = "share",
    e.HELP = "help",
    e.ERROR = "error",
    e.SPATIAL_REDIRECT = "spatial-redirect",
    e.NOT_SUPPORTED = "not-supported",
    e.INTERACTIVE = "interactive",
    e
}({});
const xa = e => e === Ba.INTERACTIVE || e === Ba.EMPTY
  , Ua = e => (e => void 0 !== e.settings)(e) ? !e.settings.background && 0 !== e.settings.controls : !e.background && e.controls
  , Ha = e => (Date.now() - e) / 1e3
  , Fa = e => Math.round(1e3 * e)
  , Ga = e => {
    var t;
    let n, o = !1, i = "0", r = "0", a = "0", l = e;
    const s = l.startsWith("-");
    if (s && (l = l.substring(1)),
    n = l.match(/^(\d*\.?\d+)$/),
    null != (t = n) && t.length && (o = !0,
    a = n[0]),
    !1 === o && (n = l.match(/^(?:(\d*\.?\d+)h)?(?:(\d*\.?\d+)m)?(?:(\d*\.?\d+)s)?/),
    null !== n && "" !== n[0] && (o = !0,
    [,i="0",r="0",a="0"] = n)),
    !1 === o && (n = l.match(/^([0-9:]+)/),
    null !== n && (o = !0,
    [a,r="0",i="0"] = l.split(":").reverse())),
    !o)
        return null;
    const c = 60 * Number(i) * 60 + 60 * Number(r) + Number(a);
    return s ? -c : c
}
  , Wa = (e, t, n) => {
    const o = String(e);
    return new Array(t - o.length + 1).join(n || "0") + o
}
  , Ya = (e, t) => {
    const n = Math.ceil(e) < 0;
    e = Math.abs(e);
    const o = Math.floor(e / 3600 % 60)
      , i = Math.floor(e / 60 % 60);
    if (e = Math.floor(e % 60),
    t) {
        let t = e + " second" + (1 === e ? "" : "s");
        return i > 0 && (t = i + " minute" + (1 === i ? "" : "s") + ", " + t),
        o > 0 && (t = o + " hour" + (1 === o ? "" : "s") + ", " + t),
        t
    }
    return (n ? "-" : "") + (o > 0 ? o + ":" : "") + Wa(i, 2) + ":" + Wa(e, 2)
}
  , $a = /^\d{1,}:[0-5][0-9]:[0-5][0-9]$/
  , Ka = /^\d{1,}:[0-5][0-9]$/
  , qa = /^\d+$/
  , za = {
    hours: 0,
    minutes: 0,
    seconds: 0
}
  , ja = e => {
    const t = (e => {
        if (!e)
            return za;
        const t = e.trim();
        if (!t)
            return za;
        if ($a.test(t)) {
            const [e,n,o] = t.split(":").map(Number);
            return {
                hours: e,
                minutes: n,
                seconds: o
            }
        }
        if (Ka.test(t)) {
            const [e,n] = t.split(":").map(Number);
            return {
                hours: 0,
                minutes: e,
                seconds: n
            }
        }
        if (qa.test(t)) {
            const e = parseInt(t, 10)
              , n = e % 3600;
            return {
                hours: Math.floor(e / 3600),
                minutes: Math.floor(n / 60),
                seconds: n % 60
            }
        }
        return za
    }
    )(e)
      , {hours: n, minutes: o, seconds: i} = t;
    if (0 === n && 0 === o && 0 === i)
        return "";
    let r = "";
    return n > 0 && (r += `${n}h`),
    o > 0 && (r += `${o}m`),
    i > 0 && (r += `${i}s`),
    r
}
;
let Xa = function(e) {
    return e.ONE = "--color-one",
    e.TWO = "--color-two",
    e.THREE = "--color-three",
    e.FOUR = "--color-four",
    e.ONE_MONOCHROME = "--color-one-monochrome",
    e.TWO_MONOCHROME = "--color-two-monochrome",
    e.ONE_OPACITY_NINETY = "--color-one-opacity-ninety",
    e.TWO_OPACITY_NINETY = "--color-two-opacity-ninety",
    e.THREE_OPACITY_TWENTY = "--color-three-opacity-twenty",
    e.ONE_MONOCHROME_OPACITY_TWENTY = "--color-one-monochrome-opacity-twenty",
    e.TWO_MONOCHROME_OPACITY_TWENTY = "--color-two-monochrome-opacity-twenty",
    e.ONE_MONOCHROME_OPACITY_SIXTY = "--color-one-monochrome-opacity-sixty",
    e.ONE_MONOCHROME_OPACITY_TWENTY_EIGHTY = "--color-one-monochrome-opacity-twenty-eighty",
    e.TWO_MONOCHROME_OPACITY_TWENTY_EIGHTY = "--color-two-monochrome-opacity-twenty-eighty",
    e.TWO_COMPLEMENT = "--color-two-complement",
    e
}({})
  , Za = function(e) {
    return e[e.ZERO = 0] = "ZERO",
    e[e.TWENTY = .2] = "TWENTY",
    e[e.TWENTY_FIVE = .25] = "TWENTY_FIVE",
    e[e.FIFTY = .5] = "FIFTY",
    e[e.SIXTY = .6] = "SIXTY",
    e[e.SEVENTY_FIVE = .75] = "SEVENTY_FIVE",
    e[e.EIGHTY = .8] = "EIGHTY",
    e[e.NINETY = .9] = "NINETY",
    e[e.ONE_HUNDRED = 1] = "ONE_HUNDRED",
    e
}({})
  , Qa = function(e) {
    return e.LIGHT = "light",
    e.DARK = "dark",
    e
}({});
const Ja = (e="") => 4 === (e = e.replace("#", "")).length || 8 === e.length
  , el = (e, t, n) => {
    let o;
    try {
        o = new a(e)
    } catch (r) {
        return ""
    }
    null != n && n.complement && (o = o.complement);
    const i = (e => a.white.contrast(e).ratio >= 4.5 ? Qa.DARK : Qa.LIGHT)(o);
    return null != n && n.monochrome && (o = l(i === Qa.DARK ? a.white : a.black)),
    null == t || null != n && n.forceHexAlpha && Ja(e) ? Ja(e) ? o.hexWithAlpha : o.hex : ("object" == typeof t && (t = t[i]),
    o.alpha = t,
    o.hexWithAlpha)
}
  , tl = e => e.map(( ([e,t]) => ( (e, t) => e + ":" + t + ";")(e, t))).join("\n")
  , nl = () => {}
;
function ol(e, t, n) {
    return n ? t ? t(e) : e : (e && e.then || (e = Promise.resolve(e)),
    t ? e.then(t) : e)
}
function il(e, t) {
    try {
        var n = e()
    } catch (He) {
        return t(He)
    }
    return n && n.then ? n.then(void 0, t) : n
}
const rl = function(e) {
    return function() {
        for (var t = [], n = 0; n < arguments.length; n++)
            t[n] = arguments[n];
        try {
            return Promise.resolve(e.apply(this, t))
        } catch (He) {
            return Promise.reject(He)
        }
    }
}((function(e) {
    return il(e, (function(e) {
        return ol(new Promise((e => setTimeout(e, 1e3))), (function() {
            let t;
            if (e instanceof Error) {
                const n = e.message
                  , o = null == n ? void 0 : n.split(" ").find((e => e.includes("http")));
                t = new URL(o),
                t.searchParams.set("t", `${Date.now()}`)
            }
            return il((function() {
                return ol(import(t.href))
            }
            ), (function() {
                throw e
            }
            ))
        }
        ))
    }
    ))
}
));
let al = function(e) {
    return e.CONNECTED = "CONNECTED",
    e.CONNECTING = "CONNECTING",
    e.NOT_CONNECTED = "NOT_CONNECTED",
    e.NOT_SETUP = "NOT_SETUP",
    e.NO_DEVICES_AVAILABLE = "NO_DEVICES_AVAILABLE",
    e.SETUP_DONE = "SETUP_DONE",
    e
}({})
  , ll = function(e) {
    return e.VimeoPlayer = "VimeoPlayer",
    e.BackgroundPlayer = "BackgroundPlayer",
    e.BarebonePlayer = "BarebonePlayer",
    e
}({})
  , sl = function(e) {
    return e.NORMAL = "normal",
    e.MINI = "mini",
    e.TINY = "tiny",
    e
}({})
  , cl = function(e) {
    return e[e.NONE = 0] = "NONE",
    e[e.LOADING = 1] = "LOADING",
    e[e.LOADED = 2] = "LOADED",
    e[e.ERROR = 3] = "ERROR",
    e
}({})
  , dl = function(e) {
    return e[e.HAVE_NOTHING = 0] = "HAVE_NOTHING",
    e[e.HAVE_METADATA = 1] = "HAVE_METADATA",
    e[e.HAVE_CURRENT_DATA = 2] = "HAVE_CURRENT_DATA",
    e[e.HAVE_FUTURE_DATA = 3] = "HAVE_FUTURE_DATA",
    e[e.HAVE_ENOUGH_DATA = 4] = "HAVE_ENOUGH_DATA",
    e
}({})
  , ul = function(e) {
    return e.PRIVACY_PUBLIC = "anybody",
    e.PRIVACY_NOBODY = "nobody",
    e.PRIVACY_FOLLOW = "contacts",
    e.PRIVACY_PASSWORD = "password",
    e.PRIVACY_USER = "users",
    e.PRIVACY_PURGATORY = "purgatory",
    e.PRIVACY_HIDE_FROM_VIMEO = "disable",
    e.PRIVACY_PAYTOVIEW = "ptv",
    e.PRIVACY_PAYTOVIEWEXTRA = "ptv_extra",
    e.PRIVACY_UNLISTED = "unlisted",
    e.PRIVACY_STOCK = "stock",
    e
}({})
  , _l = function(e) {
    return e.PLAY = "play",
    e.PAUSE = "pause",
    e.REPLAY = "replay",
    e.TRAILER = "trailer",
    e
}({})
  , pl = function(e) {
    return e.FONT_SIZE = "fontSize",
    e.FONT_FAMILY = "fontFamily",
    e.FONT_OPACITY = "fontOpacity",
    e.COLOR = "color",
    e.EDGE_STYLE = "edgeStyle",
    e.BG_OPACITY = "bgOpacity",
    e.BG_COLOR = "bgColor",
    e.WINDOW_OPACITY = "windowOpacity",
    e.WINDOW_COLOR = "windowColor",
    e
}({})
  , ml = function(e) {
    return e.CCMenu = "c",
    e.PrefsMenu = "h",
    e.Transcript = "T",
    e
}({})
  , vl = function(e) {
    return e.SINGLE_VIDEO_VIEW_MANAGE = "single_video_view_manage",
    e.VIEWER_HOME = "viewer_home",
    e.EMBEDDED_PAGE = "embedded_page",
    e.CLIP_PAGE = "clip_page",
    e.LIVE_EVENT_SETTINGS_PAGE = "live_event_settings_page",
    e
}({})
  , fl = function(e) {
    return e[e.CacheMiss = 0] = "CacheMiss",
    e[e.MidCacheHit = 1] = "MidCacheHit",
    e[e.EdgeCacheHit = 2] = "EdgeCacheHit",
    e
}({})
  , hl = function(e) {
    return e.TITLE = "ti",
    e.BYLINE = "by",
    e.PORTRAIT = "po",
    e.LIKE = "li",
    e.WATCH_LATER = "wl",
    e.SHARE = "sh",
    e.VIMEO_LOGO = "vl",
    e
}({})
  , El = function(e) {
    return e.FLOW = "fl",
    e.FLOW_ELEMENT = "fe",
    e.PGROUP = "pgroup",
    e
}({});
const {REACHABLE: gl, UNREACHABLE: bl} = {
    REACHABLE: "reachable",
    UNREACHABLE: "unreachable"
}
  , {VIMEO_URL: Cl, VIEWER_HOME_URL: Tl, SVV_MANAGE_URL: yl, PROFILE_URL: Ll, VOD_URL: Al, VOD_VIDEO_MANAGE_URL: Sl, NO_DESTINATION: Il} = {
    VIMEO_URL: "vimeoUrl",
    VIEWER_HOME_URL: "viewerHomeUrl",
    SVV_MANAGE_URL: "svvManageUrl",
    CLIP_URL: "clipUrl",
    PROFILE_URL: "profileUrl",
    VOD_URL: "vodUrl",
    VOD_VIDEO_MANAGE_URL: "vodVideoManageUrl",
    NO_DESTINATION: "noDestination"
}
  , Ol = {
    [Lt]: {
        viewer: {
            [kt]: Tl,
            [Nt]: Tl,
            [Dt]: Cl,
            [Rt]: Tl,
            [Pt]: Tl,
            [wt]: Al,
            privateMode: Cl
        },
        creator: {
            [kt]: yl,
            [Nt]: yl,
            [Dt]: yl,
            [Rt]: yl,
            [Pt]: yl,
            [wt]: Sl,
            privateMode: yl
        }
    },
    [At]: {
        viewer: {
            [kt]: Tl,
            [Nt]: Tl,
            [Dt]: Ll,
            [Rt]: Tl,
            [Pt]: Tl,
            [wt]: Al,
            privateMode: Cl
        },
        creator: {
            [kt]: yl,
            [Nt]: yl,
            [Dt]: yl,
            [Rt]: yl,
            [Pt]: yl,
            [wt]: Sl,
            privateMode: yl
        }
    },
    [It]: {
        viewer: {
            [kt]: Ll,
            [Nt]: Ll,
            [Dt]: Ll,
            [Rt]: Ll,
            [Pt]: Ll,
            [wt]: Ll,
            privateMode: Cl
        },
        creator: {
            [kt]: Ll,
            [Nt]: Ll,
            [Dt]: Ll,
            [Rt]: Ll,
            [Pt]: Ll,
            [wt]: Sl,
            privateMode: yl
        }
    },
    [St]: {
        viewer: {
            [kt]: Ll,
            [Nt]: Ll,
            [Dt]: Ll,
            [Rt]: Ll,
            [Pt]: Ll,
            [wt]: Ll,
            privateMode: Cl
        },
        creator: {
            [kt]: Ll,
            [Nt]: Ll,
            [Dt]: Ll,
            [Rt]: Ll,
            [Pt]: Ll,
            [wt]: Sl,
            privateMode: yl
        }
    },
    [Ot]: {
        viewer: {
            [kt]: Tl,
            [Nt]: Il,
            [Dt]: Il,
            [Rt]: Il,
            [Pt]: Tl,
            [wt]: Al,
            privateMode: Il
        },
        creator: {
            [kt]: Tl,
            [Nt]: Il,
            [Dt]: Il,
            [Rt]: Il,
            [Pt]: Tl,
            [wt]: Al,
            privateMode: Il
        }
    }
};
function Pl(e={}) {
    const t = {
        selectDestination(e) {
            const n = Ol[e];
            if (!n)
                return "";
            const o = t.isOwner ? n.creator : n.viewer;
            let i = t.isPrivateMode ? o.privateMode : o[t.videoPrivacy];
            return function(e) {
                return "object" == typeof e && (gl in e || bl in e)
            }(i) && (i = t.isClipLinkUnreachable ? i[bl] : i[gl]),
            i
        },
        get[Tl]() {
            var n, o;
            return Wl(t[Cl], null == (n = e.video) ? void 0 : n.id, null == (o = e.video) ? void 0 : o.unlisted_hash)
        },
        get[yl]() {
            var n;
            return Gl(t[Cl], null == (n = e.video) ? void 0 : n.id)
        },
        get[Cl]() {
            return `https://${e.vimeo_url}`
        },
        get[Ll]() {
            var t;
            return null == (t = e.video) || null == (t = t.owner) ? void 0 : t.url
        },
        get[Al]() {
            var t;
            return null == (t = e.video) || null == (t = t.vod) ? void 0 : t.url
        },
        get[Sl]() {
            var t;
            return `https://${e.vimeo_url}/ondemand/${null == (t = e.video) || null == (t = t.vod) ? void 0 : t.id}/settings/basic`
        },
        get[Il]() {
            return ""
        },
        get videoPrivacy() {
            var t;
            return null == (t = e.video) ? void 0 : t.privacy
        },
        get isPrivateMode() {
            var t;
            return !(null == (t = e.user) || !t.private_mode_enabled)
        },
        get isOwner() {
            var t, n;
            return (null == (t = e.user) ? void 0 : t.id) === (null == (n = e.video) || null == (n = n.owner) ? void 0 : n.id)
        },
        get isClipLinkUnreachable() {
            var t, n, o;
            return 0 === (null == (t = e.embed) || null == (t = t.settings) ? void 0 : t.portrait) && 0 === (null == (n = e.embed) || null == (n = n.settings) ? void 0 : n.byline) && 0 === (null == (o = e.embed) || null == (o = o.settings) ? void 0 : o.title)
        }
    };
    return t
}
function Rl(e, t) {
    let n = "";
    const o = Pl(t)
      , i = o.selectDestination(e);
    o[i] && (n = o[i]);
    const r = {
        [At]: hl.TITLE,
        [It]: hl.PORTRAIT,
        [St]: hl.BYLINE,
        [Lt]: hl.VIMEO_LOGO
    }[e];
    return r && n && (n = Nl(n, r)),
    n
}
function Nl(e, t) {
    return n(e, {
        [El.FLOW]: "pl",
        [El.FLOW_ELEMENT]: t
    })
}
const Dl = /^(%20|\s)*(javascript|data)/im
  , wl = /[^\x20-\x7E]/gim
  , kl = /^([^:]+):/gm
  , Ml = [".", "/"];
function Vl(e, t, n) {
    Bl(e, t) || (e += ( (e="") => e.includes("?"))(e) ? `&${t}=` : `?${t}=`);
    const o = new RegExp("([?&])" + t + "=.*?(&|$)","i");
    return e.replace(o, "$1" + t + "=" + n + "$2")
}
function Bl(e, t) {
    return -1 !== (null == e ? void 0 : e.indexOf(`?${t}=`)) || -1 !== (null == e ? void 0 : e.indexOf(`&${t}=`))
}
function xl(e) {
    return -1 !== e.indexOf("VideoController")
}
function Ul(e, t=window.location.href) {
    const n = Pl(e)
      , o = -1 !== e.embed.context.indexOf("ClipController")
      , i = function(e, t) {
        const n = Gl(t)
          , o = function(e) {
            return `${e}/manage/showcases/`
        }(t);
        return -1 !== e.indexOf(n) || -1 !== e.indexOf(o)
    }(t, n.vimeoUrl)
      , r = xl(e.embed.context) && (-1 !== t.indexOf(n.viewerHomeUrl) || t === n.clipUrl);
    return function(e, t) {
        const n = function(e) {
            return `${e}/live/broadcaster/event/`
        }(t)
          , o = function(e) {
            return `${e}/live/rtmp/event/`
        }(t);
        return -1 !== e.indexOf(n) || -1 !== e.indexOf(o)
    }(t, n.vimeoUrl) ? vl.LIVE_EVENT_SETTINGS_PAGE : i ? vl.SINGLE_VIDEO_VIEW_MANAGE : r ? vl.VIEWER_HOME : o ? vl.CLIP_PAGE : vl.EMBEDDED_PAGE
}
const Hl = e => {
    const t = e.match(kl);
    return null == t ? void 0 : t[0]
}
  , Fl = e => e ? decodeURI(encodeURI((e => {
    e = e.trim();
    const t = Hl(e);
    return e && !t && (e = `https://${e}`),
    e
}
)((e => {
    let t = e.replace(wl, "");
    if ((e => Ml.indexOf(e[0]) > -1)(t))
        return t;
    const n = Hl(t);
    return n && Dl.test(n) ? "" : t
}
)(e)))) : null;
function Gl(e, t) {
    return `${e}/manage/videos/${null != t ? t : ""}`
}
const Wl = (e, t, n) => n ? `${e}/${t}/${n}` : `${e}/${t}`;
function Yl(e, t, n) {
    if (!e)
        return "";
    if (!t && !n)
        return e;
    const o = (null == t ? void 0 : t.toString()) || null
      , i = (null == n ? void 0 : n.toString()) || null;
    if (!o && !i)
        return e;
    let r = e;
    const a = e.includes("#")
      , l = !o || 0 === Number(o.replace(/\D/g, ""));
    return l || (r += `${a ? "&" : "#"}t=${ja(o)}`),
    i && (r += `${l && !a ? "#" : "&"}end=${ja(i)}`),
    r
}
function $l(e) {
    return !(!i.browser.chromium || e.video.spatial || "stock" === e.video.privacy || "https:" !== window.location.protocol)
}
const Kl = s("Storage Access", "color: #fff; background-color: #fc6203; padding: 2px; border-radius: 2px;")
  , ql = () => i.storageAccessAPI;
let zl = function(e) {
    return e.started = "started",
    e.done = "done",
    e.error = "error",
    e
}({})
  , jl = function(e) {
    return e.pending = "pending",
    e.active = "active",
    e.started = "started",
    e.ended = "ended",
    e
}({})
  , Xl = function(e) {
    return e.WEB_GLOBAL = "vimeo.web_global",
    e.COPY_VIDEO_EMBED_CODE = "workflow.copy_video_embed_code",
    e.PLAYER_PERFORMANCE_MEASUREMENT = "vimeo.player_performance_measurement",
    e.CHAPTER_SEGMENT_CLICK = "vimeo.chapter_segment_click",
    e.CLICK = "vimeo.click",
    e.TIMING_OBJECT_CONNECT = "vimeo.timing_object_connect",
    e.TIMING_OBJECT_DISCONNECT = "vimeo.timing_object_disconnect",
    e.EMBEDDED_TRANSCRIPT_CLICK = "vimeo.embedded_transcript_click",
    e.CLOSED_CAPTIONS_CLICK = "vimeo.closed_captions_click",
    e.MULTI_AUDIO_TRACK_CLICK = "vimeo.multi_audio_track_click",
    e.VIEW_PLAYER_CSAT_V1 = "vimeo.view_player_csat_v1",
    e.SELECT_THUMBS_UP_PLAYER_CSAT_V1 = "vimeo.select_thumbs_up_player_csat_v1",
    e.SELECT_THUMBS_DOWN_PLAYER_CSAT_V1 = "vimeo.select_thumbs_down_player_csat_v1",
    e.DISMISS_PLAYER_CSAT_V1 = "vimeo.dismiss_player_csat_v1",
    e.DVR_MODE_ENTERED = "vimeo.dvr_mode_entered",
    e.SEEK_BEHIND_LIVE_EDGE = "vimeo.seek_behind_live_edge",
    e.SKIP_TO_LIVE_CLICK = "vimeo.skip_to_live_click",
    e.SEEK_TO_LIVE_EDGE = "vimeo.seek_to_live_edge",
    e.PLAY_VIDEO = "vimeo.play_video",
    e.FINISH_VIDEO = "vimeo.finish_video",
    e.START_VIDEO_SCRUB = "vimeo.start_video_scrub",
    e.END_VIDEO_SCRUB = "vimeo.end_video_scrub",
    e.WATCH_VIDEO_HEARTBEAT = "vimeo.watch_video_heartbeat",
    e.EMBED_SEGMENT = "vimeo.embed_segment",
    e.PLAY_SEGMENT = "vimeo.play_segment",
    e.WATCH_FULL_VIDEO = "vimeo.watch_full_video",
    e.SEEK_INSIDE_SEGMENT = "vimeo.seek_inside_segment",
    e.SHARE_CHAPTER = "vimeo.share_chapter",
    e.CHAPTER_PLAYED = "vimeo.chapter_played",
    e.CHAPTER_SELECTED = "vimeo.chapter_selected",
    e.OPEN_AI_OPTIONS = "vimeo.open_ai_options",
    e.PROCESS_STEP = "vimeo.process_step",
    e.REMOTE_COMPONENT_LOADED = "vimeo.remote_component_loaded",
    e.REMOTE_COMPONENT_TIMEOUT = "vimeo.remote_component_timeout",
    e.SELECT_LIKE_HEART_ICON = "vimeo.select_like_heart_icon",
    e.SELECT_PLAYER_ADD_TO_WATCH_LATER = "vimeo.select_player_add_to_watch_later",
    e.SELECT_PLAYER_TITLE = "vimeo.select_player_title",
    e.SELECT_PLAYER_BYLINE = "vimeo.select_player_byline",
    e.SELECT_PLAYER_PROFILE_PHOTO = "vimeo.select_player_profile_photo",
    e.SELECT_PLAYER_SHARE = "vimeo.select_player_share",
    e.SELECT_PLAYER_SHARE_COMPLETE = "vimeo.select_player_share_complete",
    e.REACH_TIME_ACTION = "vimeo.reach_time_action",
    e.VIEW_HOTSPOT = "vimeo.view_hotspot",
    e.CLICK_HOTSPOT = "vimeo.click_hotspot",
    e.VIEW_OVERLAY = "vimeo.view_overlay",
    e.CLOSE_OVERLAY = "vimeo.close_overlay",
    e.CLICK_OVERLAY = "vimeo.click_overlay",
    e.VIEW_POLL = "vimeo.view_poll",
    e.VOTE_POLL = "vimeo.vote_poll",
    e.SELECT_PLAYER_VIMEO_LOGO = "select_player_vimeo_logo",
    e
}({})
  , Zl = function(e) {
    return e.TEAM = "team_context",
    e.ACTION = "action_context",
    e.VIEW = "view_context",
    e.WEB = "web_context",
    e.VIDEO = "video_context",
    e.PLAYER = "player_context",
    e.LIVE = "live_context",
    e.PRODUCT_ANALYTICS = "product_analytics_context",
    e.TARGET_TEAM = "target_team_context",
    e.USER_FACING_VIDEO_ANALYTICS = "user_facing_video_analytics_context",
    e.THIRD_PARTY_INTEGRATION = "third_party_integration_context",
    e
}({})
  , Ql = function(e) {
    return e[e.WEB_GLOBAL = 5] = "WEB_GLOBAL",
    e[e.COPY_VIDEO_EMBED_CODE = 5] = "COPY_VIDEO_EMBED_CODE",
    e[e.PLAYER_PERFORMANCE_MEASUREMENT = 1] = "PLAYER_PERFORMANCE_MEASUREMENT",
    e[e.CHAPTER_SEGMENT_CLICK = 2] = "CHAPTER_SEGMENT_CLICK",
    e[e.CLICK = 83] = "CLICK",
    e[e.TIMING_OBJECT_CONNECT = 1] = "TIMING_OBJECT_CONNECT",
    e[e.TIMING_OBJECT_DISCONNECT = 1] = "TIMING_OBJECT_DISCONNECT",
    e[e.EMBEDDED_TRANSCRIPT_CLICK = 6] = "EMBEDDED_TRANSCRIPT_CLICK",
    e[e.CLOSED_CAPTIONS_CLICK = 5] = "CLOSED_CAPTIONS_CLICK",
    e[e.MULTI_AUDIO_TRACK_CLICK = 2] = "MULTI_AUDIO_TRACK_CLICK",
    e[e.PLAY_VIDEO = 2] = "PLAY_VIDEO",
    e[e.FINISH_VIDEO = 2] = "FINISH_VIDEO",
    e[e.START_VIDEO_SCRUB = 2] = "START_VIDEO_SCRUB",
    e[e.END_VIDEO_SCRUB = 1] = "END_VIDEO_SCRUB",
    e[e.WATCH_VIDEO_HEARTBEAT = 4] = "WATCH_VIDEO_HEARTBEAT",
    e[e.EMBED_SEGMENT = 1] = "EMBED_SEGMENT",
    e[e.PLAY_SEGMENT = 1] = "PLAY_SEGMENT",
    e[e.WATCH_FULL_VIDEO = 1] = "WATCH_FULL_VIDEO",
    e[e.SEEK_INSIDE_SEGMENT = 1] = "SEEK_INSIDE_SEGMENT",
    e[e.SHARE_CHAPTER = 1] = "SHARE_CHAPTER",
    e[e.CHAPTER_PLAYED = 1] = "CHAPTER_PLAYED",
    e[e.CHAPTER_SELECTED = 1] = "CHAPTER_SELECTED",
    e[e.OPEN_AI_OPTIONS = 4] = "OPEN_AI_OPTIONS",
    e[e.PROCESS_STEP = 1] = "PROCESS_STEP",
    e[e.REMOTE_COMPONENT_LOADED = 1] = "REMOTE_COMPONENT_LOADED",
    e[e.REMOTE_COMPONENT_TIMEOUT = 1] = "REMOTE_COMPONENT_TIMEOUT",
    e[e.SELECT_PLAYER_SHARE = 1] = "SELECT_PLAYER_SHARE",
    e[e.SELECT_PLAYER_SHARE_COMPLETE = 1] = "SELECT_PLAYER_SHARE_COMPLETE",
    e[e.REACH_TIME_ACTION = 1] = "REACH_TIME_ACTION",
    e[e.VIEW_HOTSPOT = 1] = "VIEW_HOTSPOT",
    e[e.CLICK_HOTSPOT = 1] = "CLICK_HOTSPOT",
    e[e.VIEW_OVERLAY = 1] = "VIEW_OVERLAY",
    e[e.CLOSE_OVERLAY = 1] = "CLOSE_OVERLAY",
    e[e.CLICK_OVERLAY = 1] = "CLICK_OVERLAY",
    e[e.VIEW_POLL = 1] = "VIEW_POLL",
    e[e.VOTE_POLL = 1] = "VOTE_POLL",
    e[e.TEAM = 5] = "TEAM",
    e[e.ACTION = 5] = "ACTION",
    e[e.VIEW = 3] = "VIEW",
    e[e.WEB = 25] = "WEB",
    e[e.VIDEO = 18] = "VIDEO",
    e[e.PLAYER = 5] = "PLAYER",
    e[e.LIVE = 6] = "LIVE",
    e[e.PRODUCT_ANALYTICS = 171] = "PRODUCT_ANALYTICS",
    e[e.TARGET_TEAM = 6] = "TARGET_TEAM",
    e[e.USER_FACING_VIDEO_ANALYTICS = 2] = "USER_FACING_VIDEO_ANALYTICS",
    e[e.THIRD_PARTY_INTEGRATION = 5] = "THIRD_PARTY_INTEGRATION",
    e[e.DEFAULT = -1] = "DEFAULT",
    e
}({});
const Jl = {
    [Xl.WEB_GLOBAL]: Ql.WEB_GLOBAL,
    [Xl.COPY_VIDEO_EMBED_CODE]: Ql.COPY_VIDEO_EMBED_CODE,
    [Xl.PLAYER_PERFORMANCE_MEASUREMENT]: Ql.PLAYER_PERFORMANCE_MEASUREMENT,
    [Xl.CHAPTER_SEGMENT_CLICK]: Ql.CHAPTER_SEGMENT_CLICK,
    [Xl.CLICK]: Ql.CLICK,
    [Xl.TIMING_OBJECT_CONNECT]: Ql.TIMING_OBJECT_CONNECT,
    [Xl.TIMING_OBJECT_DISCONNECT]: Ql.TIMING_OBJECT_DISCONNECT,
    [Xl.EMBEDDED_TRANSCRIPT_CLICK]: Ql.EMBEDDED_TRANSCRIPT_CLICK,
    [Xl.CLOSED_CAPTIONS_CLICK]: Ql.CLOSED_CAPTIONS_CLICK,
    [Xl.MULTI_AUDIO_TRACK_CLICK]: Ql.MULTI_AUDIO_TRACK_CLICK,
    [Xl.VIEW_PLAYER_CSAT_V1]: Ql.DEFAULT,
    [Xl.SELECT_THUMBS_UP_PLAYER_CSAT_V1]: Ql.DEFAULT,
    [Xl.SELECT_THUMBS_DOWN_PLAYER_CSAT_V1]: Ql.DEFAULT,
    [Xl.DISMISS_PLAYER_CSAT_V1]: Ql.DEFAULT,
    [Xl.DVR_MODE_ENTERED]: Ql.DEFAULT,
    [Xl.SEEK_BEHIND_LIVE_EDGE]: Ql.DEFAULT,
    [Xl.SKIP_TO_LIVE_CLICK]: Ql.DEFAULT,
    [Xl.SEEK_TO_LIVE_EDGE]: Ql.DEFAULT,
    [Xl.PLAY_VIDEO]: Ql.PLAY_VIDEO,
    [Xl.FINISH_VIDEO]: Ql.FINISH_VIDEO,
    [Xl.START_VIDEO_SCRUB]: Ql.START_VIDEO_SCRUB,
    [Xl.END_VIDEO_SCRUB]: Ql.END_VIDEO_SCRUB,
    [Xl.WATCH_VIDEO_HEARTBEAT]: Ql.WATCH_VIDEO_HEARTBEAT,
    [Xl.EMBED_SEGMENT]: Ql.EMBED_SEGMENT,
    [Xl.PLAY_SEGMENT]: Ql.PLAY_SEGMENT,
    [Xl.WATCH_FULL_VIDEO]: Ql.WATCH_FULL_VIDEO,
    [Xl.SEEK_INSIDE_SEGMENT]: Ql.SEEK_INSIDE_SEGMENT,
    [Xl.SHARE_CHAPTER]: Ql.SHARE_CHAPTER,
    [Xl.CHAPTER_PLAYED]: Ql.CHAPTER_PLAYED,
    [Xl.CHAPTER_SELECTED]: Ql.CHAPTER_SELECTED,
    [Xl.OPEN_AI_OPTIONS]: Ql.OPEN_AI_OPTIONS,
    [Xl.PROCESS_STEP]: Ql.PROCESS_STEP,
    [Xl.REMOTE_COMPONENT_LOADED]: Ql.REMOTE_COMPONENT_LOADED,
    [Xl.REMOTE_COMPONENT_TIMEOUT]: Ql.REMOTE_COMPONENT_TIMEOUT,
    [Xl.SELECT_LIKE_HEART_ICON]: Ql.DEFAULT,
    [Xl.SELECT_PLAYER_ADD_TO_WATCH_LATER]: Ql.DEFAULT,
    [Xl.SELECT_PLAYER_VIMEO_LOGO]: Ql.DEFAULT,
    [Xl.SELECT_PLAYER_TITLE]: Ql.DEFAULT,
    [Xl.SELECT_PLAYER_BYLINE]: Ql.DEFAULT,
    [Xl.SELECT_PLAYER_PROFILE_PHOTO]: Ql.DEFAULT,
    [Xl.SELECT_PLAYER_SHARE]: Ql.SELECT_PLAYER_SHARE,
    [Xl.SELECT_PLAYER_SHARE_COMPLETE]: Ql.SELECT_PLAYER_SHARE_COMPLETE,
    [Xl.REACH_TIME_ACTION]: Ql.REACH_TIME_ACTION,
    [Xl.VIEW_HOTSPOT]: Ql.VIEW_HOTSPOT,
    [Xl.CLICK_HOTSPOT]: Ql.CLICK_HOTSPOT,
    [Xl.VIEW_OVERLAY]: Ql.VIEW_OVERLAY,
    [Xl.CLOSE_OVERLAY]: Ql.CLOSE_OVERLAY,
    [Xl.CLICK_OVERLAY]: Ql.CLICK_OVERLAY,
    [Xl.VIEW_POLL]: Ql.VIEW_POLL,
    [Xl.VOTE_POLL]: Ql.VOTE_POLL,
    [Zl.TEAM]: Ql.TEAM,
    [Zl.ACTION]: Ql.ACTION,
    [Zl.VIEW]: Ql.VIEW,
    [Zl.WEB]: Ql.WEB,
    [Zl.VIDEO]: Ql.VIDEO,
    [Zl.PLAYER]: Ql.PLAYER,
    [Zl.LIVE]: Ql.LIVE,
    [Zl.PRODUCT_ANALYTICS]: Ql.PRODUCT_ANALYTICS,
    [Zl.USER_FACING_VIDEO_ANALYTICS]: Ql.USER_FACING_VIDEO_ANALYTICS,
    [Zl.TARGET_TEAM]: Ql.TARGET_TEAM,
    [Zl.THIRD_PARTY_INTEGRATION]: Ql.THIRD_PARTY_INTEGRATION
}
  , es = [Zl.PLAYER, Zl.VIDEO, Zl.WEB, Zl.TEAM]
  , ts = [Zl.TEAM, Zl.VIDEO, Zl.LIVE, Zl.PRODUCT_ANALYTICS, Zl.USER_FACING_VIDEO_ANALYTICS, Zl.TARGET_TEAM, Zl.THIRD_PARTY_INTEGRATION]
  , ns = {
    [Xl.VIEW_PLAYER_CSAT_V1]: [].concat(es, [Zl.VIEW]),
    [Xl.SELECT_THUMBS_UP_PLAYER_CSAT_V1]: [].concat(es, [Zl.ACTION]),
    [Xl.SELECT_THUMBS_DOWN_PLAYER_CSAT_V1]: [].concat(es, [Zl.ACTION]),
    [Xl.DISMISS_PLAYER_CSAT_V1]: [].concat(es, [Zl.ACTION]),
    [Xl.DVR_MODE_ENTERED]: [].concat(es, [Zl.VIEW, Zl.LIVE, Zl.PRODUCT_ANALYTICS]),
    [Xl.SEEK_BEHIND_LIVE_EDGE]: [].concat(es, [Zl.ACTION, Zl.LIVE, Zl.PRODUCT_ANALYTICS]),
    [Xl.SKIP_TO_LIVE_CLICK]: [].concat(es, [Zl.ACTION, Zl.LIVE, Zl.PRODUCT_ANALYTICS]),
    [Xl.SEEK_TO_LIVE_EDGE]: [].concat(es, [Zl.ACTION, Zl.LIVE, Zl.PRODUCT_ANALYTICS]),
    [Xl.PLAY_VIDEO]: [].concat(es, [Zl.ACTION, Zl.LIVE, Zl.PRODUCT_ANALYTICS, Zl.TARGET_TEAM, Zl.USER_FACING_VIDEO_ANALYTICS]),
    [Xl.FINISH_VIDEO]: [].concat(es, [Zl.ACTION, Zl.LIVE, Zl.PRODUCT_ANALYTICS, Zl.TARGET_TEAM, Zl.USER_FACING_VIDEO_ANALYTICS]),
    [Xl.START_VIDEO_SCRUB]: [].concat(es, [Zl.ACTION, Zl.LIVE, Zl.PRODUCT_ANALYTICS, Zl.TARGET_TEAM, Zl.USER_FACING_VIDEO_ANALYTICS]),
    [Xl.END_VIDEO_SCRUB]: [].concat(es, [Zl.ACTION, Zl.LIVE, Zl.PRODUCT_ANALYTICS, Zl.TARGET_TEAM, Zl.USER_FACING_VIDEO_ANALYTICS]),
    [Xl.WATCH_VIDEO_HEARTBEAT]: [].concat(es, [Zl.ACTION, Zl.LIVE, Zl.PRODUCT_ANALYTICS, Zl.TARGET_TEAM, Zl.USER_FACING_VIDEO_ANALYTICS]),
    [Xl.WATCH_FULL_VIDEO]: [].concat(es, [Zl.ACTION, Zl.PRODUCT_ANALYTICS]),
    [Xl.SEEK_INSIDE_SEGMENT]: [].concat(es, [Zl.ACTION, Zl.PRODUCT_ANALYTICS]),
    [Xl.SHARE_CHAPTER]: [].concat(es, [Zl.ACTION, Zl.PRODUCT_ANALYTICS]),
    [Xl.CHAPTER_PLAYED]: [].concat(es, [Zl.ACTION, Zl.PRODUCT_ANALYTICS]),
    [Xl.CHAPTER_SELECTED]: [].concat(es, [Zl.ACTION, Zl.PRODUCT_ANALYTICS, Zl.THIRD_PARTY_INTEGRATION]),
    [Xl.EMBED_SEGMENT]: [].concat(es, [Zl.VIEW, Zl.PRODUCT_ANALYTICS]),
    [Xl.PLAY_SEGMENT]: [].concat(es, [Zl.ACTION, Zl.PRODUCT_ANALYTICS]),
    [Xl.OPEN_AI_OPTIONS]: [Zl.TEAM, Zl.ACTION, Zl.PRODUCT_ANALYTICS, Zl.WEB, Zl.VIDEO],
    [Xl.PROCESS_STEP]: [].concat(es, [Zl.ACTION, Zl.PRODUCT_ANALYTICS]),
    [Xl.REMOTE_COMPONENT_LOADED]: [].concat(es, [Zl.ACTION, Zl.PRODUCT_ANALYTICS, Zl.THIRD_PARTY_INTEGRATION]),
    [Xl.REMOTE_COMPONENT_TIMEOUT]: [].concat(es, [Zl.ACTION, Zl.PRODUCT_ANALYTICS, Zl.THIRD_PARTY_INTEGRATION]),
    [Xl.SELECT_LIKE_HEART_ICON]: [].concat(es, [Zl.ACTION, Zl.PRODUCT_ANALYTICS, Zl.VIEW, Zl.LIVE]),
    [Xl.SELECT_PLAYER_ADD_TO_WATCH_LATER]: [].concat(es, [Zl.ACTION, Zl.PRODUCT_ANALYTICS, Zl.VIEW, Zl.LIVE]),
    [Xl.SELECT_PLAYER_VIMEO_LOGO]: [].concat(es, [Zl.ACTION, Zl.PRODUCT_ANALYTICS, Zl.VIEW, Zl.LIVE]),
    [Xl.SELECT_PLAYER_TITLE]: [].concat(es, [Zl.ACTION, Zl.PRODUCT_ANALYTICS, Zl.VIEW, Zl.LIVE]),
    [Xl.SELECT_PLAYER_BYLINE]: [].concat(es, [Zl.ACTION, Zl.PRODUCT_ANALYTICS, Zl.VIEW, Zl.LIVE]),
    [Xl.SELECT_PLAYER_PROFILE_PHOTO]: [].concat(es, [Zl.ACTION, Zl.PRODUCT_ANALYTICS, Zl.VIEW, Zl.LIVE]),
    [Xl.SELECT_PLAYER_SHARE]: [].concat(es, [Zl.ACTION, Zl.PRODUCT_ANALYTICS, Zl.VIEW, Zl.LIVE]),
    [Xl.SELECT_PLAYER_SHARE_COMPLETE]: [].concat(es, [Zl.ACTION, Zl.PRODUCT_ANALYTICS, Zl.VIEW, Zl.LIVE]),
    [Xl.REACH_TIME_ACTION]: [].concat(ts, [Zl.VIEW]),
    [Xl.VIEW_HOTSPOT]: [].concat(ts, [Zl.VIEW]),
    [Xl.CLICK_HOTSPOT]: [].concat(ts, [Zl.ACTION]),
    [Xl.VIEW_OVERLAY]: [].concat(ts, [Zl.VIEW]),
    [Xl.CLOSE_OVERLAY]: [].concat(ts, [Zl.ACTION]),
    [Xl.CLICK_OVERLAY]: [].concat(ts, [Zl.ACTION]),
    [Xl.VIEW_POLL]: [].concat(ts, [Zl.VIEW]),
    [Xl.VOTE_POLL]: [].concat(ts, [Zl.ACTION])
}
  , os = {
    PROVENANCE_AI_GENERATED: "ai_generated",
    PROVENANCE_USER_UPLOADED: "user_uploaded",
    PROVENANCE_USER_UPLOADED_AI_GENERATED: "user_uploaded_ai_generated"
};
let is = function(e) {
    return e.WORKFLOW = "Workflow",
    e.PLAYBACK = "Playback",
    e
}({});
const rs = r(r({}, c), {}, {
    CAPTIONS_ENABLED: "captions-enabled",
    CAPTIONS_DISABLED: "captions-disabled",
    CHROMECAST_CONNECTED: "chromecast-connected",
    CHROMECAST_DISCONNECTED: "chromecast-disconnected",
    DRM_KEY_SWITCH: "drm-key-switch",
    MEDIASESSION_PLAY: "mediasession-play",
    MEDIASESSION_PAUSE: "mediasession-pause",
    MEDIASESSION_SEEK_FORWARD: "mediasession-seekforward",
    MEDIASESSION_SEEK_BACKWARD: "mediasession-seekbackward",
    MEDIASESSION_SEEK_TO: "mediasession-seekto",
    SLATE_DISPLAYED: "slate-displayed",
    CLICK: "click",
    VIDEO_DURATION_MISMATCH: "video-duration-mismatch",
    VIDEO_FULLSCREEN_CHANGE: "video-fullscreen-change",
    VIDEO_MANIFEST_LOADED: "video-manifest-loaded",
    VIDEO_MANIFEST_TIMEOUT: "video-manifest-timeout",
    VIDEO_PICTURE_IN_PICTURE_CHANGE: "video-picture-in-picture-change",
    VIDEO_PLAYBACK_RATE_CHANGED: "video-playback-rate-changed",
    VIDEO_STREAM_CHANGE: "video-stream-change",
    VIDEO_SWITCH_BACK_TO_AUTO: "video-switch-back-to-auto",
    VIDEO_SWITCH_FROM_AUTO: "video-switch-from-auto",
    DOWNLOAD_TIMEOUT: "video-download-timeout",
    AD_BUFFERING: "ad-buffering",
    AD_COMPLETE: "ad-complete",
    AD_CLICKED: "ad-clicked",
    AD_ERROR: "ad-error",
    AD_PAUSED: "ad-paused",
    AD_RESUMED: "ad-resumed",
    AD_STARTED: "ad-started",
    AD_SKIPPED: "ad-skipped",
    ENTER_WEBVR: "enter-webvr",
    EXIT_WEBVR: "exit-webvr",
    HLS_JS_EVENT: "hlsjs-event"
});
function as(e) {
    var t;
    return e.video.ecdn ? e.video.live_event ? "vimeo-live-ecdn" : "vimeo-vod-ecdn" : d(e.embed.interactive) ? null != (t = e.request.flags) && t.ott ? "vimeo-ott-vod" : e.video.live_event ? "vimeo-live" : e.embed.context && -1 !== e.embed.context.indexOf("Stock") ? "vimeo-stock-vod" : e.video.vod ? "vimeo-ondemand" : "vimeo-vod" : "vimeo-interactive-vod"
}
const ls = () => {
    const e = Vr
      , [t,n,o] = e.split(".");
    return {
        full: e,
        major: t,
        minor: n,
        patch: o
    }
}
  , ss = i.iPhone || i.mobileAndroid || i.windowsPhone || i.browser.bb10;
function cs() {
    let e = "desktop";
    return i.iPad ? e = "tablet" : ss && (e = "mobile"),
    e
}
function ds() {
    let e = "windows";
    return i.iOS ? e = "iOS" : i.android ? e = "android" : i.mac ? e = "macOS" : i.windowsPhone && (e = "windowsPhone"),
    e
}
function us(e) {
    var t;
    const {user: n, video: o} = e;
    let i = "viewer";
    return n.team_id && (i = n.id === n.team_origin_user_id ? "admin" : "contributor"),
    n.id === (null == (t = o.owner) ? void 0 : t.id) && (i = "owner"),
    i
}
function _s(e, t) {
    return e === t ? "square" : t > e ? "portrait" : "landscape"
}
function ps(e) {
    return (null == e ? void 0 : e.status) === jl.ended ? "ended" : (null == e ? void 0 : e.status) === jl.started ? "streaming" : (null == e ? void 0 : e.status) === jl.pending ? "unavailable" : "unknown"
}
function ms(e) {
    return e.live_event ? "live_event" : "other"
}
function vs(e) {
    var t;
    return null != e && e.length && (null == (t = e.find((e => e.is_current))) ? void 0 : t.id) || null
}
function fs(e) {
    return e === ul.PRIVACY_PUBLIC ? "public" : e === ul.PRIVACY_PASSWORD ? "password" : e === ul.PRIVACY_UNLISTED ? "unlisted" : e === ul.PRIVACY_HIDE_FROM_VIMEO ? "hide_from_vimeo" : "private"
}
var hs = function(e) {
    return e.Origin = "c=o",
    e.Peer = "c=p",
    e.ParentCache = "c=c",
    e.CloudWrapper = "c=w",
    e
}(hs || {});
function Es(e) {
    const t = e.akamai_request_bc
      , n = e.x_cache;
    return t ? function(e) {
        return e.includes(hs.Origin) ? fl.CacheMiss : e.includes(hs.Peer) || e.includes(hs.ParentCache) || e.includes(hs.CloudWrapper) ? fl.MidCacheHit : fl.EdgeCacheHit
    }(t) : n ? function(e) {
        return "HIT" === e.slice(0, 3) ? fl.MidCacheHit : "HIT" === e.slice(-3) ? fl.EdgeCacheHit : fl.CacheMiss
    }(n) : fl.CacheMiss
}
function gs(e) {
    if (!e)
        return {
            audioTrackLang: null,
            audioTrackProvenance: null,
            audioTrackType: null,
            textTrackLang: null,
            textTrackProvenance: null,
            textTrackType: null
        };
    const t = e.enabledAudioTrack
      , n = e.enabledTextTrack;
    return {
        audioTrackLang: (null == t ? void 0 : t.language) || null,
        audioTrackProvenance: os[null == t ? void 0 : t.provenance] || null,
        audioTrackType: (null == t ? void 0 : t.kind) || null,
        textTrackLang: (null == n ? void 0 : n.language) || null,
        textTrackProvenance: (null == n ? void 0 : n.provenance) || null,
        textTrackType: (null == n ? void 0 : n.kind) || null
    }
}
function bs(e, t, n) {
    return n ? t ? t(e) : e : (e && e.then || (e = Promise.resolve(e)),
    t ? e.then(t) : e)
}
const Cs = (e, t) => e.split("/").slice(4).join("/")
  , Ts = e => e.split("/")[4]
  , ys = (e, t) => function(n) {
    try {
        const {type: o, url: i} = n;
        return o && i && i.includes(e) ? bs(o === _.MANIFEST || o === _.SEGMENT ? p(n, t) : null) : bs(null)
    } catch (He) {
        return Promise.reject(He)
    }
}
  , Ls = () => {
    var e;
    const t = u(window, "_hiveStats", {
        cdnResponseBytes: 0,
        p2pResponseBytes: 0,
        partners: {}
    })
      , {cdnResponseBytes: n, p2pResponseBytes: o, partners: i} = t;
    return {
        ecdnBytesByCdn: n,
        ecdnBytesPeered: o,
        ecdnPeers: (null !== (e = Object.keys(i)) && void 0 !== e ? e : []).length
    }
}
  , As = () => {
    const e = u(window, "_kollectiveStats", {
        originBytes: 0,
        ecdnBytes: 0,
        currentPeerConnections: 0
    })
      , {originBytes: t, ecdnBytes: n, currentPeerConnections: o} = e;
    return {
        ecdnBytesByCdn: t,
        ecdnBytesPeered: n,
        ecdnPeers: o
    }
}
  , Ss = e => {
    const t = {
        hive: Ls,
        kollective: As
    };
    return t[e] ? t[e]() : {
        ecdnBytesByCdn: 0,
        ecdnBytesPeered: 0,
        ecdnPeers: 0
    }
}
  , Is = ({newPriority: e, currentPriority: t, priorityOrder: n}) => {
    const o = n.indexOf(t)
      , i = n.indexOf(e);
    return -1 === o || -1 === i || o > i
}
;
function Os(e) {
    return (null == e ? void 0 : e.parentElement) === document.body
}
const Ps = () => {
    try {
        return window.self !== window.top
    } catch (He) {
        return !0
    }
}
;
function Rs(e, t) {
    const [n,o] = t;
    let i = o - n;
    for (var r, a = m(e); !(r = a()).done; ) {
        const e = r.value
          , [t,a] = e
          , l = Math.max(n, t)
          , s = Math.min(o, a);
        i -= Math.max(0, s - l)
    }
    return Math.max(i, 0)
}
function Ns(e) {
    return Fa(Cr(e, 3))
}
const Ds = e => {
    var t;
    const n = null == e || null == (t = e.ingest) ? void 0 : t.start_time;
    if (!n)
        return Qr;
    const o = Date.now() - n
      , i = Qr - o;
    return Math.min(Math.max(i, 0), Qr)
}
  , ws = e => !!e && e.status === jl.started && 0 === Ds(e);
function ks(e) {
    return !0 === e || !1 === e ? Number(e) : "null" === e ? null : e
}
function Ms(e, t=document.cookie) {
    try {
        if (t && "" !== t)
            return t.split(";").reduce((function(t, n) {
                return 0 === (n = n.trim()).indexOf(`${e}=`) ? decodeURIComponent(n.substr(e.length + 1)) : t
            }
            ), null)
    } catch (He) {}
    return null
}
let Vs = function(e) {
    return e.EMPTY = "empty",
    e.LEAD_CAPTURE_FORM = "lead_capture_form",
    e
}({})
  , Bs = function(e) {
    return e.BEFORE_VIDEO = "before_video",
    e.DURING_VIDEO = "during_video",
    e.AFTER_VIDEO = "after_video",
    e
}({})
  , xs = function(e) {
    return e.OPENED = "access_gate_opened",
    e.CLOSED = "access_gate_closed",
    e.ERROR = "access_gate_error",
    e
}({});
const Us = {
    [Vs.LEAD_CAPTURE_FORM]: [wr.main, wr.privateUnlocked]
};
na.REMOTE_ACCESS_GATE;
const Hs = (e, t) => {
    const o = t.vimeo_url;
    let i = {
        lc_param_session_id: t.request.session
    };
    return t.video.unlisted_hash && (i.lc_param_unlisted_hash = t.video.unlisted_hash),
    t.request.hashed_password && (i.lc_param_password = t.request.hashed_password),
    n(`https://${o}${e}`, i)
}
  , Fs = (e, t, n=null) => e === Vs.LEAD_CAPTURE_FORM ? {
    purpose: e,
    url: Hs(`/leadcapture/video/${t.video.id}/form`, t),
    title: "Lead Capture Form",
    gateId: n
} : {
    purpose: Vs.EMPTY,
    url: "",
    title: "",
    gateId: n
}
  , Gs = (e, t) => {
    if (e === Vs.LEAD_CAPTURE_FORM) {
        var n;
        let e = (e => "lc_" + e.video.id)(t)
          , o = Ms(e);
        return o || (e = (e => {
            const {id: t, unlisted_hash: n} = e.video;
            return "lc_" + ( (e, t=0) => {
                let n = 3735928559 ^ t
                  , o = 1103547991 ^ t;
                for (let i, r = 0; r < e.length; r++)
                    i = e.charCodeAt(r),
                    n = Math.imul(n ^ i, 2654435761),
                    o = Math.imul(o ^ i, 1597334677);
                return n = Math.imul(n ^ n >>> 16, 2246822507),
                n ^= Math.imul(o ^ o >>> 13, 3266489909),
                o = Math.imul(o ^ o >>> 16, 2246822507),
                o ^= Math.imul(n ^ n >>> 13, 3266489909),
                (4294967296 * (2097151 & o) + (n >>> 0)).toString()
            }
            )(n ? `${t}:${n}` : `${t}`)
        }
        )(t),
        o = Ms(e),
        null !== (n = o) && void 0 !== n ? n : "")
    }
    return ""
}
  , Ws = (e, t) => !!Gs(e, t);
function Ys(e) {
    var t;
    const n = Gs(Vs.LEAD_CAPTURE_FORM, e);
    var o, i;
    return null != (t = e.user) && t.lead ? {
        leadUuid: (null == (o = e.user.lead) ? void 0 : o.id) || n,
        contentType: null == (i = e.user.lead) ? void 0 : i.type
    } : n ? {
        leadUuid: n
    } : {}
}
let $s = function(e) {
    return e.NOT_LOGGED_IN = "not_logged_in",
    e.LOGGED_IN_STORAGE_ACCESS_REQUIRED = "logged_in_storage_access_required",
    e.STORAGE_ACCESS_GRANTED_LOGIN_UNCONFIRMED = "storage_access_granted_login_unconfirmed",
    e.ALL_ACCESS_ATTEMPTS_FAILED = "all_access_attempts_failed",
    e.LOGGED_IN_NO_ACCESS = "logged_in_no_access",
    e.LOGGED_IN_HAS_ACCESS = "logged_in_has_access",
    e
}({})
  , Ks = function(e) {
    return e.PRIVATE_LOCKED = "private-locked",
    e.LOGIN_LIKE = "login-like",
    e.LOGIN_WATCH_LATER = "login-watch-later",
    e.PURCHASE = "purchase",
    e.PRIVATE = "private",
    e
}({});
const qs = {
    storageAccessRequired: ql,
    requestCookieAccess: e => new Promise(( (t, n) => document.requestStorageAccess().then(( () => {
        Kl("User granted storage access"),
        t(!0)
    }
    ), ( () => {
        e(),
        Kl("User storage access denied:"),
        t(!1)
    }
    )).catch(n)))
};
const zs = ["label"]
  , js = "HOTSPOT"
  , Xs = "POLL"
  , Zs = "QUIZ"
  , Qs = "HOTSPOT_POLL"
  , Js = "HOTSPOT_QUIZ"
  , ec = "POLL_QUIZ"
  , tc = "HOTSPOT_POLL_QUIZ"
  , nc = {
    [js]: "Hotspot",
    [Xs]: "Poll",
    [Zs]: "Quiz",
    [Qs]: "Hotspots e enquetes",
    [Js]: "Hotspots & Quizzes",
    [ec]: "Polls & Quizzes",
    [tc]: "Hotspots, Polls, & Quizzes"
};
function oc(e, t, n) {
    return e / t * n
}
function ic({hotspots: t=[], polls: n=[], quizzes: o=[], fragment: i, progressBarWidth: a, useLegacyAriaLabel: l=!0}) {
    const s = function(t, n, o) {
        return [].concat(e(t.map((e => ({
            id: e.hotspotId,
            label: nc[js],
            start: e.start,
            visibleLabel: e.name,
            ariaLabel: e.name,
            name: e.name
        })))), e(n.map((e => ({
            id: e.pollId,
            label: nc[Xs],
            name: e.questionText,
            visibleLabel: e.questionText,
            ariaLabel: e.questionText,
            start: e.start
        })))), e(o.map((e => ({
            id: e.quizId,
            label: nc[Zs],
            name: e.questionText,
            visibleLabel: e.questionText,
            ariaLabel: e.questionText,
            start: e.start
        })))))
    }(t, n, o);
    let c, d = 1, u = [], _ = [], p = [];
    return s.sort(( (e, t) => e.start - t.start)).reduce(( (e, t) => {
        let {label: n} = t
          , o = v(t, zs);
        if (!(i.startTime <= o.start && o.start <= i.endTime))
            return e;
        if (n === nc[js] ? o.visibleLabel = "Hotspot: " + o.name : n === nc[Xs] ? o.visibleLabel = "Enquete: " + o.name : n === nc[Zs] && (o.visibleLabel = "Quiz: " + o.name),
        o.ariaLabel = o.visibleLabel,
        o.leftPositionInProgressBar = function(e) {
            return (e - i.startTime) / i.duration * 100
        }(o.start),
        n === nc[Xs] ? u.push(o.name) : n === nc[js] ? _.push(o.name) : n === nc[Zs] && p.push(o.name),
        !e.length)
            return function(e, t, n) {
                return e.push(t),
                c = n,
                e
            }(e, o, n);
        const s = e.length - 1
          , m = function(e, t, n, o) {
            const i = oc(e, n, o)
              , r = oc(t, n, o);
            return Math.floor(r - i)
        }(e[s].start - i.startTime, o.start - i.startTime, i.duration, a);
        if (!isNaN(m) && m <= 5)
            if (d += 1,
            n !== c)
                !function(e, t) {
                    const n = function(e, t, n) {
                        return e && t && n ? nc[tc] : e && t ? nc[Qs] : e && n ? nc[Js] : t && n ? nc[ec] : e ? nc[js] : t ? nc[Xs] : n ? nc[Zs] : ""
                    }(_.length > 0, u.length > 0, p.length > 0);
                    e[t].visibleLabel = n,
                    e[t].name = n;
                    const o = function({hotspotNames: e, pollNames: t, quizNames: n, useLegacyAriaLabel: o}) {
                        const i = [];
                        return o ? e.length && t.length && i.push(e.length + " hotspots: " + e.join(", ") + "; " + t.length + " enquetes: " + t.join(", ")) : (e.length > 1 ? i.push(e.length + " hotspots: " + e.join(", ")) : 1 === e.length && i.push("1 hotspot: " + e.join(", ")),
                        t.length > 1 ? i.push(t.length + " polls: " + t.join(", ")) : 1 === t.length && i.push("1 poll: " + t.join(", ")),
                        n.length > 1 ? i.push(n.length + " quizzes: " + n.join(", ")) : 1 === n.length && i.push("1 quiz: " + n.join(", "))),
                        i
                    }({
                        hotspotNames: _,
                        pollNames: u,
                        quizNames: p,
                        useLegacyAriaLabel: l
                    });
                    e[t].ariaLabel = o.join("; ")
                }(e, s);
            else {
                const t = {
                    markers: e,
                    lastItemIndex: s,
                    item: o,
                    itemsPerMarker: d
                };
                n === nc[js] ? rc(r(r({}, t), {}, {
                    type: js
                })) : n === nc[Xs] ? rc(r(r({}, t), {}, {
                    type: Xs
                })) : n === nc[Zs] && rc(r(r({}, t), {}, {
                    type: Zs
                }))
            }
        else
            isNaN(m) || function(e, t, n) {
                d = 1,
                e.push(t),
                c = n,
                u = [],
                _ = [],
                p = [],
                n === nc[Xs] ? u.push(t.name) : n === nc[js] ? _.push(t.name) : n === nc[Zs] && p.push(t.name)
            }(e, o, n);
        return e
    }
    ), [])
}
function rc({markers: e, lastItemIndex: t, item: n, itemsPerMarker: o, type: i}) {
    i === js ? (e[t].visibleLabel = o + " pontos de acesso",
    e[t].name += `, ${n.name}`,
    e[t].ariaLabel = o + " hotspots: " + e[t].name) : i === Xs ? (e[t].visibleLabel = o + " enquetes",
    e[t].name += `, ${n.name}`,
    e[t].ariaLabel = o + " enquetes: " + e[t].name) : i === Zs && (e[t].visibleLabel = o + " quizzes",
    e[t].name += `, ${n.name}`,
    e[t].ariaLabel = o + " quizzes: " + e[t].name)
}
function ac(e="") {
    try {
        const t = null == e ? void 0 : e.split(".")[1]
          , n = JSON.parse(atob(t)).exp;
        return f(n) >= 0
    } catch (He) {
        throw new Error("Failed to parse PHP token.")
    }
}
const lc = (e, t) => !e.isLive() || t;
let sc = function(e) {
    return e.XXS = "xxs",
    e.XS = "xs",
    e.SM = "sm",
    e.MD = "md",
    e.LG = "lg",
    e.XL = "xl",
    e.XXL = "xxl",
    e
}({})
  , cc = function(e) {
    return e.MD = "md",
    e.SM = "sm",
    e.XS = "xs",
    e.CUSTOM = "custom",
    e
}({})
  , dc = function(e) {
    return e.PRIMARY = "primary",
    e.ALTERNATIVE = "alternative",
    e.CUSTOM = "custom",
    e
}({})
  , uc = function(e) {
    return e.LEFT = "left",
    e.RIGHT = "right",
    e
}({})
  , _c = function(e) {
    return e.RESET = "reset",
    e.BUTTON = "button",
    e.SUBMIT = "submit",
    e
}({})
  , pc = function(e) {
    return e.SM = "sm",
    e.MD = "md",
    e.LG = "lg",
    e.XL = "xl",
    e
}({})
  , mc = function(e) {
    return e.NORMAL = "normal",
    e.BOLD = "bold",
    e[e.NUM_500 = 500] = "NUM_500",
    e
}({})
  , vc = function(e) {
    return e.CUSTOM = "custom",
    e.WHITE = "white",
    e
}({})
  , fc = function(e) {
    return e.SM = "sm",
    e.LG = "lg",
    e
}({})
  , hc = function(e) {
    return e.FULL_CONTROLS = "full-controls",
    e.VOLUME_SLIDER = "volume-slider",
    e.PROGRESS_BAR = "progress-bar",
    e.SIDE_DOCK_MENU = "side-dock-menu",
    e
}({});
const Ec = (e, t, n, o={}) => {
    switch (e) {
    case hc.FULL_CONTROLS:
    case hc.VOLUME_SLIDER:
        return t !== sl.MINI && t !== sl.TINY && n !== sc.XXS;
    case hc.PROGRESS_BAR:
        return !!o.small_player_v2 || t !== sl.TINY;
    case hc.SIDE_DOCK_MENU:
        return t === sl.MINI || t === sl.TINY || n === sc.XXS || n === sc.XS;
    default:
        return !1
    }
}
;
function gc(e) {
    return 1 === e
}
function bc(e, t=new Date) {
    return e.getTime() - t.getTime()
}
function Cc() {
    let e = -1;
    if (void 0 !== window.performance && "function" == typeof window.performance.getEntriesByType) {
        const t = window.performance.getEntriesByType("resource");
        if (t) {
            const n = t.filter((e => null !== e.name.split("?")[0].match(/\.m4s$|\.ts$|\.mp4$/)));
            e = n.map((e => e.responseStart - e.connectStart)).reduce(( (e, t) => e + t), 0) / (n.length || 1)
        }
    }
    return Cr(e, 2)
}
const Tc = e => {
    const t = 100 * Math.random();
    return t < e ? t < e / 2 ? "variant" : "control" : null
}
  , yc = [e => {
    var t;
    if (!i.mse || !e.video.live_event)
        return null;
    if (1 === (null == (t = e.request.flags) ? void 0 : t.hls_js_live))
        return {
            test: "hls_js_live",
            group: "variant"
        };
    if (e.user.mod) {
        const e = Tc(100);
        if (e)
            return {
                test: "hls_js_live",
                group: e
            }
    }
    const {low_latency: n} = e.video.live_event || {};
    if (n)
        return null;
    const o = Tc(2);
    return o ? {
        test: "hls_js_live",
        group: o
    } : null
}
]
  , Lc = 250;
function Ac(e="translateX(-125%)", t="translateX(0)") {
    const n = "200ms"
      , o = {
        transform: e,
        opacity: 0
    }
      , i = {
        transform: t,
        opacity: 1
    };
    return {
        enter: r({
            visibility: "hidden"
        }, o),
        enterActive: r({
            transition: n,
            visibility: "visible"
        }, i),
        enterDone: {
            transform: t
        },
        exit: r({}, i),
        exitActive: r(r({}, o), {}, {
            transition: n
        }),
        exitDone: {
            visibility: "hidden"
        }
    }
}
const Sc = !!window.DD_RUM && "function" == typeof window.DD_RUM.setViewContextProperty && "function" == typeof window.DD_RUM.setGlobalContextProperty && "function" == typeof window.DD_RUM.addError && "function" == typeof window.DD_RUM.addAction
  , Ic = [25, 50, 75, 90, 95, 100];
function Oc(t) {
    let n, o = null, a = null, l = null, s = null, c = 0, d = 0, u = [], _ = !1, p = !1, m = !1, v = 0, f = 0, C = h(), T = !0, y = !0, L = [], A = [], S = 0, I = gs(t.backbone);
    function O() {
        k(),
        t.bigPicture.sendEvent(Xl.PLAY_VIDEO, M(Xl.PLAY_VIDEO)),
        s = l
    }
    function P() {
        t.backbone.seeking || (_ = !1,
        N(),
        t.bigPicture.sendEvent(Xl.FINISH_VIDEO, M(Xl.FINISH_VIDEO)),
        y = !1,
        w())
    }
    function R() {
        _ && p && !m && (p = !1,
        k(),
        t.bigPicture.sendEvent(Xl.END_VIDEO_SCRUB, M(Xl.END_VIDEO_SCRUB)),
        s = l,
        D())
    }
    function N() {
        let n = v;
        (t.backbone.seeking || m) && (n = f),
        l = Cr(n, 3),
        c && (S += d,
        function() {
            var n;
            const o = Ns(t.config.video.duration);
            if (t.backbone.isLive() || 0 === o)
                return;
            A = [];
            const i = Math.round(S / o * 100);
            A = Ic.filter((e => i >= e && !L.includes(e))),
            (n = L).push.apply(n, e(A))
        }(),
        t.bigPicture.sendEvent(Xl.WATCH_VIDEO_HEARTBEAT, function() {
            const e = M(Xl.WATCH_VIDEO_HEARTBEAT);
            return r(r({}, e), {}, {
                log_view_time: c,
                log_view_time_excluding_repeats: Math.min(d, c),
                previous_log_end_time: s,
                is_first_log: T,
                completion_quantiles: A
            })
        }(), {
            [Zl.VIDEO]: {
                audio_track_lang: I.audioTrackLang,
                audio_track_provenance: I.audioTrackProvenance,
                audio_track_type: I.audioTrackType,
                text_track_lang: I.textTrackLang,
                text_track_provenance: I.textTrackProvenance,
                text_track_type: I.textTrackType
            }
        }),
        c = 0,
        d = 0,
        T = !1,
        s = l,
        I = gs(t.backbone))
    }
    function D() {
        n || (n = setInterval(N, 1e4))
    }
    function w() {
        clearInterval(n),
        n = null
    }
    function k() {
        const e = Cr(Fa(t.currentTime), 3);
        o ? o++ : o = 1,
        a = e,
        l = e,
        c = 0,
        d = 0,
        f = e,
        C = h()
    }
    function M(e) {
        let n;
        switch (e) {
        case Xl.FINISH_VIDEO:
            n = {
                session_segment_id: o,
                segment_start_time: a,
                log_end_time: l,
                is_first_log: y
            };
            break;
        case Xl.PLAY_VIDEO:
            n = {
                session_segment_id: o,
                segment_start_time: a,
                log_end_time: l,
                video_duration_ms: Ns(t.config.video.duration)
            };
            break;
        default:
            n = {
                session_segment_id: o,
                segment_start_time: a,
                log_end_time: l
            }
        }
        return n
    }
    t.events.on(E.PLAY, (function() {
        if (D(),
        !_)
            if (_ = !0,
            t.backbone.isLive()) {
                const e = ({currentTime: n}) => {
                    0 !== n && (O(),
                    t.events.off(E.TIME_UPDATE, e))
                }
                ;
                t.events.on(E.TIME_UPDATE, e)
            } else
                O()
    }
    )),
    t.events.on(E.PAUSE, (function() {
        t.backbone.ended || t.backbone.seeking || m || (N(),
        w())
    }
    )),
    t.events.on(E.SEEKING, (function() {
        _ && !p && (p = !0,
        N(),
        t.bigPicture.sendEvent(Xl.START_VIDEO_SCRUB, M(Xl.START_VIDEO_SCRUB)),
        w())
    }
    )),
    t.events.on(E.SEEKED, g(R, 750)),
    t.events.on(E.ENDED, P),
    t.events.on(E.TIME_UPDATE, (function() {
        if (t.backbone.seeking)
            return;
        const n = Fa(Cr(t.currentTime, 3))
          , o = m ? f : n;
        let r = Math.round(o - f);
        const l = h();
        if (r = function(e, n, o) {
            const i = t.backbone.playbackRate || 1
              , r = C || o
              , a = Math.round((o - r) * i)
              , l = Math.max(a, 0)
              , s = Ns(t.config.video.duration);
            return !t.backbone.isLive() && s && n > s || l && e > 1.3 * l ? Math.min(e, l) : e
        }(r, o, l),
        r <= 0)
            return;
        v = o;
        const s = [a, o];
        if (c += r,
        i.iOS && t.backbone.isLive()) {
            d += Cr(Rs(u, s), 3);
            const t = function(e, t) {
                const [n,o] = t;
                return e.map(( (e, t) => {
                    const [i,r] = e;
                    return n >= i && n <= r || o >= i && o <= r || i <= n && r >= o || n <= i && o >= r ? t : null
                }
                )).filter((e => null !== e))
            }(u, s);
            u = function(t, n, o) {
                const [i,r] = n;
                let a;
                if (o.length)
                    a = Math.min.apply(Math, e(o));
                else {
                    const e = t.findIndex((e => i < e[0]));
                    a = -1 === e ? t.length : e
                }
                const l = e(t)
                  , s = [Math.min.apply(Math, [i].concat(e(o.map((e => t[e][0]))))), Math.max.apply(Math, [r].concat(e(o.map((e => t[e][1])))))];
                return l.splice(a, o.length, s),
                l
            }(u, s, t)
        } else {
            const e = t.backbone.played;
            d += Cr(Rs(u, s), 3),
            u = function(e) {
                const t = e.length
                  , n = [];
                for (let o = 0; o < t; o++) {
                    const t = e.start(o)
                      , i = e.end(o);
                    n.push([Fa(Cr(t, 3)), Fa(Cr(i, 3))])
                }
                return n
            }(e)
        }
        f = o,
        C = l,
        t.config.embed.loop && function(e) {
            if (_ && e >= Ns(t.config.video.duration) - 300) {
                P();
                const e = () => {
                    t.currentTime >= 0 && (t.events.off(E.TIME_UPDATE, e),
                    O())
                }
                ;
                t.events.on(E.TIME_UPDATE, e)
            }
        }(v)
    }
    )),
    t.events.on(qn, (function() {
        m = !0
    }
    )),
    t.events.on(zn, (function() {
        m = !1,
        p && R()
    }
    )),
    t.events.on(b.AUDIO_TRACK_CHANGED, (function() {
        N()
    }
    )),
    t.events.on(Jn, (function() {
        N()
    }
    )),
    t.events.on(xo, (e => {
        e && (w(),
        o = null,
        a = null,
        l = null,
        s = null,
        c = 0,
        d = 0,
        u = [],
        _ = !1,
        p = !1,
        m = !1,
        v = 0,
        f = 0,
        C = h(),
        y = !0,
        T = !0,
        L = [],
        A = [],
        S = 0,
        I = gs(t.backbone))
    }
    )),
    window.addEventListener("pagehide", (function() {
        N()
    }
    ))
}
const Pc = {
    product_analytics_context: {
        product: "analysis",
        feature: "interactive"
    }
};
let Rc = function() {
    function e(e) {
        C(this, "_overlayOpenTime", void 0),
        C(this, "_player", void 0),
        this._player = e,
        this._overlayOpenTime = new Map
    }
    var t = e.prototype;
    return t._sendEvent = function(e, t={}) {
        this._player.bigPicture.sendEvent(e, t, Pc)
    }
    ,
    t.sendReachTimeAction = function({timeActionId: e}) {
        this._sendEvent(Xl.REACH_TIME_ACTION, {
            time_action_id: e
        })
    }
    ,
    t.sendViewHotspot = function({hotspotId: e}) {
        this._sendEvent(Xl.VIEW_HOTSPOT, {
            hotspot_id: e
        })
    }
    ,
    t.sendClickHotspot = function({hotspotId: e, clickActionType: t, clickoutId: n, overlayId: o}) {
        this._sendEvent(Xl.CLICK_HOTSPOT, {
            hotspot_id: e,
            click_action_type: t,
            clickout_id: null != n ? n : null,
            overlay_id: null != o ? o : null
        })
    }
    ,
    t.sendViewOverlay = function({overlayId: e}) {
        this._overlayOpenTime.set(e, h()),
        this._sendEvent(Xl.VIEW_OVERLAY, {
            overlay_id: e
        })
    }
    ,
    t.sendCloseOverlay = function({overlayId: e}) {
        const t = this._overlayOpenTime.get(e)
          , n = h() - t;
        this._sendEvent(Xl.CLOSE_OVERLAY, {
            overlay_id: e,
            dwell_time: n
        })
    }
    ,
    t.sendClickOverlay = function({overlayId: e, clickActionType: t, clickoutId: n}) {
        this._sendEvent(Xl.CLICK_OVERLAY, {
            overlay_id: e,
            click_action_type: t,
            clickout_id: null != n ? n : null
        })
    }
    ,
    t.sendViewPoll = function({pollId: e}) {
        this._sendEvent(Xl.VIEW_POLL, {
            poll_id: e
        })
    }
    ,
    t.sendVotePoll = function({pollId: e, pollOptionId: t, isPollOptionCorrect: n}) {
        this._sendEvent(Xl.VOTE_POLL, {
            poll_id: e,
            poll_option_id: t,
            is_poll_option_correct: null != n ? n : null
        })
    }
    ,
    e
}();
function Nc(e) {
    return Math.random() <= e
}
function Dc(e, t, n=.1) {
    Nc(n) && ( (e, t={}) => {
        if (Sc && e) {
            const n = Object.assign({}, t, {
                manually_captured: 1
            });
            window.DD_RUM.addError(e, n)
        }
    }
    )(e, t)
}
window.addEventListener("unhandledrejection", (e => {
    e.preventDefault(),
    e.reason && Dc(e.reason, {
        unhandled_rejection: 1
    })
}
));
var wc = {
    setUp: function(e, t=ll.VimeoPlayer) {
        ( (e, t=ll.VimeoPlayer) => {
            if (Sc) {
                var n, o, i;
                const r = {
                    js_modules: !0,
                    version_js: e.request.build.js,
                    version_backend: e.request.build.backend,
                    visibility_state: document.visibilityState,
                    vimeo_session: e.request.session,
                    locale: e.request.lang,
                    product: as(e),
                    video_embed_permission: e.video.embed_permission,
                    video_privacy: e.video.privacy,
                    live_session_id: null == (n = e.video.live_event) ? void 0 : n.id,
                    rawUserAgent: navigator.userAgent,
                    background_mode: Number(1 === (null == (o = e.embed) || null == (o = o.settings) ? void 0 : o.background)),
                    player_name: t,
                    owner_account_type: null == (i = e.video.owner) ? void 0 : i.account_type
                };
                if (e.request.ab_tests)
                    for (const t in e.request.ab_tests) {
                        const n = e.request.ab_tests[t];
                        r[`${t}_test`] = 1,
                        r[`${t}_group`] = n.group;
                        for (const e in n.data)
                            r[`${t}_data_${e}`] = n.data[e]
                    }
                e.user.logged_in && (r.userId = e.user.id);
                for (let e in r)
                    window.DD_RUM.setGlobalContextProperty(e, r[e]);
                if (t) {
                    const e = `has${t}`;
                    window.DD_RUM.setViewContextProperty(e, 1)
                }
            }
        }
        )(e, t)
    },
    captureException: Dc,
    captureMessage: function(e) {},
    captureBreadcrumb: function(e) {
        (e => {
            Sc && window.DD_RUM.addAction(e)
        }
        )(e)
    }
};
let kc;
function Mc({events: e}) {
    let t = null
      , n = null
      , o = null
      , i = null
      , r = null
      , a = {
        video: {},
        request: {},
        embed: {}
    };
    function l() {
        return n && n - 6e4 <= Date.now()
    }
    function s(e) {
        const t = Date.now() + 1e3 * e;
        return r = setTimeout(( () => {
            "onLine"in navigator && !navigator.onLine || i || (i = d().catch(wc.captureException))
        }
        ), 1e3 * e - 6e4 - 5e3),
        t
    }
    function c(e, o={}) {
        var i, l;
        clearTimeout(r);
        const c = t;
        if (isNaN(e) && "string" != typeof e) {
            t = e,
            n = s(t.request.expires);
            let o = new URL(window.location.href);
            const i = o.searchParams.get("referrer")
              , r = o.searchParams.get("player_id");
            return i && (t.request.referrer = i,
            o.searchParams.delete("referrer")),
            r && (t.embed.player_id = r,
            o.searchParams.delete("player_id")),
            Promise.resolve({
                old: c,
                loaded: t
            })
        }
        Date.now(),
        a = y(a, t);
        const d = a.request.referrer;
        d && (o.referrer = d),
        o.s = a.request.signature,
        o.expires = a.request.expires,
        o.time = a.request.timestamp,
        kc || (kc = Er(e));
        const u = gr(kc || (null != (i = t) && i.player_url ? `https://${null == (l = t) ? void 0 : l.player_url}` : ""), e, o);
        return T(u, {
            withCredentials: !0,
            throwHttpErrors: !1
        }).json().then((e => (t = e,
        t.view !== wr.error && (n = s(t.request.expires),
        a.request.session && t.video.id === a.video.id && (t.request.session = a.request.session),
        d && (t.request.referrer = d),
        a.embed.player_id && (t.embed.player_id = a.embed.player_id),
        a.embed.on_site && (t.embed.on_site = 1,
        t.embed.context = a.embed.context)),
        Date.now(),
        {
            old: c,
            loaded: t
        }))).catch((e => {
            wc.captureException(e)
        }
        ))
    }
    function d() {
        return clearTimeout(r),
        Date.now(),
        T(t.request.config_refresh_url, {
            withCredentials: !0,
            retry: 3
        }).json().then((o => {
            const r = t.request.referrer;
            return t.request = o,
            r && (t.request.referrer = r),
            n = s(t.request.expires),
            Date.now(),
            i = null,
            e.fire($o),
            t.request
        }
        )).catch((t => {
            const n = va();
            throw e.fire(Tn, n.type, n),
            t
        }
        ))
    }
    return window.addEventListener("online", ( () => {
        l() && (i = d().catch(wc.captureException))
    }
    )),
    e.on(Tn, (e => {
        i || "media-url-expired" !== e || (i = d().catch(wc.captureException))
    }
    )),
    {
        get isExpired() {
            return l()
        },
        load: (e, t) => c(e, t),
        reload() {
            var e;
            return null != (e = t) && e.video.id ? c(t.video.id) : Promise.reject(new Error("No config loaded."))
        },
        toJSON: () => t,
        get config() {
            return t
        },
        set config(e) {
            t = e
        },
        verify: () => l() ? (i || (i = d()),
        i) : Promise.resolve(t.request),
        refreshAssetUrls: () => d(),
        get _video() {
            return o
        },
        set _video(e) {
            o = e
        }
    }
}
const Vc = (e, t, n) => {
    let o;
    try {
        o = new URL(e)
    } catch (He) {
        return null
    }
    const i = Array.isArray(t) ? t : [t]
      , r = i.map((function(e) {
        return `${Fr}${e}`
    }
    )).concat(i)
      , a = new URLSearchParams(o.hash.substring(1));
    let l = null;
    return r.some((e => {
        const t = `${e}_${n}`
          , o = a.get(t) || a.get(e);
        return !!o && (l = Ga(o),
        !0)
    }
    )),
    l
}
  , Bc = (e, t, n) => -1 === e.indexOf("#") ? null : Vc(e, t, n);
function xc(e, t, n) {
    return n ? t ? t(e) : e : (e && e.then || (e = Promise.resolve(e)),
    t ? e.then(t) : e)
}
const Uc = Fc((function(e) {
    return new Promise(( (t, n) => {
        Wc(e) ? t() : (e.events.once(E.LOADED_DATA, ( () => {
            Wc(e) && t()
        }
        )),
        e.events.once(E.PLAYING, ( () => {
            n("Video started playing before start time thumbnail could be shown")
        }
        )))
    }
    ))
}
));
function Hc() {}
function Fc(e) {
    return function() {
        for (var t = [], n = 0; n < arguments.length; n++)
            t[n] = arguments[n];
        try {
            return Promise.resolve(e.apply(this, t))
        } catch (He) {
            return Promise.reject(He)
        }
    }
}
const Gc = Fc((function(e) {
    return function() {
        var t = function() {
            if (Yc(e))
                return function(e) {
                    if (e && e.then)
                        return e.then(Hc)
                }(function(e, t) {
                    try {
                        var n = e()
                    } catch (He) {
                        return t(He)
                    }
                    return n && n.then ? n.then(void 0, t) : n
                }((function() {
                    return xc(e.ready(), (function() {
                        return xc(e.inView(), (function() {
                            return e.backbone.preload = "auto",
                            xc(Uc(e), (function() {
                                !function(e) {
                                    var t;
                                    null == (t = e.backbone.element) || null == (t = t.classList) || t.remove("invisible"),
                                    e.events.fire(bn)
                                }(e)
                            }
                            ))
                        }
                        ))
                    }
                    ))
                }
                ), (function(e) {}
                )))
        }();
        if (t && t.then)
            return t.then(Hc)
    }()
}
));
function Wc(e) {
    return e.currentTime === e.startTime && e.backbone.readyState >= dl.HAVE_CURRENT_DATA
}
function Yc(e) {
    var t;
    const n = 1 === (null == e || null == (t = e.config) || null == (t = t.embed) ? void 0 : t.autoplay);
    return i.videoContentPreload && e.segmentedPlaybackEnabled && !n
}
function $c(e) {
    return !!Yc(e) && e.backbone.readyState < dl.HAVE_CURRENT_DATA
}
const Kc = function(e) {
    return function() {
        for (var t = [], n = 0; n < arguments.length; n++)
            t[n] = arguments[n];
        try {
            return Promise.resolve(e.apply(this, t))
        } catch (He) {
            return Promise.reject(He)
        }
    }
}((function(e) {
    const {events: t} = e;
    return new Promise((n => {
        t.on(Ki, (function(o) {
            const {backbone: i} = e
              , {startTime: r, endTime: a} = function(e, t) {
                const {video: n, embed: o} = t.config
                  , i = n.id
                  , r = n.duration
                  , a = o.chapters
                  , l = ( (e, t) => Bc(e, Ur, t))(e, i);
                let s, c;
                return l ? (({startTime: s, endTime: c} = zc(l, a)),
                Xc(t, l)) : (s = ( (e, t) => Bc(e, Hr, t))(e, i),
                c = ( (e, t) => Bc(e, "end", t))(e, i)),
                ({startTime: s, endTime: c} = jc(s, c, r)),
                {
                    startTime: s,
                    endTime: c
                }
            }(o, e);
            n({
                startTime: r,
                endTime: a
            }),
            null !== r && i.currentTime !== r && t.fire(dn, r, r / i.duration)
        }
        ))
    }
    ))
}
));
function qc(e) {
    const {video: t, embed: n} = e.config
      , o = e.progressController.canSeekForward;
    let i;
    if ((null == t || !t.live_event) && o) {
        let o = null
          , i = null;
        const a = ( (e, t) => Vc(e, Ur, t))(document.location.href, t.id);
        a ? (({startTime: o, endTime: i} = zc(a, n.chapters)),
        Xc(e, a)) : ({startTime: o, endTime: i} = function(e, t) {
            const n = document.location.href;
            let o = ( (e, t) => Vc(e, Hr, t))(n, e)
              , i = ( (e, t) => Vc(e, "end", t))(n, e);
            var r;
            return null !== o && function(e) {
                var t;
                -1 !== e.indexOf("at=") && null != (t = history) && t.replaceState && history.replaceState("", "", window.location.pathname + window.location.search)
            }(null == (r = document) || null == (r = r.location) ? void 0 : r.hash),
            ({startTime: o, endTime: i} = jc(o, i, t)),
            {
                startTime: o,
                endTime: i
            }
        }(t.id, t.duration)),
        r(o, i),
        null === o && null === i && function(e, t) {
            e && e.then || (e = Promise.resolve(e)),
            t && e.then(t)
        }(Kc(e), (function({startTime: e, endTime: t}) {
            r(e, t)
        }
        ))
    }
    function r(o, r) {
        null !== o && (e.startTime = fr(o, 0, t.duration)),
        null !== r && (e.endTime = r,
        i = function({player: e, startTime: t, endTime: n, loop: o=!1}) {
            let i = !0
              , r = !1;
            const {events: a} = e;
            (function() {
                const o = n - t
                  , i = {
                    duration: o,
                    endTime: n,
                    startTime: t
                }
                  , r = {
                    get currentFragment() {
                        return i
                    },
                    firstFragmentDuration: o,
                    checkForNewFragment: nl,
                    reset: nl,
                    hibernate: nl,
                    wake: nl,
                    getFragmentFromTime: () => i
                }
                  , a = function(e, t) {
                    return [1e3 * e, 1e3 * t]
                }(t, n);
                e.overrideFragmentsHandler(r, a)
            }
            )(),
            Gc(e),
            a.on(E.TIME_UPDATE, l),
            a.on(Fn, c),
            a.on(xo, d),
            a.on(E.SEEKED, u),
            a.once(L, (function() {
                i && e.bigPicture.sendEvent(Xl.PLAY_SEGMENT, {
                    start_time: t,
                    end_time: n
                })
            }
            ));
            return () => {
                i = !1,
                a.off(E.TIME_UPDATE, l),
                a.off(Fn, c),
                a.off(xo, d),
                a.off(E.SEEKED, u),
                e.restoreLastFragmentsHandler()
            }
            ;
            function l({currentTime: i}) {
                i >= n && (o ? s(t) : (e.backbone.pause(),
                a.fire(E.ENDED)))
            }
            function s(t) {
                r = !1,
                e.backbone.currentTime = t
            }
            function c() {
                e.backbone && (e.backbone.currentTime >= n || e.backbone.currentTime < t) && s(t)
            }
            function d(t) {
                t && (e.startTime = null,
                e.endTime = null)
            }
            function u() {
                i && r && e.bigPicture.sendEvent(Xl.SEEK_INSIDE_SEGMENT, {
                    start_time: t,
                    end_time: n
                }),
                r = !0
            }
        }({
            player: e,
            startTime: null != o ? o : 0,
            endTime: r,
            loop: !!n.loop
        }),
        e.ready().then(( () => {
            e.bigPicture.sendEvent(Xl.EMBED_SEGMENT, {
                start_time: o,
                end_time: r
            })
        }
        )).catch((e => {}
        )))
    }
    return {
        clearSegmentedPlayback: () => null == i ? void 0 : i()
    }
}
function zc(e, t) {
    const n = null == t ? void 0 : t.find((t => t.id === e));
    let o = {
        startTime: null,
        endTime: null
    };
    return n && (o = {
        startTime: n.timecode,
        endTime: null
    }),
    o
}
function jc(e, t, n) {
    let o = e
      , i = t;
    return o && (o = Math.max(o, 0)),
    i && (i < 0 && (i = Math.max(0, n + i)),
    i = Math.min(i, n),
    o ? o > i && (o = null,
    i = null) : o = 0),
    {
        startTime: o,
        endTime: i
    }
}
function Xc(e, t) {
    e.events.once(L, ( () => {
        e.bigPicture.sendEvent(Xl.CHAPTER_PLAYED, {
            chapter_id: t
        })
    }
    ))
}
function Zc(e) {
    const t = !Yc(e);
    function n(e) {
        if ("opacity" === e.propertyName) {
            const e = o();
            var t;
            e && (A(e).off("transitionend", n),
            null == e || null == (t = e.parentNode) || t.removeChild(e))
        }
    }
    function o() {
        return document.querySelector(".vp-placeholder")
    }
    return {
        hide: function() {
            if (t) {
                const e = o();
                e && (A(e).on("transitionend", n),
                e.classList.add("vp-placeholder-fadeout"))
            }
        }
    }
}
const Qc = "CAPTIONS_RESET"
  , Jc = "CAPTIONS_SET_FONT_SIZE"
  , ed = "CAPTIONS_SET_FONT_FAMILY"
  , td = "CAPTIONS_SET_FONT_OPACITY"
  , nd = "CAPTIONS_SET_COLOR"
  , od = "CAPTIONS_SET_BACKGROUND_OPACITY"
  , id = "CAPTIONS_SET_BACKGROUND_COLOR"
  , rd = "CAPTIONS_SET_WINDOW_OPACITY"
  , ad = "CAPTIONS_SET_WINDOW_COLOR"
  , ld = "CAPTIONS_SET_EDGE_STYLE"
  , sd = e => ({
    type: Jc,
    payload: e
})
  , cd = e => ({
    type: ed,
    payload: e
})
  , dd = e => ({
    type: td,
    payload: e
})
  , ud = e => ({
    type: nd,
    payload: e
})
  , _d = e => ({
    type: od,
    payload: e
})
  , pd = e => ({
    type: id,
    payload: e
})
  , md = e => ({
    type: rd,
    payload: e
})
  , vd = e => ({
    type: ad,
    payload: e
})
  , fd = e => ({
    type: ld,
    payload: e
})
  , hd = () => ({
    bgColor: {
        items: [{
            id: "white",
            label: "Branco"
        }, {
            id: "yellow",
            label: "Amarelo"
        }, {
            id: "green",
            label: "Verde"
        }, {
            id: "cyan",
            label: "Ciano"
        }, {
            id: "blue",
            label: "Azul"
        }, {
            id: "magenta",
            label: "Magenta"
        }, {
            id: "red",
            label: "Vermelho"
        }, {
            id: "black",
            label: "Preto"
        }],
        id: "bgColor",
        cookie: "bg_color",
        title: "Cor",
        dispatch: pd
    },
    color: {
        items: [{
            id: "#fff",
            label: "Branco"
        }, {
            id: "#ff0",
            label: "Amarelo"
        }, {
            id: "#0f0",
            label: "Verde"
        }, {
            id: "#0ff",
            label: "Ciano"
        }, {
            id: "#00f",
            label: "Azul"
        }, {
            id: "#f0f",
            label: "Magenta"
        }, {
            id: "#f00",
            label: "Vermelho"
        }, {
            id: "#000",
            label: "Preto"
        }],
        id: "color",
        cookie: "color",
        title: "Cor",
        dispatch: ud
    },
    fontSize: {
        items: [{
            id: "0.5",
            label: "50%"
        }, {
            id: "1",
            label: "100%"
        }, {
            id: "1.5",
            label: "150%"
        }, {
            id: "2",
            label: "200%"
        }],
        id: "fontSize",
        cookie: "font_size",
        title: "Tamanho",
        dispatch: sd
    },
    fontFamily: {
        items: [{
            id: "monospace_serif",
            value: '"Courier New", Courier, monospace',
            label: "Serifada com espaçamento uniforme"
        }, {
            id: "proportional_serif",
            value: "Georgia, Times, serif",
            label: "Serifa proporcional"
        }, {
            id: "monospace_sans_serif",
            value: 'Monaco, "Lucida Console", monospace',
            label: "Sem serifa com espaçamento uniforme"
        }, {
            id: "proportional_sans_serif",
            value: '"Helvetica Neue", Helvetica, Arial, sans-serif',
            label: "Sem serifa proporcional"
        }, {
            id: "casual",
            value: '"Comic Sans MS", sans-serif',
            label: "Casual"
        }, {
            id: "cursive",
            value: '"Apple Chancery", "Lucida Handwriting”, cursive',
            label: "Cursiva"
        }, {
            id: "small_capitals",
            value: '"Helvetica Neue", Helvetica, Arial, sans-serif',
            label: "Versalete"
        }],
        id: "fontFamily",
        cookie: "font_family",
        title: "Família",
        dispatch: cd
    },
    fontOpacity: {
        items: [{
            id: "25",
            label: "25%"
        }, {
            id: "50",
            label: "50%"
        }, {
            id: "75",
            label: "75%"
        }, {
            id: "100",
            label: "100%"
        }],
        id: "fontOpacity",
        cookie: "font_opacity",
        title: "Opacidade",
        dispatch: dd
    },
    edgeStyle: {
        items: [{
            id: "none",
            label: "Nenhum"
        }, {
            id: "shadow",
            label: "Sombra"
        }, {
            id: "raised",
            label: "Relevo"
        }, {
            id: "depressed",
            label: "Rebaixada"
        }, {
            id: "outline",
            label: "Contorno"
        }],
        id: "edgeStyle",
        cookie: "edge",
        title: "Estilo da borda",
        dispatch: fd
    },
    bgOpacity: {
        items: [{
            id: "0",
            label: "0%"
        }, {
            id: "25",
            label: "25%"
        }, {
            id: "50",
            label: "50%"
        }, {
            id: "75",
            label: "75%"
        }, {
            id: "100",
            label: "100%"
        }],
        id: "bgOpacity",
        cookie: "bg_opacity",
        title: "Opacidade",
        dispatch: _d
    },
    windowColor: {
        items: [{
            id: "#fff",
            label: "Branco"
        }, {
            id: "#ff0",
            label: "Amarelo"
        }, {
            id: "#0f0",
            label: "Verde"
        }, {
            id: "#0ff",
            label: "Ciano"
        }, {
            id: "#00f",
            label: "Azul"
        }, {
            id: "#f0f",
            label: "Magenta"
        }, {
            id: "#f00",
            label: "Vermelho"
        }, {
            id: "#000",
            label: "Preto"
        }],
        id: "windowColor",
        cookie: "window_color",
        title: "Cor",
        dispatch: vd
    },
    windowOpacity: {
        items: [{
            id: "0",
            label: "0%"
        }, {
            id: "25",
            label: "25%"
        }, {
            id: "50",
            label: "50%"
        }, {
            id: "75",
            label: "75%"
        }, {
            id: "100",
            label: "100%"
        }],
        id: "windowOpacity",
        cookie: "window_opacity",
        title: "Opacidade",
        dispatch: md
    }
})
  , Ed = {
    fontSize: 1,
    fontFamily: "proportional_sans_serif",
    fontOpacity: "100",
    color: "#fff",
    bgOpacity: "100",
    bgColor: "black",
    windowOpacity: "0",
    windowColor: "#000",
    edgeStyle: "none"
}
  , gd = ["quality", "volume", "captions", "transcript", "captions_color", "captions_font_family", "captions_font_size", "captions_font_opacity", "captions_bg_color", "captions_bg_opacity", "captions_edge", "captions_window_color", "captions_window_opacity", "audio_language", "audio_kind", "qoe_survey_vote", "languages_toast"];
let bd = null;
function Cd(e) {
    const t = hd()
      , n = 0 !== e.config.request.urls.proxy.indexOf(window.location.origin);
    let o = 0;
    function i(e) {
        let t = null;
        try {
            t = Ms("player")
        } catch (He) {}
        if (!t)
            return null;
        t = t.substring(1, t.length - 1);
        const n = {};
        t.split("&").forEach((function(e) {
            e = e.split("="),
            n[e[0]] = ks(decodeURIComponent(e[1] || ""))
        }
        ));
        const o = [].concat(e)
          , i = o.reduce((function(e, t) {
            if (t in n) {
                const o = parseFloat(n[t]);
                return e[t] = isNaN(o) || "quality" === t ? n[t] : o,
                e
            }
            return e[t] = null,
            e
        }
        ), {});
        return 1 === o.length ? i[e] : i
    }
    function r(t, n, o=!0) {
        e.doNotTrackEnabled || (n = ks(n),
        o && function(t, n) {
            if (bd) {
                const o = {
                    method: "set",
                    key: `sync_${t}`,
                    val: n,
                    session: e.config.request.session
                };
                return function(t) {
                    bd.then((n => {
                        const o = mr(e.config.request.urls.proxy);
                        return n.contentWindow.postMessage(t, o),
                        n
                    }
                    )).catch((t => {
                        wc.captureException(t, {
                            extra: {
                                proxyUrl: e.config.request.urls.proxy
                            }
                        })
                    }
                    ))
                }(o),
                void function(t) {
                    e.config.embed.on_site && window.postMessage(t, window.location.origin)
                }(o)
            }
            try {
                window.localStorage.setItem(`sync_${t}`, JSON.stringify(n))
            } catch (o) {}
        }(t, n),
        function(t, n) {
            gd.indexOf(t) >= 0 && (e.config.request.cookie[t] = n);
            const o = [];
            gd.indexOf(t) >= 0 && null !== n && o.push(`${t}=${n}`);
            const r = i(gd);
            for (let e in r)
                e in r && null !== r[e] && e !== t && o.push(`${e}=${r[e]}`);
            !function(e, t, n, {samesite: o, secure: i}={}) {
                var r = new Date;
                r.setFullYear(r.getFullYear() + 1),
                r = r.toGMTString();
                var a = `${e}=${t = ks(t)}`;
                a += `;expires=${r}`,
                a += ";path=/",
                a += `;domain=${n}`,
                i && (a += ";secure"),
                o && (a += `;samesite=${o}`);
                try {
                    return document.cookie = a,
                    !0
                } catch (He) {
                    return !1
                }
            }("player", `"${o.join("&")}"`, e.config.request.cookie_domain, {
                secure: !0,
                samesite: "none"
            })
        }(t, n))
    }
    function a(t, n) {
        const i = !0;
        switch (t) {
        case "sync_quality":
            e.events.fire(Gt, n, i);
            break;
        case "sync_volume":
            if (e.config.embed.settings.background)
                break;
            e.events.fire(Bt, n, i);
            break;
        case "sync_captions":
            if (null === n) {
                e.events.fire(Zt, i);
                break
            }
            e.events.fire(Xt, n, i);
            break;
        case "sync_login":
            !function(t) {
                o > 4 || (o++,
                t && !e.config.user.logged_in ? e.events.fire(ko) : !t && e.config.user.logged_in && e.events.fire(Vo))
            }(n);
            break;
        case "sync_active":
            null !== n && n !== e.config.request.session && e.config.embed.autopause && e.events.fire(Jo)
        }
    }
    return e.events.on(Nn, (function(e, t) {
        t || r("quality", e)
    }
    )),
    function() {
        const t = (t, n) => {
            e.config.request.cookie.volume = ks(t),
            n || r("volume", t, !1)
        }
        ;
        e.events.on(Pn, t),
        e.events.on(Rn, ( (e, n) => {
            e && t(0, n)
        }
        ))
    }(),
    e.events.on(Jn, (function(t, n) {
        if (t) {
            const o = `${t.language}.${t.kind}`;
            return e.config.request.cookie.captions = ks(o),
            void (n || r("captions", e.config.request.cookie.captions))
        }
        e.config.request.cookie.captions = null,
        n || r("captions", null)
    }
    )),
    e.events.on(Qt, (function(t, n) {
        const {dispatch: o, cookie: i} = t;
        e.store.dispatch(o(n)),
        r(`captions_${i}`, ks(n))
    }
    )),
    e.events.on(Jt, (function() {
        e.store.dispatch({
            type: Qc
        }),
        Object.keys(t).forEach((e => {
            const {cookie: n} = t[e];
            r(`captions_${n}`, null)
        }
        ))
    }
    )),
    e.events.on(Vi, (function(t, n) {
        if (t)
            return e.config.request.cookie.transcript = ks(t.language),
            void (n || r("transcript", e.config.request.cookie.transcript));
        e.config.request.cookie.transcript = null,
        n || r("transcript", null)
    }
    )),
    function() {
        const t = ["descriptions", "main-desc"];
        e.events.on(vn, (function(n, o) {
            e.config.request.cookie.audio_language = null != n && n.language ? ks(n.language) : null,
            e.config.request.cookie.audio_kind = t.includes(null == n ? void 0 : n.kind) ? ks(n.kind) : null,
            o || (r("audio_language", e.config.request.cookie.audio_language),
            r("audio_kind", e.config.request.cookie.audio_kind))
        }
        ))
    }(),
    e.events.on(Yi, (function() {
        const t = Date.now();
        e.config.request.cookie.qoe_survey_vote = t,
        r("qoe_survey_vote", t)
    }
    )),
    e.events.on($i, (function() {
        e.config.request.cookie.languages_toast = 1,
        r("languages_toast", 1)
    }
    )),
    e.events.on(Fn, (function() {
        e.config.embed.settings.background || (r("active", e.config.request.session),
        e.events.fire(Qo))
    }
    )),
    e.events.on([Hn, On], (function() {
        i("active") === e.config.request.session && r("active", null)
    }
    )),
    e.events.on(Mo, (function() {
        r("login", !0)
    }
    )),
    n && !bd && (bd = function(t) {
        return new Promise(( (n, o) => {
            document.createElement("a").href = e.config.request.urls.proxy;
            const i = document.createElement("iframe");
            i.src = t,
            i.setAttribute("title", "Vimeo LocalStorage Proxy"),
            i.setAttribute("aria-hidden", "true"),
            i.setAttribute("hidden", ""),
            i.onload = function(t) {
                const n = mr(e.config.request.urls.proxy);
                i.contentWindow.postMessage({
                    method: "ping"
                }, n)
            }
            ,
            i.onerror = function(e) {
                o(e)
            }
            ;
            const r = setTimeout(( () => {
                o()
            }
            ), 1e4);
            window.addEventListener("message", (function e(o) {
                0 !== t.indexOf(o.origin) || "ready" !== o.data && "ping" !== o.data || (window.removeEventListener("message", e, !1),
                clearTimeout(r),
                n(i))
            }
            ), !1),
            document.body.appendChild(i)
        }
        ))
    }(e.config.request.urls.proxy)),
    n ? window.addEventListener("message", (function(t) {
        const n = mr(e.config.request.urls.proxy);
        t.origin === n && "object" == typeof t.data && "key"in t.data && "newValue"in t.data ? a(t.data.key, t.data.newValue) : t.origin === window.location.origin && t.data.session !== e.config.request.session && a(t.data.key, t.data.val)
    }
    ), !1) : window.addEventListener("storage", (function(e) {
        var t;
        if (0 === (null == (t = e.key) ? void 0 : t.indexOf("sync_")) && e.oldValue !== e.newValue) {
            try {
                if (window.localStorage.getItem(e.key) !== e.newValue)
                    return
            } catch (n) {}
            try {
                a(e.key, JSON.parse(e.newValue))
            } catch (n) {
                wc.captureException(n, {
                    extra: {
                        key: e.key,
                        oldValue: e.oldValue,
                        newValue: e.newValue
                    }
                })
            }
        }
    }
    ), !1),
    {
        reset: function() {
            r("login", !!e.config.user.logged_in)
        }
    }
}
const Td = {
    id: "7742C69E",
    name: "prod"
}
  , yd = {
    id: "BA42D416",
    name: "prod"
}
  , Ld = {
    id: "78077C77",
    name: "prod"
}
  , Ad = "urn:x-cast:com.vimeo.cast.media"
  , Sd = {
    connected: Or(),
    disconnected: Or(),
    playing: Or(),
    paused: Or(),
    buffering: Or(),
    idle: Or(),
    ended: Or(),
    initialized: Or(),
    castStateChanged: Or(),
    sessionStateChanged: Or(),
    timeUpdated: Or(),
    mediaLoadedSuccess: Or(),
    mediaLoadedFailed: Or(),
    error: Or()
};
let Id = function() {
    function e({core: e}) {
        this._core = e,
        this._onControlSeek = this.onControlSeek.bind(this),
        this._onPlayerMutedChanged = this.onPlayerMutedChanged.bind(this),
        this._onPlayerVolumeChanged = this.onPlayerVolumeChanged.bind(this),
        this._onPlayOrPausePressed = this.onPlayOrPausePressed.bind(this),
        this._onConfigChanged = this.onConfigChanged.bind(this),
        this._onReset = this.onReset.bind(this),
        this._onPlayerStateChanged = this.onPlayerStateChanged.bind(this),
        this._onCurrentTimeChanged = this.onCurrentTimeChanged.bind(this),
        this._onIsConnectedChanged = this.onIsConnectedChanged.bind(this),
        this._onSessionStateChanged = this.onSessionStateChanged.bind(this),
        this._onCastStateChanged = this.onCastStateChanged.bind(this),
        this._onIsMediaLoadedChanged = this.onIsMediaLoadedChanged.bind(this),
        this._onCaptionsChanged = this.onCaptionsChanged.bind(this),
        this._onMessageReceived = this.onMessageReceived.bind(this),
        this._onReceiverMutedChanged = this.onReceiverMutedChanged.bind(this),
        this._onReceiverVolumeChanged = this.onReceiverVolumeChanged.bind(this),
        this._preventPlayerDefaultEvent = this.preventPlayerDefaultEvent.bind(this),
        this.endVideo = P(this._endVideo, 500),
        this._onOutroDisplayed = this.onOutroDisplayed.bind(this),
        this._onOutroHidden = this.onOutroHidden.bind(this),
        this.volumeLevel = null,
        this.mutedState = null
    }
    var t = e.prototype;
    return t.calculateStartTime = function(e=null) {
        let t = Number(e) || this._core.backbone.currentTime - 7;
        return t < 0 && (t = 0),
        this.isEndOfVideo && (t = 0),
        t
    }
    ,
    t.loadMedia = function({contentId: e, currentTime: t=null, duration: n=null, token: o=null, bypassToken: i=null, autoRequest: a=!1, autoCaption: l=!0, autoDisconnect: s=!0, tracks: c=[]}={}) {
        if (Pd.isLoadingMedia)
            return Promise.resolve(!1);
        const d = this._core.config;
        e = e || d.video.id;
        const _ = d.request
          , p = _.drm;
        let m;
        if (p) {
            const t = u(_, "files.dash.default_cdn");
            e = u(_, `files.dash.cdns.${t}.url`),
            m = u(p, "cdms.widevine.license_url"),
            c = (_.text_tracks || []).map((e => {
                const {pathname: t, search: n} = S(e.url);
                return r(r({}, e), {}, {
                    url: `https://player.vimeo.com${t}${n}`
                })
            }
            ))
        }
        const v = this.calculateStartTime(t);
        n = Number(n) || this.duration,
        o = o || d.user.vimeo_api_client_token,
        i = i || d.video.bypass_token,
        this.isEndOfVideo && (this._isEndOfVideo = !1);
        const f = {
            contentId: e,
            duration: n,
            autoRequest: a,
            tracks: c,
            currentTime: v,
            requestCustomData: {
                token: o,
                bypassToken: i,
                tokenType: "jwt"
            }
        };
        return this._core.config.request.ott_chromecast_token && (f.requestCustomData.ottChromecastToken = this._core.config.request.ott_chromecast_token),
        this._core.config.ottCastOptions && (f.ottCastOptions = this._core.config.ottCastOptions),
        (m ? this._getLicenseUrl(m).then((e => r(r({}, f), {}, {
            mediaCustomData: {
                widevineLicenseServerURL: e
            }
        }))) : Promise.resolve(f)).then((e => Pd.loadMedia(e))).then(( () => (Pd.fire(Sd.mediaLoadedSuccess),
        this.addRemotePlayerListenersOnPlaying(),
        this._core.events.fire(L),
        this._core.events.fire(nn),
        this._isOutroRendered = !1,
        l && this.onCaptionsChanged(this._core.backbone.enabledTextTrack),
        this._core.backbone.paused || this._core.backbone.pause(),
        !0))).catch((e => (Pd.fire(Sd.mediaLoadedFailed, e),
        s && this.endCurrentSession(),
        Promise.reject(e))))
    }
    ,
    t._getLicenseUrl = function(e) {
        return new Promise(( (t, n) => {
            const o = new XMLHttpRequest;
            o.open("GET", e),
            o.onload = () => {
                const e = e => new Error(`Error retrieving License Acquisition URL (LA_URL): ${e}`);
                if (o.status >= 200 && o.status < 300)
                    try {
                        t(o.response)
                    } catch (He) {
                        n(e(He))
                    }
                else
                    n(e(o.status))
            }
            ,
            o.onerror = n,
            o.send()
        }
        ))
    }
    ,
    t.init = function() {
        this.removeInitListeners(),
        this.addInitListeners()
    }
    ,
    t.addInitListeners = function() {
        this.addSessionStateListener(),
        this.addCastStateListener(),
        this.addIsConnectedListener()
    }
    ,
    t.endCurrentSession = function(e=!0) {
        Pd.castContext && Pd.castContext.endCurrentSession(e)
    }
    ,
    t.syncBackbone = function() {
        !this.isOutroRendered && this._core.backbone.paused && (this._core.backbone.currentTime = this.lastCurrentTime,
        this.syncTime())
    }
    ,
    t.stopBackbone = function() {
        this._core.events.fire(Ht)
    }
    ,
    t.storeBackboneData = function() {
        this.lastCurrentTime = this._core.backbone.currentTime
    }
    ,
    t.applyBackboneData = function() {
        this.lastCurrentTime && (this._core.backbone.currentTime = this.lastCurrentTime)
    }
    ,
    t.enableUI = function() {
        this._core.events.fire(gn),
        this._core.element.classList.add("is-casting")
    }
    ,
    t.disableUI = function() {
        this.isOutroRendered || (this._core.events.fire(bn),
        this._core.backbone.element.classList.remove("invisible")),
        this._core.element.classList.remove("is-casting")
    }
    ,
    t.syncTime = function() {
        const e = this.lastCurrentTime / this.duration;
        Pd.fire(Sd.timeUpdated, {
            currentTime: this.lastCurrentTime,
            duration: this.duration,
            percent: e
        }),
        e > 0 && this._core.events.fire(E.TIME_UPDATE, {
            currentTime: this.lastCurrentTime,
            duration: this.duration,
            timeProgress: e
        })
    }
    ,
    t._endVideo = function() {
        return this._isEndOfVideo = !0,
        this._core.events.fire(On),
        this.removeRemotePlayerListenersOnPlaying(),
        this.isLooped ? this.loadMedia().catch(( () => {
            this.showOutro()
        }
        )) : this.showOutro(),
        Pd.fire(Sd.ended),
        !0
    }
    ,
    t.showOutro = function() {
        this.isOutroRendered || (this._isOutroRendered = !0,
        this._core.events.fire(tn))
    }
    ,
    t.dispose = function() {
        this.endCurrentSession(),
        this.removeAllRemoteListeners()
    }
    ,
    t.onIsMediaLoadedChanged = function(e) {
        !1 === e.value ? this.isTimeEnded && this.endVideo() : this._core.backbone.paused || this._core.backbone.pause()
    }
    ,
    t.onPlayerStateChanged = function(e) {
        switch (null === e.value && this.isTimeEnded && this.endVideo(),
        e.value) {
        case Pd.PlayerState.PLAYING:
            Pd.fire(Sd.playing);
            break;
        case Pd.PlayerState.PAUSED:
            Pd.fire(Sd.paused);
            break;
        case Pd.PlayerState.BUFFERING:
            Pd.fire(Sd.buffering);
            break;
        case Pd.PlayerState.IDLE:
        default:
            Pd.fire(Sd.idle)
        }
    }
    ,
    t.onReceiverVolumeChanged = function(e) {
        null === this.volumeLevel && (this.volumeLevel = Pd.remotePlayer ? Pd.remotePlayer.volumeLevel : 1),
        e.value !== this.volumeLevel && (this.volumeLevel = e.value,
        this._core.events.fire(Bt, e.value, !1, !1))
    }
    ,
    t.onReceiverMutedChanged = function(e) {
        null === this.mutedState && (this.mutedState = !!Pd.remotePlayer && Pd.remotePlayer.isMuted),
        this._core.events.fire(xt, e.value, !0)
    }
    ,
    t.onPlayerMutedChanged = function(e) {
        Pd.remotePlayer && Pd.remotePlayerController && Pd.remotePlayer.isMuted !== e && Pd.remotePlayerController.muteOrUnmute()
    }
    ,
    t.onPlayerVolumeChanged = function(e) {
        this._core.backbone.muted || Pd.remotePlayer && Pd.remotePlayerController && I(Pd.remotePlayer.volumeLevel) !== I(e) && (Pd.remotePlayer.volumeLevel = e,
        Pd.remotePlayerController.setVolumeLevel())
    }
    ,
    t.onCurrentTimeChanged = function(e) {
        this.isMediaLoaded && (this.lastCurrentTime = e.value),
        this.syncTime(),
        this.isTimeEnded && this.endVideo()
    }
    ,
    t.onCaptionsChanged = function(e) {
        const t = Pd.currentSession;
        t && t.sendMessage(Ad, {
            action: "setActiveByLanguage",
            value: null == e ? void 0 : e.language
        })
    }
    ,
    t.onSessionStateChanged = function(e) {
        switch (e.sessionState) {
        case Pd.SessionState.SESSION_STARTING:
            this.addPreventLocalPlayerEvents();
            break;
        case Pd.SessionState.SESSION_RESUMED:
        case Pd.SessionState.SESSION_STARTED:
            this.loadMedia();
            break;
        case Pd.SessionState.SESSION_ENDING:
        case Pd.SessionState.SESSION_ENDED:
            break;
        case Pd.SessionState.SESSION_START_FAILED:
            this.removePreventLocalPlayerEvents()
        }
        Pd.fire(Sd.sessionStateChanged, e.sessionState)
    }
    ,
    t.onCastStateChanged = function(e) {
        Pd.fire(Sd.castStateChanged)
    }
    ,
    t.onIsConnectedChanged = function(e) {
        e.value ? this.onConnected() : this.onDisconnected()
    }
    ,
    t.onConnected = function() {
        this.removePreventLocalPlayerEvents(),
        this.storeBackboneData(),
        this.stopBackbone(),
        this.applyBackboneData(),
        this.addLocalPlayerListeners(),
        this.addRemotePlayerListenersOnIdle(),
        this.addMessageListener(),
        this.enableUI(),
        Pd.fire(Sd.connected, Pd.currentSessionObj)
    }
    ,
    t.onDisconnected = function() {
        this.syncBackbone(),
        this.removeRemotePlayerListeners(),
        this.removeLocalPlayerListeners(),
        this.removeMessageListener(),
        this.disableUI(),
        Pd.fire(Sd.disconnected)
    }
    ,
    t.onConfigChanged = function() {
        this.loadMedia()
    }
    ,
    t.onReset = function() {
        this.loadMedia()
    }
    ,
    t.onPlayOrPausePressed = function() {
        this.isEndOfVideo ? this.loadMedia() : this.isPlayingOrPaused && Pd.remotePlayerController.playOrPause(),
        this._core.events.halt()
    }
    ,
    t.onControlSeek = function(e) {
        e = this._core.progressController.getAllowedSeekTime(e),
        this.currentTime = e,
        this._core.events.halt()
    }
    ,
    t.addSessionStateListener = function() {
        Pd.castContext && Pd.castContext.addEventListener(Pd.CastContextEventType.SESSION_STATE_CHANGED, this._onSessionStateChanged)
    }
    ,
    t.addCastStateListener = function() {
        Pd.castContext && Pd.castContext.addEventListener(Pd.CastContextEventType.CAST_STATE_CHANGED, this._onCastStateChanged)
    }
    ,
    t.addMessageListener = function() {
        const e = Pd.currentSession;
        e && e.addMessageListener(Ad, this._onMessageReceived)
    }
    ,
    t.onMessageReceived = function(e, t) {
        "MEDIA_FINISHED" === (t = JSON.parse(t)).type && ("END_OF_STREAM" === t.endedReason ? this.endVideo() : "ERROR" === t.endedReason && (this.endCurrentSession(),
        Pd.fire(Sd.error, new Error("Chromecast encountered an error and media finished."))))
    }
    ,
    t.onOutroDisplayed = function() {
        this._isOutroRendered = !0
    }
    ,
    t.onOutroHidden = function() {
        this._isOutroRendered = !1
    }
    ,
    t.addIsConnectedListener = function() {
        Pd.remotePlayerController && Pd.remotePlayerController.addEventListener(Pd.RemotePlayerEventType.IS_CONNECTED_CHANGED, this._onIsConnectedChanged)
    }
    ,
    t.addPreventLocalPlayerEvents = function() {
        this._core.events.prependOn([Fn, Hn, qn, zn, b.BUFFER_STARTED, b.BUFFER_ENDED, Vt, Rn, Pn, Jn, xo, Ht], this._preventPlayerDefaultEvent)
    }
    ,
    t.addRemotePlayerListenersOnIdle = function() {
        this.removeRemotePlayerListenersOnIdle(),
        this.addIsMediaLoadedChangedListener(),
        this.addVolumeLevelChangedListener()
    }
    ,
    t.addLocalPlayerListeners = function() {
        this._core.events.prependOn(Fn, this._onPlayOrPausePressed),
        this._core.events.prependOn(Hn, this._onPlayOrPausePressed),
        this._core.events.prependOn(qn, this._preventPlayerDefaultEvent),
        this._core.events.prependOn(zn, this._preventPlayerDefaultEvent),
        this._core.events.prependOn(b.BUFFER_STARTED, this._preventPlayerDefaultEvent),
        this._core.events.prependOn(b.BUFFER_ENDED, this._preventPlayerDefaultEvent),
        this._core.events.prependOn(Vt, this._onControlSeek),
        this._core.events.prependOn(Rn, this._onPlayerMutedChanged),
        this._core.events.prependOn(Pn, this._onPlayerVolumeChanged),
        this._core.events.on(Jn, this._onCaptionsChanged),
        this._core.events.on(xo, this._onConfigChanged),
        this._core.events.on(Ht, this._onReset),
        this._core.events.on(jo, this._onOutroDisplayed),
        this._core.events.on(Xo, this._onOutroHidden)
    }
    ,
    t.preventPlayerDefaultEvent = function() {
        this._core.events.halt()
    }
    ,
    t.addCurrentTimeChangedListener = function() {
        Pd.remotePlayerController && Pd.remotePlayerController.addEventListener(Pd.RemotePlayerEventType.CURRENT_TIME_CHANGED, this._onCurrentTimeChanged)
    }
    ,
    t.addIsMediaLoadedChangedListener = function() {
        Pd.remotePlayerController && Pd.remotePlayerController.addEventListener(Pd.RemotePlayerEventType.IS_MEDIA_LOADED_CHANGED, this._onIsMediaLoadedChanged)
    }
    ,
    t.addPlayerStateChangedListener = function() {
        Pd.remotePlayerController && Pd.remotePlayerController.addEventListener(Pd.RemotePlayerEventType.PLAYER_STATE_CHANGED, this._onPlayerStateChanged)
    }
    ,
    t.addVolumeLevelChangedListener = function() {
        Pd.remotePlayerController && (Pd.remotePlayerController.addEventListener(Pd.RemotePlayerEventType.VOLUME_LEVEL_CHANGED, this._onReceiverVolumeChanged),
        Pd.remotePlayerController.addEventListener(Pd.RemotePlayerEventType.IS_MUTED_CHANGED, this._onReceiverMutedChanged))
    }
    ,
    t.addRemotePlayerListenersOnPlaying = function() {
        this.removeRemotePlayerListenersOnPlaying(),
        this.addCurrentTimeChangedListener(),
        this.addPlayerStateChangedListener()
    }
    ,
    t.removeRemotePlayerListenersOnIdle = function() {
        this.removeIsMediaLoadedChangedListener(),
        this.removeVolumeLevelChangedListener()
    }
    ,
    t.removeInitListeners = function() {
        Pd.castContext && (Pd.castContext.removeEventListener(Pd.CastContextEventType.SESSION_STATE_CHANGED, this._onSessionStateChanged),
        Pd.castContext.removeEventListener(Pd.CastContextEventType.CAST_STATE_CHANGED, this._onCastStateChanged)),
        Pd.remotePlayerController && Pd.remotePlayerController.removeEventListener(Pd.RemotePlayerEventType.IS_CONNECTED_CHANGED, this._onIsConnectedChanged)
    }
    ,
    t.removeRemotePlayerListenersOnPlaying = function() {
        this.removeCurrentTimeChangedListener(),
        this.removePlayerStateChangedListener()
    }
    ,
    t.removeMessageListener = function() {
        const e = Pd.currentSession;
        e && e.removeMessageListener(Ad, this._onMessageReceived)
    }
    ,
    t.removeCurrentTimeChangedListener = function() {
        Pd.remotePlayerController && Pd.remotePlayerController.removeEventListener(Pd.RemotePlayerEventType.CURRENT_TIME_CHANGED, this._onCurrentTimeChanged)
    }
    ,
    t.removeIsMediaLoadedChangedListener = function() {
        Pd.remotePlayerController && Pd.remotePlayerController.removeEventListener(Pd.RemotePlayerEventType.IS_MEDIA_LOADED_CHANGED, this._onIsMediaLoadedChanged)
    }
    ,
    t.removePlayerStateChangedListener = function() {
        Pd.remotePlayerController && Pd.remotePlayerController.removeEventListener(Pd.RemotePlayerEventType.PLAYER_STATE_CHANGED, this._onPlayerStateChanged)
    }
    ,
    t.removeVolumeLevelChangedListener = function() {
        Pd.remotePlayerController && (Pd.remotePlayerController.removeEventListener(Pd.RemotePlayerEventType.VOLUME_LEVEL_CHANGED, this._onReceiverVolumeChanged),
        Pd.remotePlayerController.removeEventListener(Pd.RemotePlayerEventType.IS_MUTED_CHANGED, this._onReceiverMutedChanged))
    }
    ,
    t.removePreventLocalPlayerEvents = function() {
        this._core.events.off([Fn, Hn, qn, zn, b.BUFFER_STARTED, b.BUFFER_ENDED, Vt, Rn, Pn, Jn, xo, Ht], this._preventPlayerDefaultEvent)
    }
    ,
    t.removeLocalPlayerListeners = function() {
        this._core.events.off(Fn, this._onPlayOrPausePressed),
        this._core.events.off(Hn, this._onPlayOrPausePressed),
        this._core.events.off(qn, this._preventPlayerDefaultEvent),
        this._core.events.off(zn, this._preventPlayerDefaultEvent),
        this._core.events.off(b.BUFFER_STARTED, this._preventPlayerDefaultEvent),
        this._core.events.off(b.BUFFER_ENDED, this._preventPlayerDefaultEvent),
        this._core.events.off(Vt, this._onControlSeek),
        this._core.events.off(Rn, this._onPlayerMutedChanged),
        this._core.events.off(Pn, this._onPlayerVolumeChanged),
        this._core.events.off(Jn, this._onCaptionsChanged),
        this._core.events.off(xo, this._onConfigChanged),
        this._core.events.off(Ht, this._onReset)
    }
    ,
    t.removeRemotePlayerListeners = function() {
        this.removeRemotePlayerListenersOnPlaying(),
        this.removeRemotePlayerListenersOnIdle()
    }
    ,
    t.removeAllRemoteListeners = function() {
        this.removeRemotePlayerListeners(),
        this.removeInitListeners()
    }
    ,
    O(e, [{
        key: "currentTime",
        get: function() {
            return this.lastCurrentTime || 0
        },
        set: function(e) {
            Pd.remotePlayer && Pd.remotePlayerController && (e = this._core.progressController.getAllowedSeekTime(e),
            Pd.remotePlayer.currentTime = e,
            Pd.remotePlayerController.seek(),
            this.lastCurrentTime = e)
        }
    }, {
        key: "isTimeEnded",
        get: function() {
            return this.lastCurrentTime + .5 >= this.duration
        }
    }, {
        key: "isOutroRendered",
        get: function() {
            return this._isOutroRendered || !1
        }
    }, {
        key: "isLooped",
        get: function() {
            return this._core.config.embed.loop
        }
    }, {
        key: "isEndOfVideo",
        get: function() {
            return this._isEndOfVideo || !1
        }
    }, {
        key: "duration",
        get: function() {
            return this._core.config.video.duration
        }
    }, {
        key: "isPlayingOrPaused",
        get: function() {
            return Pd.remotePlayer ? Pd.remotePlayer.playerState === Pd.PlayerState.PLAYING || Pd.remotePlayer.playerState === Pd.PlayerState.PAUSED : null
        }
    }, {
        key: "isIdle",
        get: function() {
            return Pd.remotePlayer ? null === Pd.remotePlayer.playerState || Pd.remotePlayer.playerState === Pd.PlayerState.IDLE : null
        }
    }, {
        key: "isMediaLoaded",
        get: function() {
            return !!Pd.remotePlayer && Pd.remotePlayer.isMediaLoaded
        }
    }])
}()
  , Od = function(e) {
    function t() {
        return e.apply(this, arguments) || this
    }
    N(t, e);
    var n = t.prototype;
    return n.init = function({appId: t, chromecastPlayer: n=null}={}) {
        var o, i;
        return t || (t = null != n && null != (o = n._core) && null != (o = o.config.request.flags) && o.ott ? null != n && null != (i = n._core) && i.config.ottCastOptions ? n._core.config.ottCastOptions.appId ? n._core.config.ottCastOptions.appId : yd.id : Ld.id : Td.id),
        this.chromecastPlayer = n,
        this.setup().then((n => (n && (e.prototype.init.call(this, {
            receiverApplicationId: t,
            autoJoinPolicy: this.AutoJoinPolicy.PAGE_SCOPED
        }),
        this.chromecastPlayer && this.chromecastPlayer.init(),
        this.fire(Sd.initialized)),
        n))).catch((e => (this.fire(Sd.error, e),
        Promise.reject(e))))
    }
    ,
    n.dispose = function() {
        this.chromecastPlayer = null
    }
    ,
    O(t, [{
        key: "chromecastPlayer",
        get: function() {
            return this._chromecastPlayer
        },
        set: function(e) {
            if (e && !(e instanceof Id))
                throw new SyntaxError("An invalid ChromecastPlayer was specified");
            this.chromecastPlayer && this.chromecastPlayer.dispose(),
            this._chromecastPlayer = e
        }
    }])
}(D);
const Pd = R.extend(new Od)
  , Rd = "LIVE_UPDATE";
function Nd(e, t) {
    return Object.keys(t).reduce(( (n, o) => (t[o] && "object" == typeof t[o] ? n[e(o)] = Nd(e, t[o]) : n[e(o)] = t[o],
    n)), {})
}
function Dd(e) {
    return e.replace(/(_\w)/g, (e => e[1].toUpperCase()))
}
function wd(e) {
    return Nd(Dd, e)
}
const kd = "CONFIG_LOAD"
  , Md = e => ({
    type: kd,
    payload: r({}, wd(e))
});
function Vd(e={}, {type: t, payload: n}) {
    switch (t) {
    case kd:
        return n.video.liveEvent ? r(r({}, e), n.video.liveEvent) : null;
    case Rd:
        return r(r({}, e), n);
    case "LIVE_SET_START_TIME":
        return r(r({}, e), {}, {
            ingest: r(r({}, e.ingest), {}, {
                startTime: n
            })
        });
    case "LIVE_SETTINGS_UPDATE":
        return r(r({}, e), {}, {
            settings: r(r({}, e.settings), n)
        });
    default:
        return e
    }
}
const Bd = e => {
    var t;
    return !(null == (t = e.liveEvent) || !t.status)
}
  , xd = e => {
    var t;
    return null == (t = e.liveEvent) ? void 0 : t.status
}
  , Ud = e => {
    var t;
    return (null == (t = e.liveEvent) ? void 0 : t.status) === Nr
}
  , Hd = e => {
    var t;
    return Bd(e) && "ended" === (null == (t = e.liveEvent) ? void 0 : t.status)
}
  , Fd = e => {
    var t;
    return (null == (t = e.liveEvent) || null == (t = t.archive) ? void 0 : t.status) === Rr
}
;
var Gd = Object.freeze({
    __proto__: null,
    default: Vd,
    liveExists: Bd,
    liveStatus: xd,
    liveStartTime: e => {
        var t;
        return (null == (t = e.liveEvent) || null == (t = t.ingest) ? void 0 : t.startTime) || null
    }
    ,
    isLiveStarted: Ud,
    liveInProgress: Hd,
    isLiveArchived: Fd
});
const Wd = "interactive";
let Yd = function(e) {
    return e.NONE = "none",
    e.METADATA = "metadata",
    e.METADATA_ON_HOVER = "metadata_on_hover",
    e.AUTO = "auto",
    e.AUTO_ON_HOVER = "auto_on_hover",
    e
}({});
const $d = Yd.METADATA_ON_HOVER;
let Kd = function(e) {
    return e.PQ = "PQ",
    e.DV5 = "DV5",
    e.DV81 = "DV81",
    e.DV82 = "DV82",
    e.DV84 = "DV84",
    e.HDR10 = "HDR10",
    e.HDR10_PLUS = "HDR10_PLUS",
    e.HLG = "HLG",
    e
}({})
  , qd = function(e) {
    return e.KOLLECTIVE = "kollective",
    e.HIVE = "hive",
    e
}({});
const zd = e => e.playback.supportsTextTracks && e.captions.textTracks.length > 0 && e.appearance.isDisplayContextBackbone && !e.displayList.ad;
function jd(e, t) {
    const n = e.request.text_tracks
      , o = null == n ? void 0 : n.find((e => e.enabled));
    if (o)
        return o.id;
    const i = e.embed.texttrack;
    if (i && t.hasTextTrack(i))
        return i;
    const r = e.request.cookie.captions;
    return r && "null" !== r && t.hasTextTrack(r) ? r : null
}
function Xd() {}
function Zd(e, t, o) {
    const r = function(e) {
        return function() {
            for (var t = [], n = 0; n < arguments.length; n++)
                t[n] = arguments[n];
            try {
                return Promise.resolve(e.apply(this, t))
            } catch (He) {
                return Promise.reject(He)
            }
        }
    }((function() {
        return function(t, n) {
            var o = function() {
                var t;
                if (Jr.includes(null == e || null == (t = e.config) || null == (t = t.user) ? void 0 : t.id))
                    return function(e) {
                        if (!void 0)
                            return e && e.then ? e.then(Xd) : Promise.resolve()
                    }(ee(2e3))
            }();
            return o && o.then ? o.then(n) : n()
        }(0, (function() {
            e.refreshAssetUrls()
        }
        ))
    }
    ))
      , a = e.events;
    let l = e.backbone;
    const s = hd()
      , c = !e.config.embed.playsinline && (i.mobileAndroid || i.iOS && !i.iPad)
      , d = (i.iOS >= 8 || xr) && !i.iPad;
    let u = !1
      , _ = !1
      , p = !1
      , m = !1
      , v = null
      , f = !1
      , h = null
      , g = !1
      , C = !1
      , T = !1
      , y = !1
      , A = !1;
    function S(e) {
        l.element.classList.remove("invisible"),
        I()
    }
    function I() {
        let e = l.play();
        return A && (e = e.catch(O)),
        e.catch(R).then(N)
    }
    function O(e) {
        if (P(e))
            return a.fire(xt, !0, !0),
            l.play();
        throw e
    }
    function P(e) {
        return e && ("NotAllowedError" === e.name || "AbortError" === e.name)
    }
    function R(e) {
        return a.fire(yn, e),
        new Promise(( () => {}
        ))
    }
    function N() {
        A = !1,
        a.fire(Ln)
    }
    function D(e) {
        try {
            l.currentTime = e
        } catch (t) {}
    }
    function te(e=!1) {
        (!m || e) && !f && u && l.paused && I()
    }
    function ne() {
        var t;
        const n = (null == (t = e.config.request.flags) ? void 0 : t.preload_video) || $d;
        let o = n
          , r = ""
          , s = "";
        n === Yd.AUTO_ON_HOVER && (r = Yd.AUTO),
        n === Yd.METADATA_ON_HOVER && (r = Yd.METADATA),
        n === Yd.AUTO && (s = Yd.AUTO);
        const c = i.isGoogleBot || i.isCrawler || "none" === n;
        function d(t) {
            e.config.request && l.preload === Yd.NONE && t && !c && !p && e.verifyConfig().then(( () => (l.preload = t,
            !0))).catch((e => {}
            ))
        }
        (r || s || c) && (o = Yd.NONE),
        l.preload = o,
        a.on(Oo, (function() {
            r && d(r)
        }
        )),
        a.on(b.LOAD_SEGMENT_FAILED, (function(e) {
            wc.captureException(e)
        }
        )),
        e.inView().then(( () => {
            s && d(s)
        }
        ))
    }
    function oe() {
        y = !1;
        const t = l.video;
        function n() {
            const t = jd(e.config, l);
            if (t && l.hasTextTrack(t)) {
                const e = !0;
                a.fire(Xt, t, e)
            }
        }
        function o() {
            Object.keys(s).forEach((t => {
                var n;
                const {dispatch: o, items: i} = s[t]
                  , r = null == (n = e.config.request.cookie.captions_styles) ? void 0 : n[t]
                  , a = i.some((e => e.id === r));
                e.store.dispatch(o(a ? r : Ed[t]))
            }
            ))
        }
        l.loadVideo(e.config),
        t || (a.on(b.TEXT_TRACKS_AVAILABLE, ( () => {
            n(),
            o()
        }
        )),
        n(),
        o())
    }
    function ie(e, t, n, o) {
        if (_) {
            const i = new XMLHttpRequest;
            i.open("DELETE", `${e}/plays/${t}/${n}?token=${o}`, !1),
            i.send(),
            _ = !1
        }
    }
    function re() {
        e.startTime > 0 && a.fire(dn, e.startTime, e.startTime / l.duration)
    }
    function ae() {
        if (e.config.embed.autoplay) {
            var n, o;
            if (t.get(Bd) && !t.get(Ud))
                return;
            if (t.get(Bd) && !ws(null == (n = e.config.video) ? void 0 : n.live_event))
                return void setTimeout((function() {
                    a.fire(qi),
                    a.fire(Fn, {
                        fromUserGesture: !1
                    })
                }
                ), Ds(null == (o = e.config.video) ? void 0 : o.live_event));
            a.fire(Fn, {
                fromUserGesture: !1
            })
        }
    }
    l.element.classList.add("invisible"),
    d && l.element.classList.add("hide-webkit-controls"),
    e.config.video.live_event && o.classList.add("live-background"),
    e.config.embed.transparent && o.classList.add("transparent"),
    t.watch(xd, (function(e) {
        e === Nr && setTimeout(( () => {
            oe(),
            l.element.classList.remove("invisible"),
            a.fire(qi),
            a.fire(Fn, {
                fromUserGesture: !1
            })
        }
        ), Qr)
    }
    )),
    t.watch(Fd, r),
    t.watch("ui.video.scaleFactor", (e => {
        l.element.classList.toggle("vp-telecine-cover", e > 1)
    }
    )),
    function t() {
        a.once(ti, t),
        l = e.backbone,
        Lr(l.on, a.fire, [w, k, M, L, V, B, x, U, H, F, G, W, Y.ACTIVATED, Y.AVAILABLE, Y.DEACTIVATED, Y.UNAVAILABLE, $.ARCHIVE_DONE, $.EVENT_ACTIVE, $.EVENT_ENDED, $.EVENT_STARTED, $.STREAM_OFFLINE, $.STREAM_ONLINE, $.BUFFER_GAP_JUMP, $.BUFFER_GAP_JUMP_PREVENT, $.STALL_JUMP, $.SETTINGS_UPDATED, $.LOW_LATENCY_FALLBACK, $.LIVE_STATS_SUCCESS, $.LIVE_STATS_FAILURE, $.LATENCY_UPDATED, K.MEDIASESSION_PAUSE, K.MEDIASESSION_PLAY, K.MEDIASESSION_SEEK_BACKWARD, K.MEDIASESSION_SEEK_FORWARD, K.MEDIASESSION_SEEK_TO, b.AV_DURATION_MISMATCH, b.BANDWIDTH, b.BUFFER_ENDED, b.BUFFER_OCCUPANCY, b.BUFFER_STARTED, b.CHAPTER_CUES_UPDATED, b.CUE_POINT, b.NO_SUPPORTED_CDM, b.CURRENT_FILE_CHANGE, b.DOWNLOAD_END, b.DOWNLOAD_TIMEOUT, b.DRM_AUTH_SUCCESS, b.DRM_CDM_CHANGE, b.DRM_KEY_SWITCH, b.DROPPED_FRAMES, b.MANIFEST_LOADED, b.MANIFEST_TIMEOUT, b.QUOTA_EXCEEDED_ERROR, b.SCANNER_CHANGE, b.STREAM_BUFFER_START, b.STREAM_CHANGE, b.STREAM_CHANGE_START, b.STREAM_TARGET_CHANGE, b.AVAILABLE_STREAMS_CHANGED, b.MEDIA_CAPABILITY_STREAMS_UNSUPPORTED, b.TEXT_TRACKS_AVAILABLE, b.DROPPED_FRAME_PERCENT_EXCEEDED, b.LOAD_SEGMENT_FAILED, b.AUDIO_TRACK_CHANGED, b.SEGMENT_CUES_LOADED, b.HLS_JS_ERROR, q.CAMERA_CHANGE, q.CAMERA_UPDATE, q.MOTION_END, q.MOTION_START, q.SPATIAL_UNSUPPORTED, q.WEBVR_ENTER, q.WEBVR_EXIT, q.WEBVR_HARDWARE_AVAILABLE, E.DURATION_CHANGE, E.ENDED, E.ERROR, E.LOAD_START, E.LOADED_DATA, E.LOADED_METADATA, E.PAUSE, E.PLAY, E.PLAYING, E.PROGRESS, E.RATE_CHANGE, E.RESIZE, E.SEEKED, E.SEEKING, E.STALLED, E.TIME_UPDATE, E.VOLUME_CHANGE, E.WAITING, E.ENTER_PICTURE_IN_PICTURE, E.LEAVE_PICTURE_IN_PICTURE, E.WEBKIT_BEGIN_FULLSCREEN, E.WEBKIT_END_FULLSCREEN])
    }(),
    Lr(Pd.on, a.fire, [Sd.connected, Sd.disconnected]),
    ne(),
    a.on(E.LOADED_METADATA, (function(t) {
        e.config.video.duration = l.duration,
        e.config.video.video_width = l.videoWidth,
        e.config.video.video_height = l.videoHeight
    }
    )),
    a.on(E.DURATION_CHANGE, (function(t) {
        e.config.video.duration = l.duration
    }
    )),
    a.on(b.SCANNER_CHANGE, ( () => {
        ne(),
        setTimeout(( () => {
            a.fire(z.settingVolume ? Kt : $t),
            a.fire(z.textTracks ? zt : qt)
        }
        ), 0),
        wc.captureBreadcrumb(`Scanner changed to ${l.currentScannerName}`, {}, "video")
    }
    )),
    a.on([$.EVENT_ACTIVE, $.EVENT_STARTED, $.EVENT_ENDED, $.ARCHIVE_DONE], (n => {
        Object.assign(e.config.video.live_event, n),
        t.dispatch((e => ({
            type: Rd,
            payload: e
        }))(n))
    }
    )),
    a.on(Fn, (function(t) {
        i.isGoogleBot || e.progressController.canPlayNow && (e.displayContext !== e.backbone ? e.displayContext.play() : function(t={
            fromUserGesture: !0
        }) {
            var n;
            if (("disable" === e.config.video.privacy || !e.config.video.spatial || i.spatialPlayback || y) && l.element.classList.remove("invisible"),
            v && v.final)
                return a.fire(Tn, null == (n = v) ? void 0 : n.type, v),
                void a.fire(gn);
            if (u = !0,
            f)
                a.fire(gn);
            else {
                if (l.off(E.PLAY, S),
                c && (g = !0,
                a.fire(jt)),
                t.fromUserGesture || (A = !0),
                !p)
                    return !e.config.video.spatial || i.spatialPlayback || y ? void I().catch(console.error) : (y = !0,
                    a.fire(Ut, "spatial-redirect", "browser-support"),
                    void a.once(E.PLAY, S));
                p && te()
            }
        }(t))
    }
    )).on(Hn, ( () => {
        u = !1,
        e.displayContext.pause()
    }
    )).on(Jo, (function() {
        (window.location.search.indexOf("autopause=0") < 0 && !l.paused && !e.config.embed.settings.background || u) && (u = !1,
        a.fire(Hn))
    }
    )),
    a.on(E.ERROR, (function(t) {
        if (P(t) && !A) {
            if (e.config.embed.autoplay = 0,
            l.pause(),
            e.startTime)
                return D(e.startTime),
                void a.fire(An, l.currentTime);
            if (0 === l.currentTime)
                return void a.fire(Ht);
            a.fire(An, l.currentTime)
        }
    }
    )),
    a.on(E.PLAY, (function(e) {
        l.element.classList.remove("invisible"),
        p = !0
    }
    )),
    a.on(E.PAUSE, (function(e, t) {
        m || a.fire(An, e, t)
    }
    )),
    a.on(E.TIME_UPDATE, (function({currentTime: e}) {}
    )),
    a.on(E.ENDED, (function(t) {
        m || e.config.embed.loop || (g && a.fire(Un),
        u = !1,
        a.fire(On, t))
    }
    )),
    a.on(b.DRM_AUTH_SUCCESS, ( () => {
        _ = !0
    }
    )),
    a.on(L, ( () => {
        p = !0,
        a.once(E.TIME_UPDATE, ( () => {
            a.fire(wn)
        }
        ))
    }
    )),
    a.on(b.BUFFER_STARTED, ( () => {}
    )),
    function() {
        let t = !1
          , n = !1;
        function o(i) {
            if (t)
                return;
            if (i.name.includes(j))
                return;
            if (i.name === X)
                return void a.fire(qt);
            wc.captureBreadcrumb(i.name, {
                message: i.message
            }, "telecine error", "error");
            let r = e.config.video.live_event ? .25 : .01;
            if (i.name === Z && !n) {
                n = !0,
                r = .5;
                const t = e.config.request
                  , o = t.files
                  , a = o.dash.cdns.fastly_skyfire.url
                  , l = o.hls.cdns.fastly_skyfire.url
                  , s = o.dash.cdns.akfire_interconnect_quic.url
                  , c = o.hls.cdns.akfire_interconnect_quic.url
                  , d = o.progressive.length ? o.progressive[0].url : null
                  , u = o.progressive.length ? o.progressive[0].id : null
                  , _ = t.file_codecs
                  , p = e.config.video.file_codecs
                  , m = e.config.user.logged_in
                  , v = t.build.js;
                wc.captureBreadcrumb(i.name, {
                    fastly_dash_url: a,
                    fastly_hls_url: l,
                    akamai_dash_url: s,
                    akamai_hls_url: c,
                    prog_url: d,
                    prog_id: u,
                    file_codecs: _,
                    video_file_codecs: p,
                    logged_in: m,
                    version: v
                }, "MediaUrlBadRequest config", "error")
            }
            const l = "string" != typeof i.message ? i.name : i.message
              , s = new Error(l);
            s.name = i.name;
            const c = "object" == typeof i.message ? i.message : null;
            wc.captureException(s, c, r);
            const d = ha[i.name];
            if ("function" == typeof d) {
                if (v = d(),
                v.final && a.off(E.ERROR, o),
                i.name === Q) {
                    let t = e.config.request.dynamic_drm_translation_map
                      , n = i.message.code;
                    v && t && n && t[n] && (v.title = t[n].title,
                    v.message = t[n].msg),
                    wc.captureBreadcrumb("DRM failure", i, "video")
                }
                a.fire(Tn, v.deferred ? v.type : null, v, l)
            }
        }
        window.addEventListener("pagehide", ( () => {
            t = !0
        }
        ), !1),
        a.on(E.ERROR, o),
        a.on("test-error", o)
    }(),
    a.on(Ft, (function(t) {
        const n = !!t && ("boolean" == typeof i.iOS || i.iOS >= 10);
        e.config.embed.loop = n,
        l.loop = n
    }
    )),
    a.fire(Ft, e.config.embed.loop),
    a.on(Yn, ( (t, n) => {
        e.events.fire($n, n),
        e.events.fire(Vt, t),
        p || a.fire(Fn)
    }
    )),
    a.on(qn, (function() {
        f || (m || (u = !l.paused),
        m = !0,
        l.pause())
    }
    )),
    a.on(zn, (function(e) {
        function t() {
            m = !1
        }
        return p ? !e && u ? (a.once(Ln, t),
        void te(!0)) : void t() : (a.once(Ln, t),
        void a.fire(Fn))
    }
    )),
    a.on(Vt, (function(t) {
        f || (t = e.progressController.getAllowedSeekTime(t),
        a.fire(dn, t))
    }
    )),
    a.on(dn, (function(t) {
        p || e.fragmentsHandler.checkForNewFragment(t, l.duration),
        D(t)
    }
    )),
    function() {
        a.on(Bt, (function(t, n, o, i=!0) {
            o && (t += l.volume),
            t = Cr(t = fr(t, 0, 1)),
            e.displayContext !== l && (e.displayContext.volume = t),
            l.volume = t,
            e.events.fire(Pn, t, n),
            l.muted && i && e.events.fire(xt, !1, n)
        }
        )),
        a.on(xt, (function(t, n=!1) {
            l.muted = !!t,
            e.displayContext !== l && (e.displayContext.muted = t),
            e.events.fire(Rn, t, n)
        }
        )),
        a.on(E.VOLUME_CHANGE, ( () => {
            a.fire(Pn, l.volume, !0)
        }
        ));
        const t = e.config.request.cookie.volume;
        a.fire(Bt, t, !0),
        a.fire(xt, e.config.embed.muted, !0)
    }(),
    function() {
        let e;
        a.on(Gt, (function(n, o) {
            (l.video.currentFile.mime === Mt.dash || t.get(Ud)) && (o = !0),
            e = o,
            l.quality = n
        }
        )),
        a.on(V, (function(t) {
            a.fire(Nn, t, e)
        }
        ))
    }(),
    function() {
        let e = l.playbackRate;
        a.on(E.RATE_CHANGE, (function(t) {
            l.playbackRate !== e && (a.fire(kn, l.playbackRate, e),
            e = l.playbackRate)
        }
        )),
        a.on(pn, (function(e) {
            l.playbackRate = e
        }
        )),
        a.on(ei, (function() {
            try {
                l.playbackRate = 1
            } catch (e) {}
        }
        ))
    }(),
    function() {
        function e(e) {
            f = !0,
            h = e,
            e !== Wd && p && !T && (u = u || !l.paused,
            l.pause(),
            a.fire(An, l.currentTime))
        }
        function t() {
            const e = h === Vs.LEAD_CAPTURE_FORM && !p;
            f = !1,
            h = null,
            e ? a.fire(Fn) : u && !T && (g || C || !c || a.fire(jt),
            te())
        }
        a.on(ho, e),
        a.on(Zi, e),
        a.on(Eo, t),
        a.on(Qi, t),
        a.on(Qn, (function(n) {
            n && n !== Wr && n.isCentered() && (n.isVisible() ? e() : t())
        }
        ))
    }(),
    a.on(To, (function(e) {
        p && !T && (u = !l.paused,
        l.pause())
    }
    )),
    a.on(Lo, (function(e) {
        T || te()
    }
    )),
    a.on(ao, (function(e, t) {
        l.element.classList.remove("hide-webkit-controls"),
        e && (C = !0),
        e || (p || i.browser.safari || (l.poster = (e => {
            const t = e.querySelector(`.${ea.VP_PREVIEW}`);
            return t && t.getAttribute("data-thumb") || ""
        }
        )(o)),
        g = !0,
        setTimeout(( () => {
            l.textTracks.forEach((e => {
                "hidden" === e.mode && (e.mode = "showing")
            }
            ))
        }
        ), 500)),
        t || !i.windowsPhone || i.browser.edge || a.fire(en, !0)
    }
    )),
    a.on(so, (function(t) {
        l.poster = "",
        t || l.pause(),
        p || e.segmentedPlaybackEnabled || l.element.classList.add("invisible"),
        g = !1,
        C = !1,
        d && l.element.classList.add("hide-webkit-controls"),
        l.textTracks.forEach((e => {
            "showing" === e.mode && (e.mode = "hidden")
        }
        ))
    }
    )),
    a.on(L, (function() {
        l.poster = ""
    }
    )),
    a.on(en, (function(e) {
        if (e)
            return l.controls = !0,
            void o.classList.add("native-controls");
        l.controls = !1,
        o.classList.remove("native-controls")
    }
    )),
    a.on($o, (function() {
        oe()
    }
    )),
    a.on(xo, (function() {
        oe(),
        ae()
    }
    )),
    a.on(Ht, (function() {
        if (e.segmentedPlaybackEnabled)
            re();
        else {
            const t = e.element.querySelector(J);
            t && "none" !== t.style.display || (a.fire(gn),
            l.element.classList.add("invisible")),
            setTimeout(( () => {
                l.unload(),
                a.fire(An, l.currentTime),
                p = !1,
                u = !1,
                v = null
            }
            ), 300)
        }
    }
    )),
    function() {
        let t, n = function(e, t) {
            var n;
            const o = e.request.text_tracks
              , i = null == o ? void 0 : o.find((e => e.default));
            if (i)
                return i.id;
            const r = jd(e, t);
            if (r)
                return r;
            const a = e.request.lang;
            return a && t.hasTextTrack(a) ? a : null != (n = t.textTracks) && n.length ? t.textTracks[0].id : null
        }(e.config, l);
        a.on(Xt, (function(o, i=!1) {
            t = i,
            n = o;
            try {
                var r;
                (null != (r = e.config.request.flags) && r.ott || "dev" === e.config.request.build.js || "gedevplayer.vimeows.com" === e.config.player_url) && l.videoElement && l.videoElement.setAttribute("crossorigin", "anonymous"),
                l.enableTextTrack(o)
            } catch (a) {}
        }
        )).on(Zt, (function(n=!1) {
            var o;
            t = n,
            null != (o = e.config.request.flags) && o.ott && l.videoElement && l.videoElement.removeAttribute("crossorigin"),
            l.disableTextTrack()
        }
        )).on(fn, (function() {
            l.requestCompleteLiveSubtitles()
        }
        )).on(En, (function(e) {
            l.setCaptionsShouldLoad(e)
        }
        )).on(Wn, (function() {
            l.enabledTextTrack ? a.fire(Zt) : (null === n && l.textTracks.length && (n = l.textTracks[0].id),
            n && a.fire(Xt, n, !1))
        }
        )),
        a.on(w, (function(e, o) {
            e && (n = e.id,
            l.enableTextTrack(e.id)),
            a.fire(Jn, e, t || o)
        }
        )),
        a.on(E.WEBKIT_BEGIN_FULLSCREEN, (function() {
            var e;
            null == (e = l.videoElement) || e.setAttribute("crossorigin", "anonymous")
        }
        )),
        a.on(E.WEBKIT_END_FULLSCREEN, (function() {
            var t, n;
            null != (t = e.config.request.flags) && t.ott || null == (n = l.videoElement) || n.removeAttribute("crossorigin")
        }
        ))
    }(),
    a.on(Y.AVAILABLE, (function({type: t}) {
        e.config.request.drm || "AirPlay" !== t || a.fire(fi)
    }
    )),
    a.on(Y.UNAVAILABLE, (function({type: t}) {
        e.config.request.drm || "AirPlay" !== t || a.fire(hi)
    }
    )),
    a.on(Y.ACTIVATED, (function({type: e}) {
        T = !0,
        "AirPlay" === e && a.fire(Ei)
    }
    )),
    a.on(Y.DEACTIVATED, (function({type: e}) {
        T = !1,
        "AirPlay" === e && a.fire(gi)
    }
    )),
    a.on(bi, (function() {
        l.showExternalDisplayPicker("AirPlay")
    }
    )),
    a.on(an, ( () => {
        e.canPlayPictureInPicture && l.requestPictureInPicture()
    }
    )),
    a.on(ln, ( () => {
        l.exitPictureInPicture()
    }
    )),
    oe(),
    i.spatialPlayback ? (a.fire(sn),
    a.on([E.PLAY, E.SEEKED], ( () => {
        a.fire(cn)
    }
    )),
    a.on(q.SPATIAL_UNSUPPORTED, ( () => {
        p ? a.fire(yt, f) : a.once(wn, ( () => {
            a.fire(yt, f)
        }
        ))
    }
    ))) : a.once(wn, ( () => {
        e.config.video.spatial && a.fire(Tt, f)
    }
    )),
    window.addEventListener("beforeunload", ( () => {
        const t = e.config.request.drm;
        t && ie(t.hoover_url, t.user, t.asset, t.hoover_token)
    }
    ), !1),
    a.on(ei, ( () => {
        const t = e.config.request && e.config.request.drm;
        t && ie(t.hoover_url, t.user, t.asset, t.hoover_token)
    }
    )),
    e.events.on(mn, ( () => l.destroy())),
    function() {
        if (!("mediaSession"in navigator))
            return;
        const t = e.config.video.thumbnail_url || e.config.video.seo_thumbnail_url || "";
        a.on(E.LOADED_METADATA, ( () => (navigator.mediaSession.setActionHandler("play", ( () => {
            I().then(( () => l.fire(K.MEDIASESSION_PLAY))).catch(console.error)
        }
        )),
        navigator.mediaSession.setActionHandler("pause", ( () => {
            l.pause(),
            a.fire(K.MEDIASESSION_PAUSE)
        }
        )),
        navigator.mediaSession.setActionHandler("seekto", (e => {
            l.currentTime = e.seekTime,
            a.fire(K.MEDIASESSION_SEEK_TO)
        }
        )),
        navigator.mediaSession.setActionHandler("seekforward", ( () => {
            l.currentTime = Math.min(l.duration, l.currentTime + 10),
            a.fire(K.MEDIASESSION_SEEK_FORWARD)
        }
        )),
        void navigator.mediaSession.setActionHandler("seekbackward", ( () => {
            l.currentTime = Math.max(0, l.currentTime - 10),
            a.fire(K.MEDIASESSION_SEEK_BACKWARD)
        }
        ))))),
        a.on(E.PLAY, ( () => ( () => {
            const o = {
                title: e.config.video.title,
                artist: `from ${e.config.video.owner.name}`,
                artwork: [{
                    src: n(t, {
                        w: "640"
                    })
                }]
            };
            navigator.mediaSession.metadata = new MediaMetadata(o)
        }
        )()))
    }(),
    e.ready().then(( () => (setTimeout(( () => ae()), 0),
    re(),
    null))).catch((e => {}
    )),
    a.fire(ui)
}
function Qd(e) {
    return "dev" === e.request.build.js ? "dev" : Vr
}
const Jd = {
    will: "willLikeVideo",
    did: "didLikeVideo"
}
  , eu = {
    will: "willUnlikeVideo",
    did: "didUnlikeVideo"
}
  , tu = {
    will: "willAddToWatchLater",
    did: "didAddToWatchLater"
}
  , nu = {
    will: "willRemoveFromWatchLater",
    did: "didRemoveFromWatchLater"
}
  , ou = {
    will: "willOpenVodPurchaseForm",
    did: "didOpenVodPurchaseForm"
}
  , iu = {
    will: "willOpenShareOverlay",
    did: "didOpenShareOverlay"
}
  , ru = {
    will: "willOpenLoginForm",
    did: "didOpenLoginForm"
}
  , au = {
    will: "willOpenCollectionsOverlay",
    did: "didOpenCollectionsOverlay"
}
  , lu = {
    will: "willShowOutro",
    did: "didShowOutro"
}
  , su = {
    will: "willSendPlayLog",
    did: "didSendPlayLog"
};
function cu(e) {
    var t, n, o, i, r = new te;
    function a() {
        return Date.now ? Date.now() : (new Date).getTime()
    }
    function l() {
        t = !1,
        n = e.backbone ? e.backbone.currentTime : 0,
        o = 0,
        i = 0
    }
    function s(t, n, o) {
        e.verifyConfig().then(( () => {
            let i = n;
            i.signature = e.config.request.signature,
            i.session = e.config.request.session,
            i.time = e.config.request.timestamp,
            i.expires = e.config.request.expires;
            const a = JSON.stringify(i);
            if (null === i.sessionTime && (wc.captureBreadcrumb("sessionTime is null breadcrumbs", {
                endpoint: t,
                allParams: i
            }),
            wc.captureException("sessionTime is null when making stats request")),
            !e.config.request.urls.player_telemetry_url)
                throw new Error("Stats logging failed due to lack of telemetry host");
            const l = e.config.request.urls.player_telemetry_url + t;
            return r.logRequestPromiseWithUrl(l, a).then((t => {
                if (200 !== t.status && o < 2) {
                    if (410 === t.status)
                        return void e.events.once($o, ( () => {
                            s(l, n, o + 1)
                        }
                        ));
                    setTimeout(( () => {
                        s(l, n, o + 1)
                    }
                    ), 1e3)
                }
            }
            )).catch((e => {
                throw e
            }
            ))
        }
        )).catch((e => {}
        ))
    }
    function c(t, n) {
        var o, i;
        n = n || {};
        var r = {
            referrer: e.config.request.referrer,
            embed: !e.config.embed.on_site,
            context: e.config.embed.context,
            id: e.config.video.id,
            vodId: null != (o = e.config.video.vod) && o.id ? e.config.video.vod.id : null,
            vodSaleId: null != (i = e.config.video.vod) && i.sale_id ? e.config.video.vod.sale_id : null,
            userId: e.config.user.id,
            userAccountType: e.config.user.account_type,
            userIsMod: e.config.user.mod ? 1 : 0,
            ownerId: e.config.video.owner ? e.config.video.owner.id : 0,
            duration: Cr(e.config.video.duration),
            seconds: Cr(e.backbone.currentTime),
            playbackRate: e.backbone.playbackRate,
            build: Qd(e.config)
        };
        for (var a in n)
            n.hasOwnProperty(a) && (r[a] = n[a]);
        s("/log/" + t, r)
    }
    return l(),
    function() {
        e.events.on(E.TIME_UPDATE, (function({currentTime: e, _duration: r, _timeProgress: l, playbackRate: s}) {
            !t && i + 1e3 < a() && (e > n && !(0 !== e && 0 === n) && (o += (e - n) / s),
            n = e)
        }
        )),
        e.events.on(kn, (function(e, t) {
            c("playback_rate_change", {
                oldPlaybackRate: t
            })
        }
        )),
        e.events.on(qn, (function() {
            i = a(),
            t = !0
        }
        )),
        e.events.on(zn, (function() {
            n = e.backbone.currentTime,
            t = !1
        }
        )),
        e.events.on(On, (function() {
            e.backbone.isLive() || (o += e.config.video.duration - n)
        }
        ));
        let r = []
          , l = !1;
        function d() {
            let t = e.backbone.getEffectByName("ThreeSixtyEffect").currentCoordinates
              , n = 100
              , i = Math.round(t.lat * n) / n
              , a = Math.round(t.long * n) / n;
            const s = {
                sessionTime: o,
                videoTime: e.backbone.currentTime,
                coordinates: {
                    lat: i,
                    lon: a
                }
            };
            r.push(s),
            setTimeout(( () => {
                l && d()
            }
            ), 1e3)
        }
        function u() {
            r.length && e.performDelegateAction(su, ( (t, n={}) => {
                var o, i;
                s("/log/spatial", {
                    embed: !e.config.embed.on_site,
                    id: e.config.video.id,
                    context: e.config.embed.context,
                    ownerId: e.config.video.owner ? e.config.video.owner.id : 0,
                    referrer: e.config.request.referrer,
                    vodId: null != (o = e.config.video.vod) && o.id ? e.config.video.vod.id : null,
                    vodSaleId: null != (i = e.config.video.vod) && i.sale_id ? e.config.video.vod.sale_id : null,
                    userId: e.config.user.id,
                    userAccountType: e.config.user.account_type,
                    userIsMod: e.config.user.mod ? 1 : 0,
                    teamOriginUserId: e.config.user.team_origin_user_id ? e.config.user.team_origin_user_id : null,
                    teamId: e.config.user.team_id ? e.config.user.team_id : null,
                    build: Qd(e.config),
                    motionLog: JSON.stringify(r)
                }, !1)
            }
            ))
        }
        e.events.on(q.MOTION_START, ( () => {
            l = !0,
            d()
        }
        )),
        e.events.on(q.MOTION_END, ( () => {
            l = !1,
            u()
        }
        )),
        e.events.on(ei, ( () => {
            u(),
            r = []
        }
        )),
        window.addEventListener("pagehide", (function() {
            e.backbone && e.backbone.currentTime > 0 && u()
        }
        ), !1)
    }(),
    function() {
        let t;
        [{
            type: "share_press",
            event: _o
        }, {
            type: "facebook_press",
            event: go
        }, {
            type: "twitter_press",
            event: bo
        }, {
            type: "email_press",
            event: Co
        }, {
            type: "embed_press",
            event: po
        }, {
            type: "login_success",
            event: Mo
        }, {
            type: "airplay",
            event: Ei
        }, {
            type: "vod_press",
            event: mo
        }, {
            type: "collection_press",
            event: vo
        }].forEach((function(t) {
            e.events.on(t.event, function(e) {
                return function() {
                    c(e)
                }
            }(t.type))
        }
        )),
        e.events.on(er, (function(e) {
            t = e
        }
        )).on(jo, (function() {
            var n, o = {
                outroType: e.config.embed.outro,
                ownerAccountType: e.config.video.owner.account_type,
                playerWidth: e.element.clientWidth,
                playerHeight: e.element.clientHeight
            };
            null != (n = t) && null != (n = n.videos) && n.length && (o.outroVideos = t.videos.map((e => e.id)).join(",")),
            c("outro_displayed", o)
        }
        )).on(Zo, (function(t) {
            c("outro_video_press", {
                ownerAccountType: e.config.video.owner.account_type,
                videoId: t
            })
        }
        )).on(fo, (function() {
            c("outro_follow_press", {
                add: !e.config.user.following
            })
        }
        )).on(ai, (function(t) {
            c("outro_cta_press", {
                ownerAccountType: e.config.video.owner.account_type,
                link: t
            })
        }
        )).on(ni, (function(t) {
            c("outro_link_press", {
                ownerAccountType: e.config.video.owner.account_type,
                link: t
            })
        }
        )).on(ri, (function(t) {
            c("outro_image_press", {
                ownerAccountType: e.config.video.owner.account_type,
                link: t
            })
        }
        )).on(co, (function() {
            c("like_press", {
                add: !e.config.user.liked
            })
        }
        )).on(uo, (function() {
            c("watch_later_press", {
                add: !e.config.user.watch_later
            })
        }
        )).on(To, (function(e) {
            0 === e.indexOf("login-") && c("login_attempt")
        }
        )).on(Jn, (function(e, t) {
            t || (e ? c("text_track_change", {
                textTrackLanguage: e.language,
                textTrackKind: e.kind
            }) : c("text_track_change"))
        }
        )).on(io, (function(e) {
            1 !== e && 12 !== e || c("badge_press", {
                badgeId: e
            })
        }
        )).on(si, (function(t) {
            c("card_press", {
                ownerAccountType: e.config.video.owner.account_type,
                cardId: t,
                cardType: "link"
            })
        }
        )).on(li, (function(t, n) {
            e.config.embed.editor || c("card_displayed", {
                ownerAccountType: e.config.video.owner.account_type,
                cardId: t,
                cardType: n.url ? "link" : "text"
            })
        }
        ))
    }(),
    e.events.on(xo, (function(e) {
        e && l()
    }
    )),
    e.events.fire(_i),
    {}
}
const du = {
    settings: {}
};
function uu(e=du, {type: t, payload: n}) {
    return t === kd ? r(r({}, e), n.embed) : e
}
var _u = Object.freeze({
    __proto__: null,
    default: uu,
    transparent: e => e.embed.transparent
});
function pu(e={}, {type: t, payload: n}) {
    return t === kd ? r(r({}, e), n.video) : e
}
const mu = e => e.video.height / e.video.width;
var vu = Object.freeze({
    __proto__: null,
    default: pu,
    ratio: mu
});
const fu = "CONTAINER_RESIZE"
  , hu = "PLAYER_CONTAINER_RESIZE";
function Eu(e={}, t) {
    return t.type === fu ? r(r({}, e), {}, {
        width: t.payload.width,
        height: t.payload.height
    }) : e
}
var gu = Object.freeze({
    __proto__: null,
    default: Eu,
    width: e => e.ui.container.width,
    height: e => e.ui.container.height
});
function bu(e={}, t) {
    return t.type === hu ? r(r({}, e), {}, {
        width: t.payload.width,
        height: t.payload.height
    }) : e
}
var Cu = Object.freeze({
    __proto__: null,
    default: bu,
    width: e => e.ui.playercontainer.width,
    height: e => e.ui.playercontainer.height
});
const Tu = "PREVIEW_SET_SIZE";
function yu(e={}, t) {
    return t.type === Tu ? r(r({}, e), {}, {
        width: t.payload.width,
        height: t.payload.height
    }) : e
}
var Lu = Object.freeze({
    __proto__: null,
    default: yu,
    scaleFactor: e => vr({
        width: e.ui.preview.width,
        height: e.ui.preview.height,
        elementWidth: ku.width(e),
        elementHeight: ku.height(e)
    }).scaleFactor
});
function Au(e=Ed, t) {
    switch (t.type) {
    case Qc:
        return r(r({}, e), Ed);
    case Jc:
        return r(r({}, e), {}, {
            fontSize: t.payload
        });
    case nd:
        return r(r({}, e), {}, {
            color: t.payload
        });
    case ed:
        return r(r({}, e), {}, {
            fontFamily: t.payload
        });
    case td:
        return r(r({}, e), {}, {
            fontOpacity: t.payload
        });
    case od:
        return r(r({}, e), {}, {
            bgOpacity: t.payload
        });
    case id:
        return r(r({}, e), {}, {
            bgColor: t.payload
        });
    case ad:
        return r(r({}, e), {}, {
            windowColor: t.payload
        });
    case rd:
        return r(r({}, e), {}, {
            windowOpacity: t.payload
        });
    case ld:
        return r(r({}, e), {}, {
            edgeStyle: t.payload
        });
    default:
        return e
    }
}
var Su = Object.freeze({
    __proto__: null,
    default: Au,
    calculatedFontSize: e => Math.max(10, Math.round(.045 * ku.height(e) * e.ui.captions.fontSize)),
    fontFamily: e => e.ui.captions.fontFamily,
    fontOpacity: e => e.ui.captions.fontOpacity,
    color: e => e.ui.captions.color,
    backgroundOpacity: e => e.ui.captions.bgOpacity,
    backgroundColor: e => e.ui.captions.bgColor,
    edgeStyle: e => e.ui.captions.edgeStyle
});
const Iu = e => {
    const t = t => Math.min(e.height(t) / mu(t), e.width(t))
      , n = t => Math.min(e.width(t) * mu(t), e.height(t))
      , o = o => vr({
        width: t(o),
        height: n(o),
        elementWidth: e.width(o),
        elementHeight: e.height(o)
    }).scaleFactor
      , i = e => o(e) > 1
      , r = n => n.embed.transparent && !i(n) ? t(n) : e.width(n)
      , a = t => t.embed.transparent && !i(t) ? n(t) : e.height(t)
      , l = e => e.embed.transparent && !i(e) ? "contain" : "100% 100%"
      , s = ne((e => ({
        width: r(e),
        height: a(e)
    })))
      , c = ne((e => ({
        ratio: mu(e),
        size: l(e)
    })));
    return {
        scaleFactor: o,
        width: r,
        height: a,
        size: l,
        boundingRect: s,
        settings: c
    }
}
  , Ou = {
    xxs: 0,
    xs: 430,
    sm: 600,
    md: 960,
    lg: 1280,
    xl: 1600,
    xxl: 1920
}
  , Pu = (e, t) => {
    const n = ne((n => ({
        width: e(n),
        height: t(n)
    })))
      , o = e => {
        const {height: t, width: n} = e.video;
        return t > n
    }
      , i = n => {
        const i = e(n)
          , r = t(n);
        if (o(n))
            return i < 225;
        const a = d(n.embed.settings.customLogo) && i < 300 || r < 169
          , l = !d(n.embed.settings.customLogo) && (i < 338 || r < 190);
        return a || l
    }
      , r = t => {
        const n = e(t);
        if (o(t))
            return n < 300;
        const i = d(t.embed.settings.customLogo) && n <= 375
          , r = !d(t.embed.settings.customLogo) && n <= 450;
        return i || r
    }
      , a = t => {
        const n = e(t);
        return n >= Ou.xxs && n < Ou.xs
    }
      , l = t => {
        const n = e(t);
        return n >= Ou.xs && n < Ou.sm
    }
      , s = t => {
        const n = e(t);
        return n >= Ou.sm && n < Ou.md
    }
      , c = t => {
        const n = e(t);
        return n >= Ou.md && n < Ou.lg
    }
      , u = t => {
        const n = e(t);
        return n >= Ou.lg && n < Ou.xl
    }
      , _ = t => {
        const n = e(t);
        return n >= Ou.xl && n < Ou.xxl
    }
      , p = t => e(t) >= Ou.xxl;
    return {
        width: e,
        height: t,
        breakpoint: e => {
            const t = {
                xxs: a,
                xs: l,
                sm: s,
                md: c,
                lg: u,
                xl: _,
                xxl: p
            };
            return Object.keys(Ou).find((n => t[n](e)))
        }
        ,
        xxl: p,
        xl: _,
        lg: u,
        md: c,
        sm: s,
        xs: l,
        xxs: a,
        mode: e => i(e) ? "tiny" : r(e) ? "mini" : "normal",
        isMiniMode: r,
        isTinyMode: i,
        isVerticalVideo: o,
        boundingRect: n
    }
}
;
var Ru = Object.freeze({
    __proto__: null,
    scaleFactor: e => vr({
        width: e.video.width,
        height: e.video.height,
        elementWidth: ku.width(e),
        elementHeight: ku.height(e)
    }).scaleFactor
});
const Nu = e => ku.isVerticalVideo(e) ? ku.isTinyMode(e) : ku.isMiniMode(e) || ku.isTinyMode(e) || ku.xs(e) || ku.xxs(e);
var Du = Object.freeze({
    __proto__: null,
    isPrefsMenuCentered: e => i.touch && ku.width(e) < 415,
    isMenuFullWidth: Nu,
    isMenuVerticalVideoMode: e => !Nu(e) && ku.isVerticalVideo(e) && ku.xxs(e) && ku.height(e) > 300,
    doMenuItemsWrap: e => ku.width(e) < 240
});
function wu(e={}, t) {
    return {
        container: Eu(e.container, t),
        preview: yu(e.preview, t),
        captions: Au(e.captions, t),
        playercontainer: bu(e.playercontainer, t)
    }
}
const ku = Pu((e => Bu.width(e)), (e => Bu.height(e)))
  , Mu = Pu((e => Vu.width(e)), (e => Vu.height(e)))
  , Vu = Iu(gu)
  , Bu = Iu(Cu);
var xu = Object.freeze({
    __proto__: null,
    default: wu,
    container: gu,
    player: ku,
    appLayout: Vu,
    playerLayout: Bu,
    preview: Lu,
    video: Ru,
    controlbar: Du,
    captions: Su,
    playercontainer: Cu,
    app: Mu
});
function Uu(e={}, t) {
    const n = r(r({}, function(e={}, t) {
        return t.type === kd ? r(r({}, e), t.payload) : e
    }(e, t)), {}, {
        embed: uu(e.embed, t),
        video: pu(e.video, t),
        liveEvent: Vd(e.liveEvent, t)
    });
    return r(r({}, n), {}, {
        ui: wu(e.ui, t)
    })
}
var Hu = Object.freeze({
    __proto__: null,
    default: Uu,
    embed: _u,
    video: vu,
    liveEvent: Gd,
    ui: xu
});
const Fu = function(e) {
    return (t, ...n) => (n.forEach((n => {
        for (const o in n) {
            const i = Object.getOwnPropertyDescriptor(n, o);
            Object.defineProperty(t, o, Object.assign(i, e))
        }
    }
    )),
    t)
}({
    enumerable: !0,
    configurable: !0,
    writeable: !1
});
function Gu(e, t, n) {
    return n ? t ? t(e) : e : (e && e.then || (e = Promise.resolve(e)),
    t ? e.then(t) : e)
}
function Wu() {}
function Yu(e) {
    var t = e();
    if (t && t.then)
        return t.then(Wu)
}
function $u(e) {
    return function() {
        for (var t = [], n = 0; n < arguments.length; n++)
            t[n] = arguments[n];
        try {
            return Promise.resolve(e.apply(this, t))
        } catch (He) {
            return Promise.reject(He)
        }
    }
}
function Ku(e, t, n) {
    const o = $u((function() {
        return Yu((function() {
            if (!c())
                return Gu(e.ready(), (function() {
                    s()
                }
                ))
        }
        ))
    }
    ))
      , i = $u((function() {
        return Yu((function() {
            if (!c())
                return Gu(e.playbackEngineReady(), (function() {
                    s()
                }
                ))
        }
        ))
    }
    ))
      , r = c() ? n.parentElement : n
      , a = n.querySelector(`.${ea.VP_VIDEO_WRAPPER}`)
      , l = g(s, 150);
    function s() {
        (function() {
            const {width: e, height: n} = pr(r)
              , o = t.get("ui.app.width")
              , i = t.get("ui.app.height")
              , a = o > 0 && i > 0
              , l = e > 0 && n > 0;
            (c() || !a || l) && t.dispatch(( (e, t) => ({
                type: fu,
                payload: {
                    width: e,
                    height: t
                }
            }))(e, n))
        }
        )(),
        function() {
            const {width: e, height: n} = pr(a)
              , o = t.get("ui.player.width")
              , i = t.get("ui.player.height")
              , r = o > 0 && i > 0
              , l = e > 0 && n > 0;
            (c() || !r || l) && t.dispatch(( (e, t) => ({
                type: hu,
                payload: {
                    width: e,
                    height: t
                }
            }))(e, n))
        }()
    }
    function c() {
        return n.parentElement === document.body
    }
    function d({size: e, ratio: t, bottom: o}) {
        c() && (r.classList.toggle("vp-center", "contain" === e),
        function(e) {
            [].concat(["height", "max-width", "max-height", "bottom"]).map((t => e.style.removeProperty(t)))
        }(n),
        "contain" !== e ? o > 0 && yr(n, {
            height: `calc(100% - ${o}px)`,
            bottom: o / 2 + "px"
        }) : yr(n, o > 0 ? {
            maxWidth: `calc((100vh - ${o}px) / ${t})`,
            maxHeight: `calc(100vh - ${o}px)`,
            height: `calc(${t} * 100vw)`,
            bottom: o / 2 + "px"
        } : {
            maxWidth: `calc(100vh / ${t})`,
            height: `calc(${t} * 100vw)`
        }))
    }
    t.watch("ui.appLayout.settings", d),
    d(t.get("ui.appLayout.settings")),
    new ResizeObserver(l).observe(r),
    window.addEventListener("orientationchange", l),
    e.events.on(ao, l),
    e.events.on(so, l),
    e.events.on(xo, l),
    s(),
    i(),
    o(),
    Gu()
}
function qu(e) {
    return e.account_type && "basic" !== e.account_type && !/_lapsed|_expired/.test(e.account_type)
}
function zu(e) {
    const {videoObject: t} = Xu();
    null == e || !e.length || null != t && t.transcript || ju({
        transcript: e.map(( ({text: e}) => e)).join(" ")
    })
}
function ju(e) {
    const {videoObject: t, element: n} = Xu();
    if (t)
        try {
            Object.assign(t, e),
            n.textContent = JSON.stringify(t)
        } catch (o) {}
}
function Xu() {
    const e = document.body.querySelector("script[type='application/ld+json']");
    if (e)
        try {
            return {
                videoObject: JSON.parse(e.textContent),
                element: e
            }
        } catch (t) {}
    return {}
}
function Zu(e, t) {
    switch (e.view) {
    case wr.privateLocked:
        throw new re("The video is private.","PrivacyError",t);
    case wr.privatePassword:
        throw new re("The video is password-protected. The viewer must enter the password first.","PasswordError",t);
    case wr.geoBlocked:
        throw new re("The video is not available in your region.","GeoBlockedError",t);
    case wr.error:
        throw new re(e.message,"NotFoundError",t)
    }
}
function Qu(e) {
    let t = [];
    for (let n = 0; n < e.length; n++)
        t.push([e.start(n), e.end(n)]);
    return t
}
const Ju = [kr.READY, kr.ERROR, kr.DRM_INIT_FAILED];
function e_(e) {
    const t = e.events;
    let n, o, i, l = new R, s = !1, c = !1, d = null, u = !1, _ = null, p = null, m = !1, v = [];
    function f(t) {
        o !== t && (o = t,
        e.config.embed.api = t)
    }
    function h() {
        n && n.emit("exitFullscreen"),
        e.events.halt()
    }
    function g() {
        var t = Cr(e.config.request.cookie.volume);
        return 1 === o ? Math.round(100 * t) : t
    }
    function C(n, o, i, r=[]) {
        const l = jr[o];
        let s = e.config.embed[l];
        s || o !== $r || (s = e.config.embed.color);
        let c = e.config.embed.settings[`force_${l}`];
        if (c || o !== $r || (c = e.config.embed.settings.color),
        c && !e.config.embed.on_site)
            throw new re(`The creator of the video has chosen to always use ${new a(s).hex}.`,"EmbedSettingsError",i);
        try {
            const i = new a(n);
            t.fire(Yt, i.hex, o),
            r.forEach((function(t) {
                const n = jr[t]
                  , o = e.config.embed[n];
                try {
                    new a(o).contrast(i).ratio
                } catch (He) {}
            }
            ))
        } catch (He) {
            throw new re("The color should be a valid hex value.","TypeError",i)
        }
    }
    let T = {
        ping: () => e.config.video.id,
        notifyTimingObjectConnect() {
            e.bigPicture.sendEvent(Xl.TIMING_OBJECT_CONNECT)
        },
        notifyTimingObjectDisconnect() {
            e.bigPicture.sendEvent(Xl.TIMING_OBJECT_DISCONNECT)
        },
        fullscreenchange(t) {
            e.element.classList.toggle("js-player-fullscreen-api", t);
            const o = !0;
            t ? (e.events.prependOn(Un, h),
            n.listeners.exitFullscreen = !0,
            e.events.fire(ro),
            e.events.fire(ao, !0, o)) : (e.events.off(Un, h),
            n.listeners.exitFullscreen = !1,
            e.events.fire(lo),
            e.events.fire(so, o))
        },
        on(e, t) {
            e in Mr && (e = Mr[e]);
            const o = Ar(kr);
            if (o.indexOf(e) < 0)
                throw new re(`“${e}” is not a valid event. Valid events are: ${o.join(", ")}.`,"TypeError","on");
            t && l.on(e, t),
            n && (n.listeners[e] = !0),
            e === kr.LOADED && O()
        },
        off(e, t) {
            t && l.off(e, t),
            n && (n.listeners[e] = !1)
        },
        play: () => new Promise(( (n, o) => {
            t.once(Ln, n),
            t.once(yn, (e => {
                o(new re(e.message,e.name,"play"))
            }
            )),
            Zu(e.config, "play"),
            t.fire(Pr._play),
            t.fire(Fn, {
                fromUserGesture: !1
            })
        }
        )),
        destroy() {
            t.fire(mn)
        },
        pause() {
            Zu(e.config, "pause"),
            t.fire(Pr._pause),
            t.fire(Hn)
        },
        loadVideo(t) {
            const {id: o, url: i, params: r} = function(e) {
                if (!e)
                    return {};
                if (cr(e))
                    return {
                        id: parseInt(e, 10),
                        params: {}
                    };
                if ("string" == typeof e)
                    return 0 !== e.indexOf("https://") ? {} : {
                        url: e,
                        params: {}
                    };
                if ("url"in e) {
                    if (0 !== e.url.indexOf("https://"))
                        return {};
                    const t = e.url;
                    return delete e.url,
                    {
                        url: t,
                        params: e
                    }
                }
                if ("id"in e) {
                    if (!cr(e.id))
                        return {};
                    const t = e.id;
                    return delete e.id,
                    {
                        id: parseInt(t, 10),
                        params: e
                    }
                }
                return {}
            }(t);
            if (!o && !i)
                throw new re("The video id must be an integer.","TypeError","loadVideo");
            if (i && !function(e, t) {
                return null !== e.match(new RegExp(`^https?://${t.player_url}/video/([0-9]+)`)) || null !== e.match(new RegExp(`^https?://${t.vimeo_url}/([0-9]+)`))
            }(i, e.config))
                throw new re("The url must be a valid Vimeo url.","TypeError","loadVideo");
            const a = function(e, t, n, o) {
                var i;
                if (t === e.video.id)
                    return !0;
                const r = `^https?://${e.player_url}/video/${e.video.id}(/(config/?)?)?(\\?.*)?$`
                  , a = `^https?://${e.player_url}/video/([0-9]+)`;
                if (null != n && n.match(new RegExp(r)))
                    return !0;
                const l = Bl(n || "", "s") || (null == o || null == (i = o.s) ? void 0 : i.length);
                return !(!n || null === n.match(new RegExp(a)) || !l)
            }(e.config, o, i, r) || !Os(e.element);
            if (a)
                return e.loadVideoViaConfig(i || o, r).then(( () => t)).catch(( () => {
                    throw Zu(e.config, "loadVideo"),
                    new re("An error occurred loading the video.","Error","loadVideo")
                }
                ));
            throw e.loadVideoViaIframe(i || o, r, n.listeners),
            new re("The player is being reloaded.","InternalError","loadVideo")
        },
        unload() {
            e.config.view !== wr.main && e.config.view !== wr.privateUnlocked || t.fire(Ht)
        },
        addCuePoint(n, o) {
            if (n = parseFloat(n),
            isNaN(n) || n < 0 || n > e.config.video.duration)
                throw new re(`Cue point time must be positive number less than the duration of the video (${Cr(e.config.video.duration)}).`,"RangeError","addCuePoint");
            try {
                const i = e.backbone.addCuePoint(n, o);
                return setTimeout(( () => {
                    t.fire(eo, i)
                }
                ), 0),
                i.id
            } catch (He) {
                if ("CuePointsNotSupported" === He.name)
                    throw new re("Cue points are not supported in the current player.","UnsupportedError","addCuePoint");
                throw new re("Unable to add cue point","InvalidCuePoint","addCuePoint")
            }
        },
        removeCuePoint(n) {
            const o = e.backbone.cuePoints.filter((e => e.id === n))[0];
            if (!o)
                throw new re(`Cue point “${n}” was not found.`,"InvalidCuePoint","removeCuePoint");
            e.backbone.removeCuePoint(o),
            setTimeout(( () => {
                t.fire(to, o)
            }
            ), 0)
        },
        enableTextTrack(n, i=null) {
            let r = ("text_tracks"in e.config.request ? e.config.request.text_tracks : []).map((e => (e.language = e.lang,
            e)));
            const a = r.some((e => e.language.toLowerCase() === n.toLowerCase()));
            if (!a)
                throw new re(`There are no tracks for “${n.toUpperCase()}”.`,"InvalidTrackLanguageError","enableTextTrack");
            const l = i ? `${n}.${i}` : n
              , {track: s} = ( (e, t=[]) => {
                if (!e || "null" === e || 0 === t.length)
                    return {
                        track: null
                    };
                const [n,o] = e.split(".")
                  , [i] = n.split(/[-_]/)
                  , r = n !== i
                  , a = t.filter((e => r && e.language === n || e.language === i)).sort(( (e, t) => {
                    const r = 2 * Number(e.language === i && e.kind === o) + 2 * Number(e.language === n) + 1 * Number(e.kind === o);
                    return 2 * Number(t.language === i && t.kind === o) + 2 * Number(t.language === n) + 1 * Number(t.kind === o) - r
                }
                ));
                return a.length > 0 ? {
                    track: a[0],
                    exactMatch: a[0].language === n && a[0].kind === o
                } : {
                    track: null
                }
            }
            )(l, r);
            if (!s || i && s.kind !== i)
                throw new re(`There are no ${i} tracks for “${n.toUpperCase()}”.`,"InvalidTrackError","enableTextTrack");
            return t.fire(Xt, s.id),
            o < 3 ? null : new Promise((e => {
                t.once(Jn, (t => {
                    e({
                        label: t.label,
                        language: t.language,
                        kind: t.kind
                    })
                }
                ))
            }
            ))
        },
        disableTextTrack() {
            t.fire(Zt)
        },
        toggleFullscreen(e) {
            const n = {
                not_supported: {
                    name: "UnsupportedError",
                    msg: "Fullscreen is not supported at all or for this element."
                },
                not_enabled: {
                    name: "Error",
                    msg: "The request was made from an iframe that does not allow fullscreen."
                },
                not_allowed: {
                    name: "NotAllowedError",
                    msg: "The request failed, probably because it was not called from a user-initiated event."
                }
            };
            return new Promise(( (o, i) => {
                if (!se.element === e) {
                    const r = () => {
                        se.off("enter", r),
                        o()
                    }
                      , a = (t, o) => {
                        se.off("error", a);
                        const r = n[o] || n.not_supported;
                        i(new re(r.msg,r.name,(e ? "request" : "exit") + "Fullscreen"))
                    }
                    ;
                    return se.on("enter", r),
                    se.on("error", a),
                    void t.fire(Un)
                }
                o()
            }
            ))
        },
        requestFullscreen: () => T.toggleFullscreen(!0),
        exitFullscreen: () => T.toggleFullscreen(!1),
        get fullscreen() {
            return !!se.element
        },
        requestPictureInPicture: () => e.backbone.requestPictureInPicture(),
        exitPictureInPicture: () => e.backbone.exitPictureInPicture(),
        remotePlaybackPrompt() {
            try {
                e.backbone.showExternalDisplayPicker()
            } catch (t) {
                throw new re("Remote playback is not available.","NotFoundError","remotePlaybackPrompt")
            }
        },
        appendVideoMetadata: n => new Promise(( (o, i) => {
            try {
                const i = Array.from(e.backbone.chapters);
                e.parentUrl = n,
                function(e, t, n) {
                    const {duration: o, id: i, privacy: r} = e.video;
                    if (r !== Dt && r !== Pt && r !== kt)
                        return;
                    const a = function(e, t, n, o) {
                        if (t < 30 || 0 === o.length)
                            return [];
                        const i = [];
                        return o.forEach(( (r, a) => {
                            const {startTime: l, text: s} = r;
                            if (l < t) {
                                var c;
                                const t = null == o || null == (c = o[a + 1]) ? void 0 : c.startTime
                                  , r = `${Gr}${e}`
                                  , [d] = n.split("#")
                                  , u = `${d}#${r}=${l}`;
                                i.push({
                                    "@type": "Clip",
                                    name: s,
                                    startOffset: l,
                                    endOffset: t,
                                    url: u
                                })
                            }
                        }
                        )),
                        i.length && (i[i.length - 1].endOffset = t),
                        i
                    }(i, o, t, n);
                    ju({
                        hasPart: a
                    })
                }(e.config, n, i),
                t.fire(Ki, n),
                o()
            } catch (r) {
                i(new re((null == r ? void 0 : r.message) || "",(null == r ? void 0 : r.name) || "","appendVideoMetadata"))
            }
        }
        )),
        get pictureInPicture() {
            return e.backbone.pictureInPictureActive
        },
        get autopause() {
            return !!e.config.embed.autopause
        },
        set autopause(t) {
            e.config.embed.autopause = !!t
        },
        get chromecasting() {
            return !!Pd.currentSession
        },
        get color() {
            var t;
            return e.config.embed.color_two ? e.config.embed.color_two.replace("#", "") : null == (t = e.config.embed.color) ? void 0 : t.replace("#", "")
        },
        get colorOne() {
            var t;
            return null == (t = e.config.embed.color_one) ? void 0 : t.replace("#", "")
        },
        get colorTwo() {
            var t;
            return e.config.embed.color_two ? e.config.embed.color_two.replace("#", "") : null == (t = e.config.embed.color) ? void 0 : t.replace("#", "")
        },
        get colorThree() {
            var t;
            return null == (t = e.config.embed.color_three) ? void 0 : t.replace("#", "")
        },
        get colorFour() {
            var t;
            return null == (t = e.config.embed.color_four) ? void 0 : t.replace("#", "")
        },
        set color(e) {
            C(e, $r, "setColor")
        },
        set colorOne(e) {
            C(e, Yr, "setColorOne", [$r, Kr])
        },
        set colorTwo(e) {
            C(e, $r, "setColorTwo", [Yr])
        },
        set colorThree(e) {
            C(e, Kr, "setColorThree", [Yr])
        },
        set colorFour(e) {
            C(e, qr, "setColorFour")
        },
        get cuePoints() {
            return e.backbone.cuePoints.map((e => ({
                time: e.time,
                data: e.data,
                id: e.id
            })))
        },
        get currentTime() {
            return e.currentTime
        },
        set currentTime(n) {
            if (n = parseFloat(n),
            isNaN(n) || n < 0 || n > e.config.video.duration)
                throw new re(`Seconds must be a positive number less than the duration of the video (${Cr(e.config.video.duration)}).`,"RangeError","setCurrentTime");
            return t.fire(Pr._seek),
            e.config.embed.on_site || (e.progressController.maxPlayedTime = n),
            t.fire(Vt, n),
            t.fire(Oo),
            o < 3 ? null : new Promise((e => {
                t.once(E.SEEKED, ( ({currentTime: t}) => {
                    e(t)
                }
                ))
            }
            ))
        },
        get duration() {
            return Cr(e.config.video.duration)
        },
        get ended() {
            return !!e.backbone.ended
        },
        get loop() {
            return !!e.config.embed.loop
        },
        set loop(e) {
            t.fire(Ft, e)
        },
        set muted(e) {
            t.fire(xt, e, !0)
        },
        get muted() {
            return e.backbone.muted || 0 === g()
        },
        get paused() {
            return !e.backbone || !("paused"in e.backbone) || !!e.backbone.paused
        },
        get buffered() {
            return Qu(e.backbone.buffered)
        },
        get played() {
            return Qu(e.backbone.played)
        },
        get seekable() {
            return Qu(e.backbone.seekable)
        },
        get seeking() {
            return e.backbone.seeking
        },
        get playbackRate() {
            return e.backbone ? e.backbone.playbackRate : 1
        },
        set playbackRate(n) {
            if (!e.config.embed.settings.speed)
                throw new re("Setting the playback rate is not enabled for this video.","Error","setPlaybackRate");
            if (isNaN(n) || n > 2)
                throw new re("Playback rate should be a number below or equal to 2.","RangeError","setPlaybackRate");
            t.fire(pn, n)
        },
        get remotePlaybackAvailability() {
            return e.backbone.externalDisplayAvailable
        },
        get remotePlaybackState() {
            return e.backbone.externalDisplayActive ? "connected" : "disconnected"
        },
        get textTracks() {
            return (e.backbone ? e.backbone.video.textTracks : []).map((e => ({
                label: e.label,
                language: e.language,
                kind: e.kind,
                mode: e === _ ? "showing" : "disabled"
            })))
        },
        get videoEmbedCode() {
            return e.config.video.embed_code
        },
        get videoHeight() {
            return e.backbone.videoHeight || e.config.video.height
        },
        get videoId() {
            return e.config.video.id
        },
        get videoTitle() {
            return e.config.video.title
        },
        get videoWidth() {
            return e.backbone.videoWidth || e.config.video.width
        },
        get videoUrl() {
            if (!e.config.video.url)
                throw new re("The URL is not available because of the video’s privacy settings.","PrivacyError","getVideoUrl");
            return e.config.video.url
        },
        get volume() {
            return g()
        },
        set volume(e) {
            if (e = parseFloat(e),
            1 === o && (e /= 100),
            isNaN(e) || e < 0 || e > 1)
                throw new re("Volume should be a number between 0 and 1.","RangeError","setVolume");
            p = e;
            var n = !0;
            z.settingVolume || 0 !== e ? t.fire(Bt, e, n) : t.fire(xt, !0, n)
        },
        get qualities() {
            return e.backbone.qualities
        },
        get quality() {
            return e.backbone.quality
        },
        set quality(t) {
            if (!qu(e.config.video.owner))
                throw new re("Setting the quality is not enabled for this video.","Error","setQuality");
            t = t.toLowerCase();
            const n = e.backbone.qualities.map((e => e.id));
            if (!n.includes(t))
                throw new re(`“${t}” is not a valid quality. Valid qualities are: ${n.join(", ")}.`,"TypeError","on");
            e.backbone.quality = t
        },
        _loadVideo: (t, n) => e.loadVideoViaConfig(t, n),
        get _like() {
            return !!e.config.user.liked
        },
        set _like(n) {
            e.config.user.liked !== n && t.fire(co, n)
        },
        get _watchLater() {
            return !!e.config.user.watch_later
        },
        set _watchLater(n) {
            e.config.user.watch_later !== n && t.fire(uo, n)
        },
        get currentChapter() {
            const t = e.backbone.currentChapterID;
            if (!t)
                return null;
            const n = Array.from(e.backbone.chapters)
              , o = n.findIndex((e => t === e.id));
            return {
                startTime: n[o].startTime,
                title: n[o].text,
                index: o + 1
            }
        },
        get chapters() {
            return Array.from(e.backbone.chapters).map(( (e, t) => ({
                startTime: e.startTime,
                title: e.text,
                index: t + 1
            })))
        },
        _addChapter(t, n) {
            if (t = parseFloat(t),
            isNaN(t) || t < 0 || t > e.config.video.duration)
                throw new re(`Chapter timecode must be positive number less than the duration of the video (${Cr(e.config.video.duration)}).`,"RangeError","_addChapter");
            try {
                e.backbone.addChapter(t, n)
            } catch (He) {
                if ("ChaptersNotSupported" === He.name)
                    throw new re(He.message,"UnsupportedError","_addChapter");
                throw new re("Unable to add chapter","InvalidChapter","_addChapter")
            }
        },
        _removeChapter(t) {
            let n;
            try {
                n = e.backbone.chapters.getCueById(t)
            } catch (He) {
                throw new re("Chapters are not supported in this browser.","UnsupportedError","_removeChapter")
            }
            if (!n)
                throw new re("Chapter was not found.","InvalidChapter","_removeChapter");
            try {
                e.backbone.removeChapter(n)
            } catch (He) {
                if ("ChaptersNotSupported" === He.name)
                    throw new re("Chapters are not supported in this browser.","UnsupportedError","_removeChapter");
                throw new re("Unable to remove chapter","InvalidChapter","_removeChapter")
            }
        },
        _addCard(e) {
            t.fire(un, e)
        },
        _removeCard(e) {
            t.fire(_n, e)
        },
        _setOutro(n, o) {
            e.config.embed.outro !== n ? (t.fire(nn),
            setTimeout(( () => {
                e.config.embed.outro = n,
                t.fire(tn, n, o)
            }
            ), 400)) : t.fire(tn, n, o)
        },
        _hideOutro() {
            t.fire(nn)
        },
        _fireEvent(...e) {
            t.fire.apply(null, e)
        },
        _setEmbedEditor(t) {
            e.config.embed.editor = !!t
        },
        _setLiveEventSettings(n) {
            e.config.video.live_event && (Object.keys(n).forEach((o => {
                let i = n[o];
                i = "object" == typeof i ? i : Number(i),
                e.config.video.live_event.settings[o] = i,
                t.fire(Uo, o, i),
                t.fire($.SETTINGS_UPDATED, o, i)
            }
            )),
            t.fire(xo, !1, e.config))
        },
        _setEmbedSettings(n) {
            Object.keys(n).forEach((o => {
                let r = n[o];
                r = "object" == typeof r ? r : Number(r),
                "badge" === o && (r ? r = i : i = e.config.embed.settings.badge),
                e.config.embed.settings[o] = r,
                t.fire(Ko, o, r)
            }
            )),
            t.fire(xo, !1, e.config)
        },
        _setEmbedSetting(n, o) {
            o = "object" == typeof o ? o : Number(o),
            "badge" === n && (o ? o = i : i = e.config.embed.settings.badge),
            e.config.embed.settings[n] = o,
            t.fire(Ko, n, o),
            t.fire(xo, !1, e.config)
        },
        _setCreateInteractive(n, o) {
            e.config.embed.create_interactive = n,
            e.config.embed.interactive = o,
            t.fire(qo, n, e.config),
            t.fire(xo, !1, e.config)
        },
        _setOTTVideoMetadata(n) {
            var o;
            null != (o = e.config.request.flags) && o.ott && (e.ottVideoMetadata = n,
            t.fire(zo, n))
        },
        _toggleDebugPanel() {
            t.fire(yo)
        },
        _overrideControlbarBehavior(e) {
            t.fire(rn, e)
        },
        _setControlbarVisibility(e) {
            t.fire(on, e)
        },
        get cameraProps() {
            const t = e.backbone.getEffectByName("ThreeSixtyEffect");
            if (e.backbone && !t)
                throw new re("Camera props are not available in the current player.","UnsupportedError","getCameraProps");
            return t.cameraProps
        },
        set cameraProps(t) {
            const n = e.backbone.getEffectByName("ThreeSixtyEffect");
            if (e.backbone && !n)
                throw new re("Camera props are not available in the current player.","UnsupportedError","setCameraProps");
            try {
                n.cameraProps = t
            } catch (He) {
                throw new re(He.message,He.name,"setCameraProps")
            }
        },
        get _fieldOfView() {
            const t = e.backbone.getEffectByName("ThreeSixtyEffect");
            if (e.backbone && !t)
                throw new re("Field of view is not available in the current player.","UnsupportedError","getFieldOfView");
            return t.fieldOfView
        },
        set _fieldOfView(t) {
            const n = e.backbone.getEffectByName("ThreeSixtyEffect");
            if (e.backbone && !n)
                throw new re("Field of view is not available in the current player.","UnsupportedError","setFieldOfView");
            n.fieldOfView = t
        },
        get _coordinates() {
            const t = e.backbone.getEffectByName("ThreeSixtyEffect");
            if (e.backbone && !t)
                throw new re("Coordinates are not available in the current player.","UnsupportedError","getCoordinates");
            return t.currentCoordinates
        },
        set _coordinates(t) {
            const n = e.backbone.getEffectByName("ThreeSixtyEffect");
            if (e.backbone && !n)
                throw new re("Coordinates are not available in the current player.","UnsupportedError","setCoordinates");
            try {
                n.currentCoordinates = t
            } catch (He) {
                throw new re(He.message,"RangeError","setCoordinates")
            }
        },
        _setChromecastUI(e) {
            const t = Pd.currentSession;
            t && ce(e) && t.sendMessage(Ad, {
                action: "setCustomUIStyles",
                value: e
            })
        },
        get _controlSelectors() {
            return {
                details: `.${ea.VP_TITLE}`,
                sidedock: `.${ea.VP_SIDEDOCK}`,
                controls: `.${ea.VP_CONTROLS}`,
                customLogo: `.${ea.CUSTOM_LOGO}`
            }
        },
        get _controlAreas() {
            const t = e.element.offsetWidth
              , n = e.element.offsetHeight
              , o = 10
              , i = {
                get details() {
                    const e = pr(document.querySelector(".headers > h1"))
                      , t = pr(document.querySelector(".sub-title"))
                      , n = pr(document.querySelector(".vp-portrait"))
                      , i = Math.max(e.width, t.width) + n.width
                      , r = Math.max(n.height, e.height + t.height);
                    return {
                        top: o,
                        left: o,
                        width: Math.max(200, i),
                        height: Math.max(60, r)
                    }
                },
                get sidedock() {
                    return {
                        top: o,
                        left: t - o - 36,
                        width: 36,
                        height: 118
                    }
                },
                get controls() {
                    const e = i.customLogo
                      , r = Math.max(60, e.height);
                    return {
                        height: r,
                        top: n - o - r,
                        left: o,
                        width: t - 20
                    }
                },
                get customLogo() {
                    const e = document.querySelector(".custom-logo")
                      , i = e ? pr(e) : {
                        width: 0,
                        height: 0
                    };
                    return {
                        top: n - o - i.height,
                        left: t - o - i.width,
                        width: i.width,
                        height: i.height
                    }
                }
            };
            return i
        },
        set _lowLatencyMode(t) {
            e.backbone.lowLatencyMode = t
        },
        get _lowLatencyMode() {
            return e.backbone.lowLatencyMode
        },
        get _presentationDelay() {
            return e.backbone.presentationDelay
        },
        set _presentationDelay(t) {
            e.backbone.presentationDelay = t
        },
        get _liveLatency() {
            return e.backbone.latency
        },
        get _downloadSpeed() {
            return e.backbone.downloadSpeed
        },
        get _backbone() {
            return e.backbone
        },
        _lockPlayback() {
            e.progressController.lockPlayback()
        },
        _unlockPlayback() {
            e.progressController.unlockPlayback()
        },
        addEventListener(...e) {
            T.on.apply(T, e)
        },
        removeEventListener(...e) {
            T.off.apply(T, e)
        },
        seekTo(e) {
            T.currentTime = e
        },
        changeColor(e) {
            T.color = e
        }
    };
    const y = {
        addCuePoint: ({time: e, data: t}) => T.addCuePoint(e, t),
        enableTextTrack({language: e, kind: t=null}) {
            T.enableTextTrack(e, t)
        }
    };
    function L(e, t) {
        n && n.emit(e, t),
        l.fire(e, t)
    }
    const A = (e, t) => (...n) => {
        const o = t ? t.apply(void 0, n) : void 0;
        L(e, o)
    }
    ;
    function S({currentTime: e, duration: t, timeProgress: n}) {
        return {
            seconds: Cr(e),
            percent: Cr(n),
            duration: Cr(t)
        }
    }
    function I(e) {
        return {
            playbackRate: e
        }
    }
    function O() {
        L(kr.LOADED, u ? null : (u = !0,
        {
            id: e.config.video.id
        }))
    }
    function P(e) {
        return d = e,
        N(function(e) {
            switch (e) {
            case "BrowserNotSupported":
            case "FilesNotPlayable":
            case "MediaSrcNotSupportedError":
                return new re("This video is not supported in this browser.","NotSupportedError");
            case "FileError":
                return new re("There was an error loading the files for this video.","FileError")
            }
            return new re("An error occurred during playback.","PlaybackError")
        }(d))
    }
    function N(e) {
        let t = {
            message: "An error occurred.",
            name: "Error",
            method: e.source
        };
        return "MessageApiError" === e.constructorName && (t = {
            message: e.message,
            name: e.name,
            method: e.source
        }),
        t
    }
    return function() {
        var e;
        let t = new URL(window.location.href);
        m = !!t.searchParams.get("fromLoadVideo"),
        v = (null == (e = t.searchParams.get("listeners")) ? void 0 : e.split(",")) || [],
        (m || v.length) && (t.searchParams.delete("fromLoadVideo"),
        t.searchParams.delete("listeners"))
    }(),
    function() {
        const o = e.config.embed.on_site;
        o && !Os(e.element) || (f(e.config.embed.api),
        n = new ae({
            hidePrivateMethods: !o
        }),
        n.configureClient(window.parent, "*"),
        n.filter((function() {
            return le()
        }
        )),
        n.listeners = Ar(kr).reduce(( (e, t) => r(r({}, e), {}, {
            [t]: !1
        })), {}),
        v.length ? v.forEach((e => {
            n.listeners[e] = !0
        }
        )) : Ju.forEach((e => n.listeners[e] = !0)),
        n.filter((e => n.listeners[e])),
        t.on(Xi, ( (e, t, o) => {
            n.addAllowedActor(e, null == t ? void 0 : t.contentWindow, o)
        }
        )))
    }(),
    function() {
        if (!n)
            return;
        const t = Fu({}, T, y);
        n.extendMethods(t),
        n.hooks({
            logError(e) {
                "InternalError" !== e.name && L(kr.ERROR, N(e))
            },
            parseMessage(e) {
                if (!e || "" === e)
                    return {};
                if (ce(e))
                    return f(3),
                    e;
                try {
                    const t = JSON.parse(e);
                    return f(2),
                    t
                } catch (t) {
                    return f(null),
                    L(kr.ERROR, "The Vimeo Froogaloop v1 API is no longer supported.\n Please follow the upgrade instructions here: https://goo.gl/mueGRR"),
                    {}
                }
            },
            buildMessage(t) {
                var n;
                null != (n = e.config.embed) && n.player_id && (t.player_id = e.config.embed.player_id);
                try {
                    2 === o && (t = function(e) {
                        if (e.event) {
                            for (const t in Mr)
                                if (Mr[t] === e.event) {
                                    e.event = t;
                                    break
                                }
                            "cuechange" === e.event && (e.data.text = e.data.cues[0].text,
                            e.data.html = e.data.cues[0].html,
                            delete e.data.cues)
                        }
                        return JSON.stringify(e)
                    }(t)),
                    ce(t) && "ready" === t.event && (t = JSON.stringify(t))
                } catch (He) {}
                return t
            }
        })
    }(),
    t.on(b.BUFFER_STARTED, A(kr.BUFFER_START)),
    t.on(b.BUFFER_ENDED, A(kr.BUFFER_END)),
    t.on(b.CUE_POINT, A(kr.CUEPOINT, (function({time: e, data: t, id: n}) {
        return {
            time: e,
            data: t,
            id: n
        }
    }
    ))),
    t.on(b.NO_SUPPORTED_CDM, A(kr.DRM_INIT_FAILED)),
    t.on(k, A(kr.CUE_CHANGE, (function(e, t=[]) {
        const {language: n=null, label: o=null, kind: i=null} = e || {};
        return {
            label: o,
            language: n,
            kind: i,
            cues: t
        }
    }
    ))),
    t.on(Kn, A(kr.CHAPTER_CHANGE, (function(t) {
        const n = Array.from(e.backbone.chapters).findIndex((e => t === e.id));
        return n >= 0 ? {
            startTime: e.backbone.chapters[n].startTime,
            title: e.backbone.chapters[n].text,
            index: n + 1
        } : null
    }
    ))),
    t.on(On, A(kr.ENDED, (function() {
        return c = !1,
        {
            seconds: Cr(e.config.video.duration),
            percent: 1,
            duration: Cr(e.config.video.duration)
        }
    }
    ))),
    t.on(An, A(kr.PAUSE, (function(t) {
        return c = !1,
        {
            seconds: Cr(t),
            percent: Cr(t / e.config.video.duration),
            duration: Cr(e.config.video.duration)
        }
    }
    ))),
    t.on(kn, A(kr.PLAYBACK_RATE_CHANGE, I)),
    t.on(kn, A(kr.RATE_CHANGE, I)),
    t.on(Jn, A(kr.TEXT_TRACK_CHANGE, (function(e) {
        _ = e;
        const {language: t=null, label: n=null, kind: o=null} = e || {};
        return {
            label: n,
            language: t,
            kind: o
        }
    }
    ))),
    t.on(Pn, A(kr.VOLUME_CHANGE, (function(t) {
        return {
            volume: Cr(t),
            muted: e.backbone.muted
        }
    }
    ))),
    t.on(jn, A(kr.CONTROL_BAR_VISIBILITY_CHANGED, (function(e) {
        return {
            visible: e
        }
    }
    ))),
    t.on(Xn, A(kr.TOAST_VISIBILITY_CHANGED, (function(e) {
        return {
            visible: e
        }
    }
    ))),
    t.on(xo, (function(e) {
        p && setTimeout((function() {
            var e = !0;
            z.settingVolume || 0 !== p ? t.fire(Bt, p, e) : t.fire(xt, !0, e)
        }
        ), 0),
        e && O()
    }
    )),
    t.on(Tn, (function(e) {
        const t = P(e);
        s && L(kr.ERROR, t)
    }
    )),
    t.on(ao, A(kr.FULLSCREENCHANGE, (function() {
        return {
            fullscreen: !0
        }
    }
    ))),
    t.on(so, A(kr.FULLSCREENCHANGE, (function() {
        return {
            fullscreen: !1
        }
    }
    ))),
    t.on(Nn, A(kr.QUALITY_CHANGE, (function(e) {
        return {
            quality: e
        }
    }
    ))),
    t.on(Oi, A(kr.AD_STARTED)),
    t.on(yi, A(kr.AD_COMPLETED)),
    t.on(Ai, A(kr.AD_ERROR)),
    t.on(Pi, A(kr.AD_SKIPPED)),
    t.on(Ri, A(kr.AD_ALL_COMPLETED)),
    t.on(Li, A(kr.AD_CLICKED)),
    t.on(Di, A(kr.INTERACTIVE_HOTSPOT_CLICKED, (function({hotspotId: e, customPayloadData: t, actionPreference: n, currentTime: o, action: i}) {
        return {
            hotspotId: e,
            customPayloadData: t,
            actionPreference: n,
            currentTime: o,
            action: i
        }
    }
    ))),
    t.on(wi, A(kr.INTERACTIVE_OVERLAY_PANEL_CLICKED, (function({action: e, actionPreference: t, currentTime: n, customPayloadData: o, overlayId: i, panelId: r}) {
        return {
            action: e,
            actionPreference: t,
            currentTime: n,
            customPayloadData: o,
            overlayId: i,
            panelId: r
        }
    }
    ))),
    t.once(mi, (function() {
        s = !0,
        m ? (O(),
        function(e, t) {
            n && n.emitMethodEvent(e, t)
        }(kr.LOAD_VIDEO, e.config.video.id)) : L(kr.READY),
        d && (L(kr.ERROR, P(d)),
        d = null)
    }
    )),
    t.on($.EVENT_ENDED, A(kr.LIVE_EVENT_ENDED)),
    t.on($.EVENT_STARTED, A(kr.LIVE_EVENT_STARTED)),
    t.on($.STREAM_OFFLINE, A(kr.LIVE_STREAM_OFFLINE)),
    t.on($.STREAM_ONLINE, A(kr.LIVE_STREAM_ONLINE)),
    t.on(q.CAMERA_CHANGE, A(kr.CAMERA_CHANGE, (function(e) {
        return e
    }
    ))),
    t.on(q.MOTION_END, A(kr.MOTION_END)),
    t.on(q.MOTION_START, A(kr.MOTION_START)),
    t.on(q.WEBVR_HARDWARE_AVAILABLE, A(kr.WEBVR_HARDWARE_AVAILABLE)),
    t.on(q.WEBVR_ENTER, A(kr.ENTER_WEBVR)),
    t.on(q.WEBVR_EXIT, A(kr.EXIT_WEBVR)),
    t.on(q.SPATIAL_UNSUPPORTED, A(kr.SPATIAL_UNSUPPORTED)),
    t.on(E.PLAY, A(kr.PLAY, (function(t) {
        return c ? null : (c = !0,
        {
            seconds: Cr(t),
            percent: Cr(t / e.config.video.duration),
            duration: Cr(e.config.video.duration)
        })
    }
    ))),
    t.on(E.PLAYING, A(kr.PLAYING, (function() {
        return c ? {
            seconds: Cr(e.currentTime),
            percent: Cr(e.currentTime / e.config.video.duration),
            duration: Cr(e.config.video.duration)
        } : null
    }
    ))),
    t.on(E.PROGRESS, A(kr.PROGRESS, (function({loaded: e, duration: t, loadProgress: n}) {
        let i = {
            seconds: Cr(e),
            percent: Cr(n),
            duration: Cr(t)
        };
        return o < 3 && (i.bytesLoaded = -1,
        i.bytesTotal = -1),
        i
    }
    ))),
    t.on(E.SEEKING, A(kr.SEEKING, S)),
    t.on(E.SEEKED, A(kr.SEEKED, S)),
    t.on(E.TIME_UPDATE, A(kr.TIME_UPDATE, (function({currentTime: e, duration: t, timeProgress: n}) {
        return {
            seconds: Cr(e),
            percent: Cr(n),
            duration: Cr(t)
        }
    }
    ))),
    t.on(E.LOADED_METADATA, A(kr.LOADED_METADATA)),
    t.on(E.DURATION_CHANGE, A(kr.DURATION_CHANGE, (function(t) {
        return {
            duration: e.backbone.duration
        }
    }
    ))),
    t.on(E.WAITING, A(kr.WAITING)),
    t.on(E.LOADED_DATA, A(kr.LOADED_DATA)),
    t.on(E.LOAD_START, A(kr.LOAD_START)),
    t.on(E.RESIZE, A(kr.RESIZE, (function() {
        return {
            videoWidth: e.backbone.videoWidth,
            videoHeight: e.backbone.videoHeight
        }
    }
    ))),
    t.on(E.ENTER_PICTURE_IN_PICTURE, A(kr.ENTER_PICTURE_IN_PICTURE)),
    t.on(E.LEAVE_PICTURE_IN_PICTURE, A(kr.LEAVE_PICTURE_IN_PICTURE)),
    t.on(Sd.connected, A(kr.CHROMECAST_CONNECTED)),
    t.on(fi, A(kr.REMOTE_PLAYBACK_AVAILABILITY_CHANGE, ( () => !0))),
    t.on(hi, A(kr.REMOTE_PLAYBACK_AVAILABILITY_CHANGE, ( () => !1))),
    t.on(Ei, A(kr.REMOTE_PLAYBACK_CONNECT)),
    t.on(gi, A(kr.REMOTE_PLAYBACK_DISCONNECT)),
    t.on(Ht, (function() {
        d = null,
        u = !1
    }
    )),
    t.on(ci, (function(e={}) {
        n && (n.listeners[kr.SPACE_CHANGE] = !0,
        L(kr.SPACE_CHANGE, e))
    }
    )),
    t.fire(pi),
    T
}
function t_(e) {
    return Sr("av01", e) ? "AV1" : Sr("dvh1", e) ? "HEVC_DVH1" : Sr("hvc1", e) ? "HEVC" : Sr("avc1", e) ? "AVC" : e || ""
}
function n_(e) {
    return Sr("mp4a", e) ? "AAC" : Sr("opus", e) ? "OPUS" : e || ""
}
function o_(t, n) {
    const o = function(e) {
        return function() {
            for (var t = [], n = 0; n < arguments.length; n++)
                t[n] = arguments[n];
            try {
                return Promise.resolve(e.apply(this, t))
            } catch (He) {
                return Promise.reject(He)
            }
        }
    }((function({identifier: e, data: {request: n, response: o, extraContext: i}}) {
        const r = o.headers;
        return function(e, t) {
            return e && e.then || (e = Promise.resolve(e)),
            t ? e.then(t) : e
        }(o.arrayBuffer(), (function(a) {
            if ("video" === e.type) {
                const r = t.backbone.representations.reverse()
                  , l = r[e.stream];
                if (!l)
                    return;
                const s = function(e, n, o, i, r, a) {
                    const l = o.headers;
                    delete l[""];
                    let s = {};
                    Object.keys(l).forEach((e => {
                        const t = l[e]
                          , n = e.replace(c, "_");
                        s[n] = t
                    }
                    ));
                    let d = a.slice();
                    return d.forEach((e => {
                        e.profile = String(e.profile || "") || null,
                        e.id = String(e.id || "") || null
                    }
                    )),
                    {
                        host: be(n.data.url),
                        product: as(t.config),
                        duration: n.data.duration,
                        size: i.byteLength,
                        index: e.segment,
                        session_id: t.config.request.session,
                        profile_id: String(r.profile || "") || null,
                        quality: r.quality,
                        streams: d,
                        clip_id: t.config.video.id,
                        headers: s,
                        buffered: Cr(me(t.backbone.currentTime, t.backbone.buffered), 2),
                        request_id: n.data.uuid ? n.data.uuid : "",
                        ttfb: Cc()
                    }
                }(e, n, o, a, l, r);
                let d = s;
                if (i && (d = Ce({
                    extraContext: i
                }, s)),
                t.events.fire(Ni, {
                    name: rs.CHUNK_DOWNLOADED,
                    data: d
                }),
                Math.random() < -1) {
                    const e = function({size: e, duration: t, quality: n}) {
                        return {
                            chunk_request_duration: t,
                            chunk_size: Math.floor(e),
                            quality: n
                        }
                    }(s);
                    oe(rs.CHUNK_DOWNLOADED, e)
                }
                j += a.byteLength,
                Z = s
            }
            "akamai-grn"in r && (B = r["akamai-grn"]),
            function({headers: e, url: t}) {
                const n = Es(e);
                n === fl.CacheMiss ? x = {
                    url: t,
                    edge: !1,
                    tier1: !1,
                    tier2: !1
                } : n === fl.MidCacheHit ? x = {
                    url: t,
                    edge: !1,
                    tier1: !0,
                    tier2: !1
                } : n === fl.EdgeCacheHit && (x = {
                    url: t,
                    edge: !0,
                    tier1: !0,
                    tier2: !1
                })
            }(o);
            let l = {};
            B && (l.akamai_reference_id = B),
            l.manifest_load_durations = t.backbone.manifestLoadDurations,
            l.successful_segment_count = t.backbone.successfulSegments.length,
            l.failed_segment_count = t.backbone.failedSegments.length,
            F = l
        }
        ))
    }
    ));
    let r, a, l;
    const s = new WeakMap
      , c = new RegExp("-","g");
    let d, _, p = null, m = null, v = !1, f = !1, g = !1, C = "auto", T = {}, y = {}, A = null, S = null, I = null, O = [], P = null, R = {}, N = !1, D = !1, w = !1, k = 0, M = 0, V = 0, B = null, x = null, H = !1, F = null, G = null, W = null, Y = !1, z = !1, j = 0, X = 0, Z = null, Q = "", J = ve;
    function ee() {
        const e = s.get(t.backbone.videoElement);
        e ? ({_videoMonitor: a, _metricsBufferTracker: l} = e) : (l = new fe,
        a = new _e(t.backbone.videoElement,oe),
        ne(),
        s.set(t.backbone.videoElement, {
            _videoMonitor: a,
            _metricsBufferTracker: l
        }))
    }
    function ne() {
        const e = l;
        a.customizeHooks({
            bufferTracker: e,
            videoBufferCheck() {
                t.events.on(b.BUFFER_STARTED, ( () => {
                    v && (Y || H || (H = !0,
                    e.trackBufferStart(a.logBufferStart, {
                        lower_profile_available: t.backbone.isLowerProfileAvailable
                    })))
                }
                )),
                t.events.on(b.BUFFER_ENDED, ( () => {
                    v && H && (H = !1,
                    e.trackBufferEnd(a.logBufferEnd, {
                        cdn_data: x
                    }),
                    e.resetLastBufferTime())
                }
                ))
            },
            addEventData(e) {
                const t = z;
                switch (z = !1,
                e) {
                case rs.VIDEO_START_TIME:
                    return F;
                case rs.VIDEO_SEEK:
                    const e = G;
                    return G = null,
                    e;
                case rs.VIDEO_PLAYED:
                case rs.VIDEO_PAUSED:
                    return {
                        api_call: t
                    };
                case rs.VIDEO_EXIT:
                    return {
                        bytes_loaded: j
                    }
                }
                return null
            },
            customMinuteTracker: {
                shouldCount: () => {
                    var e;
                    return t.backbone.isLive() && (null == (e = t.config.video.live_event) ? void 0 : e.dvr) && !t.backbone.atLiveEdge
                }
                ,
                onCount: e => {
                    X = e
                }
            }
        }),
        a.initHooks()
    }
    function oe(o, l={}) {
        (function(e) {
            var n, o, i, r;
            if (199633270 === (null == (n = t.config.video) || null == (n = n.owner) ? void 0 : n.id))
                return Math.random() > .001;
            switch (e) {
            case rs.VIDEO_SEEK:
            case rs.VIDEO_SEEKED:
                return (null == (o = t.config.embed) ? void 0 : o.loop) || (null == (i = t.config.embed) || null == (i = i.settings) ? void 0 : i.background);
            case rs.VIDEO_PLAYBACK_RATE_CHANGED:
                return null == (r = t.config.video.live_event) ? void 0 : r.low_latency;
            case rs.VIDEO_PLAYBACK_ERROR && (null == e ? void 0 : e.error_type) === b.MEDIA_CAPABILITY_STREAMS_UNSUPPORTED:
                return Nc(.1);
            default:
                return !1
            }
        }
        )(o) || (l = Object.assign(a ? a.globalProperties() : {}, Object.assign(function() {
            var e, o, r, a, l;
            const s = {
                autoplay: 1 === t.config.embed.autoplay,
                background: !!t.config.embed.settings.background,
                clip_id: t.config.video.id,
                context: t.config.embed.context,
                device_pixel_ratio: window.devicePixelRatio || 1,
                drm: !!t.config.request.drm,
                embed: !t.config.embed.on_site,
                has_sd_drm_fallback: !(null == (e = t.config.request.drm) || !e.fallback_asset),
                is_mod: !!t.config.user.mod,
                is_spatial: !(!i.spatialPlayback || !t.config.video.spatial),
                looping: !!t.config.embed.loop,
                owner_id: null == (o = t.config.video) || null == (o = o.owner) ? void 0 : o.id,
                product: as(t.config),
                referrer: t.config.request.referrer,
                session_id: t.config.request.session,
                version: Qd(t.config),
                version_backend: t.config.request.build.backend,
                viewer_id: null == (r = t.config.user) ? void 0 : r.id,
                viewer_team_id: null == (a = t.config.user) ? void 0 : a.team_id,
                viewer_team_origin_user_id: null == (l = t.config.user) ? void 0 : l.team_origin_user_id,
                vuid: Ms("vuid"),
                fps: t.config.video.fps
            };
            var c;
            return t.config.video.owner && (s.account_type = t.config.video.owner.account_type),
            t.config.embed.api && (s.api_version = t.config.embed.api),
            t.config.embed.app_id && (s.app_id = String(t.config.embed.app_id)),
            t.config.video.privacy && (s.privacy = t.config.video.privacy),
            n.get(Hd) && (s.live_session_id = null == (c = t.config.video.live_event) ? void 0 : c.id),
            s
        }(), function() {
            var n, o, i, r;
            const a = t.backbone.video ? t.backbone.video.currentFile : {}
              , l = function() {
                const n = {}
                  , o = h()
                  , i = he("asc")
                  , r = t.backbone.currentScannerName
                  , a = r === Ee
                  , l = r === ge
                  , s = t.backbone.isLive();
                let c = [];
                l && (c = u(t.config, "request.files.progressive") || u(t.config, "request.files.hls") || []),
                a && (c = u(t.config, "request.files.dash.streams", [])),
                s && (c = t.backbone.video.currentFile.mime === Mt.dashMpd ? u(t.config, "request.files.dash.streams", []) : u(t.config, "request.files.hls.streams", []));
                const d = Array.from(c).sort(i).map((e => e.profile));
                let _ = -1
                  , p = 0
                  , m = null;
                if (Object.keys(y).forEach((e => {
                    const t = d.indexOf(parseInt(e, 10));
                    t > _ && (_ = t);
                    const n = y[e].reduce(( (e, t) => ((t.end || o) - t.start) / 1e3 + e), 0);
                    n > p && (p = n,
                    m = e)
                }
                )),
                n.highest_profile = d[_],
                n.highest_available_profile = d[d.length - 1],
                n.most_used_profile = m,
                (a || s) && O) {
                    n.max_speed = Math.round(Math.max.apply(Math, e(O))) / 1e3,
                    n.min_speed = Math.round(Math.min.apply(Math, e(O))) / 1e3;
                    const t = O.reduce(( (e, t) => e + t), 0);
                    n.average_speed = Math.round(t / O.length) / 1e3
                }
                return n
            }();
            let {mime: s=Mt.h264, metadata: {profile: c=null}={}} = a
              , d = !1
              , v = !1;
            switch (s) {
            case Mt.dash:
                0 === a.restrictedStreamIndexes.length && (d = !0),
                u(t.config, "request.files.dash.separate_av") && (v = !0),
                c = T ? T.profile : null;
                break;
            case Mt.hls:
                d = !0
            }
            let f = {
                audio_bitrate: Math.round(t.backbone.getBitrateAtTime(t.backbone.currentTime, "audio", "average") / 1e3),
                audio_provenance: ie(),
                auto: d,
                average_speed: l.average_speed || 0,
                cdn: a.metadata ? a.metadata.cdn : "akamai",
                delivery: "live" !== Dr[s] ? Dr[s] : "dash",
                display: t.expose.pictureInPicture ? "pip" : t.expose.fullscreen ? "fs" : t.backbone.videoElement.webkitCurrentPlaybackTargetIsWireless ? "airplay" : null,
                drm_cdm: Q,
                drm_mode: J,
                dropped_frame_percent: V,
                event_time: p + pe(m),
                fullscreen: D,
                is_visible: null === (n = null == (o = _) ? void 0 : o.isInView) || void 0 === n || n,
                picture_in_picture: w,
                highest_available_profile: l.highest_available_profile ? String(l.highest_available_profile) : null,
                highest_profile: l.highest_profile ? String(l.highest_profile) : null,
                max_speed: isFinite(l.max_speed) ? l.max_speed : 0,
                mime: a.mime || null,
                min_speed: isFinite(l.min_speed) ? l.min_speed : 0,
                most_used_profile: l.most_used_profile ? String(l.most_used_profile) : null,
                profile_id: c ? String(c) : null,
                codec: t_(null == t.backbone.getCurrentStream || null == (i = t.backbone.getCurrentStream("video")) ? void 0 : i.codecs),
                audio_codec: n_(null == t.backbone.getCurrentStream || null == (r = t.backbone.getCurrentStream("audio")) ? void 0 : r.codecs),
                quality: T ? T.quality : null,
                quality_downswitch_count: M,
                quality_upswitch_count: k,
                separate_av: v,
                target_profile_id: W,
                video_bitrate: Math.round(t.backbone.getBitrateAtTime(t.backbone.currentTime, "video", "average") / 1e3),
                video_duration: Cr(t.config.video.duration)
            };
            if (t.backbone.isLive()) {
                var E;
                void 0 !== t.backbone.latency && (f.latency = t.backbone.latency),
                void 0 !== t.backbone.lowLatencyMode && (f.is_low_latency = t.backbone.lowLatencyMode);
                const e = !(null == (E = t.config.video.live_event) || !E.dvr);
                f.dvr = e,
                e && (f.in_dvr_mode = e && !t.backbone.atLiveEdge,
                f.dvr_minutes_watched = X)
            }
            if (t.config.video.ecdn) {
                const e = t.config.video.ecdn.ecdn_provider
                  , {ecdnBytesByCdn: n, ecdnBytesPeered: o, ecdnPeers: i} = Ss(e);
                f.ecdn = !0,
                f.ecdn_provider = e,
                f.ecdn_bytes_via_cdn = n,
                f.ecdn_bytes_via_peering = o,
                f.ecdn_peers = i
            }
            return f
        }(), (t => {
            const n = ["example", "live_test"]
              , o = t.config.request.ab_tests || {}
              , i = Array.isArray(t.abTests) ? t.abTests : []
              , r = Object.keys(o).filter((e => !n.includes(e))).map((e => ({
                test: e,
                group: o[e].group
            })));
            return {
                ab_tests: [].concat(e(r), e(i))
            }
        }
        )(t)), l),
        l.name = o,
        t.events.fire(Ni, {
            name: o,
            data: l
        }),
        r.log(l).catch((e => {}
        )))
    }
    function ie() {
        if (!t.config.request.audio_tracks)
            return null;
        let e = t.backbone.audioTracks.find((e => !!e.active));
        if (!e)
            return null;
        if (e.provenance)
            return e.provenance;
        const n = t.config.request.audio_tracks.filter((t => t.language === e.language));
        return 1 === n.length ? n[0].provenance : null
    }
    function re(e="") {
        return e ? e.split("\n").map((e => e.trim())).join(" ") : ""
    }
    function ae(e, t={
        final: !0
    }, n=null) {
        const o = {
            error_type: e,
            error_reason: n
        };
        a.handleExternalError(o, t)
    }
    m = de(),
    p = t.config.request.timestamp,
    r = new te(function() {
        const e = `?beacon=1&session-id=${t.config.request.session}`;
        return t.config.request.urls.fresnel + e
    }()),
    t.events.on(Tn, ae),
    t.events.on(Ht, (function() {
        N = !1
    }
    )),
    t.events.on(Vt, (function() {
        Y = !0
    }
    )),
    t.events.on(ao, (function() {
        D = !0,
        oe(rs.VIDEO_FULLSCREEN_CHANGE)
    }
    )),
    t.events.on(so, (function() {
        D = !1,
        oe(rs.VIDEO_FULLSCREEN_CHANGE)
    }
    )),
    t.events.on(E.ENTER_PICTURE_IN_PICTURE, (function() {
        w = !0,
        oe(rs.VIDEO_PICTURE_IN_PICTURE_CHANGE)
    }
    )),
    t.events.on(E.LEAVE_PICTURE_IN_PICTURE, (function() {
        w = !1,
        oe(rs.VIDEO_PICTURE_IN_PICTURE_CHANGE)
    }
    )),
    t.events.on(xo, (function() {
        p = t.config.request.timestamp,
        m = de(),
        v = !1,
        f = !1,
        g = !1,
        C = "auto",
        T = {},
        y = {},
        A = null,
        S = null,
        I = null,
        O = [],
        P = null,
        R = {},
        N = !1,
        D = !1,
        k = 0,
        M = 0,
        V = 0,
        x = null,
        W = null,
        j = 0,
        X = 0,
        a && (a.reset(),
        ne())
    }
    )),
    t.events.on(Mn, (function() {
        G = {
            seek_type: "nudge"
        }
    }
    )),
    t.events.on(qn, (function(e) {
        const t = null == e ? void 0 : e.seekType;
        G = {
            seek_type: t
        }
    }
    )),
    t.events.on($n, (function(e) {
        G = {
            seek_type: `chapter-${e}`
        }
    }
    )),
    t.events.on(Mi, (function(e) {
        G = {
            seek_type: e.type
        }
    }
    )),
    t.events.on(ki, (function(e) {
        G = {
            seek_type: e.type,
            seek_action: e.action
        }
    }
    )),
    t.events.on(L, (function() {
        N || Pd.isCastConnected || t.performDelegateAction(su, ( (e, t={}) => {
            N = !0,
            d.then(( () => a.logStartRequest())).catch(( () => {}
            ))
        }
        ))
    }
    )),
    t.events.on(ho, (function(e) {
        e === Wd && oe(rs.SLATE_DISPLAYED, {
            slate_type: Wd
        })
    }
    )),
    t.events.on(kn, (function(e, t) {
        oe(rs.VIDEO_PLAYBACK_RATE_CHANGED, {
            previous_playback_rate: t
        })
    }
    )),
    t.events.on(Gt, (function(e) {
        t.backbone.video.currentFile.mime === Mt.dash && ("auto" === e || f ? "auto" === e && f && !g && (oe(rs.VIDEO_SWITCH_BACK_TO_AUTO, {
            quality: C,
            auto: 1
        }),
        g = !0) : (oe(rs.VIDEO_SWITCH_FROM_AUTO, {
            quality: e,
            auto: 0
        }),
        f = !0),
        C = e)
    }
    )),
    t.events.on(Xt, (function(e) {
        P !== e && (P = e,
        oe(rs.CAPTIONS_ENABLED, {
            captions_id: String(e)
        }))
    }
    )),
    t.events.on(Zt, (function() {
        P && (P = null,
        oe(rs.CAPTIONS_DISABLED))
    }
    )),
    t.events.on(Sd.connected, (function() {
        oe(rs.CHROMECAST_CONNECTED)
    }
    )),
    t.events.on(Sd.disconnected, (function() {
        oe(rs.CHROMECAST_DISCONNECTED)
    }
    )),
    t.events.on(b.STREAM_CHANGE, (function(e, t, n, o) {
        var i;
        T = e;
        const r = e.profile ? e.profile : e.id
          , a = h();
        if (y[r] = y[r] || [],
        A) {
            const e = y[A].length - 1;
            y[A][e] && (y[A][e].end = a)
        }
        S && (n[t].bitrate > S ? k += 1 : M += 1),
        y[r].push({
            start: a
        }),
        R[r] = {
            bitrate: n[t].bitrate,
            width: n[t].width,
            height: n[t].height
        };
        let l = {
            previous_audio_bitrate: I / 1e3,
            previous_video_bitrate: S / 1e3,
            previous_profile_id: String(A),
            reason: null == o ? void 0 : o.reasonForSwitch
        };
        r.toString() === (null == (i = Z) ? void 0 : i.profile_id) && (Z.headers.akamai_request_bc || Z.headers.x_cache) && (l.cache_hit = Es(Z.headers)),
        oe(rs.VIDEO_STREAM_CHANGE, l),
        A = r,
        S = n[t].bitrate,
        I = n[t].audioBitrate
    }
    )),
    t.events.on(b.STREAM_TARGET_CHANGE, (function(e) {
        e && (W = String(e.profile || "") || null)
    }
    )),
    t.events.on(E.PLAYING, (function() {
        Y = !1
    }
    )),
    t.events.once(wn, (function() {
        v = !0
    }
    )),
    t.events.on(Ci, (function() {
        oe(rs.AD_BUFFERING)
    }
    )),
    t.events.on(yi, (function() {
        oe(rs.AD_COMPLETE)
    }
    )),
    t.events.on(Li, (function() {
        oe(rs.AD_CLICKED)
    }
    )),
    t.events.on(Ai, (function(e) {
        oe(rs.AD_ERROR, {
            error_type: e.errorType,
            error_reason: e.errorReason
        })
    }
    )),
    t.events.on(Si, (function() {
        oe(rs.AD_PAUSED)
    }
    )),
    t.events.on(Ii, (function() {
        oe(rs.AD_RESUMED)
    }
    )),
    t.events.on(Oi, (function(e) {
        oe(rs.AD_STARTED, {
            startup_duration: e.time ? Cr(e.time / 1e3, 2) : null
        })
    }
    )),
    t.events.on(Pi, (function() {
        oe(rs.AD_SKIPPED)
    }
    )),
    t.events.on(Sn, (function() {
        i.iPhone && a.setDisplayContext(1)
    }
    )),
    t.events.on(In, (function() {
        i.iPhone && a.setDisplayContext(0)
    }
    )),
    t.events.on(b.DROPPED_FRAMES, (function(e) {
        let t = e.dropped / e.total * 100;
        V = Math.round(100 * t) / 100
    }
    )),
    t.events.on(b.BANDWIDTH, (function({speed: e}) {
        O.push(e),
        O.length > 500 && O.shift()
    }
    )),
    t.events.on(b.MANIFEST_TIMEOUT, (function() {
        oe(rs.VIDEO_MANIFEST_TIMEOUT)
    }
    )),
    t.events.on(b.MANIFEST_LOADED, (function() {
        oe(rs.VIDEO_MANIFEST_LOADED)
    }
    )),
    t.events.on(b.DOWNLOAD_END, o),
    t.events.on(b.DOWNLOAD_TIMEOUT, (function() {
        oe(rs.DOWNLOAD_TIMEOUT)
    }
    )),
    t.events.on(b.DRM_CDM_CHANGE, (function(e) {
        Q = e
    }
    )),
    t.events.on(b.DRM_KEY_SWITCH, (function(e) {
        J = e,
        oe(rs.DRM_KEY_SWITCH)
    }
    )),
    t.events.on(b.SCANNER_CHANGE, (function() {
        x = null
    }
    )),
    t.events.on(b.AV_DURATION_MISMATCH, (function(e) {
        oe(rs.VIDEO_DURATION_MISMATCH, {
            duration_difference: Math.round(100 * e) / 100
        })
    }
    )),
    t.events.on(b.QUOTA_EXCEEDED_ERROR, (function({buffered: e}) {
        let t = {
            error_type: b.QUOTA_EXCEEDED_ERROR
        };
        t.buffered = Cr(me(0, e), 2),
        t.bytes_loaded = j,
        oe(rs.VIDEO_PLAYBACK_ERROR, t)
    }
    )),
    t.events.on(b.DROPPED_FRAME_PERCENT_EXCEEDED, (function() {
        let e = {
            error_type: b.DROPPED_FRAME_PERCENT_EXCEEDED
        };
        oe(rs.VIDEO_PLAYBACK_ERROR, e)
    }
    )),
    t.events.on(b.MEDIA_CAPABILITY_STREAMS_UNSUPPORTED, (function({incompatibleStreams: e, incompatibleStreamsAttributes: t}) {
        const n = ["codecs", "bitrate", "framerate", "quality", "width", "height", "mime_type"];
        e.forEach(( (e, o) => {
            const i = n.reduce(( (t, n) => (t.push(e[n]),
            t)), []).concat(t[o].join(",")).join("|")
              , r = {
                error_type: b.MEDIA_CAPABILITY_STREAMS_UNSUPPORTED,
                error_reason: i
            };
            oe(rs.VIDEO_PLAYBACK_ERROR, r)
        }
        ))
    }
    )),
    t.events.on(b.HLS_JS_ERROR, (function(e) {
        var t;
        const {error: n, fatal: o, type: i, details: r, reason: a} = e
          , {message: l, stack: s} = n
          , c = {
            error_message: l,
            error_type: i,
            error_details: r,
            error_fatal: o,
            error_reason: a || null,
            error_stack: re(s),
            hlsjs_version: (null == (t = window.Hls) ? void 0 : t.version) || "",
            is_error: !0
        };
        oe(rs.HLS_JS_EVENT, c)
    }
    )),
    t.events.on(K.MEDIASESSION_PLAY, (function() {
        oe(rs.MEDIASESSION_PLAY)
    }
    )),
    t.events.on(K.MEDIASESSION_PAUSE, (function() {
        oe(rs.MEDIASESSION_PAUSE)
    }
    )),
    t.events.on(K.MEDIASESSION_SEEK_FORWARD, (function() {
        oe(rs.MEDIASESSION_SEEK_FORWARD)
    }
    )),
    t.events.on(K.MEDIASESSION_SEEK_BACKWARD, (function() {
        oe(rs.MEDIASESSION_SEEK_BACKWARD)
    }
    )),
    t.events.on(K.MEDIASESSION_SEEK_TO, (function() {
        oe(rs.MEDIASESSION_SEEK_TO)
    }
    )),
    t.events.on(Pr._seek, (function() {
        G = {
            seek_type: "api"
        }
    }
    )),
    t.events.on(Pr._play, (function() {
        z = !0
    }
    )),
    t.events.on(Pr._pause, (function() {
        z = !0
    }
    )),
    t.events.on(q.WEBVR_ENTER, (function() {
        oe(rs.ENTER_WEBVR, !0)
    }
    )),
    t.events.on(q.WEBVR_EXIT, (function() {
        oe(rs.EXIT_WEBVR, !0)
    }
    )),
    t.events.on($.STALL_JUMP, (function({msg: e}) {
        ae("livestall", {
            final: !1
        }, e)
    }
    )),
    t.events.on($.LOW_LATENCY_FALLBACK, (function({msg: e}) {
        ae("livefallback", {
            final: !1
        }, e)
    }
    )),
    d = new Promise((e => {
        var n;
        null != (n = t.backbone) && n.video && e(),
        t.events.on(U, e)
    }
    )),
    d.then(ee).catch(( () => {}
    )),
    _ = ue(t.element),
    t.events.on(ti, ee),
    t.events.on(mn, ( () => {
        var e;
        return null == (e = _) ? void 0 : e.cleanup()
    }
    ))
}
let i_ = function() {
    function e() {
        C(this, "player", void 0),
        C(this, "bpSessionInfo", void 0),
        this.player = null,
        this.bpSessionInfo = {
            transcriptId: null,
            transcriptStartTime: null,
            transcriptDefaultLanguage: null,
            leadUuid: null,
            contentType: null,
            vuid: Ms("vuid")
        }
    }
    var t = e.prototype;
    return t.init = function(e) {
        this.player = e,
        this.player.doNotTrackEnabled || (this._initializeSessionData(),
        this._setupEventListeners(),
        this._configure())
    }
    ,
    t._configure = function() {
        const e = this._getBPService()
          , t = this._createBPEvent(Xl.WEB_GLOBAL)
          , n = new Te.Configuration(e,t,null,this.player.config.request.urls.telemetry_base);
        Te.BigPictureClient.configure(n)
    }
    ,
    t._initializeSessionData = function() {
        this._updateSessionData(r({
            vuid: Ms("vuid")
        }, Ys(this.player.config)))
    }
    ,
    t._setupEventListeners = function() {
        this.player.events.on(Fi, ( ({id: e, startTime: t, defaultLanguage: n}) => {
            this._updateSessionData({
                transcriptId: e,
                transcriptStartTime: t,
                transcriptDefaultLanguage: n
            })
        }
        )),
        this.player.events.on(Qi, (e => {
            null != e && e.leadUuid && this._updateSessionData({
                leadUuid: e.leadUuid
            })
        }
        )),
        this.player.events.on(xo, ( () => {
            this._updateSessionData(r({}, Ys(this.player.config)))
        }
        ))
    }
    ,
    t._refreshConfigurationWithVuid = function() {
        if (this.bpSessionInfo.vuid)
            return;
        const e = Ms("vuid");
        e && (this._updateSessionData({
            vuid: e
        }),
        this._configure())
    }
    ,
    t._getBPService = function() {
        let e;
        switch (this.player.config.request.urls.telemetry_base) {
        case Te.Service.FRESNEL_PROD_CN:
            e = Te.Service.FRESNEL_PROD_CN;
            break;
        case Te.Service.EVENTS_PROD:
            e = Te.Service.EVENTS_PROD;
            break;
        case Te.Service.FRESNEL_PROD:
            e = Te.Service.FRESNEL_PROD;
            break;
        default:
            e = Te.Service.FRESNEL_DEV
        }
        return e
    }
    ,
    t._updateSessionData = function(e) {
        Object.assign(this.bpSessionInfo, e)
    }
    ,
    t._bpFieldsTyped = function(e) {
        return e
    }
    ,
    t._getVersion = function(e) {
        return Jl[e]
    }
    ,
    t._getDefaultFieldsForEvent = function(e) {
        var t, n, o, r, a, l;
        const s = this.player.config
          , {user: c, request: d, video: u, embed: _} = s
          , p = (null == (t = this.player.backbone) ? void 0 : t.currentTime) || 0;
        switch (e) {
        case Xl.WEB_GLOBAL:
            return this._bpFieldsTyped({
                user: {
                    subscription_type: c.account_type || null,
                    is_mod: !!c.mod,
                    session_id: d.session || null,
                    teams: c.team_id ? [{
                        team_id: c.team_id,
                        team_role: us(s)
                    }] : [],
                    user_id: c.id || null,
                    vuid: this.bpSessionInfo.vuid || null,
                    flags: d.flags ? Object.keys(d.flags) : null,
                    is_free_trial: !1
                },
                application: {
                    application: "vimeo",
                    vimeo_language: d.lang || "en",
                    product: as(s),
                    build_environment: "production",
                    version: ls()
                },
                platform: {
                    device_language: null !== (n = null == (o = window.navigator) ? void 0 : o.language) && void 0 !== n ? n : "",
                    screen: {
                        dpi: screen.pixelDepth,
                        height: screen.height,
                        width: screen.width,
                        size: `${screen.width} x ${screen.height}`
                    },
                    network: null,
                    platform: "web"
                }
            });
        case Xl.COPY_VIDEO_EMBED_CODE:
            return this._bpFieldsTyped({
                hash: u.unlisted_hash,
                height: u.height,
                is_video_password_protected: u.privacy === Nt,
                product: is.WORKFLOW,
                sizing: _.playsinline ? "fixed" : "responsive",
                video_embed_privacy: u.embed_permission,
                video_id: `${u.id || ""}`,
                video_privacy: u.privacy,
                width: u.width,
                actor_resource_role: null,
                actor_team_role: null,
                entry_page: null,
                is_preset_applied: null,
                location: null,
                page: null,
                path: null,
                team_owner_id: null,
                team_size: null,
                team_subscription_type: null,
                upload_id: null,
                video_app_id: null,
                video_status: null,
                video_type: null
            });
        case Xl.PLAYER_PERFORMANCE_MEASUREMENT:
            return this._bpFieldsTyped({
                module_player: !0,
                device_type: cs(),
                browser: Object.keys(i.browser).find((e => i.browser[e])) || "",
                device_os: ds(),
                iframed: Ps(),
                measurement_type: null,
                measurement_value: null
            });
        case Xl.CHAPTER_SEGMENT_CLICK:
            return this._bpFieldsTyped({
                video_id: u.id,
                team_owner_id: (null == (r = u.owner) ? void 0 : r.id) || 0,
                is_creator_mode: !!c.owner,
                chapter_seek_event_delta: null,
                fragment_no_chapters_at_seek: null,
                is_chapter_seek: null,
                nearest_chapter_start_time: null,
                seek_event_start_time: null,
                total_no_chapters_at_seek: null
            });
        case Xl.CLICK:
            return this._bpFieldsTyped({
                page: Ul(s),
                click_type: null,
                copy: null,
                device_type: null,
                feature: null,
                location: null,
                name: null,
                path: null,
                target: null,
                target_path: null,
                type: null
            });
        case Xl.EMBEDDED_TRANSCRIPT_CLICK:
            return this._bpFieldsTyped({
                video_id: u.id,
                team_owner_id: (null == (a = u.owner) ? void 0 : a.id) || 0,
                total_clip_duration: Cr(u.duration, 2),
                embedded_transcript_session_id: this.bpSessionInfo.transcriptId,
                session_duration: Cr(Ha(this.bpSessionInfo.transcriptStartTime), 2),
                default_transcript_language: this.bpSessionInfo.transcriptDefaultLanguage,
                video_timestamp: Cr(p, 2) || 0,
                copy: null,
                current_transcript_language: null,
                element: null,
                location: null,
                name: null
            });
        case Xl.CLOSED_CAPTIONS_CLICK:
            return this._bpFieldsTyped({
                video_id: u.id,
                video_privacy: u.privacy,
                final_action_reset_all: null,
                has_changed_background: null,
                has_changed_font: null,
                has_changed_window: null,
                has_clicked_background: null,
                has_clicked_window: null,
                has_clicked_customize: null,
                has_clicked_font: null,
                has_customized: null,
                has_reset_all: null,
                language_selected: null,
                has_updated_language: null,
                language_provenance: null,
                prev_language_provenance: null,
                prev_selected_language: null
            });
        case Xl.MULTI_AUDIO_TRACK_CLICK:
            return this._bpFieldsTyped({
                video_id: `${u.id || ""}`,
                video_privacy: u.privacy,
                video_owner_id: `${null == (l = u.owner) ? void 0 : l.id}`,
                page: Ul(s),
                event_name: null,
                has_selected_track: null,
                initial_track: null,
                initial_track_provenance: null,
                track_selected: null,
                track_selected_provenance: null
            });
        case Xl.OPEN_AI_OPTIONS:
            return this._bpFieldsTyped({
                if_uploader: !!c.owner,
                value: null
            });
        case Xl.REACH_TIME_ACTION:
            return this._bpFieldsTyped({
                time_action_id: null
            });
        case Xl.VIEW_HOTSPOT:
            return this._bpFieldsTyped({
                hotspot_id: null
            });
        case Xl.CLICK_HOTSPOT:
            return this._bpFieldsTyped({
                hotspot_id: null,
                overlay_id: null,
                click_action_type: null,
                clickout_id: null
            });
        case Xl.VIEW_OVERLAY:
            return this._bpFieldsTyped({
                overlay_id: null
            });
        case Xl.CLOSE_OVERLAY:
            return this._bpFieldsTyped({
                overlay_id: null,
                dwell_time: null
            });
        case Xl.CLICK_OVERLAY:
            return this._bpFieldsTyped({
                overlay_id: null,
                click_action_type: null,
                clickout_id: null
            });
        case Xl.VIEW_POLL:
            return this._bpFieldsTyped({
                poll_id: null
            });
        case Xl.VOTE_POLL:
            return this._bpFieldsTyped({
                poll_id: null,
                poll_option_id: null,
                is_poll_option_correct: null
            });
        case Xl.SELECT_PLAYER_SHARE:
        case Xl.SELECT_PLAYER_SHARE_COMPLETE:
            return this._bpFieldsTyped({
                ab_group: null
            });
        default:
            return {}
        }
    }
    ,
    t._createEventFields = function(e, t={}) {
        return Object.assign({}, this._getDefaultFieldsForEvent(e), t)
    }
    ,
    t._createBPEvent = function(e, t={}) {
        const n = this._createEventFields(e, t)
          , o = this._getVersion(e);
        return new Te.Event(e,o,n)
    }
    ,
    t._getDefaultFieldsForContext = function(e) {
        var t, n, o, r, a;
        const l = this.player.config
          , {embed: s, user: c, request: d, video: u} = l
          , _ = gs(this.player.backbone)
          , p = this.player.store.get("ui.player.breakpoint")
          , m = this.player.store.get("ui.player.width") || 0
          , v = this.player.store.get("ui.player.height") || 0
          , f = (null == (t = this.player.backbone) ? void 0 : t.currentTime) || 0;
        switch (e) {
        case Zl.TEAM:
            return this._bpFieldsTyped({
                team_owner_id: c.team_origin_user_id,
                team_subscription_type: c.account_type,
                team_role: us(l),
                team_id: c.team_id,
                joined_team_at: null,
                resource_permission_level: null,
                team_size: null
            });
        case Zl.WEB:
            return this._bpFieldsTyped({
                location: "player",
                page_name: Ul(l),
                referrer: d.referrer,
                copy: null,
                path: null,
                referrer_page_name: null,
                target: null,
                target_path: null
            });
        case Zl.VIDEO:
            return this._bpFieldsTyped({
                video_id: u.id,
                title: u.title,
                video_privacy: u.privacy,
                video_embed_privacy: u.embed_permission,
                content_rating: [`${null == (n = u.rating) ? void 0 : n.id}`],
                duration: Math.round(u.duration),
                resolution: `${u.width}x${u.height}`,
                video_height: u.height,
                video_width: u.width,
                orientation: _s(u.width, u.height),
                is_auto_cc_enabled: null,
                upload_method_api: null,
                upload_method_api_id: null,
                is_demo: null,
                video_owner_id: (null == (o = u.owner) ? void 0 : o.id) || 0,
                video_owner_account_type: (null == (r = u.owner) ? void 0 : r.account_type) || "",
                video_categories: null,
                has_embed_available: !!s.settings.embed,
                video_version_id: vs(null == (a = u.version) ? void 0 : a.available),
                embed_context: s.context,
                is_drm_enabled: !!d.drm,
                is_intaractive: !!s.interactive,
                language: null,
                audio_track_lang: _.audioTrackLang,
                audio_track_provenance: _.audioTrackProvenance,
                audio_track_type: _.audioTrackType,
                text_track_lang: _.textTrackLang,
                text_track_provenance: _.textTrackProvenance,
                text_track_type: _.textTrackType
            });
        case Zl.PLAYER:
            return this._bpFieldsTyped({
                player_session_id: d.session,
                total_video_duration: u.duration,
                video_timestamp: Cr(f, 2) || 0,
                player_location: s.on_site ? "onsite" : "embed",
                player_breakpoint: p || null,
                player_width: Math.floor(m),
                player_height: Math.floor(v)
            });
        case Zl.ACTION:
            return this._bpFieldsTyped({
                feature: "player",
                action_type: i.touch ? "tap" : "click"
            });
        case Zl.VIEW:
            return this._bpFieldsTyped({
                feature: "player",
                view_type: "impression"
            });
        case Zl.LIVE:
            return this._bpFieldsTyped({
                recurring_live_event_id: `${u.live_event_id}`,
                live_event_id: null,
                live_status: ps(null == u ? void 0 : u.live_event),
                live_production_method: null,
                encoder_type: null,
                audience_type: ms(u),
                lead_source: null,
                event_privacy: fs(u.privacy),
                live_feature: null,
                is_guest_speaker: null
            });
        case Zl.PRODUCT_ANALYTICS:
            return this._bpFieldsTyped({
                product: "viewer_experience",
                feature: "player",
                location: "player",
                modal_name: null,
                flow: null,
                element: null,
                copy: null,
                device_type: cs(),
                is_user_facing_data: null,
                entity_type: null,
                cta_location_id: null,
                scrolling_percentage: null
            });
        case Zl.TARGET_TEAM:
            return this._bpFieldsTyped({
                is_team_member: !!c.team_id,
                team_owner_id: c.team_origin_user_id,
                team_subscription_type: c.account_type,
                team_role: us(l),
                team_id: c.team_id,
                team_size: null,
                resource_permission_level: null,
                joined_team_at: null
            });
        case Zl.USER_FACING_VIDEO_ANALYTICS:
            const e = d.atid
              , [t,h] = e.split(".").map(Number);
            return this._bpFieldsTyped({
                session_ts: h,
                session_id: t,
                lead_id: this.bpSessionInfo.leadUuid,
                content_type: this.bpSessionInfo.contentType,
                is_do_not_track: !!s.dnt,
                playback_route: "player_embed",
                is_session_live: null
            });
        case Zl.THIRD_PARTY_INTEGRATION:
            return this._bpFieldsTyped({
                is_integration: !1,
                integration_id: null,
                integration_type: null,
                integration_name: null,
                app_id: null,
                managed_user_id: null,
                partner_bucket: null,
                is_partner: null
            });
        default:
            return {}
        }
    }
    ,
    t._createContextFields = function(e, t={}) {
        return Object.assign({}, this._getDefaultFieldsForContext(e), t)
    }
    ,
    t._createBPContexts = function(e, t={}) {
        const n = this.player.config
          , o = ns[e];
        return o ? o.reduce(( (e, o) => {
            var i;
            if (o === Zl.LIVE && (null == (i = n.video) || !i.live_event_id))
                return e;
            const r = this._getVersion(o)
              , a = t[o] || {}
              , l = this._createContextFields(o, a);
            return e[o] = new Te.EventContext(o,r,l),
            e
        }
        ), {}) : {}
    }
    ,
    t.sendEvent = function(e, t={}, n={}) {
        if (!this.player || this.player.doNotTrackEnabled)
            return;
        this._refreshConfigurationWithVuid();
        const o = this._createBPEvent(e, t)
          , i = this._createBPContexts(e, n);
        Te.BigPictureClient.sendEventWithContexts(o, i)
    }
    ,
    e
}();
function r_(e) {
    let t, o, i = e.config.ott || {};
    const r = i.analytics_url || "https://collector.vhx.tv/events.gif"
      , a = new te(r)
      , l = g((function() {
        d("timeupdate")
    }
    ), 1e4, {
        leading: !1
    })
      , s = g((function() {
        d("seeking")
    }
    ), 500);
    function c() {
        i = e.config.ott || {},
        o = !1,
        t = !1
    }
    function d(o, l) {
        (l = Object.assign({}, l, {
            name: i.video_title,
            user_id: i.viewer_user_id,
            user_email: i.viewer_user_email,
            site_id: i.site_id,
            user_agent: navigator.userAgent,
            url: top === self ? window.location.href : document.referrer,
            referrer: e.config.request.referrer,
            session_id: e.config.request.session,
            device: "html5",
            device_id: null,
            collection_id: i.collection_id,
            product_id: i.product_id,
            platform: i.platform,
            platform_id: null,
            platform_version: i.platform_version
        }, {
            type: "video",
            video_id: i.video_id,
            current_src: e.backbone.currentFile.src,
            current_subtitle: "none",
            current_type: i.video_content_type,
            duration: i.video_duration,
            is_drm: e.config.request.drm ? 1 : 0,
            is_fullscreen: t ? 1 : 0,
            is_trailer: i.is_trailer ? 1 : 0,
            is_chromecast: Pd.isCastConnected ? 1 : 0,
            is_live: e.config.video.live_event ? 1 : 0,
            seconds: 10,
            timecode: e.currentTime
        })).name = o,
        void 0 === l.timestamp && (l.timestamp = Math.round(.001 * Date.now()));
        const s = n(r, l);
        return a.logRequestPromiseWithUrl(s, {}, !0, "GET").catch((e => {}
        ))
    }
    function u() {
        e.events.on(E.ENDED, _),
        e.events.on(E.ERROR, p),
        e.events.on(E.PAUSE, m),
        e.events.on(E.PLAY, v),
        e.events.on(E.TIME_UPDATE, l),
        e.events.on(E.SEEKING, s),
        e.events.on(E.SEEKED, f),
        e.events.on(E.WAITING, h),
        e.events.on(ao, b),
        e.events.on(so, C),
        e.events.on(yi, T),
        e.events.on(Li, y),
        e.events.on(Ai, L),
        e.events.on(Oi, A),
        e.events.on(Pi, S)
    }
    function _() {
        l.cancel(),
        d("ended")
    }
    function p() {
        l.cancel(),
        d("error")
    }
    function m() {
        l.cancel(),
        d("pause")
    }
    function v() {
        if (!o)
            return o = !0,
            void d("firstplay");
        d("play")
    }
    function f() {
        s.cancel(),
        d("seeked")
    }
    function h() {
        d("waiting")
    }
    function b() {
        t = !0
    }
    function C() {
        t = !1
    }
    function T() {
        d(rs.AD_COMPLETE)
    }
    function y() {
        d(rs.AD_CLICKED)
    }
    function L() {
        d(rs.AD_ERROR)
    }
    function A() {
        d(rs.AD_STARTED)
    }
    function S() {
        d(rs.AD_SKIPPED)
    }
    e.events.on(xo, c),
    c(),
    e.config.ott ? u() : new Promise((t => {
        e.ottVideoMetadata ? t() : e.events.on(zo, (e => {
            t()
        }
        ))
    }
    )).then(( () => {
        i = e.ottVideoMetadata,
        u()
    }
    )).catch((e => {}
    ))
}
function a_(e, t) {
    const n = new R;
    let o, r, a, l, s, c, d, u, _, p;
    function m() {
        var t, n;
        e.events.on(E.ERROR, P),
        e.events.on(L, N),
        e.events.on(Y.ACTIVATED, O),
        o = document.querySelector(`.${ea.ADS_WRAPPER}`),
        o || (o = document.createElement("div"),
        o.classList.add(ea.ADS_WRAPPER),
        o.innerHTML = `\n                <div class="${ea.ADS_TAG} hidden">\n                    <span class="${ea.ADS_COUNTDOWN}"></span>\n                </div>\n            `,
        document.querySelector(".player").appendChild(o)),
        r = o.querySelector(`.${ea.ADS_TAG}`),
        a = {
            adCode: e.config.request.ads.adcode || null,
            adUnit: e.config.request.ads.adunit || null,
            adUrl: e.config.request.ads.adurl || null,
            autoplay: Boolean(null == (t = e.config) || null == (t = t.embed) ? void 0 : t.autoplay),
            muted: Boolean(null == (n = e.config) || null == (n = n.embed) ? void 0 : n.muted),
            videoPlayer: e.backbone,
            width: {
                linear: 488,
                nonlinear: 488
            },
            height: {
                linear: 252,
                nonlinear: 150
            }
        },
        s = new ye(o,a),
        s.on(Le.ADS_MANAGER_LOADED, ( () => {
            s.on(Le.AD_BUFFERING, f),
            s.on(Le.AD_CAN_PLAY, h),
            s.on(Le.AD_COMPLETE, b),
            s.on(Le.AD_CLICK, g),
            s.on(Le.AD_ERROR, C),
            s.on(Le.AD_STARTED, T),
            s.on(Le.AD_SKIPPED, y),
            s.on(Le.ALL_ADS_COMPLETED, A),
            s.on(Le.CONTENT_PAUSE_REQUESTED, S),
            s.on(Le.CONTENT_RESUME_REQUESTED, I),
            e.events.on(E.ENDED, w),
            e.store.watch("ui.player.width", U),
            e.events.on(ao, U, !0),
            e.events.on(so, U, !1),
            e.events.fire(Sn),
            s.isAutoPlayAllowed() && x()
        }
        ))
    }
    function v() {
        r && (V(),
        r = null),
        s && (s.destroy(),
        s = null),
        d && (clearInterval(d),
        d = null),
        o = null,
        a = {},
        l = null,
        c = !1,
        u = !1,
        _ = !1,
        p = !1,
        e.events.off(L, N),
        e.events.off(ao, U),
        e.events.off(so, U),
        e.events.off(Y.ACTIVATED, O),
        e.events.off(E.ENDED, w),
        e.events.off(E.ERROR, P),
        e.events.off(E.PLAYING, D),
        e.store.unwatch("ui.player.width", U)
    }
    function f() {
        u && e.events.fire(Ci)
    }
    function h() {
        e.events.fire(Ti)
    }
    function g() {
        e.events.fire(Li)
    }
    function b() {
        i.iPhone && e.backbone.addVideoEventListeners(),
        d && clearInterval(d),
        u = !1,
        e.events.fire(yi)
    }
    function C(t) {
        const n = {
            errorType: t.o,
            errorReason: t.l
        };
        e.events.fire(Ai, n),
        "adPlayError" === n.errorType && e.events.fire(In)
    }
    function T(t) {
        i.iPhone && e.backbone.removeVideoEventListeners();
        let n = t.getAd();
        const r = n.getTraffickingParameters();
        n.isLinear() && "0" !== r.ad && (d = setInterval(( () => {
            let e = "Anúncio " + (e => {
                if (e < 0)
                    return "00:00";
                let t = Math.floor(e / 60)
                  , n = Math.round(e % 60);
                return t = t < 10 ? "0" + t : t,
                n = n < 10 ? "0" + n : n,
                t + ":" + n
            }
            )(s.remainingTime);
            o.querySelector(`.${ea.ADS_COUNTDOWN}`).innerHTML = e
        }
        ), 1e3),
        setTimeout(M, 1e3)),
        u = !0;
        let a = {
            type: n.isLinear() ? "linear" : "nonlinear"
        };
        l && (a.time = Date.now() - l,
        l = null),
        e.events.fire(Oi, a)
    }
    function y(t) {
        e.events.fire(Pi, t)
    }
    function A(t) {
        c = !0,
        i.iPhone || v(),
        e.events.fire(Ri, t)
    }
    function S() {
        e.events.fire(Sn),
        l = Date.now(),
        p = !0,
        _ || (e.backbone.paused ? e.events.once(E.PLAYING, D) : e.backbone.pause())
    }
    function I() {
        V(),
        e.events.fire(In),
        i.iPhone && c && s.destroy(),
        _ || (e.events.off(E.PLAYING, D),
        k())
    }
    function O() {
        v()
    }
    function P(e) {
        e && ("NotAllowedError" === e.name || e.name)
    }
    function N() {}
    function D() {
        e.backbone.pause()
    }
    function w() {
        _ = !0,
        s.setContentComplete()
    }
    function k() {
        p = !1,
        e.backbone.play()
    }
    function M() {
        r = o.querySelector(`.${ea.ADS_TAG}`),
        r.classList.remove("hidden"),
        r.removeAttribute("hidden")
    }
    function V() {
        r.classList.add("hidden"),
        r.setAttribute("hidden", "")
    }
    function B() {
        const e = t.getBoundingClientRect();
        return {
            height: e.height,
            width: e.width
        }
    }
    function x() {
        const {width: t, height: n} = B();
        try {
            s.start(t, n)
        } catch (o) {
            _ && e.events.fire(yi),
            p && k()
        }
    }
    function U(e) {
        const {width: t, height: n} = B();
        s.resize(t, n, e)
    }
    const H = {
        pause: () => (e.events.fire(Si),
        s.pause()),
        play: () => (e.events.fire(Ii),
        x(),
        s.play()),
        get volume() {
            return s.volume
        },
        set volume(e) {
            s.volume = e
        },
        get muted() {
            return s.muted
        },
        set muted(e) {
            s.muted = e
        },
        events: n
    };
    return v(),
    m(),
    e.events.on(xo, ( () => {
        v(),
        m()
    }
    )),
    H
}
let l_ = function(e) {
    return e.MARKER_SEEKED = "seeked",
    e.MARKER_ENDED = "ended",
    e.MARKER_UPSWITCH = "upswitch",
    e.MARKER_DOWNSWITCH = "downswitch",
    e.MARKER_SWITCH_COMPLETE = "switchcomplete",
    e.MARKER_RESIZE = "resize",
    e.MARKER_SCANNER_CHANGE = "scannerchange",
    e.MARKER_FILE_CHANGE = "filechange",
    e.MARKER_STALLED = "stalled",
    e.MARKER_BUFFER_GAP_JUMP = "buffergapjump",
    e.MARKER_BUFFER_GAP_JUMP_PREVENT = "buffergapjumpprevent",
    e.MARKER_STALL_JUMP = "stalljump",
    e
}({})
  , s_ = function(e) {
    return e.FIELD_MARKERS = "markers",
    e.FIELD_CLIP_ID = "clip_id",
    e.FIELD_PROFILE_ID = "profile_id",
    e.FIELD_PLAYER_SIZE = "player_size",
    e.FIELD_DROPPED_FRAMES = "dropped_frames",
    e.FIELD_TOTAL_FRAMES = "total_frames",
    e.FIELD_BANDWIDTH = "bandwidth",
    e.FIELD_STREAMS = "streams",
    e.FIELD_FILES = "files",
    e.FIELD_VIDEO_DIMS = "video_dims",
    e.FIELD_MIN_BANDWIDTH = "min_bandwidth",
    e.FIELD_MAX_BANDWIDTH = "max_badwidth",
    e.FIELD_BUFFER_OCCUPANCY = "buffer_occupancy",
    e.FIELD_LIVE_LATENCY = "live_latency",
    e.FIELD_SCANNERS = "scanner",
    e.FIELD_VR_HEADSET = "vr_headset",
    e
}({})
  , c_ = function(e) {
    return e.MARKER_SEEKED = "#0088cc",
    e.MARKER_ENDED = "#503873",
    e.MARKER_UPSWITCH = "#5a9e02",
    e.MARKER_DOWNSWITCH = "#d93636",
    e.MARKER_RESIZE = "#FF8A00",
    e.MARKER_SCANNER_CHANGE = "#e9ff00",
    e.MARKER_FILE_CHANGE = "#b5d3e2",
    e.MARKER_STALLED = "#f44283",
    e
}({});
const d_ = {
    [qd.KOLLECTIVE]: "Kollective",
    [qd.HIVE]: "Hive"
}
  , u_ = ["bandwidthSeriesData"];
function __(e, t, n) {
    return n ? t ? t(e) : e : (e && e.then || (e = Promise.resolve(e)),
    t ? e.then(t) : e)
}
function p_() {}
const m_ = [rs.VIDEO_PLAYBACK_ERROR, rs.VIDEO_LOAD_FAILURE];
let v_ = function() {
    function e(e, t) {
        C(this, "_core", void 0),
        C(this, "_debugPayloadCollectionPolicy", void 0),
        C(this, "_seriesStore", void 0),
        C(this, "_latencyInterval", void 0),
        this._core = e,
        this._debugPayloadCollectionPolicy = t || "none",
        this._seriesStore = {},
        this._latencyInterval = null,
        this._clearAllFields(),
        this._attachEventHandlers(),
        this._watchPlayerSize(),
        this._setDefaults()
    }
    var t = e.prototype;
    return t.reset = function() {
        this._clearAllFields(),
        this._setDefaults(),
        this._core.events.fire(So)
    }
    ,
    t._setToSeries = function(e, t) {
        return Object.assign(this._seriesStore, {
            [e]: [t]
        }),
        this._core.events.fire(So),
        this._seriesStore[e]
    }
    ,
    t._addToSeries = function(e, t) {
        return this._seriesStore[e].push(t),
        this._seriesStore[e].length > 300 && this._seriesStore[e].splice(0, 25),
        this._core.events.fire(So),
        this._seriesStore[e]
    }
    ,
    t.getCurrent = function(e) {
        return this._seriesStore[e].slice(-1)[0]
    }
    ,
    t.getSeries = function(e) {
        return this._seriesStore[e]
    }
    ,
    t.getDebugPayload = function() {
        var e, t, n, o, r;
        const {abTests: a, config: l, backbone: s} = this._core
          , {session: c} = l.request
          , d = this.getCurrent(s_.FIELD_VIDEO_DIMS)
          , u = this.getCurrent(s_.FIELD_TOTAL_FRAMES) || 0
          , _ = this.getCurrent(s_.FIELD_DROPPED_FRAMES) || 0
          , p = this.getCurrent(s_.FIELD_FILES)
          , m = this.getCurrent(s_.FIELD_STREAMS)
          , v = this.getCurrent(s_.FIELD_SCANNERS)
          , f = this.getCurrent(s_.FIELD_BANDWIDTH)
          , h = this._isLiveScanner(v)
          , E = v === Ee
          , g = Se(s.currentTime, s.buffered)
          , b = s.currentTime + g
          , C = this._serializeBufferedRanges(s.buffered)
          , T = s.bufferTarget
          , y = s.presentationDelay
          , L = l.embed.dnt || (null == (e = l.request.flags) ? void 0 : e.dnt)
          , A = null == a ? void 0 : a.map((e => `${e.test}: ${e.group}`)).join(", ");
        let S = "";
        if (m) {
            const e = m.framerate.toFixed(2).replace(".00", "")
              , t = `${Math.round(m.avgBitrate / 1e3).toLocaleString()} Kbps`
              , n = m.audioBitrate ? ` / ${Math.round(m.audioBitrate / 1e3).toLocaleString()} Kbps` : "";
            S = `${m.width}×${m.height}@${e} ${t} ${n}`
        }
        const I = {
            currentScanner: v,
            isLive: h,
            isDash: E,
            embedSize: d,
            sessionId: c,
            testGroup: A,
            isDNTEnabled: L,
            totalFrames: u,
            droppedFrames: _,
            bufferTarget: T,
            presentationDelay: y,
            ua: null == (t = navigator) ? void 0 : t.userAgent,
            clipId: l.video.id,
            readyState: s.readyState,
            support: JSON.stringify(i),
            bufferEnd: Cr(b, 3),
            bufferAhead: Cr(g, 3),
            currentTime: Cr(s.currentTime, 3),
            clientIp: null == (n = l.request) || null == (n = n.client) ? void 0 : n.ip,
            playerVersion: Qd(l),
            bufferedRanges: JSON.stringify(C),
            brainDebug: JSON.stringify(s.brainDebug),
            codec: m ? m.codec : null,
            hideCloseButton: !!l.embed.settings.background,
            isCopyDisabled: !!L,
            vrHeadsetName: this.getCurrent(s_.FIELD_VR_HEADSET),
            droppedFramesPercent: 0 !== u ? `${(_ / u * 100).toFixed(2)}%` : 0,
            resolution: S,
            payloadId: `${l.video.owner.id}_${l.video.id}_${l.request.session}_${Math.floor(Date.now() / 1e3)}`,
            bandwidthKbps: f ? `${Math.floor(f.value / 1e3).toLocaleString()} Kbps` : 0,
            bandwidthMinKbps: `${Math.floor(this.getCurrent(s_.FIELD_MIN_BANDWIDTH) / 1e3).toLocaleString()} Kbps`,
            bandwidthMaxKbps: `${Math.floor(this.getCurrent(s_.FIELD_MAX_BANDWIDTH) / 1e3).toLocaleString()} Kbps`,
            separateAudioVideo: !(null == (o = l.request.files) || !o.dash || !l.request.files.dash.separate_av),
            bandwidthSeriesData: this._getBandwidthSeriesData()
        };
        null != m && m.audioChannels && (I.resolution += m.ambisonicConnected && m.ambisonicOrder ? ` ambisonic ${m.ambisonicOrder} (${m.audioChannels}ch)` : ` ${m.audioChannels}ch`),
        p && (I.delivery = p.mime);
        const O = null == (r = l.video.ecdn) ? void 0 : r.ecdn_provider;
        if (O) {
            const {ecdnBytesByCdn: e, ecdnBytesPeered: t, ecdnPeers: n} = Ss(O)
              , o = {
                p2pSources: n.toString(),
                p2pOffload: `${this._getP2POffload(t, e)}%`,
                ecdnVendor: d_[O]
            };
            Object.assign(I, o)
        }
        return h && Object.assign(I, this._getLiveDebugData()),
        I
    }
    ,
    t.sendDebugPayload = function() {
        try {
            const e = this
              , t = e._core.config
              , {signature: n, expires: o, timestamp: i, session: r} = t.request
              , {id: a, owner: l} = t.video
              , s = `/debug_payload/${a}/${l.id}_${a}_${r}_${Math.floor(Date.now() / 1e3)}?s=${n}&expires=${o}&time=${i}`
              , c = `https://${t.player_url}${s}`
              , d = e.getDebugPayload()
              , {bandwidthSeriesData: u} = d
              , _ = {
                version: 2,
                tpl: v(d, u_),
                mark: u.debugMarkers
            };
            return __(Ie({
                url: c,
                method: "post",
                json: _,
                timeout: 1e4
            }).json())
        } catch (He) {
            return Promise.reject(He)
        }
    }
    ,
    t._onLogMetric = function(e={}) {
        const t = e.name
          , n = y({}, e.data)
          , o = this._filterMetricData(t, n);
        this._addMarker(t, t, o),
        this._sendPayloadByCollectionPolicy(t)
    }
    ,
    t._sendPayloadByCollectionPolicy = function(e) {
        try {
            const t = this;
            if (!t._debugPayloadCollectionPolicy)
                return __();
            const n = "on_error" === t._debugPayloadCollectionPolicy && m_.includes(e);
            return __(function() {
                var e = function() {
                    if (n)
                        return function(e) {
                            if (e && e.then)
                                return e.then(p_)
                        }(function(e, t) {
                            try {
                                var n = e()
                            } catch (He) {
                                return t(He)
                            }
                            return n && n.then ? n.then(void 0, t) : n
                        }((function() {
                            return function(e) {
                                if (!void 0)
                                    return e && e.then ? e.then(p_) : Promise.resolve()
                            }(t.sendDebugPayload())
                        }
                        ), (function(e) {}
                        )))
                }();
                if (e && e.then)
                    return e.then(p_)
            }())
        } catch (He) {
            return Promise.reject(He)
        }
    }
    ,
    t._filterMetricData = function(e, t) {
        if (e === rs.CHUNK_DOWNLOADED)
            return (e => {
                let t = "number" == typeof e.duration ? e.duration : 0
                  , n = "number" == typeof e.buffered ? e.buffered : 0
                  , o = "number" == typeof e.ttfb ? e.ttfb : 0;
                const {host: i, size: r, index: a, profile_id: l, quality: s, extraContext: c, headers: d} = e;
                return {
                    host: i,
                    extraContext: c,
                    size: r,
                    index: a,
                    profile_id: l,
                    quality: s,
                    duration: Cr(t, 2),
                    buffered: Cr(n, 2),
                    ttfb: Cr(o, 2),
                    headers: Ae(d, ["x_cache", "akamai_request_bc", "akamai_grn", "content_type"]),
                    cache_hit: Es(d)
                }
            }
            )(t);
        const n = t;
        if (e === rs.VIDEO_PLAYBACK_ERROR || e === rs.VIDEO_LOAD_FAILURE || e === rs.VIDEO_START_FAILURE || e === rs.VIDEO_READY)
            return n;
        if (e === rs.DRM_KEY_SWITCH) {
            const {cdn: e, quality: t, drm_cdm: o, drm_mode: i} = n;
            return {
                cdn: e,
                quality: t,
                drm_cdm: o,
                drm_mode: i
            }
        }
        if (void 0 !== n.autoplay && void 0 !== n.looping) {
            const e = {
                cdn: n.cdn,
                quality: n.quality
            };
            return void 0 !== e.reason && (e.reason = e.reason),
            e
        }
        return n
    }
    ,
    t._addMarker = function(e, t, n={}) {
        const o = this._core.backbone.currentTime
          , i = Date.now()
          , r = Cr(me(o, this._core.backbone.buffered), 2);
        this._addToSeries(s_.FIELD_MARKERS, {
            type: e,
            title: t,
            vt: o,
            t: i,
            bt: r,
            data: n
        })
    }
    ,
    t._attachEventHandlers = function() {
        this._core.events.on(xo, ( () => {
            this.reset()
        }
        )),
        this._core.events.on(b.BANDWIDTH, this._onBandwidthChange.bind(this)),
        this._core.events.on(b.BUFFER_OCCUPANCY, this._onBufferOccupancyChange.bind(this)),
        this._core.events.on(b.CURRENT_FILE_CHANGE, this._onFileChange.bind(this)),
        this._core.events.on(b.DROPPED_FRAMES, this._onDroppedFrames.bind(this)),
        this._core.events.on(b.SCANNER_CHANGE, this._onScannerChange.bind(this)),
        this._core.events.on(b.STREAM_CHANGE, this._onStreamChange.bind(this)),
        this._core.events.on(b.STREAM_CHANGE_START, this._onStreamChangeStart.bind(this)),
        this._core.events.on(E.TIME_UPDATE, this._onTimeUpdate.bind(this)),
        this._core.events.on(q.WEBVR_HARDWARE_AVAILABLE, this._onVRHeadsetAvailble.bind(this)),
        this._core.events.on(Ni, this._onLogMetric.bind(this)),
        this._core.events.on($.BUFFER_GAP_JUMP_PREVENT, this._onBufferGapJumpPrevent.bind(this)),
        this._core.events.on($.BUFFER_GAP_JUMP, this._onBufferGapJump.bind(this)),
        this._core.events.on($.STALL_JUMP, this._onStallJump.bind(this))
    }
    ,
    t._isLiveScanner = function(e) {
        return [Oe, Pe].includes(e)
    }
    ,
    t._onVRHeadsetAvailble = function(e) {
        e.displayName && this._setToSeries(s_.FIELD_VR_HEADSET, e.displayName)
    }
    ,
    t._setLatencyInterval = function() {
        this._latencyInterval = setInterval(( () => {
            const e = this._core.backbone.buffered
              , t = this._core.backbone.videoElement;
            if (e && e.length && t && t.currentTime) {
                const e = this._core.backbone.latency;
                this._setToSeries(s_.FIELD_LIVE_LATENCY, e)
            } else
                this._setToSeries(s_.FIELD_LIVE_LATENCY, 0)
        }
        ), 500)
    }
    ,
    t._removeLatencyInterval = function() {
        clearInterval(this._latencyInterval)
    }
    ,
    t._watchPlayerSize = function() {
        this._core.store.watch("ui.player.boundingRect", (e => {
            const t = this.getCurrent(s_.FIELD_VIDEO_DIMS)
              , n = this._getVideoDimensionsString(e);
            if (n === t)
                return;
            this._addToSeries(s_.FIELD_VIDEO_DIMS, n);
            const o = t ? `Resized from ${t} to ${n}` : `Resized to ${n}`;
            this._addMarker(l_.MARKER_RESIZE, o)
        }
        ))
    }
    ,
    t._getVideoDimensionsString = function(e) {
        const t = `${Math.round(e.width)}px`
          , n = `${Math.round(e.height)}px`
          , o = window.devicePixelRatio && window.devicePixelRatio > 1 ? `@${Cr(window.devicePixelRatio, 3)}x` : "";
        return t && n ? `${parseInt(t, 10)}×${parseInt(n, 10)} ${o}` : ""
    }
    ,
    t._clearAllFields = function() {
        this._seriesStore = Object.values(s_).reduce(( (e, t) => (e[t] = [],
        e)), {})
    }
    ,
    t._setDefaults = function() {
        const e = this._core.backbone.currentFile
          , t = this._core.backbone.currentScannerName;
        this._addToSeries(s_.FIELD_FILES, e),
        this._addToSeries(s_.FIELD_SCANNERS, t),
        this._isLiveScanner(t) && this._setLatencyInterval(),
        this._setToSeries(s_.FIELD_MIN_BANDWIDTH, 0),
        this._setToSeries(s_.FIELD_MAX_BANDWIDTH, 0);
        const n = this._core.store.get("ui.player.boundingRect")
          , o = this._getVideoDimensionsString(n);
        this._addToSeries(s_.FIELD_VIDEO_DIMS, o)
    }
    ,
    t._onBandwidthChange = function(e) {
        const t = Math.round(100 * e.speed) / 100;
        this._addToSeries(s_.FIELD_BANDWIDTH, {
            videoTime: this._core.backbone.currentTime,
            time: Date.now(),
            value: t
        });
        let n = this.getCurrent(s_.FIELD_MAX_BANDWIDTH)
          , o = this.getCurrent(s_.FIELD_MIN_BANDWIDTH);
        (!o || t < o) && this._setToSeries(s_.FIELD_MIN_BANDWIDTH, t),
        (!n || t > n) && this._setToSeries(s_.FIELD_MAX_BANDWIDTH, t)
    }
    ,
    t._onDroppedFrames = function(e) {
        const {dropped: t, total: n} = e;
        this._setToSeries(s_.FIELD_TOTAL_FRAMES, n),
        this._setToSeries(s_.FIELD_DROPPED_FRAMES, t)
    }
    ,
    t._onSeeked = function() {
        this._addMarker(l_.MARKER_SEEKED, `Seeked to ${this._core.backbone.currentTime}`)
    }
    ,
    t._onEnded = function() {
        this._addMarker(l_.MARKER_ENDED, "Ended")
    }
    ,
    t._onStreamChangeStart = function({previousStreamIndex: e, index: t, streams: n}) {
        const o = n[t]
          , i = n[e]
          , r = i ? i.bitrate : null;
        if (r !== o.bitrate && null !== r) {
            const e = this._getResolutionString(i)
              , t = this._getResolutionString(o);
            o.bitrate < r ? this._addMarker(l_.MARKER_DOWNSWITCH, `Starting Downswitch from ${e} to ${t}`) : o.bitrate > r && this._addMarker(l_.MARKER_UPSWITCH, `Starting Upswitch from ${e} to ${t}`)
        }
    }
    ,
    t._onStreamChange = function(e, t, n) {
        var o, i, r, a;
        const l = n[t]
          , s = this._getResolutionString(l)
          , c = t_(l.codecs)
          , d = null == (o = this._core.backbone) || null == o.getCurrentStream ? void 0 : o.getCurrentStream("audio")
          , u = n_(null == d ? void 0 : d.codecs)
          , _ = `${c}${u ? ` / ${u}` : ""}`
          , p = null == (i = this._core.backbone) ? void 0 : i.telecine.getEffectByName("AmbisonicEffect");
        this._addMarker(l_.MARKER_SWITCH_COMPLETE, `Completed switch to ${s}`),
        this._addToSeries(s_.FIELD_STREAMS, {
            profile: void 0 !== e ? e.profile : null,
            quality: void 0 !== e ? e.quality : `${l.height}p`,
            avgBitrate: l.avg_bitrate,
            ambisonicConnected: null == p ? void 0 : p.connected,
            ambisonicOrder: null == d ? void 0 : d.ambisonic_order,
            audioBitrate: null == d ? void 0 : d.avg_bitrate,
            audioChannels: null !== (r = null !== (a = null == d ? void 0 : d.channels) && void 0 !== a ? a : l.channels) && void 0 !== r ? r : void 0,
            framerate: l.framerate,
            height: l.height,
            width: l.width,
            id: l.id,
            codec: _
        })
    }
    ,
    t._onFileChange = function() {
        const e = this.getCurrent(s_.FIELD_FILES)
          , t = this._core.backbone.currentFile;
        this._addToSeries(s_.FIELD_FILES, t);
        const n = t.metadata.cdn
          , o = e ? e.metadata.cdn : null
          , i = e ? Dr[e.mime] : null
          , r = Dr[t.mime];
        let a = `CDN to ${n}/${r}`;
        o && (a = `CDN from ${o}/${i} to ${n}/${r}`),
        this._addMarker(l_.MARKER_FILE_CHANGE, a)
    }
    ,
    t._onBufferOccupancyChange = function(e) {
        const t = Math.round(1e3 * e) / 1e3;
        this._addToSeries(s_.FIELD_BUFFER_OCCUPANCY, {
            videoTime: this._core.backbone.currentTime,
            time: Date.now(),
            value: t
        })
    }
    ,
    t._onScannerChange = function() {
        const e = this.getCurrent(s_.FIELD_SCANNERS)
          , t = this._core.backbone.currentScannerName;
        this._setToSeries(s_.FIELD_SCANNERS, t),
        e && this._addMarker(l_.MARKER_SCANNER_CHANGE, `Scanner change to ${t}`),
        this._isLiveScanner(t) ? this._setLatencyInterval() : this._removeLatencyInterval()
    }
    ,
    t._onBufferGapJump = function(e) {
        this._addMarker(l_.MARKER_BUFFER_GAP_JUMP, e.msg)
    }
    ,
    t._onBufferGapJumpPrevent = function(e) {
        this._addMarker(l_.MARKER_BUFFER_GAP_JUMP_PREVENT, e.msg)
    }
    ,
    t._onStallJump = function(e) {
        this._addMarker(l_.MARKER_STALL_JUMP, e.msg)
    }
    ,
    t._onStalled = function() {
        this._addMarker(l_.MARKER_STALLED, "Stalled")
    }
    ,
    t._getResolutionString = function(e) {
        return `${e.width}×${e.height}@${Math.round(e.framerate)} ${Math.round(e.bitrate / 1e3).toLocaleString()} Kbps`
    }
    ,
    t._onTimeUpdate = function() {
        this._core.events.fire(So)
    }
    ,
    t._serializeBufferedRanges = function(e) {
        if (!e)
            return null;
        const t = e.length;
        let n = 0
          , o = [];
        for (; n < t; n++) {
            const t = e.start(n)
              , i = e.end(n);
            o.push({
                i: n,
                start: t,
                end: i
            })
        }
        return o
    }
    ,
    t._getP2POffload = function(e, t) {
        return 0 === e && 0 === t ? 0 : Cr(e / (t + e) * 100, 1)
    }
    ,
    t._getLiveDebugData = function() {
        var e;
        const t = (null == (e = this._core.config.video.live_event) ? void 0 : e.id) || null;
        let n = "";
        try {
            var o;
            n = `${(null !== (o = this.getCurrent(s_.FIELD_LIVE_LATENCY)) && void 0 !== o ? o : 0).toFixed(2)}`
        } catch (He) {}
        return {
            liveLatency: n,
            liveSessionID: t
        }
    }
    ,
    t._getBandwidthSeriesData = function() {
        const e = this.getSeries(s_.FIELD_BANDWIDTH) || []
          , t = this.getCurrent(s_.FIELD_MAX_BANDWIDTH) || 1;
        return {
            debugMarkers: this.getSeries(s_.FIELD_MARKERS) || [],
            timeSeries: e,
            max: t
        }
    }
    ,
    e
}()
  , f_ = function() {
    function e(e) {
        this._player = e,
        this._currentFragment = null,
        this._attachEventHandlers()
    }
    var t = e.prototype;
    return t._attachEventHandlers = function() {
        this._onReset = () => this.reset(),
        this._player.events.on(Ht, this._onReset)
    }
    ,
    t._detachEventHandlers = function() {
        this._player.events.off(Ht, this._onReset)
    }
    ,
    t.hibernate = function() {
        this._detachEventHandlers()
    }
    ,
    t.wake = function() {
        this._attachEventHandlers()
    }
    ,
    t._getFragment = function(e, t, n) {
        if (d(n))
            return {
                startTime: 0,
                endTime: t,
                duration: t
            };
        const o = 1e3 * e
          , i = n.findIndex(( (e, t) => {
            const i = n[t + 1]
              , r = t === n.length - 1;
            return e <= o && (o < i || r)
        }
        ))
          , r = i === n.length - 1
          , a = n[i] / 1e3
          , l = n[i + 1]
          , s = r ? t : (l - 1) / 1e3;
        return {
            startTime: a,
            endTime: s,
            duration: s - a
        }
    }
    ,
    t._handleTimeUpdate = function({currentTime: e, duration: t}) {
        this.checkForNewFragment(e, t)
    }
    ,
    t.checkForNewFragment = function(e, t) {
        if (!(this._currentFragment && this._currentFragment.startTime <= e && e <= this._currentFragment.endTime)) {
            var n;
            const o = null == (n = this._player.config.embed.interactive) ? void 0 : n.fragments;
            this._currentFragment = this._getFragment(e, t, o),
            this._player.events.fire(xn)
        }
    }
    ,
    t.reset = function() {
        var e;
        this._currentFragment = null,
        this._player.events.off(E.TIME_UPDATE, this._handleTimeUpdate.bind(this));
        const t = this._player.config.video.duration;
        !d(null == (e = this._player.config.embed.interactive) ? void 0 : e.fragments) && (this.checkForNewFragment(0, t),
        this._player.events.on(E.TIME_UPDATE, this._handleTimeUpdate.bind(this)))
    }
    ,
    t.getFragmentFromTime = function(e) {
        var t;
        const n = null == (t = this._player.config.embed.interactive) ? void 0 : t.fragments
          , o = this._player.config.video.duration;
        return this._getFragment(e, o, n)
    }
    ,
    O(e, [{
        key: "firstFragmentDuration",
        get: function() {
            var e;
            const t = null == (e = this._player.config.embed.interactive) ? void 0 : e.fragments;
            return !d(t) && t.length > 1 ? (t[1] - 1) / 1e3 : this._player.config.video.duration
        }
    }, {
        key: "currentFragment",
        get: function() {
            var e;
            return d(null == (e = this._player.config.embed.interactive) ? void 0 : e.fragments) ? {
                startTime: 0,
                endTime: this._player.config.video.duration,
                duration: this._player.config.video.duration
            } : this._currentFragment
        }
    }])
}();
var h_ = function(e) {
    return e.FIRST_INPUT_DELAY = "firstInputDelay",
    e.CUMULATIVE_LAYOUT_SHIFT = "cumulativeLayoutShift",
    e.LARGEST_CONTENTFUL_PAINT = "largestContentfulPaint",
    e
}(h_ || {});
const E_ = 4e-4 / Object.keys(h_).length
  , g_ = {};
function b_({debugCollector: e}) {
    return e.getDebugPayload()
}
let C_ = function() {
    function e(e= (e, t) => e < t) {
        this._data = {},
        this._sortedKeys = [],
        this._sort = e
    }
    var t = e.prototype;
    return t._insert = function(e) {
        var t = this._sortedKeys.length;
        if (0 === t)
            this._sortedKeys.push(e);
        else {
            for (var n = 0; n < t; n++)
                if (this._sort(e, this._sortedKeys[n])) {
                    this._sortedKeys[n - 1] !== e && this._sortedKeys.splice(n, 0, e);
                    break
                }
            n === t && this._sortedKeys[n - 1] !== e && this._sortedKeys.splice(n, 0, e)
        }
    }
    ,
    t._binarySearch = function(e, t, n, o) {
        if (o < n)
            return -1;
        let i = parseInt(n + (o - n) / 2, 10);
        return e[i] > t ? this._binarySearch(e, t, n, i - 1) : e[i] < t ? this._binarySearch(e, t, i + 1, o) : i
    }
    ,
    t.delete = function(e) {
        const t = this._binarySearch(this._sortedKeys, e, 0, this._sortedKeys.length);
        if (-1 === t)
            throw new Error("key does not exist");
        this._sortedKeys.splice(t, 1),
        delete this._data[e]
    }
    ,
    t.set = function(e, t) {
        return this._data[e] = t,
        this._insert(e),
        this
    }
    ,
    t.get = function(e) {
        return this._data[e]
    }
    ,
    t.keys = function() {
        return this._sortedKeys.slice()
    }
    ,
    t.values = function() {
        return this.keys().map((e => this._data[e]))
    }
    ,
    t.forEach = function(e) {
        const t = this._sortedKeys.length;
        for (let n = 0; n < t && !1 !== e(this._data[this._sortedKeys[n]], this._sortedKeys[n], this); n++)
            ;
    }
    ,
    O(e, [{
        key: "size",
        get: function() {
            return this._sortedKeys.length
        }
    }])
}();
const T_ = {}
  , y_ = e => {
    var t;
    const n = new C_;
    return null != (t = e.embed) && null != (t = t.cards) && t.length && e.embed.cards.forEach((e => {
        const t = e.url ? r(r({}, e), {}, {
            url: Fl(e.url)
        }) : e;
        n.set(e.timecode, wd(t))
    }
    )),
    n
}
  , L_ = e => {
    const {events: t, set: n} = e
      , o = function(e) {
        return {
            cardsMap: y_(e.config),
            activeCard: null,
            hoveredCard: null,
            displayedCard: null,
            cardPressed: void 0
        }
    }(e)
      , i = e => {
        const {hoveredCard: t, activeCard: n} = e
          , o = null !== t ? t : n;
        return {
            cards: r(r({}, e), {}, {
                displayedCard: o
            })
        }
    }
      , a = e => {
        e && t.fire(li, e.id, e)
    }
      , l = e => e.timecode;
    return t.on(xo, ( (e, t) => {
        n((e => {
            const n = r(r({}, e.cards), {}, {
                cardsMap: y_(t),
                activeCard: null,
                hoveredCard: null
            });
            return i(n)
        }
        ))
    }
    )),
    t.on(un, (e => {
        n((t => {
            let {cardsMap: n} = t.cards;
            n.set(e.timecode, e),
            a(e);
            const o = r(r({}, t.cards), {}, {
                cardsMap: n,
                activeCard: e.timecode
            });
            return i(o)
        }
        ))
    }
    )),
    t.on(_n, (e => {
        n((t => {
            let {cardsMap: n} = t.cards;
            n.delete(e.timecode);
            const o = r(r({}, t.cards), {}, {
                cardsMap: n,
                activeCard: null,
                hoveredCard: null
            });
            return i(o)
        }
        ))
    }
    )),
    t.on(E.TIME_UPDATE, ( ({currentTime: e}) => {
        n((t => {
            const n = ( (e, t) => {
                const {cardsMap: n} = e.cards;
                let o = n.values().filter((e => ( (e, t) => t >= l(e) && t < (e => l(e) + (e.displayTime || 6))(e))(e, t))).slice(-1)[0];
                return (null == o ? void 0 : o.timecode) || null
            }
            )(t, e)
              , o = t.cards.cardsMap.get(n);
            if (n === t.cards.activeCard)
                return T_;
            const s = r(r({}, t.cards), {}, {
                activeCard: n
            });
            return a(o),
            i(s)
        }
        ))
    }
    )),
    t.on(On, ( () => {
        n((e => {
            const t = r(r({}, e.cards), {}, {
                activeCard: null,
                hoveredCard: null
            });
            return i(t)
        }
        ))
    }
    )),
    {
        cards: o,
        setCards: (e, o) => {
            "cardPressed" !== e || "string" != typeof o && void 0 !== o ? ( (e, t) => {
                n((n => {
                    const o = r(r({}, n.cards), {}, {
                        [e]: t
                    });
                    return i(o)
                }
                ))
            }
            )(e, o) : t.fire(si, o)
        }
    }
}
;
function A_(e) {
    var t, n;
    const {config: o} = e
      , {title: a} = o.video
      , {title: l, portrait: s} = o.embed.settings
      , c = Ps()
      , u = o.embed.settings.spatial_label
      , _ = !(!o.video.spatial || !u)
      , p = o.request.file_codecs || o.video.file_codecs
      , m = !d(p)
      , v = o.request.hdr_formats || []
      , f = m && (null == (t = p.hevc) || null == (t = t.hdr) ? void 0 : t.length) > 0
      , h = v.includes(Kd.HDR10_PLUS)
      , E = v.includes(Kd.DV84) || m && (null == (n = p.hevc) || null == (n = n.dvh1) ? void 0 : n.length) > 0
      , g = !!o.video.ai
      , b = o.video.channel_layout || "stereo"
      , C = o.video.owner[i.devicePixelRatio > 1 ? "img_2x" : "img"]
      , T = o.video.owner.name
      , y = function(e) {
        let t = {
            displayByline: !1,
            displayBadge: !1
        };
        if (e.embed.settings.byline) {
            const {type: n, url: o} = e.embed.settings.byline_badge || {};
            Object.assign(t, {
                displayByline: !0,
                displayBadge: !e.video.live_event,
                bylineBadgeType: n,
                bylineBadgeUrl: o
            })
        }
        return t
    }(o);
    let L = Rl(It, o)
      , A = Rl(St, o)
      , S = Rl(At, o);
    return e.segmentedPlaybackEnabled && (S = Yl(S, e.startTime, e.endTime)),
    r({
        ownerLinkUrl: L,
        titleLinkUrl: S,
        bylineLinkUrl: A,
        displayTitle: !!l,
        displayPortrait: !!s,
        ownerName: T,
        targetBlank: c,
        portraitImg: C,
        title: a,
        is360: _,
        hasAIContent: g,
        hasHDR: f,
        hasHDR10Plus: h,
        hasDolbyVision: E,
        channelLayout: b
    }, y)
}
let S_;
function I_(e) {
    var t;
    const {config: n, store: o} = e
      , {request: i, video: r} = n
      , a = null == (t = r.vod) ? void 0 : t.button_text
      , l = o.get("ui.player.breakpoint")
      , s = o.get("ui.player.mode")
      , c = Ec(hc.FULL_CONTROLS, s, l);
    return {
        overrideBehavior: !1,
        trailerButtonText: a,
        vimeoLogoUrl: Rl(Lt, e.config),
        thumbnailPreview: i.thumb_preview,
        showAllControls: c,
        progressBarTransitionState: "collapsed",
        isExpanded: !1,
        shouldRestoreButtonsDisplayed: c
    }
}
let O_ = function(e) {
    return e.EMPTY = "empty",
    e.UNMUTE = "unmute",
    e.WATCH_FULL_VIDEO = "watchFullVideo",
    e.SPATIAL_INSTRUCTIONS_CLICK = "spatialInstructionsClick",
    e.SPATIAL_INSTRUCTIONS_ARROWS = "spatialInstructionsArrows",
    e
}({});
const P_ = [O_.SPATIAL_INSTRUCTIONS_CLICK, O_.SPATIAL_INSTRUCTIONS_ARROWS, O_.WATCH_FULL_VIDEO, O_.UNMUTE];
function R_(e) {
    const {config: t} = e
      , {autoplay: n, settings: o} = t.embed;
    return {
        purpose: e.segmentedPlaybackEnabled && n && o.watch_full_video ? O_.WATCH_FULL_VIDEO : O_.EMPTY
    }
}
function N_({displayList: e, playback: t, embed: n}) {
    const {outro: o, controlBar: i} = e
      , {isSegmentedPlaybackEnabled: r, paused: a, scrubbing: l} = t;
    return !!r && (!o && i && !(a && !l) && n.watchFullVideo)
}
function D_(e) {
    const t = e.embed.access_gates;
    if (!t)
        return null;
    const n = t.find((e => e.placement === Bs.BEFORE_VIDEO));
    return n ? Ws(null == n ? void 0 : n.gate_type, e) ? null : ( (e, t) => {
        const n = Us[e];
        return !n || n.includes(t.view)
    }
    )(null == n ? void 0 : n.gate_type, e) ? n : null : null
}
const w_ = e => !e.title && !e.portrait && !e.byline
  , k_ = e => {
    var t;
    const {config: n, element: o, get: i} = e
      , {embed: r} = n
      , a = o.classList.contains("player-tiny")
      , l = R_(e)
      , s = (null == l ? void 0 : l.purpose) === O_.WATCH_FULL_VIDEO;
    return !(a || null !== D_(n) || (null == (t = i()) || null == (t = t.overlay) ? void 0 : t.purpose) === Ba.INTERACTIVE || n.view && !ya(n.view) || null != r && r.autoplay || w_(null == r ? void 0 : r.settings) || !Ua(r) || s)
}
  , M_ = e => {
    var t;
    const {config: n, get: o} = e
      , {view: r, video: a, embed: l, request: s} = n
      , {vod: c} = a
      , d = r !== wr.main && r !== wr.privateUnlocked
      , u = !!l.settings.instant_sidedock
      , _ = c && "purchase_options"in c && !!c.purchase_options.length
      , p = c && Ta(c.countries, s.country);
    return (null == (t = o()) || null == (t = t.overlay) ? void 0 : t.purpose) !== Ba.INTERACTIVE && null === D_(n) && !!Ua(l) && !e.segmentedPlaybackEnabled && (i.touch || d || u || _ && p)
}
  , V_ = e => {
    var t, n;
    const {config: o, get: i} = e
      , {view: r, embed: a, request: l} = o;
    return !(null !== D_(e.config) || (null == (t = i()) || null == (t = t.overlay) ? void 0 : t.purpose) === Ba.INTERACTIVE || r && !ya(r) || a.autoplay && null != (n = l.flags) && n.autohide_controls || !Ua(a))
}
;
let B_ = function(e) {
    return e.IMAGE = "image",
    e.STATIC_IMAGE = "static-image",
    e.VOD = "vod",
    e.LINK = "link",
    e.NOTHING = "nothing",
    e.BLANK = "blank",
    e.SHARE = "share",
    e.TEXT = "text",
    e.BEGINNING = "beginning",
    e.VIDEOS = "videos",
    e.THREEVIDEOS = "threevideos",
    e.PROMOTED = "promoted",
    e.APP_REDIRECT = "app-redirect",
    e
}({});
const x_ = (e, t, n) => !(e && e === t) && !1 !== n.final;
function U_({get: e, set: t}) {
    return {
        purpose: Ba.EMPTY,
        spatialRedirectContext: null,
        overlayElementsUpdatedCount: 0,
        showCloseButton: !0,
        incrementOverlayElementsUpdatedCount: () => {
            t((t => ({
                overlay: r(r({}, t.overlay), {}, {
                    overlayElementsUpdatedCount: e().overlay.overlayElementsUpdatedCount + 1
                })
            })))
        }
    }
}
function H_(e) {
    return Object.values(Ba).includes(e)
}
let F_ = function(e) {
    return e.EMPTY = "empty",
    e.SPATIAL_UNSUPPORTED = "spatial-unsupported",
    e.SPATIAL_FAILURE = "spatial-failure",
    e
}({});
const G_ = ({element: e, config: t}) => {
    if (e.classList.contains("player-mini") || e.classList.contains("player-tiny"))
        return !1;
    const {embed: n} = t;
    return !(!n.settings.badge || n.autoplay && 16 !== n.settings.badge.id)
}
;
let W_ = function(e) {
    return e.IDLE = "idle",
    e.LOADED = "loaded",
    e.ERROR = "error",
    e.LOADING = "loading",
    e
}({})
  , Y_ = function(e) {
    return e.MAIN = "main",
    e.LANGUAGE = "language",
    e
}({})
  , $_ = function(e) {
    return e.SMALL = "small",
    e.MEDIUM = "medium",
    e.LARGE = "large",
    e
}({})
  , K_ = function(e) {
    return e.PREV = "prev",
    e.NEXT = "down",
    e.FIRST = "first",
    e.LAST = "last",
    e
}({});
const q_ = "en"
  , z_ = e => {
    const t = document.createElement("div");
    return t.innerHTML = e,
    t.textContent || ""
}
  , j_ = {
    language: q_,
    id: "",
    label: "Transcrição",
    rtl: !1
}
  , X_ = (e, t) => {
    const {lang: n, cookie: o} = e.request
      , {captions: i, transcript: r} = o
      , [a] = (r || "").split(".")
      , [l] = (i || "").split(".")
      , s = r && t.find((e => e.language.includes(a))) || l && t.find((e => e.language.includes(l))) || n && t.find((e => n.includes(e.language))) || t.find((e => e.language.includes(q_))) || t[0] || j_;
    return s
}
  , Z_ = (e, t) => e.findIndex((e => e.startTime <= t && e.endTime > t))
  , Q_ = (e, t) => !!e.find((e => e.index === t))
  , J_ = e => e ? e.endTime - e.startTime : 0;
function ep(e, t, n, o) {
    const a = ( (e, t, n=null, o=null) => {
        let i;
        return i = t ? e.reduce(( (e, n) => (n.startTime >= t.startTime && n.endTime <= t.endTime && e.push(r(r({}, n), {}, {
            startTimeDisplay: Ya(Pa(n.startTime, t))
        })),
        e)), []) : (e => e.map((e => r(r({}, e), {}, {
            startTimeDisplay: Ya(e.startTime)
        }))))(null !== n || null !== o ? e.filter((e => {
            const t = null === n || e.startTime >= n
              , i = null === o || e.startTime <= o;
            return t && i
        }
        )) : e),
        i
    }
    )((e => e.map(( (e, t) => ({
        startTime: e.startTime,
        endTime: e.endTime,
        startTimeDisplay: "",
        text: z_(e.text),
        originalIndex: t
    }))))(e), !i.isGoogleBot && t, n, o)
      , l = (e => e.map(( (e, t, n) => {
        const o = n[t + 1];
        return o && o.startTime < e.endTime ? r(r({}, e), {}, {
            endTime: o.startTime
        }) : e
    }
    )))(( (e, t=20, n=20, o=10) => {
        if (0 === e.length)
            return [];
        let i, a, l, s, c;
        return d(e[0]),
        e.reduce((function(r, l, s, c) {
            var _;
            const {text: p, endTime: m} = l
              , v = function(e, t) {
                return e + 1 === t.length
            }(s, c);
            if (a += `${p} `,
            v)
                return u(m, r);
            const f = p.split(" ")
              , h = function(e) {
                return function(e) {
                    return [".", "?", "!"].some((t => e.trim().endsWith(t)))
                }(e[e.length - 1])
            }(f);
            i += f.length;
            const E = i >= n
              , g = i >= t && h
              , b = function(e, t, n) {
                return t - e > n
            }(l.endTime, null == (_ = c[s + 1]) ? void 0 : _.startTime, o);
            return (E || g || b) && (r = u(m, r),
            d(e[s + 1])),
            r
        }
        ), []).map(( (e, t) => r(r({}, e), {}, {
            originalIndex: t
        })));
        function d(e) {
            e && (i = 0,
            a = "",
            l = e.startTime,
            s = e.originalIndex,
            c = e.startTimeDisplay)
        }
        function u(e, t) {
            return t.concat({
                originalIndex: s,
                text: a.trim(),
                startTime: l,
                startTimeDisplay: c,
                endTime: e
            })
        }
    }
    )(a));
    return l
}
function tp(e) {
    var t;
    return (null == (t = e[0]) ? void 0 : t.startTime) || 0
}
function np(e) {
    var t;
    return (null == (t = e[e.length - 1]) ? void 0 : t.endTime) || 0
}
const op = (e, t) => {
    let n = {
        index: 0,
        diff: 1 / 0
    };
    for (let o = 0; o < t.length; o++) {
        if (t[o].startTime <= e && t[o].endTime >= e)
            return o;
        const i = Math.abs(t[o].startTime - e)
          , r = Math.abs(t[o].endTime - e)
          , a = Math.min(i, r);
        a < n.diff && (n = {
            index: o,
            diff: a
        })
    }
    return n.index
}
  , ip = e => i.isGoogleBot || Boolean(null == e ? void 0 : e.config.embed.tq)
  , rp = [Ba.EMPTY, Ba.HELP, Ba.SHARE, Ba.INTERACTIVE]
  , ap = ({config: e, store: t}) => {
    const {embed: n} = e;
    if (!n.settings.playbar)
        return !1;
    if (!Ua(n))
        return !1;
    const o = t.get("ui.player.breakpoint")
      , i = t.get("ui.player.mode");
    return Ec(hc.PROGRESS_BAR, i, o, e.request.flags)
}
  , lp = e => {
    const t = ip(e);
    return i.isGoogleBot && t
}
;
function sp(e) {
    e((e => ({
        displayList: r(r({}, e.displayList), {}, {
            aiWidget: !1
        })
    })))
}
const cp = ({config: e, store: t}) => {
    const {embed: n} = e;
    if (!Ua(n))
        return !1;
    const o = t.get("ui.player.breakpoint")
      , i = t.get("ui.player.mode");
    return Ec(hc.FULL_CONTROLS, i, o)
}
  , dp = e => {
    const {set: t, get: n} = e
      , o = function(e) {
        const t = M_(e)
          , n = k_(e)
          , o = (e => U_(e).purpose !== Ba.EMPTY)(e)
          , i = ( ({store: e, config: t, events: n, set: o}) => {
            var i;
            return n.on(xo, ( (e, t) => {
                o((e => {
                    var n;
                    return {
                        displayList: r(r({}, e.displayList), {}, {
                            cards: !(null == (n = t.embed) || null == (n = n.cards) || !n.length || e.appearance.isMenuBlockingUI)
                        })
                    }
                }
                ))
            }
            )),
            !(null == (i = t.embed) || null == (i = i.cards) || !i.length || e.get("ui.controlbar.isMenuFullWidth"))
        }
        )(e)
          , a = G_(e)
          , l = V_(e)
          , s = ap(e)
          , c = lp(e)
          , d = ip(e)
          , u = function(e) {
            const {purpose: t} = R_(e);
            return t !== O_.EMPTY
        }(e)
          , _ = (e => {
            const {config: t} = e;
            return null !== D_(t)
        }
        )(e)
          , p = cp(e)
          , m = o || _;
        return ( ({set: e, get: t, events: n, subscribe: o, performDelegateAction: i}) => {
            const a = e => {
                t().displayList.outro !== e && (e && (t().displayList.accessGate || t().displayList.ad || t().embed.background || t().embed.loop || t().outro.purpose === B_.BEGINNING) || (e ? i(lu, ( () => {
                    s(e)
                }
                )) : s(e)))
            }
            ;
            function l(e) {
                e ? a(!1) : t().playback.ended && a(!0)
            }
            function s(t) {
                e((e => ({
                    displayList: r(r({}, e.displayList), {}, {
                        outro: t
                    })
                }))),
                n.fire(t ? jo : Xo)
            }
            n.on([E.PLAY, E.SEEKED, qn, nn, Ht], ( () => a(!1))),
            n.on(tn, ( () => a(!0))),
            o((e => {
                var t;
                return null == e || null == (t = e.playback) ? void 0 : t.ended
            }
            ), (e => a(e))),
            o((e => {
                var t;
                return null == e || null == (t = e.displayList) ? void 0 : t.accessGate
            }
            ), l),
            o((e => {
                var t;
                return null == e || null == (t = e.displayList) ? void 0 : t.ad
            }
            ), l)
        }
        )(e),
        ( ({store: e, config: t, set: n}) => {
            e.watch("ui.controlbar.isMenuFullWidth", (e => {
                n((n => {
                    var o;
                    return {
                        displayList: r(r({}, n.displayList), {}, {
                            cards: !(null == (o = t.embed) || null == (o = o.cards) || !o.length || e)
                        })
                    }
                }
                ))
            }
            ))
        }
        )(e),
        ( ({set: e, events: t, store: n}) => {
            n.watch("ui.player.mode", (t => {
                t === sl.TINY && e((e => ({
                    displayList: r(r({}, e.displayList), {}, {
                        debugPanel: !1
                    })
                })))
            }
            )),
            t.on(yo, ( () => {
                e((e => n.get("ui.player.mode") === sl.TINY ? T_ : {
                    displayList: r(r({}, e.displayList), {}, {
                        debugPanel: !e.displayList.debugPanel
                    })
                }))
            }
            ))
        }
        )(e),
        (e => {
            const {set: t, get: n, subscribe: o, events: i} = e;
            function a(e={}) {
                n().displayList.sideDock && t((t => {
                    const {playback: n, displayList: o, appearance: a, embed: l, cards: s} = t
                      , {fullPlayerElement: c, alert: d, menu: _, toast: p} = o
                      , {playInitiated: m, targetTimeReached: v} = n
                      , {forceExitedFullscreen: f} = a
                      , h = Ca(a, e, "mousedOverSidedock")
                      , E = c || d || _ && a.isMenuBlockingUI || !!s.displayedCard || p && u();
                    return f ? T_ : m && v || E || l.autoHideControls ? h ? T_ : !a.externalDisplay && !a.pictureInPictureActive || E ? (i.fire(Zn, !1),
                    {
                        appearance: r(r({}, t.appearance), {}, {
                            mousedOverSidedock: h
                        }),
                        displayList: r(r({}, t.displayList), {}, {
                            sideDock: !1
                        })
                    }) : T_ : T_
                }
                ))
            }
            function l(e={}) {
                n().displayList.sideDock || t((t => {
                    const {displayList: n, appearance: o, embed: a, cards: l, playback: s} = t
                      , {menu: c, fullPlayerElement: d, alert: _, toast: p} = n
                      , m = d || _ || c && o.isMenuBlockingUI || !!l.displayedCard || p && u();
                    return Ua(a) ? m || s.isSegmentedPlaybackEnabled ? T_ : (i.fire(Zn, !0),
                    {
                        appearance: r(r({}, t.appearance), {}, {
                            mousedOverSidedock: Ca(t.appearance, e, "mousedOverSidedock")
                        }),
                        displayList: r(r({}, t.displayList), {}, {
                            sideDock: !0
                        })
                    }) : T_
                }
                ))
            }
            function s() {
                return a({
                    mousedOverSidedock: !1
                })
            }
            function c(e, t) {
                e && t && s()
            }
            function d(e, t) {
                !e && t && l()
            }
            function u() {
                return [sc.XXS, sc.XS].includes(n().appearance.playerBreakpoint)
            }
            i.on([Io, Po, Mn], a),
            i.on([Oo, Ei, E.ENTER_PICTURE_IN_PICTURE], l),
            i.on(xo, (function(n, o) {
                const i = M_(r(r({}, e), {}, {
                    config: o
                }));
                t((e => ({
                    displayList: r(r({}, e.displayList), {}, {
                        sideDock: i
                    })
                })))
            }
            )),
            o((e => {
                var t;
                return null == e || null == (t = e.playback) ? void 0 : t.targetTimeReached
            }
            ), (e => e && a())),
            o((e => {
                var t;
                return null == e || null == (t = e.appearance) ? void 0 : t.fullscreen
            }
            ), (e => !e && s())),
            o((e => {
                var t;
                return null == e || null == (t = e.displayList) ? void 0 : t.alert
            }
            ), (e => e && a())),
            o((e => {
                var t;
                return null == e || null == (t = e.displayList) ? void 0 : t.menu
            }
            ), (e => e ? c(e, n().appearance.isMenuBlockingUI) : d(e, n().appearance.isMenuBlockingUI))),
            o((e => {
                var t;
                return null == e || null == (t = e.appearance) ? void 0 : t.isMenuBlockingUI
            }
            ), (e => e ? c(n().displayList.menu, e) : d(n().displayList.menu, e))),
            o((e => {
                var t;
                return null == e || null == (t = e.displayList) ? void 0 : t.fullPlayerElement
            }
            ), (e => e ? s() : l())),
            o((e => {
                var t;
                return null == e || null == (t = e.displayList) ? void 0 : t.ad
            }
            ), (e => {
                e ? t((e => ({
                    displayList: r(r({}, e.displayList), {}, {
                        sideDock: !1
                    })
                }))) : n().displayList.sideDock || l()
            }
            )),
            o((e => {
                var t;
                return null == e || null == (t = e.cards) ? void 0 : t.displayedCard
            }
            ), (e => e && s())),
            o((e => {
                var t;
                return null == e || null == (t = e.displayList) ? void 0 : t.toast
            }
            ), (e => e && u() && s())),
            o((e => {
                var t;
                return null == e || null == (t = e.playback) ? void 0 : t.isSegmentedPlaybackEnabled
            }
            ), (e => {
                e ? s() : l()
            }
            ))
        }
        )(e),
        (e => {
            const {set: t, get: n, subscribe: o, events: i, config: a} = e;
            function l() {
                t((e => {
                    const {appearance: t, playback: n, embed: o} = e
                      , {externalDisplay: i} = t
                      , {scrubbing: l, paused: s} = n
                      , c = u(e)
                      , {embed: d} = a;
                    return Ua(o) ? t.playerSizeMode === sl.TINY || w_(d.settings) || c ? T_ : i ? {
                        displayList: r(r({}, e.displayList), {}, {
                            title: !0
                        })
                    } : !s || l ? T_ : {
                        displayList: r(r({}, e.displayList), {}, {
                            title: !0
                        })
                    } : T_
                }
                ))
            }
            function s() {
                t((e => {
                    const {appearance: t, playback: n} = e
                      , {externalDisplay: o} = t
                      , {playInitiated: i} = n
                      , a = u(e);
                    return t.playerSizeMode === sl.TINY || a ? {
                        displayList: r(r({}, e.displayList), {}, {
                            title: !1
                        })
                    } : o || !i ? T_ : {
                        displayList: r(r({}, e.displayList), {}, {
                            title: !1
                        })
                    }
                }
                ))
            }
            function c(e, t) {
                e && t && s()
            }
            function d(e, t) {
                !e && t && l()
            }
            function u(e) {
                const {fullPlayerElement: t, outro: n, menu: o, toast: i, topCenterActionItem: r} = e.displayList
                  , {isMenuBlockingUI: a} = e.appearance;
                return t || n || o && a || i || r
            }
            o((e => {
                var t;
                return null == e || null == (t = e.playback) ? void 0 : t.playInitiated
            }
            ), (e => e && s())),
            o((e => {
                var t;
                return null == e || null == (t = e.playback) ? void 0 : t.paused
            }
            ), (e => {
                e ? l() : s()
            }
            )),
            o((e => {
                var t;
                return null == e || null == (t = e.appearance) ? void 0 : t.fullscreen
            }
            ), (e => {
                e ? s() : l()
            }
            )),
            o((e => {
                var t;
                return null == e || null == (t = e.appearance) ? void 0 : t.externalDisplay
            }
            ), (e => {
                e ? l() : s()
            }
            )),
            o((e => {
                var t;
                return null == e || null == (t = e.displayList) ? void 0 : t.outro
            }
            ), (e => {
                e ? s() : l()
            }
            )),
            o((e => {
                var t;
                return null == e || null == (t = e.displayList) ? void 0 : t.fullPlayerElement
            }
            ), (e => {
                e ? s() : l()
            }
            )),
            o((e => {
                var t;
                return null == e || null == (t = e.displayList) ? void 0 : t.menu
            }
            ), (e => e ? c(e, n().appearance.isMenuBlockingUI) : d(e, n().appearance.isMenuBlockingUI))),
            o((e => {
                var t;
                return null == e || null == (t = e.appearance) ? void 0 : t.isMenuBlockingUI
            }
            ), (e => e ? c(n().displayList.menu, e) : d(n().displayList.menu, e))),
            o((e => {
                var t;
                return null == e || null == (t = e.overlay) ? void 0 : t.purpose
            }
            ), (e => {
                [Ba.NOT_SUPPORTED, Ba.HELP, Ba.EMPTY].includes(e) || s()
            }
            )),
            o((e => {
                var t;
                return null == e || null == (t = e.appearance) ? void 0 : t.playerSizeMode
            }
            ), (e => {
                e === sl.TINY ? s() : l()
            }
            )),
            o((e => {
                var t;
                return null == e || null == (t = e.displayList) ? void 0 : t.toast
            }
            ), (e => e ? s() : l())),
            o((e => {
                var t;
                return null == e || null == (t = e.displayList) ? void 0 : t.topCenterActionItem
            }
            ), (e => e ? s() : l())),
            i.on(On, s).on(Ht, l).on(xo, ( (n, o) => {
                t((t => ({
                    displayList: r(r({}, t.displayList), {}, {
                        title: k_(r(r({}, e), {}, {
                            config: o
                        }))
                    })
                })))
            }
            ))
        }
        )(e),
        ( ({set: e, subscribe: t}) => {
            t((e => {
                var t;
                return null == e || null == (t = e.overlay) ? void 0 : t.purpose
            }
            ), (t => (t => {
                e((e => ({
                    displayList: r(r({}, e.displayList), {}, {
                        overlay: t
                    })
                })))
            }
            )(!xa(t))))
        }
        )(e),
        ( ({get: e, set: t, subscribe: n}) => {
            n((e => {
                var t;
                return null == e || null == (t = e.alert) ? void 0 : t.currentAlert
            }
            ), (n => {
                const o = e().displayList.alert;
                if (!o && n === F_.EMPTY)
                    return;
                if (o && n !== F_.EMPTY)
                    return;
                const i = n !== F_.EMPTY;
                t((e => ({
                    displayList: r(r({}, e.displayList), {}, {
                        alert: i
                    })
                })))
            }
            ))
        }
        )(e),
        ( ({events: e, subscribe: t, set: n, get: o}) => {
            function i() {
                n((e => {
                    const {menu: t} = e.displayList;
                    return t ? {
                        displayList: r(r({}, e.displayList), {}, {
                            menu: !1
                        })
                    } : T_
                }
                ))
            }
            e.on(Ht, i),
            t((e => {
                var t;
                return null == e || null == (t = e.displayList) ? void 0 : t.menu
            }
            ), (t => {
                const n = t ? Wr : "";
                e.fire(Qn, n)
            }
            )),
            t((e => {
                var t;
                return null == e || null == (t = e.displayList) ? void 0 : t.transcript
            }
            ), (e => {
                var t, n, r, a;
                return e && ((null == (t = o()) ? void 0 : t.appearance.appBreakpoint) === sc.XS || (null == (n = o()) ? void 0 : n.appearance.appBreakpoint) === sc.XXS || (null == (r = o()) ? void 0 : r.appearance.appSizeMode) === sl.MINI || (null == (a = o()) ? void 0 : a.appearance.appSizeMode) === sl.TINY) && i()
            }
            )),
            t((e => {
                var t;
                return null == e || null == (t = e.appearance) ? void 0 : t.appBreakpoint
            }
            ), (e => {
                var t;
                return (null == (t = o()) ? void 0 : t.displayList.transcript) && (e === sc.XS || e === sc.XXS) && i()
            }
            )),
            t((e => {
                var t;
                return null == e || null == (t = e.appearance) ? void 0 : t.appSizeMode
            }
            ), (e => {
                var t;
                return (null == (t = o()) ? void 0 : t.displayList.transcript) && (e === sl.MINI || e === sl.TINY) && i()
            }
            ))
        }
        )(e),
        ( ({set: e, events: t}) => {
            const n = t => e((e => ({
                displayList: r(r({}, e.displayList), {}, {
                    ad: t
                })
            })));
            t.on(Sn, ( () => n(!0))),
            t.on([In, Ht], ( () => n(!1)))
        }
        )(e),
        ( ({set: e, get: t, config: n, events: o, subscribe: i, store: a, element: l}) => {
            let s = n;
            const c = (t={}) => {
                var n;
                (16 !== (null == (n = s.embed) || null == (n = n.settings) || null == (n = n.badge) ? void 0 : n.id) || t.isStockBadgeBehavior) && e((e => ({
                    displayList: r(r({}, e.displayList), {}, {
                        badge: !1
                    })
                })))
            }
              , d = (t={}) => {
                var n;
                (16 !== (null == (n = s.embed) || null == (n = n.settings) || null == (n = n.badge) ? void 0 : n.id) || t.isStockBadgeBehavior) && e((e => {
                    const {appearance: t} = e;
                    return [sl.MINI, sl.TINY].includes(t.playerSizeMode) ? T_ : s.embed.settings.badge ? {
                        displayList: r(r({}, e.displayList), {}, {
                            badge: !0
                        }),
                        appearance: r(r({}, e.appearance), {}, {
                            shouldRestoreBadge: !1
                        })
                    } : T_
                }
                ))
            }
            ;
            function u(t) {
                e((e => ({
                    displayList: r(r({}, e.displayList), {}, {
                        badge: G_({
                            config: t,
                            element: l
                        })
                    })
                })))
            }
            o.on(jn, (e => {
                var t;
                16 === (null == (t = s.embed) || null == (t = t.settings) || null == (t = t.badge) ? void 0 : t.id) && (e ? d({
                    isStockBadgeBehavior: !0
                }) : c({
                    isStockBadgeBehavior: !0
                }))
            }
            )),
            o.on(On, c),
            o.on(xo, ( (e, t) => {
                s = t,
                u(t)
            }
            )),
            o.on(Ht, ( () => {
                u(s)
            }
            )),
            a.watch("ui.player.mode", (n => {
                n !== sl.TINY && n !== sl.MINI || !t().displayList.badge ? t().appearance.shouldRestoreBadge && d() : e((e => ({
                    displayList: r(r({}, e.displayList), {}, {
                        badge: !1
                    }),
                    appearance: r(r({}, e.appearance), {}, {
                        shouldRestoreBadge: !0
                    })
                })))
            }
            )),
            i((e => {
                var t;
                return null == e || null == (t = e.playback) ? void 0 : t.paused
            }
            ), (e => {
                e ? d() : c()
            }
            )),
            i((e => {
                var t;
                return null == e || null == (t = e.playback) ? void 0 : t.playInitiated
            }
            ), (e => e && c())),
            i((e => {
                var t;
                return null == e || null == (t = e.displayList) ? void 0 : t.fullPlayerElement
            }
            ), (e => {
                (function(e) {
                    return [Ba.NOT_SUPPORTED, Ba.HELP, null].includes(e)
                }
                )(e) || c(),
                e || t().playback.playInitiated || d()
            }
            ))
        }
        )(e),
        ( ({set: e, subscribe: t}) => {
            t((e => {
                var t;
                return null == e || null == (t = e.notification) ? void 0 : t.currentNotification
            }
            ), (t => {
                (t => {
                    e((e => ({
                        displayList: r(r({}, e.displayList), {}, {
                            notification: t
                        })
                    })))
                }
                )(!!t)
            }
            ))
        }
        )(e),
        ( ({set: e, events: t}) => {
            const n = t => {
                e((e => ({
                    displayList: r(r({}, e.displayList), {}, {
                        pipOverlay: t
                    })
                })))
            }
            ;
            t.on(E.ENTER_PICTURE_IN_PICTURE, ( () => n(!0))),
            t.on(E.LEAVE_PICTURE_IN_PICTURE, ( () => n(!1)))
        }
        )(e),
        (e => {
            const {set: t, events: n, config: o, subscribe: i} = e;
            function a(e={}) {
                t((t => {
                    const {controlBar: o, embed: i, playback: a, displayList: l, appearance: s} = t
                      , c = Ca(s, e, "mousedOverControlBar")
                      , d = {
                        appearance: r(r({}, t.appearance), {}, {
                            mousedOverControlBar: c
                        })
                    };
                    return o.overrideBehavior || s.forceExitedFullscreen ? d : a.playInitiated && a.targetTimeReached || l.fullPlayerElement || i.autoHideControls || l.ad ? c ? d : !s.externalDisplay && !s.pictureInPictureActive || l.fullPlayerElement ? a.buffering || a.scrubbing ? d : (n.fire(jn, !1),
                    r(r({}, d), {}, {
                        displayList: r(r({}, t.displayList), {}, {
                            controlBar: !1
                        })
                    })) : d : d
                }
                ))
            }
            function l() {
                t((e => {
                    const {displayList: t, controlBar: o, embed: i} = e;
                    return t.controlBar ? T_ : Ua(i) ? o.overrideBehavior || t.fullPlayerElement ? T_ : (n.fire(jn, !0),
                    {
                        displayList: r(r({}, e.displayList), {}, {
                            controlBar: !0
                        })
                    }) : T_
                }
                ))
            }
            function s() {
                return a({
                    mousedOverControlBar: !1
                })
            }
            function c(n) {
                const o = V_(r(r({}, e), {}, {
                    config: n
                }));
                t((e => ({
                    displayList: r(r({}, e.displayList), {}, {
                        controlBar: o
                    })
                })))
            }
            n.on([Oo, qn, Bt, Ht], l),
            n.on(Io, s),
            n.on(Po, a),
            n.on(xo, (function(e, t) {
                c(t)
            }
            )),
            n.on([$.STREAM_ONLINE, $.STREAM_OFFLINE, $.EVENT_ENDED], (function() {
                c(o)
            }
            )),
            n.on(on, (function(e) {
                t((t => t.controlBar.overrideBehavior ? {
                    displayList: r(r({}, t.displayList), {}, {
                        controlBar: e
                    })
                } : T_))
            }
            )),
            i((e => {
                var t;
                return null == e || null == (t = e.appearance) ? void 0 : t.externalDisplay
            }
            ), (e => e && l())),
            i((e => {
                var t;
                return null == e || null == (t = e.playback) ? void 0 : t.targetTimeReached
            }
            ), (e => e && a())),
            i((e => {
                var t;
                return null == e || null == (t = e.appearance) ? void 0 : t.fullscreen
            }
            ), (e => {
                e ? s() : l()
            }
            )),
            i((e => {
                var t;
                return null == e || null == (t = e.displayList) ? void 0 : t.fullPlayerElement
            }
            ), (e => {
                e ? a() : l()
            }
            )),
            i((e => {
                var t;
                return null == e || null == (t = e.displayList) ? void 0 : t.menu
            }
            ), (e => {
                e && l()
            }
            ))
        }
        )(e),
        (e => {
            const {get: t, set: n, events: o, subscribe: i, config: a, bigPicture: l} = e;
            function s() {
                n((e => {
                    const {transcript: t} = e.displayList;
                    return t ? c(e, !1) : T_
                }
                ))
            }
            function c(e, t) {
                return {
                    displayList: r(r({}, e.displayList), {}, {
                        transcript: t
                    })
                }
            }
            o.on(xo, ( () => {
                n((t => c(t, ip(e))))
            }
            )),
            o.on(Gi, (function() {
                var e, o, i, a, s;
                const c = null == (e = t()) || null == (e = e.overlay) ? void 0 : e.purpose
                  , d = null == (o = t().displayList) ? void 0 : o.transcript
                  , u = null == (i = t()) || null == (i = i.displayList) ? void 0 : i.outro
                  , _ = null == (a = t()) || null == (a = a.displayList) ? void 0 : a.accessGate
                  , p = null == (s = t()) || null == (s = s.captions) ? void 0 : s.textTracks
                  , m = !!d || !u && rp.includes(c) && !!p.length && !_;
                t().embed.transcript && m && (n((e => r(r({}, e), {}, {
                    displayList: r(r({}, e.displayList), {}, {
                        transcript: !e.displayList.transcript
                    })
                }))),
                l.sendEvent(Xl.EMBEDDED_TRANSCRIPT_CLICK, {
                    name: d ? "exit_embed_transcript" : "open_embed_transcript",
                    copy: null,
                    location: "keyboard_shortcut",
                    element: "",
                    current_transcript_language: ""
                }))
            }
            )),
            o.on(Ui, s),
            i((e => {
                var t;
                return null == e || null == (t = e.displayList) ? void 0 : t.outro
            }
            ), (e => e && s())),
            i((e => {
                var t;
                return null == e || null == (t = e.displayList) ? void 0 : t.ad
            }
            ), (e => e && s())),
            i((e => {
                var t;
                return null == e || null == (t = e.appearance) ? void 0 : t.stereoscopicEnabled
            }
            ), (e => e && s())),
            i((e => {
                var t, n;
                return (null == e || null == (t = e.displayList) ? void 0 : t.overlay) && !rp.includes(null == e || null == (n = e.overlay) ? void 0 : n.purpose)
            }
            ), (e => e && s())),
            i((e => {
                var t;
                return null == e || null == (t = e.displayList) ? void 0 : t.accessGate
            }
            ), (e => e && s())),
            i((e => {
                var t;
                return null == e || null == (t = e.displayList) ? void 0 : t.transcript
            }
            ), (e => {
                var n;
                ( ({events: e}, t) => {
                    e.fire(En, t)
                }
                )({
                    events: o
                }, e);
                const i = null == (n = t()) || null == (n = n.captions) ? void 0 : n.textTrackEls;
                e && ( ({config: e, events: t}, n) => {
                    var o;
                    const i = n.map((e => ({
                        id: e.id,
                        label: e.label,
                        language: e.srclang
                    })))
                      , r = (null == (o = X_(e, i)) ? void 0 : o.language) || "";
                    t.fire(Fi, {
                        id: we(),
                        startTime: Date.now(),
                        defaultLanguage: r
                    })
                }
                )({
                    config: a,
                    events: o
                }, i)
            }
            )),
            i((e => {
                var t;
                return null == e || null == (t = e.displayList) ? void 0 : t.aiWidget
            }
            ), (e => e && s()))
        }
        )(e),
        (e => {
            const {set: t, get: n, subscribe: o, events: i, config: a} = e;
            function l() {
                t((e => ({
                    displayList: r(r({}, e.displayList), {}, {
                        progressBar: !1
                    })
                })))
            }
            function s() {
                t((e => {
                    const {appearance: t, displayList: n, embed: o, controlBar: i} = e
                      , {playerSizeMode: l, playerBreakpoint: s} = t;
                    return o.playbar ? n.ad ? T_ : Ec(hc.PROGRESS_BAR, l, s, a.request.flags) ? !i.showAllControls && n.controlBarButtons ? T_ : {
                        displayList: r(r({}, e.displayList), {}, {
                            progressBar: !0
                        })
                    } : T_ : T_
                }
                ))
            }
            o((e => {
                var t;
                return null == e || null == (t = e.displayList) ? void 0 : t.controlBarButtons
            }
            ), (e => {
                e && !n().controlBar.showAllControls ? l() : s()
            }
            )),
            o((e => {
                var t;
                return null == e || null == (t = e.controlBar) ? void 0 : t.showAllControls
            }
            ), (e => {
                !e && n().displayList.controlBarButtons ? l() : s()
            }
            )),
            o((e => {
                var t;
                return null == e || null == (t = e.displayList) ? void 0 : t.ad
            }
            ), (e => {
                e ? l() : s()
            }
            )),
            i.on(xo, ( (n, o) => {
                t((t => ({
                    displayList: r(r({}, t.displayList), {}, {
                        progressBar: ap(r(r({}, e), {}, {
                            config: o
                        }))
                    })
                })))
            }
            ))
        }
        )(e),
        (e => {
            const {subscribe: t, set: n, get: o, events: i} = e;
            function a(e) {
                i.fire(Bi, e),
                n((t => ({
                    displayList: r(r({}, t.displayList), {}, {
                        rightContentArea: e
                    }),
                    appearance: r(r({}, t.appearance), {}, {
                        rightContentAreaAnimating: !0
                    })
                }))),
                clearTimeout(l),
                l = setTimeout((function() {
                    n((e => ({
                        appearance: r(r({}, e.appearance), {}, {
                            rightContentAreaAnimating: !1
                        })
                    })))
                }
                ), 400)
            }
            let l;
            t((e => {
                var t, n;
                return (null == e || null == (t = e.displayList) ? void 0 : t.transcript) || (null == e || null == (n = e.displayList) ? void 0 : n.aiWidget)
            }
            ), (e => {
                var t;
                const n = null == (t = o()) || null == (t = t.displayList) ? void 0 : t.rightContentArea;
                e && !n ? a(!0) : !e && n && a(!1)
            }
            )),
            lp(e) && i.fire(Bi, !0)
        }
        )(e),
        ( ({set: e, get: t, events: n, subscribe: o, config: i, backbone: a}) => {
            function l() {
                e((e => ({
                    displayList: r(r({}, e.displayList), {}, {
                        captions: !1
                    })
                })))
            }
            function s() {
                e((e => {
                    const {appearance: t, embed: n} = e;
                    return n.cc ? t.pictureInPictureActive || n.background ? T_ : {
                        displayList: r(r({}, e.displayList), {}, {
                            captions: !0
                        })
                    } : (a.disableTextTrack(),
                    T_)
                }
                ))
            }
            n.on(L, s),
            n.on(E.ENTER_PICTURE_IN_PICTURE, l),
            n.on(E.LEAVE_PICTURE_IN_PICTURE, s),
            n.on(On, ( () => {
                i.embed.outro !== B_.NOTHING && l()
            }
            )),
            n.on(Ht, l),
            o((e => {
                var t;
                return null == e || null == (t = e.displayList) ? void 0 : t.fullPlayerElement
            }
            ), (e => {
                e ? l() : s()
            }
            )),
            o((e => {
                var t;
                return null == e || null == (t = e.playback) ? void 0 : t.paused
            }
            ), (e => {
                !e && s()
            }
            )),
            o((e => {
                var t;
                return null == e || null == (t = e.playback) ? void 0 : t.scrubbing
            }
            ), (e => {
                e && s()
            }
            )),
            o((e => {
                var t;
                return null == e || null == (t = e.displayList) ? void 0 : t.ad
            }
            ), (e => {
                e ? l() : s()
            }
            )),
            o((e => {
                var t;
                return null == e || null == (t = e.captions) ? void 0 : t.activeCues
            }
            ), (e => {
                var n;
                e.length && null != (n = t()) && null != (n = n.playback) && n.playInitiated ? s() : l()
            }
            ))
        }
        )(e),
        (e => {
            const {subscribe: t, events: n} = e;
            t((e => {
                var t;
                return null == e || null == (t = e.displayList) ? void 0 : t.toast
            }
            ), (e => n.fire(Xn, e)))
        }
        )(e),
        (e => {
            const {subscribe: t, set: n, get: o, events: i} = e;
            t((e => {
                var t;
                return null == e || null == (t = e.displayList) ? void 0 : t.transcript
            }
            ), (e => e && sp(n))),
            i.on(hn, (e => {
                e === ra.AI_WIDGET_ID && sp(n)
            }
            )),
            i.on(Wi, ( () => {
                const {toggleDisplayList: e, embed: t} = o();
                t.aiWidget && e("aiWidget")
            }
            ))
        }
        )(e),
        (e => {
            const {set: t, events: n} = e
              , o = e => {
                t((t => ({
                    displayList: r(r({}, t.displayList), {}, {
                        accessGate: e
                    })
                })))
            }
            ;
            n.on(Zi, ( () => {
                o(!0)
            }
            )),
            n.on(Qi, ( () => {
                o(!1)
            }
            ))
        }
        )(e),
        ( ({set: e, get: t, subscribe: n}) => {
            function o() {
                e((e => ({
                    displayList: r(r({}, e.displayList), {}, {
                        fullPlayerElement: t().displayList.accessGate || t().displayList.overlay
                    })
                })))
            }
            n((e => {
                var t;
                return null == e || null == (t = e.displayList) ? void 0 : t.overlay
            }
            ), ( () => o())),
            n((e => {
                var t;
                return null == e || null == (t = e.displayList) ? void 0 : t.accessGate
            }
            ), ( () => o()))
        }
        )(e),
        (e => {
            const {set: t, get: n, subscribe: o, events: i} = e;
            function a() {
                t((e => ({
                    displayList: r(r({}, e.displayList), {}, {
                        controlBarButtons: !1
                    })
                })))
            }
            function l() {
                Ua(n().embed) && (n().controlBar.isExpanded || t((e => ({
                    displayList: r(r({}, e.displayList), {}, {
                        controlBarButtons: !0
                    })
                }))))
            }
            function s() {
                n().controlBar.shouldRestoreButtonsDisplayed ? l() : a()
            }
            o((e => {
                var t;
                return null == e || null == (t = e.controlBar) ? void 0 : t.showAllControls
            }
            ), (e => {
                e ? l() : s()
            }
            )),
            o((e => {
                var t;
                return null == e || null == (t = e.controlBar) ? void 0 : t.isExpanded
            }
            ), (e => {
                e ? a() : s()
            }
            )),
            i.on(xo, ( (n, o) => {
                t((t => ({
                    displayList: r(r({}, t.displayList), {}, {
                        controlBarButtons: cp(r(r({}, e), {}, {
                            config: o
                        }))
                    })
                })))
            }
            ))
        }
        )(e),
        {
            debugPanel: false,
            cards: i,
            sideDock: t,
            title: n,
            controlBar: l,
            outro: false,
            overlay: o,
            alert: false,
            menu: false,
            ad: false,
            badge: a,
            notification: false,
            nudgeNotification: false,
            pipOverlay: false,
            transcript: d,
            progressBar: s,
            rightContentArea: c,
            captions: false,
            toast: false,
            topCenterActionItem: u,
            aiWidget: false,
            accessGate: _,
            fullPlayerElement: m,
            controlBarButtons: p
        }
    }(e)
      , i = (e, n) => {
        t((t => ({
            displayList: r(r({}, t.displayList), {}, {
                [e]: n
            })
        })))
    }
    ;
    return {
        displayList: o,
        setDisplayList: i,
        toggleDisplayList: e => {
            const t = n().displayList[e];
            i(e, !t)
        }
    }
}
;
function up(e) {
    const {config: t, store: o} = e
      , {video: i} = t
      , r = o.get("ui.player.width")
      , a = o.get("ui.player.height")
      , l = i.width
      , s = i.height
      , {videoWidth: c, videoHeight: d} = _p(r, a, l, s)
      , u = $c(e);
    return {
        playerBreakpoint: o.get("ui.player.breakpoint"),
        appBreakpoint: o.get("ui.app.breakpoint"),
        playerSizeMode: o.get("ui.player.mode"),
        appSizeMode: o.get("ui.app.mode"),
        transcriptNavActive: !1,
        fullscreen: !1,
        forceExitedFullscreen: !1,
        pictureInPictureActive: !1,
        externalDisplay: !1,
        mousedOverSidedock: !1,
        mousedOverControlBar: !1,
        isMenuBlockingUI: o.get("ui.controlbar.isMenuFullWidth"),
        isMenuVerticalVideoMode: o.get("ui.controlbar.isMenuVerticalVideoMode"),
        shouldRestoreBadge: !1,
        isVerticalVideo: o.get("ui.player.isVerticalVideo"),
        boundingClientRect: pr(e.element),
        isDisplayContextBackbone: e.displayContext === e.backbone,
        showAirPlayPicker: !1,
        shouldMenuItemsWrap: o.get("ui.controlbar.doMenuItemsWrap"),
        stereoscopicEnabled: !1,
        videoWidth: c,
        videoHeight: d,
        playerWidth: r,
        playerHeight: a,
        containerWidth: o.get("ui.container.width"),
        containerHeight: o.get("ui.container.height"),
        placeholderThumbnail: null != i && i.thumbnail_url ? n(null == i ? void 0 : i.thumbnail_url, {
            mw: "80",
            q: "85"
        }) : "",
        rightContentAreaAnimating: !1,
        isStartTimeThumbLoading: u
    }
}
function _p(e, t, n, o) {
    const i = n / o
      , r = i > e / t;
    return {
        videoWidth: r ? e : Math.round(t * i),
        videoHeight: r ? Math.round(e / i) : t
    }
}
const pp = (e, t) => {
    ke(( () => {
        const n = function(e) {
            return function() {
                for (var t = [], n = 0; n < arguments.length; n++)
                    t[n] = arguments[n];
                try {
                    return Promise.resolve(e.apply(this, t))
                } catch (He) {
                    return Promise.reject(He)
                }
            }
        }((function() {
            return function(e, t) {
                return e && e.then || (e = Promise.resolve(e)),
                t ? e.then(t) : e
            }(t.playbackEngineReady(), (function() {
                e()
            }
            ))
        }
        ));
        n()
    }
    ))
}
  , mp = e => ({
    onClick: t => {
        t.preventDefault(),
        t.stopPropagation(),
        e(t)
    }
    ,
    onKeyDown: t => {
        ["Enter", " "].includes(t.key) && document.body.classList.contains(ea.SHOWFOCUS) && (t.preventDefault(),
        t.stopPropagation(),
        e(t))
    }
    ,
    onMouseDown: e => {
        e.preventDefault()
    }
})
  , vp = () => {
    const e = Vv((e => e.playback.paused))
      , t = Vv((e => e.playback.scrubbing))
      , n = Vv((e => e.playback.scrubbingByFrame))
      , o = Vv((e => e.playback.playInitiated))
      , i = Vv((e => e.chromecast.isChromecastPlaying))
      , r = Vv((e => e.chromecast.isChromecastConnected))
      , a = Vv((e => e.playback.buffering))
      , l = Vv((e => e.playback.isAdPlaying))
      , s = Vv((e => e.embed.isTrailer))
      , c = Vv((e => e.embed.autoPlay))
      , d = Vv((e => e.displayList.outro))
      , u = Vv((e => e.displayList.ad))
      , _ = s && !o;
    let p = _l.PLAY;
    _ ? p = _l.TRAILER : c && (p = _l.PAUSE);
    const [m,v] = Me(p);
    return r && v(i ? _l.PAUSE : _l.PLAY),
    u && v(l ? _l.PAUSE : _l.PLAY),
    ke(( () => {
        d ? v(_l.REPLAY) : t && !d && v(e ? _l.PLAY : _l.PAUSE)
    }
    ), [d]),
    ke(( () => {
        t && !n || a || _ || r || d || u || v(e ? _l.PLAY : _l.PAUSE)
    }
    ), [e, a, _, r, d, u]),
    ke(( () => {
        o && v(_l.PAUSE)
    }
    ), [o]),
    {
        buttonState: m,
        setButtonState: v
    }
}
;
let fp = function(e) {
    return e.PREFS = "prefs",
    e.CHAPTERS = "chapters",
    e.TRANSCRIPT = "transcript",
    e.SIDEDOCK = "sidedock",
    e
}({})
  , hp = function(e) {
    return e.EMPTY = "empty",
    e.PREFS = "prefs",
    e.QUALITY = "quality",
    e.SPEED = "speed",
    e.AUDIO = "audio",
    e.CHAPTERS = "chapters",
    e.SUBTITLES = "subtitles",
    e.CUSTOMIZE = "customize",
    e.FONT = "font",
    e.BACKGROUND = "background",
    e.WINDOW = "window",
    e.PREVIEW = "preview",
    e.TRANSCRIPT_SETTINGS = "transcriptSettings",
    e.TRANSCRIPT_LANGUAGES = "transcriptLanguages",
    e.SIDEDOCK = "sidedock",
    e
}({})
  , Ep = function(e) {
    return e.SMALL = "small",
    e.MEDIUM = "medium",
    e.LARGE = "large",
    e
}({});
const gp = () => {
    const e = Rp()
      , t = Vv((e => e.embed.cc))
      , n = Vv((e => e.embed.speedChangeEnabled))
      , o = Vv((e => e.playback.qualities))
      , i = Vv((e => e.embed.quality))
      , r = Vv((e => e.chromecast.isChromecastConnected))
      , a = Vv((e => e.chapters.chapters))
      , l = Vv((e => e.embed.transcript))
      , s = Vv((e => e.embed.chapters))
      , c = Vv((e => e.playback.isSegmentedPlaybackEnabled))
      , d = Vv((e => e.playback.audioTracks))
      , u = Vv((e => e.displayList.ad))
      , _ = Vv((e => e.appearance.isDisplayContextBackbone))
      , p = e && t
      , m = !(!i || null == o || !o.length)
      , v = d.length > 1
      , f = _ && !!(n || m || v || p) && !r && !u
      , h = !(null == a || !a.length) && s && !u && !c
      , E = e && l;
    return {
        [fp.PREFS]: f,
        [fp.CHAPTERS]: h,
        [fp.TRANSCRIPT]: E
    }
}
;
let bp = function(e) {
    return e.IDLE = "idle",
    e.LOADING = "loading",
    e.LOADED = "loaded",
    e.ERROR = "error",
    e
}({});
function Cp() {}
const Tp = e => {
    const [t,n] = Me(bp.IDLE)
      , o = Ve()
      , i = Be(function(e) {
        return function() {
            for (var t = [], n = 0; n < arguments.length; n++)
                t[n] = arguments[n];
            try {
                return Promise.resolve(e.apply(this, t))
            } catch (He) {
                return Promise.reject(He)
            }
        }
    }((function() {
        if (null == o || !o.current)
            return function(e) {
                if (e && e.then)
                    return e.then(Cp)
            }(function(t, i) {
                try {
                    var r = function() {
                        let t;
                        return n(bp.LOADING),
                        function(e, t) {
                            var n = e();
                            return n && n.then ? n.then(t) : t(n)
                        }((function() {
                            return function(e, t) {
                                return void 0 ? t ? t(e) : e : (e && e.then || (e = Promise.resolve(e)),
                                t ? e.then(t) : e)
                            }(rl(e), (function(e) {
                                t = e
                            }
                            ))
                        }
                        ), (function() {
                            o.current = t,
                            n(bp.LOADED)
                        }
                        ))
                    }()
                } catch (He) {
                    return i()
                }
                return r && r.then ? r.then(void 0, i) : r
            }(0, (function(e) {
                n(bp.ERROR)
            }
            )))
    }
    )), [e]);
    return {
        readyState: t,
        load: i,
        module: (null == o ? void 0 : o.current) || null
    }
}
  , yp = (e, t, n) => {
    ke(( () => {
        function o(n) {
            n.key !== e && n.code !== e || t(n)
        }
        function i(t) {
            t.key !== e && t.code !== e || !n || n(t)
        }
        return window.addEventListener("keydown", o),
        n && window.addEventListener("keyup", i),
        () => {
            window.removeEventListener("keydown", o),
            n && window.removeEventListener("keyup", i)
        }
    }
    ), [t, n, e])
}
  , Lp = ({setHoveredChapterId: e, progressBarAndButtonsRef: t}) => {
    const n = Vv((e => e.displayList.menu))
      , o = Vv((e => e.setDisplayList))
      , i = Ve(null)
      , r = Ve(null)
      , [a,l] = Me(!1)
      , [s,c] = Me(!1)
      , d = e => t => {
        e(t),
        o("menu", t),
        e !== l && l(!1),
        e !== c && c(!1)
    }
    ;
    n || (l(!1),
    c(!1));
    const u = d(l)
      , _ = d(c)
      , p = {
        [fp.PREFS]: {
            isMenuDisplayed: a,
            setMenuDisplayed: u,
            buttonRef: i,
            progressBarAndButtonsRef: t
        },
        [fp.CHAPTERS]: {
            isMenuDisplayed: s,
            setMenuDisplayed: _,
            buttonRef: r,
            progressBarAndButtonsRef: t,
            onMenuOptionMouseEnter: t => {
                var n;
                return e(parseInt(null == t || null == (n = t.currentTarget) || null == (n = n.dataset) ? void 0 : n.id, 10))
            }
            ,
            onMenuOptionMouseLeave: () => e(null)
        }
    };
    return p
}
;
let Ap = function(e) {
    return e[e.AUTO = 0] = "AUTO",
    e[e.BOTTOM = 1] = "BOTTOM",
    e[e.CENTER = 2] = "CENTER",
    e
}({});
const Sp = () => {
    const e = Vv((e => e.embed.playButtonPosition))
      , t = Vv((e => e.embed.playbar))
      , n = Vv((e => e.appearance.playerSizeMode))
      , o = Vv((e => e.appearance.isVerticalVideo))
      , {buttonState: i} = vp()
      , r = n === sl.TINY
      , a = n === sl.MINI && o;
    return i === _l.REPLAY ? Ap.BOTTOM : r || a || e === Ap.CENTER ? Ap.CENTER : e === Ap.BOTTOM || e !== Ap.AUTO || t ? Ap.BOTTOM : Ap.CENTER
}
  , Ip = () => {
    const e = Vv((e => e.playback.volume))
      , t = Vv((e => e.playback.muted))
      , n = Vv((e => e.setPlayback))
      , o = () => {
        n("muted", !1),
        e <= 0 && n("volume", 100)
    }
      , i = () => {
        n("muted", !0)
    }
    ;
    return {
        mute: i,
        unmute: o,
        toggleMuted: () => {
            t || e <= 0 ? o() : i()
        }
    }
}
  , Op = (e=1e4) => {
    const [t,n] = Me(!1)
      , [o,i] = Me(e)
      , [r,a] = Me(Date.now());
    return {
        hasError: t,
        componentTimeout: o,
        componentVersion: r,
        onError: () => {
            n(!0)
        }
        ,
        onReload: () => {
            n(!1),
            i(o + 1e3),
            a(Date.now())
        }
    }
}
;
let Pp = function(e) {
    return e.CC = "cc",
    e.VOLUME = "volume",
    e.CHROMECAST = "chromecast",
    e.AIRPLAY = "airplay",
    e.STEREOSCOPIC = "stereoscopic",
    e.PIP = "pip",
    e.FULLSCREEN = "fullscreen",
    e.VIMEO_LOGO = "vimeo_logo",
    e
}({});
const Rp = () => Vv((e => zd(e)))
  , Np = () => {
    const e = Rp()
      , t = Vv((e => e.embed.cc))
      , n = Vv((e => e.playback.canPlayPictureInPicture))
      , o = Vv((e => e.embed.fullscreen))
      , r = Vv((e => e.embed.showVimeoLogo))
      , a = Vv((e => e.embed.volume))
      , l = Vv((e => e.appearance.fullscreen))
      , s = Vv((e => e.embed.airplay))
      , c = Vv((e => e.playback.supportsAirPlay))
      , d = Vv((e => e.embed.chromecast))
      , u = Vv((e => e.chromecast.supportsChromecast))
      , _ = Vv((e => e.chromecast.isChromecastReady))
      , p = Vv((e => e.appearance.stereoscopicEnabled))
      , m = Vv((e => e.playback.supportsStereoscopic))
      , v = Vv((e => e.displayList.ad))
      , f = Vv((e => e.playback.loadedMetadata))
      , h = Vv((e => {
        var t;
        return null == (t = e.interactive.hotspots) ? void 0 : t.length
    }
    ))
      , E = Vv((e => e.interactive.enabled))
      , g = Vv((e => e.interactive.ready))
      , b = Vv((e => e.liveEvent.isLiveEvent))
      , C = Vv((e => e.liveEvent.isArchived))
      , T = !!E && (!g || h)
      , y = e && t
      , L = c && f && !v && !T && s
      , A = d && u && _ && !v && !T && (!b || C)
      , S = p && m && !v
      , I = n && !v
      , O = (o || l) && !(i.iOS && h)
      , P = r && !v;
    return {
        [Pp.CC]: y,
        [Pp.AIRPLAY]: L,
        [Pp.CHROMECAST]: A,
        [Pp.FULLSCREEN]: O,
        [Pp.PIP]: I,
        [Pp.STEREOSCOPIC]: S,
        [Pp.VIMEO_LOGO]: P,
        [Pp.VOLUME]: a
    }
}
  , Dp = e => {
    const t = Vv((e => e.appearance.playerSizeMode))
      , n = Vv((e => e.appearance.playerBreakpoint))
      , o = Vv((e => e.config.request.flags));
    return Ec(e, t, n, o)
}
  , wp = e => {
    let t = [];
    return (null != e && e.children ? Array.from(e.children) : []).forEach((e => {
        var n;
        const o = window.getComputedStyle(e);
        if (!o.display || "none" === o.display)
            return;
        const i = "none" !== o.pointerEvents;
        e.tabIndex > -1 && i && t.push(e),
        null != (n = e.children) && n.length && (t = t.concat(wp(e)))
    }
    )),
    t
}
  , kp = e => {
    document.body.classList.toggle(ea.SHOWFOCUS, e)
}
;
function Mp() {
    return document.activeElement
}
function Vp(e) {
    return null == e ? void 0 : e.contains(Mp())
}
function Bp(e, t) {
    let n = wp(e)
      , o = n.indexOf(Mp())
      , i = "prev" === t ? o - 1 : o + 1
      , r = null;
    r = i >= n.length ? n[0] : i < 0 ? n[n.length - 1] : n[i],
    r && r.focus()
}
const xp = ["s", "?"]
  , Up = ({parentRef: e, isActive: t, toggleKey: n, customKeyHandlers: o={}, externalElement: i, onEscape: r=nl, onToggle: a=nl}) => {
    const l = Vv((e => e.config.view))
      , s = Vv((e => e.embed.controls))
      , c = Vv((e => e.embed.background))
      , d = Vv((e => e.embed.keyboard))
      , u = Vv((e => e.element))
      , _ = Ve(null)
      , p = Ve(t)
      , m = Ve(null)
      , v = Ve(null);
    function f(e) {
        0 !== e.detail && kp(!1)
    }
    function h(e, t=0) {
        t >= 5 || e && (e.focus(),
        e !== Mp() && (clearTimeout(m.current),
        m.current = setTimeout(( () => h(e, t + 1)), 100)))
    }
    function E() {
        const t = wp(e.current);
        t.length > 0 && h(t[0])
    }
    function g() {
        _.current && (h(_.current),
        _.current = null),
        clearTimeout(v.current),
        v.current = setTimeout(( () => {
            !u.contains(Mp()) && null != i && i.current && h(i.current)
        }
        ), 500)
    }
    function b() {
        var t;
        return null == e || null == (t = e.current) ? void 0 : t.contains(Mp())
    }
    function C(e) {
        if (xp.includes(e.key) || "Space" === e.code)
            return !0;
        if (e.ctrlKey || e.metaKey || e.altKey || "Shift" === e.key)
            return !0;
        if ("keydown" !== e.type)
            return !0;
        if (!s || c)
            return !0;
        const t = e.target || e.srcElement
          , n = u.contains(t)
          , o = t.tagName;
        if ("INPUT" === o || "SELECT" === o || "TEXTAREA" === o || t.isContentEditable) {
            const t = !n
              , o = n && "Escape" !== e.key && "Tab" !== e.key && e.shiftKey;
            if (t || o)
                return !0
        }
        return !ya(l)
    }
    const T = Be((i => {
        if (C(i))
            return;
        "Escape" !== i.key ? kp(!0) : kp(!1);
        const l = i.key
          , s = {
            Escape: () => {
                null != e && e.current && p.current && (i.preventDefault(),
                null == r || r(),
                g())
            }
            ,
            Tab: () => {
                var n;
                const o = i.shiftKey ? "prev" : "next"
                  , r = "dialog" === (null == e || null == (n = e.current) || null == n.getAttribute ? void 0 : n.getAttribute("role"));
                (t || b()) && r && (i.preventDefault(),
                Bp(e.current, o))
            }
        };
        n && (s[n] = () => {
            null == a || a(!p.current)
        }
        ),
        "function" == typeof s[l] && s[l](),
        "function" == typeof o[l] && o[l](i)
    }
    ), [o, t, b, r, a, e, C, n]);
    return ke(( () => {
        t ? E() : !t && p.current && g(),
        p.current = t
    }
    ), [t]),
    ke(( () => (d && (document.addEventListener("click", f, !1),
    document.addEventListener("keydown", T, !1)),
    () => {
        document.removeEventListener("click", f, !1),
        document.removeEventListener("keydown", T, !1)
    }
    )), [d, T]),
    {
        onFocus: function(t) {
            var n, o;
            (null == (n = e.current) ? void 0 : n.contains(Mp())) && (null == (o = e.current) || !o.contains(t.relatedTarget)) && !_.current && (_.current = t.relatedTarget)
        },
        focusFirstItem: E
    }
}
  , Hp = ({menuRef: e, panelRef: t, buttonRef: n, isActive: o, toggleKey: i, shouldTrapFocus: r=!1, onBack: a=nl, setMenuDisplayed: l=nl}) => {
    const s = Be((e => {
        Vp(t.current) && (e.preventDefault(),
        Bp(t.current, "prev"))
    }
    ), [t])
      , c = Be((e => {
        Vp(t.current) && (e.preventDefault(),
        Bp(t.current, "next"))
    }
    ), [t])
      , d = Be((e => {
        if (Vp(t.current)) {
            const t = e.target
              , n = t.getAttribute("aria-haspopup")
              , o = t.getAttribute("aria-expanded");
            "true" === n && "true" === o ? t.click() : a(e)
        }
    }
    ), [t, a])
      , u = Be((e => {
        if (Vp(t.current)) {
            const t = e.target
              , n = t.getAttribute("aria-haspopup")
              , o = t.getAttribute("aria-expanded");
            "true" === n && "false" === o && t.click()
        }
    }
    ), [t])
      , _ = Be((t => {
        var o;
        if ((null == (o = e.current) ? void 0 : o.contains(t.target)) && null != n && n.current) {
            const o = !t.shiftKey;
            if (r) {
                const n = o ? "next" : "prev";
                return t.preventDefault(),
                void Bp(e.current, n)
            }
            const a = wp(e.current)
              , l = a.indexOf(t.target);
            var i;
            (o && l === a.length - 1 || !o && 0 === l) && (t.preventDefault(),
            null == (i = n.current) || i.focus())
        }
    }
    ), [e, n, r]);
    return Up({
        parentRef: t,
        isActive: o,
        toggleKey: i,
        onEscape: () => {
            l(!1)
        }
        ,
        onToggle: e => {
            l(e)
        }
        ,
        externalElement: n,
        customKeyHandlers: {
            ArrowUp: s,
            ArrowDown: c,
            ArrowLeft: d,
            ArrowRight: u,
            Tab: _
        }
    })
}
  , Fp = e => {
    const t = Vv((e => e.appearance.appSizeMode))
      , n = Vv((e => e.appearance.appBreakpoint))
      , o = t === sl.MINI || t === sl.TINY || n === sc.XXS || n === sc.XS;
    return {
        role: o ? "dialog" : void 0,
        ariaModal: !!o || void 0,
        ariaHidden: !e || void 0
    }
}
  , Gp = (e, t, n=300) => {
    const o = P(t, n)
      , i = Ve(new ResizeObserver(o));
    ke(( () => {
        const t = i.current
          , n = null == e ? void 0 : e.current;
        return n && t.observe(n),
        () => {
            n && t.unobserve(n)
        }
    }
    ), [])
}
;
let Wp = function(e) {
    return e.DOLBY_VISION = "dolbyVision",
    e.CLOSE = "close",
    e.PIP = "pip",
    e.AIRPLAY = "airPlay",
    e.ENTER_FULLSCREEN = "enterFullscreen",
    e.EXIT_FULLSCREEN = "exitFullscreen",
    e.GEAR = "gear",
    e.VIMEO = "vimeo",
    e.VIMEO_SMALL = "vimeoSmall",
    e.ENTER_PICTURE_IN_PICTURE = "enterPictureInPicture",
    e.EXIT_PICTURE_IN_PICTURE = "exitPictureInPicture",
    e.PAUSE = "pause",
    e.PLAY = "play",
    e.REPLAY = "replay",
    e.CHAPTERS = "chapters",
    e.POINT = "point",
    e.CC = "cc",
    e.CC_FILLED = "ccFilled",
    e.CHECKMARK = "checkmark",
    e.STEREOSCOPIC = "stereoscopic",
    e.PERSON_FILLED = "personFilled",
    e.CHEVRON_DOWN = "chevronDown",
    e.CHEVRON_RIGHT = "chevronRight",
    e.CLOCK = "clock",
    e.CLOCK_FILLED = "clockFilled",
    e.COLLECTIONS = "collections",
    e.DISMISS_X = "dismissX",
    e.HEART = "heart",
    e.HEART_FILLED = "heartFilled",
    e.HEART_WIDER_FILLED = "heartWiderFilled",
    e.HEART_WIDER_BROKEN_FILLED = "heartWiderBrokenFilled",
    e.ONDEMAND = "ondemand",
    e.PAPER_PLANE = "paperPlane",
    e.POP_OUT = "popOut",
    e.VOLUME_OFF_FILLED = "volumeOffFilled",
    e.VOLUME_ON_FILLED = "volumeOnFilled",
    e.FAST_FORWARD = "fastForward",
    e.INFO_CIRCLE = "infoCircle",
    e.TRANSCRIPT_ON = "transcriptOn",
    e.TRANSCRIPT_OFF = "transcriptOff",
    e.SEARCH = "search",
    e.CHEVRON_UP = "chevronUp",
    e.CLOSE_CIRCLE = "closeCircle",
    e.SPINNER = "spinner",
    e.SLIDERS = "sliders",
    e.SWITCH_CONTAINER = "switchContainer",
    e.SWITCH_CIRCLE = "switchCircle",
    e.WARN_CIRCLE = "warnCircle",
    e.THUMBS_UP = "thumbsUp",
    e.THUMBS_DOWN = "thumbsDown",
    e.THUMBS_UP_FILLED = "thumbsUpFilled",
    e.THUMBS_DOWN_FILLED = "thumbsDownFilled",
    e.LINK = "link",
    e.SPARKLE_TWO_STARS_FILLED = "sparkleTwoStarsFilled",
    e.WARN_TRIANGLE = "warnTriangle",
    e.VERTICAL_ELLIPSIS = "verticalEllipsis",
    e.PLUS_SYMBOL = "plusSymbol",
    e.FACEBOOK = "facebook",
    e.EMAIL = "email",
    e.EMBED = "embed",
    e.PREVIOUS = "previous",
    e.TWITTER = "twitter",
    e.VOD = "vod",
    e.VOD_DOWNLOAD = "vodDownload",
    e.VOD_RENT = "vodRent",
    e.VOD_SUBSCRIBE = "vodSubscribe",
    e.CAMERA = "camera",
    e
}({});
const Yp = () => {
    const e = Vv((e => e.toggleDisplayList));
    return {
        label: "Perguntar ao Vimeo AI",
        enabled: Vv((e => e.embed.aiWidget)),
        onSelect: () => e("aiWidget"),
        icon: Wp.SPARKLE_TWO_STARS_FILLED
    }
}
  , $p = () => {
    const e = Vv((e => e.setUser));
    return {
        label: "Adicionar `as coleções",
        enabled: Vv((e => e.embed.collections)),
        onSelect: () => e("collected", !0),
        icon: Wp.COLLECTIONS
    }
}
  , {Provider: Kp, useStore: qp} = xe()
  , zp = ({player: e, children: t}) => (Ue((e => {}
)),
He(Kp, {
    createStore: () => Fe(( (t, n) => {
        const {config: o, events: i, uuid: a, element: l, store: s, loadVideoViaIframe: c, loadVideoViaConfig: d, performDelegateAction: u, bigPicture: _} = e
          , p = {
            set: t,
            get: n,
            events: i,
            store: s,
            get config() {
                return e.config
            },
            get bigPicture() {
                return e.bigPicture
            },
            get backbone() {
                return e.backbone
            }
        };
        return r(r(r(r(r(r(r(r({
            config: o,
            element: l,
            uuid: a,
            view: o.view,
            events: i,
            bigPicture: _,
            performDelegateAction: u,
            loadVideoViaIframe: c,
            loadVideoViaConfig: d
        }, (e => {
            const t = r(r({}, function() {
                const t = D_(e.config)
                  , n = (null == t ? void 0 : t.gate_type) || Vs.EMPTY;
                return Fs(n, e.config, null == t ? void 0 : t.gate_id)
            }()), {}, {
                accessGateLoaded: !1,
                accessGateReady: !1,
                setAccessGateLoaded: function() {
                    e.set((e => ({
                        accessGate: r(r({}, null == e ? void 0 : e.accessGate), {}, {
                            accessGateLoaded: !0
                        })
                    })))
                },
                setAccessGateReady: function() {
                    e.set((e => ({
                        accessGate: r(r({}, null == e ? void 0 : e.accessGate), {}, {
                            accessGateReady: !0
                        })
                    }))),
                    n(xs.OPENED)
                },
                closeAccessGate: i,
                sendGateBPEvent: n
            });
            function n(t, n) {
                var o;
                null != (o = e.config.embed.access_gates) && o.length && e.bigPicture.sendEvent(Xl.PROCESS_STEP, {
                    process_name: "access_gate",
                    step_name: t,
                    status: t === xs.ERROR ? "fail" : "success",
                    error: (null == n ? void 0 : n.message) || null,
                    error_code: "number" == typeof (null == n ? void 0 : n.code) ? `${n.code}` : null
                })
            }
            function o(t, n=null) {
                const o = Fs(t, e.config, n);
                e.set((e => ({
                    accessGate: r(r({}, null == e ? void 0 : e.accessGate), o)
                }))),
                e.events.fire(Zi, o.purpose)
            }
            function i(t) {
                e.set((t => ({
                    accessGate: r(r({}, null == t ? void 0 : t.accessGate), {}, {
                        accessGateLoaded: !1,
                        accessGateReady: !1
                    }, Fs(Vs.EMPTY, e.config))
                }))),
                e.events.fire(Qi, t),
                n(xs.CLOSED)
            }
            function a() {
                var t, n;
                const r = e.config.embed.access_gates;
                null != r && r.length && r.forEach((t => {
                    !function(t) {
                        const {gate_type: n, placement: i, timecode: r, gate_id: a} = t;
                        function l({currentTime: t}) {
                            t >= r && (o(n, a),
                            e.events.off(E.TIME_UPDATE, l))
                        }
                        function s() {
                            o(n, a),
                            e.events.off(On, s)
                        }
                        Ws(n, e.config) || (i === Bs.DURING_VIDEO && e.events.on(E.TIME_UPDATE, l),
                        i === Bs.AFTER_VIDEO && e.events.on(On, s),
                        e.events.on(xo, (function() {
                            e.events.off(E.TIME_UPDATE, l),
                            e.events.off(On, s)
                        }
                        )))
                    }(t)
                }
                ));
                const a = D_(e.config)
                  , l = null == (t = e.get()) || null == (t = t.accessGate) ? void 0 : t.gateId
                  , s = (null == (n = e.get()) || null == (n = n.accessGate) ? void 0 : n.purpose) || Vs.EMPTY
                  , c = null == a ? void 0 : a.gate_id
                  , d = (null == a ? void 0 : a.gate_type) || Vs.EMPTY
                  , u = l !== c || s !== d;
                s !== Vs.EMPTY && u && i(),
                d !== Vs.EMPTY && c && u && (o(d, c),
                e.events.once(mi, ( () => {
                    e.events.fire(Zi, d)
                }
                )))
            }
            return a(),
            e.events.on(xo, (function() {
                a()
            }
            )),
            {
                accessGate: t
            }
        }
        )(p)), jp(p)), Zp(p)), em(p)), tm(p)), im(p)), dm(p)), um(p))
    }
    )),
    children: t
}))
  , jp = e => {
    const t = Xp(e)
      , {set: n, events: o} = e;
    return o.on(Ht, ( () => {
        n(( () => ({
            colors: Xp(e)
        })))
    }
    )),
    o.on(Yt, ( (e, t) => {
        const o = el(e);
        if (!o)
            return;
        const i = Xr[t];
        n((e => ({
            colors: r(r({}, e.colors), {}, {
                [i]: o
            })
        })))
    }
    )),
    {
        colors: t
    }
}
;
function Xp(e) {
    const {embed: t} = e.config;
    return {
        colorOne: el(t.color_one) || el(zr[Yr]),
        colorTwo: el(t.color_two) || el(t.color) || el(zr[$r]),
        colorThree: el(t.color_three) || el(zr[Kr]),
        colorFour: el(t.color_four) || el(zr[qr])
    }
}
const Zp = e => {
    const t = Qp(e)
      , {set: n, events: o} = e;
    return o.on(xo, ( () => {
        n(( () => ({
            embed: Qp(e)
        })))
    }
    )),
    {
        embed: t
    }
}
;
function Qp(e) {
    const {config: t} = e;
    return {
        playerUrl: t.player_url,
        referrer: t.request.referrer,
        transparent: !!t.embed.transparent,
        videoId: t.video.id,
        vimeoUrl: t.vimeo_url,
        onsite: !!t.embed.on_site
    }
}
let Jp = function(e) {
    return e.EMPTY = "empty",
    e.PRIVATE_LOCKED = "private-locked",
    e.PASSWORD = "password",
    e.ERROR = "error",
    e.GEO_BLOCKED = "geo-blocked",
    e.DRM_PLAYBACK_UNAVAILABLE = "drm-playback-unavailable",
    e
}({});
const em = e => {
    const {get: t, set: n, events: o} = e;
    function i() {
        n(( () => ({
            error: {
                type: null,
                title: null,
                message: null
            }
        })))
    }
    return o.on(Tn, ( (e, o) => {
        var i;
        const r = null == (i = t()) || null == (i = i.error) ? void 0 : i.type;
        x_(r, e, o) && n(( () => ({
            error: {
                type: e,
                title: null == o ? void 0 : o.title,
                message: null == o ? void 0 : o.message
            }
        })))
    }
    )),
    o.on(Cn, ( (e, t) => {
        e !== Jp.ERROR || n(( () => ({
            error: {
                type: ma.LOCAL_ACCESS_GATE_ERROR,
                title: t.title,
                message: t.message
            }
        })))
    }
    )),
    o.on(Ut, (e => {
        e === Ba.ERROR && n(( () => ({
            error: {
                type: ma.LOAD_VIDEO_VIA_CONFIG,
                title: "Desculpe",
                message: "Houve um problema. Por favor, tente novamente."
            }
        })))
    }
    )),
    o.on(Eo, i),
    o.on($o, ( () => {
        var e;
        const n = va();
        (null == (e = t()) || null == (e = e.error) ? void 0 : e.type) === n.type && i()
    }
    )),
    {
        error: {
            type: null,
            title: null,
            message: null
        }
    }
}
  , tm = e => {
    const {set: t, events: n} = e
      , o = {
        purpose: nm(e.config.view)
    };
    return n.on(xo, (function() {
        t(( () => ({
            localAccessGate: {
                purpose: nm(e.config.view)
            }
        })))
    }
    )),
    n.on(Cn, (e => {
        t((t => ({
            localAccessGate: r(r({}, t.localAccessGate), {}, {
                purpose: e
            })
        })))
    }
    )),
    {
        localAccessGate: o
    }
}
;
function nm(e) {
    return e === wr.geoBlocked ? Jp.GEO_BLOCKED : e === wr.error ? Jp.ERROR : e === wr.privateLocked ? Jp.PRIVATE_LOCKED : e === wr.privatePassword ? Jp.PASSWORD : e === wr.drmPlaybackUnavailable ? Jp.DRM_PLAYBACK_UNAVAILABLE : Jp.EMPTY
}
const om = [wr.main, wr.privateUnlocked]
  , im = e => {
    const {set: t, events: n} = e
      , o = rm(e);
    return n.on(nr, (e => {
        t((t => ({
            login: r(r({}, t.login), {}, {
                status: e
            })
        })))
    }
    )),
    n.on(Mo, ( () => {
        t(( () => ({
            login: rm(e)
        })))
    }
    )),
    n.on(xo, ( () => {
        t(( () => ({
            login: rm(e)
        })))
    }
    )),
    {
        login: o
    }
}
;
function rm(e) {
    return {
        status: am(e)
    }
}
function am(e) {
    const {config: t} = e;
    return t.user.logged_in ? om.includes(t.view) ? $s.LOGGED_IN_HAS_ACCESS : $s.LOGGED_IN_NO_ACCESS : $s.NOT_LOGGED_IN
}
function lm(e, t) {
    let n = e
      , o = t;
    return n % 320 != 0 && (n = 100 * Math.ceil(e / 100),
    o = Math.round(n / e * t)),
    {
        width: n,
        height: o
    }
}
function sm({width: e, height: t, baseUrl: o, crop: r=!1}) {
    o = o.replace(/\.[^/.]+$/, "");
    let a = {};
    const l = parseInt(e, 10)
      , s = parseInt(t, 10);
    return 0 === l || isNaN(l) || (r ? a.w = l : a.mw = l),
    0 === s || isNaN(s) || (r ? a.h = s : a.mh = s),
    i.devicePixelRatio > 1 && (a.q = 70),
    n(o, a)
}
function cm(e, t=0) {
    return function(e) {
        return new Promise(( (t, n) => {
            const o = new Image;
            function i() {
                wc.captureBreadcrumb(`Load image: ${e}`, {}),
                n(new Error("Failed to load image."))
            }
            o.onload = function() {
                o && o.width > 0 && o.height > 0 ? t(o) : i()
            }
            ,
            o.onerror = i,
            o.src = e
        }
        ))
    }(e).catch((n => (wc.captureException(n, {
        extra: {
            imageUrl: e
        }
    }),
    t > 0 ? cm(e, t - 1) : new Promise(( () => {}
    )))))
}
const dm = e => {
    const {set: t, get: n, events: o, store: a} = e
      , l = (e, n) => {
        t((t => ({
            videoThumbnail: r(r({}, t.videoThumbnail), {}, {
                [e]: n
            })
        })))
    }
      , s = () => l("isDisplayed", !0)
      , c = () => l("isDisplayed", !1);
    function d() {
        return !!e.config.video.thumbnail_url
    }
    function u() {
        const t = a.get(Bd) && !a.get(Ud)
          , n = e.config.embed.autoplay
          , o = e.backbone && !e.backbone.paused;
        return t || !n && !o || Pd.isCastConnected
    }
    function _() {
        return lm(a.get("ui.player.width") * i.devicePixelRatio, a.get("ui.player.height") * i.devicePixelRatio)
    }
    const p = () => (o.fire(tr),
    Promise.resolve());
    function m() {
        if (!d())
            return u() && s(),
            p();
        const {width: n, height: o} = _()
          , i = e.config.video.thumbnail_url
          , c = sm({
            width: n,
            height: o,
            baseUrl: i
        });
        l("width", n);
        const m = cm(c, 3).then((e => (e && a.dispatch(( (e, t) => ({
            type: Tu,
            payload: {
                width: e,
                height: t
            }
        }))(e.width, e.height)),
        u() && (t((e => ({
            videoThumbnail: r(r({}, e.videoThumbnail), {}, {
                thumbnailUrl: c,
                thumbnailBaseUrl: i
            })
        }))),
        s()),
        e)));
        if (!u())
            return p();
        const v = new Promise((e => {
            setTimeout(e, 2e3)
        }
        ));
        return Promise.race([m, v]).catch((e => {}
        )).finally(( () => {
            p()
        }
        ))
    }
    function v() {
        var e, t, o;
        if (null == (e = n()) || null == (e = e.videoThumbnail) || !e.isDisplayed || null == (t = n()) || null == (t = t.videoThumbnail) || !t.thumbnailUrl)
            return;
        const {width: i} = _();
        i <= (null == (o = n()) || null == (o = o.videoThumbnail) ? void 0 : o.width) || 0 === i || m()
    }
    o.on(gn, s),
    o.on(bn, c),
    o.on(xo, (t => {
        var o;
        const i = e.config.video.thumbnail_url
          , r = null == (o = n()) || null == (o = o.videoThumbnail) ? void 0 : o.thumbnailBaseUrl;
        t || i && r && r !== i ? m() : p()
    }
    )),
    o.on(ao, v),
    o.on([b.BUFFER_ENDED, E.PLAYING], c),
    a.watch("ui.player.width", P(v, 150)),
    a.watch("ui.preview.scaleFactor", (e => {
        l("shouldCoverBackground", e > 1)
    }
    ));
    const {width: f, height: h} = _()
      , g = e.config.video.thumbnail_url;
    return {
        videoThumbnail: {
            thumbnailUrl: d() ? sm({
                width: f,
                height: h,
                baseUrl: g
            }) : "",
            thumbnailBaseUrl: g,
            width: f,
            isDisplayed: !1,
            shouldCoverBackground: a.get("ui.preview.scaleFactor") > 1
        },
        setVideoThumbnail: l
    }
}
  , um = e => {
    const t = _m(e)
      , {set: n, events: o} = e;
    return o.on(xo, ( () => {
        n(( () => ({
            user: _m(e)
        })))
    }
    )),
    o.on(Mo, ( () => {
        n(( () => ({
            user: _m(e)
        })))
    }
    )),
    {
        user: t
    }
}
;
function _m(e) {
    const {config: t} = e
      , {user: n} = t;
    return {
        isClipOwner: !!n.owner
    }
}
let pm = function(e) {
    return e.LIKES = "likes",
    e.WATCH_LATER = "watchlater",
    e.FOLLOWING = "following",
    e
}({});
function mm() {}
const vm = () => {
    const e = qp((e => e.events))
      , t = qp((e => e.bigPicture))
      , n = qp((e => e.user.isClipOwner))
      , o = qp((e => e.performDelegateAction))
      , i = Vv((e => e.user.loggedIn))
      , r = Vv((e => e.user.liked))
      , a = Vv((e => e.embed.like))
      , l = Vv((e => e.embed.likePopupUrl))
      , s = Vv((e => e.user.persistUserAction))
      , c = r ? "Descurtir" : "Curtir"
      , d = i ? c : "Curtir (isto abre em uma nova janela)"
      , u = r ? Wp.HEART_FILLED : Wp.HEART
      , {openLoginPopup: _} = Lm({
        url: l,
        context: Ks.LOGIN_LIKE
    })
      , p = function(e) {
        return function() {
            for (var t = [], n = 0; n < arguments.length; n++)
                t[n] = arguments[n];
            try {
                return Promise.resolve(e.apply(this, t))
            } catch (He) {
                return Promise.reject(He)
            }
        }
    }((function() {
        if (t.sendEvent(Xl.SELECT_LIKE_HEART_ICON, {}, {
            [Zl.WEB]: {
                target: i ? null : "reg modal",
                target_path: i ? null : l,
                copy: "like"
            },
            [Zl.PRODUCT_ANALYTICS]: {
                flow: i ? null : "open_embed_reg_modal",
                element: "icon",
                copy: "like"
            }
        }),
        e.fire(co),
        !n)
            return function(e, t) {
                var n = function() {
                    if (!i)
                        return function(e, t) {
                            return function(e, t, n) {
                                if (n)
                                    return t ? t(e()) : e();
                                try {
                                    var o = Promise.resolve(e());
                                    return t ? o.then(t) : o
                                } catch (He) {
                                    return Promise.reject(He)
                                }
                            }(e, mm, t)
                        }(_)
                }();
                return n && n.then ? n.then(t) : t()
            }(0, (function() {
                r ? o(eu, ( () => {
                    s(pm.LIKES, "DELETE"),
                    e.fire(No)
                }
                )) : o(Jd, ( () => {
                    s(pm.LIKES, "PUT"),
                    e.fire(Ro)
                }
                ))
            }
            ))
    }
    ));
    return {
        label: c,
        ariaLabel: d,
        enabled: a,
        onSelect: p,
        icon: u
    }
}
;
function fm() {}
const hm = () => {
    const e = Vv((e => e.bigPicture))
      , t = Vv((e => e.setOverlay))
      , n = Vv((e => e.embed.shareUrl))
      , o = Vv((e => e.title.title))
      , r = Ve(!1)
      , a = Nl(n, hl.SHARE)
      , l = Vv((e => e.embed.share))
      , s = Vv((e => e.embed.embedOnlyShare))
      , c = s ? "Incorporação" : "Compartilhar"
      , d = function(e) {
        return function() {
            for (var t = [], n = 0; n < arguments.length; n++)
                t[n] = arguments[n];
            try {
                return Promise.resolve(e.apply(this, t))
            } catch (He) {
                return Promise.reject(He)
            }
        }
    }((function() {
        if (r.current)
            return;
        r.current = !0,
        e.sendEvent(Xl.SELECT_PLAYER_SHARE, {
            ab_group: null
        }, {
            [Zl.WEB]: {
                target: "share overlay",
                target_path: null,
                copy: "share"
            },
            [Zl.PRODUCT_ANALYTICS]: {
                flow: "viewer_home_from_embed_player",
                element: "icon",
                copy: "share"
            }
        });
        const n = i.webShare && (i.iOS || i.android || i.mobileAndroid) && !s;
        return function(i, r) {
            var l = function() {
                if (n)
                    return function(e) {
                        if (e && e.then)
                            return e.then(fm)
                    }(function(e, t) {
                        try {
                            var n = e()
                        } catch (He) {
                            return t(He)
                        }
                        return n && n.then ? n.then(void 0, t) : n
                    }((function() {
                        return function(e, t) {
                            return void 0 ? t ? t(e) : e : (e && e.then || (e = Promise.resolve(e)),
                            t ? e.then(t) : e)
                        }(navigator.share({
                            title: o,
                            url: a
                        }), (function() {
                            e.sendEvent(Xl.SELECT_PLAYER_SHARE_COMPLETE, {
                                ab_group: null
                            }, {
                                [Zl.WEB]: {
                                    target: null,
                                    target_path: a,
                                    copy: null
                                },
                                [Zl.PRODUCT_ANALYTICS]: {
                                    flow: "share_video",
                                    element: "icon",
                                    copy: null
                                }
                            })
                        }
                        ))
                    }
                    ), (function(e) {
                        "AbortError" !== e.name && t("purpose", Ba.SHARE)
                    }
                    )));
                t("purpose", Ba.SHARE)
            }();
            return l && l.then ? l.then(r) : r()
        }(0, (function() {
            r.current = !1
        }
        ))
    }
    ));
    return {
        label: c,
        enabled: l,
        onSelect: d,
        icon: Wp.PAPER_PLANE
    }
}
  , Em = () => {
    const e = Vv((e => e.vod.vodButtonVisible))
      , t = Vv((e => e.vod.vodLabel));
    return {
        label: t,
        enabled: !(!e || !t),
        onSelect: Om(),
        icon: Wp.ONDEMAND
    }
}
;
function gm() {}
const bm = () => {
    const e = qp((e => e.events))
      , t = qp((e => e.bigPicture))
      , n = qp((e => e.performDelegateAction))
      , o = Vv((e => e.embed.privacy))
      , i = Vv((e => e.embed.videoUrl))
      , r = Vv((e => e.user.watchLater))
      , a = Vv((e => e.user.loggedIn))
      , l = Vv((e => e.embed.watchLaterPopupUrl))
      , s = Vv((e => e.user.persistUserAction))
      , c = Vv((e => e.embed.watchLater))
      , d = Vv((e => e.user.watchLater))
      , u = d ? "Remover de “Assistir Depois”" : "Adicionar a “Assistir depois”"
      , _ = a ? u : "Adicionar ao “Assistir depois” (isso abre em uma nova janela)"
      , p = d ? Wp.CLOCK_FILLED : Wp.CLOCK
      , {openLoginPopup: m} = Lm({
        url: l,
        context: Ks.LOGIN_WATCH_LATER
    })
      , v = function(e) {
        return function() {
            for (var t = [], n = 0; n < arguments.length; n++)
                t[n] = arguments[n];
            try {
                return Promise.resolve(e.apply(this, t))
            } catch (He) {
                return Promise.reject(He)
            }
        }
    }((function() {
        if (t.sendEvent(Xl.SELECT_PLAYER_ADD_TO_WATCH_LATER, {}, {
            [Zl.WEB]: {
                target: a ? null : "reg modal",
                target_path: a ? null : l,
                copy: "add to watch later"
            },
            [Zl.PRODUCT_ANALYTICS]: {
                flow: a ? null : "open_embed_reg_modal",
                element: "icon",
                copy: "add to watch later"
            }
        }),
        e.fire(uo),
        i || o === kt)
            return function(e, t) {
                var n = function() {
                    if (!a)
                        return function(e, t) {
                            return function(e, t, n) {
                                if (n)
                                    return t ? t(e()) : e();
                                try {
                                    var o = Promise.resolve(e());
                                    return t ? o.then(t) : o
                                } catch (He) {
                                    return Promise.reject(He)
                                }
                            }(e, gm, t)
                        }(m)
                }();
                return n && n.then ? n.then(t) : t()
            }(0, (function() {
                r ? n(nu, ( () => {
                    s(pm.WATCH_LATER, "DELETE"),
                    e.fire(wo)
                }
                )) : n(tu, ( () => {
                    s(pm.WATCH_LATER, "PUT"),
                    e.fire(Do)
                }
                ))
            }
            ))
    }
    ));
    return {
        label: u,
        ariaLabel: _,
        enabled: c,
        onSelect: v,
        icon: p
    }
}
;
let Cm = function(e) {
    return e.VOD = "vod",
    e.LIKE = "like",
    e.WATCH_LATER = "watch_later",
    e.COLLECTIONS = "collections",
    e.SHARE = "share",
    e.AI = "ai",
    e
}({});
const Tm = () => ({
    [Cm.VOD]: Em(),
    [Cm.LIKE]: vm(),
    [Cm.WATCH_LATER]: bm(),
    [Cm.COLLECTIONS]: $p(),
    [Cm.SHARE]: hm(),
    [Cm.AI]: Yp()
});
let ym = null;
const Lm = ({url: e, context: t, delegateArg: n}) => {
    const o = qp((e => e.events))
      , i = qp((e => e.embed.onsite))
      , r = qp((e => e.loadVideoViaIframe))
      , a = qp((e => e.performDelegateAction));
    return {
        openLoginPopup: () => new Promise((l => {
            switch (t) {
            case Ks.PRIVATE_LOCKED:
                a(ru, ( () => {
                    ym = hr(e, "login", {
                        width: 670,
                        height: 545,
                        scrollbars: "yes",
                        resizable: "yes",
                        toolbar: "no"
                    })
                }
                ));
                break;
            case Ks.LOGIN_LIKE:
            case Ks.LOGIN_WATCH_LATER:
                a(ru, ( () => {
                    ym = hr(e, "login", {
                        width: 670,
                        height: 545
                    })
                }
                )),
                o.fire(To, t);
                break;
            case Ks.PURCHASE:
                a(ou, ( () => {
                    ym = hr(e, "purchase", {
                        width: 790,
                        height: 670
                    })
                }
                ), n),
                o.fire(To, t)
            }
            window.confirmLoginAction = function(e, t) {
                o.fire(ko, t),
                o.once(Mo, ( () => l()))
            }
            ,
            window.closePopup = function() {
                if (ym) {
                    try {
                        ym.close(),
                        o.fire(Lo, t),
                        o.once(Mo, ( () => l()))
                    } catch (He) {}
                    ym = null
                }
            }
            ,
            i || (window.confirmPurchase = function(e, t, n) {
                if (t)
                    return r(e),
                    void l();
                n && o.fire(Fn)
            }
            )
        }
        ))
    }
}
;
function Am(e, t, n) {
    return n ? t ? t(e) : e : (e && e.then || (e = Promise.resolve(e)),
    t ? e.then(t) : e)
}
function Sm(e) {
    return function() {
        for (var t = [], n = 0; n < arguments.length; n++)
            t[n] = arguments[n];
        try {
            return Promise.resolve(e.apply(this, t))
        } catch (He) {
            return Promise.reject(He)
        }
    }
}
function Im() {}
const Om = e => {
    const t = Sm((function() {
        return function() {
            var e = function() {
                if (!Ps())
                    return function(e) {
                        if (e && e.then)
                            return e.then(Im)
                    }(function(e, t) {
                        try {
                            var n = e()
                        } catch (He) {
                            return t(He)
                        }
                        return n && n.then ? n.then(void 0, t) : n
                    }((function() {
                        return Am(m(l), (function() {
                            _("paused", !1)
                        }
                        ))
                    }
                    ), (function(e) {
                        wc.captureException(e),
                        v("purpose", Ba.ERROR)
                    }
                    )));
                p(l)
            }();
            if (e && e.then)
                return e.then(Im)
        }()
    }
    ))
      , n = qp((e => e.events))
      , o = qp((e => e.embed.videoId))
      , i = qp((e => e.embed.referrer))
      , r = qp((e => e.embed.playerUrl))
      , a = Vv((e => e.vod.productId))
      , l = Vv((e => e.vod.featureId))
      , s = Vv((e => e.vod.isFeature))
      , c = Vv((e => e.vod.purchased))
      , d = Vv((e => e.vod.url))
      , u = Vv((e => e.vod.isComingSoon))
      , _ = Vv((e => e.setPlayback))
      , p = qp((e => e.loadVideoViaIframe))
      , m = qp((e => e.loadVideoViaConfig))
      , v = Vv((e => e.setOverlay))
      , f = ( () => {
        const e = Bv().getState
          , t = qp((e => e.embed.onsite));
        return function(n) {
            if (!n)
                return;
            const o = n.indexOf("#") > -1
              , i = e().playback.currentTime
              , r = e().playback.duration
              , a = e().playback.paused
              , l = e().setPlayback;
            !o && i > 0 && i < r - 30 && !a && (n += `#at=${Math.floor(i)}`),
            t ? window.location.href = n : (window.open(n),
            l("paused", !0))
        }
    }
    )()
      , h = e || a;
    let E = `https://${r}/video/${l || o}/purchase/vod`;
    h && (E += `/${h}`),
    E += `?referrer=${encodeURIComponent(i || "")}`;
    const {openLoginPopup: g} = Lm({
        url: E,
        context: Ks.PURCHASE,
        delegateArg: [h]
    });
    return Sm((function() {
        return n.fire(mo, h),
        c ? !s && l ? void t() : void _("paused", !1) : u ? void f(d) : (g(),
        Am())
    }
    ))
}
  , Pm = () => {
    const e = Vv((e => e.playback.canSeekForward))
      , t = Vv((e => e.playback.maxPlayedTime));
    return n => e || t >= n
}
  , Rm = () => {
    const e = Ve(null)
      , t = Ve(null)
      , n = Bv()
      , o = Vv((e => e.setControlBar));
    return {
        startExpandingProgressBar: function() {
            clearTimeout(e.current),
            clearTimeout(t.current),
            e.current = setTimeout(( () => {
                "expanded" !== n.getState().controlBar.progressBarTransitionState && o("progressBarTransitionState", "expanding")
            }
            ), Lc)
        },
        endExpandingProgressBar: function() {
            clearTimeout(e.current),
            clearTimeout(t.current);
            const i = n.getState().controlBar.progressBarTransitionState;
            "collapsed" !== i && ("expanded" === i ? t.current = setTimeout(( () => {
                o("progressBarTransitionState", "collapsing")
            }
            ), Lc) : o("progressBarTransitionState", "collapsing"))
        },
        onExpandTransitionEnd: function() {
            const e = n.getState().controlBar.progressBarTransitionState;
            "expanding" === e ? o("progressBarTransitionState", "expanded") : "collapsing" === e && o("progressBarTransitionState", "collapsed")
        }
    }
}
  , Nm = () => {
    const e = Ve(!1)
      , t = Bv()
      , n = Vv((e => e.element))
      , o = Vv((e => e.setPlayback))
      , i = Vv((e => e.progressController))
      , r = qp((e => e.bigPicture))
      , a = e => n.classList.toggle(na.SCRUBBING, e);
    function l(e) {
        return i.canSeekNow || i.canSeekToTime(e)
    }
    function s(n) {
        e.current = !l(n),
        e.current || (o("scrubbing", !0),
        a(!0),
        (e => {
            const {chapters: n, embed: o, playback: i} = t.getState()
              , {chapters: a} = n;
            if (!a.length || !o.chapters)
                return;
            const l = ( (e, t) => t.reduce(( (t, n) => {
                if (null === t)
                    return n;
                const o = n.startTime - e
                  , i = t.startTime - e;
                return Math.abs(o) > Math.abs(i) ? t : n
            }
            ), null))(e, a);
            if (!l)
                return;
            const s = l.startTime
              , c = e - s
              , d = Math.abs(c) <= 5
              , u = Va(a, i.currentFragment);
            r.sendEvent(Xl.CHAPTER_SEGMENT_CLICK, {
                seek_event_start_time: e,
                is_chapter_seek: d,
                nearest_chapter_start_time: s,
                chapter_seek_event_delta: c,
                total_no_chapters_at_seek: a.length,
                fragment_no_chapters_at_seek: u.length
            })
        }
        )(n),
        o("currentTime", n))
    }
    return {
        startScrub: s,
        continueScrub: function(n) {
            l(n) && "expanding" !== t.getState().controlBar.progressBarTransitionState && (e.current ? s(n) : o("currentTime", n))
        },
        endScrub: function() {
            e.current = !1,
            o("scrubbing", !1),
            a(!1),
            function() {
                const {playback: e, liveEvent: n} = t.getState();
                n.dvrEnabled && !n.isArchived && r.sendEvent(e.atLiveEdge ? Xl.SEEK_TO_LIVE_EDGE : Xl.SEEK_BEHIND_LIVE_EDGE)
            }()
        }
    }
}
  , Dm = (e, t) => {
    const n = Vv((e => e.playback.currentFragment))
      , o = Vv((e => e.playback.currentTime))
      , i = Vv((e => e.playback.liveEdgeTime))
      , r = Vv((e => e.playback.liveTailTime))
      , a = Vv((e => e.playback.atLiveEdge))
      , l = Vv((e => e.liveEvent.isLiveEvent))
      , s = Vv((e => e.liveEvent.dvrEnabled))
      , c = Vv((e => e.liveEvent.isPlayable))
      , d = Vv((e => e.liveEvent.isArchived))
      , u = Vv((e => e.liveEvent.isEnded))
      , _ = Vv((e => e.playback.playInitiated))
      , p = u && !_ && 0 === o
      , m = d && 0 !== n.duration;
    return l && (s ? p : !d && !c) ? 0 : l && (s ? !p && !m && a : !d && c) ? 1 : !s || p || m || a ? ( (e, t) => {
        const {startTime: n, endTime: o} = t;
        return e < n ? 0 : e > o ? 1 : (e - n) / (o - n)
    }
    )(t, e) : Ma(t, r, i)
}
  , wm = () => {
    const e = Vv((e => e.liveEvent.isLiveEvent))
      , t = Vv((e => e.liveEvent.isPlayable))
      , n = Vv((e => e.liveEvent.isArchived))
      , o = Vv((e => e.liveEvent.isEnded))
      , i = Vv((e => e.liveEvent.dvrEnabled));
    return !e || t || n || i && o
}
;
function km(e) {
    var t, n, o, a, l, s, c;
    const {config: d, events: u, parentUrl: _, backbone: p} = e
      , {embed: m, request: v, video: f} = d
      , h = !!m.autoplay
      , E = !(!m.autoplay || null == (t = v.flags) || !t.autohide_controls)
      , g = !!m.settings.playbar
      , b = !!m.settings.like
      , C = !!m.settings.share
      , T = "number" != typeof m.settings.share && !(null == (n = m.settings.share) || !n.embed_only)
      , y = !!m.settings.collections
      , L = !!m.settings.watch_later
      , A = !(null == (o = m.settings) || !o.watch_trailer || m.autoplay || !m.on_site)
      , S = lc(p, null == (a = f.live_event) ? void 0 : a.dvr)
      , I = !!(m.settings.speed && S && z.settingPlaybackRate)
      , O = !!m.keyboard
      , P = !!m.settings.logo
      , R = !!m.settings.volume
      , N = !!m.settings.fullscreen
      , D = !(null == (l = f.live_event) || null == (l = l.settings) || !l.hide_live_label)
      , w = !(null == (s = f.live_event) || !s.show_viewer_count)
      , k = !!m.settings.custom_logo
      , M = function(e) {
        var t;
        const {config: n} = e;
        let o = {
            customLogoUrl: null,
            customLogoImg: null,
            customLogoSticky: !1,
            customLogoWidth: null,
            customLogoHeight: null
        };
        if (null == (t = n.embed.settings.custom_logo) || !t.img)
            return o;
        const r = n.embed.settings.custom_logo;
        let a = r.img;
        return i.devicePixelRatio >= 2 && (a = a.replace(/(mw|mh)=(\d+)/g, (function(e, t, n) {
            return t + "=" + 2 * parseInt(n, 10)
        }
        ))),
        o = {
            customLogoUrl: Fl(r.url),
            customLogoImg: a,
            customLogoSticky: r.sticky,
            customLogoWidth: r.width,
            customLogoHeight: r.height
        },
        o
    }(e)
      , V = !!m.settings.background
      , B = 0 !== m.settings.controls
      , x = !!m.transparent
      , U = Mm(e)
      , H = !!m.settings.audio_tracks
      , F = !!m.settings.airplay
      , G = !!m.settings.chapters
      , W = !!m.settings.chromecast
      , Y = !!m.settings.cc
      , $ = !!m.settings.quality
      , K = m.settings.play_button_position
      , q = !!m.settings.watch_full_video
      , j = !!m.settings.ask_ai
      , X = !!f.spatial && !!m.settings.spatial_compass
      , Z = f.unlisted_hash
      , Q = !!d.embed.settings.badge
      , J = m.tq || ""
      , ee = v.ai_widget_signature
      , te = 0 !== m.unmute_button
      , ne = !!m.settings.pip
      , oe = !!m.loop
      , ie = xl(m.context)
      , re = Boolean("public" === f.embed_permission && m.settings.embed)
      , ae = f.share_url
      , le = `https://${d.player_url}/video/${f.id}/share`
      , se = f.embed_code
      , ce = f.url
      , de = f.privacy
      , ue = 1 === (d.embed.dnt || (null == (c = d.request.flags) ? void 0 : c.dnt))
      , _e = function(e) {
        return Object.keys(e).reduce(( (t, n) => r(r({}, t), {}, {
            [n]: gc(e[n])
        })), {})
    }(d.request.flags)
      , pe = d.vimeo_api_url
      , me = d.embed.cards
      , ve = !!U || !!j;
    return ve && u.fire(xi),
    {
        autoPlay: h,
        autoHideControls: E,
        playbar: g,
        like: b,
        share: C,
        embedOnlyShare: T,
        collections: y,
        watchLater: L,
        isTrailer: A,
        speedChangeEnabled: I,
        keyboard: O,
        showVimeoLogo: P,
        volume: R,
        fullscreen: N,
        hideLiveLabel: D,
        showViewerCount: w,
        customLogo: k,
        customLogoFields: M,
        background: V,
        controls: B,
        transparent: x,
        transcript: U,
        rightContentAreaEnabled: ve,
        multipleAudioTracks: H,
        airplay: F,
        chapters: G,
        cc: Y,
        chromecast: W,
        quality: $,
        playButtonPosition: K,
        parentUrl: _,
        watchFullVideo: q,
        aiWidget: j,
        compass: X,
        videoUnlistedHash: Z,
        badge: Q,
        transcriptQuery: J,
        aiWidgetSignature: ee,
        unmuteButton: te,
        pip: ne,
        loop: oe,
        svvContext: ie,
        allowEmbedShare: re,
        shareUrl: ae,
        embedCode: se,
        videoUrl: ce,
        playerShareUrl: le,
        privacy: de,
        doNotTrack: ue,
        flags: _e,
        vimeoApiUrl: pe,
        cards: me,
        likePopupUrl: Nl(`https://${d.player_url}/video/${f.id}/login/like`, hl.LIKE),
        watchLaterPopupUrl: Nl(`https://${d.player_url}/video/${f.id}/login/watch-later`, hl.WATCH_LATER)
    }
}
function Mm(e) {
    const {embed: t, video: n} = e.config
      , o = n.live_event
      , i = !o || o.archive.status === zl.done || o.dvr;
    return !!t.settings.transcript && i
}
function Vm(e, t) {
    var n;
    return null != e && null != (n = e.request) && null != (n = n.ab_tests) && n[t] ? e.request.ab_tests[t] : {}
}
const Bm = [{
    id: .5,
    label: "0.5x"
}, {
    id: .75,
    label: "0.75x"
}]
  , xm = {
    id: 1,
    label: "Normal"
}
  , Um = [{
    id: 1.25,
    label: "1.25x"
}, {
    id: 1.5,
    label: "1.5x"
}, {
    id: 2,
    label: "2x"
}]
  , Hm = [xm].concat(Um)
  , Fm = [].concat(Bm, [xm], Um)
  , Gm = [].concat(Bm, [xm]);
function Wm(e) {
    var t;
    const {config: n, backbone: o, progressController: r} = e
      , a = Ym(e)
      , l = !!i.airPlay
      , s = n.embed.quality ? Sa(o.qualities, n.embed.quality) : o.qualities
      , c = $m(o.qualities, n.embed.quality)
      , d = qm(n);
    return {
        playInitiated: !1,
        targetTimeReached: !1,
        scrubbing: !1,
        scrubbingByFrame: !1,
        paused: !n.embed.autoplay || (null == (t = n.video.live_event) || null == (t = t.archive) ? void 0 : t.status) === zl.done,
        buffering: !1,
        loadedTime: 0,
        currentTime: o.currentTime,
        maxPlayedTime: r.maxPlayedTime,
        liveEdgeTime: o.liveEdgeTime,
        atLiveEdge: o.atLiveEdge,
        liveTailTime: o.liveTailTime,
        hasFragments: d,
        currentFragment: e.fragmentsHandler.currentFragment,
        duration: n.video.duration,
        qualities: s,
        currentQuality: c,
        playbackRates: a,
        loadedMetadata: o.readyState >= 1,
        loadedData: o.readyState > 1,
        canPlayPictureInPicture: e.canPlayPictureInPicture,
        supportsAirPlay: l,
        supportsTextTracks: z.textTracks,
        supportsStereoscopic: Km(e),
        isAdPlaying: !1,
        supportsSettingVolume: z.settingVolume,
        volume: o.volume,
        muted: o.muted || !!n.embed.muted,
        audioTracks: o.audioTracks,
        isSegmentedPlaybackEnabled: e.segmentedPlaybackEnabled,
        startTime: e.startTime,
        endTime: e.endTime,
        ended: o.ended,
        hasFirstTimeUpdate: !1,
        drm: !!n.request.drm,
        drmCdm: "",
        drmMode: ve,
        canSeekForward: e.progressController.canSeekForward,
        canPlayForward: e.progressController.canPlayForward
    }
}
function Ym(e) {
    var t;
    const {backbone: n, config: o} = e;
    let i = [];
    if (lc(n, null == (t = o.video.live_event) ? void 0 : t.dvr) && z.settingPlaybackRate && o.embed.settings.speed) {
        const e = function(e, t) {
            return e ? Hm : t ? Gm : Fm
        }(n.atLiveTail, n.atLiveEdge);
        i = Sa(e, `${n.playbackRate}`)
    }
    return i
}
function $m(e, t) {
    var n;
    if (t) {
        var o;
        const n = "string" == typeof t ? t : t.quality || `${t.height}p`
          , i = null == e || null == (o = e.find((e => e.id === n))) ? void 0 : o.label;
        if (i)
            return i
    }
    return null == e || null == (n = e.find((e => e.active))) ? void 0 : n.label
}
function Km(e) {
    const {config: t} = e;
    return "disable" !== t.video.privacy && (i.webvr || i.stereoscopic) && t.video.spatial && Vm(t, "webvr").group
}
function qm(e) {
    var t;
    return !d(null == (t = e.embed.interactive) ? void 0 : t.fragments)
}
function zm(e) {
    const {atLiveEdge: t, liveEdgeTime: n, liveTailTime: o} = e;
    return {
        atLiveEdge: t,
        liveEdgeTime: n,
        liveTailTime: o
    }
}
function jm() {}
function Xm({config: e, get: t}) {
    const {user: n, video: o} = e
      , i = n.id
      , r = qu(o.owner)
      , a = function(e) {
        return function() {
            for (var t = [], n = 0; n < arguments.length; n++)
                t[n] = arguments[n];
            try {
                return Promise.resolve(e.apply(this, t))
            } catch (He) {
                return Promise.reject(He)
            }
        }
    }((function(n, o, i=null) {
        const r = t().user.vimeoApiClientToken
          , a = t().user.vimeoApiInteractionTokens
          , l = t().embed.videoUnlistedHash;
        return function(e) {
            if (e && e.then)
                return e.then(jm)
        }(function(s, c) {
            try {
                var d = function(e, t) {
                    return e && e.then || (e = Promise.resolve(e)),
                    t ? e.then(t) : e
                }(t().updatePhpTokens(), (function() {
                    const s = n === pm.FOLLOWING ? t().user.ownerId : e.video.id;
                    let c;
                    r && (n === pm.LIKES ? c = a.likes : n === pm.WATCH_LATER ? c = a.watch_later : n === pm.FOLLOWING && (c = a.following));
                    const d = `?auth=${c}`
                      , u = l && n !== pm.FOLLOWING ? `:${l}` : ""
                      , _ = `https://${t().embed.vimeoApiUrl}/users/${t().user.id}/${n}/${s}${u}${d}`;
                    return function(e) {
                        return e && e.then ? e.then(jm) : Promise.resolve()
                    }((null != i ? i : T)(_, {
                        jwt: r,
                        method: o
                    }))
                }
                ))
            } catch (He) {
                return c(He)
            }
            return d && d.then ? d.then(void 0, c) : d
        }(0, (function(e) {
            wc.captureException(e, {
                extra: {
                    action: n,
                    method: o
                }
            })
        }
        )))
    }
    ));
    return {
        id: i,
        liked: !!n.liked,
        loggedIn: n.logged_in,
        watchLater: !!n.watch_later,
        ownerName: o.owner.name,
        ownerId: o.owner.id,
        following: !!n.following,
        collected: !1,
        shared: !1,
        isPayingOwner: r,
        vimeoBucketedLiveClientToken: n.vimeo_bucketed_live_client_token,
        vimeoApiInteractionTokens: n.vimeo_api_interaction_tokens,
        vimeoApiClientToken: n.vimeo_api_client_token,
        persistUserAction: a
    }
}
const Zm = {
    isVOD: !1,
    vodButtonVisible: !1
};
function Qm(e) {
    const {video: t, embed: n, user: o, request: i} = e.config;
    let a = r({}, Zm);
    if (t.vod) {
        const e = !0
          , l = t.vod.is_coming_soon
          , s = "ondemand.main" === n.context || "Vimeo\\Controller\\OnDemandController.main" === n.context
          , c = t.vod && o.purchased
          , d = t.vod.countries
          , u = i.country
          , _ = t.vod.purchase_options || [];
        let p = n.settings.vod && Ta(d, u);
        p && l && s && (p = !1);
        const [m] = _;
        let v = null;
        m && (v = Jm(i.dynamic_translation_map, "label_string", i.currency, m)),
        a.isVOD = e,
        a.vodLabel = v,
        a.purchased = !!c,
        a.productId = null == m ? void 0 : m.product_id,
        a.isExpiring = !(null == m || !m.expiring),
        a.isPreorder = void 0 !== t.vod.is_preorder ? !!t.vod.is_preorder : !!t.vod.date_available,
        a.isComingSoon = !!t.vod.is_coming_soon,
        a.vodButtonVisible = p,
        a.purchaseOptions = _.map((e => r(r({}, e), {}, {
            formattedLabel: Jm(i.dynamic_translation_map, "outro_string", i.currency, e)
        }))),
        a.title = t.vod.feature_title,
        a.url = t.vod.url,
        a.releaseDate = t.vod.date_available_formatted_datetime || t.vod.date_available,
        a.isFeature = !!t.vod.is_feature,
        a.featureId = t.vod.feature_id,
        a.isAvailableInCountry = !d || 0 === d.length || -1 !== d.indexOf(u)
    }
    return a
}
function Jm(e, t, n, o) {
    var i = o[t];
    return i ? (i = function(e, t, n) {
        let o = n.USD;
        return t in n && (o = n[t]),
        -1 !== e.indexOf("${price}") ? e.replace("${price}", o) : -1 !== e.indexOf("{PRICE}") ? e.replace("{PRICE}", o) : e
    }(i = function(e, t) {
        return void 0 !== e && void 0 !== e[t] ? e[t] : t
    }(e, i), n, o.prices),
    o.expires_in_duration_str && (i = i.replace("{TIME}", o.expires_in_duration_str)),
    o.available_on_formatted && (i = i.replace("{DATE}", o.available_on_formatted)),
    i) : null
}
function ev({config: e}) {
    const {badge: t} = e.embed.settings;
    let n = i.devicePixelRatio > 1 ? "img_2x" : "img";
    return i.svg && t.svg && (n = "svg"),
    {
        link: t.link,
        img: t[n],
        margin: t.margin || !1,
        width: t.width,
        height: t.height,
        name: t.name,
        shadow: !!t.shadow,
        id: t.id
    }
}
function tv(e) {
    const t = Rl(Ot, e.config)
      , n = Ps() ? t : window.location.href;
    return {
        chapters: nv(e),
        chapterShareBaseUrl: n,
        activeCueId: null
    }
}
function nv(e) {
    const t = Array.from(e.backbone.chapters)
      , n = e.config.embed.chapters || [];
    return t.map((e => {
        const t = n.find((t => t.timecode === e.startTime));
        return {
            cueId: e.id,
            startTime: e.startTime,
            endTime: e.endTime,
            text: e.text,
            chapterId: null == t ? void 0 : t.id,
            clipId: null == t ? void 0 : t.clip_id,
            timecode: null == t ? void 0 : t.timecode,
            title: null == t ? void 0 : t.title
        }
    }
    ))
}
let ov = function(e) {
    return e.RTL = "rtl",
    e.LTR = "ltr",
    e
}({});
const iv = {
    black: "#000",
    red: "#f00",
    yellow: "#ff0",
    green: "#0f0",
    blue: "#00f",
    white: "#fff",
    cyan: "#0ff",
    magenta: "#f0f"
};
function rv(e) {
    var t, n, o;
    const {backbone: i, config: a} = e
      , l = i.enabledTextTrack
      , s = i.textTracks
      , c = !!a.video.live_event
      , {textTracks: d, activeTextTrackId: u, language: _, direction: p, provenance: m} = av(s, c, l)
      , v = lv(e)
      , f = (null == s || null == (t = s.filter((e => e.trackElement))) ? void 0 : t.map((e => e.trackElement))) || []
      , h = 1 === (null == a || null == (n = a.request) || null == (n = n.flags) ? void 0 : n.ott) || "dev" === (null == a || null == (o = a.request) || null == (o = o.build) ? void 0 : o.js) || "gedevplayer.vimeows.com" === (null == a ? void 0 : a.player_url)
      , E = (s || []).reduce(( (e, t) => t.rtl ? e.concat(t.id) : e), []);
    return r({
        textTracks: d,
        textTrackEls: f,
        activeTextTrackId: u,
        requiresCrossOrigin: h,
        activeCues: [],
        language: _,
        direction: p,
        rtlTracks: E,
        provenance: m
    }, v)
}
function av(e, t, n) {
    const o = "off";
    let i = []
      , r = cv(n);
    return null != e && e.length && (r || (r = o),
    i.push({
        label: "Desativar",
        id: o,
        active: r === o,
        provenance: null,
        language: o
    }),
    e.forEach((e => {
        let n = "CC" === e.label.substring(e.label.length - 2)
          , o = "captions" !== e.kind || n ? "" : " CC"
          , a = t ? "Exibir Legendas" : e.label + o;
        const l = cv(e)
          , s = {
            label: a,
            id: l,
            active: r === l,
            language: e.language,
            provenance: e.provenance
        };
        i.push(s)
    }
    ))),
    {
        textTracks: i,
        activeTextTrackId: r,
        language: null == n ? void 0 : n.language,
        direction: sv(n),
        provenance: null == n ? void 0 : n.provenance
    }
}
function lv(e) {
    const {store: t} = e
      , n = Object.keys(hd())
      , o = {};
    return n.forEach((e => {
        const n = t.get(`ui.captions.${e}`);
        o[e] = n
    }
    )),
    o
}
function sv(e) {
    return e ? e.rtl ? ov.RTL : ov.LTR : null
}
function cv(e) {
    return e ? "" !== e.id ? `${e.id}` : `${e.language}.${e.kind}` : ""
}
function dv(e) {
    var t, n;
    const {config: o} = e
      , i = o.video.live_event
      , a = null == i ? void 0 : i.status
      , l = !!a
      , s = null == i || null == (t = i.archive) ? void 0 : t.status
      , c = _v(a)
      , d = uv(s)
      , u = c.isStarted && ws(i)
      , _ = null == i || null == (n = i.ingest) ? void 0 : n.scheduled_start_time
      , p = null == i ? void 0 : i.settings.event_schedule;
    return r(r(r({
        isLiveEvent: l,
        isPlayable: u
    }, c), d), {}, {
        dvrEnabled: null == i ? void 0 : i.dvr,
        viewerCount: sr(0),
        liveStatsRequestSucceeded: null,
        isOnline: null,
        liveEventSchedule: _,
        showEventSchedule: p
    })
}
function uv(e) {
    return {
        isArchived: e === Rr
    }
}
function _v(e) {
    return {
        isStarted: e === jl.started,
        isEnded: e === jl.ended,
        isPending: e === jl.pending,
        isActive: e === jl.active
    }
}
function pv(e, t) {
    let n;
    return function(o) {
        if (void 0 !== n)
            return n;
        if (t in window)
            return n = Promise.resolve(window[t]),
            n;
        const i = function(e) {
            switch (e.player_url) {
            case "player.vimeo.com":
                return Br;
            case "master.playerci.vimeows.com":
            case "player-backend-ci.vimeows.com":
                return "CI";
            case "player2.vimeo.dev":
                return "DEV";
            default:
                return
            }
        }(o) === Br ? "https://embedder-sdk.wirewax.video" : "https://embedder-sdk.wirewax.tv";
        return n = We(`${i}/${e}`, !0).then(( () => window[t])),
        n
    }
}
const mv = pv("latest/wirewax-embedder-sdk@beta.umd.js", "WIREWAX")
  , vv = pv("latest-create/create-interactive-plugin@beta.umd.js", "CREATE_INTERACTIVE_PLUGIN");
function fv() {}
function hv(e) {
    return function() {
        for (var t = [], n = 0; n < arguments.length; n++)
            t[n] = arguments[n];
        try {
            return Promise.resolve(e.apply(this, t))
        } catch (He) {
            return Promise.reject(He)
        }
    }
}
function Ev(e, t, n) {
    return n ? t ? t(e) : e : (e && e.then || (e = Promise.resolve(e)),
    t ? e.then(t) : e)
}
function gv(e, t) {
    const n = hv((function() {
        return function(n, a) {
            try {
                var m = function() {
                    u("loading");
                    const n = function(e) {
                        const {interactive_id: t, interactive_params: n, create_interactive: o} = e.config.embed;
                        return o.has_create_interactive ? {
                            vidDataURL: o.viddata_url,
                            metricsClient: new Rc(e)
                        } : {
                            vidId: t,
                            interactiveParams: n
                        }
                    }(e);
                    return Ev(function(e) {
                        return e.embed.create_interactive.has_create_interactive ? vv(e) : mv(e)
                    }(o), (function(e) {
                        const a = e;
                        if (u("loaded"),
                        !l)
                            return s = a(t, n),
                            Ev(s.ready(), (function() {
                                if (u("initialized"),
                                l)
                                    return u("destroyed"),
                                    void s.destroy();
                                const e = s.getInteractiveData("hotspots")
                                  , t = s.getInteractiveData("polls")
                                  , n = s.getInteractiveData("quizzes") || [];
                                i().setInteractive("hotspots", e),
                                i().setInteractive("polls", t),
                                i().setInteractive("quizzes", n),
                                d = function(e) {
                                    const t = () => i().backbone.play()
                                      , n = () => i().backbone.pause()
                                      , o = e => r.fire(Di, e)
                                      , a = e => r.fire(wi, e)
                                      , l = ({seekTo: e, seekType: t}) => {
                                        r.fire(Mi, {
                                            type: t
                                        }),
                                        i().progressController.maxPlayedTime = e,
                                        i().backbone.currentTime = e
                                    }
                                      , s = e => {
                                        e.overlayOnDisplay ? (r.fire(ho, Ba.INTERACTIVE),
                                        i().setInteractive("active", !0)) : (r.fire(Eo, Ba.INTERACTIVE),
                                        i().setInteractive("active", !1))
                                    }
                                    ;
                                    return e.on("play", t),
                                    e.on("pause", n),
                                    e.on("hotspotClick", o),
                                    e.on("overlayPanelClick", a),
                                    e.on("seeked", l),
                                    e.on("toggleOverlay", s),
                                    () => {
                                        e.off("play", t),
                                        e.off("pause", n),
                                        e.off("hotspotClick", o),
                                        e.off("overlayPanelClick", a),
                                        e.off("seeked", l),
                                        e.off("toggleOverlay", s)
                                    }
                                }(s),
                                c = function(e) {
                                    function t() {
                                        _(e),
                                        e.play()
                                    }
                                    function n() {
                                        p(),
                                        e.pause()
                                    }
                                    function o() {
                                        e.setCurrentTime(i().playback.currentTime)
                                    }
                                    function a() {
                                        e.setEnded(!0),
                                        e.setCurrentTime(i().backbone.duration)
                                    }
                                    function l() {
                                        u("destroyed"),
                                        e.destroy(),
                                        s()
                                    }
                                    function s() {
                                        p(),
                                        r.off(E.PLAY, t),
                                        r.off(E.PAUSE, n),
                                        r.off(E.SEEKED, o),
                                        r.off(E.ENDED, a)
                                    }
                                    return r.on(E.PLAY, t),
                                    r.on(E.PAUSE, n),
                                    r.on(E.SEEKED, o),
                                    r.on(E.ENDED, a),
                                    r.once(wn, t),
                                    l
                                }(s),
                                o.embed.autoplay && (_(s),
                                s.play())
                            }
                            ));
                        u("destroyed")
                    }
                    ))
                }()
            } catch (He) {
                return a()
            }
            return m && m.then ? m.then(void 0, a) : m
        }(0, (function(e) {
            u("error")
        }
        ))
    }
    ))
      , {config: o, get: i, events: r} = e;
    let a, l = !1, s = null, c = null, d = null;
    return {
        load: hv((function() {
            if (!l)
                return function(e, t) {
                    return function(e, t, n) {
                        if (n)
                            return t ? t(e()) : e();
                        try {
                            var o = Promise.resolve(e());
                            return t ? o.then(t) : o
                        } catch (He) {
                            return Promise.reject(He)
                        }
                    }(e, fv, t)
                }(n)
        }
        )),
        destroy() {
            l = !0,
            null == d || d(),
            null == c || c()
        }
    };
    function u(e) {
        i().setInteractive("embedderStateHistory", i().interactive.embedderStateHistory.concat(e))
    }
    function _(e) {
        cancelAnimationFrame(a),
        a = requestAnimationFrame(( () => {
            e.setCurrentTime(i().backbone.currentTime),
            _(e)
        }
        ))
    }
    function p() {
        cancelAnimationFrame(a)
    }
}
function bv() {}
const Cv = e => {
    const t = function(e) {
        return function() {
            for (var t = [], n = 0; n < arguments.length; n++)
                t[n] = arguments[n];
            try {
                return Promise.resolve(e.apply(this, t))
            } catch (He) {
                return Promise.reject(He)
            }
        }
    }((function() {
        return function() {
            var t = function() {
                if (function() {
                    var e, t, n;
                    return !(null != (e = o()) && null != (e = e.interactive) && e.destroyed) && (null == (t = o()) || null == (t = t.interactive) ? void 0 : t.enabled) && !(null == (n = o().interactive) || !n.instanceId) && !i.browser.ie
                }()) {
                    const t = gv(e, o().interactive.instanceId);
                    return c("embedderManager", t),
                    function(e, t) {
                        return void 0 ? t ? t(e) : e : (e && e.then || (e = Promise.resolve(e)),
                        t ? e.then(t) : e)
                    }(t.load(), (function() {
                        c("ready", !0)
                    }
                    ))
                }
            }();
            if (t && t.then)
                return t.then(bv)
        }()
    }
    ))
      , {set: n, get: o, events: a, subscribe: l} = e
      , s = Tv(e)
      , c = (e, t) => {
        n((n => ({
            interactive: r(r({}, n.interactive), {}, {
                [e]: t
            })
        })))
    }
      , d = () => {
        u(),
        n(( () => ({
            interactive: Tv(e)
        })))
    }
    ;
    function u() {
        var e;
        c("destroyed", !0);
        const t = null == (e = o().interactive) ? void 0 : e.embedderManager;
        t && (t.destroy(),
        c("embedderManager", null),
        c("instanceId", null))
    }
    return a.on(xo, (e => {
        e && d()
    }
    )),
    a.on(qo, d),
    a.on(mn, u),
    l((e => {
        var t;
        return null == e || null == (t = e.interactive) ? void 0 : t.instanceId
    }
    ), t),
    {
        interactive: s,
        setInteractive: c
    }
}
;
function Tv({config: e}) {
    const {interactive: t} = e.embed
      , n = !(null == t || !t.markers);
    return {
        hotspots: [],
        polls: [],
        quizzes: [],
        enabled: yv(e.embed),
        showMarkers: n,
        instanceId: null,
        active: !1,
        embedderManager: null,
        ready: !1,
        destroyed: !1,
        embedderStateHistory: []
    }
}
function yv(e) {
    return !!e.interactive_id || !!e.create_interactive && (1 === e.create_interactive.has_create_interactive || !0 === e.create_interactive.has_create_interactive)
}
let Lv = function(e) {
    return e.EMPTY = "empty",
    e.QOE_SURVEY = "qoe_survey",
    e.SKIP_TO_LIVE = "skip_to_live",
    e.BROADCAST_OVER = "broadcast_over",
    e.FRAME_CAPTURED = "frame_captured",
    e.CHANGE_LANGUAGES = "change_languages",
    e
}({});
const Av = [Lv.QOE_SURVEY, Lv.BROADCAST_OVER, Lv.FRAME_CAPTURED, Lv.SKIP_TO_LIVE, Lv.CHANGE_LANGUAGES];
function Sv(e, t, n) {
    return n ? t ? t(e) : e : (e && e.then || (e = Promise.resolve(e)),
    t ? e.then(t) : e)
}
const Iv = Pv((function(e, t) {
    var n;
    const {width: o, height: r} = t().appearance.boundingClientRect;
    let a = Object.assign({}, e);
    if (null != e && e.img_base && (a.imageUrl = function(e, t, n) {
        const {width: o, height: r} = lm(t * i.devicePixelRatio, n * i.devicePixelRatio);
        return sm({
            baseUrl: e,
            width: o,
            height: r
        })
    }(e.img_base, o, r)),
    (null == a || null == (n = a.videos) ? void 0 : n.length) > 0) {
        const e = t().user.ownerId
          , n = t().user.ownerName
          , i = Math.round(o / a.videos.length)
          , l = Math.round(r / a.videos.length);
        a.videos = a.videos.map(function(e, t, n, o) {
            return i => {
                const {owner: r} = i
                  , a = Object.assign({}, i);
                return r.id !== e && (a.byline = "de " + t),
                i.thumbnail_base && (a.thumbnail = sm({
                    baseUrl: i.thumbnail_base,
                    width: n,
                    height: o
                })),
                a
            }
        }(e, n, i, l))
    }
    return a
}
))
  , Ov = function(e, t) {
    return Sv(Iv(e, t), (function(e) {
        return null != e && e.url && (e.url = Fl(e.url)),
        null != e && e.url2 && (e.url2 = Fl(e.url2)),
        e
    }
    ))
};
function Pv(e) {
    return function() {
        for (var t = [], n = 0; n < arguments.length; n++)
            t[n] = arguments[n];
        try {
            return Promise.resolve(e.apply(this, t))
        } catch (He) {
            return Promise.reject(He)
        }
    }
}
function Rv() {}
const Nv = e => {
    const {set: t, get: o, events: i, subscribe: a, config: l} = e
      , s = (e, n) => {
        t((t => ({
            outro: r(r({}, t.outro), {}, {
                [e]: n
            })
        })))
    }
    ;
    i.on(xo, ( (e, n) => {
        n.embed.outro !== o().outro.purpose && t((e => ({
            outro: r(r({}, e.outro), {}, {
                outroData: null,
                fetchingOutroData: !1,
                purpose: n.embed.outro
            })
        })))
    }
    )),
    i.on(tn, Pv((function(e, t) {
        let n = !1;
        s("purpose", e);
        const i = !(null == t || !t.data);
        return function(r, a) {
            var l = function() {
                if (i)
                    return Sv(Ov(t.data, o), (function(t) {
                        s("outroData", t),
                        p(e, t),
                        n = !0
                    }
                    ))
            }();
            return l && l.then ? l.then(a) : a(l)
        }(0, (function(t) {
            if (n)
                return t;
            e === o().outro.purpose && o().outro.outroData || _(e)
        }
        ))
    }
    ))),
    a((e => {
        var t;
        return null == e || null == (t = e.displayList) ? void 0 : t.outro
    }
    ), d),
    a((e => {
        var t;
        return null == e || null == (t = e.displayList) ? void 0 : t.overlay
    }
    ), d),
    a((e => {
        var t;
        return null == e || null == (t = e.playback) ? void 0 : t.currentTime
    }
    ), u),
    a((e => {
        var t;
        return null == e || null == (t = e.playback) ? void 0 : t.ended
    }
    ), u),
    a((e => {
        var t;
        return null == e || null == (t = e.playback) ? void 0 : t.ended
    }
    ), (function(e) {
        e && o().outro.purpose === B_.BEGINNING && i.fire(Ht)
    }
    ));
    const c = function({config: e}) {
        let {outro: t} = e.embed;
        return t !== B_.THREEVIDEOS && t !== B_.PROMOTED || (t = B_.VIDEOS),
        {
            purpose: t,
            active: !1,
            outroData: null,
            fetchingOutroData: !1
        }
    }(e);
    function d() {
        const e = o().displayList.outro && !o().displayList.overlay;
        e !== o().outro.active && s("active", e)
    }
    function u() {
        const e = o().outro.fetchingOutroData
          , t = o().playback.currentTime >= (o().playback.isSegmentedPlaybackEnabled ? o().playback.endTime - o().playback.startTime : o().playback.duration) - 10
          , n = null !== o().outro.outroData
          , i = o().embed.background;
        e || !t || n || i || _(o().outro.purpose)
    }
    function _(e) {
        const t = Pv((function() {
            return function(e) {
                if (e && e.then)
                    return e.then(Rv)
            }(function(t, n) {
                try {
                    var r = function(e, t) {
                        try {
                            var n = e()
                        } catch (He) {
                            return t(He)
                        }
                        return n && n.then ? n.then(void 0, t) : n
                    }((function() {
                        return s("fetchingOutroData", !0),
                        Sv(T(m, {
                            withCredentials: !0,
                            retry: 3
                        }), (function(t) {
                            return Sv(t.json(), (function(t) {
                                return Sv(Ov(t.data, o), (function(t) {
                                    return Sv(function(e) {
                                        const t = function(e) {
                                            var t;
                                            let n = [];
                                            return null != e && e.imageUrl && n.push(e.imageUrl),
                                            (null == e || null == (t = e.videos) ? void 0 : t.length) > 0 && n.concat(e.videos.map((e => e.thumbnail))),
                                            n
                                        }(e);
                                        return Promise.all(t.map((e => cm(e))))
                                    }(t), (function() {
                                        i.fire(er, t),
                                        s("outroData", t),
                                        p(e, t)
                                    }
                                    ))
                                }
                                ))
                            }
                            ))
                        }
                        ))
                    }
                    ), (function(e) {}
                    ))
                } catch (He) {
                    return n(!0, He)
                }
                return r && r.then ? r.then(n.bind(null, !1), n.bind(null, !0)) : n(!1, r)
            }(0, (function(e, t) {
                return s("fetchingOutroData", !1),
                function(e, t) {
                    if (e)
                        throw t;
                    return t
                }(e, t)
            }
            )))
        }
        ));
        if (o().outro.fetchingOutroData)
            return;
        const {player_url: r} = l
          , {id: a, unlisted_hash: c} = l.video
          , {on_site: d} = l.embed
          , u = `https://${r}/video/${a}/outro`
          , _ = {
            on_site: d ? 1 : 0,
            type: e
        };
        c && (_.h = c);
        const m = n(u, _);
        t()
    }
    function p(e, t) {
        var n;
        [B_.VIDEOS, B_.THREEVIDEOS].includes(e) && t.following && (null == (n = o()) || n.setUser("following", !!t.following))
    }
    return {
        outro: c,
        setOutro: s
    }
}
;
let Dv = function(e) {
    return e.LikedAdded = "liked-added",
    e.LikeRemoved = "like-removed",
    e.WatchLaterAdded = "watch-later-added",
    e.WatchLaterRemoved = "watch-later-removed",
    e
}({});
function wv(e) {
    const {config: t} = e;
    return {
        supportsChromecast: $l(t),
        isChromecastConnected: !1,
        isChromecastPlaying: !1,
        isChromecastBuffering: !1,
        isChromecastReady: kv(),
        receiverFriendlyName: null
    }
}
function kv() {
    return Pd.castState !== al.NOT_SETUP && Pd.castState !== al.NO_DEVICES_AVAILABLE
}
const {Provider: Mv, useStore: Vv, useStoreApi: Bv} = xe()
  , xv = ({player: e, children: t}) => {
    const [n,o] = Me(!1);
    return pp(( () => o(!0)), e),
    n ? He(Mv, {
        createStore: () => Fe(Ye(( (t, n, {subscribe: o}) => {
            const a = r(r({
                set: t,
                get: n,
                subscribe: o
            }, e), {}, {
                get backbone() {
                    return e.backbone
                },
                get displayContext() {
                    return e.displayContext
                },
                get config() {
                    return e.config
                },
                get fragmentsHandler() {
                    return e.fragmentsHandler
                },
                get startTime() {
                    return e.startTime
                },
                set startTime(t) {
                    e.startTime = t
                },
                get endTime() {
                    return e.endTime
                },
                set endTime(t) {
                    e.endTime = t
                },
                get segmentedPlaybackEnabled() {
                    return e.segmentedPlaybackEnabled
                },
                get canPlayPictureInPicture() {
                    return e.canPlayPictureInPicture
                },
                get parentUrl() {
                    return e.parentUrl
                },
                set parentUrl(t) {
                    e.parentUrl = t
                },
                get progressController() {
                    return e.progressController
                },
                get bigPicture() {
                    return e.bigPicture
                }
            })
              , {config: s, backbone: c, element: d, expose: u, verifyConfig: _, events: p, updatePhpTokens: m, progressController: v, bigPicture: f, debugCollector: h} = e
              , g = r(r(r(r(r(r(r(r(r(r(r(r(r(r(r(r(r(r(r(r(r(r(r(r(r(r({}, (e => {
                const {set: t, events: n} = e
                  , o = b_(e);
                return n.on(So, ( () => {
                    t(( () => ({
                        debug: b_(e)
                    })))
                }
                )),
                {
                    debug: o
                }
            }
            )(a)), (e => {
                const {set: t, get: n, events: o, subscribe: i} = e
                  , a = I_(e)
                  , l = (e, n) => {
                    t((t => ({
                        controlBar: r(r({}, t.controlBar), {}, {
                            [e]: n
                        })
                    })))
                }
                ;
                function s() {
                    const e = Ec(hc.FULL_CONTROLS, n().appearance.playerSizeMode, n().appearance.playerBreakpoint);
                    l("showAllControls", e)
                }
                return o.on(xo, ( () => {
                    t(( () => ({
                        controlBar: I_(e)
                    })))
                }
                )),
                o.on(rn, (e => {
                    l("overrideBehavior", e)
                }
                )),
                i((e => {
                    var t;
                    return null == e || null == (t = e.appearance) ? void 0 : t.playerSizeMode
                }
                ), s),
                i((e => {
                    var t;
                    return null == e || null == (t = e.appearance) ? void 0 : t.playerBreakpoint
                }
                ), s),
                i((e => {
                    var t;
                    return null == e || null == (t = e.controlBar) ? void 0 : t.progressBarTransitionState
                }
                ), (e => l("isExpanded", "expanded" === e || "expanding" === e))),
                {
                    controlBar: a,
                    setControlBar: l
                }
            }
            )(a)), dp(a)), (e => {
                const {store: t, set: n, events: o, element: i, backbone: a, config: l} = e
                  , s = up(e)
                  , c = (e, t) => n((n => ({
                    appearance: r(r({}, n.appearance), {}, {
                        [e]: t
                    })
                })));
                return t.watch("ui.player.breakpoint", (e => c("playerBreakpoint", e))),
                t.watch("ui.player.mode", (e => c("playerSizeMode", e))),
                t.watch("ui.app.breakpoint", (e => c("appBreakpoint", e))),
                t.watch("ui.app.mode", (e => c("appSizeMode", e))),
                t.watch("ui.controlbar.isMenuFullWidth", (e => c("isMenuBlockingUI", e))),
                t.watch("ui.player.isVerticalVideo", (e => {
                    c("isVerticalVideo", e)
                }
                )),
                t.watch("ui.controlbar.isMenuVerticalVideoMode", (e => c("isMenuVerticalVideoMode", e))),
                t.watch("ui.player.width", ( () => {
                    c("boundingClientRect", pr(i))
                }
                )),
                t.watch("ui.controlbar.doMenuItemsWrap", (e => {
                    c("shouldMenuItemsWrap", e)
                }
                )),
                t.watch("ui.player.width", (e => {
                    const {videoHeight: o, videoWidth: i} = _p(e, t.get("ui.player.height"), l.video.width, l.video.height);
                    n((t => ({
                        appearance: r(r({}, t.appearance), {}, {
                            videoHeight: o,
                            videoWidth: i,
                            playerWidth: e
                        })
                    })))
                }
                )),
                t.watch("ui.player.height", (e => {
                    const {videoHeight: o, videoWidth: i} = _p(t.get("ui.player.width"), e, l.video.width, l.video.height);
                    n((t => ({
                        appearance: r(r({}, t.appearance), {}, {
                            videoHeight: o,
                            videoWidth: i,
                            playerHeight: e
                        })
                    })))
                }
                )),
                t.watch("ui.container.height", (e => {
                    c("containerHeight", e)
                }
                )),
                t.watch("ui.container.width", (e => {
                    c("containerWidth", e)
                }
                )),
                o.on(ro, ( () => c("fullscreen", !0))),
                o.on(so, (e => {
                    n((t => {
                        const n = {
                            fullscreen: !1,
                            forceExitedFullscreen: t.appearance.forceExitedFullscreen
                        };
                        return e || (n.forceExitedFullscreen = !0),
                        {
                            appearance: r(r({}, t.appearance), n)
                        }
                    }
                    ))
                }
                )),
                o.on(E.WEBKIT_END_FULLSCREEN, ( () => {
                    c("fullscreen", !1)
                }
                )),
                o.on(Ei, ( () => {
                    n((e => ({
                        appearance: r(r({}, e.appearance), {}, {
                            showAirPlayPicker: !0
                        })
                    })))
                }
                )),
                o.on(gi, ( () => {
                    n((e => ({
                        appearance: r(r({}, e.appearance), {}, {
                            showAirPlayPicker: !1
                        })
                    })))
                }
                )),
                o.on(Ht, ( () => {
                    n(( () => ({
                        appearance: up(e)
                    })))
                }
                )),
                o.on(Ei, ( () => {
                    n((e => ({
                        appearance: r(r({}, e.appearance), {}, {
                            externalDisplay: !0
                        })
                    })))
                }
                )),
                o.on(gi, ( () => {
                    n((e => ({
                        appearance: r(r({}, e.appearance), {}, {
                            externalDisplay: !1
                        })
                    })))
                }
                )),
                o.on(E.ENTER_PICTURE_IN_PICTURE, ( () => {
                    n((e => ({
                        appearance: r(r({}, e.appearance), {}, {
                            pictureInPictureActive: !0
                        })
                    })))
                }
                )),
                o.on(E.LEAVE_PICTURE_IN_PICTURE, ( () => {
                    n((e => ({
                        appearance: r(r({}, e.appearance), {}, {
                            pictureInPictureActive: !1
                        })
                    })))
                }
                )),
                o.on(q.WEBVR_ENTER, ( () => {
                    n((e => ({
                        appearance: r(r({}, e.appearance), {}, {
                            stereoscopicEnabled: !0
                        })
                    })))
                }
                )),
                o.on(q.WEBVR_EXIT, ( () => {
                    n((e => ({
                        appearance: r(r({}, e.appearance), {}, {
                            stereoscopicEnabled: !1
                        })
                    })))
                }
                )),
                o.on(E.LOADED_DATA, ( () => {
                    n((t => ({
                        appearance: r(r({}, t.appearance), {}, {
                            isStartTimeThumbLoading: $c(e)
                        })
                    })))
                }
                )),
                {
                    appearance: s,
                    setAppearance: (e, t) => {
                        "fullscreen" !== e ? "pictureInPictureActive" !== e ? "showAirPlayPicker" !== e ? ("stereoscopicEnabled" === e && o.fire(no),
                        "transcriptNavActive" === e && "boolean" == typeof t && o.fire(Hi, t),
                        c(e, t)) : o.fire(bi) : o.fire(a.pictureInPictureActive ? ln : an) : o.fire(Un)
                    }
                }
            }
            )(a)), (e => {
                const {set: t, events: n, subscribe: o, get: i} = e
                  , a = km(e);
                return n.on(xo, ( () => {
                    t(( () => ({
                        embed: km(e)
                    })))
                }
                )),
                n.on(Ki, (function(e) {
                    e && t((t => ({
                        embed: r(r({}, t.embed), {}, {
                            parentUrl: e
                        })
                    })))
                }
                )),
                o((e => {
                    var t;
                    return null == e || null == (t = e.liveEvent) ? void 0 : t.isArchived
                }
                ), (o => {
                    var a;
                    const l = Mm(e)
                      , s = null == (a = i()) || null == (a = a.embed) ? void 0 : a.transcript;
                    o && l && !s && (n.fire(xi),
                    t((e => ({
                        embed: r(r({}, e.embed), {}, {
                            rightContentAreaEnabled: !0,
                            transcript: !0
                        })
                    }))))
                }
                )),
                {
                    embed: a
                }
            }
            )(a)), L_(a)), (e => {
                const {events: t, set: n} = e
                  , o = () => {
                    clearTimeout(S_),
                    S_ = setTimeout(( () => {
                        n((e => ({
                            displayList: r(r({}, e.displayList), {}, {
                                nudgeNotification: !1
                            })
                        }))),
                        t.fire(Bn)
                    }
                    ), 1050)
                }
                  , i = e => {
                    o(),
                    n((t => ({
                        displayList: r(r({}, t.displayList), {}, {
                            nudgeNotification: !0
                        }),
                        nudge: e
                    })))
                }
                ;
                return t.on(Vn, ( ({direction: e, time: t}) => {
                    i({
                        direction: e,
                        time: t
                    })
                }
                )),
                {
                    nudge: {
                        direction: null,
                        time: null
                    },
                    setNudge: (e, t) => {
                        o(),
                        n((n => ({
                            nudge: r(r({}, n.nudge), {}, {
                                [e]: t
                            })
                        })))
                    }
                    ,
                    setNudgeProperties: i,
                    startNudgeHideTimeout: o
                }
            }
            )(a)), (e => {
                const {events: t, set: n, get: o, backbone: i, subscribe: a, progressController: l, bigPicture: s} = e
                  , c = (e, t) => {
                    n((n => ({
                        playback: r(r({}, n.playback), {}, {
                            [e]: t
                        })
                    })))
                }
                  , d = Wm(e);
                return t.on(Ht, ( () => {
                    n(( () => ({
                        playback: Wm(e)
                    })))
                }
                )),
                t.on(xo, (t => {
                    t && n(( () => ({
                        playback: Wm(e)
                    })))
                }
                )),
                t.on(L, ( () => c("playInitiated", !0))),
                t.once(wn, ( () => c("hasFirstTimeUpdate", !0))),
                t.on(E.PLAY, ( () => {
                    n((e => ({
                        playback: r(r({}, e.playback), {}, {
                            scrubbing: !1,
                            scrubbingByFrame: !1,
                            paused: !1,
                            playInitiated: !0,
                            ended: !1
                        })
                    })))
                }
                )),
                t.on(Fn, ( () => c("paused", !1))),
                t.on([E.PAUSE, An, Hn], ( () => c("paused", !0))),
                t.on(Dn, ( () => c("targetTimeReached", !0))),
                t.on(b.BUFFER_STARTED, ( () => c("buffering", !0))),
                t.on(b.BUFFER_ENDED, ( () => c("buffering", !1))),
                t.on(Ci, ( () => c("buffering", !0))),
                t.on([Ti, Sn], ( () => c("buffering", !1))),
                t.on(qn, (e => {
                    c("scrubbing", !0),
                    "keyboard" === (null == e ? void 0 : e.seekType) && null != e && e.isFrameByFrame && c("scrubbingByFrame", !0)
                }
                )),
                t.on(zn, ( () => {
                    c("scrubbing", !1),
                    c("scrubbingByFrame", !1)
                }
                )),
                t.on(dn, (e => {
                    n((t => {
                        const n = t.liveEvent.dvrEnabled ? t.playback.liveTailTime : 0
                          , o = t.liveEvent.dvrEnabled ? t.playback.liveEdgeTime : t.playback.duration
                          , i = fr(e, n, o);
                        return {
                            playback: r(r({}, t.playback), {}, {
                                currentTime: i
                            })
                        }
                    }
                    ))
                }
                )),
                t.on(E.TIME_UPDATE, ( ({currentTime: t, timeProgress: o, liveEdgeTime: i, atLiveEdge: a, liveTailTime: s, atLiveTail: c}) => {
                    n((n => {
                        const d = Math.min(Cr(100 * o), 100);
                        t = t || n.playback.duration * d || 0;
                        const u = Ym(e)
                          , _ = l.maxPlayedTime
                          , p = l.canSeekForward
                          , m = l.canPlayForward;
                        return {
                            playback: r(r({}, n.playback), {}, {
                                currentTime: t,
                                liveEdgeTime: i,
                                atLiveEdge: a,
                                liveTailTime: s,
                                atLiveTail: c,
                                playbackRates: u,
                                maxPlayedTime: _,
                                canSeekForward: p,
                                canPlayForward: m
                            })
                        }
                    }
                    ))
                }
                )),
                t.on(On, ( () => {
                    const e = o().liveEvent.dvrEnabled && !o().playback.atLiveEdge
                      , t = o().liveEvent.dvrEnabled && o().playback.atLiveEdge;
                    e || n((e => ({
                        playback: r(r({}, e.playback), {}, {
                            ended: !0,
                            currentTime: t ? 0 : e.playback.currentFragment.duration
                        })
                    })))
                }
                )),
                t.on(E.PROGRESS, ( ({loaded: e}) => {
                    n((t => ({
                        playback: r(r({}, t.playback), {}, {
                            loadedTime: e
                        })
                    })))
                }
                )),
                t.on([xn, E.DURATION_CHANGE], ( () => {
                    const t = o().playback.currentFragment;
                    if (!Ge(t, e.fragmentsHandler.currentFragment)) {
                        const t = qm(e.config);
                        n((n => ({
                            playback: r(r({}, n.playback), {}, {
                                hasFragments: t,
                                currentFragment: e.fragmentsHandler.currentFragment,
                                maxPlayedTime: l.maxPlayedTime
                            })
                        })))
                    }
                }
                )),
                t.on(E.LOADED_METADATA, ( () => {
                    n((e => ({
                        playback: r(r({}, e.playback), {}, {
                            loadedMetadata: !0
                        })
                    })))
                }
                )),
                t.on(E.LOADED_DATA, ( () => {
                    n((e => ({
                        playback: r(r({}, e.playback), {}, {
                            loadedData: !0
                        })
                    })))
                }
                )),
                t.on([b.STREAM_CHANGE, H], (e => {
                    const t = {
                        currentQuality: $m(i.qualities, e)
                    };
                    o().liveEvent.isLiveEvent && Object.assign(t, {
                        qualities: i.qualities
                    }),
                    n((e => ({
                        playback: r(r({}, e.playback), t)
                    })))
                }
                )),
                t.on(Nn, (e => {
                    n((t => ({
                        playback: r(r({}, t.playback), {}, {
                            qualities: i.qualities,
                            currentQuality: $m(i.qualities, e)
                        })
                    })))
                }
                )),
                t.on(b.AUDIO_TRACK_CHANGED, ( () => c("audioTracks", i.audioTracks))),
                t.once(M, ( () => c("canPlayPictureInPicture", e.canPlayPictureInPicture))),
                t.on(fi, ( () => {
                    n((e => ({
                        playback: r(r({}, e.playback), {}, {
                            supportsAirPlay: !0
                        })
                    })))
                }
                )),
                t.on(hi, ( () => {
                    n((e => ({
                        playback: r(r({}, e.playback), {}, {
                            supportsAirPlay: !1
                        })
                    })))
                }
                )),
                t.on(kn, ( () => {
                    n((t => ({
                        playback: r(r({}, t.playback), {}, {
                            playbackRates: Ym(e)
                        })
                    })))
                }
                )),
                t.on(Pn, (e => {
                    n((t => ({
                        playback: r(r({}, t.playback), {}, {
                            volume: e,
                            muted: i.muted
                        })
                    })))
                }
                )),
                t.on(Rn, (e => {
                    n((t => ({
                        playback: r(r({}, t.playback), {}, {
                            muted: e
                        })
                    })))
                }
                )),
                t.on([b.AVAILABLE_STREAMS_CHANGED, b.CURRENT_FILE_CHANGE], ( () => {
                    n((e => ({
                        playback: r(r({}, e.playback), {}, {
                            qualities: i.qualities,
                            currentQuality: $m(i.qualities)
                        })
                    })))
                }
                )),
                t.on([Li, Si, yi, Ai, Pi, Ri], ( () => {
                    n((e => ({
                        playback: r(r({}, e.playback), {}, {
                            isAdPlaying: !1
                        })
                    })))
                }
                )),
                t.on([Oi, Ii], ( () => {
                    n((e => ({
                        playback: r(r({}, e.playback), {}, {
                            isAdPlaying: !0
                        })
                    })))
                }
                )),
                t.on([zi, ji], ( () => {
                    n((t => ({
                        playback: r(r({}, t.playback), {}, {
                            isSegmentedPlaybackEnabled: e.segmentedPlaybackEnabled,
                            startTime: e.startTime,
                            endTime: e.endTime
                        })
                    })))
                }
                )),
                t.on($.LATENCY_UPDATED, (function() {
                    n((e => e.playback.paused || e.playback.buffering ? e.playback.scrubbing ? T_ : {
                        playback: r(r({}, e.playback), zm(i))
                    } : T_))
                }
                )),
                t.on(b.SCANNER_CHANGE, (function() {
                    n((e => ({
                        playback: r(r({}, e.playback), zm(i))
                    })))
                }
                )),
                a((e => {
                    var t;
                    return null == e || null == (t = e.playback) ? void 0 : t.atLiveEdge
                }
                ), (e => !e && o().liveEvent.dvrEnabled && !o().liveEvent.isArchived && s.sendEvent(Xl.DVR_MODE_ENTERED))),
                a((e => {
                    var t;
                    return null == e || null == (t = e.embed) ? void 0 : t.pip
                }
                ), ( () => {
                    n((t => ({
                        playback: r(r({}, t.playback), {}, {
                            canPlayPictureInPicture: e.canPlayPictureInPicture
                        })
                    })))
                }
                )),
                t.on(b.DRM_CDM_CHANGE, (e => {
                    const t = o().playback.drmCdm;
                    Ge(t, e) || c("drmCdm", e)
                }
                )),
                t.on(b.DRM_KEY_SWITCH, (e => {
                    c("drmMode", e)
                }
                )),
                t.on([ir, rr], ( () => {
                    n((e => ({
                        playback: r(r({}, e.playback), {}, {
                            canSeekForward: l.canSeekForward,
                            canPlayForward: l.canPlayForward
                        })
                    })))
                }
                )),
                {
                    playback: d,
                    clearSegment: () => {
                        e.startTime = null,
                        e.endTime = null
                    }
                    ,
                    setPlayback: (e, a, l) => {
                        if ("paused" !== e) {
                            if ("qualities" === e && "string" == typeof a)
                                return t.fire(Gt, a),
                                void n((e => {
                                    const t = Sa(e.playback.qualities, a);
                                    return {
                                        playback: r(r({}, e.playback), {}, {
                                            qualities: t,
                                            currentQuality: $m(t)
                                        })
                                    }
                                }
                                ));
                            if ("playbackRates" === e && "string" == typeof a)
                                return t.fire(pn, a),
                                void n((e => {
                                    const t = Sa(e.playback.playbackRates, a);
                                    return {
                                        playback: r(r({}, e.playback), {}, {
                                            playbackRates: t
                                        })
                                    }
                                }
                                ));
                            if ("scrubbing" !== e)
                                if ("currentTime" !== e || "number" != typeof a)
                                    if ("volume" !== e || "number" != typeof a)
                                        if ("muted" !== e || "boolean" != typeof a)
                                            if ("audioTracks" !== e)
                                                c(e, a);
                                            else {
                                                const e = i.audioTracks.find((e => e.id === `${a}`));
                                                e && (i.enableAudioTrack(e),
                                                t.fire(vn, e))
                                            }
                                        else
                                            t.fire(xt, a);
                                    else
                                        t.fire(Bt, a);
                                else
                                    switch (null == l ? void 0 : l.seekType) {
                                    case "interactive-marker":
                                        t.fire(Vt, a),
                                        t.fire(Fn),
                                        t.fire(ki, {
                                            type: "interactive-marker",
                                            action: null == l ? void 0 : l.action
                                        });
                                        break;
                                    case "nudge":
                                        t.fire(Mn),
                                        t.fire(Vt, a),
                                        o().playback.playInitiated || t.fire(Fn);
                                        break;
                                    default:
                                        t.fire(Vt, a)
                                    }
                            else
                                a ? t.fire(qn) : t.fire(zn)
                        } else
                            !1 === a ? t.fire(Fn) : t.fire(Hn)
                    }
                }
            }
            )(a)), (e => {
                const {events: t, set: n} = e
                  , o = (e, t) => {
                    n((n => ({
                        user: r(r({}, n.user), {}, {
                            [e]: t
                        })
                    })))
                }
                ;
                return t.on(Ro, ( () => o("liked", !0))),
                t.on(No, ( () => o("liked", !1))),
                t.on(Do, ( () => o("watchLater", !0))),
                t.on(wo, ( () => o("watchLater", !1))),
                t.on(xo, ( (e, t) => {
                    n(( () => ({
                        user: Xm({
                            config: t
                        })
                    })))
                }
                )),
                t.on(Mo, ( () => {
                    n(( () => ({
                        user: Xm(e)
                    })))
                }
                )),
                t.on(ii, ( () => o("following", !1))),
                t.on(oi, ( () => o("following", !0))),
                {
                    user: Xm(e),
                    setUser: (n, i) => {
                        if ("collected" !== n)
                            if ("shared" !== n)
                                o(n, i);
                            else {
                                const {share: n} = e.config.embed.settings
                                  , o = "number" != typeof n && null != n && n.embed_only ? po : _o;
                                t.fire(o)
                            }
                        else
                            t.fire(vo)
                    }
                }
            }
            )(a)), (e => {
                const {set: t, get: n, events: o, subscribe: i} = e
                  , a = Qm(e);
                function l(e) {
                    e && n().vod.vodButtonVisible ? t((e => ({
                        vod: r(r({}, e.vod), {}, {
                            vodButtonVisible: !1
                        })
                    }))) : e || !n().vod.isVOD || n().vod.vodButtonVisible || t((e => ({
                        vod: r(r({}, e.vod), {}, {
                            vodButtonVisible: !0
                        })
                    })))
                }
                return i((e => {
                    var t;
                    return null == e || null == (t = e.displayList) ? void 0 : t.fullPlayerElement
                }
                ), (e => {
                    l(e)
                }
                )),
                i((e => {
                    var t;
                    return null == e || null == (t = e.displayList) ? void 0 : t.ad
                }
                ), (e => l(e))),
                o.on(xo, ( (n, o) => {
                    t(( () => ({
                        vod: Qm(r(r({}, e), {}, {
                            config: o
                        }))
                    })))
                }
                )),
                {
                    vod: a,
                    setVod: (e, n) => {
                        t((t => ({
                            vod: r(r({}, t.vod), {}, {
                                [e]: n
                            })
                        })))
                    }
                }
            }
            )(a)), (e => {
                const {set: t, get: n, events: o} = e
                  , a = U_(e);
                let l = null;
                const s = (e, o) => {
                    if ("purpose" !== e)
                        t((t => ({
                            overlay: r(r({}, t.overlay), {}, {
                                [e]: o
                            })
                        })));
                    else {
                        const e = n().overlay.purpose === o ? Ba.EMPTY : o;
                        t((t => ({
                            overlay: r(r({}, t.overlay), {}, {
                                purpose: e
                            })
                        })))
                    }
                }
                ;
                return o.on(ho, ( (e, t) => {
                    t || (n().overlay.purpose === e ? o.fire(Eo) : s("purpose", e))
                }
                )),
                o.on(Eo, ( () => {
                    l = null,
                    s("purpose", Ba.EMPTY),
                    s("showCloseButton", !0)
                }
                )),
                o.on(Ut, ( (e, t, i) => {
                    i || (e === Ba.SPATIAL_REDIRECT && s("spatialRedirectContext", t),
                    n().displayList.accessGate || o.fire(ho, e))
                }
                )),
                o.on(Tn, ( (e, t) => {
                    x_(l, e, t) && (l = e,
                    s("showCloseButton", !1),
                    s("purpose", Ba.ERROR))
                }
                )),
                o.on($o, ( () => {
                    l === ma.NETWORK && (l = null,
                    s("purpose", Ba.EMPTY))
                }
                )),
                i.stereoscopic && o.on(Ao, ( () => {
                    s("spatialRedirectContext", "headset"),
                    s("purpose", Ba.SPATIAL_REDIRECT)
                }
                )),
                {
                    overlay: a,
                    setOverlay: (e, t) => {
                        ("purpose" !== e || H_(t)) && ("purpose" === e && t === Ba.EMPTY || t === Ba.INTERACTIVE ? o.fire(Eo) : ("purpose" === e && H_(t) && (o.fire(Ut, t, {}, !0),
                        o.fire(ho, t, !0)),
                        s(e, t)))
                    }
                }
            }
            )(a)), (e => {
                const {set: t, events: n} = e
                  , o = A_(e);
                return n.on(xo, ( (n, o) => {
                    t(( () => ({
                        title: A_(r(r({}, e), {}, {
                            config: o
                        }))
                    })))
                }
                )),
                n.on([zi, ji], ( () => {
                    const {segmentedPlaybackEnabled: n} = e;
                    let o = Rl(At, e.config);
                    n && (o = Yl(o, e.startTime, e.endTime)),
                    t((e => ({
                        title: r(r({}, e.title), {}, {
                            titleLinkUrl: o
                        })
                    })))
                }
                )),
                {
                    title: o
                }
            }
            )(a)), (e => {
                const {events: t, set: n} = e
                  , o = ev(e);
                return t.on(xo, ( (e, t) => {
                    n(( () => ({
                        badge: ev({
                            config: t
                        })
                    })))
                }
                )),
                {
                    badge: o,
                    setBadge: (e, o) => {
                        "id" !== e || "number" != typeof o ? ( (e, t) => {
                            n((n => ({
                                badge: r(r({}, n.badge), {}, {
                                    [e]: t
                                })
                            })))
                        }
                        )(e, o) : t.fire(io, o)
                    }
                }
            }
            )(a)), (e => {
                const {set: t, events: n} = e
                  , o = (e, n) => {
                    t((t => ({
                        chapters: r(r({}, t.chapters), {}, {
                            [e]: n
                        })
                    })))
                }
                  , i = tv(e)
                  , a = ({backbone: e}) => {
                    if (e.chaptersTrack) {
                        const t = () => n.fire(Kn, null == e ? void 0 : e.currentChapterID);
                        e.chaptersTrack.addEventListener("cuechange", t)
                    }
                }
                ;
                return a(e),
                n.on(Kn, (e => {
                    t((t => ({
                        chapters: r(r({}, t.chapters), {}, {
                            activeCueId: e
                        })
                    })))
                }
                )),
                n.on(b.CHAPTER_CUES_UPDATED, ( () => o("chapters", nv(e)))),
                n.on(xo, ( () => {
                    t(( () => ({
                        chapters: tv(e)
                    }))),
                    a(e)
                }
                )),
                {
                    chapters: i,
                    setChapters: o
                }
            }
            )(a)), (e => {
                const {set: t, get: n, events: o, backbone: i} = e
                  , a = hd()
                  , s = e => {
                    var o;
                    const a = av(i.textTracks, null == (o = n()) || null == (o = o.liveEvent) ? void 0 : o.isLiveEvent, e);
                    t((e => ({
                        captions: r(r({}, e.captions), a)
                    })))
                }
                  , c = rv(e);
                return o.on(Jn, (e => {
                    s(e)
                }
                )),
                o.on(b.TEXT_TRACKS_AVAILABLE, ( () => {
                    s()
                }
                )),
                o.on(xo, ( () => {
                    t(( () => ({
                        captions: rv(e)
                    })))
                }
                )),
                o.on(k, ( (e, n=[]) => {
                    i.enabledTextTrack && "disabled" !== (null == e ? void 0 : e.mode) && t((e => ({
                        captions: r(r({}, e.captions), {}, {
                            activeCues: l(n)
                        })
                    })))
                }
                )),
                o.on(Zt, ( () => {
                    t((e => ({
                        captions: r(r({}, e.captions), {}, {
                            activeCues: []
                        })
                    })))
                }
                )),
                {
                    captions: c,
                    setCaptions: (n, i) => {
                        if ("activeTextTrackId" === n && "string" == typeof i)
                            return "off" !== i && i ? void o.fire(Xt, i) : void o.fire(Zt);
                        if (pl.hasOwnProperty(n) && "string" == typeof i) {
                            const l = a[n];
                            return o.fire(Qt, l, i),
                            void t((t => ({
                                captions: r(r({}, t.captions), lv(e))
                            })))
                        }
                        ( (e, n) => {
                            t((t => ({
                                captions: r(r({}, t.captions), {}, {
                                    [e]: n
                                })
                            })))
                        }
                        )(n, i)
                    }
                    ,
                    resetCaptionsStyles: () => {
                        o.fire(Jt),
                        t((t => ({
                            captions: r(r({}, t.captions), lv(e))
                        })))
                    }
                }
            }
            )(a)), (e => {
                const {events: t, set: n, subscribe: o} = e
                  , a = dv(e)
                  , l = (e, t) => {
                    n((n => ({
                        liveEvent: r(r({}, n.liveEvent), {}, {
                            [e]: t
                        })
                    })))
                }
                ;
                t.on(xo, ( () => {
                    n(( () => ({
                        liveEvent: dv(e)
                    })))
                }
                ));
                const {EVENT_ACTIVE: s, EVENT_PENDING: c, EVENT_STARTED: d, EVENT_ENDED: u} = $
                  , _ = {
                    [s]: jl.active,
                    [c]: jl.pending,
                    [d]: jl.started,
                    [u]: jl.ended
                };
                Object.getOwnPropertySymbols(_).forEach((e => t.on(e, ( () => n((t => ({
                    liveEvent: r(r({}, t.liveEvent), _v(_[e]))
                })))))));
                const {ARCHIVE_STARTED: p, ARCHIVE_DONE: m, ARCHIVE_ERROR: v} = $
                  , f = {
                    [p]: zl.started,
                    [m]: zl.done,
                    [v]: zl.error
                };
                return Object.getOwnPropertySymbols(f).forEach((e => t.on(e, ( () => n((t => ({
                    liveEvent: r(r({}, t.liveEvent), uv(f[e]))
                }))))))),
                t.on($.LIVE_STATS_SUCCESS, ( ({viewerCount: e}) => {
                    n((t => ({
                        liveEvent: r(r({}, t.liveEvent), {}, {
                            viewerCount: sr(e),
                            liveStatsRequestSucceeded: !0
                        })
                    })))
                }
                )),
                t.on($.LIVE_STATS_FAILURE, ( () => {
                    l("liveStatsRequestSucceeded", !1)
                }
                )),
                t.on($.STREAM_ONLINE, ( () => {
                    l("isOnline", !0)
                }
                )),
                t.on($.STREAM_OFFLINE, ( () => {
                    l("isOnline", !1),
                    i.iOS && se.element && (t.fire(lo),
                    se.exit())
                }
                )),
                t.on(qi, ( () => {
                    l("isPlayable", !0)
                }
                )),
                o((e => {
                    var t;
                    return null == e || null == (t = e.liveEvent) ? void 0 : t.isStarted
                }
                ), (e => !e && l("isPlayable", !1))),
                {
                    liveEvent: a,
                    setLiveEvent: l
                }
            }
            )(a)), Cv(a)), (e => {
                const {set: t, events: n, config: o} = e;
                return n.on(xo, ( () => {
                    t(( () => ({
                        cuePoints: {
                            cuePoints: []
                        }
                    })))
                }
                )),
                o.embed.on_site && (n.on(eo, (e => {
                    t((t => {
                        const n = t.cuePoints.cuePoints.concat(e);
                        return {
                            cuePoints: r(r({}, t.cuePoints), {}, {
                                cuePoints: n
                            })
                        }
                    }
                    ))
                }
                )),
                n.on(to, (e => {
                    t((t => {
                        const n = t.cuePoints.cuePoints.filter((t => t.id !== e.id));
                        return {
                            cuePoints: r(r({}, t.cuePoints), {}, {
                                cuePoints: n
                            })
                        }
                    }
                    ))
                }
                ))),
                {
                    cuePoints: {
                        cuePoints: []
                    },
                    setCuePoints: (e, n) => {
                        t((t => ({
                            cuePoints: r(r({}, t.cuePoints), {}, {
                                [e]: n
                            })
                        })))
                    }
                }
            }
            )(a)), (e => {
                const {set: t, get: n, events: o, subscribe: i, element: a, config: l} = e
                  , s = {
                    purpose: Lv.EMPTY
                };
                let c = function(e) {
                    const {request: t, video: n, embed: o} = e.config
                      , {qoe_survey_forced: i, ott: r} = t.flags
                      , {qoe_survey_vote: a} = t.cookie
                      , {duration: l, live_event: s} = n;
                    return !(!i && (l < 60 && !s || !Ua(o) || r || Ha(7776e6) < a / 1e3 || !(Math.random() < .005)))
                }(e)
                  , d = !!l.request.cookie.languages_toast;
                const u = (e, o) => {
                    Ua(l.embed) && Is({
                        newPriority: o,
                        currentPriority: n().toast.purpose,
                        priorityOrder: Av
                    }) && t((t => ({
                        toast: r(r({}, t.toast), {}, {
                            [e]: o
                        })
                    })))
                }
                  , _ = () => {
                    c && Is({
                        newPriority: Lv.QOE_SURVEY,
                        currentPriority: n().toast.purpose,
                        priorityOrder: Av
                    }) && (e => {
                        if (!e)
                            return !1;
                        const t = e.getBoundingClientRect()
                          , n = t.top >= 0 && t.left >= 0 && t.bottom <= (window.innerHeight || document.documentElement.clientHeight) && t.right <= (window.innerWidth || document.documentElement.clientWidth)
                          , o = "visible" === document.visibilityState;
                        return n && o
                    }
                    )(a) && (u("purpose", Lv.QOE_SURVEY),
                    o.fire(Yi),
                    c = !1)
                }
                ;
                function p() {
                    t((e => {
                        const {liveEvent: t, toast: n, playback: o, displayList: i} = e;
                        return t.dvrEnabled && n.purpose !== Lv.SKIP_TO_LIVE ? o.atLiveEdge ? T_ : t.isPlayable ? o.paused && !o.scrubbing ? T_ : i.controlBar ? {
                            toast: {
                                purpose: Lv.SKIP_TO_LIVE
                            }
                        } : T_ : T_ : T_
                    }
                    ))
                }
                function m() {
                    t((e => e.toast.purpose !== Lv.SKIP_TO_LIVE ? T_ : {
                        toast: {
                            purpose: Lv.EMPTY
                        }
                    }))
                }
                return i((e => {
                    var t;
                    return null == e || null == (t = e.playback) ? void 0 : t.playInitiated
                }
                ), (e => {
                    var t, o;
                    const i = function(e, t) {
                        return t ? 6e5 : Math.round(.4 * e * 1e3)
                    }(null == (t = n()) || null == (t = t.playback) ? void 0 : t.duration, null == (o = n()) || null == (o = o.liveEvent) ? void 0 : o.isLiveEvent);
                    e && i && setTimeout(_, i)
                }
                )),
                i((e => {
                    var t;
                    return null == e || null == (t = e.playback) ? void 0 : t.atLiveEdge
                }
                ), (e => {
                    e ? m() : p()
                }
                )),
                i((e => {
                    var t;
                    return null == e || null == (t = e.liveEvent) ? void 0 : t.isEnded
                }
                ), (e => e && void t((e => e.liveEvent.dvrEnabled && e.liveEvent.isEnded ? {
                    toast: {
                        purpose: Lv.BROADCAST_OVER
                    }
                } : T_)))),
                i((e => {
                    var t;
                    return null == e || null == (t = e.playback) ? void 0 : t.paused
                }
                ), (e => {
                    n().liveEvent.isEnded || n().playback.scrubbing || (e ? m() : p())
                }
                )),
                i((e => {
                    var t;
                    return null == e || null == (t = e.displayList) ? void 0 : t.controlBar
                }
                ), (e => e ? p() : m())),
                o.on(or, ( () => {
                    u("purpose", Lv.FRAME_CAPTURED)
                }
                )),
                o.on(Wn, ( () => !d && void (d || zd(n()) && l.embed.settings.cc && (u("purpose", Lv.CHANGE_LANGUAGES),
                o.fire($i))))),
                o.on($i, ( () => {
                    d = !0
                }
                )),
                {
                    toast: s,
                    setToast: u,
                    closeToast: () => {
                        u("purpose", Lv.EMPTY)
                    }
                }
            }
            )(a)), (e => {
                const {get: t, set: n, subscribe: o, config: a, backbone: l} = e
                  , s = R_(e)
                  , c = (e, o) => {
                    Ua(a.embed) && Is({
                        newPriority: o,
                        currentPriority: t().topCenterActionItem.purpose,
                        priorityOrder: P_
                    }) && n((t => ({
                        topCenterActionItem: r(r({}, t.topCenterActionItem), {}, {
                            [e]: o
                        })
                    })))
                }
                  , d = e => {
                    e && t().topCenterActionItem.purpose !== e || c("purpose", O_.EMPTY)
                }
                  , u = () => d(O_.UNMUTE)
                  , _ = () => c("purpose", O_.WATCH_FULL_VIDEO)
                  , p = () => d(O_.WATCH_FULL_VIDEO);
                return o((e => {
                    var t;
                    return null == e || null == (t = e.playback) ? void 0 : t.loadedData
                }
                ), (e => {
                    if (!e)
                        return;
                    const n = t()
                      , o = n.embed.autoPlay || n.liveEvent.isLiveEvent
                      , i = 0 === n.playback.volume || n.playback.muted
                      , r = Ua(n.embed)
                      , a = l.hasAudio || n.liveEvent.isLiveEvent;
                    i && o && r && a && n.embed.unmuteButton && c("purpose", O_.UNMUTE)
                }
                )),
                o((e => {
                    var t;
                    return null == e || null == (t = e.playback) ? void 0 : t.volume
                }
                ), (e => e > 0 && u())),
                o((e => {
                    var t;
                    return null == e || null == (t = e.playback) ? void 0 : t.muted
                }
                ), (e => !e && u())),
                o((e => {
                    var t;
                    return null == e || null == (t = e.liveEvent) ? void 0 : t.isEnded
                }
                ), (e => e && u())),
                o((e => {
                    var t;
                    return null == e || null == (t = e.playback) ? void 0 : t.isSegmentedPlaybackEnabled
                }
                ), ( () => {
                    N_(t()) ? _() : p()
                }
                )),
                o((e => {
                    var t;
                    return null == e || null == (t = e.displayList) ? void 0 : t.controlBar
                }
                ), ( () => {
                    N_(t()) ? _() : p()
                }
                )),
                o((e => {
                    var t;
                    return null == e || null == (t = e.displayList) ? void 0 : t.outro
                }
                ), ( () => {
                    N_(t()) ? _() : p()
                }
                )),
                o((e => {
                    var t;
                    return null == e || null == (t = e.playback) ? void 0 : t.paused
                }
                ), ( () => {
                    N_(t()) ? _() : p()
                }
                )),
                o((e => {
                    var t;
                    return null == e || null == (t = e.playback) ? void 0 : t.hasFirstTimeUpdate
                }
                ), (e => {
                    if (a.video.spatial && e) {
                        const e = t().embed.cards;
                        if ((null == e ? void 0 : e.length) && e[0].timecode < 15)
                            return;
                        setTimeout(( () => {
                            c("purpose", O_.SPATIAL_INSTRUCTIONS_CLICK),
                            setTimeout(( () => d()), 3e3)
                        }
                        ), 7e3),
                        i.android || setTimeout(( () => {
                            c("purpose", O_.SPATIAL_INSTRUCTIONS_ARROWS),
                            setTimeout(( () => d()), 3e3)
                        }
                        ), 14e3)
                    }
                }
                )),
                {
                    topCenterActionItem: s,
                    setTopCenterActionItem: c,
                    closeTopCenterActionItem: d
                }
            }
            )(a)), (e => {
                const {events: t, set: n} = e
                  , o = (e, t) => {
                    n((n => ({
                        spatial: r(r({}, n.spatial), {}, {
                            [e]: t
                        })
                    })))
                }
                ;
                return t.on(q.WEBVR_ENTER, ( () => {
                    o("webVRActive", !0)
                }
                )),
                t.on(q.WEBVR_EXIT, ( () => {
                    o("webVRActive", !1)
                }
                )),
                t.on(q.CAMERA_UPDATE, (e => {
                    n((t => ({
                        spatial: r(r({}, t.spatial), {}, {
                            latitude: e.pitch,
                            longitude: e.yaw
                        })
                    })))
                }
                )),
                {
                    spatial: function(e) {
                        const {spatial: t} = e.config.video;
                        return {
                            webVRActive: !1,
                            longitude: 0,
                            latitude: 0,
                            fieldOfView: t ? t.fov : 0
                        }
                    }(e),
                    setSpatial: o
                }
            }
            )(a)), Nv(a)), (e => {
                const {set: t, events: n, subscribe: o, get: i} = e
                  , a = (e, n) => {
                    t((t => ({
                        alert: r(r({}, t.alert), {}, {
                            [e]: n
                        })
                    })))
                }
                  , l = e => {
                    t((t => {
                        const n = t.embed.background;
                        return t.displayList.overlay || n ? T_ : {
                            alert: r(r({}, t.alert), {}, {
                                currentAlert: e
                            })
                        }
                    }
                    ))
                }
                ;
                return n.on(Tt, ( () => l(F_.SPATIAL_UNSUPPORTED))),
                n.on(yt, ( () => l(F_.SPATIAL_FAILURE))),
                o((e => {
                    var t;
                    return null == e || null == (t = e.displayList) ? void 0 : t.overlay
                }
                ), (e => {
                    e && i().alert.currentAlert !== F_.EMPTY && a("currentAlert", F_.EMPTY)
                }
                )),
                {
                    alert: {
                        currentAlert: F_.EMPTY
                    },
                    setAlert: a
                }
            }
            )(a)), (e => {
                const {get: t, set: n, events: o} = e
                  , i = (e, t) => {
                    n((n => ({
                        notification: r(r({}, n.notification), {}, {
                            [e]: t
                        })
                    })))
                }
                ;
                return o.on([vi, Ht], ( () => i("currentNotification", null))),
                o.on([Ro, No], ( () => {
                    const e = t().user.liked;
                    i("currentNotification", e ? Dv.LikedAdded : Dv.LikeRemoved)
                }
                )),
                o.on([Do, wo], ( () => {
                    const e = t().user.watchLater;
                    i("currentNotification", e ? Dv.WatchLaterAdded : Dv.WatchLaterRemoved)
                }
                )),
                {
                    notification: {
                        currentNotification: null
                    },
                    setNotification: i
                }
            }
            )(a)), (e => {
                const {set: t} = e
                  , n = (e, n) => {
                    t((t => ({
                        chromecast: r(r({}, t.chromecast), {}, {
                            [e]: n
                        })
                    })))
                }
                  , o = wv(e);
                return Pd.on([Sd.initialized, Sd.castStateChanged], ( () => {
                    n("isChromecastReady", kv())
                }
                )),
                Pd.on(Sd.buffering, ( () => {
                    n("isChromecastBuffering", !0)
                }
                )),
                Pd.on(Sd.error, ( () => {
                    n("supportsChromecast", !1)
                }
                )),
                Pd.on(Sd.connected, (e => {
                    t((t => {
                        var n;
                        return {
                            chromecast: r(r({}, t.chromecast), {}, {
                                isChromecastConnected: !0,
                                receiverFriendlyName: null == e || null == (n = e.receiver) ? void 0 : n.friendlyName
                            })
                        }
                    }
                    ))
                }
                )),
                Pd.on(Sd.disconnected, ( () => {
                    t(( () => ({
                        chromecast: wv(e)
                    })))
                }
                )),
                Pd.on(Sd.playing, ( () => {
                    t((e => ({
                        chromecast: r(r({}, e.chromecast), {}, {
                            isChromecastPlaying: !0,
                            isChromecastBuffering: !1
                        })
                    })))
                }
                )),
                Pd.on([Sd.error, Sd.idle, Sd.paused, Sd.ended, Sd.disconnected], ( () => {
                    t((e => ({
                        chromecast: r(r({}, e.chromecast), {}, {
                            isChromecastPlaying: !1,
                            isChromecastBuffering: !1
                        })
                    })))
                }
                )),
                {
                    chromecast: o
                }
            }
            )(a)), {}, {
                config: s,
                backbone: c,
                element: d,
                name: (null == u ? void 0 : u.name) || ll.VimeoPlayer,
                verifyConfig: _,
                events: p,
                subscribe: o,
                updatePhpTokens: m,
                progressController: v,
                bigPicture: f,
                debugCollector: h
            });
            return p.fire(Ji, g),
            g
        }
        ))),
        children: t
    }) : null
}
  , Uv = e => `opacity ${e}ms ease-out`
  , Hv = ({children: e, visible: t, duration: n=250, styleOverrides: o={}, onFaded: i, delay: r=0, fadeIn: a=!0, fadeOut: l=!0}) => {
    const s = Vv((e => e.embed.background || !e.embed.controls || e.displayList.accessGate))
      , c = Uv(n)
      , d = {
        enter: {
            opacity: 0
        },
        enterActive: {
            opacity: 1,
            transition: c,
            transitionDelay: `${r}ms`
        },
        enterDone: {
            opacity: 1
        },
        exit: {
            opacity: 1
        },
        exitActive: {
            opacity: 0,
            transition: c,
            transitionDelay: `${r}ms`
        },
        exitDone: s ? {
            display: "none"
        } : {
            overflow: "hidden",
            opacity: 0,
            pointerEvents: "none"
        }
    };
    return Object.keys(o).forEach((e => {
        e in d && Object.assign(d[e], o[e])
    }
    )),
    a || delete d.enter,
    l || delete d.exit,
    He($e, {
        in: t,
        duration: n,
        styles: d,
        alwaysMounted: !0,
        onExited: () => {
            i && i()
        }
        ,
        children: e
    })
}
;
const Fv = ({children: e, text: t}) => {
    const n = Ve(t)
      , [o,a] = Me(!1)
      , [l,s] = Me(!1)
      , c = () => {
        l || s(!0)
    }
      , d = () => {
        o && (c(),
        a(!1))
    }
      , u = () => {
        o || i.touch || (c(),
        a(!0))
    }
      , _ = Be(( () => {
        l && s(!1)
    }
    ), [l])
      , p = {
        className: "LabeledButton_module_box__a4450693",
        onMouseEnter: u,
        onMouseLeave: d,
        onFocus: u,
        onBlur: d
    }
      , m = r({
        className: "LabeledButton_module_labeledButton__a4450693"
    }, Ea((t => {
        d(),
        e.props.onClick && e.props.onClick(t)
    }
    )))
      , v = `${Uv(Lc)} transform 250 ease-out`
      , f = {
        visible: o,
        styleOverrides: {
            enterActive: {
                transform: "translateX(0)",
                transition: v
            },
            exitActive: {
                transform: "translateX(5px)",
                transition: v
            }
        }
    };
    return n.current !== t && (l ? f.onFaded = _ : n.current = t),
    He("div", r(r({}, p), {}, {
        children: [He(Hv, r(r({}, f), {}, {
            children: He("label", r(r({}, m), {}, {
                role: "presentation",
                "aria-hidden": "true",
                children: He("span", {
                    children: n.current
                })
            }))
        })), e]
    }))
}
;
const Gv = ["href", "children", "element", "className", "targetBlank"]
  , Wv = Ke(( (e, t) => {
    let {href: n, children: o, element: i="div", className: a="", targetBlank: l=!0} = e
      , s = v(e, Gv);
    const c = qe(i, r(r({}, s), {}, {
        className: a
    }), o);
    return n ? He("a", r(r(r({
        href: n,
        className: Aa("Link_module_link__bdf8051d", a),
        ref: t,
        "aria-describedby": oa.NEW_WINDOW_DESCRIPTION
    }, l ? {
        target: "_blank",
        rel: "noopener"
    } : {}), s), {}, {
        children: o
    })) : c
}
))
  , Yv = ["direction"]
  , $v = ["fill"]
  , Kv = {
    [Wp.CLOSE]: e => {
        let t = Object.assign({}, (ze(e),
        e));
        return He("svg", r(r({
            viewBox: "0 0 20 20"
        }, t), {}, {
            children: He("path", {
                d: "M11.06 10l4.597-4.596a.749.749 0 1 0-1.061-1.06L10 8.938 5.404 4.343a.749.749 0 1 0-1.06 1.061L8.938 10l-4.596 4.596a.749.749 0 1 0 1.061 1.06L10 11.062l4.596 4.596a.749.749 0 1 0 1.06-1.061L11.062 10z",
                fill: "#fff",
                fillRule: "evenodd"
            })
        }))
    }
    ,
    [Wp.AIRPLAY]: e => {
        let t = Object.assign({}, (ze(e),
        e));
        return He("svg", r(r({
            viewBox: "0 0 20 20",
            xmlns: "http://www.w3.org/2000/svg",
            "data-airplay-icon": !0
        }, t), {}, {
            children: He("path", {
                fillRule: "evenodd",
                clipRule: "evenodd",
                d: "M16.6666 4.99992H3.33329V13.3333H5.43825L4.0911 14.9999H3.33329C2.41282 14.9999 1.66663 14.2537 1.66663 13.3333V4.99992C1.66663 4.07944 2.41282 3.33325 3.33329 3.33325H16.6666C17.5871 3.33325 18.3333 4.07944 18.3333 4.99992V13.3333C18.3333 14.2537 17.5871 14.9999 16.6666 14.9999H15.9088L14.5617 13.3333H16.6666V4.99992ZM10.7777 12.6288C10.3774 12.1336 9.62249 12.1336 9.22224 12.6288L6.26454 16.288C5.73597 16.9419 6.2014 17.9166 7.04225 17.9166H12.9577C13.7985 17.9166 14.2639 16.9419 13.7354 16.288L10.7777 12.6288Z"
            })
        }))
    }
    ,
    [Wp.DOLBY_VISION]: e => {
        let t = Object.assign({}, (ze(e),
        e));
        return He("svg", r(r({
            viewBox: "0 0 844 126",
            "aria-labelledby": "dv-logo-title"
        }, t), {}, {
            children: [He("title", {
                id: "dv-logo-title",
                children: "Dolby Vision"
            }), He("path", {
                d: "M478.94 30.12l-18.96 42.63-18.95-42.63h-15.9l26.9 60.48-6.59 14.85a7.77 7.77 0 01-10.25 3.94l-2.08-.93-5.88 13.19h.03l5.04 2.26a18.86 18.86 0 0024.85-9.56l37.69-84.23h-15.9zm-66.52 33.04c0-11-9.05-20.05-20.06-20.05a20.08 20.08 0 00-19.02 26.37 20.05 20.05 0 0039.08-6.32zm13.2.13a33.3 33.3 0 01-33.26 33.26 33.08 33.08 0 01-19.02-6v6.02h-14.58V.47h14.58v35.55c5.4-3.77 11.96-6 19.02-6a33.3 33.3 0 0133.27 33.27zm-93.64 33.29h14.55V.48h-14.55v96.1zm-22.62-33.4c0-11-9.05-20.06-20.06-20.06a20.07 20.07 0 000 40.11c11 0 20.06-8.92 20.06-20.05zm13.2.03a33.3 33.3 0 01-33.26 33.26 33.3 33.3 0 01-33.26-33.26 33.3 33.3 0 0133.26-33.27 33.3 33.3 0 0133.27 33.27zM234.1 48.47a33.5 33.5 0 00-33.44-33.45h-20.12v66.9h20.12a33.5 33.5 0 0033.44-33.45zm14.56 0c0 26.47-21.54 48-48 48h-34.68v-96h34.68c26.46 0 48 21.53 48 48zM136.92.47h-14.17c-26.44 0-48 21.56-48 48s21.56 48 48 48h14.17v-96zM.36 96.47h14.16c26.45 0 48-21.56 48-48s-21.55-48-48-48H.36v96zm789.18-66.35c.4 4.2.54 12.61.54 16.14v50.32h7.46V62.8c0-17.63 9.9-26.44 20.88-26.44 13.96 0 17.9 10.3 17.9 22.78v37.44h7.32V56.43c0-14.92-7.05-26.3-23.6-26.3-9.48 0-18.97 5.55-22.63 14.23h-.27c0-3.39-.28-10.7-.55-14.24h-7.05zM769.7 63.28c0 15.02-9.88 26.65-25.7 26.65-15.7 0-25.57-11.63-25.57-26.65 0-15.01 9.88-26.78 25.57-26.78 15.82 0 25.7 11.77 25.7 26.78zm7.57 0c0-19.2-13.66-33.14-33.27-33.14-19.48 0-33.14 13.94-33.14 33.14 0 19.07 13.66 33.28 33.14 33.28 19.61 0 33.27-14.2 33.27-33.28zm-78.51-33.16h-7.85v66.44h7.85V30.12zm1.57-24.1a5.58 5.58 0 00-5.56-5.55 5.55 5.55 0 000 11.12c2.85 0 5.56-2.3 5.56-5.56zm-24.88 34.81c-4.06-6.91-12.04-10.7-21.24-10.7-10.96 0-21.51 5.42-21.51 17.62 0 23.46 36.66 13.01 36.66 30.24 0 8.8-7.71 12.33-15.56 12.33a21.65 21.65 0 01-18.13-9.76l-5.81 4.2c5.4 8 14.47 11.8 23.94 11.8 11.5 0 22.87-5.7 22.87-19.12 0-10.3-7.71-15.18-21.1-18.17-10.43-2.3-15.84-4.74-15.84-12.06 0-7.87 7.58-10.98 14.21-10.98 7.03 0 12.72 3.38 15.83 8.67l5.68-4.07zM617.6 30.1h-7.46v66.48h7.46V30.1zm1.76-23.96A5.58 5.58 0 00613.8.6a5.56 5.56 0 000 11.11c2.85 0 5.56-2.3 5.56-5.56zm-61.1 80.8h.27L590.92.47h8.27l-36.6 96.1h-8.68L517.44.48h8.4l32.4 86.47z",
                fill: "currentColor",
                fillRule: "nonzero"
            })]
        }))
    }
    ,
    [Wp.PIP]: e => {
        let {direction: t="enter"} = e
          , n = v(e, Yv);
        return He("svg", r(r({
            viewBox: "0 0 16 12"
        }, n), {}, {
            children: [He("polygon", {
                className: ea.FILL,
                points: "6 8 1 8 1 1 14 1 14 6 15 6 15 0 0 0 0 9 6 9 6 8"
            }), He("rect", {
                className: ea.FILL,
                x: "7",
                y: "7",
                width: "9",
                height: "5"
            }), He("polyline", {
                className: ea.FILL,
                transform: "enter" === t ? "translate(4, 4) rotate(180) translate(-4, -4)" : "",
                points: "5.33 2 5.33 3 3.67 3 5.67 5 5 5.67 3 3.67 3 5.33 2 5.33 2 2"
            })]
        }))
    }
    ,
    [Wp.ENTER_FULLSCREEN]: () => He("svg", {
        className: na.ENTER_FULLSCREEN_ICON,
        width: "24",
        height: "24",
        viewBox: "0 0 24 24",
        xmlns: "http://www.w3.org/2000/svg",
        "data-enter-fullscreen": !0,
        children: He("path", {
            fillRule: "evenodd",
            clipRule: "evenodd",
            d: "M16 5L17.5858 5L14.2929 8.29292C13.9024 8.68345 13.9024 9.31661 14.2929 9.70714C14.6834 10.0977 15.3166 10.0977 15.7071 9.70714L19 6.41426V8C19 8.55228 19.4477 9 20 9C20.5523 9 21 8.55228 21 8V4C21 3.73478 20.8946 3.48043 20.7071 3.29289C20.5196 3.10536 20.2652 3 20 3H16C15.4477 3 15 3.44772 15 4C15 4.55228 15.4477 5 16 5ZM5 8.00002V6.4142L8.29292 9.70712C8.68345 10.0976 9.31661 10.0976 9.70714 9.70712C10.0977 9.3166 10.0977 8.68343 9.70714 8.29291L6.41424 5.00001L8 5.00002C8.55228 5.00002 9 4.5523 9 4.00002C9 3.44773 8.55228 3.00002 8 3.00002H4C3.73478 3.00002 3.48043 3.10537 3.29289 3.29291C3.10536 3.48044 3 3.7348 3 4.00002V8.00002C3 8.5523 3.44772 9.00001 4 9.00001C4.55228 9.00001 5 8.5523 5 8.00002ZM8.00002 19H6.4142L9.70712 15.7071C10.0976 15.3166 10.0976 14.6834 9.70712 14.2929C9.3166 13.9024 8.68343 13.9024 8.29291 14.2929L5.00001 17.5858V16C5.00001 15.4477 4.5523 15 4.00001 15C3.44773 15 3.00002 15.4477 3.00002 16L3.00002 20C3.00002 20.2652 3.10537 20.5196 3.29291 20.7071C3.48044 20.8947 3.7348 21 4.00002 21H8.00002C8.5523 21 9.00001 20.5523 9.00001 20C9.00001 19.4477 8.5523 19 8.00002 19ZM19 17.5858V16C19 15.4477 19.4477 15 20 15C20.5523 15 21 15.4477 21 16V20C21 20.2652 20.8946 20.5196 20.7071 20.7071C20.5196 20.8947 20.2652 21 20 21H16C15.4477 21 15 20.5523 15 20C15 19.4477 15.4477 19 16 19H17.5858L14.2929 15.7071C13.9023 15.3166 13.9023 14.6834 14.2929 14.2929C14.6834 13.9024 15.3166 13.9024 15.7071 14.2929L19 17.5858Z"
        })
    }),
    [Wp.EXIT_FULLSCREEN]: () => He("svg", {
        className: na.EXIT_FULLSCREEN_ICON,
        width: "24",
        height: "24",
        viewBox: "0 0 24 24",
        xmlns: "http://www.w3.org/2000/svg",
        "data-exit-fullscreen": !0,
        children: [He("path", {
            fillRule: "evenodd",
            clipRule: "evenodd",
            d: "M8.41425 7.00003L8.41425 4.41425L10.4142 4.41425L10.4142 9.41425C10.4142 9.67946 10.3089 9.93382 10.1214 10.1214C9.93382 10.3089 9.67946 10.4142 9.41425 10.4142L4.41425 10.4142L4.41425 8.41425L7.00003 8.41425L3 4.41422L4.41422 3L8.41425 7.00003Z"
        }), He("path", {
            fillRule: "evenodd",
            clipRule: "evenodd",
            d: "M17.0097 8.41425L21 4.42398L19.5858 3.00977L15.5858 7.0098L15.5858 4.42401L13.5858 4.42401L13.5858 9.41424C13.5858 9.67946 13.6911 9.93382 13.8787 10.1214C14.0662 10.3089 14.3205 10.4142 14.5858 10.4142L19.5858 10.4142L19.5858 8.41425L17.0097 8.41425Z"
        }), He("path", {
            fillRule: "evenodd",
            clipRule: "evenodd",
            d: "M8.41419 17L4.41421 21L3 19.5858L6.99997 15.5858L4.41419 15.5858L4.41419 13.5858L9.41419 13.5858C9.96647 13.5858 10.4142 14.0335 10.4142 14.5858L10.4142 19.5858L8.41419 19.5858L8.41419 17Z"
        }), He("path", {
            fillRule: "evenodd",
            clipRule: "evenodd",
            d: "M15.5858 16.9986L19.5855 21L21 19.5861L17.0015 15.5858L19.5813 15.5858L19.5813 13.5858L14.5858 13.5858C14.3206 13.5858 14.0662 13.6912 13.8787 13.8787C13.6912 14.0662 13.5858 14.3206 13.5858 14.5858L13.5858 19.5858L15.5858 19.5858L15.5858 16.9986Z"
        })]
    }),
    [Wp.GEAR]: e => {
        let t = Object.assign({}, (ze(e),
        e));
        return He("svg", r(r({
            width: "20",
            height: "20",
            viewBox: "0 0 20 20",
            fill: "none",
            xmlns: "http://www.w3.org/2000/svg"
        }, t), {}, {
            children: He("path", {
                fillRule: "evenodd",
                clipRule: "evenodd",
                d: "M9.16668 1.66699C8.2462 1.66699 7.50001 2.41318 7.50001 3.33366V4.72835C7.21484 4.86382 6.94241 5.02175 6.68499 5.19984L5.46953 4.4981C4.68103 4.04285 3.66009 4.31415 3.20034 5.11047L2.36526 6.55686C1.90707 7.35046 2.17605 8.3701 2.96953 8.82822L4.18535 9.53017C4.17298 9.68526 4.16668 9.84206 4.16668 10.0003C4.16668 10.1586 4.17298 10.3154 4.18535 10.4705L2.96953 11.1724C2.17605 11.6306 1.90707 12.6502 2.36526 13.4438L3.20034 14.8902C3.66009 15.6865 4.68103 15.9578 5.46953 15.5026L6.685 14.8008C6.94241 14.9789 7.21484 15.1368 7.50001 15.2723V16.667C7.50001 17.5875 8.2462 18.3337 9.16668 18.3337H10.8333C11.7538 18.3337 12.5 17.5875 12.5 16.667V15.2723C12.7851 15.1369 13.0574 14.979 13.3147 14.801L14.5298 15.5026C15.3183 15.9578 16.3393 15.6865 16.799 14.8902L17.6341 13.4438C18.0923 12.6502 17.8233 11.6306 17.0298 11.1724L15.8146 10.4708C15.827 10.3156 15.8333 10.1587 15.8333 10.0003C15.8333 9.84193 15.827 9.68501 15.8146 9.52981L17.0298 8.82822C17.8233 8.3701 18.0923 7.35046 17.6341 6.55686L16.799 5.11047C16.3393 4.31415 15.3183 4.04285 14.5298 4.4981L13.3147 5.19963C13.0574 5.02162 12.7851 4.86377 12.5 4.72835V3.33366C12.5 2.41318 11.7538 1.66699 10.8333 1.66699H9.16668ZM12.5 10.0003C12.5 11.381 11.3807 12.5003 10 12.5003C8.6193 12.5003 7.50001 11.381 7.50001 10.0003C7.50001 8.61961 8.6193 7.50033 10 7.50033C11.3807 7.50033 12.5 8.61961 12.5 10.0003Z"
            })
        }))
    }
    ,
    [Wp.VIMEO]: e => {
        let t = Object.assign({}, (ze(e),
        e));
        return He("svg", r(r({
            width: "54",
            height: "18",
            viewBox: "0 0 54 18",
            role: "img",
            xmlns: "http://www.w3.org/2000/svg"
        }, t), {}, {
            children: He("path", {
                fill: "#fff",
                fillRule: "evenodd",
                clipRule: "evenodd",
                d: "M17.1192 1.32529C17.1011 1.76753 16.8758 2.19197 16.4427 2.59836C15.9559 3.05781 15.3789 3.28759 14.7119 3.28759C13.6845 3.28759 13.1881 2.84607 13.2245 1.96218C13.2418 1.50286 13.5168 1.06061 14.0487 0.636176C14.5808 0.21258 15.1711 0 15.8207 0C16.1992 0 16.5146 0.146412 16.7675 0.437671C17.0197 0.729653 17.1367 1.02548 17.1192 1.32529ZM17.7011 13.0761C17.6 13.1708 17.4962 13.2641 17.3896 13.3562C16.181 14.3855 14.9735 14.9003 13.766 14.9003C13.2063 14.9003 12.778 14.7228 12.4809 14.3676C12.1837 14.0126 12.0438 13.5517 12.062 12.9831C12.0794 12.3977 12.2642 11.4922 12.6159 10.2672C12.9677 9.04241 13.1439 8.3853 13.1439 8.29652C13.1439 7.83551 12.981 7.60428 12.6571 7.60428C12.555 7.60428 12.2769 7.77023 11.8227 8.10073C11.4798 9.10988 10.7329 10.3442 9.58186 11.8036C7.94436 13.9012 6.5589 14.9501 5.42559 14.9501C4.72371 14.9501 4.1294 14.3115 3.64413 13.0338L2.67201 9.5206C2.31167 8.24356 1.92519 7.60426 1.51184 7.60426C1.42173 7.60426 1.10644 7.79121 0.566591 8.16344L0 7.44389C0.59431 6.92922 1.18068 6.41456 1.75765 5.89905C2.55027 5.22401 3.14543 4.86899 3.54217 4.83314C4.47949 4.74436 5.05646 5.37584 5.27308 6.72759C5.50692 8.18593 5.66896 9.09304 5.75981 9.44818C6.03016 10.6581 6.32726 11.2625 6.65219 11.2625C6.90423 11.2625 7.28277 10.87 7.78781 10.0852C8.29201 9.3002 8.56236 8.70301 8.59875 8.29265C8.67067 7.61521 8.40032 7.2757 7.78781 7.2757C7.49939 7.2757 7.20217 7.34115 6.89641 7.47036C7.48828 5.55955 8.61926 4.63151 10.2884 4.68432C11.403 4.71661 11.9869 5.3614 12.04 6.6187C12.3087 6.37895 12.5773 6.1391 12.846 5.89907C13.6213 5.22403 14.1982 4.86889 14.5776 4.83316C15.1719 4.78023 15.609 4.95226 15.8887 5.35096C16.1677 5.74953 16.2713 6.2666 16.2001 6.90362C15.9654 7.9836 15.7124 9.35472 15.4422 11.0178C15.424 11.7794 15.7037 12.1594 16.2807 12.1594C16.5328 12.1594 16.9833 11.897 17.6329 11.3707L17.6568 11.3514C17.6982 10.9804 17.7648 10.5395 17.8569 10.029C18.0055 9.20512 18.0884 8.56353 18.1059 8.10264C18.1414 7.78419 18.06 7.62455 17.8624 7.62455C17.7541 7.62455 17.4475 7.8044 16.9425 8.16339L16.2936 7.44397C16.3838 7.37383 16.9512 6.85832 17.9976 5.899C18.7546 5.20689 19.2684 4.85174 19.5387 4.83382C20.0074 4.79809 20.3859 4.98877 20.6745 5.40623C20.9629 5.82357 21.1075 6.3078 21.1075 6.85832C21.1075 7.03589 21.0894 7.2048 21.0539 7.36457C21.3241 6.95649 21.6394 6.60063 22.0006 6.29854C22.8296 5.58837 23.7584 5.18812 24.7858 5.09933C25.6694 5.02847 26.3001 5.23251 26.6795 5.71217C26.9852 6.10304 27.1291 6.66294 27.1117 7.39091C27.2382 7.28504 27.3733 7.16907 27.518 7.04443C27.9322 6.56489 28.3376 6.18329 28.7343 5.899C29.4013 5.41935 30.096 5.15311 30.8168 5.09933C31.6822 5.02847 32.3041 5.23179 32.6828 5.70988C33.0067 6.09919 33.1514 6.65669 33.1159 7.38165C33.0976 7.87755 32.976 8.59866 32.7508 9.54546C32.5246 10.4923 32.4124 11.0358 32.4124 11.1775C32.3943 11.5498 32.4307 11.8059 32.5207 11.9476C32.6108 12.0893 32.8266 12.1593 33.1696 12.1593C33.3237 12.1593 33.5517 12.0614 33.8539 11.8652C33.8254 11.6415 33.8136 11.4089 33.8184 11.1674C33.8359 9.72924 34.4855 8.36197 35.7659 7.06471C37.1718 5.64451 38.8307 4.9335 40.7418 4.9335C42.5089 4.9335 43.4462 5.64282 43.5545 7.06002C43.6264 7.96328 43.1214 8.89372 42.0402 9.85075C40.8856 10.8964 39.4338 11.5607 37.6855 11.844C38.0096 12.2871 38.4964 12.5083 39.146 12.5083C40.4438 12.5083 41.8593 12.1836 43.3925 11.5326C43.4607 11.5043 43.528 11.4758 43.5944 11.4474C43.5823 11.339 43.5733 11.2286 43.5673 11.1161C43.4765 9.5907 44.0351 8.18902 45.2443 6.9121C46.5421 5.49333 48.1733 4.78413 50.1388 4.78413C51.4003 4.78413 52.3559 5.20147 53.0054 6.03459C53.6187 6.79769 53.8977 7.78179 53.8439 8.98725C53.7714 10.6192 53.1587 12.0294 52.0049 13.2175C50.851 14.4058 49.4173 15 47.7047 15C46.2805 15 45.1985 14.5475 44.4596 13.6427C44.2931 13.4353 44.1496 13.2118 44.0292 12.9724C43.8357 13.0907 43.6324 13.209 43.4193 13.3273C41.5083 14.4097 39.5697 14.9501 37.605 14.9501C36.1444 14.9501 35.098 14.4704 34.4673 13.512C34.4211 13.4446 34.3774 13.3759 34.3361 13.3059L34.2784 13.3561C33.0701 14.3856 31.8623 14.9003 30.6549 14.9003C29.4819 14.9003 28.9146 14.2618 28.9507 12.9832C28.9682 12.4147 29.0813 11.7319 29.2882 10.9331C29.4953 10.1341 29.6084 9.51274 29.6266 9.06893C29.6448 8.39462 29.4368 8.05668 29.0021 8.05668C28.532 8.05668 27.9716 8.60792 27.3204 9.70896C26.6328 10.8637 26.2614 11.9826 26.2076 13.0657C26.1712 13.8304 26.2471 14.4168 26.4352 14.8247C25.177 14.8606 24.2956 14.6558 23.793 14.2119C23.3426 13.821 23.1363 13.1733 23.1727 12.2669C23.1901 11.6985 23.2786 11.13 23.4382 10.5617C23.597 9.99324 23.6856 9.48711 23.7038 9.04247C23.7402 8.38536 23.4959 8.05668 22.9727 8.05668C22.5206 8.05668 22.0329 8.56353 21.5098 9.57578C20.9866 10.588 20.6974 11.6455 20.6436 12.7466C20.6072 13.7416 20.672 14.4338 20.8372 14.8247C19.5995 14.8606 18.7207 14.6035 18.2006 14.0538C17.9631 13.8005 17.7966 13.4746 17.7011 13.0761ZM40.3632 7.9913C40.3807 7.51477 40.183 7.27573 39.7689 7.27573C39.2283 7.27573 38.6798 7.64254 38.1219 8.37592C37.5638 9.10942 37.2754 9.81177 37.2579 10.483C37.2477 10.483 37.2477 10.5982 37.2579 10.8279C38.1399 10.5101 38.9051 10.0243 39.5531 9.37024C40.0748 8.80505 40.345 8.34476 40.3632 7.9913ZM50.5847 7.56539C50.738 7.96564 50.8059 8.40644 50.7877 8.88682C50.7515 9.74099 50.4905 10.5593 50.0038 11.3426C49.4268 12.2864 48.7321 12.7574 47.9212 12.7574C47.56 12.7574 47.2802 12.562 47.0827 12.1703C46.9026 11.8324 46.8212 11.4408 46.8393 10.9953C46.8748 10.0882 47.1452 9.23414 47.6511 8.43291C48.2453 7.4541 49.0025 6.96434 49.9223 6.96434C50.2102 6.96434 50.4313 7.16513 50.5847 7.56539Z"
            })
        }))
    }
    ,
    [Wp.VIMEO_SMALL]: e => {
        let t = Object.assign({}, (ze(e),
        e));
        return He("svg", r(r({
            viewBox: "0 0 20 20",
            xmlns: "http://www.w3.org/2000/svg"
        }, t), {}, {
            children: He("path", {
                fill: "#fff",
                fillRule: "evenodd",
                clipRule: "evenodd",
                d: "M18.7781 6.00913C18.6943 7.81161 17.4171 10.2795 14.9465 13.4122C12.3922 16.6841 10.231 18.3203 8.46324 18.3203C7.36838 18.3203 6.44133 17.3242 5.68438 15.331C5.17905 13.5043 4.67352 11.6776 4.168 9.85093C3.60591 7.8589 3.00305 6.86167 2.35829 6.86167C2.21771 6.86167 1.7259 7.1533 0.88381 7.73392L0 6.61152C0.927048 5.80871 1.84171 5.00589 2.74171 4.20176C3.9781 3.14879 4.90648 2.59501 5.52533 2.53908C6.98743 2.40059 7.88743 3.38562 8.22533 5.49419C8.5901 7.76902 8.84286 9.18398 8.98457 9.73796C9.40629 11.6253 9.86971 12.5681 10.3766 12.5681C10.7697 12.5681 11.3602 11.9557 12.148 10.7316C12.9345 9.50713 13.3562 8.57558 13.413 7.93547C13.5251 6.87875 13.1034 6.34917 12.148 6.34917C11.6981 6.34917 11.2345 6.45126 10.7575 6.65281C11.6808 3.67218 13.445 2.22456 16.0486 2.30695C17.9792 2.36287 18.8891 3.59693 18.7781 6.00913Z"
            })
        }))
    }
    ,
    [Wp.ENTER_PICTURE_IN_PICTURE]: e => {
        let t = Object.assign({}, (ze(e),
        e));
        return He("svg", r(r({
            width: "20",
            height: "20",
            viewBox: "0 0 20 20",
            fill: "none",
            xmlns: "http://www.w3.org/2000/svg"
        }, t), {}, {
            "data-enter-pip": !0,
            children: He("path", {
                fillRule: "evenodd",
                clipRule: "evenodd",
                d: "M3.33329 4.99992H16.6666V9.99992H18.3333V4.99992C18.3333 4.07944 17.5871 3.33325 16.6666 3.33325H3.33329C2.41282 3.33325 1.66663 4.07944 1.66663 4.99992V13.3333C1.66663 14.2537 2.41282 14.9999 3.33329 14.9999H8.33329V13.3333H3.33329V4.99992ZM9.99996 12.6666C9.99996 12.1143 10.4477 11.6666 11 11.6666H17.3333C17.8856 11.6666 18.3333 12.1143 18.3333 12.6666V17.3333C18.3333 17.8855 17.8856 18.3333 17.3333 18.3333H11C10.4477 18.3333 9.99996 17.8855 9.99996 17.3333V12.6666ZM7.91663 7.60408V8.59492L6.17079 6.84909C6.05829 6.73659 5.90163 6.66659 5.72913 6.66659C5.38413 6.66659 5.10413 6.94575 5.10413 7.29159C5.10413 7.46409 5.17413 7.61992 5.28746 7.73325L7.03246 9.47909H6.04163C5.69663 9.47909 5.41663 9.75825 5.41663 10.1041C5.41663 10.4491 5.69663 10.7291 6.04163 10.7291H8.54163C8.88663 10.7291 9.16663 10.4491 9.16663 10.1041V7.60408C9.16663 7.25825 8.88663 6.97909 8.54163 6.97909C8.19663 6.97909 7.91663 7.25825 7.91663 7.60408Z",
                fill: "white"
            })
        }))
    }
    ,
    [Wp.EXIT_PICTURE_IN_PICTURE]: e => {
        let t = Object.assign({}, (ze(e),
        e));
        return He("svg", r(r({
            width: "24",
            height: "24",
            viewBox: "0 0 24 24",
            xmlns: "http://www.w3.org/2000/svg",
            "data-exit-pip": !0
        }, t), {}, {
            children: He("path", {
                fillRule: "evenodd",
                clipRule: "evenodd",
                d: "M4 6H20V12H22V6C22 4.89543 21.1046 4 20 4H4C2.89543 4 2 4.89543 2 6V16C2 17.1046 2.89543 18 4 18H10V16H4V6ZM12 15C12 14.4477 12.4477 14 13 14H21C21.5523 14 22 14.4477 22 15V21C22 21.5523 21.5523 22 21 22H13C12.4477 22 12 21.5523 12 21V15ZM7.625 11.75V10.561L9.72 12.656C9.855 12.791 10.043 12.875 10.25 12.875C10.664 12.875 11 12.54 11 12.125C11 11.918 10.916 11.731 10.78 11.595L8.686 9.5H9.875C10.289 9.5 10.625 9.165 10.625 8.75C10.625 8.336 10.289 8 9.875 8L6.875 8C6.461 8 6.125 8.336 6.125 8.75V11.75C6.125 12.165 6.461 12.5 6.875 12.5C7.289 12.5 7.625 12.165 7.625 11.75Z"
            })
        }))
    }
    ,
    [Wp.PAUSE]: e => {
        let t = Object.assign({}, (ze(e),
        e));
        return He("svg", r(r({
            width: "24",
            height: "24",
            viewBox: "0 0 24 24",
            xmlns: "http://www.w3.org/2000/svg",
            "data-pause-icon": !0
        }, t), {}, {
            children: He("path", {
                fillRule: "evenodd",
                clipRule: "evenodd",
                className: ea.FILL,
                d: "M8 4C6.89543 4 6 4.89543 6 6V18C6 19.1046 6.89543 20 8 20C9.10457 20 10 19.1046 10 18V6C10 4.89543 9.10457 4 8 4ZM16 4C14.8954 4 14 4.89543 14 6V18C14 19.1046 14.8954 20 16 20C17.1046 20 18 19.1046 18 18V6C18 4.89543 17.1046 4 16 4Z"
            })
        }))
    }
    ,
    [Wp.PLAY]: e => {
        let t = Object.assign({}, (ze(e),
        e));
        return He("svg", r(r({
            width: "24",
            height: "24",
            viewBox: "0 0 24 24",
            xmlns: "http://www.w3.org/2000/svg",
            "data-play-icon": !0
        }, t), {}, {
            children: He("path", {
                d: "M19 12C19 12.3557 18.8111 12.6846 18.5039 12.8638L6.50387 19.8638C6.19458 20.0442 5.81243 20.0455 5.50194 19.8671C5.19145 19.6888 5 19.3581 5 19L5 5C5 4.64193 5.19145 4.3112 5.50194 4.13286C5.81243 3.95452 6.19458 3.9558 6.50387 4.13622L18.5039 11.1362C18.8111 11.3154 19 11.6443 19 12Z",
                className: ea.FILL
            })
        }))
    }
    ,
    [Wp.REPLAY]: e => {
        let t = Object.assign({}, (ze(e),
        e));
        return He("svg", r(r({
            width: "16",
            height: "16",
            viewBox: "0 0 16 16",
            fill: "none",
            xmlns: "http://www.w3.org/2000/svg"
        }, t), {}, {
            children: He("path", {
                className: ea.FILL,
                d: "M0 1V5C0 5.6 0.4 6 1 6H5C5.6 6 6 5.6 6 5C6 4.4 5.6 4 5 4H3.5C4.6 2.8 6.2 2 8 2C11.3 2 14 4.7 14 8C14 11.3 11.3 14 8 14C5.7 14 3.60001 12.7 2.60001 10.6C2.40001 10.1 1.79999 9.89998 1.29999 10.1C0.799988 10.3 0.599988 10.9 0.799988 11.4C2.09999 14.2 5 16 8 16C12.4 16 16 12.4 16 8C16 3.6 12.4 0 8 0C5.7 0 3.5 1.00001 2 2.70001V1C2 0.4 1.6 0 1 0C0.4 0 0 0.4 0 1Z"
            })
        }))
    }
    ,
    [Wp.CHAPTERS]: e => {
        let t = Object.assign({}, (ze(e),
        e));
        return He("svg", r(r({
            width: "20",
            height: "20",
            viewBox: "0 0 20 20",
            fill: "none",
            xmlns: "http://www.w3.org/2000/svg"
        }, t), {}, {
            children: He("path", {
                fillRule: "evenodd",
                clipRule: "evenodd",
                d: "M1.6665 4.1665V4.99984V5.83317H2.49984H3.33317V4.99984V4.1665H2.49984H1.6665ZM5.83317 4.99984C5.83317 4.5396 6.20627 4.1665 6.6665 4.1665H17.4998C17.9601 4.1665 18.3332 4.5396 18.3332 4.99984C18.3332 5.46007 17.9601 5.83317 17.4998 5.83317H6.6665C6.20627 5.83317 5.83317 5.46007 5.83317 4.99984ZM5.83317 9.99984C5.83317 9.5396 6.20627 9.1665 6.6665 9.1665H17.4998C17.9601 9.1665 18.3332 9.5396 18.3332 9.99984C18.3332 10.4601 17.9601 10.8332 17.4998 10.8332H6.6665C6.20627 10.8332 5.83317 10.4601 5.83317 9.99984ZM6.6665 14.1665C6.20627 14.1665 5.83317 14.5396 5.83317 14.9998C5.83317 15.4601 6.20627 15.8332 6.6665 15.8332H17.4998C17.9601 15.8332 18.3332 15.4601 18.3332 14.9998C18.3332 14.5396 17.9601 14.1665 17.4998 14.1665H6.6665ZM1.6665 9.99984V9.1665H2.49984H3.33317V9.99984V10.8332H2.49984H1.6665V9.99984ZM3.33317 14.9998V14.1665H2.49984H1.6665V14.9998V15.8332H2.49984H3.33317V14.9998Z"
            })
        }))
    }
    ,
    [Wp.POINT]: e => {
        let t = Object.assign({}, (ze(e),
        e));
        return He("svg", r(r({
            width: "8",
            height: "8",
            viewBox: "0 0 8 8",
            fill: "none",
            xmlns: "http://www.w3.org/2000/svg"
        }, t), {}, {
            children: He("circle", {
                className: ea.FILL,
                cx: "4",
                cy: "4",
                r: "4"
            })
        }))
    }
    ,
    [Wp.CC]: e => {
        let t = Object.assign({}, (ze(e),
        e));
        return He("svg", r(r({
            viewBox: "0 0 24 24",
            "data-cc-icon": !0
        }, t), {}, {
            children: He("path", {
                fillRule: "evenodd",
                clipRule: "evenodd",
                d: "M20 6H4V18H20V6ZM4 4C2.89543 4 2 4.89543 2 6V18C2 19.1046 2.89543 20 4 20H20C21.1046 20 22 19.1046 22 18V6C22 4.89543 21.1046 4 20 4H4ZM11.486 12.8238C11.3743 13.5215 11.0859 14.0974 10.6307 14.5377C10.1676 14.9833 9.56909 15.2094 8.85284 15.2094C7.97089 15.2094 7.26496 14.9058 6.7557 14.3063C6.25372 13.7133 6 12.8972 6 11.8775C6 10.7761 6.28832 9.91206 6.85646 9.30664C7.36026 8.77164 8.00852 8.5 8.78364 8.5C9.81431 8.5 10.5828 8.86515 11.0677 9.58479C11.3306 9.98486 11.475 10.3944 11.4963 10.801L11.5054 10.9803H11.3215H10.1026H9.96788L9.93328 10.8536C9.86226 10.5844 9.77364 10.3826 9.66802 10.2535C9.48229 10.0281 9.21096 9.91857 8.83402 9.91857C8.46012 9.91857 8.17059 10.0766 7.95146 10.4027C7.7202 10.7465 7.60305 11.2484 7.60305 11.897C7.60305 12.5403 7.72445 13.0226 7.9636 13.3304C8.19547 13.6292 8.48015 13.7748 8.83342 13.7748C9.197 13.7748 9.46468 13.6541 9.65285 13.4038C9.75968 13.2659 9.85073 13.0475 9.92478 12.7569L9.95634 12.6285H10.0941H11.313H11.5169L11.486 12.8238ZM17.1137 14.5377C17.569 14.0974 17.8567 13.5215 17.9684 12.8238L17.9999 12.6285H17.796H16.5766H16.44L16.4078 12.7569C16.3344 13.0475 16.2427 13.2659 16.1353 13.4038C15.9477 13.6541 15.6794 13.7748 15.3158 13.7748C14.9632 13.7748 14.6791 13.6292 14.4472 13.3304C14.2081 13.0226 14.0855 12.5403 14.0855 11.897C14.0855 11.2484 14.2032 10.7465 14.4351 10.4027C14.653 10.0766 14.9425 9.91857 15.3171 9.91857C15.6934 9.91857 15.9659 10.0281 16.1504 10.2535C16.2561 10.3826 16.3459 10.5844 16.4169 10.8536L16.4503 10.9803H16.5863H17.8045H17.9878L17.9799 10.801C17.9574 10.3944 17.8136 9.98486 17.5502 9.58479C17.0652 8.86515 16.2979 8.5 15.2673 8.5C14.4909 8.5 13.8433 8.77164 13.3395 9.30664C12.7707 9.91206 12.483 10.7761 12.483 11.8775C12.483 12.8972 12.7368 13.7133 13.2381 14.3063C13.748 14.9058 14.4533 15.2094 15.3359 15.2094C16.0521 15.2094 16.65 14.9833 17.1137 14.5377Z"
            })
        }))
    }
    ,
    [Wp.CC_FILLED]: e => {
        let t = Object.assign({}, (ze(e),
        e));
        return He("svg", r(r({
            viewBox: "0 0 24 24",
            "data-cc-filled-icon": !0
        }, t), {}, {
            children: He("path", {
                fillRule: "evenodd",
                clipRule: "evenodd",
                d: "M2 6C2 4.89543 2.89543 4 4 4H20C21.1046 4 22 4.89543 22 6V18C22 19.1046 21.1046 20 20 20H4C2.89543 20 2 19.1046 2 18V6ZM11.486 12.8238C11.3743 13.5215 11.0859 14.0974 10.6307 14.5377C10.1676 14.9833 9.56909 15.2094 8.85284 15.2094C7.97089 15.2094 7.26496 14.9058 6.7557 14.3063C6.25372 13.7133 6 12.8972 6 11.8775C6 10.7761 6.28832 9.91206 6.85646 9.30664C7.36026 8.77164 8.00852 8.5 8.78364 8.5C9.81431 8.5 10.5828 8.86515 11.0677 9.58479C11.3306 9.98486 11.475 10.3944 11.4963 10.801L11.5054 10.9803H11.3215H10.1026H9.96788L9.93328 10.8536C9.86226 10.5844 9.77364 10.3826 9.66802 10.2535C9.48229 10.0281 9.21096 9.91857 8.83402 9.91857C8.46012 9.91857 8.17059 10.0766 7.95146 10.4027C7.7202 10.7465 7.60305 11.2484 7.60305 11.897C7.60305 12.5403 7.72445 13.0226 7.9636 13.3304C8.19547 13.6292 8.48015 13.7748 8.83342 13.7748C9.197 13.7748 9.46468 13.6541 9.65285 13.4038C9.75968 13.2659 9.85073 13.0475 9.92478 12.7569L9.95634 12.6285H10.0941H11.313H11.5169L11.486 12.8238ZM17.9684 12.8238C17.8567 13.5215 17.569 14.0974 17.1137 14.5377C16.65 14.9833 16.0521 15.2094 15.3359 15.2094C14.4533 15.2094 13.748 14.9058 13.2381 14.3063C12.7368 13.7133 12.483 12.8972 12.483 11.8775C12.483 10.7761 12.7707 9.91206 13.3395 9.30664C13.8433 8.77164 14.4909 8.5 15.2673 8.5C16.2979 8.5 17.0652 8.86515 17.5502 9.58479C17.8136 9.98486 17.9574 10.3944 17.9799 10.801L17.9878 10.9803H17.8045H16.5863H16.4503L16.4169 10.8536C16.3459 10.5844 16.2561 10.3826 16.1504 10.2535C15.9659 10.0281 15.6934 9.91857 15.3171 9.91857C14.9425 9.91857 14.653 10.0766 14.4351 10.4027C14.2032 10.7465 14.0855 11.2484 14.0855 11.897C14.0855 12.5403 14.2081 13.0226 14.4472 13.3304C14.6791 13.6292 14.9632 13.7748 15.3158 13.7748C15.6794 13.7748 15.9477 13.6541 16.1353 13.4038C16.2427 13.2659 16.3344 13.0475 16.4078 12.7569L16.44 12.6285H16.5766H17.796H17.9999L17.9684 12.8238Z"
            })
        }))
    }
    ,
    [Wp.CHECKMARK]: e => {
        let t = Object.assign({}, (ze(e),
        e));
        return He("svg", r(r({
            width: "12",
            height: "8",
            viewBox: "0 0 12 8",
            fill: "none",
            xmlns: "http://www.w3.org/2000/svg"
        }, t), {}, {
            children: He("path", {
                fillRule: "evenodd",
                clipRule: "evenodd",
                d: "M4.66668 6.39041L10.1953 0.861816L11.1381 1.80463L5.13808 7.80463C4.87773 8.06498 4.45562 8.06498 4.19527 7.80463L0.861938 4.47129L1.80475 3.52848L4.66668 6.39041Z",
                fill: "white"
            })
        }))
    }
    ,
    [Wp.STEREOSCOPIC]: () => He("svg", {
        viewBox: "0 0 64 64",
        children: He("path", {
            d: "M55.3066 16H8.53325C6.79992 16 5.33325 17.52 5.33325 19.3867V47.28C5.33325 49.1467 6.79992 50.6667 8.61325 50.6667H21.3333C22.7733 50.6667 23.9999 49.8133 24.4266 48.56L28.1333 39.3067C28.7733 37.76 30.2666 36.6667 31.9999 36.6667C33.7333 36.6667 35.2266 37.76 35.8666 39.3067L39.5733 48.56C40.0799 49.8133 41.2266 50.6667 42.5333 50.6667H55.3066C57.1999 50.6667 58.6666 49.1467 58.6666 47.28V19.3867C58.6666 17.52 57.1999 16 55.3066 16ZM19.2533 38.88C15.9999 38.88 13.3333 36.1333 13.3333 32.7733C13.3333 29.3333 15.9999 26.6667 19.2533 26.6667C22.5066 26.6667 25.1466 29.3333 25.1466 32.7733C25.1466 36.1333 22.5066 38.88 19.2533 38.88ZM44.7466 38.88C41.4933 38.88 38.8533 36.1333 38.8533 32.7733C38.8533 29.4133 41.4933 26.6667 44.7466 26.6667C47.9999 26.6667 50.6666 29.4133 50.6666 32.7733C50.6666 36.1333 47.9999 38.88 44.7466 38.88Z"
        })
    }),
    [Wp.PERSON_FILLED]: e => {
        let t = Object.assign({}, (ze(e),
        e));
        return He("svg", r(r({
            width: "16",
            height: "16",
            viewBox: "0 0 16 16",
            xmlns: "http://www.w3.org/2000/svg"
        }, t), {}, {
            children: He("path", {
                fill: "white",
                fillRule: "evenodd",
                clipRule: "evenodd",
                d: "M7.99999 1.33398C6.15904 1.33398 4.66666 2.82637 4.66666 4.66732C4.66666 6.50827 6.15904 8.00065 7.99999 8.00065C9.84094 8.00065 11.3333 6.50827 11.3333 4.66732C11.3333 2.82637 9.84094 1.33398 7.99999 1.33398ZM2.66666 12.0007C2.66666 10.1597 4.15904 8.66732 5.99999 8.66732H9.99999C11.8409 8.66732 13.3333 10.1597 13.3333 12.0007V14.6673H2.66666V12.0007Z"
            })
        }))
    }
    ,
    [Wp.CHEVRON_DOWN]: e => {
        let t = Object.assign({}, (ze(e),
        e));
        return He("svg", r(r({
            width: "24",
            height: "24",
            viewBox: "0 0 24 24"
        }, t), {}, {
            children: He("path", {
                d: "M12 15.5a1 1 0 0 1-.67-.26l-5-4.5 1.34-1.48L12 13.15l4.33-3.9 1.34 1.49-5 4.5a1 1 0 0 1-.67.26z",
                fill: "#1a2e3b"
            })
        }))
    }
    ,
    [Wp.CHEVRON_RIGHT]: e => {
        let t = Object.assign({}, (ze(e),
        e));
        return He("svg", r(r({
            viewBox: "0 0 24 24"
        }, t), {}, {
            children: He("path", {
                d: "M9.71 17.71l-1.42-1.42 4.3-4.29-4.3-4.29 1.42-1.42 5 5a1 1 0 0 1 0 1.41z",
                fill: "#1a2e3b"
            })
        }))
    }
    ,
    [Wp.CLOCK]: e => {
        let t = Object.assign({}, (ze(e),
        e));
        return He("svg", r(r({
            viewBox: "0 0 20 20"
        }, t), {}, {
            children: He("path", {
                d: "M10 20C4.477 20 0 15.523 0 10S4.477 0 10 0s10 4.477 10 10-4.477 10-10 10zm0-1.5a8.5 8.5 0 1 0 0-17 8.5 8.5 0 0 0 0 17zM10.75 5v4.69l3.075 3.075a.75.75 0 1 1-1.06 1.06L9.25 10.311V5a.75.75 0 0 1 1.5 0z"
            })
        }))
    }
    ,
    [Wp.CLOCK_FILLED]: e => {
        let t = Object.assign({}, (ze(e),
        e));
        return He("svg", r(r({
            width: "20",
            height: "20",
            viewBox: "0 0 20 20",
            fill: "none",
            xmlns: "http://www.w3.org/2000/svg"
        }, t), {}, {
            children: He("path", {
                fillRule: "evenodd",
                clipRule: "evenodd",
                d: "M20 10C20 15.5228 15.5228 20 10 20C4.47715 20 0 15.5228 0 10C0 4.47715 4.47715 0 10 0C15.5228 0 20 4.47715 20 10ZM10 4C10.5523 4 11 4.44772 11 5V9.49995L14.6001 12.2C15.0419 12.5314 15.1314 13.1582 14.8001 13.6C14.4687 14.0418 13.8419 14.1314 13.4001 13.8L9.41174 10.8088C9.38636 10.7903 9.36189 10.7706 9.3384 10.7499C9.24863 10.6708 9.17612 10.5786 9.12159 10.4783C9.04406 10.3362 9 10.1733 9 10V9.99923V5C9 4.44772 9.44772 4 10 4Z"
            })
        }))
    }
    ,
    [Wp.COLLECTIONS]: e => {
        let t = Object.assign({}, (ze(e),
        e));
        return He("svg", r(r({
            viewBox: "0 0 20 20"
        }, t), {}, {
            children: He("path", {
                d: "M20 10a1 1 0 0 0-.52-.88L17.44 8l2-1.13A1 1 0 0 0 20 6a1 1 0 0 0-.52-.87l-8-4.45a3 3 0 0 0-2.9 0l-8 4.45A1 1 0 0 0 0 6a1 1 0 0 0 .51.88L2.56 8l-2 1.13a1 1 0 0 0 0 1.75l2 1.13-2 1.12a1 1 0 0 0 0 1.75l8 4.46a3 3 0 0 0 2.92 0l8-4.46a1 1 0 0 0 0-1.75l-2-1.12 2-1.13A1 1 0 0 0 20 10zM9.52 2.41a1 1 0 0 1 1 0L16.94 6l-6.45 3.57a1 1 0 0 1-1 0L3.06 6zm-1 8.91a3 3 0 0 0 2.92 0l3.92-2.18 1.56.86-6.45 3.59a1.06 1.06 0 0 1-1 0L3.06 10l1.56-.86zM16.94 14l-6.45 3.59a1.06 1.06 0 0 1-1 0L3.06 14l1.54-.86 3.94 2.19a3 3 0 0 0 2.92 0l3.94-2.18z",
                fill: "#1a2e3b"
            })
        }))
    }
    ,
    [Wp.DISMISS_X]: e => {
        let t = Object.assign({}, (ze(e),
        e));
        return He("svg", r(r({
            viewBox: "0 0 20 20"
        }, t), {}, {
            children: He("path", {
                d: "M11.06 10l4.597-4.596a.749.749 0 1 0-1.061-1.06L10 8.938 5.404 4.343a.749.749 0 1 0-1.06 1.061L8.938 10l-4.596 4.596a.749.749 0 1 0 1.061 1.06L10 11.062l4.596 4.596a.749.749 0 1 0 1.06-1.061L11.062 10z",
                fill: "#1A2E3B",
                fillRule: "evenodd"
            })
        }))
    }
    ,
    [Wp.HEART]: e => {
        let t = Object.assign({}, (ze(e),
        e));
        return He("svg", r(r({
            viewBox: "0 0 20 20"
        }, t), {}, {
            children: He("path", {
                d: "M10 18a1 1 0 0 1-.81-.42 15.8 15.8 0 0 0-4.35-3.71C2.46 12.3 0 10.68 0 7.5a5.38 5.38 0 0 1 1.61-3.92A6 6 0 0 1 6 2a5.54 5.54 0 0 1 4.05 1.88A5.74 5.74 0 0 1 14 2c2.9 0 6 2.21 6 5.5s-2.46 4.8-4.84 6.37a15.8 15.8 0 0 0-4.35 3.71A1 1 0 0 1 10 18zM5.78 4A4 4 0 0 0 3 5a3.37 3.37 0 0 0-1 2.5c0 2 1.5 3.09 3.94 4.7A20.94 20.94 0 0 1 10 15.42a20.94 20.94 0 0 1 4.06-3.22C16.5 10.59 18 9.5 18 7.5 18 5.22 15.68 4 14 4c-1.44 0-2.78 1.49-3.17 2.06a1 1 0 0 1-.92.44 1 1 0 0 1-.82-.58A3.65 3.65 0 0 0 6 4z",
                fill: "#1a2e3b"
            })
        }))
    }
    ,
    [Wp.HEART_FILLED]: e => {
        let t = Object.assign({}, (ze(e),
        e));
        return He("svg", r(r({
            viewBox: "0 0 20 20"
        }, t), {}, {
            children: He("path", {
                d: "M10 18a1.23 1.23 0 0 1-.8-.4 14.25 14.25 0 0 0-4.4-3.7C2.5 12.3 0 10.7 0 7.5a5.52 5.52 0 0 1 1.6-3.9A5.73 5.73 0 0 1 6 2a5.25 5.25 0 0 1 4 1.9A5.85 5.85 0 0 1 14 2c2.9 0 6 2.2 6 5.5s-2.5 4.8-4.8 6.4a15.51 15.51 0 0 0-4.4 3.7 1.23 1.23 0 0 1-.8.4z",
                fill: "#1a2e3b"
            })
        }))
    }
    ,
    [Wp.HEART_WIDER_FILLED]: e => {
        let t = Object.assign({}, (ze(e),
        e));
        return He("svg", r(r({
            viewBox: "0 0 110 81"
        }, t), {}, {
            children: He("path", {
                d: "M82.496 1c-14.698 0-25.969 11.785-27.496 13.457-1.526-1.672-12.798-13.457-27.494-13.457-16.299 0-27.506 15.037-27.506 27.885 0 12.795 12.562 22.558 22.245 27.592 9.186 4.771 30.601 18.349 32.755 24.523 2.154-6.174 23.57-19.752 32.755-24.523 9.684-5.034 22.245-14.797 22.245-27.592 0-12.848-11.206-27.885-27.504-27.885z",
                fill: "#1a2e3b"
            })
        }))
    }
    ,
    [Wp.HEART_WIDER_BROKEN_FILLED]: e => {
        let t = Object.assign({}, (ze(e),
        e));
        return He("svg", r(r({
            viewBox: "0 0 110 81"
        }, t), {}, {
            children: He("path", {
                d: "M82.496 1c-14.594 0-23.198 10.043-25.948 14.48l-6.77 10.727 13.661 8.543-13.661 12.535 5.695 15.348-9.686-15.348 11.389-11.975-11.969-7.402s4.22-14.27 4.621-15.521c.782-2.438.782-2.438-.813-3.289-5.516-2.944-12.608-8.098-21.509-8.098-16.299 0-27.506 15.037-27.506 27.885 0 12.795 12.562 22.558 22.245 27.592 9.186 4.771 30.601 18.349 32.755 24.523 2.154-6.174 23.57-19.752 32.753-24.523 9.684-5.034 22.247-14.797 22.247-27.592 0-12.848-11.208-27.885-27.504-27.885z",
                fill: "#1a2e3b"
            })
        }))
    }
    ,
    [Wp.ONDEMAND]: e => {
        let t = Object.assign({}, (ze(e),
        e));
        return He("svg", r(r({
            viewBox: "0 0 20 20"
        }, t), {}, {
            children: He("path", {
                d: "M17.44 3.83L11.6.4a3.33 3.33 0 0 0-3.14 0l-5.9 3.43A3.41 3.41 0 0 0 1 6.57v6.86a3.41 3.41 0 0 0 1.56 2.74l5.87 3.43A3.08 3.08 0 0 0 10 20a3.18 3.18 0 0 0 1.57-.39l5.87-3.44A3.41 3.41 0 0 0 19 13.43V6.57a3.41 3.41 0 0 0-1.56-2.74zm-8-1.71A1.13 1.13 0 0 1 10 2a1.19 1.19 0 0 1 .56.12l5.84 3.43a1.47 1.47 0 0 1 .57 1v2.71a1 1 0 0 0-.38-.26L8.08 4.13 8 4.11V3zM8 6.4l6.3 3.6L8 13.66zm-5 7V6.57a1.43 1.43 0 0 1 .57-1L6 4.14v10.68l-.9.52-1.53-.9A1.43 1.43 0 0 1 3 13.43zm13.43 1l-5.87 3.44a1.37 1.37 0 0 1-1.12 0L7.08 16.5l9.22-5.32.7.4v1.85a1.43 1.43 0 0 1-.57 1.01z",
                fill: "#1a2e3b"
            })
        }))
    }
    ,
    [Wp.PAPER_PLANE]: e => {
        let t = Object.assign({}, (ze(e),
        e));
        return He("svg", r(r({
            viewBox: "0 0 18.1 20.95"
        }, t), {}, {
            children: He("path", {
                d: "M18.11 0L-.01 12.07l8 4v4.88l2.26-3.75 6.65 3.32zm-3 17.37l-3.93-2 1.81-6.42-5 4.91-4-2.03 11.9-7.93z",
                fill: "#1a2e3b"
            })
        }))
    }
    ,
    [Wp.POP_OUT]: e => {
        let t = Object.assign({}, (ze(e),
        e));
        return He("svg", r(r({
            viewBox: "0 0 20 20"
        }, t), {}, {
            children: [He("path", {
                d: "M16 17a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h5V2H3a3 3 0 0 0-3 3v12a3 3 0 0 0 3 3h12a3 3 0 0 0 3-3v-5h-2z",
                fill: "#1a2e3b"
            }), He("path", {
                d: "M19 0h-7v2h4.59l-8 8L10 11.41l8-8V8h2V1a1 1 0 0 0-1-1z",
                fill: "#1a2e3b"
            })]
        }))
    }
    ,
    [Wp.VOLUME_OFF_FILLED]: e => {
        let t = Object.assign({}, (ze(e),
        e));
        return He("svg", r(r({
            viewBox: "0 0 24 24"
        }, t), {}, {
            children: He("path", {
                fillRule: "evenodd",
                clipRule: "evenodd",
                d: "M14 2.20001C15.1263 2.42863 16.1838 2.84654 17.1379 3.41908L15.5513 4.82943C15.0606 4.58595 14.5414 4.39136 14 4.25201V2.20001ZM21.1249 7.90287L19.5378 9.31361C19.8371 10.1532 20 11.0576 20 12C20 15.7277 17.4505 18.8599 14 19.7479V21.7999C18.5645 20.8734 22 16.8379 22 12C22 10.5401 21.6872 9.15325 21.1249 7.90287ZM12 4.00396V7.98614L3.17811 15.8278C2.48346 15.5143 2 14.8156 2 14.004V10.004C2 8.89939 2.89543 8.00396 4 8.00396H6.58579L10.2929 3.29685C10.9229 2.66689 12 3.11305 12 4.00396ZM12 10.662L5.99037 16.004L2.33565 19.2526C1.92286 19.6195 1.88568 20.2516 2.2526 20.6644C2.61952 21.0772 3.25159 21.1143 3.66437 20.7474L21.6644 4.74742C22.0772 4.3805 22.1143 3.74843 21.7474 3.33565C21.3805 2.92286 20.7484 2.88568 20.3356 3.2526L12 10.662ZM10.2929 20.7111L8.81985 18.8407L12 16.0139V20.004C12 20.8949 10.9229 21.341 10.2929 20.7111ZM14 15.4648C15.0633 14.8498 15.8172 13.7593 15.971 12.4841L17.8778 10.7892C17.9579 11.1803 18 11.5852 18 12C18 14.6124 16.3304 16.8349 14 17.6586V15.4648Z"
            })
        }))
    }
    ,
    [Wp.VOLUME_ON_FILLED]: e => {
        let t = Object.assign({}, (ze(e),
        e));
        return He("svg", r(r({
            viewBox: "0 0 24 24"
        }, t), {}, {
            children: He("path", {
                fillRule: "evenodd",
                clipRule: "evenodd",
                d: "M20 12C20 15.7277 17.4505 18.8599 14 19.7479V21.7999C18.5645 20.8734 22 16.8379 22 12C22 7.16206 18.5645 3.12655 14 2.20001V4.25201C17.4505 5.1401 20 8.2723 20 12ZM18 12C18 9.38754 16.3304 7.16506 14 6.34139V8.53511C15.1956 9.22672 16 10.5194 16 12C16 13.4805 15.1956 14.7732 14 15.4648V17.6586C16.3304 16.8349 18 14.6124 18 12ZM6.58579 8.00396H4C2.89543 8.00396 2 8.89939 2 10.004V14.004C2 15.1085 2.89543 16.004 4 16.004H6.58579L10.2929 20.7111C10.9229 21.341 12 20.8949 12 20.004V4.00396C12 3.11305 10.9229 2.66689 10.2929 3.29685L6.58579 8.00396Z"
            })
        }))
    }
    ,
    [Wp.FAST_FORWARD]: e => {
        let t = Object.assign({}, (ze(e),
        e));
        return He("svg", r(r({
            viewBox: "0 0 64 64"
        }, t), {}, {
            children: He("path", {
                fillRule: "evenodd",
                clipRule: "evenodd",
                d: "M12.4506 12.0055L32.4643 30.0179C33.6413 31.0772 33.6413 32.9228 32.4643 33.9821L12.4506 51.9945C10.7345 53.5389 8 52.3211 8 50.0124V13.9876C8 11.6789 10.7345 10.4611 12.4506 12.0055ZM39.1172 12.0055L59.131 30.0179C60.308 31.0772 60.308 32.9228 59.131 33.9821L39.1172 51.9945C37.4012 53.5389 34.6667 52.3211 34.6667 50.0124V13.9876C34.6667 11.6789 37.4012 10.4611 39.1172 12.0055Z"
            })
        }))
    }
    ,
    [Wp.INFO_CIRCLE]: e => {
        let t = Object.assign({}, (ze(e),
        e));
        return He("svg", r(r({
            width: "12",
            height: "12",
            viewBox: "0 0 12 12",
            fill: "none",
            xmlns: "http://www.w3.org/2000/svg"
        }, t), {}, {
            children: He("path", {
                fillRule: "evenodd",
                clipRule: "evenodd",
                d: "M10.6667 6C10.6667 8.57733 8.57733 10.6667 6 10.6667C3.42267 10.6667 1.33333 8.57733 1.33333 6C1.33333 3.42267 3.42267 1.33333 6 1.33333C8.57733 1.33333 10.6667 3.42267 10.6667 6ZM12 6C12 9.31371 9.31371 12 6 12C2.68629 12 0 9.31371 0 6C0 2.68629 2.68629 0 6 0C9.31371 0 12 2.68629 12 6ZM6 4.66667C6.36819 4.66667 6.66667 4.36819 6.66667 4C6.66667 3.63181 6.36819 3.33333 6 3.33333C5.63181 3.33333 5.33333 3.63181 5.33333 4C5.33333 4.36819 5.63181 4.66667 6 4.66667ZM6 5.33333C6.36819 5.33333 6.66667 5.54653 6.66667 5.80952V8.19048C6.66667 8.45347 6.36819 8.66667 6 8.66667C5.63181 8.66667 5.33333 8.45347 5.33333 8.19048V5.80952C5.33333 5.54653 5.63181 5.33333 6 5.33333Z",
                fill: "white"
            })
        }))
    }
    ,
    [Wp.TRANSCRIPT_ON]: e => {
        let t = Object.assign({}, (ze(e),
        e));
        return He("svg", r(r({
            viewBox: "0 0 24 24"
        }, t), {}, {
            children: He("path", {
                fillRule: "evenodd",
                clipRule: "evenodd",
                d: "M4.5 3C3.39543 3 2.5 3.89543 2.5 5V19C2.5 20.1046 3.39543 21 4.5 21H14.7547C14.0868 20.7085 13.461 20.2895 12.9142 19.7426C10.5711 17.3995 10.5711 13.6005 12.9142 11.2574C14.4297 9.74185 16.5543 9.20655 18.5 9.65145V5C18.5 3.89543 17.6046 3 16.5 3H4.5ZM18.5 11.7313C17.0907 11.2301 15.4565 11.5435 14.3284 12.6716C14.1332 12.8668 13.9623 13.0773 13.8159 13.2991C12.7907 14.8517 12.9616 16.9616 14.3284 18.3284C15.4515 19.4515 17.0762 19.7671 18.4812 19.2754C18.725 19.19 18.9622 19.0804 19.1891 18.9464L21.3995 21.1569C21.79 21.5474 22.4232 21.5474 22.8137 21.1569C23.2042 20.7663 23.2042 20.1332 22.8137 19.7426L20.6033 17.5322C21.5092 15.9983 21.3032 13.9895 19.9853 12.6716C19.5512 12.2375 19.0423 11.9241 18.5 11.7313ZM7.5 7C6.94772 7 6.5 7.44772 6.5 8C6.5 8.55228 6.94772 9 7.5 9H12.5C13.0523 9 13.5 8.55228 13.5 8C13.5 7.44772 13.0523 7 12.5 7H7.5ZM7.5 11C6.94772 11 6.5 11.4477 6.5 12C6.5 12.5523 6.94772 13 7.5 13H9.5C10.0523 13 10.5 12.5523 10.5 12C10.5 11.4477 10.0523 11 9.5 11H7.5ZM6.5 16C6.5 15.4477 6.94772 15 7.5 15H8.5C9.05228 15 9.5 15.4477 9.5 16C9.5 16.5523 9.05228 17 8.5 17H7.5C6.94772 17 6.5 16.5523 6.5 16Z"
            })
        }))
    }
    ,
    [Wp.TRANSCRIPT_OFF]: e => {
        let t = Object.assign({}, (ze(e),
        e));
        return He("svg", r(r({
            viewBox: "0 0 24 24"
        }, t), {}, {
            children: He("path", {
                fillRule: "evenodd",
                clipRule: "evenodd",
                d: "M4.5 5H16.5V9.53585C17.1669 9.46283 17.8436 9.50136 18.5 9.65145V5C18.5 3.89543 17.6046 3 16.5 3H4.5C3.39543 3 2.5 3.89543 2.5 5V19C2.5 20.1046 3.39543 21 4.5 21H14.7547C14.0868 20.7085 13.461 20.2895 12.9142 19.7426C12.6802 19.5086 12.4696 19.2601 12.2823 19H4.5V5ZM15.2182 19C16.2222 19.5567 17.415 19.6485 18.4812 19.2754C18.725 19.19 18.9622 19.0804 19.1891 18.9464L21.3995 21.1569C21.79 21.5474 22.4232 21.5474 22.8137 21.1569C23.2042 20.7663 23.2042 20.1332 22.8137 19.7426L20.6033 17.5322C21.5092 15.9983 21.3032 13.9895 19.9853 12.6716C19.5512 12.2375 19.0423 11.9241 18.5 11.7313C17.857 11.5026 17.1672 11.4435 16.5 11.554C15.7048 11.6857 14.9418 12.0582 14.3284 12.6716C12.7663 14.2337 12.7663 16.7663 14.3284 18.3284C14.5992 18.5992 14.8992 18.8231 15.2182 19ZM6.5 8C6.5 7.44772 6.94772 7 7.5 7H12.5C13.0523 7 13.5 7.44772 13.5 8C13.5 8.55228 13.0523 9 12.5 9H7.5C6.94772 9 6.5 8.55228 6.5 8ZM6.5 12C6.5 11.4477 6.94772 11 7.5 11H10.5C11.0523 11 11.5 11.4477 11.5 12C11.5 12.5523 11.0523 13 10.5 13H7.5C6.94772 13 6.5 12.5523 6.5 12ZM7.5 15C6.94772 15 6.5 15.4477 6.5 16C6.5 16.5523 6.94772 17 7.5 17H8.5C9.05228 17 9.5 16.5523 9.5 16C9.5 15.4477 9.05228 15 8.5 15H7.5Z"
            })
        }))
    }
    ,
    [Wp.SEARCH]: e => {
        let t = Object.assign({}, (ze(e),
        e));
        return He("svg", r(r({
            width: "24",
            height: "24",
            viewBox: "0 0 24 24",
            fill: "none",
            xmlns: "http://www.w3.org/2000/svg"
        }, t), {}, {
            children: He("path", {
                className: ea.FILL,
                d: "M11 4C7.13401 4 4 7.13401 4 11C4 14.866 7.13401 18 11 18C12.5725 18 14.0238 17.4815 15.1925 16.6062L18.298 19.7076C18.6888 20.0978 19.3219 20.0974 19.7122 19.7066C20.1025 19.3159 20.1021 18.6827 19.7113 18.2924L16.6066 15.1919C17.4817 14.0233 18 12.5722 18 11C18 7.13401 14.866 4 11 4ZM6 11C6 8.23858 8.23858 6 11 6C13.7614 6 16 8.23858 16 11C16 13.7614 13.7614 16 11 16C8.23858 16 6 13.7614 6 11Z"
            })
        }))
    }
    ,
    [Wp.CHEVRON_UP]: e => {
        let t = Object.assign({}, (ze(e),
        e));
        return He("svg", r(r({
            width: "24",
            height: "24",
            viewBox: "0 0 24 24"
        }, t), {}, {
            children: He("path", {
                d: "M12 11.3454L16.331 15.2433L17.6689 13.7567L12.6689 9.25671C12.2886 8.91443 11.7113 8.91443 11.331 9.25671L6.33102 13.7567L7.66895 15.2433L12 11.3454Z",
                fill: "#1a2e3b"
            })
        }))
    }
    ,
    [Wp.CLOSE_CIRCLE]: e => {
        let t = Object.assign({}, (ze(e),
        e));
        return He("svg", r(r({
            width: "24",
            height: "24",
            viewBox: "0 0 24 24"
        }, t), {}, {
            children: He("path", {
                clipRule: "evenodd",
                d: "M12 20C16.4183 20 20 16.4183 20 12C20 7.58172 16.4183 4 12 4C7.58172 4 4 7.58172 4 12C4 16.4183 7.58172 20 12 20ZM14.7071 9.26251C14.3571 8.9125 13.7896 8.9125 13.4396 9.26251L12 10.7023L10.5604 9.26252C10.2104 8.9125 9.64292 8.9125 9.29293 9.26252L9.26302 9.29244C8.91306 9.64243 8.91306 10.2099 9.26302 10.5599L10.7027 11.9997L9.26247 13.4401C8.91251 13.7901 8.91251 14.3576 9.26247 14.7076L9.29239 14.7375C9.64237 15.0875 10.2098 15.0875 10.5598 14.7375L12 13.2971L13.4402 14.7375C13.7902 15.0875 14.3576 15.0875 14.7076 14.7375L14.7375 14.7076C15.0875 14.3576 15.0875 13.7901 14.7375 13.4401L13.2973 11.9997L14.737 10.5599C15.0869 10.2099 15.0869 9.64243 14.737 9.29244L14.7071 9.26251Z",
                fill: "#fff",
                fillRule: "evenodd"
            })
        }))
    }
    ,
    [Wp.SPINNER]: e => {
        let t = Object.assign({}, (ze(e),
        e));
        return He("svg", r(r({
            viewBox: "0 0 48 48",
            xmlns: "http://www.w3.org/2000/svg",
            fill: "none",
            "data-spinner": !0
        }, t), {}, {
            children: [He("circle", {
                "data-spinner-trace": !0,
                cx: "24",
                cy: "24",
                r: "22",
                stroke: "white"
            }), He("circle", {
                "data-spinner-circle": !0,
                cx: "24",
                cy: "24",
                r: "22",
                stroke: "white"
            })]
        }))
    }
    ,
    [Wp.SLIDERS]: e => {
        let t = Object.assign({}, (ze(e),
        e));
        return He("svg", r(r({
            width: "24",
            height: "24",
            viewBox: "0 0 24 24",
            fill: "none",
            xmlns: "http://www.w3.org/2000/svg"
        }, t), {}, {
            children: He("path", {
                fillRule: "evenodd",
                clipRule: "evenodd",
                d: "M17 7C16.4477 7 16 6.55228 16 6C16 5.44772 16.4477 5 17 5C17.5523 5 18 5.44772 18 6C18 6.55228 17.5523 7 17 7ZM19.8293 5C19.4175 3.83481 18.3062 3 17 3C15.6938 3 14.5825 3.83481 14.1707 5H3C2.44772 5 2 5.44772 2 6C2 6.55228 2.44772 7 3 7H14.1707C14.5825 8.16519 15.6938 9 17 9C18.3062 9 19.4175 8.16519 19.8293 7H21C21.5523 7 22 6.55228 22 6C22 5.44772 21.5523 5 21 5H19.8293ZM3 11C2.44772 11 2 11.4477 2 12C2 12.5523 2.44772 13 3 13H4.17071C4.58254 14.1652 5.69378 15 7 15C8.30622 15 9.41746 14.1652 9.82929 13H21C21.5523 13 22 12.5523 22 12C22 11.4477 21.5523 11 21 11H9.82929C9.41746 9.83481 8.30622 9 7 9C5.69378 9 4.58254 9.83481 4.17071 11H3ZM7 11C7.55228 11 8 11.4477 8 12C8 12.5523 7.55228 13 7 13C6.44772 13 6 12.5523 6 12C6 11.4477 6.44772 11 7 11ZM3 17C2.44772 17 2 17.4477 2 18C2 18.5523 2.44772 19 3 19H14.1707C14.5825 20.1652 15.6938 21 17 21C18.3062 21 19.4175 20.1652 19.8293 19H21C21.5523 19 22 18.5523 22 18C22 17.4477 21.5523 17 21 17H19.8293C19.4175 15.8348 18.3062 15 17 15C15.6938 15 14.5825 15.8348 14.1707 17H3ZM18 18C18 17.4477 17.5523 17 17 17C16.4477 17 16 17.4477 16 18C16 18.5523 16.4477 19 17 19C17.5523 19 18 18.5523 18 18Z"
            })
        }))
    }
    ,
    [Wp.SWITCH_CIRCLE]: e => {
        let t = Object.assign({}, (ze(e),
        e));
        return He("svg", r(r({
            width: "12",
            height: "12",
            viewBox: "0 0 12 12",
            xmlns: "http://www.w3.org/2000/svg",
            fill: "none",
            "data-toggle-container": !0
        }, t), {}, {
            children: He("path", {
                fillRule: "evenodd",
                clipRule: "evenodd",
                d: "M6 12C9.31371 12 12 9.31371 12 6C12 2.68629 9.31371 0 6 0C2.68629 0 0 2.68629 0 6C0 9.31371 2.68629 12 6 12Z",
                fill: "white"
            })
        }))
    }
    ,
    [Wp.SWITCH_CONTAINER]: e => {
        let t = Object.assign({}, (ze(e),
        e));
        return He("svg", r(r({
            width: "32",
            height: "16",
            viewBox: "0 0 32 16",
            xmlns: "http://www.w3.org/2000/svg",
            fill: "none",
            "data-toggle-container": !0
        }, t), {}, {
            children: He("rect", {
                width: "32",
                height: "16",
                rx: "8",
                fill: "#2F8363"
            })
        }))
    }
    ,
    [Wp.WARN_CIRCLE]: e => {
        let t = Object.assign({}, (ze(e),
        e));
        return He("svg", r(r({
            width: "24",
            height: "24",
            viewBox: "0 0 24 24",
            fill: "none",
            xmlns: "http://www.w3.org/2000/svg"
        }, t), {}, {
            children: He("path", {
                fillRule: "evenodd",
                clipRule: "evenodd",
                d: "M12 20C16.4183 20 20 16.4183 20 12C20 7.58172 16.4183 4 12 4C7.58172 4 4 7.58172 4 12C4 16.4183 7.58172 20 12 20ZM22 12C22 17.5228 17.5228 22 12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12ZM12 14C11.4477 14 11 13.5523 11 13V8C11 7.44772 11.4477 7 12 7C12.5523 7 13 7.44772 13 8V13C13 13.5523 12.5523 14 12 14ZM11 16C11 15.4477 11.4477 15 12 15C12.5523 15 13 15.4477 13 16C13 16.5523 12.5523 17 12 17C11.4477 17 11 16.5523 11 16Z",
                fill: "white"
            })
        }))
    }
    ,
    [Wp.THUMBS_UP]: e => {
        let t = Object.assign({}, (ze(e),
        e));
        return He("svg", r(r({
            width: "24",
            height: "24",
            viewBox: "0 0 24 24",
            fill: "none",
            xmlns: "http://www.w3.org/2000/svg"
        }, t), {}, {
            children: He("path", {
                fillRule: "evenodd",
                clipRule: "evenodd",
                d: "M16.0514 9H19.0738C20.0444 9 20.8299 9.35394 21.3493 9.99618C21.8401 10.6031 22 11.3518 22 12V15C22 16.9967 21.2949 18.6828 20.5308 19.8635C20.1484 20.4545 19.7394 20.9376 19.3716 21.2847C19.1892 21.4569 19.0014 21.6105 18.8178 21.7283C18.7263 21.787 18.6199 21.8471 18.5035 21.8953C18.3992 21.9384 18.2213 22 18.0043 22H12C10.837 22 9.83327 21.7103 9.12861 21.4285C8.99855 21.3765 8.87772 21.3243 8.76692 21.2737C8.25906 21.7332 7.59078 22 6.88197 22H4C2.89543 22 2 21.1046 2 20V11C2 9.89643 2.89367 9 3.99924 9H7.90182C8.9732 8.60827 9.61763 8.20384 10.1078 7.63449C10.6376 7.01903 11.0675 6.11901 11.5331 4.57534L11.5413 4.53968C11.6279 4.16374 11.7631 3.57633 12.062 3.09009C12.2335 2.81089 12.4762 2.53151 12.8223 2.32587C13.1723 2.11782 13.5711 2.01926 14 2.01926C14.8534 2.01926 15.466 2.41723 15.8386 2.78144C16.0237 2.9623 16.1588 3.14255 16.2496 3.28199C16.2954 3.35222 16.3322 3.41568 16.3605 3.4686C16.3951 3.5336 16.4261 3.60015 16.4492 3.67019C16.5013 3.82791 16.5197 4.0011 16.5373 4.167L16.5425 4.21554C16.5696 4.46535 16.5931 4.81409 16.583 5.23366C16.5627 6.07019 16.4078 7.208 15.8625 8.40636C15.7274 8.70327 15.7031 8.87123 15.7005 8.94441C15.741 8.96116 15.8033 8.97895 15.8838 8.99016C15.9396 8.99795 15.9952 9 16.0514 9ZM13.4759 5.05072L13.4741 5.05871C13.4693 5.07933 13.4638 5.09979 13.4577 5.12006C12.9658 6.75821 12.4366 7.99485 11.6235 8.93936C10.9182 9.75858 10.0581 10.2914 9 10.7202V19.2174C9.08899 19.2196 9.17122 19.2384 9.24448 19.2784C9.38703 19.3561 9.60104 19.4634 9.87139 19.5715C10.4167 19.7897 11.163 20 12 20H17.8014C17.8514 19.9621 17.9179 19.9067 17.9987 19.8304C18.2399 19.6027 18.5483 19.2459 18.8517 18.777C19.4594 17.8379 20 16.5239 20 15V12C20 11.6482 19.9099 11.3969 19.7942 11.2538C19.707 11.1461 19.5294 11 19.0738 11H16.0654C16.0365 11.0006 15.9909 11.0009 15.9325 10.999C15.8501 10.9964 15.7377 10.9891 15.6076 10.971C15.3617 10.9367 14.9841 10.8544 14.6237 10.6345C14.2372 10.3985 13.8666 9.99723 13.7424 9.38864C13.6261 8.81811 13.7562 8.20634 14.0421 7.57802C14.4491 6.68359 14.568 5.82532 14.5835 5.18521C14.5913 4.86647 14.5732 4.60676 14.5541 4.43084C14.55 4.39233 14.5458 4.35787 14.5418 4.32773C14.5154 4.29227 14.4815 4.25162 14.4407 4.21169C14.323 4.09673 14.1856 4.01926 14 4.01926C13.8867 4.01926 13.8489 4.04221 13.8443 4.04499C13.8371 4.04925 13.8089 4.06724 13.7659 4.13728C13.7194 4.21297 13.6697 4.32623 13.6182 4.49311C13.5668 4.65929 13.5255 4.83727 13.4759 5.05072ZM7 19.9889V11H4V20H6.88197C6.91933 20 6.95876 19.9961 7 19.9889Z",
                fill: "white"
            })
        }))
    }
    ,
    [Wp.THUMBS_DOWN]: e => {
        let t = Object.assign({}, (ze(e),
        e));
        return He("svg", r(r({
            width: "24",
            height: "24",
            viewBox: "0 0 24 24",
            fill: "none",
            xmlns: "http://www.w3.org/2000/svg"
        }, t), {}, {
            children: He("path", {
                fillRule: "evenodd",
                clipRule: "evenodd",
                d: "M7.94864 15.0193H4.9262C3.95557 15.0193 3.17013 14.6653 2.65073 14.0231C2.15987 13.4161 2 12.6675 2 12.0193V9.01926C2 7.02253 2.70509 5.33649 3.46916 4.15574C3.85161 3.56472 4.26059 3.08171 4.62837 2.73451C4.81075 2.56233 4.99859 2.40877 5.18217 2.291C5.27374 2.23225 5.38005 2.17217 5.49649 2.12398C5.60076 2.08082 5.77867 2.01926 5.99567 2.01926L12 2.01926C13.163 2.01926 14.1667 2.30892 14.8714 2.59078C15.0015 2.64281 15.1223 2.69495 15.2331 2.74553C15.7409 2.28605 16.4092 2.01926 17.118 2.01926H20C21.1046 2.01926 22 2.91469 22 4.01926L22 13.0193C22 14.1228 21.1063 15.0193 20.0008 15.0193H16.0982C15.0268 15.411 14.3824 15.8154 13.8922 16.3848C13.3624 17.0002 12.9325 17.9003 12.4669 19.4439L12.4587 19.4796C12.3721 19.8555 12.2369 20.4429 11.938 20.9292C11.7665 21.2084 11.5238 21.4878 11.1777 21.6934C10.8277 21.9014 10.4289 22 10 22C9.14656 22 8.53398 21.602 8.16136 21.2378C7.97632 21.057 7.84124 20.8767 7.7504 20.7373C7.70464 20.667 7.66777 20.6036 7.63954 20.5507C7.60486 20.4857 7.57388 20.4191 7.55075 20.3491C7.49868 20.1913 7.48029 20.0182 7.46266 19.8523L7.45748 19.8037C7.43043 19.5539 7.40687 19.2052 7.41704 18.7856C7.43731 17.9491 7.59222 16.8113 8.13751 15.6129C8.27262 15.316 8.29694 15.148 8.29953 15.0748C8.25898 15.0581 8.19666 15.0403 8.11624 15.0291C8.06037 15.0213 8.00485 15.0193 7.94864 15.0193ZM10.5241 18.9685L10.5259 18.9606C10.5307 18.9399 10.5362 18.9195 10.5423 18.8992C11.0342 17.2611 11.5634 16.0244 12.3765 15.0799C13.0818 14.2607 13.9419 13.7279 15 13.2991L15 4.80189C14.911 4.79964 14.8288 4.78086 14.7555 4.7409C14.613 4.66315 14.399 4.55587 14.1286 4.44773C13.5833 4.2296 12.837 4.01926 12 4.01926L6.1986 4.01926C6.14859 4.05717 6.08207 4.11258 6.00131 4.18882C5.76012 4.41652 5.4517 4.77339 5.14827 5.24229C4.54059 6.18137 4 7.49534 4 9.01926V12.0193C4 12.371 4.09013 12.6224 4.20582 12.7654C4.29297 12.8732 4.47062 13.0193 4.9262 13.0193H7.93463C7.96345 13.0186 8.00911 13.0183 8.06745 13.0202C8.14991 13.0229 8.26226 13.0301 8.39236 13.0483C8.63827 13.0825 9.01586 13.1648 9.37627 13.3848C9.76282 13.6207 10.1334 14.022 10.2576 14.6306C10.3739 15.2012 10.2438 15.8129 9.95791 16.4412C9.55092 17.3357 9.43197 18.1939 9.41645 18.834C9.40873 19.1528 9.4268 19.4125 9.44585 19.5884C9.45002 19.6269 9.45424 19.6614 9.45823 19.6915C9.48457 19.727 9.5185 19.7676 9.55935 19.8076C9.67696 19.9225 9.81438 20 10 20C10.1133 20 10.1511 19.9771 10.1557 19.9743C10.1629 19.97 10.1911 19.952 10.2341 19.882C10.2806 19.8063 10.3303 19.693 10.3818 19.5262C10.4332 19.36 10.4745 19.182 10.5241 18.9685ZM17 4.03039V13.0193H20L20 4.01926H17.118C17.0807 4.01926 17.0412 4.02315 17 4.03039Z",
                fill: "white"
            })
        }))
    }
    ,
    [Wp.THUMBS_UP_FILLED]: e => {
        let t = Object.assign({}, (ze(e),
        e));
        return He("svg", r(r({
            width: "24",
            height: "24",
            viewBox: "0 0 24 24",
            fill: "none",
            xmlns: "http://www.w3.org/2000/svg"
        }, t), {}, {
            children: He("path", {
                fillRule: "evenodd",
                clipRule: "evenodd",
                d: "M16.0514 9H19.0738C20.0444 9 20.8299 9.35394 21.3493 9.99618C21.8401 10.6031 22 11.3518 22 12V15C22 16.9967 21.2949 18.6828 20.5308 19.8635C20.1484 20.4545 19.7394 20.9376 19.3716 21.2847C19.1892 21.4569 19.0014 21.6105 18.8178 21.7283C18.7263 21.787 18.6199 21.8471 18.5035 21.8953C18.3992 21.9384 18.2213 22 18.0043 22H12C10.837 22 9.83327 21.7103 9.12861 21.4285C9.08468 21.4109 9.0418 21.3933 9 21.3758V8.51408C9.46407 8.25834 9.8137 7.9761 10.1078 7.63449C10.6376 7.01903 11.0675 6.11901 11.5331 4.57534L11.5413 4.53968C11.6279 4.16374 11.7631 3.57633 12.062 3.09009C12.2335 2.81089 12.4762 2.53151 12.8223 2.32587C13.1723 2.11782 13.5711 2.01926 14 2.01926C14.8534 2.01926 15.466 2.41723 15.8386 2.78144C16.0237 2.9623 16.1588 3.14255 16.2496 3.28199C16.2954 3.35222 16.3322 3.41568 16.3605 3.4686C16.3951 3.5336 16.4261 3.60015 16.4492 3.67019C16.5013 3.82791 16.5197 4.0011 16.5373 4.167L16.5425 4.21554C16.5696 4.46535 16.5931 4.81409 16.583 5.23366C16.5627 6.07019 16.4078 7.208 15.8625 8.40636C15.7274 8.70327 15.7031 8.87123 15.7005 8.94441C15.741 8.96116 15.8033 8.97895 15.8838 8.99016C15.9396 8.99795 15.9952 9 16.0514 9ZM7 9H3.99924C2.89367 9 2 9.89643 2 11V20C2 21.1046 2.89543 22 4 22H6.88197C6.92144 22 6.96079 21.9992 7 21.9975V9Z",
                fill: "white"
            })
        }))
    }
    ,
    [Wp.THUMBS_DOWN_FILLED]: e => {
        let t = Object.assign({}, (ze(e),
        e));
        return He("svg", r(r({
            width: "24",
            height: "24",
            viewBox: "0 0 24 24",
            fill: "none",
            xmlns: "http://www.w3.org/2000/svg"
        }, t), {}, {
            children: He("path", {
                fillRule: "evenodd",
                clipRule: "evenodd",
                d: "M7.94864 15.0193H4.9262C3.95557 15.0193 3.17013 14.6653 2.65073 14.0231C2.15987 13.4161 2 12.6675 2 12.0193V9.01926C2 7.02253 2.70509 5.33649 3.46916 4.15574C3.85161 3.56472 4.26059 3.08171 4.62837 2.73451C4.81075 2.56233 4.99859 2.40877 5.18217 2.291C5.27374 2.23225 5.38006 2.17217 5.49649 2.12398C5.60076 2.08082 5.77867 2.01926 5.99567 2.01926H12C13.163 2.01926 14.1667 2.30892 14.8714 2.59078C14.9153 2.60835 14.9582 2.62594 15 2.64348V15.5052C14.5359 15.7609 14.1863 16.0432 13.8922 16.3848C13.3624 17.0002 12.9325 17.9003 12.4669 19.4439L12.4587 19.4796C12.3721 19.8555 12.2369 20.4429 11.938 20.9292C11.7665 21.2084 11.5238 21.4878 11.1777 21.6934C10.8277 21.9014 10.4289 22 10 22C9.14656 22 8.53398 21.602 8.16136 21.2378C7.97632 21.057 7.84124 20.8767 7.7504 20.7373C7.70464 20.667 7.66777 20.6036 7.63954 20.5507C7.60486 20.4857 7.57388 20.4191 7.55075 20.3491C7.49868 20.1913 7.48029 20.0182 7.46266 19.8523L7.45748 19.8037C7.43043 19.5539 7.40687 19.2052 7.41704 18.7856C7.43731 17.9491 7.59222 16.8113 8.13751 15.6129C8.27262 15.316 8.29694 15.148 8.29953 15.0748C8.25898 15.0581 8.19666 15.0403 8.11624 15.0291C8.06037 15.0213 8.00485 15.0193 7.94864 15.0193ZM17 15.0193H20.0008C21.1063 15.0193 22 14.1228 22 13.0193V4.01926C22 2.91469 21.1046 2.01926 20 2.01926H17.118C17.0786 2.01926 17.0392 2.02008 17 2.02173V15.0193Z",
                fill: "white"
            })
        }))
    }
    ,
    [Wp.LINK]: e => {
        let t = Object.assign({}, (ze(e),
        e));
        return He("svg", r(r({
            width: "24",
            height: "24",
            viewBox: "0 0 24 24",
            fill: "none",
            xmlns: "http://www.w3.org/2000/svg"
        }, t), {}, {
            children: He("path", {
                className: ea.FILL,
                d: "M11.2929 8.46447C10.9024 8.07395 10.9024 7.44078 11.2929 7.05026L13.4142 4.92894C14.9763 3.36684 17.509 3.36684 19.0711 4.92894C20.6332 6.49103 20.6332 9.02369 19.0711 10.5858L16.9498 12.7071C16.5593 13.0976 15.9261 13.0976 15.5356 12.7071C15.145 12.3166 15.145 11.6834 15.5356 11.2929L17.6569 9.17158C18.4379 8.39053 18.4379 7.1242 17.6569 6.34315C16.8758 5.5621 15.6095 5.5621 14.8285 6.34315L12.7071 8.46447C12.3166 8.85499 11.6834 8.85499 11.2929 8.46447ZM8.46443 11.2929C8.07391 10.9024 7.44074 10.9024 7.05022 11.2929L4.9289 13.4142C3.3668 14.9763 3.3668 17.509 4.9289 19.0711C6.49099 20.6332 9.02365 20.6332 10.5858 19.0711L12.7071 16.9497C13.0976 16.5592 13.0976 15.9261 12.7071 15.5355C12.3165 15.145 11.6834 15.145 11.2929 15.5355L9.17154 17.6569C8.39049 18.4379 7.12416 18.4379 6.34311 17.6569C5.56206 16.8758 5.56206 15.6095 6.34311 14.8284L8.46443 12.7071C8.85495 12.3166 8.85495 11.6834 8.46443 11.2929ZM9.87874 12.7071C9.48821 13.0976 9.48821 13.7308 9.87874 14.1213C10.2693 14.5118 10.9024 14.5118 11.293 14.1213L14.1214 11.2929C14.5119 10.9024 14.5119 10.2692 14.1214 9.87868C13.7309 9.48816 13.0977 9.48816 12.7072 9.87868L9.87874 12.7071Z"
            })
        }))
    }
    ,
    [Wp.SPARKLE_TWO_STARS_FILLED]: e => {
        let {fill: t} = e
          , n = v(e, $v);
        const o = {};
        return t && (o.fill = t),
        He("svg", r(r({
            width: "24",
            height: "24",
            viewBox: "0 0 24 24",
            xmlns: "http://www.w3.org/2000/svg",
            fill: "none"
        }, n), {}, {
            children: [He("path", {
                style: o,
                "data-shape": "smallStar",
                fillRule: "evenodd",
                clipRule: "evenodd",
                d: "M 20.861 4.11 L 21.903 4.472 L 21.899 4.474 C 22.105 4.546 22.214 4.771 22.144 4.978 C 22.105 5.095 22.013 5.186 21.896 5.224 L 20.859 5.585 C 20.401 5.745 20.047 6.099 19.887 6.557 L 19.526 7.599 C 19.452 7.806 19.225 7.914 19.018 7.842 C 18.901 7.802 18.811 7.709 18.774 7.592 L 18.414 6.555 C 18.257 6.099 17.899 5.741 17.443 5.583 L 16.4 5.222 C 16.112 5.121 16.041 4.746 16.272 4.546 C 16.314 4.511 16.362 4.484 16.414 4.468 L 17.445 4.11 C 17.902 3.951 18.255 3.597 18.415 3.139 L 18.779 2.097 C 18.877 1.809 19.25 1.736 19.45 1.965 C 19.486 2.005 19.513 2.053 19.529 2.104 L 19.889 3.139 C 20.048 3.597 20.402 3.951 20.86 4.11 L 20.861 4.11 Z"
            }), He("path", {
                style: o,
                "data-shape": "largeStar",
                fillRule: "evenodd",
                clipRule: "evenodd",
                d: "M 15.732 10.906 L 18.352 11.817 L 18.354 11.815 C 18.734 11.949 18.935 12.364 18.804 12.745 C 18.73 12.96 18.56 13.127 18.344 13.197 L 15.732 14.107 C 14.507 14.528 13.545 15.49 13.122 16.714 L 12.212 19.336 C 12.077 19.712 11.669 19.912 11.289 19.789 C 11.069 19.718 10.897 19.545 10.828 19.324 L 9.922 16.716 C 9.499 15.492 8.538 14.531 7.314 14.108 L 4.697 13.2 C 4.165 13.02 4.027 12.331 4.449 11.96 C 4.521 11.897 4.606 11.848 4.697 11.817 L 7.314 10.907 C 8.538 10.485 9.5 9.524 9.922 8.3 L 10.832 5.677 C 10.894 5.495 11.026 5.346 11.198 5.262 C 11.594 5.068 12.069 5.265 12.213 5.681 L 13.123 8.3 C 13.545 9.524 14.508 10.486 15.732 10.907 L 15.732 10.906 Z"
            })]
        }))
    }
    ,
    [Wp.WARN_TRIANGLE]: e => {
        let t = Object.assign({}, (ze(e),
        e));
        return He("svg", r(r({
            width: "36",
            height: "32.326",
            fill: "none",
            xmlns: "http://www.w3.org/2000/svg",
            viewBox: "287.915 380.297 36 32.326"
        }, t), {}, {
            children: He("path", {
                fillRule: "evenodd",
                clipRule: "evenodd",
                fill: "white",
                d: "M309.646 382.963c-2.052-3.555-5.41-3.555-7.462 0L288.79 406.16c-2.05 3.555-.372 6.463 3.732 6.463h26.786c4.104 0 5.783-2.908 3.73-6.463l-13.392-23.197zm-2 23.224c0 .983-.804 1.788-1.788 1.788-.983 0-1.788-.805-1.788-1.788 0-.984.805-1.79 1.788-1.79s1.79.805 1.788 1.79zm-.317-7.76c-.254 2.604-.916 4.735-1.472 4.735-.557 0-1.22-2.13-1.477-4.735-.255-2.604-.464-5.72-.464-6.925 0-1.204.87-2.19 1.935-2.19 1.066 0 1.936.986 1.936 2.19s-.205 4.32-.457 6.925z"
            })
        }))
    }
    ,
    [Wp.VERTICAL_ELLIPSIS]: e => {
        let t = Object.assign({}, (ze(e),
        e));
        return He("svg", r(r({
            width: "4",
            height: "19",
            viewBox: "0 0 4 19",
            fill: "none",
            xmlns: "http://www.w3.org/2000/svg"
        }, t), {}, {
            children: He("path", {
                d: "M2 4.5C2.39556 4.5 2.78224 4.3827 3.11114 4.16294C3.44004 3.94318 3.69639 3.63082 3.84776 3.26537C3.99914 2.89992 4.03874 2.49778 3.96157 2.10982C3.8844 1.72186 3.69392 1.36549 3.41421 1.08579C3.13451 0.806082 2.77814 0.615601 2.39018 0.53843C2.00222 0.46126 1.60009 0.500867 1.23463 0.652242C0.869182 0.803617 0.556825 1.05996 0.337062 1.38886C0.117299 1.71776 1.07779e-06 2.10444 1.07779e-06 2.5C1.07779e-06 3.03043 0.210715 3.53914 0.585788 3.91421C0.960861 4.28929 1.46957 4.5 2 4.5ZM2 14.5C1.60444 14.5 1.21776 14.6173 0.888861 14.8371C0.559963 15.0568 0.303617 15.3692 0.152242 15.7346C0.000866562 16.1001 -0.0387401 16.5022 0.0384303 16.8902C0.115601 17.2781 0.306083 17.6345 0.585788 17.9142C0.865493 18.1939 1.22186 18.3844 1.60982 18.4616C1.99778 18.5387 2.39992 18.4991 2.76537 18.3478C3.13082 18.1964 3.44318 17.94 3.66294 17.6111C3.8827 17.2822 4 16.8956 4 16.5C4 15.9696 3.78929 15.4609 3.41421 15.0858C3.03914 14.7107 2.53043 14.5 2 14.5ZM2 7.5C1.60444 7.5 1.21776 7.6173 0.888861 7.83706C0.559963 8.05682 0.303617 8.36918 0.152242 8.73463C0.000866562 9.10009 -0.0387401 9.50222 0.0384303 9.89018C0.115601 10.2781 0.306083 10.6345 0.585788 10.9142C0.865493 11.1939 1.22186 11.3844 1.60982 11.4616C1.99778 11.5387 2.39992 11.4991 2.76537 11.3478C3.13082 11.1964 3.44318 10.94 3.66294 10.6111C3.8827 10.2822 4 9.89556 4 9.5C4 8.96957 3.78929 8.46086 3.41421 8.08579C3.03914 7.71071 2.53043 7.5 2 7.5Z"
            })
        }))
    }
    ,
    [Wp.PLUS_SYMBOL]: e => {
        let t = Object.assign({}, (ze(e),
        e));
        return He("svg", r(r({
            viewBox: "0 0 24 24",
            preserveAspectRatio: "xMidYMid"
        }, t), {}, {
            children: He("path", {
                d: "M24 10h-10v-10h-4v10h-10v4h10v10h4v-10h10z"
            })
        }))
    }
    ,
    [Wp.FACEBOOK]: e => {
        let t = Object.assign({}, (ze(e),
        e));
        return He("svg", r(r({
            width: "21",
            height: "20",
            viewBox: "0 0 21 20",
            fill: "none"
        }, t), {}, {
            children: He("path", {
                fillRule: "evenodd",
                clipRule: "evenodd",
                d: "M10.5 0C4.97759 0 0.5 4.5048 0.5 10.0608C0.5 15.082 4.15636 19.2444 8.93769 20V12.9697H6.39792V10.0608H8.93769V7.84376C8.93769 5.32252 10.4311 3.92892 12.7149 3.92892C13.809 3.92892 14.9537 4.12557 14.9537 4.12557V6.60155H13.6923C12.4506 6.60155 12.0624 7.37688 12.0624 8.1734V10.0607H14.8355L14.3925 12.9696H12.0623V19.9999C16.8436 19.2457 20.5 15.0833 20.5 10.0607C20.5001 4.5048 16.0225 0 10.5 0Z",
                fill: "black"
            })
        }))
    }
    ,
    [Wp.EMAIL]: e => {
        let t = Object.assign({}, (ze(e),
        e));
        return He("svg", r(r({
            width: "28",
            height: "22",
            viewBox: "0 0 28 22",
            fill: "none"
        }, t), {}, {
            children: He("path", {
                fillRule: "evenodd",
                clipRule: "evenodd",
                d: "M3.33366 3.00016H24.667V5.0154L14.0012 13.311L3.33366 5.01403V3.00016ZM3.33366 8.39233V19.0002H24.667V8.3937L14.8198 16.0526C14.3383 16.4271 13.6641 16.4271 13.1826 16.0526L3.33366 8.39233ZM0.666992 3.00016C0.666992 1.5274 1.8609 0.333496 3.33366 0.333496H24.667C26.1398 0.333496 27.3337 1.5274 27.3337 3.00016V19.0002C27.3337 20.4729 26.1398 21.6668 24.667 21.6668H3.33366C1.8609 21.6668 0.666992 20.4729 0.666992 19.0002V3.00016Z",
                fill: "black"
            })
        }))
    }
    ,
    [Wp.EMBED]: e => {
        let t = Object.assign({}, (ze(e),
        e));
        return He("svg", r(r({
            viewBox: "0 0 55 48"
        }, t), {}, {
            children: [He("polygon", {
                points: "16.019,16.385 11.968,13.131 0,24.543 12.082,35.955 16.132,32.703 7.439,24.543"
            }), He("polygon", {
                points: "42.92,13.131 38.868,16.384 47.561,24.542 38.981,32.701 43.033,35.955 55,24.542"
            }), He("polygon", {
                points: "24.083,39.221 28.76,39.221 36.243,8.351 31.566,8.351"
            })]
        }))
    }
    ,
    [Wp.PREVIOUS]: e => {
        let t = Object.assign({}, (ze(e),
        e));
        return He("svg", r(r({
            viewBox: "0 0 27 48",
            xmlns: "http://www.w3.org/2000/svg"
        }, t), {}, {
            children: He("path", {
                d: "M7.243,24L26.414,4.828c0.781-0.781,0.781-2.047,0-2.828L25,0.586 c-0.781-0.781-2.047-0.781-2.828,0L0.879,21.879c-1.172,1.172-1.172,3.071,0,4.243l21.293,21.293c0.781,0.781,2.047,0.781,2.828,0 L26.414,46c0.781-0.781,0.781-2.047,0-2.828L7.243,24z"
            })
        }))
    }
    ,
    [Wp.TWITTER]: e => {
        let t = Object.assign({}, (ze(e),
        e));
        return He("svg", r(r({
            width: "28",
            height: "25",
            viewBox: "0 0 28 25",
            fill: "none"
        }, t), {}, {
            children: He("path", {
                d: "M21.6686 0H25.7576L16.8242 10.2103L27.3337 24.1042H19.1049L12.6598 15.6776L5.28511 24.1042H1.19358L10.7487 13.1831L0.666992 0H9.1047L14.9305 7.70222L21.6686 0ZM20.2334 21.6567H22.4992L7.87353 2.31895H5.4421L20.2334 21.6567Z",
                fill: "#0E1216"
            })
        }))
    }
    ,
    [Wp.VOD]: e => {
        let t = Object.assign({}, (ze(e),
        e));
        return He("svg", r(r({
            width: "21",
            height: "23",
            viewBox: "0 0 21 23",
            fill: "none",
            xmlns: "http://www.w3.org/2000/svg"
        }, t), {}, {
            children: He("path", {
                fillRule: "evenodd",
                clipRule: "evenodd",
                d: "M19.602,4.716l-7.665-4.385C11.169-0.108,9.91-0.111,9.139,0.327L1.4,4.721C0.63,5.158,0,6.234,0,7.112v8.776c0,0.878,0.63,1.955,1.398,2.393l0.526,0.3l7.176,4.09c0.77,0.438,2.028,0.438,2.798,0l7.702-4.39c0.77-0.438,1.4-1.516,1.4-2.393V7.112C21,6.234,20.37,5.156,19.602,4.716z M7.336,15.761L7.337,7.24l8.008,4.26L7.336,15.761z",
                fill: "white"
            })
        }))
    }
    ,
    [Wp.VOD_DOWNLOAD]: e => {
        let t = Object.assign({}, (ze(e),
        e));
        return He("svg", r(r({
            width: "32",
            height: "32",
            viewBox: "0 0 32 32",
            fill: "none",
            xmlns: "http://www.w3.org/2000/svg"
        }, t), {}, {
            children: [He("path", {
                fillRule: "evenodd",
                clipRule: "evenodd",
                d: "M21.707 24.707l-5 5c-.39.39-1.024.39-1.414 0l-5-5c-.39-.39-.39-1.024 0-1.414l1.06-1.06c.392-.392 1.025-.392 1.415 0L14 23.462V15c0-.552.448-1 1-1h2c.552 0 1 .448 1 1v8.464l1.232-1.232c.39-.39 1.024-.39 1.414 0l1.06 1.06c.392.39.392 1.025 0 1.415z",
                fill: "white"
            }), He("path", {
                fillRule: "evenodd",
                clipRule: "evenodd",
                d: "M27.894 12.31c.063-.43.106-.864.106-1.31 0-4.97-4.03-9-9-9-3.6 0-6.7 2.12-8.138 5.175C10.175 6.75 9.368 6.5 8.5 6.5 6.015 6.5 4 8.515 4 11c0 .445.067.874.187 1.28C1.76 13.05 0 15.318 0 18c0 3.314 2.686 6 6 6h1c0-2.42 1.718-4.436 4-4.9V15c0-2.21 1.79-4 4-4h2c2.21 0 4 1.79 4 4v4.1c2.282.464 4 2.48 4 4.9h1c3.314 0 6-2.686 6-6 0-2.65-1.72-4.896-4.106-5.69z",
                fill: "white"
            })]
        }))
    }
    ,
    [Wp.VOD_RENT]: e => {
        let t = Object.assign({}, (ze(e),
        e));
        return He("svg", r(r({
            width: "32",
            height: "32",
            viewBox: "0 0 32 32",
            fill: "none",
            xmlns: "http://www.w3.org/2000/svg"
        }, t), {}, {
            children: [He("path", {
                fillRule: "evenodd",
                clipRule: "evenodd",
                d: "M23 11H9c-.552 0-1 .448-1 1v8c0 .552.448 1 1 1h14c.552 0 1-.448 1-1v-8c0-.552-.448-1-1-1z",
                fill: "white"
            }), He("path", {
                fillRule: "evenodd",
                clipRule: "evenodd",
                d: "M32 22V10c-2.76 0-5-2.24-5-5H5c0 2.76-2.24 5-5 5v12c2.76 0 5 2.24 5 5h22c0-2.76 2.24-5 5-5zm-6-1c0 1.105-.895 2-2 2H8c-1.105 0-2-.895-2-2V11c0-1.105.895-2 2-2h16c1.105 0 2 .895 2 2v10z",
                fill: "white"
            })]
        }))
    }
    ,
    [Wp.VOD_SUBSCRIBE]: e => {
        let t = Object.assign({}, (ze(e),
        e));
        return He("svg", r(r({
            width: "32",
            height: "32",
            viewBox: "0 0 32 32",
            fill: "none",
            xmlns: "http://www.w3.org/2000/svg"
        }, t), {}, {
            children: [He("path", {
                fillRule: "evenodd",
                clipRule: "evenodd",
                d: "M20 9v2c0 .552.448 1 1 1h10c.552 0 1-.448 1-1V1c0-.552-.448-1-1-1h-2c-.552 0-1 .448-1 1v4.445C24.98 2.01 20.523-.128 15.558.005 7.293.23.413 6.96.018 15.216-.42 24.41 6.905 32 16 32c8.47 0 15.404-6.583 15.964-14.912.04-.585-.413-1.088-1-1.088H28.96c-.514 0-.956.388-.994.9C27.506 23.107 22.326 28 16 28 9.217 28 3.748 22.37 4.01 15.53 4.246 9.284 9.47 4.147 15.72 4.003 19.38 3.92 22.674 5.483 24.926 8H21c-.552 0-1 .448-1 1z",
                fill: "white"
            }), He("path", {
                fillRule: "evenodd",
                clipRule: "evenodd",
                d: "M13 20v-8l8 4",
                fill: "white"
            })]
        }))
    }
    ,
    [Wp.CAMERA]: e => {
        let t = Object.assign({}, (ze(e),
        e));
        return He("svg", r(r({
            width: "560",
            height: "560",
            viewBox: "0 0 560 560",
            fill: "none",
            xmlns: "http://www.w3.org/2000/svg"
        }, t), {}, {
            children: [He("circle", {
                cx: "280",
                cy: "280",
                r: "280",
                fill: "#141414"
            }), He("path", {
                d: "M388.448 342.355L394.026 336.62V336.62L388.448 342.355ZM333.924 289.317L328.346 295.051L328.346 295.051L333.924 289.317ZM333.924 270.684L328.346 264.949L328.346 264.949L333.924 270.684ZM388.448 217.646L394.026 223.38L394.026 223.38L388.448 217.646ZM165 222.988C165 214.158 172.158 207 180.987 207V191C163.321 191 149 205.321 149 222.988H165ZM165 337.012V222.988H149V337.012H165ZM180.987 353C172.158 353 165 345.842 165 337.012H149C149 354.679 163.321 369 180.987 369V353ZM304.334 353H180.987V369H304.334V353ZM320.321 337.012C320.321 345.842 313.164 353 304.334 353V369C322 369 336.321 354.679 336.321 337.012H320.321ZM320.321 222.988V337.012H336.321V222.988H320.321ZM304.334 207C313.164 207 320.321 214.158 320.321 222.988H336.321C336.321 205.321 322 191 304.334 191V207ZM180.987 207H304.334V191H180.987V207ZM399.001 208.514H391.235V224.514H399.001V208.514ZM410.999 220.512C410.999 213.885 405.628 208.514 399.001 208.514V224.514C396.791 224.514 394.999 222.722 394.999 220.512H410.999ZM410.999 339.489V220.512H394.999V339.489H410.999ZM399.001 351.487C405.628 351.487 410.999 346.115 410.999 339.489H394.999C394.999 337.279 396.791 335.487 399.001 335.487V351.487ZM391.235 351.487H399.001V335.487H391.235V351.487ZM382.87 348.089C385.109 350.268 388.111 351.487 391.235 351.487V335.487C392.278 335.487 393.279 335.893 394.026 336.62L382.87 348.089ZM328.346 295.051L382.87 348.089L394.026 336.62L339.502 283.582L328.346 295.051ZM324.714 286.451C324.714 289.691 326.024 292.792 328.346 295.051L339.502 283.582C340.277 284.336 340.714 285.37 340.714 286.451H324.714ZM324.714 273.549V286.451H340.714V273.549H324.714ZM328.346 264.949C326.024 267.208 324.714 270.31 324.714 273.549H340.714C340.714 274.63 340.277 275.665 339.502 276.418L328.346 264.949ZM382.87 211.911L328.346 264.949L339.502 276.418L394.026 223.38L382.87 211.911ZM391.235 208.514C388.111 208.514 385.109 209.733 382.87 211.912L394.026 223.38C393.279 224.107 392.278 224.514 391.235 224.514V208.514Z",
                fill: "#3d3d3d"
            })]
        }))
    }
}
  , qv = ["name", "className"]
  , zv = e => {
    let {name: t, className: n} = e
      , o = v(e, qv);
    const i = Kv[t];
    return i && He(i, r({
        className: n
    }, o))
}
;
const jv = ({headerContent: e, panelContent: t, bodyRef: n, headerRef: o, panelRef: i, bodyClassName: r, panelClassName: a, bodyInlineStyles: l={}, ariaLabel: s}) => He(je, {
    children: [e && He("div", {
        ref: o,
        children: e
    }), He("div", {
        ref: n,
        className: r,
        style: l,
        children: He("div", {
            className: a,
            ref: i,
            role: "menu",
            "aria-label": s,
            children: t
        })
    })]
})
  , Xv = ({isMenuDisplayed: e, setMenuDisplayed: t=nl, panel: n, buttonRef: o, panelContent: i, headerContent: r, toggleKey: a, className: l, id: s, type: c, ariaLabel: d, onBack: u=nl}) => {
    const _ = Ve(null)
      , p = Ve(null)
      , m = Ve(null)
      , v = Ve(null)
      , f = Vv((e => e.element))
      , h = Vv((e => e.displayList.controlBar))
      , E = Vv((e => e.appearance.playerWidth))
      , g = Vv((e => e.appearance.playerHeight))
      , b = Vv((e => e.appearance.fullscreen))
      , [C,T] = Me(!1)
      , y = Os(f)
      , {onFocus: L, focusFirstItem: A} = Hp({
        menuRef: _,
        panelRef: m,
        buttonRef: o,
        isActive: e && C,
        toggleKey: a,
        shouldTrapFocus: y,
        setMenuDisplayed: t,
        onBack: u
    });
    ke(( () => {
        e && A()
    }
    ), [n]),
    ke(( () => {
        b && t(!1)
    }
    ), [b, t]),
    ke(( () => {
        h || t(!1)
    }
    ), [h, t]),
    ke(( () => {
        const e = _.current;
        return () => {
            null == e || null == e.close || e.close(),
            T(!1)
        }
    }
    ), [_, T]),
    ke(( () => {
        var t, n, o, i;
        e && (null != _ && null != (t = _.current) && t.open && (null == _ || null == (n = _.current) || null == n.close || n.close()),
        y ? null == _ || null == (o = _.current) || null == o.showModal || o.showModal() : null == _ || null == (i = _.current) || null == i.show || i.show(),
        T(!0))
    }
    ), [y, e, _]);
    const S = Aa(ea.VP_MENU, "ModalMenu_module_menu__4fe0e031", l);
    return He(Hv, {
        visible: e && C,
        styleOverrides: {
            exitDone: {
                display: "none"
            }
        },
        onFaded: () => {
            var e;
            null == _ || null == (e = _.current) || null == e.close || e.close(),
            T(!1)
        }
        ,
        children: He("dialog", {
            id: s,
            className: S,
            ref: _,
            onFocus: L,
            onBlur: e => {
                var n;
                !e.relatedTarget || null != (n = _.current) && n.contains(e.relatedTarget) || t(!1)
            }
            ,
            "data-menu": c || !0,
            style: b ? {} : {
                maxWidth: `${E}px`,
                maxHeight: `${g}px`,
                top: "50%",
                left: "50%",
                transform: "translate(-50%, -50%)"
            },
            "aria-modal": "true",
            children: He(jv, {
                headerContent: r,
                headerRef: v,
                bodyRef: p,
                bodyClassName: "ModalMenu_module_menuBody__4fe0e031",
                panelClassName: "ModalMenu_module_menuPanel__4fe0e031",
                panelRef: m,
                panelContent: i,
                ariaLabel: d
            })
        })
    })
}
;
const Zv = ({isMenuDisplayed: e, setMenuDisplayed: t=nl, panel: n, buttonRef: o, progressBarAndButtonsRef: i, panelContent: a, headerContent: l, toggleKey: s, className: c, id: d, type: u, resizeDependencies: _, ariaLabel: p, onBack: m=nl}) => {
    const v = Ve(null)
      , f = Ve(null)
      , h = Ve(null)
      , E = Ve(null)
      , g = Ve(null)
      , [b,C] = Me({
        height: "auto"
    })
      , [T,y] = Me({})
      , [L,A] = Me(!1)
      , [S,I] = Me(!1)
      , O = Vv((e => e.appearance.isMenuVerticalVideoMode))
      , R = Vv((e => e.appearance.boundingClientRect))
      , N = Vv((e => e.appearance.playerBreakpoint))
      , D = Vv((e => e.displayList.controlBar))
      , {isAccordionToggling: w} = Xe(ef)
      , {onFocus: k, focusFirstItem: M} = Hp({
        menuRef: v,
        panelRef: h,
        buttonRef: o,
        isActive: e,
        toggleKey: s,
        setMenuDisplayed: t,
        onBack: m
    });
    ke(( () => {
        e && M()
    }
    ), [n]);
    const V = e => {
        const t = window.getComputedStyle(e);
        return parseFloat(t.fontSize)
    }
      , B = () => {
        A(!1),
        cancelAnimationFrame(null == g ? void 0 : g.current)
    }
      , x = () => {
        if (!(null == v ? void 0 : v.current) || !e)
            return;
        let t = "auto";
        const n = pr(v.current)
          , o = V(v.current)
          , i = n.bottom - v.current.scrollHeight
          , a = Math.max(R.top, 0) - i;
        if (a > 0) {
            let e = v.current.scrollHeight - a - o;
            t = e / o + "em"
        }
        C((e => r(r({}, e), {}, {
            height: t
        }))),
        I(a > 0)
    }
      , U = () => {
        if (null == h || !h.current)
            return;
        if (!e)
            return void y({
                height: "0"
            });
        const t = V(h.current)
          , n = (h.current.scrollHeight + 16) / t + "em";
        y({
            height: n
        })
    }
      , H = () => {
        x(),
        L && (g.current = requestAnimationFrame(H))
    }
      , F = P((n => {
        null != v && v.current && null != o && o.current && e && (o.current.contains(n.target) || v.current.contains(n.target) || !document.contains(n.target) || t(!1))
    }
    ), 200)
      , G = P(( () => {
        t(!1)
    }
    ), 200);
    ke(( () => (document.addEventListener("click", F, !1),
    window.addEventListener("blur", G, !1),
    () => {
        document.removeEventListener("click", F, !1),
        window.removeEventListener("blur", G, !1)
    }
    )), [v, o, e]),
    ke(( () => (( () => {
        if (!((null == v ? void 0 : v.current) && (null == o ? void 0 : o.current) && (null == i ? void 0 : i.current) && e))
            return;
        if (O && N === sc.XXS && (null == R ? void 0 : R.width))
            return void C((e => r(r({}, e), {}, {
                width: "",
                right: ""
            })));
        const t = pr(o.current)
          , n = pr(v.current.offsetParent)
          , a = pr(i.current)
          , l = pr(v.current);
        let s = -8 - a.right + n.right;
        const c = t.right - t.width / 2 + l.width / 2 + 8;
        c < a.right && (s = n.right - c);
        const d = V(v.current);
        C((e => r(r({}, e), {}, {
            right: s / d + "em"
        })))
    }
    )(),
    e ? (U(),
    A(!0),
    H()) : (B(),
    U(),
    x()),
    () => {
        B()
    }
    )), [e, n, null == R ? void 0 : R.width, N, _]),
    ke(( () => {
        D || t(!1)
    }
    ), [D]),
    ke(( () => {
        ( () => {
            if (null != f && f.current) {
                if (w)
                    return y((e => r(r({}, e), {}, {
                        height: "auto"
                    }))),
                    A(!0),
                    void H();
                U(),
                H()
            }
        }
        )()
    }
    ), [w]);
    const W = Aa(ea.VP_MENU, "PopoverMenu_module_menu__db00fd03", c, S && "PopoverMenu_module_scroll__db00fd03", O && "PopoverMenu_module_verticalVideo__db00fd03");
    return He(Hv, {
        visible: e,
        styleOverrides: {
            exitDone: {
                display: "none"
            }
        },
        children: He("div", {
            id: d,
            className: W,
            ref: v,
            style: b,
            onTransitionEnd: e => {
                e.target === (null == f ? void 0 : f.current) && "height" === e.propertyName && (x(),
                B())
            }
            ,
            onFocus: k,
            onBlur: e => {
                var n;
                !e.relatedTarget || null != (n = v.current) && n.contains(e.relatedTarget) || t(!1)
            }
            ,
            "data-menu": u || !0,
            children: He(jv, {
                headerContent: l,
                headerRef: E,
                bodyRef: f,
                bodyClassName: "PopoverMenu_module_menuBody__db00fd03",
                panelClassName: "PopoverMenu_module_menuPanel__db00fd03",
                panelRef: h,
                panelContent: a,
                ariaLabel: p,
                bodyInlineStyles: T
            })
        })
    })
}
  , Qv = ["forceModalMenu", "setMenuDisplayed"]
  , Jv = e => {
    let {forceModalMenu: t, setMenuDisplayed: n} = e
      , o = v(e, Qv);
    const i = Vv((e => e.appearance.isMenuBlockingUI))
      , a = t || i
      , l = Be(n, []);
    return He(a ? Xv : Zv, r({
        setMenuDisplayed: l
    }, o))
}
  , ef = Ze({
    isAccordionToggling: !1,
    activeAccordion: "",
    setAccordionToggling: () => {}
    ,
    setActiveAccordion: () => {}
})
  , tf = ({children: e}) => {
    const [t,n] = Me(!1)
      , [o,i] = Me("")
      , r = {
        isAccordionToggling: t,
        activeAccordion: o,
        setAccordionToggling: n,
        setActiveAccordion: i
    };
    return He(ef.Provider, {
        value: r,
        children: e
    })
}
;
const nf = ({buffer: e=!1}) => He("div", {
    className: "Divider_module_divider__c6c33e8d " + (e ? "Divider_module_buffer__c6c33e8d" : "")
});
const of = ({onBack: e=null, title: t, forceModalMenu: n, setMenuDisplayed: o=nl, hasCloseButton: i=!0, onClose: r= () => o(!1), size: a=pc.MD}) => {
    const l = Vv((e => e.appearance.isMenuBlockingUI))
      , s = n || l
      , c = Aa("MenuHeader_module_menuHeader__1bebde08", s && "MenuHeader_module_fullWidth__1bebde08", e && "MenuHeader_module_hasBack__1bebde08", !i && "MenuHeader_module_hideCloseButton__1bebde08");
    return He("div", {
        className: c,
        children: [He("header", {
            className: "MenuHeader_module_header__1bebde08",
            children: [He("div", {
                className: "MenuHeader_module_backButtonWrapper__1bebde08",
                children: He(Nf, {
                    className: "MenuHeader_module_backButton__1bebde08",
                    onClick: e,
                    "aria-label": "Voltar",
                    color: dc.ALTERNATIVE,
                    icon: He(zv, {
                        name: Wp.CHEVRON_RIGHT
                    }),
                    iconSize: cc.MD
                })
            }), He(Lf, {
                size: a,
                className: "MenuHeader_module_title__1bebde08",
                color: vc.WHITE,
                element: s ? "h1" : "h2",
                children: t
            }), He("div", {
                className: "MenuHeader_module_closeButtonWrapper__1bebde08",
                children: He(Nf, {
                    className: "MenuHeader_module_closeButton__1bebde08",
                    "aria-label": "Fechar menu",
                    onClick: r,
                    color: dc.ALTERNATIVE,
                    icon: He(zv, {
                        name: Wp.DISMISS_X
                    }),
                    iconSize: cc.MD
                })
            })]
        }), He(nf, {})]
    })
}
;
const rf = ["className", "id", "active", "withActive", "onSelect", "onMouseEnter", "onMouseLeave", "element", "styled", "children", "role", "describedBy"]
  , af = e => {
    let {className: t, id: n, active: o, withActive: i=!0, onSelect: a, onMouseEnter: l, onMouseLeave: s, element: c="div", styled: d=!0, children: u, role: _="menuitemradio", describedBy: p} = e
      , m = v(e, rf);
    const {onClick: f, onKeyDown: h} = mp(a)
      , E = Aa("MenuOption_module_option__5ad9c96b", i && "MenuOption_module_withActive__5ad9c96b", d && "MenuOption_module_styled__5ad9c96b", t)
      , g = r({
        className: E,
        role: _,
        "aria-checked": o,
        "aria-selected": o,
        "aria-describedby": p,
        "data-id": n,
        "data-menu-option": !0,
        tabIndex: 0,
        onClick: f,
        onKeyDown: h,
        onMouseDown: e => e.preventDefault(),
        onMouseEnter: l,
        onMouseLeave: s
    }, m);
    return qe(c, g, u)
}
;
const lf = ({className: e, onSelect: t, label: n, value: o, id: i, isAccordion: a=!1, hasPopup: l=!1, isOpened: s=!1, size: c=Ep.MEDIUM, role: d="menuitem"}) => {
    let u, _ = pc.MD;
    c === Ep.LARGE ? (_ = pc.LG,
    u = pc.MD) : a && (_ = pc.SM);
    const p = {};
    return l && Object.assign(p, {
        "aria-haspopup": "true",
        "aria-expanded": s
    }),
    He(af, r(r({
        className: Aa("MenuItem_module_optionButton__2ed021e3", c === Ep.SMALL && "MenuItem_module_small__2ed021e3", e),
        onSelect: t,
        id: i,
        withActive: !1,
        role: d,
        "data-menu-item": !0
    }, p), {}, {
        children: [He(Lf, {
            size: _,
            weight: a ? mc.BOLD : mc.NORMAL,
            className: "MenuItem_module_label__2ed021e3",
            color: vc.WHITE,
            children: n
        }), o && He(Lf, {
            weight: mc.NORMAL,
            size: u,
            className: "MenuItem_module_value__2ed021e3",
            color: vc.WHITE,
            children: o
        }), He("div", {
            className: Aa("MenuItem_module_icon__2ed021e3", s && "MenuItem_module_open__2ed021e3"),
            children: He(zv, {
                name: a ? Wp.CHEVRON_DOWN : Wp.CHEVRON_RIGHT
            })
        })]
    }))
}
;
const sf = pc.MD
  , cf = pc.SM
  , df = ({onSelect: e, onMouseEnter: t, onMouseLeave: n, label: o, active: i, id: r, ordered: a=!1, index: l, isAccordion: s=!1, tabIndex: c, icon: d=null, role: u="menuitemradio", hidden: _}) => {
    const p = Aa("MenuOptionListItem_module_listItem__5ba640e5", a && "MenuOptionListItem_module_ordered__5ba640e5", i && "MenuOptionListItem_module_active__5ba640e5", s && "MenuOptionListItem_module_accordion__5ba640e5");
    return He(af, {
        className: p,
        onSelect: e,
        onMouseEnter: t,
        onMouseLeave: n,
        active: i,
        id: r,
        tabIndex: c,
        role: u,
        hidden: _,
        children: [d && He("div", {
            className: "MenuOptionListItem_module_icon__5ba640e5",
            children: He(zv, {
                name: d
            })
        }), a && !d && He("div", {
            className: "MenuOptionListItem_module_number__5ba640e5",
            children: l
        }), !a && !d && He("div", {
            className: "MenuOptionListItem_module_check__5ba640e5 " + (i ? "MenuOptionListItem_module_activeCheck__5ba640e5" : ""),
            children: He(zv, {
                name: Wp.CHECKMARK
            })
        }), He(Lf, {
            className: "MenuOptionListItem_module_text__5ba640e5",
            weight: mc.NORMAL,
            size: s ? cf : sf,
            color: vc.WHITE,
            children: o
        }), a && i && He("div", {
            className: "MenuOptionListItem_module_point__5ba640e5",
            children: He(zv, {
                name: Wp.POINT
            })
        })]
    })
}
  , uf = ({items: e, onSelect: t, onMenuOptionMouseEnter: n, onMenuOptionMouseLeave: o, ordered: i=!1, isAccordion: a=!1, listItemTabIndex: l=0, hidden: s, itemComponent: c}) => {
    const d = e.map((e => {
        const d = {
            key: e.id,
            id: e.id,
            active: e.active,
            label: e.label,
            onSelect: t,
            onMouseEnter: n,
            onMouseLeave: o,
            ordered: i,
            isAccordion: a,
            tabIndex: l,
            icon: e.icon,
            hidden: s
        };
        return c ? c(r(r({}, d), e)) : He(df, r({}, d))
    }
    ));
    return He(je, {
        children: d
    })
}
;
const _f = ({id: e, label: t, items: n=[], onSelect: o}) => {
    var i;
    const r = Ve(null)
      , a = Ve(null)
      , {setAccordionToggling: l, activeAccordion: s, setActiveAccordion: c} = Xe(ef)
      , [d,u] = Me(!1)
      , [_,p] = Me({})
      , m = null == (i = n.find((e => e.active))) ? void 0 : i.label
      , v = (e=void 0) => {
        const n = void 0 !== e ? e : !d;
        u(n),
        l(!0),
        n && c(t)
    }
      , f = e => {
        e.target === a.current && "height" === e.propertyName && l(!1)
    }
      , h = e => {
        null != r && r.current && !r.current.contains(e.target) && r.current !== e.target && v(!1)
    }
    ;
    return ke(( () => (document.addEventListener("click", h),
    document.addEventListener("transitionend", f),
    () => {
        c(""),
        document.removeEventListener("click", h),
        document.removeEventListener("transitionend", f)
    }
    )), []),
    ke(( () => {
        p(( () => {
            let e = {};
            if (d && null != a && a.current) {
                const t = window.getComputedStyle(a.current)
                  , n = parseFloat(t.fontSize);
                e = {
                    height: a.current.scrollHeight / n + "em"
                }
            }
            return e
        }
        )())
    }
    ), [d, a]),
    ke(( () => {
        s && s !== t && v(!1)
    }
    ), [s]),
    n.length && He("div", {
        className: "Accordion_module_accordion__4336dd83",
        role: "group",
        ref: r,
        "aria-controls": e,
        children: [He(lf, {
            label: t,
            value: m,
            onSelect: () => v(),
            isAccordion: !0,
            hasPopup: !0,
            isOpened: d,
            role: "button"
        }), He("div", {
            className: "Accordion_module_content__4336dd83",
            "aria-hidden": !d,
            ref: a,
            style: _,
            role: "menu",
            id: e,
            "aria-label": t,
            children: He(uf, {
                items: n,
                onSelect: o,
                isAccordion: !0,
                listItemTabIndex: d ? 0 : -1,
                hidden: !d || void 0
            })
        })]
    })
}
;
const pf = ({id: e, label: t, className: n=""}) => He("div", {
    className: `MenuFieldLabel_module_menuField__080b7b9c ${n}`,
    "aria-hidden": !0,
    children: He(Lf, {
        id: e,
        className: "MenuFieldLabel_module_label__080b7b9c",
        color: vc.WHITE,
        children: t
    })
})
  , mf = ({labelId: e, items: t=[], label: n, onSelect: o}) => {
    const i = Vv((e => e.appearance.shouldMenuItemsWrap));
    return He(je, {
        children: [He(pf, {
            label: n,
            id: e
        }), He("ul", {
            className: "ButtonRow_module_buttonRow__45a1df77 " + (i ? "ButtonRow_module_wrap__45a1df77" : ""),
            role: "radiogroup",
            "aria-labelledby": e,
            children: t.map((t => He(af, {
                element: "li",
                className: "ButtonRow_module_filledButton__45a1df77 " + (t.active ? "ButtonRow_module_active__45a1df77" : ""),
                active: t.active,
                id: t.id,
                onSelect: o,
                styled: !1,
                role: "radio",
                describedBy: e,
                children: He(Lf, {
                    className: "ButtonRow_module_label__45a1df77",
                    color: vc.WHITE,
                    children: t.label
                })
            }, t.id)))
        })]
    })
}
;
const vf = ({labelId: e, items: t=[], label: n, onSelect: o}) => {
    const i = Vv((e => e.appearance.shouldMenuItemsWrap));
    return He(je, {
        children: [He(pf, {
            label: n,
            id: e
        }), He("ul", {
            className: "ColorSwabs_module_colorSwabs__1985ad2c " + (i ? "ColorSwabs_module_wrap__1985ad2c" : ""),
            role: "radiogroup",
            "aria-labelledby": e,
            children: t.map((t => He(af, {
                id: t.id,
                element: "li",
                className: "ColorSwabs_module_colorSwab__1985ad2c " + (t.active ? "ColorSwabs_module_active__1985ad2c" : ""),
                active: t.active,
                "aria-label": t.label,
                onSelect: o,
                styled: !1,
                describedBy: e,
                role: "radio",
                children: He("div", {
                    className: "ColorSwabs_module_inner__1985ad2c",
                    style: {
                        backgroundColor: t.id
                    }
                })
            }, t.id)))
        })]
    })
}
;
let ff = function(e) {
    return e.TOP = "top",
    e.BOTTOM = "bottom",
    e.LEFT = "left",
    e.RIGHT = "right",
    e
}({});
const hf = {
    onPointerDown: e => e.preventDefault()
}
  , Ef = ({children: t, tooltipContent: n, className: o="", containerEl: a, position: l, margin: s, visible: c=null, preventFocusOnClick: d=!1, id: u=null, animating: _=!1}) => {
    var p, m, v;
    const [f,h] = Me(!1)
      , E = () => h(!0)
      , g = () => h(!1)
      , b = null !== c
      , C = b ? c : f
      , T = gf("onPointerEnter", t, (e => {
        "mouse" === e.pointerType && E()
    }
    ))
      , y = gf("onPointerLeave", t, g)
      , L = gf("onFocus", t, ( () => {
        document.body.classList.contains(ea.SHOWFOCUS) && E()
    }
    ))
      , A = gf("onBlur", t, g);
    yp("Escape", g);
    let S = null == t ? void 0 : t.ref;
    const I = Ve(null);
    S = S || I;
    const O = Ve(null)
      , P = Aa("Tooltip_module_tooltipContainer__b2bc4d16", null == t || null == (p = t.props) ? void 0 : p.className, b && c && "Tooltip_module_forceVisible__b2bc4d16")
      , R = r(r({}, null == t ? void 0 : t.props), {}, {
        className: P,
        ref: S,
        onPointerEnter: T,
        onPointerLeave: y,
        onFocus: L,
        onBlur: A,
        "aria-labelledby": null != u ? u : null,
        "data-touch-device": i.touch.toString()
    });
    d && Object.assign(R, hf);
    const N = ( ({tooltipEl: e, wrappedEl: t, visible: n, containerEl: o, position: i=ff.TOP, margin: a=0, animating: l=!1}) => {
        const s = Ve(null)
          , [c,d] = Me({
            top: null,
            bottom: null,
            left: i === ff.LEFT ? "auto" : "50%",
            right: i === ff.LEFT ? `calc(100% + ${a}px)` : "auto"
        })
          , u = Vv((e => e.element))
          , _ = Be(( () => {
            const o = {};
            if (e && t && n) {
                const {left: n, right: r} = u.getBoundingClientRect()
                  , {left: l, right: s, width: c} = t.getBoundingClientRect()
                  , {width: d} = e.getBoundingClientRect();
                if (i === ff.TOP || i === ff.BOTTOM) {
                    const e = (d - c) / 2
                      , t = l - e
                      , i = s + e
                      , u = Math.max(n + a - t, 0)
                      , _ = Math.max(i + a - r, 0);
                    Object.assign(o, {
                        left: `calc(50% + ${u - _}px)`
                    })
                }
            }
            return o
        }
        ), [a, u, i, e, n, t])
          , p = Be(( () => {
            const t = {};
            if (e && o && n) {
                const {bottom: e} = o.getBoundingClientRect()
                  , {top: n} = u.getBoundingClientRect();
                if (i === ff.BOTTOM) {
                    const o = e - n - a;
                    isNaN(o) || Object.assign(t, {
                        top: `${o}px`
                    })
                }
            }
            return t
        }
        ), [o, a, u, i, e, n])
          , m = Be(( () => {
            d((e => {
                const t = r(r(r({}, e), _()), p());
                return Ge(t, e) ? e : t
            }
            ))
        }
        ), [_, p]);
        return ke(( () => (l ? function e() {
            m(),
            s.current = requestAnimationFrame(e)
        }() : (cancelAnimationFrame(s.current),
        m()),
        () => {
            cancelAnimationFrame(s.current)
        }
        )), [l, m]),
        c
    }
    )({
        tooltipEl: null == O ? void 0 : O.current,
        wrappedEl: null == (m = S) ? void 0 : m.current,
        containerEl: null == a ? void 0 : a.current,
        position: l,
        margin: s,
        visible: b && c || f,
        animating: _
    })
      , D = Aa("Tooltip_module_tooltip__b2bc4d16", o, l === ff.LEFT && "Tooltip_module_tooltipLeft__b2bc4d16")
      , w = He(Hv, {
        visible: C,
        children: He("span", {
            id: u,
            ref: O,
            style: N,
            className: D,
            "aria-hidden": "true",
            children: n
        })
    })
      , k = Qe(null == t || null == (v = t.props) ? void 0 : v.children)
      , M = [w].concat(e(k));
    return Je(t, R, M)
}
;
function gf(e, t, n) {
    return o => {
        var i;
        null != t && null != (i = t.props) && i[e] && t.props[e](o),
        n(o)
    }
}
var bf = {
    text: "Text_module_text__73112353",
    sm: "Text_module_sm__73112353",
    md: "Text_module_md__73112353",
    lg: "Text_module_lg__73112353",
    xl: "Text_module_xl__73112353",
    bpxxs_fontsm: "Text_module_bpxxs_fontsm__73112353",
    bpxxs_fontmd: "Text_module_bpxxs_fontmd__73112353",
    bpxxs_fontlg: "Text_module_bpxxs_fontlg__73112353",
    bpxxs_fontxl: "Text_module_bpxxs_fontxl__73112353",
    bpxs_fontsm: "Text_module_bpxs_fontsm__73112353",
    bpxs_fontmd: "Text_module_bpxs_fontmd__73112353",
    bpxs_fontlg: "Text_module_bpxs_fontlg__73112353",
    bpxs_fontxl: "Text_module_bpxs_fontxl__73112353",
    bpsm_fontsm: "Text_module_bpsm_fontsm__73112353",
    bpsm_fontmd: "Text_module_bpsm_fontmd__73112353",
    bpsm_fontlg: "Text_module_bpsm_fontlg__73112353",
    bpsm_fontxl: "Text_module_bpsm_fontxl__73112353",
    bpmd_fontsm: "Text_module_bpmd_fontsm__73112353",
    bpmd_fontmd: "Text_module_bpmd_fontmd__73112353",
    bpmd_fontlg: "Text_module_bpmd_fontlg__73112353",
    bpmd_fontxl: "Text_module_bpmd_fontxl__73112353",
    bplg_fontsm: "Text_module_bplg_fontsm__73112353",
    bplg_fontmd: "Text_module_bplg_fontmd__73112353",
    bplg_fontlg: "Text_module_bplg_fontlg__73112353",
    bplg_fontxl: "Text_module_bplg_fontxl__73112353",
    bpxl_fontsm: "Text_module_bpxl_fontsm__73112353",
    bpxl_fontmd: "Text_module_bpxl_fontmd__73112353",
    bpxl_fontlg: "Text_module_bpxl_fontlg__73112353",
    bpxl_fontxl: "Text_module_bpxl_fontxl__73112353",
    bpxxl_fontsm: "Text_module_bpxxl_fontsm__73112353",
    bpxxl_fontmd: "Text_module_bpxxl_fontmd__73112353",
    bpxxl_fontlg: "Text_module_bpxxl_fontlg__73112353",
    bpxxl_fontxl: "Text_module_bpxxl_fontxl__73112353",
    bold: "Text_module_bold__73112353",
    normal: "Text_module_normal__73112353",
    medium: "Text_module_medium__73112353",
    white: "Text_module_white__73112353"
};
const Cf = {
    [pc.SM]: "sm",
    [pc.MD]: "md",
    [pc.LG]: "lg",
    [pc.XL]: "xl"
}
  , Tf = {
    [mc.BOLD]: bf.bold,
    [mc.NORMAL]: bf.normal,
    [mc.NUM_500]: bf.medium
}
  , yf = {
    [vc.WHITE]: bf.white
}
  , Lf = ({element: e="span", children: t, size: n=pc.SM, sizeMap: o, weight: i=mc.BOLD, color: r=vc.CUSTOM, className: a="", id: l="", ariaHidden: s=!1, role: c, containsMarkup: d=!1}) => {
    let u = [];
    o ? Object.keys(o).forEach((e => {
        const t = Cf[o[e]];
        u.push(bf[`bp${e}_font${t}`])
    }
    )) : u.push(bf[Cf[n]]);
    const _ = {
        className: Aa.apply(void 0, [bf.text].concat(u, [Tf[i], yf[r], a])),
        id: l,
        ariaHidden: s,
        role: c
    };
    return d && (_.dangerouslySetInnerHTML = {
        __html: t
    }),
    qe(e, _, t)
}
  , Af = e => He(Wv, {
    className: e.classNames,
    href: e.url,
    tabIndex: e.url ? "0" : "-1",
    style: e.style,
    children: He("img", {
        className: e.imgClassNames,
        src: e.img,
        alt: e.imgAlt
    })
});
var Sf = {
    roundedBox: "shared_module_roundedBox__29a0c6d5",
    hidden: "shared_module_hidden__29a0c6d5",
    focusable: "shared_module_focusable__29a0c6d5",
    focusableButton: "shared_module_focusableButton__29a0c6d5",
    focusableCircle: "shared_module_focusableCircle__29a0c6d5",
    focusableMarker: "shared_module_focusableMarker__29a0c6d5",
    visuallyHidden: "shared_module_visuallyHidden__29a0c6d5"
};
const If = ["children", "className", "childrenClassName", "color", "size", "focusable", "icon", "iconPosition", "iconSize", "type", "style", "tabIndex"]
  , Of = {
    [dc.PRIMARY]: "Button_module_primary__61be5b9c",
    [dc.ALTERNATIVE]: "Button_module_alternative__61be5b9c"
}
  , Pf = {
    [cc.MD]: "Button_module_md__61be5b9c",
    [cc.SM]: "Button_module_sm__61be5b9c",
    [cc.XS]: "Button_module_xs__61be5b9c"
}
  , Rf = {
    [cc.MD]: "Button_module_iconMd__61be5b9c",
    [cc.SM]: "Button_module_iconSm__61be5b9c"
}
  , Nf = Ke(( (e, t) => {
    let {children: n, className: o, childrenClassName: i, color: a=dc.CUSTOM, size: l=cc.CUSTOM, focusable: s=!0, icon: c, iconPosition: d=uc.LEFT, iconSize: u=cc.CUSTOM, type: _, style: p={}, tabIndex: m=0} = e
      , f = v(e, If);
    const h = Aa("Button_module_button__61be5b9c", s && Sf.focusable, Of[a], Pf[l], c && "Button_module_icon__61be5b9c", c && Rf[u], na.EXCLUDE_GLOBAL_BUTTON_STYLES, o);
    return He("button", r(r({
        className: h,
        ref: t,
        type: _ || _c.BUTTON,
        style: p,
        tabIndex: m
    }, f), {}, {
        children: [d === uc.LEFT && c, n && He("span", {
            className: Aa("Button_module_buttonChildren__61be5b9c", i),
            children: n
        }), d === uc.RIGHT && c]
    }))
}
));
const Df = ({linkUrl: e, className: t="", ariaDescribedBy: n, icon: o, text: i, onClick: r, setDisplayLinkCopied: a, onPointerEnter: l, onPointerLeave: s, onFocus: c, onBlur: d}) => {
    const u = Ve(null)
      , _ = Ve(null)
      , p = Aa("CopyLinkButton_module_copyLinkButton__fd675415", t)
      , m = () => {
        clearTimeout(u.current),
        clearTimeout(_.current)
    }
      , v = function(e) {
        return function() {
            for (var t = [], n = 0; n < arguments.length; n++)
                t[n] = arguments[n];
            try {
                return Promise.resolve(e.apply(this, t))
            } catch (He) {
                return Promise.reject(He)
            }
        }
    }((function(t) {
        return t.preventDefault(),
        t.stopPropagation(),
        function(e, t) {
            return e && e.then || (e = Promise.resolve(e)),
            t ? e.then(t) : e
        }(ga(e), (function() {
            null == r || r(),
            a(!0),
            m(),
            u.current = setTimeout(( () => a(!1)), 2e3)
        }
        ))
    }
    ));
    return He(Nf, {
        "data-copy-link-button": !0,
        icon: o,
        iconSize: cc.MD,
        className: p,
        onPointerEnter: l,
        onPointerLeave: e => {
            m(),
            _.current = setTimeout(( () => a(!1)), 150),
            null == s || s(e)
        }
        ,
        onClick: v,
        onFocus: c,
        onBlur: d,
        "aria-describedby": n,
        children: i
    })
}
;
const wf = ["Shift", "Tab"]
  , kf = i.iOS ? "SearchInput_module_mobileSafari__e264b933" : ""
  , Mf = Ke(( ({onChange: e, onEnter: t, onSearchIterate: n, value: o, numSearchResults: i, ariaControls: a, disabled: l, placeholder: s, searchItemIterator: c}, d) => {
    var u;
    const _ = {
        defaultPlaceholder: "Pesquisar",
        clearResults: "Limpar resultados da pesquisa",
        previousResult: "Resultado da pesquisa anterior",
        nextResult: "Próximo resultado da pesquisa",
        noResults: "Nenhum resultado",
        numberResults: 1 === i ? i + " resultado" : i + " resultados"
    }
      , [p,m] = Me(!1)
      , [v,f] = Me(!1)
      , h = Ve(null)
      , E = o.length > 0
      , g = ( () => {
        const [e,t] = Me(!1);
        return yp("Shift", ( () => {
            t(!0)
        }
        ), ( () => {
            t(!1)
        }
        )),
        e
    }
    )();
    let b = s;
    i && p && (b = _.numberResults),
    !i && o && p && (b = _.noResults);
    const [C,T] = Me(_.nextResult)
      , [y,L] = Me(_.previousResult);
    s = null !== (u = s) && void 0 !== u ? u : _.defaultPlaceholder,
    ke((function() {
        return clearTimeout(h.current),
        h.current = setTimeout(( () => {
            m(!0)
        }
        ), 1e3),
        () => clearTimeout(h.current)
    }
    ), [o]);
    const A = () => {
        null != d && d.current && (null == d.current.focus || d.current.focus())
    }
      , S = () => {
        e && e(""),
        t && t(""),
        A()
    }
      , I = e => {
        let t;
        null == e || e.preventDefault(),
        null == e || e.stopPropagation(),
        t = c < i - 1 ? c + 1 : 0,
        i && T("Resultado " + (t + 1) + " de " + i),
        n && n(t)
    }
      , O = e => {
        let t;
        null == e || e.preventDefault(),
        null == e || e.stopPropagation(),
        t = c > 0 ? c - 1 : i - 1,
        i && L("Resultado " + (t + 1) + " de " + i),
        n && n(t)
    }
      , P = Aa("SearchInput_module_inputForm__e264b933", E && "SearchInput_module_active__e264b933")
      , R = Aa("SearchInput_module_searchButton__e264b933", Sf.focusableButton)
      , N = 0 !== i && Number.isInteger(c) ? `${c + 1}/${i}` : "0/0";
    return He("form", {
        className: P,
        role: "search",
        "data-component-type": "SearchInput",
        "data-focused": `${v}`,
        "data-disabled": `${l}`,
        onReset: () => S(),
        onSubmit: e => {
            e.preventDefault(),
            t && t(o),
            g ? O() : I()
        }
        ,
        onClick: A,
        children: [!E && He("div", r(r({
            "data-icon": "search",
            className: "SearchInput_module_searchIcon__e264b933"
        }, Ea(A)), {}, {
            children: He(zv, {
                name: Wp.SEARCH,
                "aria-hidden": "true"
            })
        })), He("input", {
            "aria-live": "polite",
            type: "text",
            ref: d,
            className: kf,
            onFocus: () => f(!0),
            onBlur: () => f(!1),
            onKeyDown: e => {
                wf.includes(e.key) || e.stopPropagation()
            }
            ,
            "aria-controls": a,
            onInput: t => {
                t.preventDefault(),
                e && e(t.target.value),
                m(!1)
            }
            ,
            value: o,
            "aria-describedby": "searchResultsStatus",
            disabled: l,
            id: ua.SEARCH_INPUT
        }), !E && He("label", {
            htmlFor: ua.SEARCH_INPUT,
            className: "SearchInput_module_label__e264b933",
            children: s
        }), o && He("span", {
            id: "searchResultsStatus",
            "aria-live": "polite",
            className: Sf.visuallyHidden,
            children: b
        }), E && He(je, {
            children: [Number.isInteger(c) && He("div", {
                "data-purpose": "search-item",
                className: "SearchInput_module_searchItem__e264b933",
                "aria-hidden": "true",
                children: N
            }), He(Nf, r(r({
                "aria-live": "polite"
            }, Ea(O)), {}, {
                "data-purpose": "decrement-search",
                "aria-label": y,
                icon: He(zv, {
                    name: Wp.CHEVRON_UP
                }),
                iconSize: cc.SM,
                className: R,
                disabled: l || !i,
                onBlur: () => {
                    L(_.previousResult)
                }
            })), He(Nf, r(r({
                "aria-live": "polite"
            }, Ea(I)), {}, {
                "aria-label": C,
                "data-purpose": "increment-search",
                icon: He(zv, {
                    name: Wp.CHEVRON_DOWN
                }),
                iconSize: cc.SM,
                className: R,
                disabled: l || !i,
                onBlur: () => {
                    T(_.nextResult)
                }
            })), He(Nf, r(r({}, Ea(S)), {}, {
                "data-icon": "close",
                "data-purpose": "close",
                "aria-label": _.clearResults,
                icon: He(zv, {
                    name: Wp.CLOSE_CIRCLE,
                    "data-icon": "close"
                }),
                iconSize: cc.SM,
                type: _c.RESET,
                className: R,
                disabled: l
            }))]
        })]
    })
}
));
const Vf = ["className", "size"]
  , Bf = e => {
    let {className: t="", size: n=fc.SM} = e
      , o = v(e, Vf);
    const i = Aa(ea.VP_SPIN, n === fc.LG && "Spinner_module_lg__795e5e53", n === fc.SM && "Spinner_module_sm__795e5e53", t);
    return He(zv, r({
        "data-component-type": "spinner",
        name: Wp.SPINNER,
        className: `Spinner_module_spinner__795e5e53 ${i}`
    }, o))
}
;
const xf = ({cues: e, language: t, direction: n, className: o, fontSize: i, fontFamily: l, fontOpacity: s, color: c, windowOpacity: d, windowColor: u, bgOpacity: _, bgColor: p, edgeStyle: m, height: v, style: f={}}) => {
    const h = hd()
      , E = (e, t) => {
        const n = new a(iv[e] || e);
        return n.alpha = t / 100,
        n.rgba
    }
      , g = r(r(r(r(r({}, {
        fontSize: `${(e => Math.max(10, Math.round(.045 * v * e)))(i)}px`
    }), ( () => {
        const e = ( (e, t) => h.fontFamily.items.find((e => e.id === t)))(0, l);
        return {
            fontVariant: "small_capitals" === e.id ? "small-caps" : "initial",
            fontFamily: e.value
        }
    }
    )()), {
        color: E(c, s)
    }), ( () => {
        const e = "0, 0, 0, " + Number(s) / 100;
        let t;
        switch (m) {
        case "shadow":
            t = `2px 2px 2px rgba(${e})`;
            break;
        case "outline":
            t = `1px 0px 1px rgba(${e}), 0px 1px 1px rgba(${e}), -1px 0px 1px rgba(${e}), 0px -1px 1px rgba(${e})`;
            break;
        case "raised":
            t = `rgba(${e}) 1px 1px, rgba(${e}) 1.5px 1.5px`;
            break;
        case "depressed":
            t = `rgba(${e}) -1px -1px, rgba(${e}) -1.5px -1.5px`;
            break;
        default:
            t = "none"
        }
        return {
            textShadow: t
        }
    }
    )()), f)
      , b = r({}, {
        backgroundColor: E(u, d)
    })
      , C = r({}, {
        background: E(p, _)
    })
      , T = Aa(ea.VP_CAPTIONS, "CaptionsRenderer_module_captions__04afad3c", o)
      , y = ( () => {
        let t = [];
        return e.forEach((e => {
            const n = e.html.split(/<br\s?\/?>/i).filter(Boolean);
            t = t.concat(n)
        }
        )),
        t
    }
    )();
    return He("div", {
        className: T,
        "aria-live": "assertive",
        lang: t,
        dir: n,
        style: g,
        children: He("span", {
            className: "CaptionsRenderer_module_captionsWindow__04afad3c",
            style: b,
            children: y.map((e => He("span", {
                className: "CaptionsRenderer_module_captionsLine__04afad3c",
                style: C,
                dangerouslySetInnerHTML: {
                    __html: e
                }
            }, e)))
        })
    })
}
;
const Uf = Ke(( ({children: e, className: t, style: n, role: o="status", ariaLabelledby: i}, r) => He("div", {
    role: o,
    "aria-labelledby": i,
    className: `ToastBase_module_toast__211c883d ${t || ""}`,
    ref: r,
    style: n,
    children: e
})));
const Hf = () => He("div", {
    className: "ToastDivider_module_divider__6ba5f3ac"
});
const Ff = ["tooltipLabel", "icon", "onClick", "containerRef", "fullToast", "className", "onMouseEnter", "onMouseLeave"]
  , Gf = e => {
    let {tooltipLabel: t, icon: n, onClick: o, containerRef: i, fullToast: a, className: l, onMouseEnter: s, onMouseLeave: c} = e
      , d = v(e, Ff);
    const u = Vv((e => e.appearance.playerBreakpoint))
      , _ = ["xl", "xxl"].includes(u) ? 16 : 8
      , p = Aa("ToastButton_module_toastButton__609a14eb", a && "ToastButton_module_fullToast__609a14eb", l);
    return t ? He(Ef, {
        tooltipContent: t,
        position: ff.BOTTOM,
        containerEl: i,
        margin: _,
        children: He(Nf, r({
            color: a ? dc.PRIMARY : dc.ALTERNATIVE,
            icon: n,
            onClick: o,
            onMouseEnter: s,
            onMouseLeave: c,
            className: p
        }, d))
    }) : He(Nf, r({
        color: a ? dc.PRIMARY : dc.ALTERNATIVE,
        icon: n,
        onClick: o,
        onMouseEnter: s,
        onMouseLeave: c,
        className: p
    }, d))
}
  , Wf = {
    [sc.XXS]: pc.MD,
    [sc.LG]: pc.LG,
    [sc.XXL]: pc.XL
}
  , Yf = ({onClick: e, onMouseEnter: t, onMouseLeave: n, label: o}) => He(Gf, {
    fullToast: !0,
    onClick: e,
    onMouseEnter: t,
    onMouseLeave: n,
    children: He(Lf, {
        sizeMap: Wf,
        children: o
    })
});
const $f = ({transitionTime: e, delay: t=400, ariaLabelledby: n}) => {
    const o = `width ${e - t}ms linear`
      , [i,r] = Me({});
    return ke(( () => {
        const e = setTimeout(( () => {
            r({
                transition: o,
                width: "100%"
            })
        }
        ), t);
        return () => {
            clearTimeout(e)
        }
    }
    ), [r, o, t]),
    He("div", {
        className: "ToastProgress_module_progressWrapper__b38b38c9",
        role: "progressbar",
        "aria-labelledby": n,
        children: He("div", {
            className: "ToastProgress_module_progress__b38b38c9",
            style: i
        })
    })
}
;
const Kf = ({id: e, children: t, className: n}) => {
    const o = Aa("ToastMessage_module_label__ce6e9106", n);
    return He(Lf, {
        id: e,
        weight: mc.NORMAL,
        className: o,
        color: vc.WHITE,
        sizeMap: {
            [sc.XXS]: pc.SM,
            [sc.SM]: pc.MD,
            [sc.XL]: pc.LG,
            [sc.XXL]: pc.XL
        },
        children: t
    })
}
;
const qf = ({onClick: e, describedBy: t, selected: n}) => He(Gf, {
    className: "CloseToastButton_module_close__a71d1b4f " + (n ? "CloseToastButton_module_selected__a71d1b4f" : ""),
    icon: He(zv, {
        name: Wp.DISMISS_X
    }),
    onClick: e,
    "aria-label": "Fechar",
    "aria-describedby": t
})
  , zf = ({children: e, targetContent: t, onContentChange: n=nl, delay: o=250, styleOverrides: i, fadeIn: r=!0, fadeOut: a=!0}) => {
    const l = Ve(null)
      , [s,c] = Me(t)
      , d = t !== s
      , u = !d && !!t;
    if (d) {
        const e = d && !s ? 0 : o;
        l.current = function(e, o, i) {
            const r = new Promise((e => setTimeout(( () => (c(t),
            n(t),
            e(void 0))), i)));
            return e ? e.then(( () => r)) : r
        }(l.current, 0, e)
    }
    return He(Hv, {
        fadeIn: r,
        fadeOut: a,
        visible: u,
        duration: o,
        styleOverrides: i,
        children: null == e ? void 0 : e(s)
    })
}
;
let jf = function(e) {
    return e.LOAD_TIMEOUT = "Load timeout",
    e
}({});
const Xf = 1e3
  , Zf = 100 * Math.random() <= 100
  , Qf = [kr.PLAYER_LOGIN_SUCCESSFUL, kr.PLAYER_LOGIN_FAILED, kr.COMPONENT_VISIBILITY_CHANGE, kr.APP_BREAKPOINT_CHANGE]
  , Jf = e => {
    const {id: t, url: n, title: o, visible: i, userLoggedIn: a, appBreakpoint: l, bigPicture: s, onIframeLoad: c=nl, onError: d=nl, onRemoteComponentReady: u=nl, waitForReady: _=!1, isAnimating: p=!1, timeout: m=Xf, className: v} = e
      , f = Ve(!1)
      , [h,E] = Me(!1)
      , [g,b] = Me(!1)
      , C = Ve(ae())
      , T = Ve(null)
      , y = Ve(null)
      , L = Aa("RemoteComponent_module_remoteComponent__c2722e03", g && "RemoteComponent_module_loaded__c2722e03", v)
      , A = Ve(Date.now())
      , S = Be((e => {
        f.current = !1,
        E(!0),
        d(e)
    }
    ), [d])
      , I = Be(( () => {
        _ && b(!0),
        clearTimeout(y.current),
        u()
    }
    ), [_, u]);
    ke((function() {
        T.current && function(e, t, n) {
            const {url: o, onPlay: i=nl, onPause: r=nl, onSeek: a=nl, onClose: l=nl, onRemoteComponentReady: s=nl, onError: c=nl} = e
              , d = mr(o);
            t.configureClient(n.contentWindow, d),
            t.extendMethods({
                play: i,
                pause: r,
                set currentTime(e) {
                    a(e)
                },
                closeRemoteComponent: l,
                remoteComponentReady: s,
                reportRemoteComponentError: c
            }),
            Qf.forEach((function(e) {
                t.listeners[e] = !0
            }
            ))
        }(r(r({}, e), {}, {
            onRemoteComponentReady: I
        }), C.current, T.current)
    }
    ), []),
    ke((function() {
        clearTimeout(y.current),
        y.current = setTimeout(( () => {
            g || (S({
                message: jf.LOAD_TIMEOUT,
                code: 408
            }),
            s.sendEvent(Xl.REMOTE_COMPONENT_TIMEOUT, {
                component_url: n,
                component_timeout: m
            }))
        }
        ), m)
    }
    ), [g, m, n, S, s]),
    ke((function() {
        a && C.current.emit(kr.PLAYER_LOGIN_SUCCESSFUL)
    }
    ), [a]),
    ke((function() {
        i || document.activeElement !== T.current || T.current.blur(),
        p || C.current.emit(kr.COMPONENT_VISIBILITY_CHANGE, i)
    }
    ), [i, p]),
    ke((function() {
        C.current.emit(kr.APP_BREAKPOINT_CHANGE, l)
    }
    ), [l]),
    ke((function() {
        A.current = Date.now()
    }
    ), [n]);
    const O = Aa("RemoteComponent_module_spinner__c2722e03", !g && !h && "RemoteComponent_module_visible__c2722e03");
    return He(je, {
        children: [He(Bf, {
            className: O
        }), He("iframe", {
            id: t,
            ref: T,
            onLoad: () => {
                h || (f.current = !0,
                c(),
                Zf && s.sendEvent(Xl.REMOTE_COMPONENT_LOADED, {
                    component_url: n,
                    component_load_time: Date.now() - A.current
                }),
                _ || (clearTimeout(y.current),
                b(!0)))
            }
            ,
            title: o,
            src: n,
            className: L
        })]
    })
}
  , eh = ["onPlay", "onPause", "onSeek", "url", "visible"]
  , th = e => {
    const {onPlay: t, onPause: n, onSeek: o, url: i, visible: a} = e
      , l = v(e, eh)
      , s = Vv((e => e.setPlayback))
      , c = qp((e => e.bigPicture))
      , d = Vv((e => e.user.loggedIn))
      , u = Vv((e => e.appearance.appBreakpoint))
      , _ = qp((e => e.colors.colorOne))
      , p = qp((e => e.colors.colorTwo))
      , m = qp((e => e.colors.colorThree))
      , f = qp((e => e.colors.colorFour))
      , [h,E] = Me(nh(i, g()));
    function g() {
        return {
            loggedIn: d,
            appBreakpoint: u,
            visible: a,
            colorOne: _,
            colorTwo: p,
            colorThree: m,
            colorFour: f
        }
    }
    return ke((function() {
        E(nh(i, g()))
    }
    ), [i]),
    He(Jf, r({
        userLoggedIn: d,
        onPlay: () => {
            s("paused", !1),
            null == t || t()
        }
        ,
        onPause: () => {
            s("paused", !0),
            null == n || n()
        }
        ,
        onSeek: e => {
            s("currentTime", e),
            null == o || o(e)
        }
        ,
        appBreakpoint: u,
        url: h,
        visible: a,
        bigPicture: c
    }, l))
}
;
function nh(e, t) {
    const o = Object.keys(t).filter((e => void 0 !== t[e]))
      , i = Ae(t, o);
    return n(e, i)
}
const oh = ({playerBreakpoint: e}) => {
    const t = [sc.XS, sc.XXS].includes(e)
      , n = t ? Wp.VIMEO_SMALL : Wp.VIMEO
      , o = t ? "data-vimeo-small-icon" : "data-vimeo-icon";
    return He(zv, {
        name: n,
        "aria-hidden": !0,
        [o]: !0
    })
}
;
const ih = ({url: e, className: t}) => {
    const n = {
        backgroundImage: `url(${e})`
    }
      , o = Aa("Image_module_image__2d6414b2", t);
    return He("div", {
        className: o,
        style: n
    })
}
;
const rh = ["embedCode", "onClick"]
  , ah = e => {
    let {embedCode: t, onClick: n} = e
      , o = v(e, rh);
    const [i,a] = Me(!1)
      , l = Ve(null);
    return He(Nf, r(r({
        onClick: () => {
            a(!0),
            ga(t),
            n(),
            clearTimeout(l.current),
            l.current = setTimeout((function() {
                a(!1)
            }
            ), 2e3)
        }
        ,
        className: "CopyEmbedCodeButton_module_copyEmbedCodeButton__9ab4105c"
    }, o), {}, {
        children: i ? "Copiado!" : "Copiar"
    }))
}
;
const lh = ({visible: e}) => {
    const t = Vv((e => e.embed.allowEmbedShare))
      , n = Vv((e => e.embed.embedCode))
      , o = Vv((e => e.embed.videoUrl))
      , i = Vv((e => e.displayList.outro))
      , r = Vv((e => e.embed.embedOnlyShare))
      , a = qp((e => e.bigPicture))
      , l = Ve(null)
      , s = {
        title: "Incorporação",
        subtitle: "Adicione este vídeo ao seu site com o código de incorporação abaixo.",
        customize: `<a href="${o}#embed" target="_blank" rel="noopener" aria-describedby="${oa.NEW_WINDOW_DESCRIPTION}"> Personalize esta incorporação </a> no Vimeo`
    }
      , c = Aa("EmbedShare_module_embedShareContainer__ce226e34", r && "EmbedShare_module_embedOnlyShare__ce226e34", !e && "EmbedShare_module_hidden__ce226e34")
      , d = Be((e => {
        const t = i ? "end_screen" : "share_overlay";
        a.sendEvent(Xl.COPY_VIDEO_EMBED_CODE, {
            location: `player_embed_${t}_${e}`,
            path: window.location.pathname
        })
    }
    ), [i, a]);
    return ke(( () => {
        l.current && l.current.setSelectionRange(0, n.length)
    }
    ), [n]),
    t && He($e, {
        duration: 200,
        alwaysMounted: !0,
        in: e,
        styles: Ac("translateX(125%)", "translateX(-17%)"),
        children: He("section", {
            className: c,
            children: He("div", {
                children: [He(Lf, {
                    element: "h1",
                    color: vc.WHITE,
                    size: pc.XL,
                    className: "EmbedShare_module_embedShareTitle__ce226e34",
                    children: s.title
                }), He(Lf, {
                    element: "p",
                    color: vc.WHITE,
                    className: "EmbedShare_module_embedShareSubtitle__ce226e34",
                    size: pc.MD,
                    containsMarkup: !0,
                    children: s.subtitle
                }), He("div", {
                    className: "EmbedShare_module_embedShareEmbedCode__ce226e34",
                    children: [He("div", {
                        children: He("input", {
                            onClick: e => {
                                e.currentTarget.select()
                            }
                            ,
                            onCut: () => d("keyboard"),
                            onCopy: () => d("keyboard"),
                            className: "EmbedShare_module_embedInput__ce226e34",
                            readOnly: !0,
                            "aria-readonly": "true",
                            value: n,
                            ref: l
                        })
                    }), He(ah, {
                        embedCode: n,
                        onClick: () => d("button")
                    })]
                }), He(Lf, {
                    element: "p",
                    size: pc.MD,
                    className: "shared_module_shareFootnote__360a097f EmbedShare_module_shareFootnote__ce226e34",
                    containsMarkup: !0,
                    children: s.customize
                })]
            })
        })
    })
}
;
const sh = {
    facebook: Wp.FACEBOOK,
    twitter: Wp.TWITTER,
    email: Wp.EMAIL,
    embed: Wp.EMBED
}
  , ch = {
    facebook: go,
    twitter: bo,
    email: Co,
    embed: po
}
  , dh = {
    facebook: "Compartilhar no Facebook",
    twitter: "Compartilhar no Twitter",
    email: "Compartilhe via Email",
    embed: "Obter código incorporado"
}
  , uh = Ke(( ({destination: e, onClick: t, startTime: n, endTime: o, url: i}, r) => {
    const a = Vv((e => e.title.title))
      , l = Vv((e => e.title.ownerName))
      , s = Vv((e => e.embed.videoUrl))
      , c = Vv((e => e.embed.playerShareUrl))
      , d = Vv((e => e.embed.videoUnlistedHash))
      , u = Vv((e => e.events))
      , _ = {
        emailSubject: "Confira “" + a + "” de " + l + " no Vimeo",
        emailBody: "Confira “" + a + "” de " + l + " no Vimeo.\n\nO vídeo está disponível para que você tenha o prazer de assisti-lo em " + Nl(i, hl.SHARE) + "\n\nSe você gostar do vídeo, não se esqueça de compartilhá-lo também!\n\nO Vimeo está repleto de vídeos incríveis. Veja mais em https://vimeo.com."
    }
      , p = Be((e => {
        if ("email" === e)
            return `mailto:?subject=${encodeURIComponent(_.emailSubject)}&body=${encodeURIComponent(_.emailBody)}`;
        if ("embed" === e)
            return `${s}#share`;
        let t = Nl(`${c}/${e}`, hl.SHARE);
        return d && (t = Vl(t, "h", d)),
        (n || o) && (t = Yl(t, n, o),
        t = t.replace("#", t.includes("?") ? "&" : "?")),
        t
    }
    ), [c, d, s, _.emailBody, _.emailSubject, n, o])
      , m = Be((n => {
        n.preventDefault(),
        u.fire(ch[e], p(e)),
        t(e, n.currentTarget.href)
    }
    ), [u, t]);
    return He(Wv, {
        "data-social-share-button": !0,
        ref: r,
        className: "SocialShareLink_module_shareButton__cb9db123",
        role: "button",
        href: p(e),
        onClick: m,
        ariaLabel: dh[e],
        children: He(zv, {
            name: sh[e]
        })
    })
}
));
var _h = "SocialShare_module_hidden__241f1ad7"
  , ph = "SocialShare_module_shareButtonItem__241f1ad7"
  , mh = "SegmentShareInputs_module_inputWrapper__d711f219";
const vh = ({id: e, label: t, value: n, className: o="", disabled: i=!1, invalid: r=!1, useEnd: a=!1, errorId: l, onChange: s, onBlur: c}) => {
    const d = Vv((e => e.playback.currentTime))
      , u = Vv((e => e.playback.duration))
      , [_,p] = Me("")
      , [m,v] = Me(!1)
      , f = Ve(null);
    ke(( () => {
        m || p(null != n ? Ya(n) : "")
    }
    ), [n, m]),
    ke(( () => {
        var e;
        a || i || (null == (e = f.current) || e.focus(),
        p(Ya(d)))
    }
    ), [i, a, d, u]);
    let h = "";
    return a || (h = Ya(d)),
    He("div", {
        className: o,
        children: [He("input", {
            ref: f,
            id: e,
            type: "text",
            className: "TimeInput_module_segmentShareInput__87e7fee4",
            value: _,
            inputMode: "numeric",
            pattern: "[0-9:]*",
            placeholder: h,
            disabled: i,
            tabIndex: i ? -1 : 0,
            onFocus: () => v(!0),
            onBlur: () => {
                v(!1);
                const e = Ga(_);
                if (null === e)
                    return;
                const t = Ya(e);
                p(t),
                c(e)
            }
            ,
            onChange: e => {
                const t = (e => {
                    const t = e.replace(/\D/g, "");
                    if (!t)
                        return "00:00";
                    const n = parseInt(t, 10).toString().slice(-6).padStart(6, "0")
                      , o = n.slice(0, 2)
                      , i = n.slice(2, 4)
                      , r = n.slice(4, 6);
                    return parseInt(o, 10) > 0 ? `${o}:${i}:${r}` : `${i}:${r}`
                }
                )(e.target.value);
                e.currentTarget.value = t,
                p(t),
                s(Ga(t))
            }
            ,
            "aria-invalid": r,
            "aria-describedby": l,
            "aria-labelledby": e
        }), He("label", {
            htmlFor: e,
            id: e,
            className: "TimeInput_module_floatingLabel__87e7fee4 " + (!a || _ || m ? "" : "TimeInput_module_inline__87e7fee4"),
            children: t
        })]
    })
}
  , fh = ({setTimeParams: e, onErrorChange: t}) => {
    const n = Vv((e => e.playback.currentTime))
      , o = Vv((e => e.playback.duration))
      , [i,r] = Me(!1)
      , [a,l] = Me(null)
      , [s,c] = Me(null)
      , [d,u] = Me("")
      , [_,p] = Me("")
      , m = {
        checkboxLabel: i ? "Desativar os tempos de início e fim ao compartilhar" : "Selecione os tempos de início e fim para compartilhar",
        startTimeLabel: "Iniciar",
        endTimeLabel: "Fim",
        errors: {
            startMustBeBeforeEnd: "O início deve ser anterior ao fim",
            startMustBeBeforeVideoEnd: "O início deve ser anterior ao término do vídeo",
            endMustBeBeforeVideoEnd: "O fim deve ser anterior ao término do vídeo",
            endMustBeAfterStart: "O fim deve ser posterior ao início"
        }
    }
      , v = d ? `${pa.START_INPUT}-error` : `${pa.END_INPUT}-error`;
    ke(( () => {
        t(!!d || !!_)
    }
    ), [d, _, t]);
    const f = Be(( (t, n, o=i) => {
        o ? e(t, null !== n && n > 0 ? n : null) : e(null, null)
    }
    ), [i, e, o])
      , h = Be(( () => {
        r((t => {
            const o = !t;
            return o ? f(n, null, o) : (l(null),
            c(null),
            u(""),
            p(""),
            e(null, null)),
            o
        }
        ))
    }
    ), [n, e, f])
      , E = Be(( (e, t, n) => {
        const {startTimeIsValid: i, endTimeIsValid: r} = ( (e, t, n) => {
            const o = null == e
              , i = null == t
              , r = o || i || t > e;
            return {
                startTimeIsValid: o || (o || e >= 0 && e < n) && r,
                endTimeIsValid: i || (i || t > 0 && t <= n) && r
            }
        }
        )(e, t, o);
        return u(""),
        p(""),
        null !== e && e >= o ? u(m.errors.startMustBeBeforeVideoEnd) : null !== t && t > o ? p(m.errors.endMustBeBeforeVideoEnd) : null !== e && null !== t && e >= t && u("start" === n ? m.errors.startMustBeBeforeEnd : m.errors.endMustBeAfterStart),
        {
            startTimeIsValid: i,
            endTimeIsValid: r
        }
    }
    ), [o, m.errors])
      , g = Be(( (e, t) => {
        l((n => (c((o => {
            const i = "start" === t ? e : n
              , r = "end" === t ? e : o
              , {startTimeIsValid: a, endTimeIsValid: l} = E(i, r, t);
            return f(a ? i : null, l ? r : null),
            r
        }
        )),
        "start" === t ? e : n)))
    }
    ), [f, E])
      , b = Be(( (e, t) => {
        let o = a
          , i = s;
        "start" === t ? o = e : i = e;
        const {startTimeIsValid: r, endTimeIsValid: d} = E(o, i, t)
          , u = "start" !== t || r ? o : n
          , _ = "end" !== t || d ? i : null;
        l(u),
        c(_),
        E(u, _, t),
        f(u, _)
    }
    ), [a, s, n, f, E])
      , C = et(( () => P(g, 300)), [g]);
    return ke(( () => () => C.cancel()), [C]),
    He("div", {
        className: "SegmentShareInputs_module_segmentShareWrapper__d711f219",
        children: [He("div", {
            "data-segment-share-checkbox": !0,
            role: "checkbox",
            "aria-checked": i,
            "aria-label": m.checkboxLabel,
            tabIndex: 0,
            className: "SegmentShareInputs_module_checkboxContainer__d711f219",
            onClick: h,
            onKeyPress: h,
            children: He("span", {
                className: "SegmentShareInputs_module_customCheckbox__d711f219 " + (i ? "SegmentShareInputs_module_checked__d711f219" : "")
            })
        }), He("div", {
            className: "SegmentShareInputs_module_inputWithError__d711f219",
            children: [He(vh, {
                id: pa.START_INPUT,
                label: m.startTimeLabel,
                value: i ? a : null,
                className: mh,
                disabled: !i,
                onChange: e => C(e, "start"),
                onBlur: e => b(e, "start"),
                invalid: !!d,
                errorId: v
            }), He(vh, {
                id: pa.END_INPUT,
                label: m.endTimeLabel,
                value: i ? s : null,
                className: mh,
                disabled: !i,
                onChange: e => C(e, "end"),
                onBlur: e => b(e, "end"),
                useEnd: !0,
                invalid: !!_,
                errorId: v
            }), (d || _) && He("span", {
                id: v,
                className: "SegmentShareInputs_module_errorMessage__d711f219",
                children: d || _
            })]
        })]
    })
}
  , hh = ({linkUrl: e, className: t}) => {
    const [n,o] = Me(!1);
    return He(Df, {
        linkUrl: e,
        className: t,
        text: n ? "Copiado!" : "Copiar",
        setDisplayLinkCopied: o
    })
}
  , Eh = ({visible: e, onEmbedClick: t}) => {
    const n = Vv((e => e.embed.shareUrl))
      , o = Vv((e => e.embed.allowEmbedShare))
      , i = Vv((e => e.embed.flags.segment_sharing))
      , r = Vv((e => e.appearance.playerBreakpoint))
      , a = Vv((e => e.appearance.playerSizeMode))
      , l = Vv((e => e.bigPicture))
      , s = Vv((e => e.playback.canSeekForward))
      , c = Ve(null)
      , d = Ve(null)
      , [u,_] = Me(null)
      , [p,m] = Me(null)
      , [v,f] = Me(!1)
      , h = i && e && a !== sl.TINY && s
      , E = r !== sc.XXS && r !== sc.XS || !v || !h;
    let g = n;
    (u || p) && (g = Yl(g, u, p));
    const b = Nl(g, hl.SHARE)
      , C = v && (r === sc.XXS || r === sc.XS)
      , T = Aa("SocialShare_module_shareButtons__241f1ad7", C && _h)
      , y = Aa("SocialShare_module_socialShareContainer__241f1ad7", !e && _h)
      , L = (e, n) => {
        l.sendEvent(Xl.SELECT_PLAYER_SHARE_COMPLETE, {
            ab_group: null
        }, {
            [Zl.WEB]: {
                target: null,
                target_path: n,
                copy: e
            },
            [Zl.PRODUCT_ANALYTICS]: {
                flow: "share_video",
                element: "icon",
                copy: e
            }
        }),
        "embed" !== e ? "email" !== e ? hr(n, e, {
            width: 600,
            height: 600
        }) : window.top.location = n : null == t || t()
    }
    ;
    return He($e, {
        duration: 200,
        alwaysMounted: !0,
        in: e,
        styles: Ac(),
        children: He("section", {
            className: y,
            children: [He(Lf, {
                element: "h1",
                color: vc.WHITE,
                className: "SocialShare_module_shareTitle__241f1ad7",
                children: "Compartilhar"
            }), g && He("div", {
                className: "SocialShare_module_linkWrapper__241f1ad7",
                children: [He(Wv, {
                    "data-social-share-url": !0,
                    className: "SocialShare_module_clipUrl__241f1ad7",
                    href: b,
                    children: g
                }), He(hh, {
                    linkUrl: b,
                    className: "SocialShare_module_copyLinkButton__241f1ad7"
                })]
            }), He("div", {
                className: "SocialShare_module_shareOptions__241f1ad7",
                children: [h && He(fh, {
                    setTimeParams: (e, t) => {
                        _(e),
                        m(t)
                    }
                    ,
                    onErrorChange: f
                }), He(Hv, {
                    visible: E,
                    children: He("ul", {
                        className: T,
                        children: [He("li", {
                            className: ph,
                            children: He(uh, {
                                destination: "facebook",
                                onClick: L,
                                ref: c,
                                startTime: u,
                                endTime: p,
                                url: g
                            })
                        }), He("li", {
                            className: ph,
                            children: He(uh, {
                                destination: "twitter",
                                onClick: L,
                                startTime: u,
                                endTime: p,
                                url: g
                            })
                        }), g && He("li", {
                            className: ph,
                            children: He(uh, {
                                destination: "email",
                                onClick: L,
                                startTime: u,
                                endTime: p,
                                url: g
                            })
                        }), o && He("li", {
                            className: ph,
                            children: He(uh, {
                                onClick: L,
                                destination: "embed",
                                ref: d,
                                startTime: u,
                                endTime: p,
                                url: g
                            })
                        })]
                    })
                })]
            })]
        })
    })
}
;
const gh = ({onEmbedShareVisibilityChange: e}) => {
    const t = Vv((e => e.embed.embedOnlyShare))
      , [n,o] = Me(t)
      , i = Aa("Share_module_backButton__b91002f4", n && "Share_module_visible__b91002f4");
    return ke((function() {
        t !== n && o(t)
    }
    ), [t]),
    ke((function() {
        null == e || e()
    }
    ), [n]),
    He(je, {
        children: [He("div", {
            className: "Share_module_shareWrapper__b91002f4",
            children: [He(Eh, {
                visible: !n,
                onEmbedClick: () => o(!0)
            }), He(lh, {
                visible: n
            })]
        }), !t && He(Nf, r(r({
            className: i,
            onClick: () => o(!1),
            "aria-label": "Voltar",
            tabIndex: n ? 0 : -1
        }, hf), {}, {
            children: He(zv, {
                className: "Share_module_backButtonIcon__b91002f4",
                name: Wp.PREVIOUS
            })
        }))]
    })
}
;
const bh = {
    enter: {
        opacity: 0,
        animation: "wiggle 300ms linear 1"
    },
    enterActive: {
        opacity: 1,
        transition: "opacity 300ms",
        animation: "wiggle 300ms linear 1"
    },
    enterDone: {
        opacity: 1
    },
    exit: {
        opacity: 1
    },
    exitActive: {
        opacity: 0,
        transition: "opacity 300ms"
    },
    exitDone: {
        display: "none"
    }
}
  , Ch = ({message: e, visible: t, wrapperEl: n}) => {
    const [o,i] = Me(t)
      , r = n && pr(n);
    return ke(( () => {
        let e;
        return clearTimeout(e),
        t ? (i(!0),
        e = setTimeout(( () => {
            i(!1)
        }
        ), 5e3)) : i(!1),
        () => clearTimeout(e)
    }
    ), [t]),
    He($e, {
        in: o,
        styles: bh,
        children: He("div", {
            className: "ValidationBubble_module_validationBubble__6b620843",
            style: {
                top: (null == r ? void 0 : r.height) + 4 + "px"
            },
            children: He(Lf, {
                weight: mc.BOLD,
                className: "ValidationBubble_module_message__6b620843",
                children: e
            })
        })
    })
}
  , Th = () => He(yh, {
    children: He(Oh, {
        large: !0,
        label: "Enviar log de erros"
    })
});
const yh = ({children: e}) => {
    const t = qp((e => e.error.title))
      , n = qp((e => e.error.message));
    return He("div", {
        className: "BaseError_module_error__896e096f",
        "aria-live": "assertive",
        role: "alert",
        "data-error": !0,
        children: [t && He(Lf, {
            element: "h1",
            className: "BaseError_module_header__896e096f",
            weight: mc.BOLD,
            children: t
        }), n && He(Lf, {
            className: "BaseError_module_description__896e096f",
            weight: mc.NORMAL,
            containsMarkup: !0,
            children: n
        }), e]
    })
}
;
const Lh = () => {
    const e = Vv((e => e.setOverlay))
      , t = Ea((t => {
        t.preventDefault(),
        e("purpose", Ba.EMPTY)
    }
    ));
    return He("button", r(r(r({
        className: `CloseOverlayButton_module_closeOverlayButton__74aa447b ${Sf.focusableButton}`,
        "aria-label": "Fechar sobreposição"
    }, hf), t), {}, {
        "data-close-overlay": !0,
        children: He(zv, {
            name: Wp.CLOSE
        })
    }))
}
;
const Ah = ({children: e, visible: t, style: n}) => {
    const o = Ve(null)
      , i = Vv((e => e.setOverlay))
      , r = Vv((e => e.overlay.purpose))
      , a = Vv((e => e.overlay.showCloseButton))
      , l = Vv((e => e.overlay.overlayElementsUpdatedCount))
      , s = Qe(e).length > 0
      , {onFocus: c, focusFirstItem: d} = Up({
        parentRef: o,
        isActive: t && s,
        onEscape: a ? () => i("purpose", Ba.EMPTY) : void 0
    })
      , u = Aa("OverlayBase_module_overlay__42ef25fe", t && "OverlayBase_module_visible__42ef25fe");
    return ke((function() {
        d()
    }
    ), [l, d]),
    ke((function() {
        !xa(r) && t && d()
    }
    ), [r, t, d]),
    He("div", {
        ref: o,
        onFocus: c,
        className: "OverlayBase_module_overlayWrapper__42ef25fe " + (t ? "" : "OverlayBase_module_hidden__42ef25fe"),
        role: a ? "dialog" : "alert",
        "aria-modal": a ? "true" : "false",
        "aria-labelledby": oa.VP_OVERLAY_LABELLEDBY,
        "data-content-area-sibling-eligible": !0,
        style: n,
        "data-overlay": !0,
        children: [He("div", {
            className: "OverlayBase_module_overlayCell__42ef25fe",
            children: He("div", {
                className: u,
                children: e
            })
        }), a && He("nav", {
            className: "OverlayBase_module_overlayNav__42ef25fe",
            children: He(Lh, {})
        })]
    })
}
;
let Sh;
function Ih() {}
const Oh = ({onSendSuccess: e, large: t, label: n}) => {
    const o = Vv((e => e.debugCollector))
      , [i,r] = Me(!1)
      , [a,l] = Me(!1)
      , s = function(e) {
        return function() {
            for (var t = [], n = 0; n < arguments.length; n++)
                t[n] = arguments[n];
            try {
                return Promise.resolve(e.apply(this, t))
            } catch (He) {
                return Promise.reject(He)
            }
        }
    }((function() {
        return clearTimeout(Sh),
        function(e) {
            if (e && e.then)
                return e.then(Ih)
        }(function(t, n) {
            try {
                var i = function(e, t) {
                    try {
                        var n = e()
                    } catch (He) {
                        return t(He)
                    }
                    return n && n.then ? n.then(void 0, t) : n
                }((function() {
                    return function(e, t) {
                        return e && e.then || (e = Promise.resolve(e)),
                        t ? e.then(t) : e
                    }(o.sendDebugPayload(), (function({ID: t}) {
                        e && e(t),
                        r(!0)
                    }
                    ))
                }
                ), (function() {
                    l(!0)
                }
                ))
            } catch (He) {
                return n(!0, He)
            }
            return i && i.then ? i.then(n.bind(null, !1), n.bind(null, !0)) : n(!1, i)
        }(0, (function(e, t) {
            return Sh = setTimeout(( () => {
                clearTimeout(Sh),
                r(!1),
                l(!1)
            }
            ), 1500),
            function(e, t) {
                if (e)
                    throw t;
                return t
            }(e, t)
        }
        )))
    }
    ));
    let c = null != n ? n : "Send Debug Payload";
    return i ? c = "Sent" : a && (c = "Something Went Wrong"),
    He(Nf, {
        className: `SendDebugButton_module_button__e51d0bfb ${t && "SendDebugButton_module_large__e51d0bfb"}`,
        onClick: s,
        "data-test-id": "send-debug-button",
        children: c
    })
}
  , Ph = ["label", "icon", "onClick", "className", "children"]
  , Rh = Ke(( (e, t) => {
    let {label: n, icon: o, onClick: i, className: a="", children: l} = e
      , s = v(e, Ph);
    const c = Vv((e => e.displayList.sideDock));
    return He(Nf, r(r({
        tabIndex: c ? 0 : -1,
        ref: t,
        size: cc.SM,
        color: dc.PRIMARY,
        icon: o,
        iconSize: cc.SM,
        "aria-label": n,
        onClick: i,
        className: a
    }, s), {}, {
        children: l
    }))
}
))
  , Nh = () => {
    const {enabled: e, icon: t, label: n, onSelect: o} = $p();
    return e && He(Fv, {
        text: n,
        children: He(Rh, {
            label: n,
            onClick: o,
            icon: He(zv, {
                name: t,
                focusable: "false"
            })
        })
    })
}
  , Dh = () => {
    const e = Vv((e => e.user.liked))
      , {label: t, ariaLabel: n, enabled: o, icon: i, onSelect: r} = vm();
    return o && He(Fv, {
        text: t,
        children: He(Rh, {
            label: n,
            className: ta.LIKE_BUTTON,
            on: e,
            icon: He(zv, {
                name: i,
                className: ea.LIKE_ICON,
                focusable: "false"
            }),
            "data-like-button": !0,
            onClick: r
        })
    })
}
;
const wh = () => {
    const {label: e, icon: t, onSelect: n, enabled: o} = hm();
    return o && He(Fv, {
        text: e,
        children: He(Rh, {
            label: e,
            "data-share-button": !0,
            onClick: n,
            icon: He(zv, {
                name: t,
                className: "share-icon ShareButton_module_shareIcon__e4957da4",
                focusable: "false"
            })
        })
    })
}
;
const kh = () => {
    const e = Vv((e => e.vod.purchased))
      , t = Vv((e => e.vod.isExpiring))
      , {onSelect: n, enabled: o, icon: i, label: a} = Em()
      , l = Ea(n);
    return o && He("div", r(r({}, l), {}, {
        className: "VODButton_module_vodButtonContainer__33b65469 " + (t ? "VODButton_module_expiring__33b65469" : ""),
        "data-vod-expiring": t,
        "data-vod-purchased": e,
        "data-vod-button": !0,
        children: He(Nf, {
            size: cc.SM,
            color: dc.PRIMARY,
            iconPosition: uc.RIGHT,
            className: Aa(ta.VOD_BUTTON, "VODButton_module_vodButton__33b65469"),
            "data-vod-button": !0,
            icon: He(zv, {
                name: i,
                className: Aa("VODButton_module_icon__33b65469"),
                "data-vod-icon": !0
            }),
            iconSize: cc.SM,
            children: He("span", {
                "data-vod-button-label": !0,
                children: a
            })
        })
    }))
}
  , Mh = () => {
    const e = Vv((e => e.user.watchLater))
      , {enabled: t, label: n, ariaLabel: o, onSelect: i, icon: r} = bm();
    return t && He(Fv, {
        text: n,
        children: He(Rh, {
            label: o,
            className: ta.WATCH_LATER_BUTTON,
            on: e,
            onClick: i,
            icon: He(zv, {
                name: r,
                className: ea.WATCH_LATER_ICON,
                focusable: "false"
            }),
            "data-watch-later-button": !0
        })
    })
}
;
var Vh = "AIButton_module_button__e739ab41";
const Bh = () => {
    const [e,t] = Me(!1)
      , [n,o] = Me(!1)
      , i = Ve(null)
      , a = Vv((e => e.displayList.aiWidget))
      , l = Ve(null)
      , s = Ve(!1)
      , {label: c, onSelect: d, enabled: u, icon: _} = Yp()
      , p = a ? [ra.AI_WIDGET_ID, oa.RIGHT_CONTENT_AREA].join(" ") : oa.RIGHT_CONTENT_AREA;
    ke(( () => {
        function e() {
            document.activeElement.id === ra.AI_WIDGET_ID && (s.current = !0)
        }
        return window.addEventListener("blur", e),
        () => {
            window.removeEventListener("blur", e)
        }
    }
    ), []),
    yp("Tab", (e => {
        const t = document.activeElement === document.body;
        var n;
        s.current && t && (e.preventDefault(),
        s.current = !1,
        null == (n = l.current) || n.focus())
    }
    ));
    const m = () => {
        clearTimeout(i.current),
        t(!1),
        o(!0)
    }
      , v = () => {
        clearTimeout(i.current),
        o(!1),
        t(!0),
        i.current = setTimeout((function() {
            t(!1)
        }
        ), 420)
    }
      , f = Aa(Vh, n && "AIButton_module_transitionIn__e739ab41", e && "AIButton_module_transitionOut__e739ab41")
      , h = {
        backgroundColor: "rgb(0,0,0,0.9)",
        transitionProperty: n || e ? "background-position" : "none"
    };
    return u && He(je, {
        children: [He("style", {
            children: `\n                    .${Vh} {\n                        --shimmer-speed-in: 450ms;\n                        --shimmer-speed-out: 420ms;\n                    }\n                `
        }), He(Fv, {
            text: c,
            children: He(Rh, r({
                label: c,
                "data-ai-button": !0,
                onClick: d,
                ref: l,
                className: f,
                "aria-expanded": a,
                "aria-controls": p,
                "aria-haspopup": "true",
                onFocus: m,
                onBlur: v,
                onPointerEnter: e => {
                    "mouse" === e.pointerType && m()
                }
                ,
                onPointerLeave: e => {
                    "mouse" === e.pointerType && v()
                }
                ,
                style: h,
                icon: He(zv, {
                    fill: "#fff",
                    name: _,
                    focusable: "false",
                    className: "AIButton_module_icon__e739ab41"
                })
            }, hf))
        })]
    })
}
  , xh = ({isMenuDisplayed: e, setMenuDisplayed: t, buttonRef: n}) => {
    const o = Tm()
      , i = "Mais opções"
      , r = Object.keys(o).filter((e => o[e].enabled)).map((e => {
        const t = o[e];
        return {
            id: e,
            label: t.label,
            icon: t.icon
        }
    }
    ));
    return He(Jv, {
        type: fp.SIDEDOCK,
        ariaLabel: i,
        isMenuDisplayed: e,
        setMenuDisplayed: t,
        panel: hp.SIDEDOCK,
        panelContent: He(uf, {
            items: r,
            onSelect: e => {
                const t = e.currentTarget.dataset.id;
                (0,
                o[t].onSelect)(e)
            }
        }),
        headerContent: He(of, {
            title: i,
            onClose: () => t(!1),
            forceModalMenu: !0
        }),
        forceModalMenu: !0,
        buttonRef: n
    })
}
  , Uh = Ke(( ({onClick: e, isMenuDisplayed: t}, n) => {
    const o = Tm()
      , i = "Mais opções";
    return Object.values(o).filter((e => e.enabled)).length ? He(Fv, {
        text: i,
        children: He(Rh, {
            ref: n,
            label: i,
            onClick: e,
            icon: He(zv, {
                name: Wp.VERTICAL_ELLIPSIS,
                focusable: "false"
            }),
            "aria-haspopup": "dialog",
            ariaExpanded: t
        })
    }) : null
}
))
  , Hh = () => {
    const e = Ve(null)
      , t = Vv((e => e.displayList.sideDock))
      , n = Vv((e => e.appearance.fullscreen))
      , o = Vv((e => e.displayList.outro))
      , i = Vv((e => e.vod.purchased))
      , a = Vv((e => e.displayList.menu))
      , l = Vv((e => e.setAppearance))
      , s = Vv((e => e.setDisplayList))
      , c = Em()
      , d = Dp(hc.SIDE_DOCK_MENU)
      , [u,_] = Me(!1)
      , p = e => {
        s("menu", e),
        _(e)
    }
    ;
    a || _(!1);
    const m = {
        className: Aa(ea.VP_SIDEDOCK, "SideDock_module_root__eeb5e08f", t && "SideDock_module_visible__eeb5e08f", o && "SideDock_module_outroVisible__eeb5e08f", n && "SideDock_module_fullscreen__eeb5e08f"),
        onPointerEnter: () => l("mousedOverSidedock", !0),
        onMouseEnter: () => l("mousedOverSidedock", !0),
        onPointerLeave: () => l("mousedOverSidedock", !1),
        onMouseLeave: () => l("mousedOverSidedock", !1)
    };
    return He(tf, {
        children: [He("div", r(r({}, m), {}, {
            "data-sidedock": !0,
            children: [c.enabled && !i && He(kh, {}), He(Hv, {
                visible: t,
                children: He("div", {
                    className: "SideDock_module_sidedockInner__eeb5e08f",
                    "data-sidedock-inner": !0,
                    children: d ? He(Uh, {
                        ref: e,
                        onClick: () => p(!0),
                        isMenuDisplayed: u
                    }) : He(je, {
                        children: [c.enabled && i && He(kh, {}), He(Dh, {}), He(Mh, {}), He(Nh, {}), He(wh, {}), He(Bh, {})]
                    })
                })
            })]
        })), d && He(xh, {
            isMenuDisplayed: u,
            setMenuDisplayed: p,
            buttonRef: e
        })]
    })
}
;
const Fh = Object.entries(l_).reduce(( (e, [t,n]) => (e[n] = c_[t],
e)), {})
  , Gh = ({max: e=1, timeSeries: t=[], debugMarkers: n=[]}) => {
    const o = t.length
      , i = o < 100 ? 0 : o - 100
      , r = t[i]
      , a = t[o - 1]
      , l = r ? r.time : 0
      , s = a ? a.time : 0
      , c = t.slice(i).map((t => {
        let n = (t.time - l) / (s - l) * 250
          , o = 14 - 14 * t.value / e;
        return isNaN(o) && (o = 0),
        isNaN(n) && (n = 0),
        `${n},${function(e) {
            return Math.min(Math.max(e, 0), 14)
        }(o)}`
    }
    )).join(" ");
    return He("svg", {
        width: 250,
        height: 14,
        viewBox: "0 0 250 14",
        children: [He("g", {
            children: He("polyline", {
                stroke: "white",
                fill: "none",
                points: c
            })
        }), He("g", {
            children: !!n.length && n.filter((e => e.t >= l && e.t <= s)).map(( (e, t) => {
                let n = (e.t - l) / (s - l) * 250;
                return isNaN(n) && (n = 0),
                He("g", {
                    children: He("line", {
                        className: "BandwidthSeriesDisplay_module_marker__e795ff85",
                        x1: n,
                        y1: "0",
                        x2: n,
                        y2: 14,
                        strokeWidth: "1",
                        stroke: Fh[e.type]
                    })
                }, `${e.t}-${t}`)
            }
            ))
        })]
    })
}
;
const Wh = ({title: e="", value: t}) => He("div", {
    children: [He("dt", {
        children: e
    }), He("dd", {
        children: t
    })]
})
  , Yh = ({payloadId: e, showSessionId: t}) => {
    const n = Vv((e => e.debug.currentScanner))
      , o = Vv((e => e.debug.codec))
      , i = Vv((e => e.debug.isLive))
      , a = Vv((e => e.debug.isDash))
      , l = Vv((e => e.debug.delivery))
      , s = Vv((e => e.debug.resolution))
      , c = Vv((e => e.debug.embedSize))
      , d = Vv((e => e.playback.drm))
      , u = Vv((e => e.playback.drmMode))
      , _ = Vv((e => e.debug.sessionId))
      , p = Vv((e => e.debug.ecdnVendor))
      , m = Vv((e => e.debug.p2pSources))
      , v = Vv((e => e.debug.p2pOffload))
      , f = Vv((e => e.debug.totalFrames))
      , h = Vv((e => e.debug.liveLatency))
      , E = Vv((e => e.debug.currentTime))
      , g = Vv((e => e.debug.bufferEnd))
      , b = Vv((e => e.debug.bufferAhead))
      , C = Vv((e => e.debug.bufferTarget))
      , T = Vv((e => e.debug.presentationDelay))
      , y = Vv((e => e.debug.droppedFrames))
      , L = Vv((e => e.debug.vrHeadsetName))
      , A = Vv((e => e.debug.liveSessionID))
      , S = Vv((e => e.debug.bandwidthKbps))
      , I = Vv((e => e.debug.bandwidthMinKbps))
      , O = Vv((e => e.debug.bandwidthMaxKbps))
      , P = Vv((e => e.debug.separateAudioVideo))
      , R = Vv((e => e.debug.bandwidthSeriesData))
      , N = Vv((e => e.debug.droppedFramesPercent))
      , D = Vv((e => e.debug.clipId))
      , {max: w, debugMarkers: k, timeSeries: M} = R
      , V = n === Pe ? " *" : "";
    return He("dl", {
        className: "DebugValues_module_values__54d9bb7b",
        children: [D && He("div", r(r({}, Ea(( () => {
            ga(`${D}`)
        }
        ))), {}, {
            children: [He("dt", {
                children: "Clip ID:"
            }), He("br", {}), He("dd", {
                className: "DebugValues_module_clipId__54d9bb7b",
                children: D
            })]
        })), !!l && He(Wh, {
            title: "Delivery:",
            value: `${l}${V}`
        }), !!o && He(Wh, {
            title: "Codec:",
            value: o
        }), !!s && He(Wh, {
            title: "Playing:",
            value: s
        }), !!c && He(Wh, {
            title: "Embed Size:",
            value: c
        }), a && He(Wh, {
            title: "Separate AV:",
            value: `${P}`
        }), (a || i) && He(Wh, {
            title: "Dropped Frames:",
            value: `${y} / ${f} - ${N}`
        }), !!L && He(Wh, {
            title: "VR Hardware:",
            value: L
        }), !!p && He(je, {
            children: [He(Wh, {
                title: "eCDN Vendor:",
                value: p
            }), He(Wh, {
                title: "Peers - P2P Delivery:",
                value: `${m} - ${v}`
            })]
        }), d && He(Wh, {
            title: "DRM:",
            value: `${d.toString()} / ${u.toString().replace("sd-", "")}`
        }), i && He(je, {
            children: [!!A && He(Wh, {
                title: "Live Session ID:",
                value: A
            }), He(Wh, {
                title: "Live Latency / Target:",
                value: `${h} / ${T}`
            })]
        }), He(Wh, {
            title: "Playhead / Buffer End:",
            value: `${E} / ${g}`
        }), !!C && He(Wh, {
            title: "Buffer Ahead / Target:",
            value: `${b} / ${C}`
        }), (a || i) && He(je, {
            children: [He(Wh, {
                title: "Bandwidth:",
                value: S
            }), He("div", {
                className: "DebugValues_module_bandwidthMinMax__54d9bb7b",
                children: ["(", He("b", {
                    className: "DebugValues_module_bandwidthMin__54d9bb7b",
                    children: I
                }), He("b", {
                    className: "DebugValues_module_bandwidthMax__54d9bb7b",
                    children: O
                }), ")"]
            }), He("div", {
                className: "DebugValues_module_timeSeries__54d9bb7b",
                children: He(Gh, {
                    max: w,
                    debugMarkers: k,
                    timeSeries: M
                })
            })]
        }), _ && t && He("div", {
            children: [He("dt", {
                children: "Key:"
            }), He("br", {}), He("dd", {
                className: "DebugValues_module_sessionId__54d9bb7b",
                children: _
            })]
        }), e && He("div", {
            children: [He("dt", {
                children: "Debug Key:"
            }), He("br", {}), He("dd", {
                className: "DebugValues_module_payloadId__54d9bb7b",
                children: e
            })]
        })]
    })
}
;
const $h = ["bandwidthSeriesData"];
function Kh() {}
let qh;
const zh = ({onCopyFailed: e}) => {
    const [t,n] = Me(!1)
      , o = Vv((e => e.debug))
      , {bandwidthSeriesData: i} = o
      , r = v(o, $h)
      , a = Ve(null);
    if (!r)
        return;
    const l = function(e) {
        return function() {
            for (var t = [], n = 0; n < arguments.length; n++)
                t[n] = arguments[n];
            try {
                return Promise.resolve(e.apply(this, t))
            } catch (He) {
                return Promise.reject(He)
            }
        }
    }((function() {
        const t = {
            version: 2,
            tpl: r,
            mark: i.debugMarkers
        };
        return clearTimeout(qh),
        function(e) {
            if (e && e.then)
                return e.then(Kh)
        }(function(o, i) {
            try {
                var r = function() {
                    const o = btoa(JSON.stringify(t));
                    return function(e, t) {
                        return void 0 ? t ? t(e) : e : (e && e.then || (e = Promise.resolve(e)),
                        t ? e.then(t) : e)
                    }(ga(o), (function(t) {
                        t ? (n(!0),
                        qh = setTimeout(( () => {
                            clearTimeout(qh),
                            n(!1)
                        }
                        ), 1500)) : e && e(),
                        a.current.focus()
                    }
                    ))
                }()
            } catch (He) {
                return i()
            }
            return r && r.then ? r.then(void 0, i) : r
        }(0, (function() {
            e && e()
        }
        )))
    }
    ));
    return He(Nf, {
        ref: a,
        className: "CopyDebugButton_module_button__2cd3eba3",
        onClick: l,
        children: t ? "Copied" : "Copy Debug Payload"
    })
}
  , jh = () => {
    const e = Vv((e => e.appearance.playerBreakpoint))
      , t = Vv((e => e.displayList.debugPanel))
      , n = Vv((e => e.setDisplayList))
      , o = Vv((e => e.debug.isDNTEnabled))
      , i = Vv((e => e.debug.hideCloseButton))
      , a = Vv((e => e.debug.isCopyDisabled))
      , [l,s] = Me(void 0)
      , [c,d] = Me(!1)
      , u = Ve(null)
      , _ = Ve(null)
      , p = e => n("debugPanel", e)
      , m = !i
      , v = !a
      , f = Aa("DebugPanel_module_root__3b735c63", Sf.roundedBox, (e === sc.XS || e === sc.XXS) && "DebugPanel_module_smallPlayer__3b735c63")
      , {onFocus: h} = Up({
        parentRef: u,
        isActive: t,
        onEscape: () => {
            p(!1)
        }
    });
    return t && He("div", {
        ref: u,
        className: f,
        role: "dialog",
        "aria-label": "Registro de depuração",
        onFocus: h,
        children: [He(Yh, {
            payloadId: l,
            showSessionId: c
        }), v && He("div", {
            className: "DebugPanel_module_buttonWrapper__3b735c63",
            children: [He(zh, {
                onCopyFailed: () => d(!0)
            }), He(Oh, {
                onSendSuccess: e => s(e)
            })]
        }), m && He("button", r(r({}, Ea(( () => p(!1)))), {}, {
            className: "DebugPanel_module_closeButton__3b735c63",
            "aria-label": "Close stats debug panel",
            ref: _,
            children: He(zv, {
                name: Wp.DISMISS_X
            })
        })), !!o && "No Debug Key available as Do Not Track is enabled."]
    })
}
;
const Xh = () => {
    const {link: e, img: t, margin: n, width: o, height: i, name: r, id: a} = Vv((e => e.badge))
      , l = Vv((e => e.setBadge))
      , s = Vv((e => e.displayList.badge))
      , c = "Distintivo " + r
      , d = {};
    return n && Object.assign(d, {
        margin: n
    }),
    He(Hv, {
        visible: s,
        children: He("div", {
            className: "Badge_module_badge__43ce2278",
            style: d,
            "data-badge": !0,
            children: He(Wv, {
                href: e,
                onClick: () => l("id", a),
                targetBlank: !0,
                className: `Badge_module_badgeLink__43ce2278 ${Sf.focusable}`,
                children: He("img", {
                    src: t,
                    width: o,
                    height: i,
                    alt: c
                })
            })
        })
    })
}
;
const Zh = ({clip: e, is360: t, hasHDRNot10Plus: n, hasHDR10Plus: o, hasDolbyVision: i, hasAIContent: r, hasSurroundSound: a, hasAmbosonic: l, channelLayout: s, className: c}) => {
    const d = Aa("TitleTags_module_tag__20a17f3b", c);
    return He("div", {
        className: "TitleTags_module_tagWrapper__20a17f3b",
        children: [e && He("span", {
            className: d,
            children: "Clipe"
        }), t && He("span", {
            className: d,
            children: l ? "360 ambisonic" : "360"
        }), n && He("span", {
            className: d,
            children: "HDR"
        }), o && He("span", {
            className: d,
            children: "HDR10+"
        }), i && He("span", {
            className: `${d} TitleTags_module_dolbyVisionTag__20a17f3b`,
            children: He(zv, {
                name: Wp.DOLBY_VISION
            })
        }), r && He(Wv, {
            href: "https://help.vimeo.com/hc/en-us/articles/25551485186833/",
            className: `${d} TitleTags_module_aiTag__20a17f3b`,
            "data-ai-content-tag": "true",
            children: "Inclui IA"
        }), a && He("span", {
            className: d,
            children: s
        })]
    })
}
;
const Qh = () => {
    const e = Vv((e => e.title.displayTitle))
      , t = Vv((e => e.title.displayPortrait))
      , n = Vv((e => e.title.ownerLinkUrl))
      , o = Vv((e => e.title.targetBlank))
      , i = Vv((e => e.title.portraitImg))
      , a = Vv((e => e.title.titleLinkUrl))
      , l = Vv((e => e.title.title))
      , s = Vv((e => e.title.ownerName))
      , c = Vv((e => e.title.is360))
      , d = Vv((e => e.title.hasHDR))
      , u = Vv((e => e.title.hasHDR10Plus))
      , _ = Vv((e => e.title.hasDolbyVision))
      , p = Vv((e => e.title.channelLayout))
      , m = Vv((e => e.title.bylineLinkUrl))
      , v = Vv((e => e.title.displayByline))
      , f = Vv((e => e.title.hasAIContent))
      , h = "5.1" === p || "7.1" === p
      , E = p.startsWith("ambisonic")
      , g = Vv((e => e.displayList.title))
      , b = Vv((e => e.embed.badge))
      , C = Vv((e => e.displayList.badge))
      , [T,y] = Me(t && !C)
      , L = Vv((e => e.playback.isSegmentedPlaybackEnabled))
      , A = Vv((e => e.bigPicture))
      , S = {
        is360: c,
        hasHDRNot10Plus: d && !u,
        hasHDR10Plus: u,
        hasDolbyVision: _,
        hasAIContent: f,
        hasSurroundSound: h,
        clip: L
    }
      , I = Object.values(S).some(Boolean);
    return ke(( () => {
        let e;
        return !C && t ? e = setTimeout(( () => y(!0)), Lc) : y(!1),
        () => clearTimeout(e)
    }
    ), [C, t]),
    He(je, {
        children: [b && He(Xh, {}), He(Hv, {
            visible: g,
            children: He("div", {
                className: `${ea.VP_TITLE} Title_module_title__2159b884`,
                role: "presentation",
                children: He("header", {
                    className: "Title_module_header__2159b884",
                    role: "presentation",
                    children: [T && He("div", {
                        className: "Title_module_portrait__2159b884",
                        children: He(Wv, {
                            href: n,
                            targetBlank: o,
                            variant: "minimal",
                            className: Aa("Title_module_portraitLink__2159b884", Sf.focusableCircle),
                            tabIndex: g ? 0 : -1,
                            onClick: () => A.sendEvent(Xl.SELECT_PLAYER_PROFILE_PHOTO, {}, {
                                [Zl.WEB]: {
                                    target: "profile page",
                                    target_path: n,
                                    copy: null
                                },
                                [Zl.PRODUCT_ANALYTICS]: {
                                    flow: "profile_page_from_embed_player",
                                    element: "icon",
                                    copy: "portrait"
                                }
                            }),
                            children: He("img", {
                                src: i,
                                alt: "Link para o perfil do proprietário do vídeo",
                                width: "60",
                                height: "60",
                                "data-trackClick": It
                            })
                        })
                    }), He("div", {
                        className: "Title_module_headers__2159b884",
                        children: [e && He("div", {
                            className: "Title_module_titleWrapper__2159b884",
                            children: [He(Wv, {
                                href: a,
                                targetBlank: o,
                                "data-track-click": At,
                                variant: "minimal",
                                className: Aa("Title_module_titleLink__2159b884", Sf.focusable),
                                tabIndex: g ? 0 : -1,
                                "aria-labelledby": la.TITLE_TEXT,
                                onClick: () => A.sendEvent(Xl.SELECT_PLAYER_TITLE, {}, {
                                    [Zl.WEB]: {
                                        target: "viewer home",
                                        target_path: a,
                                        copy: l
                                    },
                                    [Zl.PRODUCT_ANALYTICS]: {
                                        flow: "viewer_home_from_embed_player",
                                        element: "button",
                                        copy: "title"
                                    }
                                })
                            }), He("div", {
                                className: "Title_module_textAndTagsWrapper__2159b884",
                                "data-title-tags": !!I || void 0,
                                children: [He(Lf, {
                                    id: la.TITLE_TEXT,
                                    className: Aa("Title_module_titleText__2159b884"),
                                    children: l
                                }), He(Zh, r(r({}, S), {}, {
                                    hasAmbosonic: E,
                                    channelLayout: p,
                                    className: "Title_module_titleTag__2159b884"
                                }))]
                            })]
                        }), v && He(Wv, {
                            href: m,
                            targetBlank: o,
                            variant: "minimal",
                            className: Aa("Title_module_subtitle__2159b884", Sf.focusable),
                            tabIndex: g ? 0 : -1,
                            onClick: () => A.sendEvent(Xl.SELECT_PLAYER_BYLINE, {}, {
                                [Zl.WEB]: {
                                    target: "profile page",
                                    target_path: m,
                                    copy: s
                                },
                                [Zl.PRODUCT_ANALYTICS]: {
                                    flow: "profile_page_from_embed_player",
                                    element: "button",
                                    copy: "byline"
                                }
                            }),
                            children: He(Lf, {
                                children: s
                            })
                        })]
                    })]
                })
            })
        })]
    })
}
;
var Jh = "Card_module_text__924d992f";
const eE = ({id: e, timecode: t, className: n, teaser: o, url: i, imageUrl: r, headline: a, inView: l}) => {
    const s = Vv((e => e.appearance.isVerticalVideo))
      , c = Vv((e => e.setCards))
      , d = Vv((e => e.setPlayback))
      , u = () => {
        c("hoveredCard", null),
        c("cardPressed", e),
        i && d("paused", !0)
    }
      , _ = Aa("Card_module_card__924d992f", n, l && "Card_module_active__924d992f", r && "Card_module_hasThumbnail__924d992f", s && "Card_module_vertical__924d992f");
    return He("div", {
        className: _,
        onMouseEnter: () => c("hoveredCard", t),
        onMouseLeave: () => c("hoveredCard", null),
        onClick: u,
        onKeyUp: e => {
            "Enter" === e.key && u()
        }
        ,
        role: "link",
        tabIndex: -1,
        "aria-hidden": !l,
        children: He(Wv, {
            href: i,
            className: "Card_module_inner__924d992f",
            tabIndex: l ? 0 : -1,
            children: [!!r && He("div", {
                className: "Card_module_imageWrap__924d992f",
                children: He("img", {
                    className: "Card_module_image__924d992f",
                    src: r,
                    alt: ""
                })
            }), He("div", {
                className: "Card_module_body__924d992f",
                children: [He(Lf, {
                    size: pc.MD,
                    className: Aa(Jh, "Card_module_title__924d992f"),
                    color: vc.WHITE,
                    children: a
                }), !!o && He(Lf, {
                    weight: mc.NORMAL,
                    element: "p",
                    className: `${Jh} Card_module_detail__924d992f`,
                    color: vc.WHITE,
                    children: o
                })]
            }), !!i && He("div", {
                className: "Card_module_popOutWrapper__924d992f",
                children: He(zv, {
                    name: Wp.POP_OUT,
                    className: "Card_module_popOut__924d992f"
                })
            })]
        })
    })
}
;
const tE = () => {
    const e = Vv((e => e.cards.cardsMap))
      , t = Vv((e => e.cards.displayedCard))
      , n = Vv((e => e.displayList.cards))
      , o = Vv((e => e.displayList.fullPlayerElement))
      , i = e => t === e && !o;
    return n && He("div", {
        className: "Cards_module_cardsWrapper__19f4ca28",
        children: e.values().map((e => He(eE, {
            id: e.id,
            timecode: e.timecode,
            className: e.className,
            teaser: e.teaser,
            url: e.url,
            imageUrl: e.imageUrl,
            headline: e.headline,
            inView: i(e.timecode)
        }, e.id)))
    })
}
;
const nE = ({show: e}) => {
    const {buffering: t, currentTime: n, loadedTime: o, currentFragment: i} = Vv((e => e.playback))
      , r = Ra(n, i)
      , a = Ra(o, i);
    return e && He("div", {
        className: "TinyProgressBar_module_tinyBar__c04d36b1",
        children: He("svg", {
            className: "TinyProgressBar_module_tinyBarSVG__c04d36b1",
            width: "100%",
            height: "100%",
            viewBox: "0 0 70 40",
            focusable: "false",
            children: [He("defs", {
                children: [He("clipPath", {
                    id: "rounded-border",
                    children: He("rect", {
                        height: "100%",
                        width: "100%",
                        x: "0",
                        y: "0",
                        rx: "5"
                    })
                }), He("pattern", {
                    id: "tiny-buffer",
                    "data-tiny-buffer-pattern": !0,
                    className: "TinyProgressBar_module_bufferPattern__c04d36b1",
                    patternUnits: "userSpaceOnUse",
                    x: "0",
                    y: "0",
                    width: "10",
                    height: "10",
                    viewBox: "0 0 10 10",
                    children: [He("line", {
                        x1: "5",
                        y1: "-1",
                        x2: "-5",
                        y2: "10",
                        strokeWidth: "2",
                        strokeLinecap: "butt"
                    }), He("line", {
                        x1: "10",
                        y1: "-1",
                        x2: "0",
                        y2: "10",
                        strokeWidth: "2",
                        strokeLinecap: "butt"
                    }), He("line", {
                        x1: "15",
                        y1: "-1",
                        x2: "5",
                        y2: "10",
                        strokeWidth: "2",
                        strokeLinecap: "butt"
                    })]
                })]
            }), He("g", {
                clipPath: "url(#rounded-border)",
                children: t ? He("rect", {
                    className: "TinyProgressBar_module_buffer__c04d36b1",
                    height: "3",
                    width: "110%",
                    x: "0",
                    y: "37",
                    fill: "url(#tiny-buffer)"
                }) : He(je, {
                    children: [He("rect", {
                        className: "TinyProgressBar_module_loaded__c04d36b1",
                        "data-tiny-loaded": !0,
                        height: "3",
                        width: Na(a),
                        x: "0",
                        y: "37"
                    }), He("rect", {
                        className: "TinyProgressBar_module_played__c04d36b1",
                        "data-tiny-played": !0,
                        height: "3",
                        width: Na(r),
                        x: "0",
                        y: "37"
                    })]
                })
            })]
        })
    })
}
;
var oE = "PlayButton_module_trailer__c3cfd43a"
  , iE = "PlayButton_module_progressExpanded__c3cfd43a";
const rE = ({className: e, controlBarVisibilityHandlers: t}) => {
    const n = Vv((e => e.displayList.controlBar))
      , o = Vv((e => e.setPlayback))
      , i = Vv((e => e.controlBar.trailerButtonText))
      , r = Vv((e => e.embed.playbar))
      , a = Vv((e => e.appearance.playerSizeMode))
      , l = Vv((e => e.controlBar.isExpanded))
      , {buttonState: s, setButtonState: c} = vp()
      , d = Sp()
      , u = wm()
      , _ = a === sl.TINY || !r
      , p = s === _l.TRAILER
      , m = {
        [_l.PLAY]: {
            icon: Wp.PLAY,
            onClick: () => {
                o("paused", !1),
                c(_l.PAUSE)
            }
            ,
            label: "Reproduzir",
            className: "PlayButton_module_playIcon__c3cfd43a"
        },
        [_l.PAUSE]: {
            icon: Wp.PAUSE,
            onClick: () => {
                o("paused", !0),
                c(_l.PLAY)
            }
            ,
            label: "Pausar",
            className: "PlayButton_module_pauseIcon__c3cfd43a"
        },
        [_l.REPLAY]: {
            icon: Wp.REPLAY,
            onClick: () => {
                o("paused", !1),
                c(_l.PAUSE)
            }
            ,
            label: "Replay",
            className: "PlayButton_module_replayIcon__c3cfd43a"
        },
        [_l.TRAILER]: {
            icon: Wp.PLAY,
            onClick: () => {
                o("paused", !1)
            }
            ,
            label: "Reproduzir",
            className: "PlayButton_module_trailerIcon__c3cfd43a"
        }
    }[s]
      , v = d === Ap.CENTER
      , f = Aa("PlayButton_module_playButtonWrapper__c3cfd43a", v && "PlayButton_module_center__c3cfd43a", p && oE, l && !v && iE)
      , h = Aa("PlayButton_module_playButton__c3cfd43a", p && oE, Sf.focusable, l && !v && iE, e);
    return u && He(Hv, {
        visible: n,
        children: He("div", {
            className: f,
            children: He(Ef, {
                id: "play-button-tooltip",
                tooltipContent: m.label,
                className: "Tooltip_module_playTooltip__b2bc4d16 " + (p ? "Tooltip_module_trailerPlayTooltip__b2bc4d16" : ""),
                children: He(Nf, {
                    className: h,
                    onClick: m.onClick,
                    icon: He(zv, {
                        className: m.className,
                        name: m.icon
                    }),
                    onTouchStart: t.onTouchStart,
                    onTouchEnd: t.onTouchEnd,
                    onMouseEnter: t.onMouseEnter,
                    onMouseLeave: t.onMouseLeave,
                    "data-play-button": !0,
                    children: [He(nE, {
                        show: _
                    }), p && He("span", {
                        className: "PlayButton_module_text__c3cfd43a",
                        children: i || "Assistir ao Trailer"
                    })]
                })
            })
        })
    })
}
;
var aE = "ControlBarButton_module_controlBarButton__5e0eae92";
const lE = e => {
    const t = Vv((e => e.displayList.menu))
      , n = Vv((e => e.embed.flags.small_player_v2))
      , o = Vv((e => e.appearance.playerSizeMode));
    return (i.touch || t || n && o === sl.TINY) && Object.assign(e, {
        visible: !1
    }),
    He(Ef, r({}, e))
}
  , sE = ["className", "icon", "children", "tooltipLabel", "hasTooltip", "animating", "id"]
  , cE = Ke(( (e, t) => {
    let {className: n="", icon: o, children: i, tooltipLabel: a, hasTooltip: l=!0, animating: s=!1, id: c} = e
      , d = v(e, sE);
    const u = Vv((e => e.appearance.playerBreakpoint))
      , _ = Vv((e => e.displayList.controlBarButtons))
      , p = Vv((e => e.embed.flags.small_player_v2))
      , m = Aa(aE, Sf.focusable, n)
      , f = ["xl", "xxl"].includes(u) ? 16 : 8
      , h = _ ? 0 : -1;
    return l ? He(lE, {
        id: c ? `${c}-tooltip` : null,
        tooltipContent: a,
        margin: f,
        animating: s,
        className: p && "ControlBarButton_module_controlBarButtonTooltip__5e0eae92",
        children: He(Nf, r(r({
            id: c,
            ref: t,
            className: m,
            childrenClassName: p && "ControlBarButton_module_controlBarButtonChildren__5e0eae92",
            icon: o,
            tabIndex: h
        }, d), {}, {
            children: i
        }))
    }) : He(Nf, r({
        ref: t,
        className: m,
        icon: o,
        tabIndex: h
    }, d))
}
));
const dE = ({onFocus: e, ariaHidden: t}) => {
    const n = Vv((e => e.appearance.fullscreen))
      , o = Vv((e => e.setAppearance))
      , i = Aa(ea.FULLSCREEN, "FullscreenButton_module_fullscreen__5b68e32b")
      , r = n ? "Sair do modo tela cheia" : "Tela cheia"
      , a = n ? Wp.EXIT_FULLSCREEN : Wp.ENTER_FULLSCREEN;
    return He(cE, {
        id: ca.FULLSCREEN,
        onClick: () => o("fullscreen", !n),
        onFocus: e,
        className: i,
        icon: He(zv, {
            name: a
        }),
        tooltipLabel: r,
        "data-fullscreen-button": !0,
        "aria-hidden": t
    })
}
;
const uE = Ke(( ({isMenuDisplayed: e, setMenuDisplayed: t, onFocus: n, ariaHidden: o}, i) => {
    const r = Vv((e => e.appearance.isMenuBlockingUI))
      , {onClick: a, onKeyDown: l, onMouseDown: s} = mp(( () => t(!e)));
    return He(cE, {
        id: ca.PREFS,
        ref: i,
        className: `${ta.VP_PREFS} PrefsButton_module_prefsButton__c0bd4f7c`,
        "aria-expanded": e,
        "aria-haspopup": r ? "dialog" : "true",
        "aria-hidden": o,
        icon: He(zv, {
            name: Wp.GEAR,
            className: "PrefsButton_module_gearIcon__c0bd4f7c"
        }),
        onClick: a,
        onKeyDown: l,
        onMouseDown: s,
        onFocus: n,
        tooltipLabel: "Configurações",
        "data-prefs-button": !0
    })
}
))
  , _E = ({onFocus: e, ariaHidden: t}) => {
    const n = Vv((e => e.appearance.pictureInPictureActive))
      , o = Vv((e => e.setAppearance))
      , i = n ? "Sair do modo PiP (Picture-in-Picture)" : "Picture-in-Picture"
      , r = n ? Wp.EXIT_PICTURE_IN_PICTURE : Wp.ENTER_PICTURE_IN_PICTURE;
    return He(cE, {
        id: ca.PIP,
        className: ta.PIP,
        icon: He(zv, {
            name: r
        }),
        onClick: () => o("pictureInPictureActive", !n),
        onFocus: e,
        tooltipLabel: i,
        "data-pip-button": !0,
        "aria-hidden": t
    })
}
  , pE = Ke(( ({onFocus: e, ariaHidden: t}, n) => {
    const o = Vv((e => e.playback.volume))
      , i = Vv((e => e.playback.muted))
      , r = i ? "Ativar som" : "Mudo"
      , {toggleMuted: a} = Ip();
    return He(cE, {
        ref: n,
        onClick: a,
        onFocus: e,
        icon: He(zv, !i && o > 0 ? {
            name: Wp.VOLUME_ON_FILLED,
            "data-volume-icon": !0
        } : {
            name: Wp.VOLUME_OFF_FILLED,
            "data-volume-muted-icon": !0
        }),
        "aria-label": r,
        "aria-hidden": t,
        "aria-keyshortcuts": "m",
        "data-volume-button": !0,
        hasTooltip: !1
    })
}
));
const mE = () => {
    const e = Vv((e => e.controlBar.vimeoLogoUrl))
      , t = Vv((e => e.appearance.playerBreakpoint))
      , n = Vv((e => e.bigPicture));
    return He(Wv, {
        className: Aa("VimeoLogoLink_module_vimeoLogo__970f58c4", Sf.focusable),
        href: e,
        "data-vimeo-logo": !0,
        "aria-label": "Assistir no Vimeo",
        onClick: () => {
            n.sendEvent(Xl.SELECT_PLAYER_VIMEO_LOGO, {}, {
                [Zl.WEB]: {
                    target: "vimeo.com",
                    target_path: e,
                    copy: "vimeo"
                },
                [Zl.PRODUCT_ANALYTICS]: {
                    flow: "viewer_home_from_embed_player",
                    element: "icon",
                    copy: "vimeo"
                }
            })
        }
        ,
        children: He(oh, {
            playerBreakpoint: t
        })
    })
}
  , vE = ({onFocus: e, ariaHidden: t}) => {
    const n = Vv((e => e.appearance.showAirPlayPicker))
      , o = Vv((e => e.setAppearance));
    return He(cE, {
        onClick: () => o("showAirPlayPicker", !n),
        onFocus: e,
        "aria-label": n ? "Desligar AirPlay" : "Escolher um dispositivo AirPlay",
        "aria-hidden": t,
        tooltipLabel: "AirPlay",
        "data-airplay-button": !0,
        icon: He(zv, {
            name: Wp.AIRPLAY
        })
    })
}
  , fE = Ke(( ({isMenuDisplayed: e, setMenuDisplayed: t, onFocus: n, ariaHidden: o}, i) => {
    const r = Vv((e => e.appearance.isMenuBlockingUI))
      , {onClick: a, onKeyDown: l, onMouseDown: s} = mp(( () => t(!e)));
    return He(cE, {
        ref: i,
        onClick: a,
        onKeyDown: l,
        onMouseDown: s,
        onFocus: n,
        "aria-expanded": e,
        "aria-haspopup": r ? "dialog" : "true",
        "aria-hidden": o,
        icon: He(zv, {
            name: Wp.CHAPTERS
        }),
        tooltipLabel: "Capítulos",
        "data-chapter-button": !0,
        id: ca.CHAPTERS
    })
}
))
  , hE = ({onFocus: e, ariaHidden: t}) => {
    const n = Vv((e => e.events))
      , o = Vv((e => e.captions.activeTextTrackId))
      , i = o && "off" !== o ? Wp.CC_FILLED : Wp.CC;
    return He(cE, {
        id: ca.CC,
        className: ea.CC,
        "aria-hidden": t,
        icon: He(zv, {
            name: i
        }),
        onClick: () => {
            n.fire(Wn)
        }
        ,
        onFocus: e,
        tooltipLabel: "CC/legendas",
        "data-cc-button": !0
    })
}
  , EE = ({onFocus: e, ariaHidden: t}) => {
    const n = Vv((e => e.setAppearance))
      , o = Vv((e => e.appearance.stereoscopicEnabled))
      , i = o ? "Desativar reprodução estereoscópica" : "Ativar reprodução estereoscópica";
    return He(cE, {
        className: ea.STEREOSCOPIC,
        onClick: () => n("stereoscopicEnabled", !o),
        onFocus: e,
        "aria-label": i,
        "aria-hidden": t,
        icon: He(zv, {
            name: Wp.STEREOSCOPIC
        }),
        tooltipLabel: "Estereoscópico",
        "data-stereoscopic-button": !0
    })
}
;
const gE = ({onFocus: e, ariaHidden: t}) => {
    const n = Aa(na.EXCLUDE_GLOBAL_BUTTON_STYLES, "ChromecastButton_module_chromecastButton__6a7b0286", aE, Sf.focusable, ea.VP_CAST_BUTTON);
    return ( () => {
        const [e,t] = Me(!1);
        ke(( () => {
            setTimeout(( () => t(!0)), 500)
        }
        ), [])
    }
    )(),
    He(Ef, {
        id: "chromecast-control-bar-button-tooltip",
        tooltipContent: "GoogleCast",
        children: He("button", {
            className: n,
            is: "google-cast-button",
            "data-chromecast-button": !0,
            onFocus: e,
            "aria-hidden": t
        })
    })
}
  , bE = ({onFocus: e, ariaHidden: t}) => {
    const n = qp((e => e.bigPicture))
      , o = Vv((e => e.displayList.transcript))
      , i = Vv((e => e.toggleDisplayList))
      , r = "Transcrição"
      , {onClick: a, onKeyDown: l} = mp(( () => {
        i("transcript"),
        n.sendEvent(Xl.EMBEDDED_TRANSCRIPT_CLICK, {
            name: o ? "exit_embed_transcript" : "open_embed_transcript",
            copy: r,
            location: "control_bar",
            element: "transcript_button",
            current_transcript_language: ""
        })
    }
    ))
      , s = He(zv, {
        name: o ? Wp.TRANSCRIPT_ON : Wp.TRANSCRIPT_OFF
    })
      , c = o ? [ia.TRANSCRIPT_VIEWER, oa.RIGHT_CONTENT_AREA].join(" ") : oa.RIGHT_CONTENT_AREA;
    return He(cE, {
        id: ca.TRANSCRIPT,
        onClick: a,
        onKeyDown: l,
        onFocus: e,
        icon: s,
        tooltipLabel: r,
        "aria-controls": c,
        "aria-expanded": o,
        "aria-hidden": t
    })
}
;
const CE = () => {
    const e = Vv((e => e.displayList.controlBarButtons))
      , t = Vv((e => e.setDisplayList))
      , n = Ve(e)
      , [o,i] = Me(!1)
      , r = Vv((e => e.setControlBar));
    ke(( () => {
        e !== n.current && i(!0),
        n.current = e
    }
    ), [e]);
    const a = e ? "Ocultar controles" : "Mostrar controles"
      , l = Aa("CollapseButton_module_collapseIcon__d5f32a43", e && "CollapseButton_module_expanded__d5f32a43");
    return He(cE, {
        id: ca.COLLAPSE,
        onClick: () => {
            const n = !e;
            r("shouldRestoreButtonsDisplayed", n),
            t("controlBarButtons", n)
        }
        ,
        onTransitionEnd: e => {
            "transform" === e.propertyName && i(!1)
        }
        ,
        tooltipLabel: a,
        animating: o,
        tabIndex: 0,
        className: "CollapseButton_module_collapseButton__d5f32a43",
        icon: He(zv, {
            "data-collapse-icon": !0,
            name: Wp.CHEVRON_RIGHT,
            className: l,
            "aria-hidden": "true"
        })
    })
}
;
var TE = "CustomLogo_module_progressExpanded__4457cefa";
const yE = ({className: e}) => {
    const t = Vv((e => e.displayList.controlBar))
      , n = Vv((e => e.displayList.accessGate))
      , o = Vv((e => e.appearance.playerSizeMode)) === sl.TINY
      , i = Vv((e => e.embed.customLogo))
      , r = Vv((e => e.displayList.ad))
      , {customLogoUrl: a, customLogoImg: l, customLogoSticky: s} = Vv((e => e.embed.customLogoFields))
      , c = Vv((e => e.user.ownerName))
      , d = Vv((e => e.controlBar.isExpanded))
      , u = i && !o && !r
      , _ = !n && (s || t)
      , p = Aa("CustomLogo_module_customLogo__4457cefa", a ? "CustomLogo_module_link__4457cefa" : "", Sf.focusable, e, d && TE)
      , m = Aa("CustomLogo_module_customLogoImg__4457cefa", d && TE);
    return u && He(Hv, {
        visible: !!_,
        children: He(Af, {
            classNames: p,
            imgClassNames: m,
            url: a,
            img: l,
            imgAlt: c
        })
    })
}
  , LE = ({className: e, marker: t}) => {
    const n = Vv((e => e.setPlayback))
      , o = Vv((e => e.playback.currentFragment))
      , i = (t.startTime - o.startTime) / o.duration * 100
      , r = () => n("currentTime", t.startTime)
      , a = "Busque em " + Math.round(100 * t.startTime) / 100 + " segundos.";
    return He("div", {
        id: `cuepoint-${t.id}`,
        className: e,
        style: {
            left: `${i}%`
        },
        "data-time": t.startTime,
        role: "button",
        "aria-label": a,
        tabIndex: 0,
        onClick: r,
        onKeyUp: e => {
            ["Space", "Enter"].includes(e.code) && r()
        }
        ,
        "data-cue-point-marker": !0
    })
}
;
const AE = () => {
    const e = Vv((e => e.playback.currentFragment))
      , t = Vv((e => e.cuePoints.cuePoints))
      , n = Vv((e => e.displayList.progressBar))
      , o = Pm()
      , i = Aa("CuePointMarkers_module_cuePoints__7287c027", Sf.focusableMarker)
      , r = t.filter((t => {
        const n = e.startTime <= t.time && t.time <= e.endTime
          , i = o(t.time);
        return n && i
    }
    )).map((e => ({
        id: e.id,
        startTime: e.time
    })))
      , a = !!r.length && n;
    return He(je, {
        children: a && r.map((e => He(LE, {
            className: i,
            marker: e
        }, e.startTime)))
    })
}
;
const SE = () => {
    const e = Vv((e => e.playback.currentTime))
      , t = Vv((e => e.playback.currentFragment))
      , n = Vv((e => e.liveEvent.isLiveEvent))
      , o = Vv((e => e.liveEvent.isArchived))
      , i = Vv((e => e.playback.liveEdgeTime))
      , r = Vv((e => e.playback.liveTailTime))
      , a = Vv((e => e.playback.atLiveEdge))
      , l = Vv((e => e.displayList.progressBar))
      , s = Pa(e, t)
      , c = {
        progressBar: "Barra de progresso",
        ariaTextVOD: Ya(s) + " de " + Ya(t.duration),
        ariaTextLiveEdge: "Ao vivo em " + Ya(i),
        ariaTextLiveDVR: Ya(Math.abs(i - s)) + " de diferença do ao vivo"
    };
    let d = c.ariaTextVOD
      , u = 0
      , _ = t.duration;
    return n && !o && (d = a ? c.ariaTextLiveEdge : c.ariaTextLiveDVR,
    u = Math.round(r),
    _ = Math.round(i)),
    He("div", {
        className: `FocusTarget_module_focusTarget__abd564d5 ${Sf.focusable}`,
        role: "slider",
        "aria-label": c.progressBar,
        "aria-valuemin": u,
        "aria-valuemax": _,
        "aria-valuenow": Math.round(s),
        "aria-valuetext": d,
        tabIndex: l ? 0 : -1,
        "data-progress-bar-focus-target": !0
    })
}
;
const IE = ({marker: e, setTabFocused: t, setHoverFocused: n}) => {
    const o = Vv((e => e.setPlayback))
      , i = Vv((e => e.playback.currentFragment))
      , r = (e.start - i.startTime) / i.duration
      , a = {
        visibleLabel: e.visibleLabel,
        ariaLabel: e.ariaLabel,
        id: e.id,
        start: e.start,
        left: r
    }
      , l = Aa("InteractiveMarker_module_interactiveMarker__6d3dc825", Sf.focusableMarker);
    function s(t) {
        o("currentTime", e.start, {
            action: t.type,
            seekType: "interactive-marker"
        })
    }
    return He("div", {
        className: l,
        role: "button",
        style: {
            left: Na(r, !1)
        },
        "aria-label": e.ariaLabel,
        "data-time": e.start,
        tabIndex: 0,
        onClick: s,
        onKeyUp: e => {
            ["Space", "Enter"].includes(e.code) && s(e)
        }
        ,
        onMouseEnter: () => n(a),
        onMouseLeave: () => n(null),
        onFocus: () => t(a),
        onBlur: () => t(null),
        "data-hotspot-marker": !0
    })
}
  , OE = ({width: e, setHoverFocused: t, setTabFocused: n}) => {
    const o = Vv((e => e.playback.currentFragment))
      , i = Vv((e => e.interactive.hotspots))
      , r = Vv((e => e.interactive.polls))
      , a = Vv((e => e.interactive.quizzes))
      , l = Vv((e => e.interactive.showMarkers))
      , s = Vv((e => e.displayList.progressBar))
      , c = Pm()
      , d = ic({
        hotspots: i,
        polls: r,
        quizzes: a,
        fragment: o,
        progressBarWidth: e
    }).filter((e => c(e.start)));
    return !!d.length && l && He(je, {
        children: s && d.map((e => He(IE, {
            marker: e,
            setTabFocused: n,
            setHoverFocused: t
        }, e.start)))
    })
}
;
const PE = ({time: e, left: t, visible: n=!0, disabled: o=!1}) => He(Hv, {
    visible: n,
    children: He("div", {
        className: "Timecode_module_timecodeContainer__0e71c943",
        role: "presentation",
        style: {
            left: t
        },
        "aria-hidden": "true",
        "data-progress-bar-timecode-container": !0,
        children: He("div", {
            className: "Timecode_module_timecode__0e71c943 " + (o ? "Timecode_module_disabled__0e71c943" : ""),
            "data-progress-bar-timecode": !0,
            children: Ya(e)
        })
    })
})
  , RE = () => {
    const e = Vv((e => e.playback.currentTime))
      , t = Vv((e => e.playback.liveEdgeTime))
      , n = Vv((e => e.playback.liveTailTime))
      , o = Vv((e => e.playback.atLiveEdge))
      , i = Vv((e => e.playback.currentFragment))
      , r = Vv((e => e.playback.playInitiated))
      , a = Vv((e => e.playback.paused))
      , l = Vv((e => e.playback.buffering))
      , s = Vv((e => e.displayList.progressBar))
      , c = Vv((e => e.liveEvent.isLiveEvent))
      , d = Vv((e => e.liveEvent.dvrEnabled))
      , u = Vv((e => e.liveEvent.isEnded))
      , _ = Vv((e => e.liveEvent.isArchived))
      , p = c ? t : i.duration
      , m = c && !_ ? 1 : 0;
    let v = p
      , f = m;
    const h = Pa(e, i);
    if (c)
        if (d) {
            if (d) {
                const a = u && !r && 0 === e
                  , l = _ && 0 !== i.duration;
                a ? (v = i.duration,
                f = 0) : l ? (v = e,
                f = e / i.duration) : o ? (f = 1,
                v = e) : (f = Ma(e, n, t),
                v = e - t)
            }
        } else
            _ && (r || 0 !== e) ? (f = Ra(e, i),
            v = h) : _ ? (v = i.duration,
            f = m) : (f = 1,
            v = e);
    else
        r || 0 !== h ? (f = Ra(e, i),
        v = h) : (v = p,
        f = m);
    const E = (!c || _ || d && 0 !== t || !a && !l && 0 !== t) && !isNaN(v) && s;
    return He(PE, {
        time: v,
        left: Na(f, !1),
        disabled: c && !d,
        visible: E
    })
}
;
var NE = "ThumbnailPreview_module_text__0cb46f3c";
const DE = {
    xs: 120,
    md: 160,
    xl: 200
}
  , wE = ({visible: e=!1, mousePercent: t=0, progressBarWidth: n, isMousedOverProgress: o=!1, tabOrHoverFocusedMarker: i=null}) => {
    const a = Vv((e => e.displayList.menu))
      , l = Vv((e => e.playback.currentFragment))
      , s = Vv((e => e.playback.duration))
      , c = Vv((e => e.playback.liveEdgeTime))
      , d = Vv((e => e.playback.liveTailTime))
      , u = Vv((e => e.liveEvent.isLiveEvent))
      , _ = Vv((e => e.liveEvent.dvrEnabled))
      , p = Vv((e => e.liveEvent.isArchived))
      , m = Vv((e => e.appearance.boundingClientRect))
      , v = Vv((e => e.appearance.isVerticalVideo))
      , f = Vv((e => e.appearance.playerBreakpoint))
      , h = Vv((e => e.verifyConfig))
      , E = Vv((e => e.chapters.chapters))
      , g = Vv((e => e.embed.chapters))
      , b = Vv((e => e.controlBar.thumbnailPreview))
      , C = Vv((e => e.playback.isSegmentedPlaybackEnabled))
      , [T,y] = Me({
        width: 0,
        height: 0,
        backgroundImage: "",
        backgroundSize: "",
        backgroundPosition: ""
    })
      , [L,A] = Me(!1)
      , S = m.height > 300 && n >= 185
      , I = 0 !== c && !isNaN(c);
    let O = S && !a && (!u || _ && I) && e;
    const [P,R] = Me(0);
    o ? R(t) : i ? R(i.left) : O = !1;
    const N = Da(P, l);
    let D;
    D = _ ? p && 0 !== l.duration ? wa(P, l) : ( (e, t, n) => ka(e, t, n) - n)(P, d, c) : wa(P, l),
    isNaN(D) && (O = !1);
    const w = Pm()(N);
    let k = "";
    if (E.length && g && !C) {
        const e = E.find((e => e.startTime <= N && e.endTime >= N));
        k = (null == e ? void 0 : e.text) || ""
    }
    const M = (null == i ? void 0 : i.visibleLabel) || ""
      , V = (e => {
        switch (e) {
        case sc.XL:
        case sc.XXL:
            return "xl";
        case sc.SM:
        case sc.MD:
        case sc.LG:
            return "md";
        default:
            return "xs"
        }
    }
    )(f)
      , B = ( (e, t) => DE[e] * (t ? 9 / 16 : 1))(V, v)
      , x = B / (null == b ? void 0 : b.frame_width);
    return ke(( () => {
        !L && S && e && b && h().then(( () => cm(b.url).then(( () => {
            A(!0),
            y({
                width: b.frame_width * x,
                height: b.frame_height * x,
                backgroundImage: `url(${b.url})`,
                backgroundSize: `${b.width * x}px ${b.height * x}px`,
                backgroundPosition: ""
            })
        }
        )))).catch(( () => {}
        ))
    }
    ), [e, L, S, b, x, h]),
    ke(( () => {
        A(!1)
    }
    ), [b]),
    ke(( () => {
        b && y((e => r(r({}, e), {}, {
            width: b.frame_width * x,
            height: b.frame_height * x,
            backgroundSize: `${b.width * x}px ${b.height * x}px`
        })))
    }
    ), [f]),
    ke(( () => {
        if (b && S) {
            let e = 0
              , t = 0;
            if (b) {
                const n = s / b.frames
                  , o = Math.min(b.frames - 1, Math.ceil(N / n))
                  , i = o % b.columns
                  , r = Math.floor(o / b.columns);
                e = -i * b.frame_width * x,
                t = -r * b.frame_height * x
            }
            y((n => r(r({}, n), {}, {
                backgroundPosition: `${e}px ${t}px`
            })))
        }
    }
    ), [P, m, b, S, s, x, N]),
    He(Hv, {
        visible: O,
        children: He("div", {
            className: "ThumbnailPreview_module_thumbnailPreview__0cb46f3c",
            role: "presentation",
            "aria-hidden": "true",
            style: {
                left: Na(P, !1),
                maxWidth: B
            },
            children: [!!T.backgroundImage && L && w && He("div", {
                className: `${ea.THUMB} ThumbnailPreview_module_thumbnailPreviewImage__0cb46f3c`,
                style: {
                    width: `${T.width}px`,
                    height: `${T.height}px`,
                    backgroundImage: T.backgroundImage,
                    backgroundSize: T.backgroundSize,
                    backgroundPosition: T.backgroundPosition
                }
            }), He("div", {
                className: "ThumbnailPreview_module_thumbnailPreviewText__0cb46f3c",
                children: [M && He("span", {
                    className: NE,
                    children: M
                }), M && k && He("span", {
                    className: "ThumbnailPreview_module_separator__0cb46f3c"
                }), k && He("span", {
                    className: NE,
                    children: k
                }), He("span", {
                    className: "ThumbnailPreview_module_time__0cb46f3c",
                    children: Ya(D)
                })]
            })]
        })
    })
}
;
var kE = "ChapterSegment_module_segmentBar__4e173c26"
  , ME = "ChapterSegment_module_seekingDisabled__4e173c26";
const VE = ({segment: e, className: t}) => {
    const n = Vv((e => e.playback.canSeekForward))
      , o = Vv((e => e.playback.maxPlayedTime))
      , i = Vv((e => e.playback.currentFragment))
      , r = Vv((e => e.playback.loadedTime))
      , a = Dm(e, n ? r : o)
      , l = Na(a)
      , s = Aa("LoadedBar_module_loaded__3d837846", i.duration < 60 && "LoadedBar_module_shortVideo__3d837846", t);
    return He("div", {
        className: s,
        style: {
            width: l
        },
        "data-progress-bar-loaded": !0
    })
}
;
const BE = ({segment: e, className: t}) => {
    const n = Vv((e => e.playback.currentTime))
      , o = Vv((e => e.liveEvent.isLiveEvent))
      , i = Vv((e => e.liveEvent.dvrEnabled))
      , r = Vv((e => e.liveEvent.isArchived))
      , a = o && !i && !r
      , l = Dm(e, n)
      , s = Na(a ? 0 : l, !1);
    return He("div", {
        className: Aa("PlayedBar_module_played__38fb8087", t),
        style: {
            width: s
        },
        "data-progress-bar-played": !0
    })
}
  , xE = ({segment: e, isExpanded: t}) => {
    const n = Vv((e => e.playback.canSeekForward))
      , o = Vv((e => e.playback.currentFragment))
      , i = Vv((e => e.playback.liveEdgeTime))
      , r = Vv((e => e.liveEvent.isLiveEvent))
      , a = Vv((e => e.liveEvent.dvrEnabled))
      , l = Vv((e => e.liveEvent.isArchived))
      , s = r && !l
      , c = 0 !== i && !isNaN(i)
      , d = r ? 1 : ( (e, t) => (e.endTime - e.startTime) / t.duration)(e, o)
      , u = Na(d, !1)
      , _ = s && (!a || !c)
      , p = Pm()(e.startTime)
      , m = Aa("ChapterSegment_module_chapterWrapper__4e173c26", _ && "ChapterSegment_module_liveDisabled__4e173c26", !n && ME, t && "ChapterSegment_module_expanded__4e173c26", (_ || !p) && "ChapterSegment_module_hoverDisabled__4e173c26")
      , v = Aa("ChapterSegment_module_chapter__4e173c26", !n && ME)
      , f = e.startTime === o.startTime ? 0 : 2;
    return He("div", {
        className: m,
        style: {
            width: `calc(${u} - ${f}px)`
        },
        children: He("div", {
            className: v,
            children: [He(VE, {
                segment: e,
                className: kE
            }), He(BE, {
                segment: e,
                className: kE
            })]
        })
    })
}
;
const UE = ({hoveredChapterId: e}) => {
    const t = Vv((e => e.playback.currentFragment))
      , n = Vv((e => e.chapters.chapters))
      , o = Vv((e => e.embed.chapters))
      , i = Vv((e => e.appearance.playerBreakpoint))
      , r = Vv((e => e.playback.isSegmentedPlaybackEnabled))
      , a = Vv((e => e.controlBar.isExpanded));
    let l;
    return l = i === sc.XXS || !o || r ? [{
        startTime: t.startTime,
        endTime: t.endTime
    }] : ( (e, t) => {
        const n = Va(e, t);
        let o = [];
        return 0 === n.length ? o.push({
            startTime: t.startTime,
            endTime: t.endTime
        }) : n.forEach(( (e, i) => {
            let r = e.startTime
              , a = e.endTime;
            0 === i && e.startTime > t.startTime && o.push({
                startTime: t.startTime,
                endTime: e.startTime
            }),
            0 === i && e.startTime < t.startTime && (r = t.startTime),
            i === n.length - 1 && e.endTime > t.endTime && (a = t.endTime),
            o.push({
                startTime: r,
                endTime: a,
                chapterId: e.startTime
            })
        }
        )),
        o
    }
    )(n, t),
    He("div", {
        className: "ChapterSegments_module_chapterSegmentsWrapper__e0fda153",
        children: l.map((t => He(xE, {
            segment: t,
            isExpanded: a || t.chapterId === e
        }, t.startTime)))
    })
}
;
const HE = ({hoveredChapterId: e}) => {
    const t = Bv()
      , n = Vv((e => e.playback.liveEdgeTime))
      , o = Vv((e => e.liveEvent.isLiveEvent))
      , a = Vv((e => e.liveEvent.isArchived))
      , l = Vv((e => e.liveEvent.dvrEnabled))
      , s = Vv((e => e.controlBar.isExpanded))
      , c = Vv((e => e.displayList.progressBar))
      , [d,u] = Me(!1)
      , [_,p] = Me(!1)
      , [m,v] = Me(0)
      , [f,h] = Me(null)
      , [E,g] = Me(null)
      , [b,C] = Me(null)
      , T = Ve(null)
      , y = Ve(null)
      , L = Ve(Ia(null == T ? void 0 : T.current))
      , [A,S] = Me(L.current.rightOffsetValue - L.current.leftOffsetValue);
    function I() {
        const e = Ia(null == T ? void 0 : T.current);
        L.current = e,
        S(L.current.rightOffsetValue - L.current.leftOffsetValue)
    }
    Gp(T, I);
    const {startExpandingProgressBar: O, endExpandingProgressBar: P, onExpandTransitionEnd: R} = Rm()
      , {startScrub: N, continueScrub: D, endScrub: w} = Nm()
      , k = (e, t=3) => Cr(fr((e - L.current.leftOffsetValue) / (L.current.rightOffsetValue - L.current.leftOffsetValue), 0, 1), t);
    function M(e) {
        const {clientX: t} = e
          , n = k(t);
        v(n)
    }
    function V(e) {
        const n = Oa(e)
          , o = k(n)
          , {liveEvent: i, playback: r} = t.getState();
        return !i.dvrEnabled || i.isArchived && 0 !== r.currentFragment.duration ? Da(o, r.currentFragment) : ka(o, r.liveTailTime, r.liveEdgeTime)
    }
    function B(e) {
        if (2 === (null == e ? void 0 : e.button) || null != e && e.ctrlKey)
            return;
        const t = V(e);
        if (N(t),
        "pointerdown" === e.type || "MSPointerDown" === e.type) {
            h(e.pointerId);
            try {
                e.target.msSetPointerCapture ? e.target.msSetPointerCapture(f) : e.target.setPointerCapture(f)
            } catch (He) {}
            document.addEventListener("pointermove", x),
            document.addEventListener("pointerup", U)
        } else
            "touchstart" === e.type ? (document.addEventListener("touchmove", x),
            document.addEventListener("touchend", U),
            O()) : (document.addEventListener("mousemove", x),
            document.addEventListener("mouseup", U))
    }
    function x(e) {
        if (f && f !== e.pointerId || !1 === e.isPrimary)
            return;
        const t = V(e);
        D(t)
    }
    function U(e) {
        const t = e.type;
        "pointerup" === t || "MSPointerUp" === t ? (document.removeEventListener("pointermove", x),
        document.removeEventListener("pointerup", U),
        h(null)) : "touchend" === t ? (document.removeEventListener("touchmove", x),
        document.removeEventListener("touchend", U),
        P()) : (document.removeEventListener("mousemove", x),
        document.removeEventListener("mouseup", U)),
        w()
    }
    ke(( () => () => {
        document.removeEventListener("touchmove", x),
        document.removeEventListener("touchend", U),
        document.removeEventListener("mousemove", x),
        document.removeEventListener("mouseup", U),
        document.removeEventListener("pointermove", x),
        document.removeEventListener("pointerup", U)
    }
    ), []);
    let H = {};
    (!o || l && n || a) && (H = i.pointerEvents ? {
        onPointerDown: B
    } : {
        onTouchStart: B,
        onMouseDown: B
    });
    const F = Aa("ProgressBarV1_module_progressBarContainer__ddee2161", !c && "ProgressBarV1_module_progressHidden__ddee2161", s && "ProgressBarV1_module_progressExpanded__ddee2161")
      , G = Aa(ta.VP_PROGRESS, "ProgressBarV1_module_progressBar__ddee2161");
    return He("div", {
        className: F,
        ref: y,
        onTransitionEnd: function(e) {
            e.target === (null == y ? void 0 : y.current) && "flex-shrink" === e.propertyName && R()
        },
        children: He("div", r(r({
            className: G,
            "data-progress-bar": !0,
            ref: T,
            onMouseEnter: e => {
                I(),
                M(e),
                p(!0)
            }
            ,
            onMouseMove: e => {
                M(e),
                u(!1),
                g(null)
            }
            ,
            onMouseLeave: () => p(!1),
            onFocus: () => u(!0),
            onBlur: () => u(!1),
            role: "presentation"
        }, H), {}, {
            children: [He(SE, {}), He(UE, {
                hoveredChapterId: e
            }), He(AE, {}), He(OE, {
                width: A,
                setTabFocused: g,
                setHoverFocused: C
            }), He(wE, {
                visible: _ || d,
                mousePercent: m,
                isMousedOverProgress: _,
                progressBarWidth: A,
                tabOrHoverFocusedMarker: E || b
            }), He(RE, {})]
        }))
    })
}
;
const FE = ({hoveredChapterId: e}) => {
    const t = Bv()
      , n = Vv((e => e.playback.liveEdgeTime))
      , o = Vv((e => e.liveEvent.isLiveEvent))
      , a = Vv((e => e.liveEvent.isArchived))
      , l = Vv((e => e.liveEvent.dvrEnabled))
      , s = Vv((e => e.controlBar.isExpanded))
      , c = Vv((e => e.controlBar.progressBarTransitionState))
      , [d,u] = Me(!1)
      , [_,p] = Me(!1)
      , [m,v] = Me(0)
      , [f,h] = Me(null)
      , [E,g] = Me(null)
      , [b,C] = Me(null)
      , T = Ve(null)
      , y = Ve(null)
      , L = Ve(null)
      , A = Ve(Ia(null == T ? void 0 : T.current))
      , [S,I] = Me(A.current.rightOffsetValue - A.current.leftOffsetValue);
    function O() {
        const e = Ia(null == T ? void 0 : T.current);
        A.current = e,
        I(A.current.rightOffsetValue - A.current.leftOffsetValue)
    }
    Gp(T, O);
    const {startExpandingProgressBar: P, endExpandingProgressBar: R, onExpandTransitionEnd: N} = Rm()
      , {startScrub: D, continueScrub: w, endScrub: k} = Nm()
      , M = (e, t=3) => Cr(fr((e - A.current.leftOffsetValue) / (A.current.rightOffsetValue - A.current.leftOffsetValue), 0, 1), t);
    function V(e) {
        const {clientX: t} = e
          , n = M(t);
        v(n)
    }
    function B(e) {
        const n = Oa(e)
          , o = M(n)
          , {liveEvent: i, playback: r} = t.getState();
        return !i.dvrEnabled || i.isArchived && 0 !== r.currentFragment.duration ? Da(o, r.currentFragment) : ka(o, r.liveTailTime, r.liveEdgeTime)
    }
    function x(e) {
        if (2 === (null == e ? void 0 : e.button) || null != e && e.ctrlKey)
            return;
        const t = B(e);
        if (D(t),
        "pointerdown" === e.type || "MSPointerDown" === e.type) {
            h(e.pointerId);
            try {
                e.target.msSetPointerCapture ? e.target.msSetPointerCapture(f) : e.target.setPointerCapture(f)
            } catch (He) {}
            document.addEventListener("pointermove", U),
            document.addEventListener("pointerup", H)
        } else
            "touchstart" === e.type ? (document.addEventListener("touchmove", U),
            document.addEventListener("touchend", H),
            P()) : (document.addEventListener("mousemove", U),
            document.addEventListener("mouseup", H))
    }
    function U(e) {
        if (f && f !== e.pointerId || !1 === e.isPrimary)
            return;
        const t = B(e);
        w(t)
    }
    function H(e) {
        const t = e.type;
        "pointerup" === t || "MSPointerUp" === t ? (document.removeEventListener("pointermove", U),
        document.removeEventListener("pointerup", H),
        h(null)) : "touchend" === t ? (document.removeEventListener("touchmove", U),
        document.removeEventListener("touchend", H),
        R()) : (document.removeEventListener("mousemove", U),
        document.removeEventListener("mouseup", H)),
        k()
    }
    ke(( () => {
        clearTimeout(L.current),
        "expanding" !== c && "collapsing" !== c || (L.current = setTimeout(( () => {
            N()
        }
        ), Lc))
    }
    ), [c, N]),
    ke(( () => () => {
        document.removeEventListener("touchmove", U),
        document.removeEventListener("touchend", H),
        document.removeEventListener("mousemove", U),
        document.removeEventListener("mouseup", H),
        document.removeEventListener("pointermove", U),
        document.removeEventListener("pointerup", H)
    }
    ), []);
    let F = {};
    (!o || l && n || a) && (F = i.pointerEvents ? {
        onPointerDown: x
    } : {
        onTouchStart: x,
        onMouseDown: x
    });
    const G = Aa("ProgressBarV2_module_progressBarContainer__08fa8301", s && "ProgressBarV2_module_progressExpanded__08fa8301")
      , W = Aa(ta.VP_PROGRESS, "ProgressBarV2_module_progressBar__08fa8301");
    return He("div", {
        className: G,
        ref: y,
        children: He("div", r(r({
            className: W,
            "data-progress-bar": !0,
            ref: T,
            onMouseEnter: e => {
                O(),
                V(e),
                p(!0)
            }
            ,
            onMouseMove: e => {
                V(e),
                u(!1),
                g(null)
            }
            ,
            onMouseLeave: () => p(!1),
            onFocus: () => u(!0),
            onBlur: () => u(!1),
            role: "presentation"
        }, F), {}, {
            children: [He(SE, {}), He(UE, {
                hoveredChapterId: e
            }), He(AE, {}), He(OE, {
                width: S,
                setTabFocused: g,
                setHoverFocused: C
            }), He(wE, {
                visible: _ || d,
                mousePercent: m,
                isMousedOverProgress: _,
                progressBarWidth: S,
                tabOrHoverFocusedMarker: E || b
            }), He(RE, {})]
        }))
    })
}
  , GE = e => {
    const t = Vv((e => e.embed.flags.small_player_v2));
    return He(t ? FE : HE, r({}, e))
}
  , WE = () => {
    const e = Vv((e => e.setAppearance))
      , [t,n] = Me(!1);
    return {
        onMouseEnter: () => {
            t || e("mousedOverControlBar", !0),
            n(!1)
        }
        ,
        onMouseLeave: () => {
            t || e("mousedOverControlBar", !1),
            n(!1)
        }
        ,
        onTouchStart: () => {
            e("mousedOverControlBar", !0),
            n(!0)
        }
        ,
        onTouchEnd: () => {
            e("mousedOverControlBar", !1),
            n(!0)
        }
    }
}
;
const YE = ({setMenuDisplayed: e}) => {
    const t = Vv((e => e.setDisplayList));
    return He(Nf, {
        className: "DebugPanelButton_module_debugPanelButton__02c58441",
        onClick: () => {
            e(!1),
            t("debugPanel", !0)
        }
        ,
        icon: He(zv, {
            className: "DebugPanelButton_module_debugPanelButtonIcon__02c58441",
            name: Wp.INFO_CIRCLE
        }),
        color: dc.ALTERNATIVE,
        iconSize: cc.XS,
        "aria-haspopup": "dialog",
        children: He(Lf, {
            size: pc.SM,
            weight: mc.NORMAL,
            children: "Registro de depuração"
        })
    })
}
;
const $E = () => {
    const e = Vv((e => e.captions.fontSize))
      , t = Vv((e => e.captions.fontFamily))
      , n = Vv((e => e.captions.fontOpacity))
      , o = Vv((e => e.captions.color))
      , i = Vv((e => e.captions.bgColor))
      , r = Vv((e => e.captions.bgOpacity))
      , a = Vv((e => e.captions.windowOpacity))
      , l = Vv((e => e.captions.windowColor))
      , s = Vv((e => e.captions.edgeStyle))
      , c = Vv((e => e.appearance.videoHeight));
    return He("div", {
        className: "PreviewWindow_module_previewWindow__8f065cd1",
        role: "menuitem",
        children: He("div", {
            className: "PreviewWindow_module_checkeredBackground__8f065cd1",
            children: He(xf, {
                cues: [{
                    html: "Esta é uma pré-visualização\nde uma legenda"
                }],
                fontSize: e,
                fontFamily: t,
                fontOpacity: n,
                color: o,
                bgColor: i,
                bgOpacity: r,
                windowOpacity: a,
                windowColor: l,
                edgeStyle: s,
                height: c
            })
        })
    })
}
  , KE = ({setPanel: e}) => {
    const t = Vv((e => e.appearance.isMenuBlockingUI))
      , n = Vv((e => e.appearance.isMenuVerticalVideoMode));
    return (t || n) && He(je, {
        children: [He(nf, {}), He(lf, {
            label: "Visualização",
            onSelect: () => e(hp.PREVIEW),
            hasPopup: !0
        })]
    })
}
;
const qE = ({updateMetricsPayload: e}) => {
    const t = Vv((e => e.resetCaptionsStyles));
    return He(Nf, r(r({
        className: `${na.EXCLUDE_GLOBAL_BUTTON_STYLES} ResetButton_module_resetButton__5af7707c ${Sf.focusable}`,
        withActive: !1,
        styled: !1,
        role: "menuitem"
    }, Ea(( () => {
        t(),
        e({
            has_reset_all: !0,
            final_action_reset_all: !0
        })
    }
    ))), {}, {
        children: He("span", {
            children: "Redefinir tudo"
        })
    }))
}
  , zE = {
    [hp.EMPTY]: () => He(je, {}),
    [hp.PREFS]: ({setPanel: e, setMenuDisplayed: t}) => {
        var n;
        const o = Rp()
          , a = Vv((e => e.embed.cc))
          , l = Vv((e => e.embed.speedChangeEnabled))
          , s = Vv((e => e.embed.multipleAudioTracks))
          , c = Vv((e => e.embed.quality))
          , d = Vv((e => e.playback.qualities))
          , u = o && a
          , _ = Vv((e => e.playback.currentQuality))
          , p = Vv((e => e.playback.playbackRates))
          , m = Vv((e => e.playback.audioTracks))
          , v = c && (null == d ? void 0 : d.length) > 0
          , f = s && (null == m ? void 0 : m.length) > 1
          , h = (e=[]) => {
            var t;
            return null == (t = e.find((e => e.active))) ? void 0 : t.label
        }
          , E = h(p)
          , g = Vv((e => e.captions.activeTextTrackId))
          , b = {
            quality: {
                label: "Qualidade",
                value: "Auto" === _ ? "Automático" : _,
                onSelect: () => e(hp.QUALITY),
                hasPopup: !0
            },
            speed: {
                label: "Velocidade",
                value: "Normal" === E ? "Normal" : E,
                onSelect: () => e(hp.SPEED),
                hasPopup: !0
            },
            subtitles: {
                label: "CC/legendas",
                value: null == (n = Vv((e => e.captions.textTracks)).find((e => e.id === g))) ? void 0 : n.label,
                onSelect: () => e(hp.SUBTITLES),
                hasPopup: !0
            },
            audio: {
                label: "Áudio",
                value: h(m),
                onSelect: () => e(hp.AUDIO),
                hasPopup: !0
            }
        };
        return He(je, {
            children: [v && He(lf, r({}, b.quality)), l && He(lf, r({}, b.speed)), u && He(lf, r({}, b.subtitles)), f && He(lf, r({}, b.audio)), i.touch && He(je, {
                children: [He(nf, {
                    buffer: !0
                }), He(YE, {
                    setMenuDisplayed: t
                })]
            })]
        })
    }
    ,
    [hp.QUALITY]: () => {
        const {qualities: e} = Vv((e => e.playback))
          , t = Vv((e => e.setPlayback))
          , n = e.map((e => r(r({}, e), {}, {
            label: "Auto" === e.label ? "Automático" : e.label
        })));
        return He(uf, {
            items: n,
            onSelect: e => t("qualities", e.currentTarget.dataset.id)
        })
    }
    ,
    [hp.SPEED]: () => {
        const {playbackRates: e} = Vv((e => e.playback))
          , t = Vv((e => e.setPlayback))
          , n = e.map((e => r(r({}, e), {}, {
            label: "Normal" === e.label ? "Normal" : e.label
        })));
        return He(uf, {
            items: n,
            onSelect: e => t("playbackRates", e.currentTarget.dataset.id)
        })
    }
    ,
    [hp.SUBTITLES]: ({setPanel: e, updateMetricsPayload: t}) => {
        const n = Vv((e => e.captions.textTracks))
          , o = Vv((e => e.setCaptions))
          , i = {
            customize: {
                label: "Customizar",
                onSelect: () => {
                    e(hp.CUSTOMIZE),
                    t({
                        has_clicked_customize: !0
                    })
                }
                ,
                hasPopup: !0
            }
        };
        return He(je, {
            children: [He(uf, {
                items: n,
                onSelect: e => {
                    const i = e.currentTarget.dataset.id
                      , r = n.find((e => e.id === i));
                    o("activeTextTrackId", i),
                    t({
                        language_selected: null == r ? void 0 : r.language,
                        language_provenance: (null == r ? void 0 : r.provenance) || null,
                        has_updated_language: !0
                    })
                }
            }), He(nf, {
                buffer: !0
            }), He(lf, r({}, i.customize)), He(KE, {
                setPanel: e
            })]
        })
    }
    ,
    [hp.AUDIO]: () => {
        const e = Vv((e => e.playback.audioTracks))
          , t = Vv((e => e.setPlayback))
          , n = qp((e => e.bigPicture))
          , o = Ve(!1)
          , i = Ve(e.find((e => !!e.enabled)));
        return ke(( () => {
            const e = i.current.label
              , t = os[i.current.provenance];
            return n.sendEvent(Xl.MULTI_AUDIO_TRACK_CLICK, {
                event_name: "audio_menu_opened",
                has_selected_track: o.current,
                initial_track: e,
                initial_track_provenance: t
            }),
            () => {
                n.sendEvent(Xl.MULTI_AUDIO_TRACK_CLICK, {
                    event_name: "audio_menu_closed",
                    has_selected_track: o.current,
                    initial_track: e,
                    initial_track_provenance: t
                })
            }
        }
        ), [n]),
        He(uf, {
            items: e,
            onSelect: r => {
                t("audioTracks", r.currentTarget.dataset.id),
                o.current = !0;
                const a = e.find((e => e.id === r.currentTarget.dataset.id));
                n.sendEvent(Xl.MULTI_AUDIO_TRACK_CLICK, {
                    event_name: "select_audio_track",
                    track_selected: a.label,
                    track_selected_provenance: os[a.provenance],
                    has_selected_track: o.current,
                    initial_track: i.current.label,
                    initial_track_provenance: os[i.current.provenance]
                })
            }
        })
    }
    ,
    [hp.CUSTOMIZE]: ({setPanel: e, updateMetricsPayload: t}) => {
        const n = {
            font: {
                label: "Fonte",
                onSelect: () => {
                    e(hp.FONT),
                    t({
                        has_clicked_font: !0
                    })
                }
                ,
                size: Ep.SMALL,
                hasPopup: !0
            },
            background: {
                label: "Fundo",
                onSelect: () => {
                    e(hp.BACKGROUND),
                    t({
                        has_clicked_background: !0
                    })
                }
                ,
                size: Ep.SMALL,
                hasPopup: !0
            },
            window: {
                label: "Janela",
                onSelect: () => {
                    e(hp.WINDOW),
                    t({
                        has_clicked_window: !0
                    })
                }
                ,
                size: Ep.SMALL,
                hasPopup: !0
            }
        };
        return He(je, {
            children: [He(lf, r({}, n.font)), He(lf, r({}, n.background)), He(lf, r({}, n.window)), He(qE, {
                updateMetricsPayload: t
            }), He(KE, {
                setPanel: e
            })]
        })
    }
    ,
    [hp.FONT]: ({setPanel: e, updateMetricsPayload: t}) => {
        const n = Vv((e => e.setCaptions))
          , o = Vv((e => e.captions.fontSize))
          , i = Vv((e => e.captions.fontFamily))
          , a = Vv((e => e.captions.fontOpacity))
          , l = Vv((e => e.captions.color))
          , s = Vv((e => e.captions.edgeStyle))
          , c = hd()
          , d = () => t({
            has_changed_font: !0,
            final_action_reset_all: !1
        })
          , u = {
            fontFamily: {
                label: c.fontFamily.title,
                items: Sa(c.fontFamily.items, i),
                onSelect: e => {
                    n("fontFamily", e.currentTarget.dataset.id),
                    d()
                }
                ,
                id: da.FONT_FAMILY_ACCORDION
            },
            color: {
                label: c.color.title,
                labelId: da.VP_CC_FONT_COLOR_LABEL,
                items: Sa(c.color.items, l),
                onSelect: e => {
                    n("color", e.currentTarget.dataset.id),
                    d()
                }
            },
            fontSize: {
                label: c.fontSize.title,
                labelId: da.VP_CC_FONT_SIZE_LABEL,
                items: Sa(c.fontSize.items, `${o}`),
                onSelect: e => {
                    n("fontSize", e.currentTarget.dataset.id),
                    d()
                }
            },
            fontOpacity: {
                label: c.fontOpacity.title,
                labelId: da.VP_CC_FONT_OPACITY_LABEL,
                items: Sa(c.fontOpacity.items, a),
                onSelect: e => {
                    n("fontOpacity", e.currentTarget.dataset.id),
                    d()
                }
            },
            edgeStyle: {
                label: c.edgeStyle.title,
                labelId: da.VP_CC_FONT_EDGE_STYLE_LABEL,
                items: Sa(c.edgeStyle.items, s),
                onSelect: e => {
                    n("edgeStyle", e.currentTarget.dataset.id),
                    d()
                }
                ,
                id: da.EDGE_STYLE_ACCORDION
            }
        };
        return He(je, {
            children: [He(_f, r({}, u.fontFamily)), He(vf, r({}, u.color)), He(mf, r({}, u.fontSize)), He(mf, r({}, u.fontOpacity)), He(_f, r({}, u.edgeStyle)), He(qE, {
                updateMetricsPayload: t
            }), He(KE, {
                setPanel: e
            })]
        })
    }
    ,
    [hp.BACKGROUND]: ({setPanel: e, updateMetricsPayload: t}) => {
        const n = Vv((e => e.setCaptions))
          , o = Vv((e => e.captions.bgColor))
          , i = Vv((e => e.captions.bgOpacity))
          , a = hd()
          , l = () => t({
            has_changed_background: !0,
            final_action_reset_all: !1
        })
          , s = {
            bgColor: {
                label: a.bgColor.title,
                labelId: da.VP_CC_BACKGROUND_COLOR_LABEL,
                items: Sa(a.bgColor.items, o),
                onSelect: e => {
                    n("bgColor", e.currentTarget.dataset.id),
                    l()
                }
            },
            bgOpacity: {
                label: a.bgOpacity.title,
                labelId: da.VP_CC_BACKGROUND_OPACITY_LABEL,
                items: Sa(a.bgOpacity.items, i),
                onSelect: e => {
                    n("bgOpacity", e.currentTarget.dataset.id),
                    l()
                }
            }
        };
        return He(je, {
            children: [He(vf, r({}, s.bgColor)), He(mf, r({}, s.bgOpacity)), He(qE, {
                updateMetricsPayload: t
            }), He(KE, {
                setPanel: e
            })]
        })
    }
    ,
    [hp.WINDOW]: ({setPanel: e, updateMetricsPayload: t}) => {
        const n = Vv((e => e.setCaptions))
          , o = Vv((e => e.captions.windowOpacity))
          , i = Vv((e => e.captions.windowColor))
          , a = hd()
          , l = () => t({
            has_changed_window: !0,
            final_action_reset_all: !1
        })
          , s = {
            windowColor: {
                label: a.windowColor.title,
                labelId: da.VP_CC_WINDOW_COLOR_LABEL,
                items: Sa(a.windowColor.items, i),
                onSelect: e => {
                    n("windowColor", e.currentTarget.dataset.id),
                    l()
                }
            },
            windowOpacity: {
                label: a.windowOpacity.title,
                labelId: da.VP_CC_WINDOW_OPACITY_LABEL,
                items: Sa(a.windowOpacity.items, o),
                onSelect: e => {
                    n("windowOpacity", e.currentTarget.dataset.id),
                    l()
                }
            }
        };
        return He(je, {
            children: [He(vf, r({}, s.windowColor)), He(mf, r({}, s.windowOpacity)), He(qE, {
                updateMetricsPayload: t
            }), He(KE, {
                setPanel: e
            })]
        })
    }
    ,
    [hp.PREVIEW]: ({updateMetricsPayload: e}) => He(je, {
        children: [He($E, {}), He(qE, {
            updateMetricsPayload: e
        })]
    })
}
  , jE = {
    [hp.EMPTY]: () => He(je, {}),
    [hp.QUALITY]: ({onBack: e, setMenuDisplayed: t}) => He(of, {
        title: "Qualidade",
        onBack: e,
        setMenuDisplayed: t
    }),
    [hp.SPEED]: ({onBack: e, setMenuDisplayed: t}) => He(of, {
        title: "Velocidade",
        onBack: e,
        setMenuDisplayed: t
    }),
    [hp.PREFS]: ({setMenuDisplayed: e}) => Vv((e => e.appearance.isMenuBlockingUI)) && He(of, {
        title: "Configurações",
        setMenuDisplayed: e
    }),
    [hp.SUBTITLES]: ({setMenuDisplayed: e, onBack: t}) => He(of, {
        title: "CC/legendas",
        onBack: t,
        setMenuDisplayed: e
    }),
    [hp.AUDIO]: ({onBack: e, setMenuDisplayed: t}) => He(of, {
        title: "Áudio",
        onBack: e,
        setMenuDisplayed: t
    }),
    [hp.CUSTOMIZE]: ({onBack: e, setMenuDisplayed: t}) => He(of, {
        title: "Customizar",
        onBack: e,
        setMenuDisplayed: t
    }),
    [hp.FONT]: ({onBack: e, setMenuDisplayed: t}) => He(of, {
        title: "Fonte",
        onBack: e,
        setMenuDisplayed: t
    }),
    [hp.BACKGROUND]: ({onBack: e, setMenuDisplayed: t}) => He(of, {
        title: "Fundo",
        onBack: e,
        setMenuDisplayed: t
    }),
    [hp.WINDOW]: ({onBack: e, setMenuDisplayed: t}) => He(of, {
        title: "Janela",
        onBack: e,
        setMenuDisplayed: t
    }),
    [hp.PREVIEW]: ({onBack: e, setMenuDisplayed: t}) => He(of, {
        title: "Visualização",
        onBack: e,
        setMenuDisplayed: t
    })
}
  , XE = hp.PREFS
  , ZE = [hp.SUBTITLES, hp.CUSTOMIZE, hp.FONT, hp.BACKGROUND, hp.WINDOW, hp.PREVIEW]
  , QE = ({isMenuDisplayed: e, setMenuDisplayed: t, buttonRef: n, progressBarAndButtonsRef: o}) => {
    const i = Vv((e => e.events))
      , a = Vv((e => e.playback.playbackRates))
      , {panel: l, setPanel: s, goToPreviousPanel: c} = ( (e, t) => {
        const [n,o] = Me(e)
          , i = Ve([e])
          , r = Ve(null);
        return ke(( () => {
            t ? clearTimeout(r.current) : r.current = setTimeout(( () => {
                i.current = [e],
                o(e)
            }
            ), Lc)
        }
        ), [e, t]),
        {
            panel: n,
            setPanel: e => {
                e !== n && (i.current.push(e),
                o(e))
            }
            ,
            goToPreviousPanel: () => {
                if (i.current.length > 1) {
                    i.current.pop();
                    const e = i.current[i.current.length - 1];
                    o(e)
                }
            }
        }
    }
    )(XE, e)
      , d = Ve(l)
      , u = Ve(!1)
      , _ = (e => zE[e] || zE[hp.EMPTY])(l)
      , p = (e => jE[e] || jE[hp.EMPTY])(l)
      , m = l === hp.SPEED ? a.length : null
      , {updateCCMetricsPayload: v, sendBPClosedCaptionsClickEvent: f} = ( () => {
        const e = qp((e => e.bigPicture))
          , t = Vv((e => e.captions.language))
          , n = Vv((e => e.captions.provenance))
          , o = Vv((e => e.captions.fontSize))
          , i = Vv((e => e.captions.fontOpacity))
          , a = Vv((e => e.captions.fontFamily))
          , l = Vv((e => e.captions.color))
          , s = Vv((e => e.captions.edgeStyle))
          , c = Vv((e => e.captions.bgColor))
          , d = Vv((e => e.captions.bgOpacity))
          , u = Vv((e => e.captions.windowColor))
          , _ = Vv((e => e.captions.windowOpacity))
          , p = Ve({
            fontSize: o,
            fontOpacity: i,
            fontColor: l,
            fontFamily: a,
            edgeStyle: s,
            bgColor: c,
            bgOpacity: d,
            windowColor: u,
            windowOpacity: _
        })
          , m = Ve({
            language_selected: t || "off",
            has_updated_language: !1,
            prev_selected_language: t || "off",
            language_provenance: n || null,
            prev_language_provenance: n || null,
            has_clicked_customize: !1,
            has_customized: !1,
            has_clicked_font: !1,
            has_changed_font: !1,
            has_clicked_background: !1,
            has_changed_background: !1,
            has_clicked_window: !1,
            has_changed_window: !1,
            has_reset_all: !1,
            final_action_reset_all: !1
        })
          , v = Be((e => {
            m.current = r(r({}, m.current), e)
        }
        ), []);
        return ke((function() {
            const e = o !== p.current.fontSize || l !== p.current.fontColor || a !== p.current.fontFamily || i !== p.current.fontOpacity || s !== p.current.edgeStyle || c !== p.current.bgColor || d !== p.current.bgOpacity || u !== p.current.windowColor || _ !== p.current.windowOpacity;
            v({
                has_customized: e
            })
        }
        ), [o, i, l, a, s, c, d, u, _, v]),
        {
            sendBPClosedCaptionsClickEvent: () => {
                e.sendEvent(Xl.CLOSED_CAPTIONS_CLICK, m.current),
                m.current = r(r({}, m.current), {}, {
                    prev_language_provenance: m.current.language_provenance || null,
                    prev_selected_language: m.current.language_selected,
                    has_updated_language: !1,
                    has_clicked_customize: !1,
                    has_customized: !1,
                    has_clicked_font: !1,
                    has_changed_font: !1,
                    has_clicked_background: !1,
                    has_changed_background: !1,
                    has_clicked_window: !1,
                    has_changed_window: !1,
                    has_reset_all: !1,
                    final_action_reset_all: !1
                }),
                p.current = {
                    fontSize: o,
                    fontOpacity: i,
                    fontColor: l,
                    fontFamily: a,
                    edgeStyle: s,
                    bgColor: c,
                    bgOpacity: d,
                    windowColor: u,
                    windowOpacity: _
                }
            }
            ,
            updateCCMetricsPayload: v
        }
    }
    )();
    return ke(( () => {
        ZE.includes(d.current) && l === XE && f(),
        ZE.includes(l) && !u.current && (i.fire($i),
        u.current = !0),
        d.current = l
    }
    ), [l, f, i]),
    He(Jv, {
        ariaLabel: "Configurações",
        type: fp.PREFS,
        isMenuDisplayed: e,
        setMenuDisplayed: t,
        panel: l,
        buttonRef: n,
        progressBarAndButtonsRef: o,
        toggleKey: ml.PrefsMenu,
        panelContent: He(_, {
            setPanel: s,
            setMenuDisplayed: t,
            updateMetricsPayload: ZE.includes(l) ? v : void 0
        }),
        headerContent: He(p, {
            setPanel: s,
            setMenuDisplayed: t,
            onBack: c
        }),
        resizeDependencies: m,
        onBack: c
    })
}
  , JE = ({setMenuDisplayed: e}) => Vv((e => e.appearance.isMenuBlockingUI)) && He(of, {
    title: "Capítulos",
    setMenuDisplayed: e
});
const eg = ({chapterId: e, className: t}) => {
    const n = Vv((e => e.bigPicture))
      , o = Vv((e => e.embed.parentUrl))
      , r = Vv((e => e.chapters.chapterShareBaseUrl))
      , a = Vv((e => e.debug.clipId))
      , l = Vv((e => e.playback.canSeekForward))
      , [s,c] = Me(!1)
      , [d,u] = Me(!1)
      , _ = Aa("ChaptersCopyLinkButton_module_button__fd58dc8d", i.touch && "ChaptersCopyLinkButton_module_touchDevice__fd58dc8d", t)
      , p = "copy-link-button-tooltip"
      , m = o ? function(e, t, n) {
        const [o] = n.split("#");
        return `${o}#vimeo_chapter_${e}=${t}`
    }(a, e, o) : function(e, t) {
        if (!t)
            return "";
        const [n] = t.split("#");
        return `${n}#chapter=${e}`
    }(e, r);
    if (!m || !l)
        return null;
    const v = s || i.touch ? He("span", {
        className: "ChaptersCopyLinkButton_module_linkCopied__fd58dc8d",
        children: [He(zv, {
            name: Wp.CHECKMARK,
            className: "ChaptersCopyLinkButton_module_linkCopiedIcon__fd58dc8d"
        }), "Link copiado"]
    }) : "Copiar link";
    return He("div", {
        className: "ChaptersCopyLinkButton_module_tooltipContainer__fd58dc8d",
        children: He(Ef, {
            id: p,
            tooltipContent: v,
            visible: s || d,
            position: ff.LEFT,
            margin: 4,
            preventFocusOnClick: !0,
            children: He("div", {
                className: "ChaptersCopyLinkButton_module_buttonWrapper__fd58dc8d",
                children: He(Df, {
                    linkUrl: m,
                    className: _,
                    onClick: () => {
                        n.sendEvent(Xl.SHARE_CHAPTER, {
                            chapter_id: e
                        })
                    }
                    ,
                    onPointerEnter: () => u(!0),
                    onPointerLeave: () => u(!1),
                    onFocus: () => u(!0),
                    onBlur: () => u(!1),
                    icon: He("div", {
                        className: "ChaptersCopyLinkButton_module_iconContainer__fd58dc8d",
                        children: He(zv, {
                            name: Wp.LINK
                        })
                    }),
                    ariaDescribedBy: p,
                    setDisplayLinkCopied: c
                })
            })
        })
    })
}
;
var tg = "ChaptersPanelMenuOption_module_active__22a198a7";
const ng = ({startTime: e, id: t, chapterId: n, active: o, label: i, onMouseEnter: a, onMouseLeave: l, onSelect: s}) => {
    const c = Pm()(e)
      , {onClick: d, onKeyDown: u} = mp(s)
      , _ = Aa("ChaptersPanelMenuOption_module_chapterListItem__22a198a7", o && tg, !c && "ChaptersPanelMenuOption_module_disabled__22a198a7")
      , p = Aa(o && tg, "ChaptersPanelMenuOption_module_chapterListButton__22a198a7", na.EXCLUDE_GLOBAL_BUTTON_STYLES);
    return He("div", {
        className: _,
        children: [He("button", r(r({
            id: t,
            role: "menuitem",
            "data-id": t,
            disabled: !c || null,
            "data-testid": "chapter-list-item-button",
            tabIndex: 0,
            className: p,
            onClick: d,
            onKeyDown: u,
            onMouseEnter: a,
            onMouseLeave: l
        }, hf), {}, {
            children: He("div", {
                className: "ChaptersPanelMenuOption_module_chapterInfoContainer__22a198a7",
                children: [He("div", {
                    className: "ChaptersPanelMenuOption_module_chapterTitleText__22a198a7",
                    children: i
                }), He("div", {
                    className: "ChaptersPanelMenuOption_module_chapterStartTime__22a198a7",
                    children: Ya(e)
                })]
            })
        })), He(eg, {
            className: "ChaptersPanelMenuOption_module_copyLinkButton__22a198a7",
            chapterId: n
        })]
    }, t)
}
  , og = ({setMenuDisplayed: e, onMenuOptionMouseEnter: t, onMenuOptionMouseLeave: n}) => {
    const o = Vv((e => e.events))
      , i = Vv((e => e.chapters.chapters))
      , r = Vv((e => e.chapters.activeCueId))
      , a = qp((e => e.bigPicture))
      , l = i.map((e => ({
        label: e.text,
        id: e.cueId,
        active: e.cueId === r,
        startTime: e.startTime,
        chapterId: e.chapterId
    })));
    return He(uf, {
        items: l,
        onSelect: t => {
            const n = t.currentTarget.dataset.id;
            "string" == typeof n && (o.fire(Yn, parseFloat(n) + .001, "menu"),
            a.sendEvent(Xl.CHAPTER_SELECTED, {
                chapter_id: parseInt(n),
                provenance: null
            })),
            e(!1)
        }
        ,
        onMenuOptionMouseEnter: t,
        onMenuOptionMouseLeave: n,
        itemComponent: ng
    })
}
  , ig = ({isMenuDisplayed: e, setMenuDisplayed: t, buttonRef: n, progressBarAndButtonsRef: o, onMenuOptionMouseEnter: i, onMenuOptionMouseLeave: r}) => He(Jv, {
    ariaLabel: "Capítulos",
    type: fp.CHAPTERS,
    isMenuDisplayed: e,
    setMenuDisplayed: t,
    panel: hp.CHAPTERS,
    buttonRef: n,
    progressBarAndButtonsRef: o,
    panelContent: He(og, {
        setMenuDisplayed: t,
        onMenuOptionMouseEnter: i,
        onMenuOptionMouseLeave: r
    }),
    headerContent: He(JE, {
        setMenuDisplayed: t
    })
});
const rg = ({buttonProperties: e={}}) => {
    const t = Ve(null)
      , n = Ve(null)
      , o = Vv((e => e.setPlayback))
      , a = Vv((e => e.setDisplayList))
      , l = Vv((e => e.playback.volume))
      , s = Vv((e => e.playback.muted)) ? 0 : l
      , c = Vv((e => e.playback.supportsSettingVolume))
      , d = Vv((e => e.displayList.controlBar))
      , [u,_] = Me(!1)
      , p = 100 * s
      , [m,v] = Me(!1)
      , [f,h] = Me(!1)
      , E = Dp(hc.VOLUME_SLIDER) && c
      , g = u && E
      , b = Math.round(100 * s) + "% de volume";
    ke(( () => {
        d || _(!1)
    }
    ), [d]);
    const C = e => {
        O(e)
    }
      , T = () => {
        _(!0),
        a("menu", !1)
    }
      , y = e => {
        La(t.current, e) || La(null == n ? void 0 : n.current, e) || _(!1),
        v(!1),
        document.removeEventListener("mouseup", y),
        document.removeEventListener("mousemove", C),
        document.removeEventListener("pointerup", y),
        document.removeEventListener("pointermove", C)
    }
      , L = e => {
        v(!0),
        O(e),
        i.pointerEvents ? (document.addEventListener("pointerup", y),
        document.addEventListener("pointermove", C)) : (document.addEventListener("mouseup", y),
        document.addEventListener("mousemove", C))
    }
      , A = () => {
        m || _(!1)
    }
      , S = () => h(!0)
      , I = () => h(!1);
    function O(e) {
        let n = e.clientY;
        e.targetTouches && e.targetTouches.length && (n = e.targetTouches[0].clientY,
        e.preventDefault());
        const i = function(e) {
            const n = pr(t.current).top
              , o = pr(t.current).bottom;
            return fr((o - e) / (o - n), 0, 100)
        }(n);
        o("volume", i)
    }
    const P = Aa("VolumeControl_module_volumeControl__02ffae11", ta.VOLUME, Sf.focusable)
      , R = Aa("VolumeControl_module_volumeBar__02ffae11", f || m ? "VolumeControl_module_mouseEnteredSlider__02ffae11" : "")
      , N = !E || e.ariaHidden || void 0
      , D = i.pointerEvents ? {
        onPointerEnter: T,
        onPointerLeave: A
    } : {
        onMouseEnter: T,
        onMouseLeave: A
    }
      , w = i.pointerEvents ? {
        onPointerDown: L,
        onPointerEnter: S,
        onPointerLeave: I
    } : {
        onMouseDown: L,
        onMouseEnter: S,
        onMouseLeave: I
    };
    return He("div", r(r({
        className: "VolumeControl_module_volumeControlContainer__02ffae11"
    }, D), {}, {
        "data-volume-control-container": !0,
        children: [He(pE, r({
            ref: n
        }, e)), He(Hv, {
            visible: g,
            children: He("div", r(r({
                role: "slider",
                className: P,
                ref: t,
                tabIndex: E ? 0 : -1,
                "aria-label": "Volume (use as teclas de setas para cima/baixo para mudar)",
                "aria-valuenow": 100 * s,
                "aria-valuetext": b,
                "aria-valuemin": 0,
                "aria-valuemax": 100,
                "aria-hidden": N,
                onBlur: () => {
                    m || _(!1)
                }
                ,
                onFocus: () => {
                    _(!0),
                    a("menu", !1)
                }
                ,
                onTouchMove: O
            }, w), {}, {
                "data-volume-control": !0,
                children: He("div", {
                    className: R,
                    children: [He("div", {
                        className: "VolumeControl_module_volumeBarFill__02ffae11",
                        style: {
                            height: `${p}%`
                        }
                    }), He("div", {
                        className: "VolumeControl_module_sliderHandle__02ffae11",
                        style: {
                            bottom: `${p}%`
                        }
                    })]
                })
            }))
        })]
    }))
}
;
var ag = "ControlBarButtonsAndMenusV1_module_progressHidden__948bfa96"
  , lg = "ControlBarButtonsAndMenusV1_module_buttonsHidden__948bfa96"
  , sg = "ControlBarButtonsAndMenusV1_module_collapsingEnabled__948bfa96"
  , cg = "ControlBarButtonsAndMenusV1_module_canScroll__948bfa96";
const dg = [Pp.VIMEO_LOGO]
  , ug = ({menuProps: e}) => {
    const t = Bv()
      , n = Vv((e => e.appearance.isMenuBlockingUI))
      , o = Vv((e => e.appearance.isMenuVerticalVideoMode))
      , i = Vv((e => e.controlBar.showAllControls))
      , a = Vv((e => e.displayList.controlBarButtons))
      , l = Vv((e => e.displayList.progressBar))
      , s = Vv((e => e.controlBar.isExpanded))
      , c = gp()
      , d = Np()
      , u = Ve()
      , _ = Ve()
      , p = Object.keys(d).filter((e => d[e]))
      , m = Object.keys(c).filter((e => c[e]))
      , v = !!p.length || !!m.length
      , f = p.concat(m).filter((e => !dg.includes(e)))
      , h = f.length > 0
      , E = f.length > 1
      , [g,b] = Me(!1)
      , C = () => {
        if (t.getState().controlBar.showAllControls)
            return void b(!1);
        const e = u.current
          , n = _.current
          , o = null == e ? void 0 : e.children;
        if (!n || null == o || !o.length || !t.getState().displayList.controlBarButtons)
            return;
        const i = n.clientWidth
          , r = Array.from(o).reduce(( (e, t) => e + t.clientWidth + 4), 4);
        b(i < r)
    }
    ;
    Gp(u, C, 100),
    ke(( () => {
        C()
    }
    ), [p.length, m.length]);
    const T = !n && !o
      , y = !i && E && g
      , L = !i && E
      , A = !a && E
      , S = !l && !A && h
      , I = d[Pp.VIMEO_LOGO]
      , O = Aa("ControlBarButtonsAndMenusV1_module_wrapper__948bfa96", A && lg, !l && ag, s && "ControlBarButtonsAndMenusV1_module_progressExpanded__948bfa96")
      , P = Aa("ControlBarButtonsAndMenusV1_module_collapsibleWrapper__948bfa96", A && lg, !l && ag, L && sg, y && cg, S && "ControlBarButtonsAndMenusV1_module_buttonsOnly__948bfa96", I && "ControlBarButtonsAndMenusV1_module_vimeoLogoEnabled__948bfa96")
      , R = Aa("ControlBarButtonsAndMenusV1_module_collapsibleContent__948bfa96", A && lg, L && sg, y && cg);
    if (!v)
        return null;
    const N = {
        onFocus: e => {
            const t = null == e ? void 0 : e.target;
            if (!t || !a || i || !u.current || !_.current || !g)
                return;
            const n = pr(t)
              , o = pr(_.current);
            if (n.left > o.left && n.right < o.right)
                return;
            const r = n.right - o.width;
            u.current.scrollTo({
                top: 0,
                left: r,
                behavior: "smooth"
            })
        }
    };
    return A && (N.ariaHidden = !0),
    He("div", {
        className: O,
        children: [L && He(CE, {}), He("div", {
            className: P,
            ref: _,
            onKeyDown: e => {
                "ArrowLeft" !== e.code && "ArrowRight" !== e.code || e.preventDefault()
            }
            ,
            role: "none",
            children: He("div", {
                className: R,
                ref: u,
                role: "none",
                children: [d[Pp.VOLUME] && He(rg, {
                    buttonProperties: N
                }), d[Pp.CC] && He(hE, r({}, N)), c[fp.PREFS] && He(uE, r(r({}, e[fp.PREFS]), {}, {
                    ref: e[fp.PREFS].buttonRef
                }, N)), c[fp.TRANSCRIPT] && He(bE, r({}, N)), T && c[fp.PREFS] && He(QE, r({}, e[fp.PREFS])), c[fp.CHAPTERS] && He(fE, r(r({}, e[fp.CHAPTERS]), {}, {
                    ref: e[fp.CHAPTERS].buttonRef
                }, N)), T && c[fp.CHAPTERS] && He(ig, r({}, e[fp.CHAPTERS])), d[Pp.CHROMECAST] && He(gE, r({}, N)), d[Pp.AIRPLAY] && He(vE, r({}, N)), d[Pp.STEREOSCOPIC] && He(EE, r({}, N)), d[Pp.PIP] && He(_E, r({}, N)), d[Pp.FULLSCREEN] && He(dE, r({}, N))]
            })
        }), I && He(mE, {})]
    })
}
;
var _g = "ControlBarButtonsAndMenusV2_module_collapsingEnabled__962f459b"
  , pg = "ControlBarButtonsAndMenusV2_module_canScroll__962f459b"
  , mg = "ControlBarButtonsAndMenusV2_module_buttonsHidden__962f459b";
const vg = [Pp.VIMEO_LOGO]
  , fg = ({menuProps: e, controlsContainerRef: t, progressBarAndButtonsRef: n}) => {
    const o = Bv()
      , i = Vv((e => e.appearance.isMenuBlockingUI))
      , a = Vv((e => e.appearance.isMenuVerticalVideoMode))
      , l = Vv((e => e.controlBar.showAllControls))
      , s = Vv((e => e.displayList.controlBarButtons))
      , c = Vv((e => e.controlBar.isExpanded))
      , d = Vv((e => e.embed.playbar))
      , u = gp()
      , _ = Np()
      , p = Ve(null)
      , m = Ve()
      , v = Ve()
      , f = Object.keys(_).filter((e => _[e]))
      , h = Object.keys(u).filter((e => u[e]))
      , E = !!f.length || !!h.length
      , g = f.concat(h).filter((e => !vg.includes(e)))
      , b = g.length > 1
      , C = g.length > 0
      , [T,y] = Me(!1)
      , [L,A] = Me(0)
      , S = () => {
        const e = null == t ? void 0 : t.current
          , i = null == n ? void 0 : n.current
          , r = p.current
          , a = m.current
          , l = v.current
          , s = null == a ? void 0 : a.children;
        if (!(e && i && l && null != s && s.length))
            return void A(0);
        if (!o.getState().displayList.controlBarButtons && !o.getState().controlBar.showAllControls && b)
            return void A(0);
        const c = e.clientWidth - Array.from(r.children).reduce(( (e, t) => t === l ? e : e + t.clientWidth + 4), 8)
          , d = a.clientWidth + 8;
        A(Math.min(c, d));
        const u = l.clientWidth && l.scrollWidth > l.clientWidth;
        y(u)
    }
    ;
    Gp(t, S, 100),
    Gp(v, S, 100),
    ke(( () => {
        S()
    }
    ), [f.length, h.length, s]);
    const I = !i && !a
      , O = !l && b
      , P = O && T
      , R = O && !s
      , N = Aa("ControlBarButtonsAndMenusV2_module_wrapper__962f459b", O && _g, R && mg, c && "ControlBarButtonsAndMenusV2_module_progressExpanded__962f459b", !d && "ControlBarButtonsAndMenusV2_module_progressDisabled__962f459b", !C && "ControlBarButtonsAndMenusV2_module_noCollapsibleButtons__962f459b")
      , D = Aa("ControlBarButtonsAndMenusV2_module_collapsibleWrapper__962f459b", R && mg, O && _g, P && pg)
      , w = Aa("ControlBarButtonsAndMenusV2_module_collapsibleContent__962f459b", R && mg, O && _g, P && pg);
    if (!E)
        return null;
    const k = {
        onFocus: e => {
            const t = null == e ? void 0 : e.target;
            if (!t || !s || l || !m.current || !v.current || !T)
                return;
            const n = pr(t)
              , o = pr(v.current);
            if (n.left > o.left && n.right < o.right)
                return;
            const i = n.right - o.width;
            m.current.scrollTo({
                top: 0,
                left: i,
                behavior: "smooth"
            })
        }
    };
    return R && (k.ariaHidden = !0),
    He("div", {
        className: N,
        ref: p,
        children: [He("div", {
            className: D,
            ref: v,
            onKeyDown: e => {
                "ArrowLeft" !== e.code && "ArrowRight" !== e.code || e.preventDefault()
            }
            ,
            role: "none",
            style: {
                maxWidth: `${L}px`
            },
            tabIndex: -1,
            children: He("div", {
                className: w,
                ref: m,
                role: "none",
                children: [_[Pp.VOLUME] && He(rg, {
                    buttonProperties: k
                }), _[Pp.CC] && He(hE, r({}, k)), u[fp.PREFS] && He(uE, r(r({}, e[fp.PREFS]), {}, {
                    ref: e[fp.PREFS].buttonRef
                }, k)), u[fp.TRANSCRIPT] && He(bE, r({}, k)), I && u[fp.PREFS] && He(QE, r({}, e[fp.PREFS])), u[fp.CHAPTERS] && He(fE, r(r({}, e[fp.CHAPTERS]), {}, {
                    ref: e[fp.CHAPTERS].buttonRef
                }, k)), I && u[fp.CHAPTERS] && He(ig, r({}, e[fp.CHAPTERS])), _[Pp.CHROMECAST] && He(gE, r({}, k)), _[Pp.AIRPLAY] && He(vE, r({}, k)), _[Pp.STEREOSCOPIC] && He(EE, r({}, k)), _[Pp.PIP] && He(_E, r({}, k)), _[Pp.FULLSCREEN] && He(dE, r({}, k))]
            })
        }), O && He(CE, {}), _[Pp.VIMEO_LOGO] && He(mE, {})]
    })
}
  , hg = e => {
    const t = Vv((e => e.embed.flags.small_player_v2));
    return He(t ? fg : ug, r({}, e))
}
  , Eg = ({menuProps: e}) => {
    const t = gp()
      , n = Vv((e => e.appearance.isMenuBlockingUI))
      , o = Vv((e => e.appearance.isMenuVerticalVideoMode));
    return (n || o) && He(je, {
        children: [t[fp.PREFS] && He(QE, r({}, e[fp.PREFS])), t[fp.CHAPTERS] && He(ig, r({}, e[fp.CHAPTERS]))]
    })
}
  , gg = () => {
    const e = Ve(null)
      , t = Vv((e => e.displayList.controlBar))
      , n = Vv((e => e.displayList.outro))
      , o = Vv((e => e.playback.playInitiated))
      , i = Vv((e => e.embed.isTrailer))
      , a = Vv((e => e.displayList.controlBarButtons))
      , l = Vv((e => e.controlBar.showAllControls))
      , s = Vv((e => e.embed.playbar))
      , c = WE()
      , d = Sp() === Ap.CENTER
      , u = i && !o
      , _ = Dp(hc.PROGRESS_BAR) && s
      , [p,m] = Me(null)
      , v = Lp({
        setHoveredChapterId: m,
        progressBarAndButtonsRef: e
    })
      , f = Aa("ControlBarV1_module_controlBarWrapper__58eeb942", d && "ControlBarV1_module_centerPlayButton__58eeb942")
      , h = Aa(ea.VP_CONTROLS, "ControlBarV1_module_controls__58eeb942", u && "ControlBarV1_module_trailer__58eeb942")
      , E = Aa("ControlBarV1_module_progressBarAndButtons__58eeb942", !_ && "ControlBarV1_module_progressBarDisabled__58eeb942", l && "ControlBarV1_module_showAllControls__58eeb942", a && !l && "ControlBarV1_module_buttonsExpanded__58eeb942");
    return He(tf, {
        children: [He("div", {
            className: f,
            children: [He(rE, {
                controlBarVisibilityHandlers: c
            }), He(Hv, {
                visible: t,
                children: He("div", r(r({
                    className: h
                }, c), {}, {
                    "data-control-bar": !0,
                    children: !n && !u && He("div", {
                        className: E,
                        ref: e,
                        children: [_ && He(GE, {
                            hoveredChapterId: p
                        }), He(hg, {
                            menuProps: v
                        })]
                    })
                }))
            }), He(yE, {})]
        }), He(Eg, {
            menuProps: v
        })]
    })
}
;
var bg = "ControlBarV2_module_centerPlayButton__54cb9e14";
const Cg = () => {
    const e = Ve(null)
      , t = Ve(null)
      , n = Vv((e => e.displayList.controlBar))
      , o = Vv((e => e.displayList.outro))
      , i = Vv((e => e.playback.playInitiated))
      , a = Vv((e => e.embed.isTrailer))
      , l = Vv((e => e.embed.playbar))
      , s = Vv((e => e.controlBar.isExpanded))
      , c = WE()
      , d = Sp()
      , u = wm()
      , _ = d === Ap.CENTER
      , p = a && !i
      , m = Dp(hc.PROGRESS_BAR) && l
      , [v,f] = Me(null)
      , h = Lp({
        setHoveredChapterId: f,
        progressBarAndButtonsRef: t
    })
      , E = Aa("ControlBarV2_module_controlBarWrapper__54cb9e14", _ && bg)
      , g = Aa(ea.VP_CONTROLS, "ControlBarV2_module_controls__54cb9e14", p && "ControlBarV2_module_trailer__54cb9e14", _ && bg, s && "ControlBarV2_module_progressBarExpanded__54cb9e14", !u && "ControlBarV2_module_playButtonHidden__54cb9e14")
      , b = Aa("ControlBarV2_module_progressBarAndButtons__54cb9e14", !m && "ControlBarV2_module_progressBarDisabled__54cb9e14");
    return He(tf, {
        children: [He("div", {
            className: E,
            children: [He(rE, {
                controlBarVisibilityHandlers: c
            }), He(Hv, {
                visible: n,
                children: He("div", r(r({
                    className: g
                }, c), {}, {
                    "data-control-bar": !0,
                    ref: e,
                    children: !o && !p && He("div", {
                        className: b,
                        ref: t,
                        children: [m && He(GE, {
                            hoveredChapterId: v
                        }), He(hg, {
                            menuProps: h,
                            controlsContainerRef: e,
                            progressBarAndButtonsRef: t
                        })]
                    })
                }))
            }), He(yE, {})]
        }), He(Eg, {
            menuProps: h
        })]
    })
}
  , Tg = () => {
    const e = Vv((e => {
        var t;
        return null == (t = e.embed.flags) ? void 0 : t.small_player_v2
    }
    ));
    return He(e ? Cg : gg, {})
}
  , yg = ({styles: e}) => He(zv, {
    name: Wp.HEART_WIDER_FILLED,
    style: e
})
  , Lg = ({styles: e}) => He(zv, {
    name: Wp.HEART_WIDER_BROKEN_FILLED,
    style: e
});
var Ag = "AnimatedClock_module_hands__167fcd36"
  , Sg = "AnimatedClock_module_reverse__167fcd36";
const Ig = ({style: e, animateDirection: t="forward"}) => {
    const n = Aa(Ag, "AnimatedClock_module_hour__167fcd36", "reverse" === t && Sg)
      , o = Aa(Ag, "AnimatedClock_module_minute__167fcd36", "reverse" === t && Sg);
    return He("svg", {
        viewBox: "0 0 20 20",
        style: e,
        children: [He("polyline", {
            className: n,
            points: "9.64,4.68 10.56,4.68 11.28,11.21 8.93,11.21 9.64,4.68"
        }), He("polyline", {
            className: o,
            points: "14.19,13.65 13.7,14.14 8.58,10.4 10.44,8.5 14.19,13.65"
        }), He("circle", {
            className: "AnimatedClock_module_circle__167fcd36",
            cx: "10",
            cy: "10",
            r: "8",
            strokeWidth: "2"
        })]
    })
}
  , Og = ({styles: e}) => He(Ig, {
    style: e
})
  , Pg = ({styles: e}) => He(Ig, {
    animateDirection: "reverse",
    style: e
});
const Rg = () => {
    const e = Ve(null)
      , t = Vv((e => e.displayList.menu))
      , n = Vv((e => e.notification.currentNotification))
      , o = Vv((e => e.setNotification))
      , {width: i, height: r} = Vv((e => e.appearance.boundingClientRect))
      , a = Dp(hc.SIDE_DOCK_MENU);
    return He(zf, {
        fadeIn: !1,
        onContentChange: function(t) {
            null !== t && (clearTimeout(e.current),
            e.current = setTimeout(( () => {
                o("currentNotification", null)
            }
            ), 750))
        },
        targetContent: n,
        children: e => {
            const n = Aa("Notification_module_root__6dbb2d35", null !== e && "Notification_module_active__6dbb2d35", a && t && "Notification_module_behindSideDock__6dbb2d35")
              , o = function(e, t, n) {
                const o = e === Dv.WatchLaterAdded || e === Dv.WatchLaterRemoved ? .5 : .4
                  , i = n > t ? t : n;
                return {
                    width: `${Math.round(i * o * 1.6)}px`,
                    height: `${Math.round(i * o)}px`
                }
            }(e, i, r);
            return He("div", {
                className: n,
                children: [e === Dv.LikedAdded && He(yg, {
                    styles: o
                }), e === Dv.LikeRemoved && He(Lg, {
                    styles: o
                }), e === Dv.WatchLaterAdded && He(Og, {
                    styles: o
                }), e === Dv.WatchLaterRemoved && He(Pg, {
                    styles: o
                })]
            })
        }
    })
}
;
let Ng = function(e) {
    return e.Backward = "backward",
    e.Forward = "forward",
    e
}({});
const Dg = () => {
    const e = Vv((e => e.displayList.nudgeNotification))
      , t = Vv((e => e.nudge.direction))
      , n = Vv((e => e.nudge.time));
    return He(Hv, {
        visible: e,
        children: He("div", {
            "aria-hidden": "true",
            className: `NudgeNotification_module_nudge__f8bdde81 ${t === Ng.Backward && "NudgeNotification_module_nudgeBackward__f8bdde81"}`,
            children: He("div", {
                className: "NudgeNotification_module_nudgeInfo__f8bdde81",
                children: [He("div", {
                    className: "NudgeNotification_module_nudgeIcon__f8bdde81",
                    children: He(zv, {
                        name: Wp.FAST_FORWARD
                    })
                }), He("div", {
                    className: "NudgeNotification_module_nudgeTime__f8bdde81",
                    children: n ? n + " segundos" : ""
                })]
            })
        })
    })
}
;
var wg = "NudgeArea_module_nudgeArea__49409dbe";
let kg;
const Mg = () => {
    const e = Bv()
      , t = Vv((e => e.displayList.fullPlayerElement))
      , n = Vv((e => e.displayList.ad))
      , o = Vv((e => e.liveEvent.isLiveEvent))
      , r = Vv((e => e.liveEvent.dvrEnabled))
      , a = Vv((e => e.liveEvent.isArchived))
      , l = o && !a && !r
      , s = Vv((e => e.embed.background))
      , c = Vv((e => e.embed.controls))
      , d = Vv((e => e.displayList.outro))
      , u = Vv((e => e.config.video.spatial))
      , _ = Vv((e => e.progressController))
      , p = Vv((e => e.playback.playInitiated))
      , m = !(!i.spatialPlayback || !u)
      , v = i.touch && !t && !n && !l && !s && c && !d && !m
      , f = Vv((e => e.setPlayback))
      , h = Vv((e => e.setNudgeProperties))
      , E = Vv((e => e.startNudgeHideTimeout))
      , [g,b] = Me({
        left: 0,
        right: 0
    })
      , C = t => n => {
        let i;
        n.preventDefault(),
        t === Ng.Forward ? (i = g.left + 1,
        b({
            left: i,
            right: 0
        })) : (i = g.right + 1,
        b({
            left: 0,
            right: i
        })),
        clearTimeout(kg),
        kg = setTimeout(T, 250),
        i >= 2 && function(t, n) {
            let i, r;
            const {liveTailTime: a, liveEdgeTime: l, currentFragment: s, currentTime: c} = e.getState().playback;
            o ? (i = a,
            r = l) : ({startTime: i, endTime: r} = s);
            let d = 0;
            d = t === Ng.Forward ? c + 10 : c - 10;
            let u = _.getAllowedSeekTime(d);
            u < i && (u = i),
            u >= r && (u = r - .001),
            t === Ng.Forward && !_.canSeekNow && p || (u === d && h({
                direction: t,
                time: 10 + 10 * (n - 2)
            }),
            E(),
            f("currentTime", u, {
                seekType: "nudge"
            }))
        }(t, i)
    }
    ;
    function T() {
        b({
            left: 0,
            right: 0
        })
    }
    return v && He(je, {
        children: [He("div", {
            className: `${wg} NudgeArea_module_nudgeBackwardArea__49409dbe`,
            onTouchEnd: C(Ng.Backward)
        }), He("div", {
            className: `${wg} NudgeArea_module_nudgeForwardArea__49409dbe`,
            onTouchEnd: C(Ng.Forward)
        })]
    })
}
  , Vg = ({element: e, children: t}) => tt(He(je, {
    children: t
}), e);
var Bg = "HelpOverlay_module_hideOnSmall__9720f2ff"
  , xg = "HelpOverlay_module_arrow__9720f2ff";
const Ug = () => {
    const e = qp((e => e.embed.onsite))
      , t = Vv((e => e.embed.like))
      , n = Vv((e => e.embed.watchLater))
      , o = Vv((e => e.embed.share))
      , i = Vv((e => e.embed.transcript))
      , r = Vv((e => e.embed.aiWidget))
      , a = Vv((e => e.playback.drm))
      , l = Vv((e => e.playback.playInitiated))
      , s = [{
        key: "↑",
        text: "Aumentar volume",
        className: `${xg} ${Bg}`
    }, {
        key: "↓",
        text: "Abaixar volume",
        className: `${xg} ${Bg}`
    }, {
        key: "→",
        text: "Para frente",
        className: `${xg} ${Bg}`
    }, {
        key: "←",
        text: "Para trás",
        className: `${xg} ${Bg}`
    }, {
        key: "X",
        text: "Curtir",
        ignore: !t
    }, {
        key: "S",
        text: "Compartilhar",
        ignore: !o
    }, {
        key: "W",
        text: "Ver Depois",
        ignore: !n
    }, {
        key: "C",
        text: "Ativar/Desativar Closed Captions (CC)"
    }, {
        key: "H",
        text: "Ativar/desativar Menu de preferências"
    }, {
        key: "F",
        text: "Ativar/Desativar tela cheia"
    }, {
        key: "⇧T",
        text: "Alternar transcrição",
        ignore: !i
    }, {
        key: "⇧A",
        text: "Ativar/Desativar Vimeo AI",
        ignore: !r
    }, {
        key: "V",
        text: "Assistir no Vimeo",
        ignore: e
    }, {
        key: "J",
        text: "Para trás"
    }, {
        key: "K",
        text: "Reproduzir/Pausar"
    }, {
        key: "L",
        text: "Para frente"
    }, {
        key: "M",
        text: "Ativar som ou silenciar"
    }, {
        key: "P",
        text: "Frame da captura de tela",
        ignore: !("ClipboardItem"in window && "clipboard"in navigator) || a || !l
    }];
    return He(je, {
        children: [He("h1", {
            id: oa.VP_OVERLAY_LABELLEDBY,
            children: "Atalhos do Teclado"
        }), He("div", {
            className: "HelpOverlay_module_keysWrapper__9720f2ff",
            "data-help-keys": !0,
            children: s.map((e => !e.ignore && He("div", {
                className: `HelpOverlay_module_keyWrapper__9720f2ff ${e.className || ""}`,
                children: [He("div", {
                    className: "HelpOverlay_module_keySymbol__9720f2ff",
                    children: e.key
                }), He("div", {
                    className: "HelpOverlay_module_keyText__9720f2ff",
                    children: e.text
                })]
            })))
        })]
    })
}
  , Hg = () => {
    const e = Vv((e => e.overlay.incrementOverlayElementsUpdatedCount));
    return He(gh, {
        onEmbedShareVisibilityChange: e
    })
}
;
const Fg = [Dt, kt]
  , Gg = () => {
    const e = qp((e => e.embed.onsite))
      , t = qp((e => e.embed.videoId))
      , n = Vv((e => e.overlay.spatialRedirectContext))
      , o = {
        title: "headset" === n ? "Atualmente, a visualização com fone de ouvido não é suportada no seu navegador de dispositivo móvel." : null,
        buttonText: "Assista no aplicativo do Vimeo",
        lowerText: "browser-support" === n ? "Os vídeos em 360 não são suportados neste navegador" : null
    }
      , i = Vv((e => e.embed.doNotTrack))
      , r = Vv((e => !Fg.includes(e.embed.privacy)))
      , a = Vv((e => e.embed.shareUrl));
    return He(je, {
        children: [He(Hv, {
            visible: !0,
            children: He("div", {
                className: "SpatialRedirectOverlay_module_background__08f49e82"
            })
        }), "headset" === n && He("div", {
            className: "SpatialRedirectOverlay_module_title__08f49e82",
            children: o.title
        }), r && He(Nf, {
            className: "SpatialRedirectOverlay_module_button__08f49e82",
            onClick: () => {
                const n = i ? a : function(e) {
                    return `https://vimeo.page.link/?link=https%3A%2F%2Fvimeo.com%2F${e}%3Futm_source%3Dvimeo%26utm_campaign%3Dmobileweb%26utm_content%3Dplayer-button-360video&apn=com.vimeo.android.videoapp&ibi=com.vimeo&isi=425194759&utm_source=vimeo&utm_campaign=mobileweb&utm_content=player-button&ct=360video&pt=417731&efr=1`
                }(t);
                window.open(n, e && "_blank", e ? "noopener" : "")
            }
            ,
            children: o.buttonText
        }), "browser-support" === n && He("div", {
            className: "SpatialRedirectOverlay_module_lowerText__08f49e82",
            children: o.lowerText
        })]
    })
}
  , Wg = () => {
    const e = Vv((e => e.overlay.purpose))
      , t = Vv((e => e.displayList.overlay))
      , n = Vv((e => e.setDisplayList))
      , o = xa(e) ? null : e;
    return He(zf, {
        onContentChange: e => {
            n("overlay", !(null === e || e === Ba.EMPTY))
        }
        ,
        styleOverrides: {
            exitDone: {
                display: "block",
                visibility: "hidden"
            }
        },
        targetContent: o,
        children: n => He(Ah, {
            visible: n === e && t,
            children: [n === Ba.ERROR && He(Th, {}), n === Ba.HELP && He(Ug, {}), n === Ba.SHARE && He(Hg, {}), n === Ba.SPATIAL_REDIRECT && He(Gg, {})]
        })
    })
}
;
const Yg = () => {
    const {pipOverlay: e} = Vv((e => e.displayList));
    return He(Hv, {
        visible: e,
        children: He("div", {
            className: "PipOverlay_module_overlay__82a6be37",
            "aria-hidden": "true",
            children: [He(zv, {
                name: Wp.PIP
            }), He("div", {
                className: "PipOverlay_module_title__82a6be37",
                children: "Reproduzindo em PiP (picture-in-picture)"
            })]
        })
    })
}
;
const $g = () => {
    const e = Vv((e => e.liveEvent.isLiveEvent))
      , t = Vv((e => e.liveEvent.isPlayable))
      , n = Vv((e => e.playback.paused))
      , o = Vv((e => e.liveEvent.isEnded))
      , i = e && !o
      , r = Vv((e => e.displayList.controlBar))
      , a = Vv((e => e.displayList.topCenterActionItem))
      , l = Vv((e => e.displayList.title))
      , s = Vv((e => e.displayList.toast))
      , c = Vv((e => e.playback.atLiveEdge));
    return !!i && He(Hv, {
        visible: (r || a) && !(l || s) && t && !n && c,
        children: He("div", {
            className: "LiveStatusLabelAndViewerCounter_module_liveStatusLabelAndViewerCounter__51a91077",
            "aria-hidden": "true",
            children: [He(zg, {}), He(Qg, {})]
        })
    })
}
;
var Kg = "LiveStatusLabel_module_offline__bf9dd22d"
  , qg = "LiveStatusLabel_module_live__bf9dd22d";
const zg = () => {
    const e = Vv((e => e.embed.hideLiveLabel))
      , t = Vv((e => e.liveEvent.isLiveEvent))
      , n = Vv((e => e.liveEvent.isPlayable))
      , o = Vv((e => e.liveEvent.isArchived))
      , i = Aa("LiveStatusLabel_module_liveStatusCircle__bf9dd22d", n ? qg : Kg)
      , r = Aa("LiveStatusLabel_module_liveStatusText__bf9dd22d", n ? qg : Kg);
    return t && !o && !e && He("div", {
        className: "LiveStatusLabel_module_liveStatusLabel__bf9dd22d",
        "data-live-status-label": !0,
        children: [He("div", {
            className: i
        }), He("span", {
            className: r,
            children: "AO VIVO"
        })]
    })
}
;
function jg(e, t) {
    try {
        var n = e()
    } catch (He) {
        return t(He)
    }
    return n && n.then ? n.then(void 0, t) : n
}
function Xg() {}
function Zg(e) {
    if (e && e.then)
        return e.then(Xg)
}
const Qg = () => {
    const e = qp((e => e.embed.videoId))
      , t = qp((e => e.config.vimeo_api_url))
      , n = Vv((e => e.events))
      , o = Vv((e => e.updatePhpTokens))
      , i = Vv((e => e.liveEvent.isPlayable))
      , r = Vv((e => e.embed.showViewerCount))
      , a = Vv((e => e.liveEvent.viewerCount))
      , l = Vv((e => e.liveEvent.liveStatsRequestSucceeded))
      , s = Vv((e => e.liveEvent.isStarted))
      , c = Vv((e => e.liveEvent.isOnline))
      , d = Vv((e => e.embed.privacy))
      , u = Vv((e => e.embed.videoUnlistedHash))
      , _ = Vv((e => e.user.vimeoBucketedLiveClientToken))
      , p = s && r && c
      , m = Be(function(e) {
        return function() {
            for (var t = [], n = 0; n < arguments.length; n++)
                t[n] = arguments[n];
            try {
                return Promise.resolve(e.apply(this, t))
            } catch (He) {
                return Promise.reject(He)
            }
        }
    }((function() {
        let i = `${e}`;
        d === ul.PRIVACY_UNLISTED && u && (i += `:${u}`);
        const r = `https://${t}/videos/${i}/stats/live`
          , a = {
            jwt_token: _
        };
        return Zg(jg((function() {
            return function(e, t) {
                try {
                    var n = Promise.resolve(e());
                    return t ? n.then(t) : n
                } catch (He) {
                    return Promise.reject(He)
                }
            }(o, (function() {
                return Zg(jg((function() {
                    return function(e, t) {
                        return e && e.then || (e = Promise.resolve(e)),
                        t ? e.then(t) : e
                    }(T({
                        url: r,
                        searchParams: a
                    }).json(), (function(e) {
                        e.viewers && n.fire($.LIVE_STATS_SUCCESS, {
                            viewerCount: e.viewers.current
                        })
                    }
                    ))
                }
                ), (function() {
                    n.fire($.LIVE_STATS_FAILURE)
                }
                )))
            }
            ))
        }
        ), (function(e) {
            n.fire($.LIVE_STATS_FAILURE)
        }
        )))
    }
    )), [n, o, e, t, _, d, u]);
    return ke(( () => {
        if (p) {
            m();
            const e = setInterval(m, 3e4);
            return () => clearInterval(e)
        }
        return () => {}
    }
    ), [p, m]),
    i && r && l && He("div", {
        className: "LiveViewerCounter_module_liveViewerCounter__3b9df3bd",
        "data-live-viewer-counter": !0,
        children: [He(zv, {
            className: "LiveViewerCounter_module_liveViewerCounterIcon__3b9df3bd",
            name: Wp.PERSON_FILLED
        }), He("span", {
            className: "LiveViewerCounter_module_liveViewerCountValue__3b9df3bd",
            "data-live-viewer-count": !0,
            children: a
        })]
    })
}
  , Jg = [wr.privateLocked, wr.privatePassword, wr.geoBlocked, wr.drmPlaybackUnavailable]
  , eb = {
    [Qa.LIGHT]: Za.EIGHTY,
    [Qa.DARK]: Za.TWENTY
}
  , tb = "transparent !important"
  , nb = () => {
    const e = qp((e => e.uuid))
      , t = qp((e => e.view))
      , n = qp((e => e.embed.transparent))
      , o = qp((e => e.colors.colorOne))
      , i = qp((e => e.colors.colorTwo))
      , r = qp((e => e.colors.colorThree))
      , a = qp((e => e.colors.colorFour))
      , l = [[Xa.ONE, el(o, Za.ONE_HUNDRED)], [Xa.TWO, el(i, Za.ONE_HUNDRED)], [Xa.THREE, el(r, Za.ONE_HUNDRED)], [Xa.FOUR, el(a, Za.ONE_HUNDRED, {
        forceHexAlpha: !0
    })], [Xa.ONE_MONOCHROME, el(o, Za.ONE_HUNDRED, {
        monochrome: !0
    })], [Xa.TWO_MONOCHROME, el(i, Za.ONE_HUNDRED, {
        monochrome: !0
    })], [Xa.ONE_OPACITY_NINETY, el(o, Za.NINETY, {
        forceHexAlpha: !0
    })], [Xa.TWO_OPACITY_NINETY, el(i, Za.NINETY, {
        forceHexAlpha: !0
    })], [Xa.THREE_OPACITY_TWENTY, el(r, Za.TWENTY)], [Xa.ONE_MONOCHROME_OPACITY_TWENTY, el(o, Za.TWENTY, {
        monochrome: !0
    })], [Xa.TWO_MONOCHROME_OPACITY_TWENTY, el(i, Za.TWENTY, {
        monochrome: !0
    })], [Xa.ONE_MONOCHROME_OPACITY_SIXTY, el(o, Za.SIXTY, {
        monochrome: !0
    })], [Xa.TWO_COMPLEMENT, el(i, Za.ONE_HUNDRED, {
        complement: !0
    })], [Xa.ONE_MONOCHROME_OPACITY_TWENTY_EIGHTY, el(o, eb, {
        monochrome: !0
    })], [Xa.TWO_MONOCHROME_OPACITY_TWENTY_EIGHTY, el(i, eb, {
        monochrome: !0
    })]];
    let s, c;
    return Jg.includes(t) ? (s = "#000 !important",
    c = tb) : n ? (s = tb,
    c = tb) : (s = `var(${Xa.FOUR})`,
    c = `var(${Xa.FOUR})`),
    He("style", {
        type: "text/css",
        "data-player-colors": e,
        children: [`.player-${e} {\n                ${tl(l)}\n            }`, `.player-${e} {\n                background-color: ${s};\n            }`, `.player-${e} .${ea.VP_VIDEO_WRAPPER} {\n                background-color: ${c};\n            }`]
    })
}
;
const ob = () => {
    const e = Vv((e => e.embed.rightContentAreaEnabled))
      , t = Vv((e => e.displayList.rightContentArea))
      , n = Vv((e => e.appearance.rightContentAreaAnimating));
    let o = Vv((e => e.element));
    const r = {
        transcript: {
            component: pb,
            displayed: Vv((e => e.displayList.transcript))
        },
        aiWidget: {
            component: Mb,
            displayed: Vv((e => e.displayList.aiWidget))
        }
    }
      , a = i.isGoogleBot && r.transcript.displayed;
    var l;
    a && (o = null == (l = o) ? void 0 : l.parentElement);
    const s = Aa("RightContentArea_module_rightContentArea__a0f39df8", t && "RightContentArea_module_visible__a0f39df8", Ps && "RightContentArea_module_iframeEmbed__a0f39df8", a && "RightContentArea_module_googleBot__a0f39df8")
      , c = Object.keys(r).some((e => {
        var t;
        return null == (t = r[e]) ? void 0 : t.displayed
    }
    ))
      , d = !t && n
      , u = d ? 400 : void 0
      , _ = d || c && t && !n ? void 0 : 0
      , p = {
        exitDone: {
            visibility: "hidden",
            display: "block"
        }
    };
    return e && tt(He("div", {
        id: oa.RIGHT_CONTENT_AREA,
        className: s,
        "aria-hidden": !t,
        children: Object.keys(r).map((function(e) {
            var t, n;
            const o = null == (t = r[e]) ? void 0 : t.component
              , i = null == (n = r[e]) ? void 0 : n.displayed;
            return o ? He(Hv, {
                duration: _,
                visible: i,
                delay: u,
                styleOverrides: p,
                children: He(o, {})
            }, e) : null
        }
        ))
    }), o)
}
;
const ib = () => {
    const [e,t] = Me(!1)
      , n = Vv((e => e.appearance.placeholderThumbnail))
      , o = Vv((e => e.appearance.appSizeMode))
      , a = Vv((e => e.appearance.appBreakpoint))
      , l = Vv((e => e.embed.rightContentAreaEnabled))
      , s = Vv((e => e.displayList.rightContentArea))
      , c = Vv((e => e.appearance.rightContentAreaAnimating))
      , d = Vv((e => e.element))
      , u = l && (s || c)
      , _ = a === sc.XS || a === sc.XXS || o === sl.MINI || o === sl.TINY
      , p = Aa("ContentAreaBackground_module_img__9da212ea", e && "ContentAreaBackground_module_loaded__9da212ea")
      , m = _ ? {
        visible: s,
        duration: 400
    } : {
        visible: u,
        duration: 0
    };
    return i.isGoogleBot ? null : tt(He(Hv, r(r({}, m), {}, {
        children: He("div", {
            className: "ContentAreaBackground_module_imgContainer__9da212ea",
            children: n && He("img", {
                onLoad: () => t(!0),
                alt: "Miniatura de foto do vídeo",
                className: p,
                src: n
            })
        })
    })), null == d ? void 0 : d.querySelector(`.${na.CONTENT_AREA_BACKGROUND_CONTAINER}`))
}
;
nt(".TranscriptError_lazy_module_refresh__a13befbe{background:#ffffff1a;border:none;border-radius:4px;gap:4px;height:32px;padding:4px 12px}.TranscriptError_lazy_module_icon__a13befbe{height:40px;width:40px}", {});
const {Provider: rb, useStore: ab} = xe()
  , lb = {
    timecodeDisplayed: !0,
    selectedSettingsMenu: Y_.MAIN,
    settingsDisplayed: !1,
    currentSearchResultIndex: 0,
    searchTerms: {
        terms: "",
        timestamp: null
    },
    searchResults: [],
    transcriptDisabled: !1,
    autofollowEnabled: !0
}
  , sb = ({children: e}) => {
    const t = Vv((e => e.subscribe))
      , n = Vv((e => e.captions.textTrackEls))
      , o = Vv((e => e.captions.rtlTracks))
      , i = Vv((e => e.config))
      , a = Vv((e => e.events))
      , l = Vv((e => e.displayList.transcript))
      , s = Vv((e => e.displayList.fullPlayerElement))
      , c = Vv((e => e.appearance.appBreakpoint))
      , d = Vv((e => e.appearance.appSizeMode))
      , u = qp((e => e.bigPicture))
      , _ = ( (e, t) => e.map((e => {
        const n = e.id.replace(sa.TEXT_TRACK_ID_PREFIX, "")
          , o = t.includes(n);
        return {
            id: e.id,
            label: e.label,
            language: e.srclang,
            rtl: o
        }
    }
    )))(n, o)
      , p = X_(i, _)
      , m = Ve(null == p ? void 0 : p.language);
    return He(rb, {
        createStore: () => Fe(( (e, n) => {
            const o = (t, n) => e((e => r(r({}, e), {}, {
                [t]: n
            })))
              , i = lb.selectedSettingsMenu
              , v = e => o("selectedSettingsMenu", e)
              , f = lb.settingsDisplayed
              , h = t => {
                var o, i;
                const l = {};
                if (t !== (null == (o = n()) ? void 0 : o.settingsDisplayed)) {
                    var s;
                    l.settingsDisplayed = t;
                    const e = null == (s = n()) || null == (s = s.selectedTrack) ? void 0 : s.language;
                    t ? u.sendEvent(Xl.EMBEDDED_TRANSCRIPT_CLICK, {
                        name: "open_embed_transcript_setting",
                        copy: "settings",
                        location: "player_embedded_transcript",
                        element: "embedded_transcript_settings_menu",
                        current_transcript_language: e
                    }) : t || e === m.current || (u.sendEvent(Xl.EMBEDDED_TRANSCRIPT_CLICK, {
                        name: "change_language_settings",
                        copy: e,
                        location: "player_embedded_transcript_settings",
                        element: "language_select_panel",
                        current_transcript_language: e
                    }),
                    m.current = e)
                }
                (null == (i = n()) ? void 0 : i.settingsDisplayed) && !t && (l.selectedSettingsMenu = lb.selectedSettingsMenu),
                Object.keys(l).length && e((e => r(r({}, e), l)));
                const c = t ? Wr : "";
                a.fire(Qn, c)
            }
              , E = lb.timecodeDisplayed
              , g = lb.currentSearchResultIndex
              , b = e => o("currentSearchResultIndex", e)
              , C = lb.searchResults
              , T = e => {
                0 === e.length && o("currentSearchResultIndex", 0),
                o("searchResults", e)
            }
              , y = lb.searchTerms
              , L = e => o("searchTerms", e)
              , A = !l || s
              , S = cb(c, d)
              , I = lb.autofollowEnabled;
            function O() {
                L(lb.searchTerms),
                T(lb.searchResults),
                b(lb.currentSearchResultIndex)
            }
            return t((e => {
                var t;
                return null == e || null == (t = e.displayList) ? void 0 : t.transcript
            }
            ), (e => {
                e || (h(lb.settingsDisplayed),
                v(lb.selectedSettingsMenu))
            }
            )),
            t((e => {
                var t, n;
                return {
                    transcriptVisible: null == e || null == (t = e.displayList) ? void 0 : t.transcript,
                    overlayVisible: null == e || null == (n = e.displayList) ? void 0 : n.fullPlayerElement
                }
            }
            ), ( ({transcriptVisible: e, fullPlayerElement: t}) => {
                o("transcriptDisabled", !(e && !t))
            }
            )),
            t((e => {
                var t, n;
                return {
                    breakpoint: null == e || null == (t = e.appearance) ? void 0 : t.appBreakpoint,
                    sizeMode: null == e || null == (n = e.appearance) ? void 0 : n.appSizeMode
                }
            }
            ), ( ({breakpoint: t, sizeMode: o}) => {
                const i = cb(t, o);
                i !== n().transcriptSizeMode && e((e => r(r({}, e), {}, {
                    transcriptSizeMode: i
                })))
            }
            )),
            t((e => {
                var t, n;
                return {
                    outroDisplayed: null == e || null == (t = e.displayList) ? void 0 : t.outro,
                    animationActive: null == e || null == (n = e.appearance) ? void 0 : n.rightContentAreaAnimating
                }
            }
            ), ( ({outroDisplayed: e, animationActive: t}) => {
                e && !t && O()
            }
            )),
            {
                timecodeDisplayed: E,
                searchTerms: y,
                setSearchTerms: L,
                resetSearchTerms: () => L(lb.searchTerms),
                currentSearchResultIndex: g,
                setCurrentSearchResultIndex: b,
                settingsDisplayed: f,
                setSettingsDisplayed: h,
                selectedTrack: p,
                availableTracks: _,
                setSelectedTrack: e => {
                    const t = _.find((t => t.id === e));
                    o("selectedTrack", t),
                    O(),
                    a.fire(Vi, t)
                }
                ,
                selectedSettingsMenu: i,
                setSelectedSettingsMenu: v,
                searchResults: C,
                setSearchResults: T,
                toggleTimecodeDisplayed: () => {
                    var e;
                    return o("timecodeDisplayed", !(null != (e = n()) && e.timecodeDisplayed))
                }
                ,
                toggleSettingsDisplayed: () => {
                    var e;
                    return h(!(null != (e = n()) && e.settingsDisplayed))
                }
                ,
                transcriptDisabled: A,
                transcriptSizeMode: S,
                autoFollowEnabled: I,
                setAutoFollowEnabled: e => o("autoFollowEnabled", e)
            }
        }
        )),
        children: e
    })
}
;
function cb(e, t) {
    const n = e === sc.XS || e === sc.XXS
      , o = t === sl.MINI || t === sl.TINY;
    return n || o ? $_.SMALL : e === sc.XL || e === sc.XXL ? $_.LARGE : $_.MEDIUM
}
const db = ({onClose: e}) => {
    const t = Aa(na.EXCLUDE_GLOBAL_BUTTON_STYLES, "ContentAreaCloseButton_module_closeContentAreaButton__8960d891", Sf.focusableButton)
      , n = "Fechar";
    let o = cc.MD;
    const r = Vv((e => e.appearance.appBreakpoint))
      , a = Vv((e => e.displayList.rightContentArea));
    r !== sc.XL && r !== sc.XXL || (o = cc.CUSTOM);
    const {onClick: l, onKeyDown: s} = Ea(e)
      , c = He(Nf, {
        onClick: l,
        onKeyDown: s,
        size: o,
        icon: He(zv, {
            name: Wp.CLOSE,
            focusable: "false"
        }),
        "aria-label": n,
        disabled: !a,
        color: dc.CUSTOM,
        className: t
    });
    return i.touch ? c : He(Ef, {
        tooltipContent: n,
        className: "ContentAreaCloseButton_module_tooltip__8960d891",
        children: c
    })
}
;
const ub = ({message: e, icon: t, componentType: n, children: o, onClose: i}) => He("div", {
    className: "ContentAreaMessage_module_container__3b7e983a",
    "data-component-type": n,
    children: [He(db, {
        onClose: i
    }), t || He(zv, {
        name: Wp.INFO_CIRCLE,
        className: "ContentAreaMessage_module_icon__3b7e983a"
    }), He(Lf, {
        size: pc.MD,
        weight: mc.NORMAL,
        className: "ContentAreaMessage_module_messageText__3b7e983a",
        children: e
    }), o]
})
  , _b = ({onRetry: e}) => {
    const t = qp((e => e.bigPicture))
      , n = ab((e => e.selectedTrack))
      , o = Vv((e => e.setDisplayList))
      , i = "Atualizar"
      , r = He(zv, {
        name: Wp.WARN_CIRCLE,
        className: "TranscriptError_lazy_module_icon__a13befbe"
    });
    return He(ub, {
        message: "Houve um problema ao carregar a transcrição.",
        onClose: () => o("transcript", !1),
        componentType: "transcript-error",
        icon: r,
        children: He(Nf, {
            className: "TranscriptError_lazy_module_refresh__a13befbe",
            color: dc.PRIMARY,
            onClick: () => {
                e(),
                t.sendEvent(Xl.EMBEDDED_TRANSCRIPT_CLICK, {
                    name: "click_refresh_error",
                    copy: i,
                    location: "player_embedded_transcript_error",
                    element: "refresh_transcript_button",
                    current_transcript_language: null == n ? void 0 : n.language
                })
            }
            ,
            "data-component-type": "retry-request",
            children: He(Lf, {
                size: pc.MD,
                weight: mc.BOLD,
                color: vc.WHITE,
                children: i
            })
        })
    })
}
;
const pb = ({style: e={}}) => {
    const t = Ve(!0)
      , n = Vv((e => e.displayList.transcript))
      , {module: o, load: i, readyState: r} = Tp(function(e) {
        return function() {
            for (var t = [], n = 0; n < arguments.length; n++)
                t[n] = arguments[n];
            try {
                return Promise.resolve(e.apply(this, t))
            } catch (He) {
                return Promise.reject(He)
            }
        }
    }((function() {
        return import("./Transcript.lazy.pt-BR.module.js")
    }
    )))
      , a = null == o ? void 0 : o.Transcript
      , l = Vv((e => e.embed.transcript));
    if (n && t.current && (i(),
    t.current = !1),
    !l || r !== bp.LOADED && !n)
        return null;
    const s = Aa(!n && "TranscriptLoader_module_hidden__9a8b905f");
    return He("div", {
        style: e,
        className: s,
        children: [r === bp.LOADING && He(Bf, {}), r === bp.ERROR && He(_b, {
            onRetry: i
        }), r === bp.LOADED && He(a, {})]
    })
}
;
const mb = () => {
    const e = Ve(null)
      , t = Vv((e => e.playback.buffering))
      , n = Vv((e => e.chromecast.isChromecastBuffering))
      , o = Vv((e => e.chromecast.isChromecastConnected))
      , i = Vv((e => e.displayList.controlBar))
      , r = Vv((e => e.embed.background))
      , a = Sp()
      , [l,s] = Me(!1)
      , c = !(i && a === Ap.CENTER || r);
    return ke(( () => {
        t || n ? e.current = setTimeout(( () => {
            s(!0)
        }
        ), 600) : (clearTimeout(e.current),
        s(!1))
    }
    ), [t, n]),
    c && He(je, {
        children: [He(Hv, {
            visible: o || l,
            styleOverrides: {
                enterActive: {
                    opacity: .4
                },
                enterDone: {
                    opacity: .4
                },
                exit: {
                    opacity: .4
                },
                exitDone: {
                    display: "none"
                }
            },
            children: He("div", {
                className: "BufferHandler_module_shade__94101f09",
                "data-shade": !0
            })
        }), He(Hv, {
            visible: l,
            styleOverrides: {
                exitDone: {
                    display: "none"
                }
            },
            children: He(Bf, {
                size: fc.LG
            })
        })]
    })
}
;
const vb = () => {
    const e = Vv((e => e.captions.activeCues))
      , t = Vv((e => e.captions.language))
      , n = Vv((e => e.captions.direction))
      , o = Vv((e => e.displayList.captions))
      , i = Vv((e => e.displayList.controlBar))
      , r = Vv((e => e.displayList.progressBar))
      , a = Vv((e => e.appearance.fullscreen))
      , l = Vv((e => e.embed.rightContentAreaEnabled))
      , s = Vv((e => e.captions.fontSize))
      , c = Vv((e => e.captions.fontFamily))
      , d = Vv((e => e.captions.fontOpacity))
      , u = Vv((e => e.captions.color))
      , _ = Vv((e => e.captions.bgColor))
      , p = Vv((e => e.captions.bgOpacity))
      , m = Vv((e => e.captions.windowOpacity))
      , v = Vv((e => e.captions.windowColor))
      , f = Vv((e => e.captions.edgeStyle))
      , h = Vv((e => e.appearance.videoHeight))
      , E = Vv((e => e.appearance.containerHeight))
      , g = qp((e => e.embed.transparent));
    let b = null
      , C = {};
    !a && g || h < E - 58 && (b = `translateY(-${(E - h) / 2}px)`,
    C.transform = b);
    const T = Aa("Captions_module_captions__5ed5b89b", !o && "Captions_module_hide__5ed5b89b", i && !b && "Captions_module_withControls__5ed5b89b", !r && "Captions_module_noPlaybar__5ed5b89b", a && "Captions_module_fullscreen__5ed5b89b", l && "Captions_module_contentAreaSibling__5ed5b89b");
    return He(xf, {
        cues: e,
        language: t,
        direction: n,
        className: T,
        fontSize: s,
        fontFamily: c,
        fontOpacity: d,
        color: u,
        bgColor: _,
        bgOpacity: p,
        windowOpacity: m,
        windowColor: v,
        edgeStyle: f,
        height: h,
        style: C
    })
}
;
var fb = "QoESurvey_module_selected__c40e38d2";
let hb;
const Eb = ({containerRef: e}) => {
    const t = Vv((e => e.closeToast))
      , n = qp((e => e.bigPicture))
      , [o,i] = Me(!1)
      , [r,a] = Me(!1)
      , [l,s] = Me(!1);
    ke(( () => {
        n.sendEvent(Xl.VIEW_PLAYER_CSAT_V1),
        hb = setTimeout(t, 1e4)
    }
    ), [n, t]);
    const c = "Ruim";
    return He(je, {
        children: [He($f, {
            transitionTime: 1e4,
            ariaLabelledby: aa.QOE_SURVEY_TEXT
        }), He(Kf, {
            id: aa.QOE_SURVEY_TEXT,
            children: "Como está a visualização?"
        }), He(Gf, {
            className: `QoESurvey_module_thumbsUp__c40e38d2 ${o ? fb : ""}`,
            tooltipLabel: "Boa",
            "aria-label": "Boa",
            "aria-describedby": aa.QOE_SURVEY_TEXT,
            icon: He(zv, {
                name: o ? Wp.THUMBS_UP_FILLED : Wp.THUMBS_UP
            }),
            onClick: () => {
                o || r || l || (n.sendEvent(Xl.SELECT_THUMBS_UP_PLAYER_CSAT_V1),
                i(!0),
                clearTimeout(hb),
                setTimeout(t, 200))
            }
            ,
            containerRef: e
        }), He(Gf, {
            className: `QoESurvey_module_thumbsDown__c40e38d2 ${r ? fb : ""}`,
            tooltipLabel: c,
            "aria-label": c,
            "aria-describedby": aa.QOE_SURVEY_TEXT,
            icon: He(zv, {
                name: r ? Wp.THUMBS_DOWN_FILLED : Wp.THUMBS_DOWN
            }),
            onClick: () => {
                o || r || l || (n.sendEvent(Xl.SELECT_THUMBS_DOWN_PLAYER_CSAT_V1),
                a(!0),
                clearTimeout(hb),
                setTimeout(t, 200))
            }
            ,
            containerRef: e
        }), He(Hf, {}), He(qf, {
            onClick: () => {
                o || r || l || (n.sendEvent(Xl.DISMISS_PLAYER_CSAT_V1),
                s(!0),
                clearTimeout(hb),
                t())
            }
            ,
            describedBy: aa.QOE_SURVEY_TEXT,
            selected: l
        })]
    })
}
  , gb = () => {
    const e = Vv((e => e.playback.liveEdgeTime))
      , t = Vv((e => e.setPlayback))
      , n = qp((e => e.bigPicture));
    return He(Yf, {
        onClick: () => {
            t("atLiveEdge", !0),
            t("currentTime", e),
            n.sendEvent(Xl.SKIP_TO_LIVE_CLICK)
        }
        ,
        label: "Ir para a transmissão ao vivo"
    })
}
  , Cb = () => {
    const e = Vv((e => e.closeToast));
    return He(je, {
        children: [He(Kf, {
            id: aa.BROADCAST_OVER,
            children: "A transmissão ao vivo acabou"
        }), He(Hf, {}), He(qf, {
            onClick: e,
            describedBy: aa.BROADCAST_OVER
        })]
    })
}
  , Tb = () => {
    const e = Vv((e => e.closeToast));
    return ke(( () => {
        const t = setTimeout(e, 3e3);
        return () => {
            clearTimeout(t)
        }
    }
    ), [e]),
    He(je, {
        children: [He($f, {
            transitionTime: 3e3,
            ariaLabelledby: aa.FRAME_CAPTURED
        }), He(Kf, {
            id: aa.FRAME_CAPTURED,
            children: "Captura de tela copiada para a sua área de transferência!"
        }), He(Hf, {}), He(qf, {
            onClick: e,
            describedBy: aa.FRAME_CAPTURED
        })]
    })
}
;
let yb;
const Lb = () => {
    const e = Vv((e => e.closeToast));
    return ke(( () => {
        yb = setTimeout(e, 3e3)
    }
    ), [e]),
    He(je, {
        children: [He($f, {
            transitionTime: 3e3,
            ariaLabelledby: aa.CHANGE_LANGUAGES
        }), He(Kf, {
            id: aa.CHANGE_LANGUAGES,
            children: "Altere o idioma nas Configurações"
        }), He(zv, {
            name: Wp.GEAR,
            className: "ChangeLanguages_module_icon__5b8ff53b"
        }), He(Hf, {}), He(qf, {
            onClick: () => {
                e(),
                clearTimeout(yb)
            }
            ,
            describedBy: aa.CHANGE_LANGUAGES
        })]
    })
}
;
const Ab = {
    [Lv.QOE_SURVEY]: aa.QOE_SURVEY_TEXT,
    [Lv.BROADCAST_OVER]: aa.BROADCAST_OVER
}
  , Sb = () => {
    const e = Ve(null)
      , t = Vv((e => e.toast.purpose))
      , n = Vv((e => e.appearance.fullscreen))
      , o = Vv((e => e.setDisplayList))
      , r = Ab[t]
      , a = "translateY(" + (n && i.iPadOS ? "calc(36px + 16px)" : "0") + ")"
      , l = "translateY(calc(-100% - 16px))"
      , s = "transform 400 ease-in-out"
      , c = {
        enter: {
            transform: l,
            opacity: 1
        },
        enterActive: {
            transition: s,
            transform: a
        },
        enterDone: {
            transform: a
        },
        exit: {
            transform: a
        },
        exitActive: {
            transition: s,
            transform: l,
            opacity: 1
        },
        exitDone: {
            transform: l,
            display: "none"
        }
    };
    return He(zf, {
        targetContent: t !== Lv.EMPTY ? t : null,
        onContentChange: e => {
            o("toast", !!e)
        }
        ,
        delay: 400,
        styleOverrides: c,
        children: t => He(Uf, {
            className: "Toasts_module_toasts__b772bc4f",
            ref: e,
            ariaLabelledby: r,
            children: [t === Lv.QOE_SURVEY && He(Eb, {
                containerRef: e
            }), t === Lv.SKIP_TO_LIVE && He(gb, {}), t === Lv.BROADCAST_OVER && He(Cb, {}), t === Lv.FRAME_CAPTURED && He(Tb, {}), t === Lv.CHANGE_LANGUAGES && He(Lb, {})]
        })
    })
}
;
const Ib = ({text: e}) => He("div", {
    className: "SpatialInstructions_module_instructions__c872b826",
    children: He(Lf, {
        size: pc.MD,
        weight: mc.NORMAL,
        children: e
    })
})
  , Ob = () => {
    const e = Vv((e => e.liveEvent.isLiveEvent)) ? "Ativar áudio da transmissão" : "Ativar som"
      , {unmute: t} = Ip();
    return He(Yf, {
        onClick: t,
        label: e
    })
}
  , Pb = () => {
    const e = Vv((e => e.setAppearance))
      , t = Vv((e => e.clearSegment))
      , n = Vv((e => e.playback.startTime))
      , o = Vv((e => e.playback.endTime))
      , i = qp((e => e.bigPicture));
    return He(Yf, {
        onMouseEnter: () => e("mousedOverControlBar", !0),
        onMouseLeave: () => e("mousedOverControlBar", !1),
        onClick: () => {
            i.sendEvent(Xl.WATCH_FULL_VIDEO, {
                start_time: n,
                end_time: o
            }),
            t()
        }
        ,
        label: "Assista ao vídeo completo"
    })
}
;
const Rb = i.android ? "Olhe por aí" : "Clique e arraste para ver mais"
  , Nb = i.android ? "Olhe por aí" : "Use as teclas de setas para ver mais opções"
  , Db = () => {
    const e = Vv((e => e.topCenterActionItem.purpose))
      , t = Vv((e => e.setDisplayList));
    return He(zf, {
        targetContent: e !== O_.EMPTY ? e : null,
        onContentChange: e => {
            t("topCenterActionItem", !!e)
        }
        ,
        styleOverrides: {
            exitDone: {
                display: "none"
            }
        },
        children: e => He(Uf, {
            className: "TopCenterActionItems_module_topCenterActionItems__6bbfa089",
            children: [e === O_.UNMUTE && He(Ob, {}), e === O_.WATCH_FULL_VIDEO && He(Pb, {}), e === O_.SPATIAL_INSTRUCTIONS_CLICK && He(Ib, {
                text: Rb
            }), e === O_.SPATIAL_INSTRUCTIONS_ARROWS && He(Ib, {
                text: Nb
            })]
        })
    })
}
;
const wb = ({onReload: e}) => {
    const t = Vv((e => e.setDisplayList))
      , n = Aa(na.EXCLUDE_GLOBAL_BUTTON_STYLES, "AIWidgetError_module_reload__9a79f9d1");
    return He(ub, {
        message: "Não foi possível carregar o Vimeo AI",
        componentType: "ai-error",
        onClose: () => t("aiWidget", !1),
        children: He(Nf, {
            className: n,
            size: cc.CUSTOM,
            onClick: e,
            "data-component-type": "reload-ai",
            children: He(Lf, {
                size: pc.MD,
                weight: mc.BOLD,
                children: "Tente de novo"
            })
        })
    })
}
;
const kb = "Ask Vimeo AI"
  , Mb = ({style: e={}}) => {
    const t = Vv((e => e.displayList.aiWidget))
      , o = qp((e => e.embed.vimeoUrl))
      , i = qp((e => e.embed.videoId))
      , a = qp((e => e.embed.onsite))
      , l = Vv((e => e.embed.videoUnlistedHash))
      , s = Vv((e => e.setDisplayList))
      , c = Vv((e => e.appearance.rightContentAreaAnimating))
      , d = Vv((e => e.embed.aiWidgetSignature))
      , u = qp((e => e.bigPicture))
      , _ = Fp(t)
      , [p,m] = Me(!1)
      , v = Aa("AIWidget_module_aiWidget__f665b717", !t && "AIWidget_module_hidden__f665b717")
      , f = {
        transparentBackground: !a
    };
    d && (f.guestSignature = d);
    const h = n(`https://${o}/ai-player/${i}${l ? `/${l}` : ""}`, f)
      , {componentVersion: E, hasError: g, componentTimeout: b, onError: C, onReload: T} = Op()
      , y = Be(( () => {
        u.sendEvent(Xl.OPEN_AI_OPTIONS, {}, {
            [Zl.WEB]: {
                page_name: "player"
            },
            [Zl.PRODUCT_ANALYTICS]: {
                copy: kb,
                feature: "ai",
                product: "ai",
                element: "icon"
            }
        })
    }
    ), [u]);
    return ke(( () => {
        t && (y(),
        p || m(!0))
    }
    ), [t]),
    He("div", r(r({
        className: v,
        style: e,
        "aria-label": "Perguntar ao Vimeo AI"
    }, _), {}, {
        children: [g && He(wb, {
            onReload: T
        }), !g && p && He(th, {
            id: ra.AI_WIDGET_ID,
            url: h,
            title: kb,
            onError: C,
            timeout: b,
            visible: t,
            onClose: () => {
                s("aiWidget", !1)
            }
            ,
            isAnimating: c,
            waitForReady: !0
        }, E)]
    }))
}
  , Vb = () => {
    const e = Ve(!0)
      , {module: t, load: n, readyState: o} = Tp(function(e) {
        return function() {
            for (var t = [], n = 0; n < arguments.length; n++)
                t[n] = arguments[n];
            try {
                return Promise.resolve(e.apply(this, t))
            } catch (He) {
                return Promise.reject(He)
            }
        }
    }((function() {
        return import("./Compass.lazy.pt-BR.module.js")
    }
    )))
      , i = null == t ? void 0 : t.Compass
      , r = Vv((e => e.playback.playInitiated))
      , a = Vv((e => e.embed.compass));
    return a && r && e.current && (n(),
    e.current = !1),
    !a || o !== bp.LOADED && !r ? null : He(i, {})
}
;
const Bb = ({children: e, shade: t, hideOnTiny: n}) => {
    const o = Vv((e => e.appearance.playerSizeMode))
      , i = Aa("OutroContentWrapper_module_outroContent__06afa88b", t && "OutroContentWrapper_module_outroShade__06afa88b", o === sl.TINY && n && "OutroContentWrapper_module_hidden__06afa88b");
    return He("div", {
        className: i,
        children: e
    })
}
;
const xb = () => {
    const e = Vv((e => e.outro.outroData));
    return He(Bb, {
        hideOnTiny: !0,
        shade: !0,
        children: He("div", {
            className: "TextOutro_module_textWrapper__24ee4bfe",
            children: e && He("div", {
                className: "TextOutro_module_text__24ee4bfe",
                dangerouslySetInnerHTML: {
                    __html: e.text
                }
            })
        })
    })
}
;
const Ub = ({url: e}) => {
    const t = {};
    return e && (t.backgroundImage = `url(${e})`),
    He("div", {
        className: "OutroContentBackground_module_background__3bf40fb2",
        style: t
    })
}
  , Hb = () => {
    const e = Vv((e => e.outro.outroData));
    return e && He(je, {
        children: [He(Ub, {
            url: null == e ? void 0 : e.imageUrl
        }), He(Bb, {
            shade: !0,
            hideOnTiny: !0,
            children: He(gh, {})
        })]
    })
}
;
const Fb = () => {
    const e = Vv((e => e.events))
      , t = Vv((e => e.outro.outroData))
      , n = {};
    return null != t && t.imageUrl && (n.backgroundImage = `url(${t.imageUrl})`),
    He(je, {
        children: [He(Hv, {
            visible: !0,
            children: He("div", {
                className: "LinkOutro_module_linkBackground__0f1c39e6",
                style: n
            })
        }), He(Bb, {
            shade: !0,
            children: He("div", {
                className: "LinkOutro_module_linkWrapper__0f1c39e6",
                children: t && He(je, {
                    children: [t.title && He("h1", {
                        className: "LinkOutro_module_title__0f1c39e6",
                        children: t.title
                    }), t.description && He("p", {
                        className: "LinkOutro_module_description__0f1c39e6",
                        children: t.description
                    }), t.text && t.url && He("div", {
                        className: "LinkOutro_module_buttonWrap__0f1c39e6",
                        children: He(Wv, {
                            href: t.url,
                            className: "LinkOutro_module_button__0f1c39e6",
                            onClick: () => e.fire(ai, null == t ? void 0 : t.url),
                            children: He("span", {
                                children: t.text
                            })
                        })
                    }), t.text2 && t.url2 && He(Wv, {
                        href: t.url2,
                        className: "LinkOutro_module_link__0f1c39e6",
                        onClick: () => e.fire(ni, null == t ? void 0 : t.url2),
                        children: He("span", {
                            children: t.text2
                        })
                    })]
                })
            })
        })]
    })
}
;
const Gb = () => {
    const e = Vv((e => e.outro.outroData))
      , t = function(e) {
        const t = Vv((e => e.events));
        return Be((function() {
            t.fire(ri, e)
        }
        ), [e, t])
    }(null == e ? void 0 : e.url);
    return e && He(Bb, {
        children: null != e && e.url ? He(Wv, {
            href: e.url,
            className: "ImageOutro_module_imageOutroLink__7772436e",
            onClick: t,
            targetBlank: !0,
            children: He(Wb, {
                url: e.imageUrl,
                altText: null == e ? void 0 : e.alt_text
            })
        }) : He(Wb, {
            url: e.imageUrl,
            altText: null == e ? void 0 : e.alt_text
        })
    })
}
;
function Wb({url: e, altText: t}) {
    return He("div", r({
        role: "img",
        className: "ImageOutro_module_imageOutro__7772436e",
        style: {
            backgroundImage: `url(${e})`
        }
    }, t ? {
        ariaLabel: t
    } : {}))
}
const Yb = () => He(je, {
    children: [He(Ub, {}), He(Bb, {
        shade: !0
    }), ";"]
});
const $b = ({videos: e}) => {
    const t = qp((e => e.loadVideoViaIframe))
      , n = qp((e => e.embed.onsite))
      , o = Vv((e => e.events))
      , i = Vv((e => e.user.isPayingOwner))
      , a = Vv((e => e.embed.svvContext))
      , l = e => n => {
        o.fire(Zo, e.id),
        i && !a && (n.preventDefault(),
        t(e.id, {
            autoplay: !0
        }))
    }
      , s = Aa("VideosList_module_videoLink__24b2c487", Sf.focusable);
    return e.length && He("ul", {
        className: "VideosList_module_videosList__24b2c487",
        "data-num-videos": e.length,
        children: e.map((e => He("li", {
            children: He(Wv, r(r({
                className: s,
                targetBlank: !n,
                href: e.url,
                onClick: l(e)
            }, hf), {}, {
                children: [He(ih, {
                    url: e.thumbnail,
                    className: "VideosList_module_videoThumbnail__24b2c487"
                }), He("header", {
                    className: "VideosList_module_videoHeader__24b2c487",
                    children: [He(Lf, {
                        className: "VideosList_module_videoTitle__24b2c487",
                        weight: mc.BOLD,
                        element: "h1",
                        size: pc.MD,
                        color: vc.WHITE,
                        children: e.title
                    }), e.byline && He(Lf, {
                        className: "VideosList_module_videoByline__24b2c487",
                        element: "h2",
                        children: e.byline
                    })]
                })]
            }))
        }, e.id)))
    })
}
;
var Kb = "FollowButton_module_icon__7f7b5348";
const qb = () => {
    const [e,t] = Me(!1)
      , n = qp((e => e.user.isClipOwner))
      , o = Vv((e => e.events))
      , i = Vv((e => e.user.following))
      , r = Vv((e => e.user.loggedIn))
      , a = Vv((e => e.user.persistUserAction));
    let l = "SEGUIR";
    const s = i && e
      , c = i && !e;
    s && (l = "Parar de seguir"),
    c && (l = "Seguindo");
    const d = Aa(Kb, "FollowButton_module_check__7f7b5348")
      , u = Aa(Kb, "FollowButton_module_close__7f7b5348")
      , _ = Aa("FollowButton_module_followButton__7f7b5348", c && "FollowButton_module_following__7f7b5348");
    return He("div", {
        onMouseEnter: () => i && t(!0),
        onMouseLeave: () => t(!1),
        className: "FollowButton_module_followButtonContainer__7f7b5348",
        children: He(Nf, {
            className: _,
            onClick: () => {
                if (r && !n) {
                    if (o.fire(fo),
                    i)
                        return a(pm.FOLLOWING, "DELETE"),
                        void o.fire(ii);
                    a(pm.FOLLOWING, "PUT"),
                    o.fire(oi)
                }
            }
            ,
            children: [!i && He(zv, {
                className: Kb,
                name: Wp.PLUS_SYMBOL
            }), c && He(zv, {
                className: d,
                name: Wp.CHECKMARK
            }), s && He(zv, {
                className: u,
                name: Wp.CLOSE
            }), He("span", {
                className: "FollowButton_module_followButtonText__7f7b5348",
                children: l
            })]
        })
    })
}
;
const zb = ({titleMarkup: e}) => {
    const t = qp((e => !e.user.isClipOwner));
    return He("div", {
        className: "VideosHeader_module_videosHeaderWrapper__75827656",
        children: He("header", {
            className: "VideosHeader_module_videosHeader__75827656",
            children: [He(Lf, {
                className: "VideosHeader_module_videosTitle__75827656",
                size: pc.LG,
                element: "h1",
                containsMarkup: !0,
                children: e
            }), t && He(qb, {})]
        })
    })
}
;
const jb = () => {
    var e;
    const t = Vv((e => e.outro.outroData));
    return (null == t || null == (e = t.videos) ? void 0 : e.length) > 0 && He(je, {
        children: [He(Ub, {
            url: t.imageUrl
        }), He(Bb, {
            shade: !0,
            children: He("div", {
                className: "VideosOutro_module_videosOutro__ce717ee3",
                children: [He(zb, {
                    titleMarkup: t.context
                }), He($b, {
                    videos: t.videos
                })]
            })
        })]
    })
}
;
function Xb({children: e, url: t, onClick: n, type: o="purchase-item"}) {
    const i = Aa("VODButton_module_VODButton__9172ec57", "watch" === o && "VODButton_module_watch__9172ec57");
    return He(Wv, r(r({
        className: i,
        role: "button",
        href: t
    }, Ea(n)), {}, {
        children: e
    }))
}
const Zb = () => {
    const e = Vv((e => e.vod.url))
      , t = Vv((e => e.setDisplayList))
      , n = Vv((e => e.vod.isPreorder))
      , o = (Vv((e => e.vod.releaseDate)),
    n ? "Assista no dia {releaseDate}" : "Assistir Agora")
      , i = Om();
    return He(Xb, {
        url: e,
        type: "watch",
        onClick: e => {
            n || (e.preventDefault(),
            t("outro", !1),
            i(e))
        }
        ,
        children: o
    })
}
  , Qb = () => {
    const e = Vv((e => e.vod.isComingSoon))
      , t = Vv((e => e.vod.isPreorder))
      , n = Vv((e => e.vod.releaseDate));
    let o = "Em breve no Vimeo On Demand.";
    return e && n && (o = "Em breve no Vimeo On Demand, lançamento dia " + n + "."),
    t && (o = "Faça a pré-encomenda agora. Assista no dia " + n + "."),
    He("p", {
        children: o
    })
}
;
const Jb = e => {
    const t = function({type: e}) {
        switch (e) {
        case "buy":
            return Wp.VOD_DOWNLOAD;
        case "rent":
            return Wp.VOD_RENT;
        case "subscribe":
            return Wp.VOD_SUBSCRIBE;
        default:
            return Wp.VOD
        }
    }(e);
    return He("div", {
        className: "VODIcon_module_VODIconContainer__698e3678",
        children: He(zv, {
            className: "VODIcon_module_VODIcon__698e3678",
            name: t
        })
    })
}
;
const eC = ({product_id: e, formattedLabel: t, type: n}) => {
    const o = Vv((e => e.vod.url))
      , i = Om(e);
    return He("li", {
        className: "PurchaseOptionItem_module_purchaseOptionItem__9ee33594",
        children: He(Xb, {
            url: `${o}#buy=${e}`,
            onClick: e => {
                e.preventDefault(),
                i(e)
            }
            ,
            children: [He(Jb, {
                type: n
            }), He("p", {
                className: "PurchaseOptionItem_module_label__9ee33594",
                children: t
            })]
        })
    })
}
;
const tC = () => {
    const e = Vv((e => e.vod.purchaseOptions));
    return He("ul", {
        className: "PurchaseOptions_module_purchaseOptions__40d29c02",
        children: e.map(( (e, t) => He(eC, r({}, e), `${e.type}-${t}`)))
    })
}
  , nC = () => {
    const e = Vv((e => e.vod.isComingSoon))
      , t = Vv((e => e.vod.isPreorder));
    return He(je, {
        children: [!e && He(tC, {}), (t || e) && He(Qb, {})]
    })
}
;
const oC = () => {
    const e = Vv((e => e.vod.url))
      , t = Vv((e => e.vod.title))
      , n = Vv((e => e.vod.isAvailableInCountry))
      , o = Vv((e => e.vod.purchased))
      , i = Vv((e => e.outro.outroData));
    return i && He(je, {
        children: [(null == i ? void 0 : i.imageUrl) && He(Ub, {
            url: null == i ? void 0 : i.imageUrl
        }), He(Bb, {
            shade: !0,
            children: He("div", {
                className: "VODOutro_module_VODOutroContainer__4642efe8",
                children: [He("h1", {
                    "aria-describedby": "new-window",
                    className: "VODOutro_module_VODHeader__4642efe8",
                    children: He(Wv, {
                        href: e,
                        children: t
                    })
                }), n && He(o ? Zb : nC, {})]
            })
        })]
    })
}
  , iC = () => {
    const e = Vv((e => e.displayList.outro))
      , t = Vv((e => e.outro.active))
      , n = Vv((e => e.outro.purpose))
      , o = Aa("Outro_module_outroWrapper__64bf980e", ta.VP_OUTRO_WRAPPER, !t && "Outro_module_inactive__64bf980e");
    return He(Hv, {
        visible: e,
        styleOverrides: {
            exitDone: {
                display: "none"
            }
        },
        children: He("div", {
            className: o,
            "data-content-area-sibling-eligible": !0,
            children: He("div", {
                className: "Outro_module_outro__64bf980e",
                role: "dialog",
                children: [n === B_.TEXT && He(xb, {}), n === B_.SHARE && He(Hb, {}), n === B_.VIDEOS && He(jb, {}), n === B_.LINK && He(Fb, {}), n === B_.IMAGE && He(Gb, {}), n === B_.NOTHING && He(Yb, {}), n === B_.VOD && He(oC, {})]
            })
        })
    })
}
;
const rC = ({text: e}) => He("h3", {
    children: [He(zv, {
        name: Wp.WARN_TRIANGLE,
        className: "Warning_module_warningIcon__3a030e60"
    }), He("span", {
        dangerouslySetInnerHTML: {
            __html: e
        }
    })]
});
function aC() {
    const e = `Veja a <a href="https://help.vimeo.com/hc/en-us/articles/12425909164561-Watch-360-videos#h_01FRKB6NKKXE9WTVX8P5C64D69" target="_blank" rel="noopener" aria-describedby="${oa.NEW_WINDOW_DESCRIPTION}">lista de navegadores</a>que suportam a visualização em 360.`;
    return He(rC, {
        text: e
    })
}
function lC() {
    const e = `Procurando um vídeo 360? Veja <a href="https://help.vimeo.com/hc/en-us/articles/12425909164561-Watch-360-videos#h_01FRKB6NKKXE9WTVX8P5C64D69" target="_blank" rel="noopener" aria-describedby="${oa.NEW_WINDOW_DESCRIPTION}">os navegadores e as configurações suportadas</a>.`;
    return He(rC, {
        text: e
    })
}
const sC = ({visible: e, children: t, duration: n, onComplete: o}) => He($e, {
    in: e,
    duration: n,
    styles: {
        enter: {
            transform: "translateY(-100%)",
            transition: `transform ${n}ms linear, opacity ${n}ms`,
            opacity: 0
        },
        enterActive: {
            opacity: 1,
            transition: `transform ${n}ms cubic-bezier(0, 1.14, 0.57, 1.21), opacity ${n}ms`,
            transform: "translateY(0)",
            animationName: "bounce",
            animationDelay: n,
            animationDuration: "0.5s",
            animationFillMode: "forwards"
        },
        enterDone: {
            opacity: 1,
            transform: "translateY(0)"
        },
        exit: {
            opacity: 1,
            transform: "translateY(0)"
        },
        exitActive: {
            animationFillMode: "none",
            opacity: 0,
            transform: "translateY(-100%)",
            transition: `transform ${2 * n}ms linear, opacity ${2 * n}ms linear`
        },
        exitDone: {
            display: "none"
        }
    },
    onExited: o,
    children: t
})
  , cC = () => {
    const e = Vv((e => e.displayList.alert))
      , t = Ve(null)
      , n = Vv((e => e.setAlert))
      , o = Vv((e => e.setDisplayList))
      , i = Vv((e => e.alert.currentAlert))
      , r = Be(( () => o("alert", !1)), [o])
      , a = Be(( () => n("currentAlert", F_.EMPTY)), [n]);
    return ke((function() {
        e && (clearTimeout(t.current),
        t.current = setTimeout(r, 1e3))
    }
    ), [e, i]),
    He(sC, {
        visible: e,
        duration: 100,
        onComplete: a,
        children: He("div", {
            className: "Alert_module_alert__59e6b5e4",
            role: "alert",
            hidden: !e,
            children: [He(Nf, {
                onClick: r,
                icon: He(zv, {
                    name: Wp.CLOSE,
                    className: "Alert_module_closeIcon__59e6b5e4"
                }),
                "aria-label": "Close alert",
                className: "Alert_module_close__59e6b5e4"
            }), i === F_.SPATIAL_UNSUPPORTED && He(aC, {}), i === F_.SPATIAL_FAILURE && He(lC, {})]
        })
    })
}
;
const dC = "opacity 250ms ease-out"
  , uC = {
    enter: {
        opacity: 0
    },
    enterActive: {
        opacity: 1,
        transition: dC
    },
    enterDone: {
        opacity: 1
    },
    exit: {
        opacity: 1
    },
    exitActive: {
        opacity: 0,
        transition: dC
    },
    exitDone: {
        display: "none"
    }
}
  , _C = Object.values(jf)
  , pC = () => {
    const e = qp((e => e.element))
      , t = qp((e => e.accessGate.purpose))
      , n = qp((e => e.accessGate.url))
      , o = qp((e => e.accessGate.title))
      , i = qp((e => e.accessGate.accessGateReady))
      , r = qp((e => e.accessGate.accessGateLoaded))
      , a = qp((e => e.accessGate.closeAccessGate))
      , l = qp((e => e.accessGate.setAccessGateReady))
      , s = qp((e => e.accessGate.setAccessGateLoaded))
      , c = qp((e => e.accessGate.sendGateBPEvent))
      , d = qp((e => e.bigPicture))
      , [u,_] = Me(!1)
      , [p,m] = Me(!1)
      , v = t !== Vs.EMPTY
      , f = u && p && v
      , h = u && v && !r
      , E = f && i
      , g = Aa(na.REMOTE_ACCESS_GATE, "RemoteAccessGate_module_accessGate__a110c222", h && "RemoteAccessGate_module_waitingToDisplay__a110c222", E && "RemoteAccessGate_module_visible__a110c222")
      , {componentVersion: b, hasError: C, componentTimeout: T, onError: y, onReload: L} = Op();
    return ke(( () => {
        _(!0)
    }
    ), []),
    ke(( () => {
        const t = function(e) {
            return function() {
                for (var t = [], n = 0; n < arguments.length; n++)
                    t[n] = arguments[n];
                try {
                    return Promise.resolve(e.apply(this, t))
                } catch (He) {
                    return Promise.reject(He)
                }
            }
        }((function() {
            return function(e, t) {
                return e && e.then || (e = Promise.resolve(e)),
                t ? e.then(t) : e
            }(ot(e), (function() {
                m(!0)
            }
            ))
        }
        ));
        p || t()
    }
    ), [p, e]),
    He($e, {
        in: f,
        styles: uC,
        duration: 250,
        children: He("div", {
            className: "RemoteAccessGate_module_accessGateWrapper__a110c222",
            children: [C && He(mC, {
                onReload: L
            }), !C && f && He(Jf, {
                visible: E,
                id: t,
                url: n,
                title: o,
                className: g,
                timeout: T,
                bigPicture: d,
                waitForReady: !0,
                onClose: a,
                onError: e => {
                    _C.includes(null == e ? void 0 : e.message) && y(),
                    c(xs.ERROR, e)
                }
                ,
                onRemoteComponentReady: l,
                onIframeLoad: s
            }, b)]
        })
    })
}
;
const mC = ({onReload: e}) => {
    const t = Aa(na.EXCLUDE_GLOBAL_BUTTON_STYLES, "RemoteAccessGateError_module_reload__fdcfc0f0");
    return He("div", {
        className: "RemoteAccessGateError_module_container__fdcfc0f0",
        "data-component-type": "access-gate",
        children: [He(zv, {
            name: Wp.INFO_CIRCLE,
            className: "RemoteAccessGateError_module_icon__fdcfc0f0",
            "aria-hidden": "true"
        }), He(Lf, {
            size: pc.LG,
            weight: mc.NORMAL,
            className: "RemoteAccessGateError_module_messageText__fdcfc0f0",
            role: "alert",
            children: "Não foi possível carregar o formulário de inscrição"
        }), He(Nf, {
            className: t,
            size: cc.CUSTOM,
            onClick: e,
            "data-component-type": "reload-access-gate",
            children: He(Lf, {
                size: pc.MD,
                weight: mc.BOLD,
                children: "Tente de novo"
            })
        })]
    })
}
;
const vC = () => {
    const e = qp((e => e.login.status))
      , t = qp((e => e.embed.videoId))
      , n = qp((e => e.embed.vimeoUrl))
      , {loginText: o, buttonTarget: i} = ( (e=$s.NOT_LOGGED_IN) => {
        const t = {
            loginText: ql() ? {
                title: "Faça login no Vimeo para assistir ao vídeo",
                subtitle: "Talvez seja necessário permitir cookies primeiro. Se solicitado, selecione <b>Permitir</b> para continuar.",
                buttonText: "Entrar"
            } : {
                title: "fazer login no vimeo",
                subtitle: "Este vídeo é privado. Faça login para assistir.",
                buttonText: "Entrar"
            },
            buttonTarget: Zr.POPUP
        };
        switch (e) {
        case $s.LOGGED_IN_NO_ACCESS:
            t.loginText = {
                title: "Vídeo Privado",
                subtitle: "Desculpe, mas você não tem permissão para assistir.",
                buttonText: null
            };
            break;
        case $s.LOGGED_IN_STORAGE_ACCESS_REQUIRED:
            t.loginText = {
                title: "Permitir cookies",
                subtitle: "O navegador perguntará se você deseja permitir cookies. Selecione <b>Permitir</b> para continuar.",
                buttonText: "Continuar"
            };
            break;
        case $s.STORAGE_ACCESS_GRANTED_LOGIN_UNCONFIRMED:
            t.loginText = {
                title: "Continue e faça login",
                subtitle: "Agora você pode fazer login para assistir ao vídeo.",
                buttonText: "Continuar"
            };
            break;
        case $s.ALL_ACCESS_ATTEMPTS_FAILED:
            t.loginText = {
                title: "Vídeo indisponível",
                subtitle: "Assista no vimeo.com.",
                buttonText: "Assistir no Vimeo"
            },
            t.buttonTarget = Zr.ON_SITE
        }
        return t
    }
    )(e)
      , {loginHandler: r} = ( () => {
        const e = qp((e => e.events))
          , t = qp((e => e.embed.videoId))
          , n = Ve(null)
          , {openLoginPopup: o} = Lm({
            url: `/video/${t}/login/private`,
            context: Ks.PRIVATE_LOCKED
        });
        return ke(( () => {
            n.current = function({events: e, dependencies: t=qs}) {
                const n = {
                    onLoginRequested: function(t) {
                        c = t,
                        !o() || a ? (d(),
                        u()) : (l++,
                        i(d).then((t => t ? (a = !0,
                        r || u(),
                        void e.fire(ko, Ks.PRIVATE)) : void (v(1) ? p($s.ALL_ACCESS_ATTEMPTS_FAILED) : u()))).catch((e => {}
                        )))
                    }
                }
                  , {storageAccessRequired: o, requestCookieAccess: i} = t;
                let r = !1
                  , a = !1
                  , l = 0
                  , s = 0
                  , c = nl;
                function d() {
                    r = !0,
                    c()
                }
                function u() {
                    e.once(Bo, _)
                }
                function _() {
                    s++;
                    const e = m();
                    v() ? p($s.ALL_ACCESS_ATTEMPTS_FAILED) : p(!e && r ? $s.LOGGED_IN_STORAGE_ACCESS_REQUIRED : $s.STORAGE_ACCESS_GRANTED_LOGIN_UNCONFIRMED)
                }
                function p(t) {
                    e.fire(nr, t)
                }
                function m() {
                    return l >= 2
                }
                function v(e=2) {
                    const t = !o() && r && s > 0
                      , n = s >= e
                      , i = m();
                    return n && i || t
                }
                return n
            }({
                events: e
            })
        }
        ), [e]),
        {
            loginHandler: () => {
                n.current && n.current.onLoginRequested(o)
            }
        }
    }
    )()
      , a = e === $s.STORAGE_ACCESS_GRANTED_LOGIN_UNCONFIRMED || e === $s.ALL_ACCESS_ATTEMPTS_FAILED;
    return He("div", {
        className: "PrivateGate_module_privateGateWrapper__b6123279",
        "data-private-gate": !0,
        children: [He(Lf, {
            element: "h1",
            className: "PrivateGate_module_header__b6123279",
            children: o.title
        }), He(Lf, {
            className: "PrivateGate_module_subtitle__b6123279",
            weight: mc.NORMAL,
            containsMarkup: !0,
            "data-private-text": !0,
            children: o.subtitle
        }), e !== $s.LOGGED_IN_NO_ACCESS && He(Nf, {
            role: a ? "link" : void 0,
            color: dc.PRIMARY,
            className: Aa("PrivateGate_module_login__b6123279", "PrivateGate_module_loginButton__b6123279", Sf.focusableButton),
            "aria-describedby": a ? oa.NEW_WINDOW_DESCRIPTION : void 0,
            onClick: () => {
                if (i === Zr.POPUP)
                    return void r();
                const e = `https://${n}/${t}`;
                window.open(e, "_blank")
            }
            ,
            children: o.buttonText
        })]
    })
}
;
function fC(e, t, n) {
    return n ? t ? t(e) : e : (e && e.then || (e = Promise.resolve(e)),
    t ? e.then(t) : e)
}
const hC = bC((function(e, o) {
    const i = new URLSearchParams({
        password: window.btoa(dr(e))
    })
      , r = n(o, t(window.location.search));
    return fC(Ie(r, {
        method: "post",
        body: i.toString(),
        headers: {
            "Content-Type": "application/x-www-form-urlencoded"
        },
        credentials: "include"
    }), (function(e) {
        return fC(e.json(), (function(t) {
            if (!e.ok || !1 === t)
                throw new Error("Password submission failed");
            return t
        }
        ))
    }
    ))
}
));
function EC() {}
function gC(e) {
    var t = e();
    if (t && t.then)
        return t.then(EC)
}
function bC(e) {
    return function() {
        for (var t = [], n = 0; n < arguments.length; n++)
            t[n] = arguments[n];
        try {
            return Promise.resolve(e.apply(this, t))
        } catch (He) {
            return Promise.reject(He)
        }
    }
}
const CC = () => {
    const e = qp((e => e.events))
      , t = qp((e => e.embed.playerUrl))
      , n = qp((e => e.embed.referrer))
      , o = qp((e => e.embed.videoId))
      , i = Ve(null)
      , r = Ve(null)
      , a = Ve(null)
      , [l,s] = Me(!1)
      , [c,d] = Me("Há um erro com esta função.")
      , [u,_] = Me(!1)
      , p = `https://${t}/video/${o}/check-password?referrer=${n}`
      , m = "Digite a senha"
      , v = Aa("PasswordGate_module_submitPassword__edc7257a", u && "PasswordGate_module_loading__edc7257a")
      , f = () => {
        const e = a.current;
        e.focus(),
        _(!1),
        s(!0),
        e.value.length ? d("A senha que você digitou está incorreta. Tente novamente.") : d("Por favor, digite a senha.")
    }
      , h = bC((function(t) {
        return t.preventDefault(),
        d(""),
        s(!1),
        gC((function() {
            if (a.current.checkValidity())
                return _(!0),
                gC((function() {
                    if (a.current.checkValidity())
                        return function(e) {
                            if (e && e.then)
                                return e.then(EC)
                        }(function(n, o) {
                            try {
                                var i = fC(hC(a.current.value, p), (function(t) {
                                    t && e.fire(Ho, t)
                                }
                                ))
                            } catch (t) {
                                return o()
                            }
                            return i && i.then ? i.then(void 0, o) : i
                        }(0, (function() {
                            f()
                        }
                        )))
                }
                ));
            f()
        }
        ))
    }
    ));
    return He("div", {
        className: "PasswordGate_module_passwordGateWrapper__edc7257a",
        "data-password-gate": !0,
        children: [He(Lf, {
            className: "PasswordGate_module_header__edc7257a",
            element: "h1",
            children: "Senha necessária"
        }), He(Lf, {
            className: "PasswordGate_module_subtitle__edc7257a",
            weight: mc.NORMAL,
            containsMarkup: !0,
            "data-private-text": !0,
            children: "Se você tiver acesso, digite a senha para assistir."
        }), He("form", {
            className: "PasswordGate_module_form__edc7257a",
            ref: i,
            noValidate: !0,
            onSubmit: h,
            children: [He(Ch, {
                message: c,
                visible: l,
                wrapperEl: a.current
            }), He("input", {
                className: "PasswordGate_module_passwordInput__edc7257a",
                placeholder: m,
                required: !0,
                "aria-required": "true",
                "aria-label": m,
                "aria-invalid": l ? "true" : "false",
                ref: a,
                onInput: () => s(!1),
                minLength: 1,
                type: "password"
            }), He(Nf, {
                className: v,
                onClick: h,
                ref: r,
                disabled: l,
                focusable: !1,
                "data-submit-password": !0,
                children: "Enviar"
            })]
        })]
    })
}
;
const TC = () => He("div", {
    className: "GeoBlockingGate_module_geoblockingGateWrapper__b24d757a",
    "data-geo-blocking-gate": !0,
    children: He(Lf, {
        className: "GeoBlockingGate_module_header__b24d757a",
        element: "h1",
        weight: mc.BOLD,
        children: "Este vídeo não está disponível na sua região"
    })
});
const yC = () => {
    const e = qp((e => e.user.isClipOwner))
      , t = {
        header: e ? "A conta está acima do limite de DRM" : "O vídeo não está disponível no momento",
        message: "Entre em contato com a equipe de vendas do Vimeo para adicionar mais licenças ou desativar o DRM. Até lá, o vídeo aparecerá como indisponível para os espectadores."
    };
    return He("div", {
        className: "DRMPlaybackUnavailableGate_module_wrapper__e4e38468",
        "data-drm-playback-unavailable-gate": !0,
        children: [He(Lf, {
            className: "DRMPlaybackUnavailableGate_module_header__e4e38468",
            element: "h1",
            weight: mc.BOLD,
            children: t.header
        }), e && He(Lf, {
            className: "DRMPlaybackUnavailableGate_module_message__e4e38468",
            weight: mc.NORMAL,
            children: t.message
        })]
    })
}
  , LC = () => {
    const e = qp((e => e.localAccessGate.purpose));
    return e !== Jp.EMPTY && He("div", {
        className: "LocalAccessGate_module_localAccessGateWrapper__36d942ec",
        children: [e === Jp.GEO_BLOCKED && He(TC, {}), e === Jp.DRM_PLAYBACK_UNAVAILABLE && He(yC, {}), e === Jp.PASSWORD && He(CC, {}), e === Jp.PRIVATE_LOCKED && He(vC, {}), e === Jp.ERROR && He(yh, {})]
    })
}
;
function AC() {
    const e = Vv((e => e.setInteractive))
      , t = Vv((e => e.interactive.instanceId))
      , n = Vv((e => e.interactive.active))
      , o = Vv((e => e.interactive.enabled))
      , i = Aa("VimeoInteractive_module_container__8c53216a", n && "VimeoInteractive_module_active__8c53216a");
    return o ? t ? He("div", {
        children: He("div", {
            id: t,
            className: i
        }, t)
    }) : (e("instanceId", `vp-vimeo-interactive-instance-${Math.random().toString(36).substring(2)}`),
    null) : null
}
const SC = () => He("div", {
    className: "DefaultVideoThumbnail_module_defaultVideoThumbnail__a8b490d0",
    children: He(zv, {
        name: Wp.CAMERA,
        className: "DefaultVideoThumbnail_module_icon__a8b490d0"
    })
})
  , IC = () => {
    const e = qp((e => e.videoThumbnail.isDisplayed))
      , t = qp((e => e.videoThumbnail.thumbnailUrl))
      , n = qp((e => e.videoThumbnail.shouldCoverBackground))
      , o = {
        backgroundImage: `url(${t})`
    }
      , i = Aa(ea.VP_PREVIEW, "VideoThumbnail_module_videoThumbnail__836d3344", n && "VideoThumbnail_module_cover__836d3344");
    return e ? t ? He("div", {
        className: i,
        style: o,
        "data-thumb": t
    }) : He(SC, {}) : null
}
  , OC = () => He("span", {
    id: oa.NEW_WINDOW_DESCRIPTION,
    hidden: !0,
    children: "(abre uma nova janela)"
});
var PC = "LiveStatusAlerts_module_schedule__edeebd03";
const RC = () => {
    const e = Vv((e => e.liveEvent.isLiveEvent))
      , t = Vv((e => e.liveEvent.isOnline))
      , n = Vv((e => e.liveEvent.liveEventSchedule))
      , o = Vv((e => e.liveEvent.isPending))
      , i = Vv((e => e.liveEvent.isActive))
      , r = Vv((e => e.liveEvent.isEnded))
      , a = Vv((e => e.liveEvent.isArchived))
      , l = Vv((e => e.liveEvent.dvrEnabled))
      , s = Vv((e => e.liveEvent.showEventSchedule))
      , c = Vv((e => e.playback.currentTime))
      , d = Vv((e => e.playback.atLiveEdge))
      , u = Vv((e => e.config.request.lang))
      , _ = Vv((e => e.element))
      , [p,m] = Me(null)
      , [v,f] = Me(null)
      , [h,E] = Me(new Date)
      , g = Ve(null)
      , b = et(( () => new Date(n)), [n])
      , C = r && l && 0 !== c || !1 === t && !d
      , T = null === t
      , y = r && !C && !a
      , L = !1 === t && !C;
    return ke(( () => (T && s ? (o || i) && n ? bc(b, h) > 0 ? (m("time"),
    f(function(e, t, n=new Date) {
        const o = bc(t)
          , i = Math.ceil(o / 1e3).toFixed(0)
          , r = Math.ceil(o / 6e4).toFixed(0)
          , a = Math.ceil(o / 36e5).toFixed(0)
          , l = Math.ceil(o / 864e5).toFixed(0)
          , s = n.toDateString() === t.toDateString();
        if (parseInt(l, 10) > 1 || !s)
            return ("Este evento está programado para\n" + new Intl.DateTimeFormat(e,{
                month: "long",
                day: "numeric"
            }).format(t) + "\nàs " + new Intl.DateTimeFormat(e,{
                hour: "2-digit",
                minute: "2-digit"
            }).format(t)).split("\n");
        if (parseInt(a, 10) > 1 && s)
            return ("Este evento está agendado para\nhoje\nà(s) " + new Intl.DateTimeFormat(e,{
                hour: "numeric",
                minute: "numeric"
            }).format(t)).split("\n");
        let c;
        const d = parseInt(r, 10) > 1;
        return c = d ? "minutos" : parseInt(i, 10) > 1 ? "segundos" : "segundo",
        ("Este evento começará em\n" + (d ? r : i) + " " + c).split("\n")
    }(u, b, h)),
    g.current = setInterval(( () => {
        E(new Date)
    }
    ), 1e3)) : (m("text"),
    f("Este evento ainda não começou")) : (o || i) && (m("text"),
    f("Este evento ainda não começou")) : y ? (m("text"),
    f("O evento ao vivo terminou")) : L ? (m("text"),
    f("A transmissão ao vivo está offline")) : (m(null),
    f(null)),
    () => {
        g.current && (clearInterval(g.current),
        g.current = null)
    }
    )), [o, i, r, a, t, C, n, u, b, h, T, s, y, L]),
    e && p && v && tt(He("div", {
        className: "LiveStatusAlerts_module_eventTextWrapper__edeebd03",
        "data-live-status-alerts": !0,
        children: ["text" === p && He("span", {
            className: PC,
            children: v
        }), "time" === p && He("div", {
            className: PC,
            "data-live-event-schedule": !0,
            children: [He("span", {
                className: "LiveStatusAlerts_module_scheduleTitle__edeebd03",
                children: v[0]
            }), He("span", {
                className: "LiveStatusAlerts_module_scheduleBody__edeebd03",
                children: v[1]
            }), He("span", {
                className: "LiveStatusAlerts_module_scheduleFooter__edeebd03",
                children: v[2]
            })]
        })]
    }), _)
}
;
const NC = () => {
    const e = Vv((e => e.chromecast.isChromecastConnected))
      , t = Vv((e => e.chromecast.receiverFriendlyName))
      , n = Vv((e => e.playback.ended));
    return e && !n && He("div", {
        className: "ChromecastText_module_wrapper__b7ce34bb",
        children: He("span", {
            className: "ChromecastText_module_text__b7ce34bb",
            children: `Exibindo em ${t}`
        })
    })
}
;
function DC(e, t) {
    const n = t.querySelector(`.${ea.VP_PLAYER_UI_CONTAINER}`)
      , o = t.querySelector(`.${ea.VP_PLAYER_UI_OVERLAYS}`)
      , i = t.querySelector(`.${ea.VP_VIDEO_WRAPPER}`);
    it(He(zp, {
        player: e,
        children: [He(nb, {}), He(pC, {}), He(LC, {}), He(Vg, {
            element: i,
            children: He(IC, {})
        }), He(xv, {
            player: e,
            children: [He(Dg, {}), He(Yg, {}), He(Vg, {
                element: o,
                children: [He(Db, {}), He(Sb, {}), He($g, {}), He(Qh, {}), He(Hh, {}), He(jh, {}), He(tE, {}), He(Rg, {}), He(Wg, {}), He(Tg, {}), He(Mg, {}), He(mb, {}), He(vb, {}), He(Vb, {}), He(iC, {}), He(cC, {}), He(AC, {}), He(NC, {})]
            }), He(RC, {}), He(ib, {}), He(ob, {})]
        }), He(OC, {})]
    }), n)
}
const wC = Symbol("CONFIG_CHANGED")
  , kC = Symbol("TELECINE_READY")
  , MC = Symbol("TELECINE_VIDEO_INIT")
  , VC = Symbol("PLAY_INITIATED")
  , BC = Symbol("QUALITY_CHANGED")
  , xC = Symbol("CUE_CHANGED")
  , UC = Symbol("CAPTIONS_CHANGED")
  , HC = Symbol("SPATIAL_PLAYBACK_TOGGLED")
  , FC = Symbol("PICTURE_IN_PICTURE_AVAILABLE_SAFARI")
  , GC = Symbol("HLS_QUALITY_CHANGED")
  , WC = Symbol("REQUEST_COMPLETE_LIVE_SUBTITLES")
  , YC = Symbol("COMPLETE_LIVE_SUBTITLES_LOADED")
  , $C = Symbol("COMPLETE_LIVE_SUBTITLES_ERROR");
var KC = Object.freeze({
    __proto__: null,
    CONFIG_CHANGED: wC,
    TELECINE_READY: kC,
    TELECINE_VIDEO_INIT: MC,
    PLAY_INITIATED: VC,
    QUALITY_CHANGED: BC,
    CUE_CHANGED: xC,
    CAPTIONS_CHANGED: UC,
    SPATIAL_PLAYBACK_TOGGLED: HC,
    PICTURE_IN_PICTURE_AVAILABLE_SAFARI: FC,
    HLS_QUALITY_CHANGED: GC,
    REQUEST_COMPLETE_LIVE_SUBTITLES: WC,
    COMPLETE_LIVE_SUBTITLES_LOADED: YC,
    COMPLETE_LIVE_SUBTITLES_ERROR: $C
});
const qC = Symbol("liveeventpending")
  , zC = Symbol("liveeventactive")
  , jC = Symbol("liveeventstarting")
  , XC = Symbol("liveeventstarted")
  , ZC = Symbol("liveeventended")
  , QC = Symbol("livearchivestarted")
  , JC = Symbol("livearchivedone")
  , eT = Symbol("livearchiveerror")
  , tT = Symbol("livesettingsupdated")
  , nT = Symbol("lowlatencyfallback")
  , oT = Symbol("livestatssuccess")
  , iT = Symbol("livestatsfailure");
var rT = Object.freeze({
    __proto__: null,
    EVENT_PENDING: qC,
    EVENT_ACTIVE: zC,
    EVENT_STARTING: jC,
    EVENT_STARTED: XC,
    EVENT_ENDED: ZC,
    ARCHIVE_STARTED: QC,
    ARCHIVE_DONE: JC,
    ARCHIVE_ERROR: eT,
    SETTINGS_UPDATED: tT,
    LOW_LATENCY_FALLBACK: nT,
    LIVE_STATS_SUCCESS: oT,
    LIVE_STATS_FAILURE: iT
});
r(r(r(r(r(r(r(r({}, E), b), rt), rT), q), Y), K), KC),
r(r({}, rt), rT);
let aT = function() {
    function e() {}
    return e.init = function(e) {
        this.configurePictureInPicture(e.config, e.backbone),
        e.backbone.on(wC, ( (t, n) => {
            this.getPipSetting(n) !== this.getPipSetting(t) && this.configurePictureInPicture(t, e.backbone)
        }
        ))
    }
    ,
    e.getPipSetting = function(e) {
        var t;
        return null == (t = e.embed) || null == (t = t.settings) ? void 0 : t.pip
    }
    ,
    e.configurePictureInPicture = function(e, t) {
        var n, o, i, r;
        t.disablePictureInPicture = !(null === (n = null == (o = e.embed) || null == (o = o.settings) ? void 0 : o.pip) || void 0 === n || n),
        t.autoPictureInPicture = !(null !== (i = null == (r = e.embed) || null == (r = r.settings) ? void 0 : r.auto_pip) && void 0 !== i && !i)
    }
    ,
    e
}()
  , lT = function(e) {
    aT.init(e)
};
const sT = `\n    <div class="${na.CONTENT_AREA_BACKGROUND_CONTAINER}" aria-hidden="true"></div>\n        <div class="${ea.VP_VIDEO_WRAPPER}" ${_a.CONTENT_AREA_SIBLING_ELIGIBLE} aria-hidden="true">\n            <div class="${ea.VP_VIDEO}">\n                <div class="${ea.VP_TELECINE}"></div>\n            </div>\n        </div>\n        <div class="${ea.VP_TARGET}" ${_a.CONTENT_AREA_SIBLING_ELIGIBLE}></div>\n        <div class="${ea.VP_PLAYER_UI_CONTAINER}" ${_a.CONTENT_AREA_SIBLING_ELIGIBLE}></div>\n        <div class="${ea.VP_PLAYER_UI_OVERLAYS}" ${_a.CONTENT_AREA_SIBLING_ELIGIBLE}></div>\n    </div>\n`;
var cT = new WeakMap
  , dT = new WeakMap
  , uT = new WeakMap
  , _T = new WeakMap
  , pT = new WeakMap;
let mT = function() {
    function e(e) {
        var t;
        ct(this, cT, void 0),
        ct(this, dT, void 0),
        ct(this, uT, void 0),
        ct(this, _T, void 0),
        ct(this, pT, void 0),
        st(cT, this, e),
        st(dT, this, {}),
        st(uT, this, 0 !== (null == (t = e.config) || null == (t = t.embed) || null == (t = t.settings) ? void 0 : t.skipping_forward)),
        st(_T, this, !0),
        st(pT, this, {
            timeStamp: null,
            videoTime: null,
            timeElapsed: 0,
            playbackElapsed: 0
        }),
        this._onTimeUpdate = this._onTimeUpdate.bind(this),
        this._onConfigChanged = this._onConfigChanged.bind(this),
        this._init()
    }
    var t = e.prototype;
    return t._init = function() {
        at(cT, this).events.on(E.TIME_UPDATE, this._onTimeUpdate),
        at(cT, this).events.on(xo, this._onConfigChanged)
    }
    ,
    t._onTimeUpdate = function() {
        this._captureTimeUpdateElapsedTime();
        const e = at(cT, this).currentTime;
        if (!at(_T, this) && !this.canPlayNow)
            return at(cT, this).events.fire(Hn),
            void (!this.canPlayToTime(e - 1) && this._resetToMaxPlayedTime());
        if (this.canSeekForward)
            return void (this.maxPlayedTime = e);
        if (at(cT, this).backbone.seeking)
            return;
        const t = lt(at(pT, this).timeElapsed, 0, 1) + 1;
        I(e) > I(this.maxPlayedTime + t) ? this._resetToMaxPlayedTime() : this.maxPlayedTime = e
    }
    ,
    t._resetToMaxPlayedTime = function() {
        try {
            Pd.isCastConnected && (Pd.chromecastPlayer.currentTime = this.maxPlayedTime),
            at(cT, this).backbone.currentTime = this.maxPlayedTime
        } catch (e) {}
    }
    ,
    t._onConfigChanged = function(e, t) {
        var n;
        e && (st(dT, this, {}),
        st(_T, this, !0)),
        st(uT, this, 0 !== (null == t || null == (n = t.embed) || null == (n = n.settings) ? void 0 : n.skipping_forward))
    }
    ,
    t._captureTimeUpdateElapsedTime = function() {
        var e, t;
        const n = performance.now() / 1e3
          , o = at(cT, this).currentTime
          , i = n - (null !== (e = at(pT, this).timeStamp) && void 0 !== e ? e : n)
          , r = o - (null !== (t = at(pT, this).videoTime) && void 0 !== t ? t : o);
        Object.assign(at(pT, this), {
            timeStamp: n,
            videoTime: o,
            timeElapsed: i,
            playbackElapsed: r
        })
    }
    ,
    t._getMaxPlayedTimeForFragment = function(e) {
        const t = e.startTime;
        return void 0 === at(dT, this)[t] && (at(dT, this)[t] = t),
        at(dT, this)[t]
    }
    ,
    t._clampToMaxPlayedTime = function(e) {
        const t = at(cT, this).fragmentsHandler.getFragmentFromTime(e)
          , n = this._getMaxPlayedTimeForFragment(t);
        return Math.min(e, n)
    }
    ,
    t.getAllowedPlayTime = function(e) {
        return this.canPlayForward ? e : this._clampToMaxPlayedTime(e)
    }
    ,
    t.getAllowedSeekTime = function(e) {
        return this.canSeekForward ? e : this._clampToMaxPlayedTime(e)
    }
    ,
    t.canPlayToTime = function(e) {
        return this.getAllowedPlayTime(e) >= e
    }
    ,
    t.canSeekToTime = function(e) {
        return this.getAllowedSeekTime(e) >= e
    }
    ,
    t.lockPlayback = function() {
        st(_T, this, !1),
        at(cT, this).events.fire(ir),
        this.canPlayNow || at(cT, this).events.fire(Hn)
    }
    ,
    t.unlockPlayback = function() {
        const e = !at(_T, this) && !this.canPlayToTime(at(cT, this).currentTime + 1);
        st(_T, this, !0),
        at(cT, this).events.fire(rr),
        e && at(cT, this).events.fire(Fn)
    }
    ,
    O(e, [{
        key: "maxPlayedTime",
        get: function() {
            const e = at(cT, this).fragmentsHandler.getFragmentFromTime(at(cT, this).currentTime);
            return this._getMaxPlayedTimeForFragment(e)
        },
        set: function(e) {
            const t = at(cT, this).fragmentsHandler.getFragmentFromTime(e)
              , n = this._getMaxPlayedTimeForFragment(t);
            e = Math.max(e, n),
            at(dT, this)[t.startTime] = e
        }
    }, {
        key: "canSeekForward",
        get: function() {
            return at(_T, this) && at(uT, this)
        }
    }, {
        key: "canSeekNow",
        get: function() {
            return !!this.canSeekForward || this.canSeekToTime(at(cT, this).currentTime)
        }
    }, {
        key: "canPlayNow",
        get: function() {
            return !!this.canPlayForward || this.canPlayToTime(at(cT, this).currentTime)
        }
    }, {
        key: "canPlayForward",
        get: function() {
            return at(_T, this)
        }
    }])
}();
function vT(e, t, n) {
    return n ? t ? t(e) : e : (e && e.then || (e = Promise.resolve(e)),
    t ? e.then(t) : e)
}
function fT(e) {
    return function() {
        for (var t = [], n = 0; n < arguments.length; n++)
            t[n] = arguments[n];
        try {
            return Promise.resolve(e.apply(this, t))
        } catch (He) {
            return Promise.reject(He)
        }
    }
}
function hT() {}
function ET({element: n, delegate: o={}, cssLoadedPromise: a=Promise.resolve(null), name: l=null}) {
    const c = fT((function(e) {
        var t;
        const n = e.abTests.some((e => "hls_js_live" === e.test && "variant" === e.group))
          , o = null == (t = e.config.video) ? void 0 : t.live_event;
        return function() {
            var e = function() {
                if (o && n)
                    return function(e, t) {
                        return function(e, t, n) {
                            if (n)
                                return t ? t(e()) : e();
                            try {
                                var o = Promise.resolve(e());
                                return t ? o.then(t) : o
                            } catch (He) {
                                return Promise.reject(He)
                            }
                        }(e, hT, t)
                    }(bt)
            }();
            if (e && e.then)
                return e.then(hT)
        }()
    }
    ))
      , d = fT((function(e) {
        return function(e) {
            yc.forEach((t => {
                const n = t(e.config);
                n && e.addABTest(n)
            }
            ))
        }(e),
        vT(c(e), (function() {
            G = new mT(e),
            F = qc(e),
            le(),
            function(e) {
                P = new Zc(e),
                O = new vt(g,f.config,e.abTests),
                L = O;
                const t = e.config.embed.settings.debug_payload_collection_policy;
                B = new v_(e,t),
                new Zd(e,p,n.querySelector(`.${ea.VP_VIDEO_WRAPPER}`)),
                ce(e),
                e.doNotTrackEnabled || (new o_(e,p),
                W.init(e),
                new cu(e),
                new r_(e),
                new Oc(e),
                function(e) {
                    function t(t) {
                        return function({value: n}) {
                            g_[t] || (g_[t] = !0,
                            function(t, n) {
                                e.bigPicture.sendEvent(Xl.PLAYER_PERFORMANCE_MEASUREMENT, {
                                    measurement_type: t,
                                    measurement_value: n
                                })
                            }(t, n))
                        }
                    }
                    Math.random() <= E_ && (Re(t(h_.FIRST_INPUT_DELAY)),
                    Ne(t(h_.CUMULATIVE_LAYOUT_SHIFT)),
                    De(t(h_.LARGEST_CONTENTFUL_PAINT)))
                }(e)),
                D = new Cd(e),
                function(e) {
                    if (!$l(e.config) || !e.config.embed.settings.chromecast)
                        return;
                    const t = new Id({
                        core: e
                    });
                    Pd.init({
                        chromecastPlayer: t
                    }),
                    Pd.on([Sd.error, Sd.mediaLoadedFailed], (e => {
                        wc.captureException(e)
                    }
                    ))
                }(e),
                se(e)
            }(e),
            new lT(e)
        }
        ))
    }
    ));
    dt.set(wc);
    let _ = !1;
    const p = ut(Uu, pt((e => (...t) => {
        const n = e.apply(void 0, t)
          , o = _r();
        function i(e, t) {
            return (e = [].concat(e)).map((e => t(n.createGetter(e))))
        }
        return r(r({}, n), {}, {
            watch: function(e, t) {
                return i(e, (e => {
                    let i = o.get({
                        selector: e,
                        listener: t
                    });
                    if (!i) {
                        const r = function(e, t) {
                            let o = e(n.getState());
                            return n.subscribe((function() {
                                let i = e(n.getState());
                                if (o !== i) {
                                    let e = o;
                                    o = i,
                                    t(o, e, n.getState())
                                }
                            }
                            ))
                        }(e, t);
                        i = o.insert({
                            selector: e,
                            listener: t,
                            unsubscribe: r
                        })
                    }
                    return i.unsubscribe
                }
                ))
            },
            unwatch: function(e, t) {
                return i(e, (e => {
                    const n = o.get({
                        selector: e,
                        listener: t
                    });
                    return n && n.unsubscribe()
                }
                ))
            }
        })
    }
    ), function(e={}) {
        return t => (...n) => {
            const o = t.apply(void 0, n);
            function i() {
                return e
            }
            const a = ne((e => {
                if (oe(e))
                    return e;
                const t = u(i(), e);
                return oe(t) ? t : t => u(t, e)
            }
            ));
            return r(r({}, o), {}, {
                getSelectors: i,
                createGetter: a,
                get: function(e, t) {
                    let n = (e = a(e))(o.getState());
                    return void 0 !== t && (n = ie(n, t)),
                    n
                }
            })
        }
    }(Hu), _t.apply(void 0, [])))
      , m = new Map
      , v = new R
      , f = new Mc({
        events: v
    })
      , h = we();
    n.classList.add(`player-${h}`),
    n.classList.add("loading"),
    n.id || (n.id = `player${h}`),
    n.innerHTML = sT;
    const g = n.querySelector(`.${ea.VP_TELECINE}`);
    if (i.iOS) {
        const e = document.createElement("video");
        g.appendChild(e);
        try {
            e.setAttribute("muted", ""),
            e.setAttribute("playsinline", ""),
            e.load()
        } catch (He) {
            wc.captureException(He)
        }
    }
    let b, C, y, L, A, S, I, O = null, P = null, N = null, D = null, w = null, k = null, V = [], B = null, x = null, U = null, H = null, F = null, G = null, W = new i_, Y = !1, $ = !1, K = null, q = null, z = {};
    const j = new Promise(( (e, t) => {
        S = e,
        I = t,
        Y = !0
    }
    )).then(( () => (Y = !1,
    v.fire(mi),
    null)));
    let X, Z;
    const Q = new Promise(( (e, t) => {
        X = e,
        Z = t,
        $ = !0
    }
    )).then(( () => ($ = !1,
    null)));
    let J = ( (e, t, n, o=!0) => new Promise(( (i, r) => {
        e.on(t, ( (...e) => {
            i.apply(void 0, e)
        }
        )),
        "number" == typeof n && setTimeout(( () => {
            o ? r() : i(null)
        }
        ), n)
    }
    )))(v, tr)
      , ee = {
        get config() {
            return f.config
        },
        set config(e) {
            f.config = e
        },
        get delegate() {
            return o
        },
        set delegate(e) {
            o = e
        },
        ready(e) {
            if (!e)
                return j;
            j.then(( () => e())).catch((e => {
                wc.captureException(e)
            }
            ))
        },
        playbackEngineReady(e) {
            if (!e)
                return Q;
            Q.then(( () => e())).catch((e => {
                wc.captureException(e)
            }
            ))
        },
        get sessionId() {
            return f.config.request.session
        },
        get name() {
            return l
        },
        get parentUrl() {
            return H
        },
        set parentUrl(e) {
            H = e
        },
        destroy() {
            (Y || $) && (I("Cancelling ready promise for player initialization."),
            Z("Cancelling playback engine ready promise for player initialization.")),
            v.fire(mn)
        }
    };
    function te(e) {
        var t;
        const {old: n, loaded: o} = e;
        if (function(e, t) {
            var n;
            null == (n = t.request) || n.ab_tests
        }(0, o),
        ft(ht(o.request.flags.disable_mms)),
        null != (t = o.request) && t.urls.js && Et(o.request.urls.js),
        window.parent !== window) {
            var i;
            let e = "Private Video on Vimeo";
            o.view !== wr.main && o.view !== wr.privateUnlocked || (e = `${o.video.title} from ${o.video.owner.name} on Vimeo`),
            document.title = e,
            null != (i = history) && i.replaceState && o.video && n && history.replaceState({
                id: o.video.id
            }, "", `/video/${o.video.id}${window.location.search}`)
        }
        if (o.view !== wr.main && o.view !== wr.privateUnlocked)
            throw new Error(`Config not authorized: ${o.view}`);
        !function(e, t) {
            null != e && e.embed && null != t && t.embed && [["color", $r], ["color_one", Yr], ["color_two", $r], ["color_three", Kr], ["color_four", qr]].forEach(( ([n,o]) => {
                t.embed[n] && e.embed[n] !== t.embed[n] && v.fire(Yt, t.embed[n], o)
            }
            ))
        }(n, o),
        D && D.reset();
        let r = !n || !n.video || n.video.id !== o.video.id || n.video.version.current !== o.video.version.current;
        return C = null,
        L = O,
        v.fire(Ht),
        p.dispatch(Md(o)),
        v.fire(xo, r, o),
        e
    }
    function re() {
        var e;
        null == (e = P) || e.hide(),
        n.classList.remove("loading"),
        S()
    }
    function ae(e) {
        return a.then(( () => {
            if (se(e),
            v.fire(bn),
            "function" != typeof z.authorizationHandler)
                throw new Error("Config was not authorized.");
            return z.authorizationHandler(re)
        }
        )).then((e => (f.config = e,
        C = null,
        p.dispatch(Md(f.config)),
        v.fire(Ht),
        v.fire(xo, !0, f.config),
        e)))
    }
    function le() {
        _ || (v.on(ko, (function(e) {
            f.reload().then((t => f.config.user.logged_in ? (v.fire(Mo),
            "private" === e && v.fire(Fo, t.loaded),
            t) : (v.fire(Bo),
            t))).catch((e => {
                wc.captureException(e)
            }
            ))
        }
        )),
        v.on(Vo, ( () => {
            f.reload().catch((e => {
                wc.captureException(e)
            }
            ))
        }
        )),
        _ = !0)
    }
    function se(e) {
        N || (N = new e_(e),
        Fu(ee, N),
        gt.set(wc))
    }
    function ce(e) {
        const t = f.config.request.ads;
        t && (t.adcode && t.adunit || t.adurl) && (w = new a_(e,n.querySelector(`.${ea.VP_VIDEO_WRAPPER}`)),
        v.on(Sn, ( () => {
            L = w,
            v.fire(di)
        }
        )),
        v.on(In, ( () => {
            L = O,
            v.fire(di)
        }
        )),
        Pd && (Pd.on(Sd.connected, ( () => {
            w.toggleCastingState(!0)
        }
        )),
        Pd.on(Sd.disconnected, ( () => {
            w.toggleCastingState(!1)
        }
        ))))
    }
    function de(e, t) {
        let n = e;
        return isNaN(e) && "string" != typeof e || (n = gr(Er(e), e, t)),
        n
    }
    const ue = {
        get store() {
            return p
        },
        get config() {
            return f.config
        },
        get element() {
            return n
        },
        get events() {
            return v
        },
        get uuid() {
            return h
        },
        get expose() {
            return ee
        },
        get backbone() {
            return O
        },
        get adHandler() {
            return w
        },
        get displayContext() {
            return L
        },
        get doNotTrackEnabled() {
            var e;
            return f.config.embed.dnt || (null == (e = f.config.request.flags) ? void 0 : e.dnt)
        },
        get playLoggingEnabled() {
            var e;
            return f.config.embed.log_plays && (null == (e = f.config.request.flags) ? void 0 : e.plays)
        },
        get canPlayPictureInPicture() {
            var e;
            const t = !1 !== i.pictureInPictureSupportType
              , n = i.spatialPlayback && (null == (e = f.config.video) ? void 0 : e.spatial)
              , o = (i.iOS >= 17 || i.browser.safari) && O.readyState < 2;
            o && O.once(E.LOADED_DATA, ( () => v.fire(M)));
            const r = 1 === f.config.embed.settings.pip;
            return t && !o && !n && r
        },
        get currentTime() {
            return Pd.isCastConnected ? Pd.chromecastPlayer.currentTime : O.currentTime
        },
        get debugCollector() {
            return B
        },
        overrideFragmentsHandler(e, t) {
            var n;
            null == (n = x) || n.hibernate(),
            b = f.config.embed.interactive,
            U = x,
            x = e,
            f.config.embed.interactive = f.config.embed.interactive || {
                markers: 0
            },
            f.config.embed.interactive.fragments = t,
            v.fire(xn)
        },
        restoreLastFragmentsHandler() {
            var e;
            x = U,
            null == (e = x) || e.wake(),
            f.config.embed.interactive && (f.config.embed.interactive = b),
            v.fire(xn)
        },
        get fragmentsHandler() {
            return x
        },
        get progressController() {
            return G
        },
        get ottVideoMetadata() {
            return k
        },
        set ottVideoMetadata(e) {
            k = e
        },
        get startTime() {
            return K
        },
        set startTime(e) {
            var t;
            null !== K && null === e && null === q && (null == (t = F) || t.clearSegmentedPlayback()),
            K = e,
            v.fire(zi, K)
        },
        get endTime() {
            return q
        },
        set endTime(e) {
            var t;
            null !== q && null === e && null === K && (null == (t = F) || t.clearSegmentedPlayback()),
            q = e,
            v.fire(ji, q)
        },
        get segmentedPlaybackEnabled() {
            return null !== K && null !== q
        },
        get bigPicture() {
            return W
        },
        get abTests() {
            return V
        },
        inView: () => ot(n),
        addABTest(e) {
            s("A/B Test", "color: white; background-color: blue")(`Test: ${e.test}, Group: ${e.group}`),
            V.push(e)
        },
        init: (e, t) => y || (x = new f_(ue),
        new Ku(ue,p,n),
        z = t,
        y = f.load(e).then((e => (new DC(ue,n),
        e))).then(te).catch((e => (le(),
        ae(ue)))).then(( () => "function" == typeof z.initializationHandler ? Promise.resolve(t.initializationHandler()) : null)).then((function() {
            return vT(d(ue), (function() {
                return X(),
                "function" == typeof z.postInitializationHandler ? Promise.resolve(t.postInitializationHandler()) : null
            }
            ))
        }
        )).then(( () => Promise.all([J, a]))).then(re).then(( () => (wc.setUp(ue.config, l || ll.VimeoPlayer),
        null))).catch((e => {
            wc.captureException(e)
        }
        )),
        y),
        loadVideoViaIframe(e, n={}, o={}) {
            let i = []
              , r = n;
            for (const t in o)
                !0 === o[t] && i.push(t);
            i.length && (r.listeners = i.join(",")),
            r.fromLoadVideo = 1,
            r.referrer = f.config.request.referrer;
            const a = t(window.location.search)
              , l = t(`${e}`.split("?")[1]);
            r = Object.assign(a, l, r);
            const s = mt(r)
              , c = br(e);
            window.location.replace(`https://${f.config.player_url}/video/${c}?${s}`)
        },
        loadVideoViaConfig(e, t) {
            if (A === e && C)
                return C;
            if (v.fire(bn),
            null != t && t.video_version) {
                let e = f.config.video.version.available;
                if (!e || !Array.isArray(e))
                    return Promise.reject("No available video versions");
                if (e = e.map((e => e.id)),
                -1 === e.indexOf(t.video_version))
                    return Promise.reject("Invalid version id specified")
            }
            v.fire(ei),
            A = e,
            n.classList.add("loading");
            const o = de(e, t)
              , i = m.get(o);
            return e = i ? i._config.loaded : e,
            C = f.load(e, t).then((e => {
                if (i) {
                    const e = O.element;
                    O = i._backbone,
                    O.element.style.visibility = "visible",
                    e.parentNode.replaceChild(O.element, e),
                    v.fire(ti)
                }
                return e = te(e),
                w || ce(ue),
                e
            }
            )).catch((e => ae(ue))).then(( () => Promise.resolve(J))).then(re),
            C
        },
        preloadVideo(e, t, n) {
            const o = de(t, n)
              , i = m.get(o);
            return i ? Promise.resolve(i) : new Mc({
                events: v
            }).load(t, n).then((t => {
                t.loaded.preload = !0;
                const n = O.element.cloneNode(!1);
                n.style.visibility = "hidden",
                O.element.parentNode.insertBefore(n, O.element);
                const i = new vt(n,t.loaded);
                i.loadVideo(t.loaded),
                i.preload = e;
                const r = {
                    _backbone: i,
                    _config: t
                };
                return m.set(o, r),
                r
            }
            ))
        },
        performDelegateAction(t, n= () => {}
        , i=[]) {
            var r, a;
            let l;
            var s;
            null != (r = o) && r[t.will] && (l = (s = o)[t.will].apply(s, [f.config.video.id].concat(e(i))),
            !1 === l) || (n.apply(void 0, [f.config.video.id].concat(e(i), [l])),
            null != (a = o) && a[t.did] && o[t.did]())
        },
        ready: () => j,
        playbackEngineReady: () => Q,
        verifyConfig: () => f.verify(),
        refreshAssetUrls: () => f.refreshAssetUrls().then((e => {
            const t = r(r({}, f.config), {}, {
                request: e
            });
            return te({
                old: f.config,
                loaded: t
            })
        }
        )).catch((e => ae(ue))),
        updatePhpTokens: () => new Promise(( (e, t) => {
            if (function(e) {
                const {vimeo_api_client_token: t, vimeo_api_interaction_tokens: {likes: n, watch_later: o, following: i}={}, vimeo_live_client_token: r, vimeo_bucketed_live_client_token: a} = e;
                return t && ac(t) || n && ac(n) || o && ac(o) || i && ac(i) || r && ac(r) || a && ac(a)
            }(f.config.user)) {
                const {signature: n, session: o, timestamp: i, expires: r} = f.config.request
                  , a = `https://${f.config.player_url}/video/${f.config.video.id}/token/refresh?signature=${n}&session=${o}&time=${i}&expires=${r}`;
                T(a, {
                    withCredentials: !0
                }).json().then((t => (f.config.user.vimeo_api_client_token = t ? t.vimeo_api_client_token : null,
                f.config.user.vimeo_api_interaction_tokens = t ? t.vimeo_api_interaction_tokens : null,
                f.config.user.vimeo_live_client_token = t ? t.vimeo_live_client_token : null,
                f.config.user.vimeo_bucketed_live_client_token = t ? t.vimeo_bucketed_live_client_token : null,
                e()))).catch((e => {
                    wc.captureBreadcrumb("Failed to refresh JWT token", {}, "auth", "error"),
                    t(e)
                }
                ))
            } else
                e()
        }
        ))
    };
    return ue
}
function gT(e, t, n) {
    var o, r = 2e3, a = 4500, l = null, s = i.touch ? a : r, c = !0, d = !0, u = !1, _ = null, p = !1, m = null, v = null, f = !0, h = !1, g = !1, C = !1, T = !1;
    let y = !1;
    var S = !1;
    let I, O;
    var P = n.querySelector(`.${ea.VP_TARGET}`)
      , R = n.querySelector(`.${ea.VP_CONTROLS}`);
    let N = n.querySelector('button[class*="_playButton_"]');
    var D = n.querySelector(`.${ea.VP_TITLE}`)
      , w = n.querySelector(`.${ea.VP_VIDEO}`);
    let k, M = n.querySelector(`.${ea.VP_SIDEDOCK}`), V = n.querySelectorAll(`.${ea.VP_MENU}`), x = n.querySelector(`.${ea.ADS_WRAPPER}`), U = n.querySelector(`.${ea.COMPASS_WRAPPER}`), H = Array.from(n.querySelectorAll("dialog[data-menu]"));
    const F = e.config.embed.autoplay && (null == (o = e.config.request.flags) ? void 0 : o.autohide_controls)
      , G = i.touch ? 300 : 0;
    let W = null;
    const Y = Vm(e.config, "webvr").group || !1;
    function $() {
        clearTimeout(l),
        l = null
    }
    function K() {
        v !== Wr && (v && v.isNewMenu && v.isFullwidth() || S && (clearTimeout(l),
        l = setTimeout(( () => j(!1, !0)), s)))
    }
    function z() {
        se.element && se.element.classList.contains("js-player-fullscreen") && (u || (n.classList.add("player-cursor-hide"),
        d = !0,
        u = !0))
    }
    function j(t, o) {
        var r, a, l;
        if (v === Wr && o)
            return;
        if (v && v.isNewMenu && v.isFullwidth())
            return;
        if (!h && !f && !n.classList.contains("player-ad"))
            return;
        if (C)
            return;
        $(),
        R = te(),
        N = ne(),
        M = ee(),
        V = n.querySelectorAll(`.${ea.VP_MENU}`);
        const s = document.activeElement && document.body.classList.contains(ea.SHOWFOCUS) && ((null == (r = M) ? void 0 : r.contains(document.activeElement)) || (null == (a = R) ? void 0 : a.contains(document.activeElement)) || (null == (l = N) ? void 0 : l.contains(document.activeElement)))
          , u = document.activeElement && v === Wr && Array.from(V).find((e => null == e ? void 0 : e.contains(document.activeElement)));
        s || u || (e.events.fire(t ? Io : Po),
        d = !0,
        i.spatialPlayback && e.config.video.spatial || (P.classList.add("hidden"),
        P.setAttribute("hidden", "")),
        c = !0,
        z())
    }
    function X() {
        K(),
        T || (e.events.fire(Oo),
        P.classList.remove("hidden"),
        P.removeAttribute("hidden"))
    }
    function Z() {
        h || f ? n.removeAttribute("tabindex") : h || f || g || n.setAttribute("tabindex", "0")
    }
    function Q() {
        e.events.on([E.TIME_UPDATE, E.SEEKED], (function t({currentTime: n}) {
            n >= 1.75 && null === l && (e.events.fire(Dn),
            e.events.off([E.TIME_UPDATE, E.SEEKED], t))
        }
        ))
    }
    function J() {
        e.element.classList.remove("grabbable"),
        e.element.classList.remove("grabbing")
    }
    function ee() {
        return M || (M = n.querySelector(`.${ea.VP_SIDEDOCK}`),
        M)
    }
    function te() {
        return R || (R = n.querySelector(`.${ea.VP_CONTROLS}`))
    }
    function ne() {
        return N || (N = n.querySelector('button[class*="_playButton_"]'),
        N)
    }
    return function() {
        var t = !0;
        function o() {
            X()
        }
        function l(o) {
            var a;
            if (s = r,
            d)
                d = !1;
            else if (void 0 === I || void 0 === O || o.screenX !== I || o.screenY !== O)
                if (I = o.screenX,
                O = o.screenY,
                u && (n.classList.remove("player-cursor-hide"),
                u = !1),
                0 !== o.screenX && o.screenX !== screen.width - 1 && 0 !== o.screenY && o.screenY !== screen.height - 1) {
                    if (t = !0,
                    i.spatialPlayback && null != (a = e.config.video) && a.spatial) {
                        const t = pr(e.element)
                          , n = o.clientX - t.left
                          , i = o.clientY - t.top
                          , r = 180
                          , a = i > e.element.clientHeight - 55
                          , l = n > e.element.clientWidth - 45 && i < r;
                        if (p || !a && !l)
                            return
                    }
                    c && X(),
                    K()
                } else
                    $(),
                    z(),
                    t && (j(!0),
                    t = !1)
        }
        function _(e) {
            var t;
            x = x || (x = n.querySelector(`.${ea.ADS_WRAPPER}`),
            x),
            H.length || (H = Array.from(n.querySelectorAll("dialog[data-menu]"))),
            null != (t = x) && t.contains(e.target) || H.length && H.some((t => t.contains(e.target))) || j(!0)
        }
        function m(e) {
            var t, o, i, r;
            R = te(),
            M = ee(),
            N = ne(),
            U = U || (U = n.querySelector(`.${ea.COMPASS_WRAPPER}`),
            U);
            var a = (null == (t = R) ? void 0 : t.contains(e.target)) || (null == (o = M) ? void 0 : o.contains(e.target)) || (null == (i = N) ? void 0 : i.contains(e.target));
            let l = null == (r = U) ? void 0 : r.contains(e.target);
            h && f || l ? a || !h && !f || j(!0) : (clearTimeout(W),
            W = setTimeout(X, G))
        }
        function v(e) {
            if ("mouse" === e.pointerType || e.pointerType === e.MSPOINTER_TYPE_MOUSE)
                return l(e)
        }
        i.pointerEvents ? A(n).on("pointerenter", (function(e) {
            if ("mouse" === e.pointerType || e.pointerType === e.MSPOINTER_TYPE_MOUSE)
                return s = r,
                o();
            s = a,
            m(e)
        }
        )).on("pointermove", v).on("pointerleave", (function(e) {
            if ("mouse" === e.pointerType || e.pointerType === e.MSPOINTER_TYPE_MOUSE)
                return _(e)
        }
        )) : A(n).on("touchmove", (function() {
            s = a,
            K()
        }
        )).on("touchend", m).on("mouseenter", o).on("mousemove", l).on("mouseleave", _),
        e.events.on(ao, (function(e) {
            var t;
            i.pointerEvents ? A(se.element).on("pointermove", v) : A(se.element).on("mousemove", l),
            e || (null == (t = k) || t.focus(),
            y = !0)
        }
        )),
        e.events.on(so, (function() {
            i.pointerEvents ? A(se.element).off("pointermove", v) : A(se.element).off("mousemove", l),
            k && y && k.focus(),
            y = !1
        }
        ))
    }(),
    e.events.on(E.PLAY, (function(e) {
        F || 0 === e || X()
    }
    )).on(An, X).on([b.BUFFER_ENDED, E.SEEKED, zn, Pn, oo], K).on(L, (function() {
        S = !0
    }
    )),
    e.events.on(Qn, (function(e) {
        e && K()
    }
    )),
    e.events.on(ho, Z).on(Zi, Z).on(jn, (function(e) {
        f = e,
        Z()
    }
    )).on(Zn, (function(e) {
        h = e,
        Z()
    }
    )),
    e.events.on(jo, (function() {
        C = !0,
        X()
    }
    )).on(Xo, (function() {
        C = !1
    }
    )),
    function() {
        var o = !1
          , r = 0;
        e.events.on(Qn, (function(e, t) {
            v = e === Wr ? e : e ? t : null
        }
        )),
        A(n).on(i.pointerEvents ? "pointerup" : "click", (function(o) {
            if (v)
                return;
            if (2 === o.button)
                return;
            if (!o.target.classList)
                return;
            if (!function(e) {
                var t, o;
                return M = ee(),
                D = D || (D = n.querySelector(`.${ea.VP_TITLE}`)),
                (e.classList.contains(ea.VP_TITLE) || e.classList.contains(ea.VP_TARGET) || (null == (t = D) ? void 0 : t.contains(e.parentNode)) && "HEADER" === e.parentNode.tagName || w.contains(e)) && !(null != (o = M) && o.contains(e))
            }(o.target))
                return;
            var a = ("pointerup" === o.type || "MSPointerUp" === o.type) && "mouse" !== o.pointerType && o.pointerType !== o.MSPOINTER_TYPE_MOUSE;
            const l = S && i.spatialPlayback && e.config.video.spatial && _;
            if (i.touch || a) {
                const t = !i.mobileAndroid;
                if (!l) {
                    if (S && t)
                        return;
                    return void e.events.fire(Fn)
                }
            }
            1 === ++r && setTimeout((function() {
                if (l) {
                    let t = m && m.x === o.clientX && m.y === o.clientY;
                    return 1 === r && t && !i.mobileAndroid && e.events.fire(e.backbone.paused ? Fn : Hn),
                    1 !== r && e.backbone.getEffectByName("ThreeSixtyEffect").snapToCenter(),
                    void (r = 0)
                }
                if (1 === r) {
                    if (t.get(Bd) && !t.get(Ud) && !t.get(Fd))
                        return;
                    e.events.fire(e.backbone.paused ? Fn : Hn)
                } else
                    e.events.fire(Un);
                r = 0
            }
            ), 200)
        }
        )),
        A(n).on("mousedown", `.${ea.VP_VIDEO_WRAPPER}`, (function(e) {
            var t;
            if (!o)
                return P.classList.remove("hidden"),
                P.removeAttribute("hidden"),
                2 !== e.button && document.createEvent && ((t = document.createEvent("MouseEvents")).initMouseEvent("click", !0, !0, window, 1, 0, 0, 0, 0, !1, !1, !1, !1, 0, null),
                P.dispatchEvent(t)),
                !1
        }
        )).on("contextmenu", `.${ea.VP_VIDEO}`, (function(e) {
            return P.classList.remove("hidden"),
            P.removeAttribute("hidden"),
            !1
        }
        )),
        e.events.on(en, (function(e) {
            if (e)
                return o = !0,
                void P.classList.add("hidden");
            o = !1,
            P.classList.remove("hidden")
        }
        ))
    }(),
    function() {
        function t() {
            g = !0,
            n.removeAttribute("tabindex")
        }
        function o() {
            g = !1,
            Z()
        }
        let i;
        A(n).on("focus", "a, button, input, [tabindex]", (function(e) {
            y || (k = this),
            clearTimeout(i),
            i = null,
            document.activeElement === this && X()
        }
        )),
        A(n).on("blur", "a, button, input, [tabindex]", (function() {
            document.activeElement === this && (i = setTimeout(j, 50))
        }
        )),
        n.addEventListener("focus", (function() {
            X(),
            k && k.focus()
        }
        ), !1),
        e.events.on(ho, t),
        e.events.on(Eo, o),
        e.events.on(Zi, t),
        e.events.on(Qi, o)
    }(),
    e.events.on(ao, (function(e) {
        z(),
        _ && _.adjustRenderSize(),
        C && X()
    }
    )).on(so, (function(e) {
        c = !0,
        _ && _.adjustRenderSize(),
        e ? j() : (X(),
        $())
    }
    )),
    Q(),
    e.events.on(Ht, (function() {
        c = !0,
        d = !0,
        f = !0,
        h = !1,
        T = !1,
        S = !1,
        Q(),
        $()
    }
    )),
    e.events.on(sn, (function() {
        const t = e => (...t) => {
            _ && e.apply(void 0, t)
        }
          , o = t((t => {
            const n = e.element.classList.contains("webvr");
            _ && n && _.toggleVR()
        }
        ))
          , r = t((t => {
            _.isVRPresenting ? setTimeout(( () => {
                e.events.fire(q.WEBVR_ENTER)
            }
            ), 100) : setTimeout(( () => {
                e.events.fire(q.WEBVR_EXIT)
            }
            ), 100)
        }
        ));
        e.events.on(cn, t(( () => {
            e.element.classList.contains("webvr") || e.element.classList.add("grabbable")
        }
        ))),
        e.events.on(On, t(( () => {
            J(),
            i.webvr && _.isVRPresenting && Y && _.toggleVR()
        }
        ))),
        e.events.on(L, t(( () => {
            e.config.video.spatial || J()
        }
        ))),
        (i.webvr || i.stereoscopic || i.webxr) && (i.webvr && window.addEventListener("vrdisplaypresentchange", r, !1),
        e.events.on(no, t(( () => {
            i.webvr && _.hasVRHeadset && Y ? _.toggleVR() : e.events.fire(Ao)
        }
        ))),
        e.events.on(q.WEBVR_HARDWARE_AVAILABLE, t((e => {
            const t = n.querySelector(`.${ea.STEREOSCOPIC}`);
            t && t.classList.contains("off") && Y && t.classList.remove("off")
        }
        ))),
        e.events.on(q.WEBVR_ENTER, t((t => {
            window.addEventListener("vrdisplaydisconnect", o, !1),
            window.addEventListener("vrdisplaydeactivate", o, !1),
            e.element.classList.remove("grabbable"),
            e.element.classList.add("webvr"),
            _.isUserInteracting = !1
        }
        ))),
        e.events.on(q.WEBVR_EXIT, t((t => {
            window.removeEventListener("vrdisplaydisconnect", o),
            window.removeEventListener("vrdisplaydeactivate", o),
            e.element.classList.add("grabbable"),
            e.element.classList.remove("webvr"),
            _.isUserInteracting = !0
        }
        ))));
        let a = null;
        const l = t((t => {
            const n = e.element.classList.contains("webvr");
            p || n || (p = !0,
            t.preventDefault(),
            e.element.classList.add("grabbing"),
            m = {
                x: t.clientX,
                y: t.clientY
            },
            _.makeContact(m))
        }
        ))
          , s = t((t => {
            const n = e.element.classList.contains("webvr");
            p && !n && _.move({
                x: t.clientX,
                y: t.clientY
            })
        }
        ))
          , c = t((t => {
            const n = e.element.classList.contains("webvr");
            p && !n && (e.element.classList.remove("grabbing"),
            _.releaseContact(!1),
            p = !1)
        }
        ))
          , d = t((t => {
            t.preventDefault(),
            e.element.classList.contains("webvr") || (_.isUserInteracting || (_.isUserInteracting = !0),
            null !== a && clearTimeout(a),
            a = setTimeout(( () => {
                e.element.classList.remove("player-cursor-hide"),
                e.element.classList.add("grabbable"),
                _.isUserInteracting = !1
            }
            ), 500),
            e.element.classList.add("player-cursor-hide"),
            e.element.classList.remove("grabbable"),
            _.moveWheel({
                x: t.deltaX,
                y: t.deltaY
            }))
        }
        ))
          , u = t((e => {
            p || (p = !0,
            _.makeContact({
                x: e.touches[0].clientX,
                y: e.touches[0].clientY
            }))
        }
        ))
          , v = t((e => {
            p && (e.preventDefault(),
            _.move({
                x: e.touches[0].clientX,
                y: e.touches[0].clientY
            }))
        }
        ))
          , f = t((e => {
            _.releaseContact(!0),
            p = !1
        }
        ))
          , h = t((e => {
            _.moveDevice(e.alpha, e.beta, e.gamma, e.orientation)
        }
        ))
          , E = t((t => {
            p = !1,
            e.element.classList.remove("grabbing"),
            _.abandonMotion()
        }
        ));
        e.events.on(L, ( () => {
            i.android && _ && window.addEventListener("deviceorientation", h, !1)
        }
        )),
        e.events.once(L, ( () => {
            e.store.watch("ui.player.boundingRect", ( () => {
                _ && _.adjustRenderSize(),
                p = !1
            }
            )),
            i.pointerEvents ? (A(P).on("pointerdown", l),
            window.addEventListener("pointermove", s),
            window.addEventListener("pointerup", c),
            window.addEventListener("pointerleave", E)) : (A(P).on("mousedown", l).on("wheel", d),
            P.addEventListener("touchstart", u, !!i.passiveEvents && {
                passive: !1
            }),
            window.addEventListener("touchmove", v, !!i.passiveEvents && {
                passive: !1
            }),
            window.addEventListener("touchend", f, !!i.passiveEvents && {
                passive: !1
            }),
            window.addEventListener("mousemove", s),
            window.addEventListener("mouseup", c),
            window.addEventListener("mouseleave", E))
        }
        ))
    }
    )),
    e.events.on(B, (e => {
        J(),
        _ = e
    }
    )),
    e.events.on(Mn, ( () => {
        T = !0,
        clearTimeout(W),
        W = null
    }
    )),
    e.events.on(Bn, ( () => {
        T = !1
    }
    )),
    {}
}
const bT = {
    16: "shift",
    27: "esc",
    32: "space",
    37: "left",
    38: "up",
    39: "right",
    40: "down",
    74: "j",
    75: "k",
    76: "l",
    80: "p"
}
  , CT = {
    106: "j",
    107: "k",
    108: "l",
    112: "p"
}
  , TT = ["up", "down", "left", "right"]
  , yT = ["right", "l"]
  , LT = ["left", "j"]
  , AT = "scrub"
  , ST = [AT]
  , IT = [ia.TRANSCRIPT_LIST];
function OT(e, t, n) {
    var o = !!e.config.embed.on_site
      , r = n.querySelector(".volume")
      , a = !1;
    let l;
    var s = null;
    let c = !1;
    var d = !1
      , u = e.config.video.fps / 5
      , _ = u
      , p = 0
      , m = !1
      , v = g(A, 80)
      , f = 5;
    const h = i.spatialPlayback && e.config.video.spatial;
    function b(n) {
        var o;
        return !t.get(Bd) || !(ST.includes(n) && (null == (o = e.config.video.live_event) || !o.dvr)) && (t.get(Ud) || t.get(Fd))
    }
    function C(t) {
        return "d" === t || !o && (e.config.view === wr.main || e.config.view === wr.privateUnlocked)
    }
    function T(e) {
        return "number" != typeof e.which && (e.which = e.keyCode),
        e
    }
    function y(e) {
        if (!e)
            return "";
        if ("keypress" === e.type) {
            var t = String.fromCharCode(e.which);
            return e.shiftKey || (t = t.toLowerCase()),
            t
        }
        return e.which in bT ? bT[e.which] : String.fromCharCode(e.which).toLowerCase()
    }
    function L(t) {
        if (e.config.embed.settings.background)
            return !0;
        var n = t.target || t.srcElement;
        return "INPUT" === n.tagName || "SELECT" === n.tagName || "TEXTAREA" === n.tagName || n.isContentEditable
    }
    function A(n, o) {
        var i, r;
        const a = yT.includes(n);
        if (!b(AT))
            return;
        if (null != (i = e.backbone) && null != (i = i.telecine) && i.ended && a)
            return;
        if (null != (r = e.config.video.live_event) && r.dvr && a && e.backbone.atLiveEdge)
            return;
        if (a && !e.progressController.canSeekNow)
            return;
        m || (o && !e.backbone.paused && e.events.fire(Hn),
        e.events.fire(qn, {
            seekType: "keyboard",
            isFrameByFrame: o
        }),
        m = !0),
        function(n) {
            var o = n
              , i = Math.ceil(u)
              , r = Math.ceil(function() {
                const n = t.get(Bd) ? e.backbone.liveEdgeTime - e.backbone.liveTailTime : e.config.video.duration;
                return Math.max(u, .618 * n)
            }() - u);
            _ = function(e, t, n) {
                return e /= 100,
                n * (--e * e * e + 1) + t
            }(o, i, r)
        }(p),
        1 === ++p && (_ = e.config.video.fps * f);
        const l = o ? 1 : _
          , s = a ? l : -l
          , c = e.currentTime * e.config.video.fps;
        !function(n, o) {
            let i, r;
            t.get(Bd) ? (i = e.backbone.liveTailTime,
            r = e.backbone.liveEdgeTime) : (i = e.fragmentsHandler.currentFragment.startTime,
            r = e.fragmentsHandler.currentFragment.endTime);
            let a = n / e.config.video.fps;
            a < i ? a = i : a >= r ? a = r - .001 : e.events.fire(Vn, {
                direction: a - e.currentTime > 0 ? "forward" : "backward",
                time: 1 !== p || o ? null : f
            }),
            e.events.fire(Vt, a)
        }((a ? Math.ceil(c) : Math.floor(c)) + s, o)
    }
    function S(e) {
        if (s === Wr)
            return !1;
        var t = s.getTabIndexItems()
          , n = t.indexOf(document.activeElement)
          , o = "up" === e ? n - 1 : n + 1
          , i = null;
        return !(i = o >= t.length ? t[0] : o < 0 ? t[t.length - 1] : t[o]) || (i.focus(),
        !1)
    }
    function I(t, n) {
        if (s && document.body.classList.contains(ea.SHOWFOCUS) && "k" !== n)
            return !0;
        if (!b("play/pause"))
            return !0;
        if (!document.activeElement || document.activeElement === document.body || !document.body.classList.contains(ea.SHOWFOCUS) || "k" === n) {
            const t = e.backbone.paused ? Fn : Hn;
            return e.events.fire(t),
            !1
        }
    }
    function O() {
        const t = e.backbone.muted
          , n = e.backbone.volume;
        return t ? (e.events.fire(xt, !1),
        0 === n && e.events.fire(Bt, 1)) : t || 0 !== n ? !t && n > 0 && e.events.fire(xt, !0) : e.events.fire(Bt, 1),
        !1
    }
    function P() {
        const t = "ClipboardItem"in window && "clipboard"in navigator
          , n = e.element.querySelector("video");
        if (!t || !n || e.config.request.drm || !c)
            return !1;
        let o = document.createElement("canvas");
        o.width = n.videoWidth,
        o.height = n.videoHeight,
        o.getContext("2d").drawImage(n, 0, 0);
        const i = new ClipboardItem({
            "image/png": new Promise((e => {
                o.toBlob((t => {
                    e(t)
                }
                ), "image/png")
            }
            ))
        });
        return navigator.clipboard.write([i]).then(( () => {
            e.events.fire(or)
        }
        )),
        !0
    }
    function R() {
        return s !== Wr && (s ? (s.element.contains(document.activeElement) && s.button.focus(),
        s.hide(),
        !1) : !a && void 0)
    }
    function N() {
        return !d && (s === Wr || (s ? !s.element.contains(document.activeElement) || S("up") : h ? (e.backbone.getEffectByName("ThreeSixtyEffect").keyPress("up"),
        !1) : !(!e.config.embed.on_site || !document.activeElement || n.contains(document.activeElement)) || (e.events.fire(Bt, .05, !1, !0),
        !1)))
    }
    function D() {
        return !d && (s === Wr || (s ? !s.element.contains(document.activeElement) || S("down") : h ? (e.backbone.getEffectByName("ThreeSixtyEffect").keyPress("down"),
        !1) : !(!e.config.embed.on_site || !document.activeElement || n.contains(document.activeElement)) || (e.events.fire(Bt, -.05, !1, !0),
        !1)))
    }
    function w(t, n) {
        const o = TT.includes(n);
        if (s === Wr)
            return !0;
        if (e.displayContext === e.adHandler)
            return !0;
        if (s)
            return !s.element.contains(document.activeElement) || !o || S("left" === n ? "up" : "down");
        if (a && l !== Ba.HELP)
            return !0;
        if (h && o)
            return e.backbone.getEffectByName("ThreeSixtyEffect").keyPress(n),
            !1;
        if (document.activeElement && document.activeElement === r && o) {
            var i = "left" === n ? -.05 : .05;
            return e.events.fire(Bt, i, !1, !0),
            !1
        }
        t.shiftKey || 0 === p ? A(n, t.shiftKey) : v(n, t.shiftKey)
    }
    return function() {
        function t(e) {
            a = !0,
            l = e,
            e !== Ba.NOT_SUPPORTED && e !== Vs.LEAD_CAPTURE_FORM || (o = !0)
        }
        function n() {
            a = !1,
            l = null
        }
        e.events.on(ho, t),
        e.events.on(Zi, t),
        e.events.on(Eo, n),
        e.events.on(Qi, n)
    }(),
    e.events.on(Qn, (function(e, t) {
        s = e ? t || e : null
    }
    )),
    e.events.on(Hi, (function(e) {
        d = e
    }
    )),
    e.events.on(xo, (function(e) {
        e && (o = !1)
    }
    )),
    function() {
        const {like: t, watch_later: n, share: o} = e.config.embed.settings
          , i = {
            c: [Wn, !0],
            h: [Gn, !0],
            T: Gi,
            f: Un,
            d: yo,
            A: Wi,
            k: I,
            j: w,
            l: w,
            m: O,
            p: P,
            space: I,
            up: N,
            down: D,
            left: w,
            right: w,
            esc: R,
            "?": [Ut, Ba.HELP]
        };
        function r(t) {
            T(t);
            const n = y(t);
            if (function(e) {
                return !(e.ctrlKey || e.metaKey || e.altKey || "keypress" === e.type && e.charCode in CT || (e.which in bT ? "keydown" !== e.type : "keypress" !== e.type))
            }(t) && !L(t) && C(n) && n in i) {
                if ("function" == typeof i[n]) {
                    if (!1 === i[n](t, n)) {
                        var o;
                        if (t.preventDefault(),
                        IT.includes(null == (o = t.target) ? void 0 : o.id))
                            return;
                        t.stopPropagation()
                    }
                    return
                }
                if (!1 === function(t) {
                    return t = Array.isArray(t) ? t : [t],
                    e.events.fire.apply(null, t),
                    !1
                }(i[n])) {
                    var r;
                    if (t.preventDefault(),
                    IT.includes(null == (r = t.target) ? void 0 : r.id))
                        return;
                    t.stopPropagation()
                }
            }
        }
        e.config.embed.on_site || (i.v = Wt),
        t && (i.x = co),
        n && (i.w = uo),
        o && (i.s = _o),
        e.config.embed.keyboard && (document.addEventListener("keydown", r, !1),
        document.addEventListener("keypress", r, !1),
        document.addEventListener("keyup", (function(t) {
            if (s !== Wr && (T(t),
            !L(t) && C())) {
                var n = y(t);
                h && TT.includes(n) ? e.backbone.getEffectByName("ThreeSixtyEffect").keyUp(n) : b(AT) && (LT.includes(n) || yT.includes(n)) && function(t) {
                    v.cancel(),
                    _ = u,
                    p = 0;
                    var n = t.shiftKey;
                    e.events.fire(zn, n),
                    m = !1
                }(t)
            }
        }
        ), !1))
    }(),
    e.events.on(Qo, (function() {
        o = !1
    }
    )).on(Jo, (function() {
        o = !0
    }
    )),
    e.config.embed.on_site && document.querySelector(".player") === n && (o = !1),
    function() {
        let e, t = !1;
        document.body.addEventListener("keyup", (e => {
            T(e),
            9 !== e.which || document.body.classList.contains(ea.SHOWFOCUS) || document.body.classList.add(ea.SHOWFOCUS)
        }
        )),
        document.body.addEventListener("keydown", (n => {
            T(n),
            32 !== n.which && 13 !== n.which || (t = !0,
            clearTimeout(e),
            e = setTimeout(( () => {
                t = !1
            }
            ), 200))
        }
        )),
        document.body.addEventListener("click", (e => {
            t || document.body.classList.remove(ea.SHOWFOCUS)
        }
        ))
    }(),
    e.events.on(mn, ( () => {
        o = !0
    }
    )),
    e.events.on(E.PLAY, ( () => {
        c = !0
    }
    )),
    e.events.on(E.ENDED, ( () => {
        c = !1
    }
    )),
    {
        pause: function() {
            o = !0
        },
        unpause: function() {
            o = !1
        }
    }
}
function PT(e, t, n, o) {
    const r = function(e) {
        if (!0 === e)
            return Promise.resolve(null);
        let t = !1;
        return new Promise((n => {
            e.link.addEventListener("load", ( () => {
                if (!t) {
                    t = !0;
                    const o = (new Date).getTime() - e.startTime;
                    setTimeout(( () => n(o)), 100)
                }
            }
            ), !1)
        }
        ))
    }(n)
      , a = new ET({
        element: e,
        delegate: o,
        cssLoadedPromise: r
    })
      , l = a.store;
    e.classList.add("js-player-fullscreen");
    let s = a.expose
      , c = null
      , d = null
      , u = null
      , _ = null
      , p = null
      , m = null;
    const v = e.querySelector(`.${ea.VP_CONTROLS}`)
      , f = {
        tiny: Go,
        mini: Wo,
        normal: Yo,
        none: Yo
    };
    function h(t) {
        t && void 0 !== f[t] && (a.events.fire(f[t]),
        e.classList.toggle("player-normal", "normal" === t),
        e.classList.toggle("player-mini", "mini" === t),
        e.classList.toggle("player-tiny", "tiny" === t))
    }
    function E(t) {
        t && void 0 !== f[t] && (e.classList.toggle("app-normal", "normal" === t),
        e.classList.toggle("app-mini", "mini" === t),
        e.classList.toggle("app-tiny", "tiny" === t))
    }
    function g(t) {
        Object.keys(Ou).forEach((n => e.classList.toggle(`player-${n}`, t === n)))
    }
    function b(t) {
        Object.keys(Ou).forEach((n => e.classList.toggle(`app-${n}`, t === n)))
    }
    function C() {
        const t = a.config.embed.settings;
        e.classList.toggle("with-fullscreen", !!t.fullscreen);
        const n = t.custom_logo;
        e.classList.toggle("with-custom-logo", !!n),
        e.classList.toggle("with-sticky-custom-logo", n && n.sticky),
        e.classList.toggle("hide-controls-mode", !!t.background || 0 === t.controls),
        e.classList.toggle("touch-support", i.touch),
        e.classList.toggle("is-google-bot", i.isGoogleBot)
    }
    function T(e, t=a.config.video.url) {
        if (!(!t || e && e.metaKey)) {
            if (-1 === t.indexOf("#") && a.backbone.currentTime > 0 && a.backbone.currentTime < a.config.video.duration - 30 && !a.backbone.paused && (t += `#at=${Math.floor(a.backbone.currentTime)}`),
            !a.config.embed.on_site)
                return window.open(t),
                function(e) {
                    if (e && e.detail > 0)
                        try {
                            document.activeElement.blur()
                        } catch (He) {}
                }(e),
                a.events.fire(Hn),
                !1;
            window.location = t
        }
    }
    function y() {
        _ || (h(l.get("ui.player.mode")),
        _ = l.watch("ui.player.mode", h)),
        p || (h(l.get("ui.app.mode")),
        p = l.watch("ui.app.mode", E))
    }
    function L() {
        d || (g(l.get("ui.player.breakpoint")),
        d = l.watch("ui.player.breakpoint", g)),
        u || (b(l.get("ui.app.breakpoint")),
        u = l.watch("ui.app.breakpoint", b))
    }
    function S() {
        C(),
        m = new Promise((e => {
            let t = null;
            const n = () => {
                clearTimeout(t),
                window.innerWidth > 0 && window.innerHeight > 0 ? e() : t = setTimeout(n, 250)
            }
            ;
            a.events.once(mi, n),
            a.events.once(Tn, n)
        }
        )),
        a.events.on(vo, ( () => {
            a.performDelegateAction(au, ( () => {
                a.config.video.vod && a.config.video.vod.url ? T(null, `${a.config.video.vod.url}#collections`) : a.config.video.url && T(null, `${a.config.video.url}#collections`)
            }
            ))
        }
        )),
        a.events.on(_o, ( () => {
            const e = a.config.embed.settings.share && a.config.embed.settings.share.embed_only
              , t = () => {
                a.events.fire(Ut, "share", e)
            }
            ;
            se.element ? t() : a.performDelegateAction(iu, t)
        }
        )),
        a.events.on(po, ( () => {
            a.config.embed.settings.share.embed_only && a.performDelegateAction(iu, ( () => {
                a.events.fire(Ut, "share", !0)
            }
            ))
        }
        )),
        a.events.on(Sn, ( () => {
            e.classList.add("player-ad")
        }
        )),
        a.events.on([In, Ht], ( () => {
            e.classList.remove("player-ad")
        }
        )),
        function() {
            const t = function() {
                return function(e, t) {
                    return e && e.then || (e = Promise.resolve(e)),
                    t ? e.then(t) : e
                }(m, (function() {
                    const t = function() {
                        const {width: t, height: n} = pr(e)
                          , o = "10px";
                        return ss ? n <= 200 ? o : t < 450 ? "12px" : t <= 1024 ? "11px" : o : o
                    }();
                    v && (v.style.fontSize = t);
                    const n = e.querySelector(`.${ea.VP_SIDEDOCK}`);
                    n && (n.style.fontSize = t)
                }
                ))
            };
            a.events.on(ao, t),
            a.events.on(so, t),
            window.addEventListener("orientationchange", t),
            ss && (e.classList.add("mobile"),
            t())
        }(),
        y(),
        L(),
        function() {
            function t() {
                let t = e;
                if (o && o.getFullscreenElement && "function" == typeof o.getFullscreenElement) {
                    const n = o.getFullscreenElement();
                    n && n instanceof HTMLElement && n.contains(e) && n.classList.contains("js-player-fullscreen") && (t = n)
                }
                return t
            }
            a.config.embed.fullscreen = !0,
            i.iPad && e.classList.add("no-fullscreen-api-support");
            const n = a.config.embed.playsinline && (i.iOS >= 10 || xr)
              , r = i.iPad || n;
            se.enabled || r || (e.classList.add("no-fullscreen-support"),
            i.iOS || (a.config.embed.fullscreen = !1));
            let l = !1
              , s = !1;
            a.events.on(jt, (function() {
                se.enabled || se.videoEnabled(e) ? (a.events.fire(ro),
                s = !1,
                se.request(t())) : a.events.fire(en, !0)
            }
            )),
            a.events.on(Un, (function() {
                if (a.backbone.pictureInPictureActive && a.backbone.exitPictureInPicture(),
                se.element)
                    a.events.fire(lo),
                    se.exit();
                else {
                    const {HAVE_CURRENT_DATA: e} = a.backbone.videoElement;
                    i.fullscreenRequiresDataLoaded && a.backbone.readyState < e && a.backbone.play(),
                    a.events.fire(ro),
                    s = !0,
                    se.request(t())
                }
            }
            ));
            var c = se.onenter
              , d = se.onexit;
            if (se.onenter = function(e) {
                null !== document.webkitFullScreenElement && (l || (t().contains(e) ? function(e) {
                    l || (l = !0,
                    a.events.fire(ao, t() === e, s))
                }(e) : "function" == typeof c && c(e)))
            }
            ,
            se.onexit = function() {
                document.webkitFullScreenElement || (l ? l && (l = !1,
                a.events.fire(so, s),
                s || a.events.fire(en, !1),
                s = !1) : "function" == typeof d && d())
            }
            ,
            A(e).on("click", "a", (function(e) {
                se.element === t() && se.exit()
            }
            )),
            A(e).on("gestureend", (function(e) {
                e.scale > 1 && a.events.fire(Un)
            }
            )),
            "undefined" != typeof MSGesture) {
                var u = 1
                  , _ = new MSGesture;
                _.target = e,
                A(e).on("pointerdown", (function(e) {
                    _.addPointer(e.pointerId)
                }
                )).on(["MSGestureChange"], (function(e) {
                    u *= e.scale
                }
                )).on(["MSGestureEnd"], (function() {
                    (!l && u >= 2 || l && u < 1) && a.events.fire(Un),
                    u = 1
                }
                ))
            }
        }(),
        function() {
            const t = Rl(Lt, a.config);
            !function(e, t, n, o) {
                var i = !1;
                o = "function" == typeof t ? n : o,
                n = "function" == typeof t ? t : n;
                var r = function(e) {
                    var t = !0;
                    if (e.changedTouches) {
                        var r = e.changedTouches[0].pageX - window.pageXOffset
                          , a = e.changedTouches[0].pageY - window.pageYOffset
                          , l = document.elementFromPoint(r, a);
                        null !== l && this.contains(l) && (t = n.call(this, e))
                    }
                    return "function" == typeof o && o.call(this, e),
                    i = !0,
                    t
                }
                  , a = function(e) {
                    if (!i)
                        return n.call(this, e);
                    i = !1
                };
                (t = "function" == typeof t ? null : t) ? A(e).on("click", t, a).on("touchend", t, r) : A(e).on("click", a).on("touchend", r)
            }(e, "a[data-clip-link]", (e => T(e, t))),
            a.events.on(Wt, T)
        }(),
        a.events.on(xo, ( () => {
            C()
        }
        ))
    }
    function I() {
        c || (c = new OT(a,l,e),
        Object.defineProperties(s, {
            pauseKeyboard: {
                enumerable: !0,
                value: c.pause
            },
            unpauseKeyboard: {
                enumerable: !0,
                value: c.unpause
            }
        }))
    }
    const O = "right-content-area-open"
      , P = "right-content-area-supported"
      , R = "[data-content-area-sibling-eligible]"
      , N = "content-area-sibling-enabled";
    let D;
    function w(e=400) {
        var t;
        D && clearTimeout(D),
        null == (t = a.element) || null == (t = t.classList) || t.add("animating"),
        D = setTimeout(( () => {
            var e;
            null == (e = a.element) || null == (e = e.classList) || e.remove("animating")
        }
        ), e)
    }
    const k = {
        initializationHandler: () => (a.events.on(Bi, (e => {
            e && !a.element.classList.contains(O) ? (w(),
            a.element.classList.add(O)) : !e && a.element.classList.contains(O) && (w(),
            a.element.classList.remove(O))
        }
        )),
        a.events.on(xi, ( () => {
            var e;
            null == (e = a.element) || null == (e = e.classList) || e.add(P),
            Array.from(a.element.querySelectorAll(R)).forEach((e => {
                var t;
                return null == e || null == (t = e.classList) ? void 0 : t.add(N)
            }
            ))
        }
        )),
        a.events.on(Ui, ( () => {
            var e;
            null == (e = a.element) || null == (e = e.classList) || e.remove(P),
            Array.from(a.element.querySelectorAll(R)).forEach((e => {
                var t;
                return null == e || null == (t = e.classList) ? void 0 : t.remove(N)
            }
            ))
        }
        )),
        new gT(a,l,e),
        I(),
        S(),
        Promise.resolve()),
        postInitializationHandler: () => Promise.resolve(),
        authorizationHandler(e) {
            L(),
            y(),
            e(),
            I();
            let t = "Error"
              , n = "Unhandled video privacy";
            switch (a.config.view) {
            case wr.privatePassword:
                return new Promise((e => {
                    a.events.once(Ho, (t => {
                        e(t)
                    }
                    ))
                }
                ));
            case wr.privateLocked:
                let e;
                return e = a.config.user.logged_in ? Promise.reject() : new Promise(( (e, t) => {
                    a.events.once(Fo, (n => {
                        n.view !== wr.privateLocked ? e(n) : t()
                    }
                    ))
                }
                )),
                e;
            case wr.geoBlocked:
            case wr.drmPlaybackUnavailable:
                return Promise.reject();
            case wr.error:
                t = a.config.title,
                n = a.config.message
            }
            return a.config.view !== wr.main && a.config.view !== wr.privateUnlocked && a.events.fire(Cn, "error", {
                title: t,
                message: n
            }),
            Promise.reject()
        }
    };
    return a.init(t, k).catch((t => {
        wc.captureException(t),
        e.classList.remove("loading");
        const n = fa();
        a.events.fire(Tn, n.type, n)
    }
    )),
    s
}
window.requestModule = window.requestModule || Ct,
window.BigScreen = window.BigScreen || se;
export {ca as $, $_ as A, Nf as B, na as C, q_ as D, pc as E, Hv as F, lf as G, Lf as H, zv as I, mc as J, uf as K, ea as L, Ep as M, of as N, hp as O, Jv as P, op as Q, Mf as R, Y_ as S, Ef as T, ub as U, Os as V, PT as VimeoPlayer, zu as W, cc as X, mp as Y, vc as Z, fn as _, Aa as a, wp as a0, sb as a1, Fp as a2, _b as a3, tf as a4, Bf as a5, ff as b, Ea as c, Cs as d, ys as e, Wp as f, Ts as g, W_ as h, cl as i, Vl as j, np as k, tp as l, Sf as m, nl as n, ab as o, ep as p, ia as q, K_ as r, yp as s, lr as t, Vv as u, qp as v, Z_ as w, J_ as x, Q_ as y, Xl as z};
