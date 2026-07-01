import { Dropdown } from "antd";
import { useCoreStores } from "core-store";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { ButtonIcon, ImageView } from "web-components";

export const HeaderCameraAI = observer(() => {
    const [t] = useTranslation("camera-ai", { keyPrefix: "tracking" })
    const { cacheStore } = useCoreStores();

    const renderStore = () => {
        return <div className="h-[350px] bg-white w-[600px] flex flex-col overflow-y-auto shadow border">
            {cacheStore.listPOSAddress.map((item, index) =>
                <div key={index} className="hover:bg-gray-50 flex flex-row border-b space-x-2 p-3">
                    {item.image_ids && item.image_ids.length > 0 ?
                        <ImageView id={item.image_ids[0]} className="w-[91px] h-[52px] flex-none object-cover" />
                        :
                        <img src="https://anviethouse.vn/wp-content/uploads/2022/09/anviethouse_Thiet-ke-sieu-thi-huu-co-tang-1-2.jpg"
                            className="w-[91px] h-[52px] flex-none object-cover"
                        />
                    }
                    <div className="flex flex-col items-start justify-start">
                        <span className="font-medium">{item.name}</span>
                        <span className="text-lmd">{item.address}, {item.ward}, {item.district}, {item.province}</span>
                    </div>
                </div>
            )}
        </div>
    }

    return <div className="h-[52px] w-full flex flex-row px-3 items-center justify-between border-b">
        <div className="flex flex-row items-center">
            <span className="font-medium text-llg">{t("header")}:</span>
            <div>
                <Dropdown dropdownRender={()=>renderStore()}
                    trigger={["click"]}
                >
                    <div className="cursor-pointer flex flex-col px-2 py-1 rounded bg-gray-50">
                        <span className="font-medium">{t("all_point_sale")}</span>
                        <span className="text-gray-700">{t("have")} {cacheStore.listPOSAddress.length} {t("point_sale_active")}</span>
                    </div>
                </Dropdown>
            </div>
        </div>
        <div className="flex flex-row items-center">
            <ButtonIcon icon="grid2" size="xs" color={Colors.gray[500]} />
            <ButtonIcon icon="grid" size="xs" color={Colors.gray[500]} />
            <ButtonIcon icon="clock-outline" size="xs" color={Colors.gray[500]} />
        </div>
    </div>
});