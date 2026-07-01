import { observer } from "mobx-react";
import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { Outlet, useLocation } from "react-router-dom";
import { LoadingOverlay } from "src/base/base-temp/loading-overlay";
import { HeaderPages } from "src/modules/pages/components/header-pages";
import { SidebarPagesContent } from "src/modules/pages/components/sidebar-pages";
import "./style.css";

export const PagesLayout = observer(() => {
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
    return (<div className=" w-full h-full flex flex-col items-center p-0">
        <div className={` transition-all duration-1000  ease-in-out  
        bg-[#058C52] z-[99] flex fixed w-full justify-center ` }>
            <HeaderPages />
        </div>
        <div className=" mt-[53px] flex flex-col  w-full h-full lg:mt-[56px]">
            <div className="w-full h-full flex flex-row">
                <div className="w-[280px] h-screen fixed  max-lg:hidden">
                    <SidebarPagesContent />
                </div>
                <div className=" relative pt-5  md:pt-6  w-full h-full min-h-screen  bg-gray-50 pb-[50px] lg:ml-[280px]">
                    {/* <Breadcrumb /> */}
                    <Outlet />
                    <LoadingOverlay />
                </div>
            </div>
        </div>
    </div>
    );
})