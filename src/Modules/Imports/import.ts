import { existsSync, mkdirSync, write } from "fs"
import { getAppData } from '../System/os.service.js'
if (!existsSync(path.join(getAppData(), "Nexus-files"))) { mkdirSync(path.join(getAppData(), "Nexus-files")); }
if (!existsSync(path.join(getAppData(), "Nexus-files", 'Logs'))) { mkdirSync(path.join(getAppData(), "Nexus-files", 'Logs')); }
if (!existsSync(path.join(getAppData(), "Nexus-files", 'Cache'))) { mkdirSync(path.join(getAppData(), "Nexus-files", 'Cache')); }
import path from "path";
import { _flags } from '../Download/flags.js'
import _userSettings from "../Settings/userSettings.json" with {type: 'json'}
import _formats from "../Download/formats.json" with {type: 'json'}
export { default as os } from "os"
export { default as ora } from "ora";
export { default as path } from "path";
export { default as axios } from "axios";
export { default as pLimit } from 'p-limit';

export * as fs from "fs/promises";
export * as cheerio from "cheerio";
export * as child_process from "child_process";

export const utils = path.join(import.meta.dirname, '../', '../', 'Utils')
export const logs = path.join(getAppData(), "Nexus-files", 'Logs')
export const cache = path.join(getAppData(), "Nexus-files", 'Cache')
export const ffprobe = path.join(utils, 'ffprobe.exe')
export const ffmpeg = path.join(utils, 'ffmpeg.exe')
export const yt_dlp = path.join(utils, "yt-dlp.exe")


export const userSettings = _userSettings
export const formats = _formats

export const flags = _flags


