import { observer } from "mobx-react";
import { Outlet } from "react-router-dom";
import { Breadcrumb } from "src/base/base-temp/header/breadcrumb";
import { HeaderSystem } from "src/modules/system-settings/components/header-system";
import { SidebarSystemSettingsContent } from "src/modules/system-settings/components/sidebar-system";

export const SystemSettingsLayout = observer(() => {
    return (<div className=" w-full h-full flex flex-col items-center p-0">
        <div className={` transition-all duration-1000  ease-in-out  
        bg-[#058C52] z-[99] flex fixed w-full justify-center ` }>
            <HeaderSystem />
        </div>
        <div className=" mt-[53px] flex flex-col  w-full h-full lg:mt-[56px]">
            <div className="w-full h-full flex flex-row">
                <div className="w-[280px] h-screen fixed  max-lg:hidden">
                    <SidebarSystemSettingsContent />
                </div>
                <div className="w-full h-full min-h-screen  bg-gray-50 pb-[50px] lg:ml-[280px] flex flex-col items-center">
                    <Breadcrumb />
                    <Outlet />
                </div>
            </div>
        </div>
    </div>
    );
})