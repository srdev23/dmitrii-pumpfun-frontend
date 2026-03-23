export const config = {
  VITE_SERVER_URL: import.meta.env.VITE_SERVER_URL || "",
  apiVersion: "v1",
};

export const FETCH_CYCLE = 1 * 30 * 1000; // 1 mins fetch data from backend
export const TX_FETCH_CYCLE = 1 * 1000;
export const ASSETS_FETCH_CYCLE = 10 * 1000;
export const ASSETS_DETAIL_FETCH_CYCLE = 5 * 1000;

export const EXPORT_FILE_NAME = "transactions";

export const RAYDIUM_IMG = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABwAAAAcCAMAAABF0y+mAAAA/1BMVEVHcExFa/1hUP5oSv6KLv1QXf9WWP5cU/5oSf5tRf56Ov2KL/1Ba/5Aav9EZ/9cVP5Se+53Pf2DNP2LLf1BefY5ePo5dvyIMP2SJ/yUJPxCjepAiO46efqYIvypFfxKoNtGl+JKoNyfHPypFfxLo9lJnN5DkOizDPynGP1Kn9w9gfM5dvxJY/9iTv6zDPxUt8hOqdQ+g/E7ffZKYv5jTv6wDvtnSv6xDfxfUf5RsM+fHPxDaP9iTv6cH/xInN5CjOs9gfNAav9LYv9VusdFlOQ7bv9HZP9EkueRKP1Cjeo9bP+JL/1WusZSs81XvMRSss1PqtM8f/VFkuVCjOtFlOSv/EiOAAAAVXRSTlMAFMz8NJj/qH3/xxFe/+UrCrj/jjLk/uv/Xr/+j//bjv8RnYP/7Df/QSpAoJ5Zbif/cfv/2E2ZX+n/0knGcF7v4Owd/2fssv/SP8rV8TSHv+u/rn/LvMJxywAAAQxJREFUeAGNkUOiRDEQRW/btm3btrn/rXxUBi/tPpPCiYOvEYkl0ldOJlcoVWrNM6XV6Q2A0WS24B6rza4FIXU4XeAxuj1eoXL5/NzWgaA7BJ5wBGCEorE47vEnkhRTUQrpTCaTzcpyTCYSeYqFIoVS2W7XVeTyKlWaGnhpFBEKSZ3KRkOQAk0V2zTPZAs8VQmF9jPZkXeZ7PGyPxgObbZRRT6+kRMKU4+nXLbP5iI8kwsrRSOTyzu5+t9SN38tsdZZn8h+kF54vM5SuWEyNNnucIdGbU6CsZ8cQuCpq0xG4bMPrYCgtPKmATy7Y7QPwjrTaXFPPxpLAcaT3YtnBILni+cUwnNC10Ec3/ILS0YiOxf6M7kAAAAASUVORK5CYII="
export const PUMPFUN_IMG = "https://pump.fun/_next/image?url=%2Flogo.png&w=32&q=75";
