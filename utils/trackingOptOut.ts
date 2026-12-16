const OPT_OUT_KEY = "portfolio:trackingOptOut";
const LOCAL_HOSTNAMES = new Set(["localhost", "127.0.0.1", "[::1]"]);

export function optOutOfTracking(): void {
    localStorage.setItem(OPT_OUT_KEY, "1");
}

export function isTrackingDisabled(): boolean {
    return (
        LOCAL_HOSTNAMES.has(window.location.hostname) ||
        localStorage.getItem(OPT_OUT_KEY) !== null
    );
}
