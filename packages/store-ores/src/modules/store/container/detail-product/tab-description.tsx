import { Tabs } from "antd";
import TabPane from "antd/es/tabs/TabPane";
import { observer } from "mobx-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useDetailProductContext } from "src/context/detail-product-context";
export const TabsDescriptionProduct = observer(() => {
    const [selectedTab, setSelectedTab] = useState("1");
    const [t,] = useTranslation("store");
    const { data } = useDetailProductContext()
    const handleTabChange = (key) => {
        setSelectedTab(key);
    };


    return <div className=" w-full border bg-white ">
        <Tabs activeKey={selectedTab} onChange={handleTabChange} className="custom-tabs">
            <TabPane tab={(<span className="px-4">{t("description_product")!}</span>)} key="1" >
                <ItemTabs info={data.description} />
            </TabPane>
            <TabPane tab={(<span className="px-4">{t("info_technique")!} </span>)} key="2">
                <ItemTabs info={data.technical_info} />
            </TabPane>
        </Tabs>
    </div>
})

const ItemTabs = observer(({ info }) => {

    return <div className="space-y-2 px-4 pb-4 w-full flex flex-col">
        {
            info.map(item =>
                <div className="flex flex-row" key={Math.random()}>
                    <span className="w-24 md:w-[150px]">{item.title}</span>
                    <span className="flex-1">{item.info}</span>
                </div>)
        }

    </div>
})