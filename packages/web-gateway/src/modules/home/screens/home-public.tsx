import { ContentBannerHome } from "../containers/home-public/content-banner-home";
import { ContentHomePublic } from "../containers/home-public/content-home-public/content-home";

export function HomePublicScreen() {

    return (
        <div className="flex flex-col w-full h-full overflow-y-auto">
            <ContentBannerHome />
            <ContentHomePublic />
        </div>

    );
}