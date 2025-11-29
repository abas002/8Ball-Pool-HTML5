const SDK_LOG = e => {
    if (!SDK_INTERFACE.getDebugLevel()) return;
};

const SDK_ERROR = e => {
    if (!SDK_INTERFACE.getDebugLevel()) return;
};

const SDK_INTERFACE_SETTINGS = {
    isProd: true,
    debugLevel: 1,
    forceMockObject: true,
    interstitial: {
        enabled: true,
        initial: false,
        preload: 250,
        retry: 2000,
        timout: 250,
        cooldown: 0
    },
    rewarded: {
        enabled: false,
        preload: 250,
        retry: 2000,
        timout: 250,
        reward: true
    },
    externalFiles: ["crazygames-sdk-v2.js"],
    features: {
        auto_quality: false,
        copyright: true,
        credits: true,
        external_achievements: false,
        external_leaderboard: false,
        external_mute: false,
        external_pause: false,
        external_start: false,
        forced_mode: false,
        leaderboard: false,
        multiplayer: false,
        multiplayer_local: true,
        skip_title: false,
        skip_tutorial: false,
        revive: false,
        rewarded: false
    },
    forced_mode: {},
    aid: "A1234-5",
    name: "Crazygames",
    branding_url: "",
    branding_image: "logo",
    show_splash: false,
    menuless: true
};

const SDK_INTERFACE_CUSTOM_SETTINGS = {
    useBanner: false,
    lastRefresh: 0,
    interval: 90,
    remainingBanners: 60,
    skipFirstInterstitial: true,
    elementId: "banner-container",
    bannerConfig: {
        portrait: {
            show: true,
            align: "bottom",
            width: "100%",
            height: "60",
            getPixel() {
                return `${this.height}px`;
            },
            getDimensions() {
                return {
                    width: this.width,
                    height: this.getPixel()
                };
            }
        },
        landscape: {
            show: true,
            align: "bottom",
            width: "100%",
            height: "60",
            getPixel() {
                return `${this.height}px`;
            },
            getDimensions() {
                return {
                    width: this.width,
                    height: this.getPixel()
                };
            }
        }
    },
    margin: "1px"
};

const SDK_INTERFACE_OVERRIDES = {
    famobi: {
        showInterstitialAd: function(e, t) {
            let n = {};
            if ("object" == typeof e) {
                n = e;
            } else {
                n.callback = "function" == typeof e ? e : "function" == typeof t ? t : void 0;
                n.eventId = "string" == typeof e ? e : "string" == typeof t ? t : void 0;
            }
            SDK_LOG();
            if ("function" == typeof n.callback) {
                n.callback();
            }
            return Promise.resolve();
        }
    },
    famobi_analytics: {
        trackEvent: function(e, t) {
            return SDK_LOG(0), new Promise((function(n, i) {
                switch (e) {
                    case "EVENT_LEVELSUCCESS":
                    case "EVENT_LEVELFAIL":
                        window.CrazyGames.SDK.game.gameplayStop();
                        if (SDK_BANNER) {
                            SDK_BANNER.hide();
                        }
                        t.reason;
                        break;
                    case "EVENT_LEVELRESTART":
                    case "EVENT_LEVELSTART":
                        window.CrazyGames.SDK.game.gameplayStart();
                        if (SDK_BANNER) {
                            SDK_BANNER.show?.();
                        }
                        famobi.showAd((function() {
                            n();
                        }));
                        return;
                    case "EVENT_PAUSE":
                        window.CrazyGames.SDK.game.gameplayStop();
                        break;
                    case "EVENT_RESUME":
                        window.CrazyGames.SDK.game.gameplayStart();
                        break;
                    default:
                }
                return n(e, t);
            }));
        }
    }
};

const SDK_INTERFACE_PRELOAD_AD = function(e) {
    return new Promise((function(e, t) {
        e();
    }));
};

const SDK_INTERFACE_SHOW_AD = function() {
    return new Promise((function(e, t) {
        if (SDK_INTERFACE_CUSTOM_SETTINGS.skipFirstInterstitial) {
            SDK_INTERFACE_CUSTOM_SETTINGS.skipFirstInterstitial = false;
            return void e();
        }
        SDK_LOG();
        const n = {
            adStarted: () => {
                SDK_LOG();
            },
            adFinished: () => {
                SDK_LOG();
                e();
            },
            adError: t => {
                SDK_LOG();
                e();
            }
        };
        window.CrazyGames.SDK.ad.requestAd("midgame", n);
    }));
};

const SDK_INTERFACE_REWARDED_AD = function() {
    return new Promise((function(e, t) {
        SDK_LOG();
        const n = {
            adStarted: () => {
                SDK_LOG();
            },
            adFinished: () => {
                SDK_LOG();
                e(true);
            },
            adError: t => {
                SDK_LOG();
                SDK_INTERFACE.getDebugLevel();
                e(false);
            }
        };
        window.CrazyGames.SDK.ad.requestAd("rewarded", n);
    }));
};

