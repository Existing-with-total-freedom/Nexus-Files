import { path, os } from "../Imports/import.js";



export function getAppData() {
    switch (process.platform) {
        case "win32":
            return process.env.APPDATA || path.join(os.homedir(), "AppData", "Roaming");
        case "darwin":
            return path.join(os.homedir(), "Library", "Application Support");
        default:
            return process.env.XDG_CONFIG_HOME || path.join(os.homedir(), ".config");
    }
}