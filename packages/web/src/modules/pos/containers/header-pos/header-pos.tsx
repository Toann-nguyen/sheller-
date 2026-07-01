import { Dropdown, Modal } from "antd";
import { getColorFromId } from "core-common";
import { usePosManagementContext } from "core-modules";
import { useCoreStores } from "core-store";
import { observer } from "mobx-react";
import { useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { ProfileHeader } from "src/based/components/header/profile-header";
import { Colors } from "web-assets";
import { IconBase, ImageView } from "web-components";
import { RfidSwithButton } from "../../components/rfid-switch-butotn";
import { AutoMode } from "./auto-mode";
import { ManualMode } from "./manual-mode";
import { WarehouseHeader } from "./warehouse-header";
const { confirm } = Modal;
interface IProps {
}
export const HeaderPos = observer(({ }: IProps) => {
    const divRef = useRef<HTMLDivElement>(null)
    const { t, i18n, ready } = useTranslation("pos")
    const { sessionStore } = useCoreStores();
    const { data, } = usePosManagementContext();
    const [isOpenProfile, setOpenProfile] = useState(false);
    const navigate = useNavigate();

    return <div className=" w-full bg-green-500 text-white h-[56px] flex flex-row">
        <RfidSwithButton
            isOn={data.selerMode === "auto"}
            onToggle={(isOpen) => {
                data.selerMode = isOpen ? "auto" : "manual"
            }}
        />

        {data.selerMode == "manual" && <ManualMode />}
        {data.selerMode === "auto" && <AutoMode />}
        {/* <OTPInput length={5} onComplete={handleSubmit} /> */}


        <div className="flex-none flex justify-end items-center px-3 space-x-5">
            <WarehouseHeader />
            <IconBase icon="devices-outline" color={Colors.white} size={"20px"} />
            <IconBase icon="arrowsout-outline" color={Colors.white} size={"20px"} />
            <IconBase icon="wifi1-outline" color={Colors.white} size={"20px"} />
            <button onClick={() => navigate("/dashboard")}>
                <IconBase icon="home-outline" color={Colors.white} size={"20px"} />
            </button>
            <Dropdown
                trigger={["click"]}
                open={isOpenProfile}
                onOpenChange={(value) => setOpenProfile(value)}
                dropdownRender={()=><ProfileHeader onClose={() => setOpenProfile(false)} />}
            >
                <button>
                    {sessionStore.profile?.avatar_image_id ?
                        <ImageView id={sessionStore.profile?.avatar_image_id}
                            className='w-10 h-10 rounded-full border flex-none object-contain' />
                        :
                        <div
                            style={{ backgroundColor: getColorFromId(sessionStore.profile?.id!) }}
                            className='w-10 h-10 rounded-full flex justify-center flex-none items-center border'>
                            <span className='text-[32px] text-white font-medium'>{sessionStore.profile?.fullname?.charAt(0).toLocaleUpperCase()}</span>
                        </div>
                    }
                </button>
            </Dropdown>
        </div>
    </div >
})