import { fs, logs, path } from "../Imports/import.js";
import type { logsType } from "../types/logs.type.js";

export async function _logs({ message }: logsType) { await fs.appendFile(path.join(logs, "yt-dlp.log"), `${message.toString()}`) }
