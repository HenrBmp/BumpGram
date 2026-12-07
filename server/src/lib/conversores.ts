export function parseCookie(emStr: string): { [nomeCookie: string]: string } {
    const cookiesStrings = emStr.match(/[A-Za-z_-]*=[^(; )]/);
    if (cookiesStrings) {
        return Object.fromEntries(
            cookiesStrings.map((cookie) => {
                const key = cookie.substring(0, cookie.indexOf('='));
                const value = cookie.substring(cookie.indexOf('=') + 1);
                return [key, value];
            }),
        );
    } else {
        return {};
    }
}

export function hexStrParaIntArray(hex: string): Uint8Array {
    const bytes = hex.match(/[0-9A-Za-z]{2}/);
    if (bytes) return Uint8Array.from(bytes);
    else return new Uint8Array();
}
