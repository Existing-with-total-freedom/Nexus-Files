/**
 * constructorType - uses the entered parameters to create a command compatible with yt-dlp
 * @param {string} url string | file.txt 
 * @param {string} format currently we only accept these formats `mp3` `mp4` `mkv` `png` `jpg`
 */
export interface constructorType {
    url: string,
    format: 'mp3' | 'mp4' | 'mkv' | 'png' | 'jpg'
}
/**
 * downloadType - starts yt-dlp
 * @param {string} command command received from constructorType
 */
export interface downloadType {
    command: any
}
/**
 * readfileType - starts readfile
 * @param {string} url urls file received from constructorType 
 */
export interface readfileType {
    url: string
}
