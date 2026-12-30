// GoldenDict-ng hides its popup by tracking the global mouse position, which
// Wayland doesn't expose. Close it when another app's window is activated.

// The unpinned popup is the only frameless GoldenDict window. Pinning it, or
// using the main window, gives it a title bar, so those are left alone.
function isUnpinnedPopup(w) {
    return String(w.resourceClass).toLowerCase().indexOf("goldendict") !== -1
        && w.normalWindow
        && !w.fullScreen
        && !w.transient
        && w.frameGeometry.height === w.clientGeometry.height
        && w.width < w.output.geometry.width;
}

workspace.windowActivated.connect(function (active) {
    if (!active) {
        return;
    }
    workspace.windowList().forEach(function (w) {
        if (w !== active && w.pid !== active.pid && isUnpinnedPopup(w)) {
            w.closeWindow();
        }
    });
});