var SDK_BANNER = null;

const SDK_INTERFACE_BANNER = function() {
    let e = SDK_INTERFACE_CUSTOM_SETTINGS.bannerConfig[famobi.getOrientation()];
    let t = function(e = "bottom") {
        switch (e) {
            case "top":
                return ["center", "flex-start"];
            default:
            case "bottom":
                return ["center", "flex-end"];
            case "left":
                return ["flex-start", "center"];
            case "right":
                return ["flex-end", "center"];
        }
    }(e.align);

    const n = document.createElement("div");
    n.style.cssText = `
        position: absolute;
        top: 0px;
        left: 0px;
        width: 100%;
        height: 100%;
        z-index: 1;

        pointer-events: none;

        display: flex;
        justify-content: ${t[0]};
        align-items: ${t[1]};
    `;
    document.body.appendChild(n);

    let i = e.getDimensions();
    const a = document.createElement("div");
    a.style.cssText = `
        width: ${i.width};
        height: ${i.height};

        margin: ${SDK_INTERFACE_CUSTOM_SETTINGS.margin};

        display: flex;
        justify-content: ${t[0]};
        align-items: ${t[1]};
    `;
    a.id = SDK_INTERFACE_CUSTOM_SETTINGS.elementId || "banner-container";
    n.appendChild(a);

    this.banner = a;
    this.overlay = n;
    this.wasRequested = false;
    this.visible = false;

    SDK_LOG();

    this.onOrientationChange = () => {
        if (this.visible) {
            this.hide();
            this.show();
        }
    };

    setInterval((() => {
        SDK_INTERFACE_BANNER_AD(false);
    }), 60000);

    this.show = function() {
        if (this.wasRequested && SDK_INTERFACE_CUSTOM_SETTINGS.useBanner) {
            if (SDK_INTERFACE_CUSTOM_SETTINGS.bannerConfig[famobi.getOrientation()].show) {
                setTimeout((() => {
                    if (window.famobi?.adapters) {
                        famobi.setOffsets(0, 0, 60, 0);
                    }
                    this.visible = true;
                    this.overlay.style.display = "flex";
                    this.banner.style.display = "flex";
                }), 1000);
            }
        }
    };

    this.hide = function() {
        if (window.famobi?.adapters) {
            famobi.setOffsets(0, 0, 0, 0);
        }
        this.banner.style.display = "none";
        this.visible = false;
    };
};

const SDK_INTERFACE_BANNER_AD = function(e = true) {
    return new Promise((function(t, n) {
        let i = true;
        if (!SDK_INTERFACE_CUSTOM_SETTINGS.useBanner) {
            i = false;
        }
        if (Date.now() / 1000 - SDK_INTERFACE_CUSTOM_SETTINGS.lastRefresh < SDK_INTERFACE_CUSTOM_SETTINGS.interval) {
            SDK_LOG();
            i = false;
        }
        if (SDK_INTERFACE_CUSTOM_SETTINGS.remainingBanners <= 0) {
            SDK_LOG();
            i = false;
        }
        if (!i) {
            SDK_LOG();
            return void t();
        }

        SDK_INTERFACE_CUSTOM_SETTINGS.remainingBanners--;
        SDK_INTERFACE_CUSTOM_SETTINGS.lastRefresh = Date.now() / 1000;
        SDK_BANNER = SDK_BANNER || new SDK_INTERFACE_BANNER;

        window.CrazyGames.SDK.banner.requestResponsiveBanner(
            SDK_INTERFACE_CUSTOM_SETTINGS.elementId || "banner-container",
            ((i, a) => {
                if (i) {
                    SDK_LOG();
                    n();
                } else {
                    SDK_LOG();
                    if (null != SDK_BANNER) {
                        SDK_BANNER.wasRequested = true;
                        if (e) {
                            SDK_BANNER.hide();
                        }
                    }
                    t();
                }
            }))
    }));
};

const SDK_INTERFACE_MOCK_OBJECT = function() {
    return new Promise((function(e, t) {
        e();
    }));
};

const SDK_INTERFACE_INIT = function() {
    return new Promise((function(e, t) {
        SDK_LOG();
        let n = false;
        let i = () => {
            if (!n) {
                SDK_LOG();
                e();
                n = true;
            }
        };
        setTimeout(i, 5000);
        SDK_INTERFACE_BANNER_AD().then((() => {
            window.addEventListener("resize", (() => {
                if (null != SDK_BANNER) {
                    SDK_BANNER.onOrientationChange();
                }
            }));
            i();
        }), (() => {
            SDK_LOG();
            i();
        }));
    }));
};

SDK_INTERFACE.init(SDK_INTERFACE_SETTINGS);
