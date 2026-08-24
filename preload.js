const {
    contextBridge,
    ipcRenderer
} = require("electron");


contextBridge.exposeInMainWorld(
    "waterGirl",
    {

        moveX: (x) => {

            ipcRenderer.send(
                "move-girl-x",
                x
            );

        }

    }
);