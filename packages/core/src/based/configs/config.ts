export const ORES_URL = import.meta.env.VITE_ORES_URL || 'https://crm-api.infinilab.cloud';
// export const ORES_URL = 'http://localhost:8081';
export const LOCAL_URL = import.meta.env.VITE_LOCAL_URL || 'https://reseller.loca.lt';
export const FTE_URL = import.meta.env.VITE_FTE_URL || 'https://fte.crm.ows.vn';
export const CITICARE_URL = import.meta.env.VITE_CITICARE_URL || 'https://citicare.ows.vn';
export const SALE_URL = import.meta.env.VITE_SALE_URL || 'https://api-sales.ores.vn';
export const HANAMNINH_URL = import.meta.env.VITE_HANAMNINH_URL || 'https://api-hanamninh.ores.vn';
export const EDURA_URL = import.meta.env.VITE_EDURA_URL || 'https://api-edura.ores.vn';
export const GECKO_URL = import.meta.env.VITE_GECKO_URL || 'https://api-gecko.ores.vn';
export const MY_ORES_URL = import.meta.env.VITE_MY_ORES_URL || 'https://1eb5-222-252-11-69.ngrok-free.app';
export const HUNGANHAUTO_URL = import.meta.env.VITE_HUNGANHAUTO_URL || "https://api-hunganhauto.ores.vn";
export const DEMO_URL = import.meta.env.VITE_DEMO_URL || "https://api-demo.ores.vn";
export const TEST_URL = import.meta.env.VITE_TEST_URL || 'http://172.16.70.35:83';
export const OMEET_SOCKET_URL = import.meta.env.VITE_OMEET_SOCKET_URL || 'wss://dev.8xff.net/websocket';
export const SCHAT_URL = import.meta.env.VITE_SCHAT_URL || "https://schat.dev.ores.vn";
export const PROP_URL = import.meta.env.VITE_PROP_URL || "https://api-dev.ores.vn";
export let dataURLs = [
    {
        id: 0,
        domain: ORES_URL,
        companyCode: "0106721234"
    },
    {
        id: 1,
        domain: LOCAL_URL,
        companyCode: "0101245486"
    },
    {
        id: 2,
        domain: FTE_URL,
        companyCode: "0106930037"
    },
    {
        id: 3,
        domain: CITICARE_URL,
        companyCode: "0109991486"
    },
    {
        id: 4,
        domain: GECKO_URL,
        companyCode: "0109218798"
    },
]

export const GOONG_API_KEY_WEBSITE = import.meta.env.VITE_GOONG_API_KEY_WEBSITE || "cpl8EZcE9NE0kK7DGolJMPfyVp7kolT4lfCYj9BM";