export function parseCookie<CorpoEsperado>(emStr: string) {
    const cookiesStrings = emStr.match(/[A-Za-z_-]+=[^(; )]+/g);
    if (cookiesStrings) {
        return Object.fromEntries(
            cookiesStrings.map((cookie) => {
                const key = cookie.substring(0, cookie.indexOf('='));
                const value = cookie.substring(cookie.indexOf('=') + 1);
                return [key, value];
            }),
        ) satisfies CorpoEsperado;
    } else {
        return {};
    }
}

export function hexStrParaIntArray(hex: string): Uint8Array {
    const bytes = hex.match(/[0-9A-Za-z]{2}/g);
    if (bytes) return Uint8Array.from(bytes.map((hex) => parseInt(hex, 16)));
    else return new Uint8Array();
}
