import { observer } from "mobx-react";
import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { Outlet, useLocation } from "react-router-dom";
import { LoadingOverlayV2 } from "src/base/base-temp/loading-overlayV2";
import { ButtonRightContainer } from "src/modules/home/components/button-right";
import { FooterBlackHomeContainer } from "src/modules/home/containers/home-public/content-home-public/footer-home/footer-black";
import { HeaderHome } from "src/modules/home/containers/home-public/header-home/header-home";
export const PublicLayout = observer(() => {
    const [t, i18n, ready] = useTranslation('route_name')
    const location = useLocation()

    useEffect(() => {
        if (!ready) return;
        let arrays = location.pathname.substring(1, location.pathname.length).split("/")
        let str = arrays.slice(0, 2).map(x => t(x)).join(" - ");
        if (str === "") {
            str = t('home')
        }
        document.title = "ORES" + " | " + str;
    }, [location, ready]);

    return (
        <div className=" w-full h-full flex flex-col items-center p-0">
            <div className={` transition-all duration-1000  ease-in-out  
            bg-[#058C52] z-[99] flex fixed w-full justify-center `
            }>
                <HeaderHome />
            </div>
            <div className=" mt-[53px] flex flex-col  w-full h-full lg:mt-[56px]">
                <Outlet />
                <FooterBlackHomeContainer />
                <ButtonRightContainer />
            </div>
            <LoadingOverlayV2 />
        </div>
    );
})
