export default class Strings {
    static capitalize(s: string): string {
        return s ? String.fromCharCode(s.charCodeAt(0) & 0xdf) + s.slice(1) : s;
    }
}
