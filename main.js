const {
    app,
    BrowserWindow,
    screen,
    ipcMain
} = require("electron");

let win;


// ============================================================
// WINDOW SETTINGS
// ============================================================

// Match the character size in index.html
const WINDOW_WIDTH = 350;
const WINDOW_HEIGHT = 400;


// Starting position
const START_X = -WINDOW_WIDTH;


// ============================================================
// CREATE WINDOW
// ============================================================

function createWindow() {

    win = new BrowserWindow({

        width: WINDOW_WIDTH,
        height: WINDOW_HEIGHT,

        // ------------------------------------------------------
        // Transparent borderless window
        // ------------------------------------------------------

        frame: false,

        transparent: true,

        hasShadow: false,


        // ------------------------------------------------------
        // Prevent resizing/moving
        // ------------------------------------------------------

        resizable: false,

        movable: false,


        // ------------------------------------------------------
        // Keep Water Girl above other apps
        // ------------------------------------------------------

        alwaysOnTop: true,


        // ------------------------------------------------------
        // Start hidden
        // ------------------------------------------------------

        show: false,


        // ------------------------------------------------------
        // Security
        // ------------------------------------------------------

        webPreferences: {

            preload: __dirname + "/preload.js",

            contextIsolation: true,

            nodeIntegration: false

        }

    });


    // ========================================================
    // ALWAYS ON TOP
    // ========================================================

    win.setAlwaysOnTop(
        true,
        "floating"
    );


    // ========================================================
    // GET SCREEN SIZE
    // ========================================================

    const display =
        screen.getPrimaryDisplay();

    const {
        height
    } = display.workAreaSize;


    // ========================================================
    // Y POSITION
    // ========================================================

    // Keep Water Girl at the bottom
    // of the screen.

    const y =
        height - WINDOW_HEIGHT;


    // ========================================================
    // INITIAL POSITION
    // ========================================================

    // Start completely outside
    // the left side.

    win.setPosition(
        START_X,
        y
    );


    // ========================================================
    // LOAD HTML
    // ========================================================

    win.loadFile(
        "index.html"
    );


    // ========================================================
    // SHOW AFTER PAGE IS READY
    // ========================================================

    win.webContents.once(
        "did-finish-load",
        () => {

            // Make sure the window is still
            // at the starting position.

            win.setPosition(
                START_X,
                y
            );


            // Now show the window.

            win.show();

        }
    );

}


// ============================================================
// MOVE WATER GIRL WINDOW
// ============================================================

ipcMain.on(
    "move-girl-x",
    (event, x) => {

        // Make sure window exists

        if (
            !win ||
            win.isDestroyed()
        ) {
            return;
        }


        // Convert incoming value to a number

        const numericX = Number(x);


        // Prevent Electron from crashing
        // if an invalid value is received

        if (
            !Number.isFinite(numericX)
        ) {

            console.warn(
                "Invalid Water Girl X position:",
                x
            );

            return;

        }


        // Get current Y position

        const [
            currentX,
            currentY
        ] = win.getPosition();


        // Keep Y exactly where it is.
        // Only move horizontally.

        win.setPosition(
            Math.round(numericX),
            currentY
        );

    }
);


// ============================================================
// APP READY
// ============================================================

app.whenReady().then(
    () => {

        createWindow();

    }
);

// ============================================================
// START WATER GIRL WHEN MAC LOGS IN
// ============================================================

app.setLoginItemSettings({
    openAtLogin: true
});

// ============================================================
// MACOS BEHAVIOUR
// ============================================================

app.on(
    "window-all-closed",
    () => {

        if (
            process.platform !== "darwin"
        ) {

            app.quit();

        }

    }
);
