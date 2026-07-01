import { Tabs } from "antd"
import TabPane from "antd/es/tabs/TabPane"
import { observer } from "mobx-react"
import { useState } from "react"
import { useTranslation } from "react-i18next"
import { AddVMSTabs2 } from "./tab-add-VMS"
import { AddManuellyTabs1 } from "./tab-add-manuelly"

export const AddCameraStep1 = observer(() => {
    const [t, i18n, ready] = useTranslation("camera")
    const [selectedTab, setSelectedTab] = useState("1");


    const handleTabChange = (key) => {
        setSelectedTab(key);
    };
    return <div className=" flex flex-col mt-5 w-full px-6 pt-6 pb-6 lg:pb-[170px] bg-white">
        <span className=" font-medium text-lxl">{t("add_camera")}</span>
        <span className=" pt-2.5 pb-7 text-gray-500">{t("desc_step1_camera")}</span>
        <div className="w-full h-full flex flex-col">
            <Tabs activeKey={selectedTab} onChange={handleTabChange} className="custom-tabs w-full flex ">
                <TabPane tab={
                    <div className="flex flex-row w-[550px]  justify-center space-x-1 hover:text-green-400 ">
                        <span>{t("add_manuelly")!} </span>
                    </div>
                } key="1" >
                    <AddManuellyTabs1 />
                </TabPane>
                <TabPane tab={
                    <div className="flex flex-rows w-[550px] justify-center space-x-1 hover:text-green-400 ">
                        <span>{t("add_vms")!} </span>
                    </div>
                } key="2" >
                    <AddVMSTabs2 />
                </TabPane>
            </Tabs >
        </div>
    </div>
})