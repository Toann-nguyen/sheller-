import { observer } from "mobx-react";
import { Outlet } from "react-router-dom";
import { FooterBlackHomeContainer } from "src/base/footer-home/footer-black";
import { HeaderStoreContainer } from "src/modules/store/components/header/header-store";
export const PublicLayout = observer(() => {
    return (
        <div className="w-full h-full p-0 overflow-y-auto flex flex-col items-center bg-gray-50">
            {/* <PublicHeader /> */}
            <HeaderStoreContainer />
            <div className="h-full w-full">
                <Outlet />
            </div>
            <FooterBlackHomeContainer />
        </div>
    );
})