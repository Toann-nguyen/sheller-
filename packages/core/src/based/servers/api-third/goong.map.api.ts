import { GOONG_API_KEY_WEBSITE } from "../../configs";
import { goong_map_server } from "../goong.map.server";

const GoongMapAPI = {
    autoComplate: (address, location) => goong_map_server.get(`/Place/AutoComplete?api_key=${GOONG_API_KEY_WEBSITE}&location=${location}&input=${address}`),
    place: (place_id) => goong_map_server.get(`/Place/Detail?place_id=${place_id}&api_key=${GOONG_API_KEY_WEBSITE}`),

}
export { GoongMapAPI };

