import { goong_map_server } from "../server/goong.map.server";

export const GOOGLE_API_KEY = "AIzaSyBGL8KTkIx-cGw7oqS8N-hhqsRDU0riPYA";

export const GOOGLE_API_KEY_WEBSITE = "AIzaSyA7sk3FTVAs2pwWjszAFpbw8oGbD10rGyc";

export const GOONG_API_KEY_WEBSITE = "cpl8EZcE9NE0kK7DGolJMPfyVp7kolT4lfCYj9BM";
const GoongMapAPI = {
    autoComplate: (address, location) => goong_map_server.get(`/Place/AutoComplete?api_key=${GOONG_API_KEY_WEBSITE}&location=${location}&input=${address}`),
    place: (place_id) => goong_map_server.get(`/Place/Detail?place_id=${place_id}&api_key=${GOONG_API_KEY_WEBSITE}`),

}
export { GoongMapAPI };

