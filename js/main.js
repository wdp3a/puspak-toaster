let metaThemeColor = document.querySelector('meta[name="theme-color"]');
const HTMLbody = document.body;

let tktQuanRadioEle = document.querySelectorAll(".tkt-quan-label .input");
radioELeClicking(tktQuanRadioEle);

let amountRadioEle = document.querySelectorAll(".amount-lable .input");
radioELeClicking(amountRadioEle);


/*
 *  NAVIGATION & OVERLAY MANAGEMENT
 */
const tktBuyerELe = document.querySelector(".tkt-buyer");
const tktBuyerCloseBtnELe = document.querySelector(".tkt-buyer .cancel-btn");
const busStopsOverlayELe = document.getElementById("bus-stops");
const navItems = document.querySelectorAll(".ftr .navigation .item[data-nav]");

function setActiveNavTab(tabName) {
    navItems.forEach(function (item) {
        const isActive = item.dataset.nav === tabName;
        item.classList.toggle("active", isActive);
        if (isActive) {
            item.setAttribute("aria-current", "page");
        } else {
            item.removeAttribute("aria-current");
        }
    });
}

function closeAllMainOverlays() {
    if (tktBuyerELe) tktBuyerELe.classList.remove("active");
    if (viewAllTktContEle) viewAllTktContEle.classList.remove("active");
    if (busStopsOverlayELe) busStopsOverlayELe.classList.remove("active");
    HTMLbody.classList.remove("overflow-none");
}

function navigateTo(tabName) {
    closeAllMainOverlays();

    if (tabName === "buy" && tktBuyerELe) {
        tktBuyerELe.classList.add("active");
        tktBuyerELe.scrollTop = 0;
        HTMLbody.classList.add("overflow-none");
    } else if (tabName === "all-tickets") {
        ShowingAllPurchasedTickets();
        if (viewAllTktContEle) viewAllTktContEle.scrollTop = 0;
    } else if (tabName === "bus-stops" && busStopsOverlayELe) {
        busStopsOverlayELe.classList.add("active");
        busStopsOverlayELe.scrollTop = 0;
        HTMLbody.classList.add("overflow-none");
        if (typeof savedStopDisplayManager === "function") {
            savedStopDisplayManager();
        }
    }

    syncAllStickyHeaders();
    setActiveNavTab(tabName);
}

navItems.forEach(function (item) {
    item.addEventListener("click", function () {
        navigateTo(item.dataset.nav);
    });
});

if (tktBuyerCloseBtnELe) {
    tktBuyerCloseBtnELe.addEventListener("click", function () {
        navigateTo("home");
    });
}


/*
 *  FULLSCREEN TOGGLE (MAXIMIZE / MINIMIZE)
 */
const htmlElement = document.documentElement;
const fullscreenBtn = document.querySelector(".nav-fullscreen");
const fullscreenLabel = fullscreenBtn ? fullscreenBtn.querySelector(".nav-label") : null;

function isFullscreenActive() {
    return Boolean(
        document.fullscreenElement ||
        document.webkitFullscreenElement ||
        document.mozFullScreenElement ||
        document.msFullscreenElement
    );
}

function syncFullscreenUI() {
    const active = isFullscreenActive();
    htmlElement.classList.toggle("fullscreen", active);

    if (fullscreenBtn) {
        fullscreenBtn.classList.toggle("icon-minimize", active);
        fullscreenBtn.classList.toggle("icon-maximize", !active);
        fullscreenBtn.setAttribute("aria-pressed", String(active));
        fullscreenBtn.setAttribute("aria-label", active ? "Exit fullscreen" : "Enter fullscreen");
    }
    if (fullscreenLabel) {
        fullscreenLabel.textContent = active ? "Minimize" : "Fullscreen";
    }
}

function enterFullscreen() {
    const req =
        htmlElement.requestFullscreen ||
        htmlElement.webkitRequestFullscreen ||
        htmlElement.webkitRequestFullScreen ||
        htmlElement.mozRequestFullScreen ||
        htmlElement.msRequestFullscreen;
    if (req) {
        Promise.resolve(req.call(htmlElement)).catch(function () {});
    }
}

function exitFullscreen() {
    const exit =
        document.exitFullscreen ||
        document.webkitExitFullscreen ||
        document.webkitCancelFullScreen ||
        document.mozCancelFullScreen ||
        document.msExitFullscreen;
    if (exit) {
        Promise.resolve(exit.call(document)).catch(function () {});
    }
}

if (fullscreenBtn) {
    fullscreenBtn.addEventListener("click", function () {
        if (isFullscreenActive()) {
            exitFullscreen();
        } else {
            enterFullscreen();
        }
    });
}

["fullscreenchange", "webkitfullscreenchange", "mozfullscreenchange", "MSFullscreenChange"].forEach(function (evt) {
    document.addEventListener(evt, syncFullscreenUI);
});
syncFullscreenUI();


// Toggle M3 scrolled Top App Bar state on overlay scroll
const stickyHeaderPairs = [
    { container: busStopsOverlayELe, header: document.querySelector("#bus-stops .header") },
    { container: tktBuyerELe, header: document.querySelector(".tkt-buyer .tkt-buyer-header") },
    { container: viewAllTktContEle, header: document.querySelector(".all-purchased-tkt-container .all-purchased-tkt-header") }
];

function syncAllStickyHeaders() {
    stickyHeaderPairs.forEach(function (pair) {
        if (pair.container && pair.header) {
            pair.header.classList.toggle("touching-top", pair.container.scrollTop > 2);
        }
    });
}

stickyHeaderPairs.forEach(function (pair) {
    if (pair.container && pair.header) {
        pair.container.addEventListener("scroll", function () {
            pair.header.classList.toggle("touching-top", pair.container.scrollTop > 2);
        });
    }
});
syncAllStickyHeaders();
