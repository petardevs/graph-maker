import { app, BrowserWindow, ipcMain } from "electron";
import path from "path";
import { isDev } from "./util.js";
import { getStaticData, pollResources } from "./resourceManager.js";
import { getPreloadPath } from "./pathResolver.js";

let mainWindow: BrowserWindow;

app.on("ready", () => {
  mainWindow = new BrowserWindow({
    width: 900,
    height: 700,
    title: "Clipboard Manager",
    icon: path.join(process.cwd(), "src/electron/assets/icon.png"),
    webPreferences: {
      preload: getPreloadPath(),
    },
  });

  if (isDev()) {
    mainWindow.loadURL("http://localhost:5175");
  } else {
    mainWindow.loadFile(path.join(app.getAppPath(), "/dist-react/index.html"));
  }

   pollResources(mainWindow);
   ipcMain.handle("getStaticData", (event) => {
      return getStaticData();
   });
});

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") app.quit();
});
