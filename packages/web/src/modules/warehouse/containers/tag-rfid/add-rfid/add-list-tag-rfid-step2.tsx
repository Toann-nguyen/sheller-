import { Tabs } from "antd";
import classNames from "classnames";
import { dataRFIDStatus } from "core-model";
import { useCreateRFIDContext } from "core-modules";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";

export const AddListTagRFIDStep2 = observer(() => {
    const [t] = useTranslation("tag-rfid", { keyPrefix: "add" });
    return <Tabs tabBarGutter={0}
        tabBarStyle={{ marginBottom: 0, paddingInline: 0, paddingBottom: 0, height: 32 }}
    >
        <Tabs.TabPane tab={<span className="px-3">{t('all')}</span>} key="1">
            <ListTag type="all" />
        </Tabs.TabPane>
        <Tabs.TabPane tab={<span className="px-3">{t('new')}</span>} key="2">
            <ListTag type={"new"} />
        </Tabs.TabPane>
        <Tabs.TabPane tab={<span className="px-3">{t('unused')}</span>} key="3">
            <ListTag type={"unused"} />
        </Tabs.TabPane>
        <Tabs.TabPane tab={<span className="px-3">{t("using")}</span>} key="4">
            <ListTag type="using" />
        </Tabs.TabPane>
        <Tabs.TabPane tab={<span className="px-3">{t("export_warehouse")}</span>} key="5">
            <ListTag type="export_warehouse" />
        </Tabs.TabPane>
    </Tabs >

});

interface ListTagProps {
    type?: "all" | "new" | "unused" | "using" | "export_warehouse";
}
const ListTag = observer(({ type }: ListTagProps) => {
    const [t] = useTranslation("tag-rfid", { keyPrefix: "add" });
    const { data } = useCreateRFIDContext();
    const renderItem = (item, index) => {
        return <div key={index} className="w-full h-9 items-center flex flex-row">
            <span className={classNames("w-[40%] px-3", {
                "text-blue-600": item.status === 1,
                "text-yellow-400": item.status === 2,
                "text-purple-500": item.status === 3,
            })}>{item.tag_id}</span>
            <span className="w-[10%] px-3 text-right">{item.count}</span>
            <span className="w-[15%] px-3">{item.rssi}</span>
            <span className="w-[15%] px-3"></span>
            <span className="w-[15%] px-3"></span>
            <span className="w-[15%] px-3">{item.status ? t(dataRFIDStatus.find(x => x.id === item.status)?.name || "") : "OK"}</span>
        </div>
    }

    let dataTemp = data.dataTags;
    if (type === "new") {
        dataTemp = data.dataTags.filter(x => !x.status)
    }
    if (type === "unused") {
        dataTemp = data.dataTags.filter(x => x.status === 1)
    }
    if (type === "using") {
        dataTemp = data.dataTags.filter(x => x.status === 2)
    }
    if (type === "export_warehouse") {
        dataTemp = data.dataTags.filter(x => x.status === 3)
    }

    return <div className="w-full border-t flex flex-col">
        <div className="w-full flex flex-row items-center h-9 font-medium bg-gray-50">
            <span className="w-[40%] px-3">Tag ID</span>
            <span className="w-[10%] px-3 text-right">Count</span>
            <span className="w-[15%] px-3">RSSI</span>
            <span className="w-[15%] px-3">Factory</span>
            <span className="w-[15%] px-3">Chip</span>
            <span className="w-[15%] px-3">{t("status")}</span>
        </div>
        <div className="h-[300px] overflow-y-auto">
            {dataTemp.map((item, index) =>
                renderItem(item, index)
            )}
        </div>
    </div>
})