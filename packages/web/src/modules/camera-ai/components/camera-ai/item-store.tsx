import { IPOS } from "core-model";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { ImageView } from "web-components";

interface ItemStoreProps {
    item: IPOS;
}
export const ItemStore = observer(({ item }: ItemStoreProps) => {
    const [t] = useTranslation("camera-ai", { keyPrefix: "tracking" })
    return <div className="flex flex-row h-[48px] border-t items-center justify-between px-3 border-b">
        <div className="flex flex-row space-x-2 items-center">
            {item.image_ids && item.image_ids.length > 0 ?
                <ImageView id={item.image_ids[0]} className="w-[60px] h-8 flex-none object-cover" />
                :
                <img src="https://anviethouse.vn/wp-content/uploads/2022/09/anviethouse_Thiet-ke-sieu-thi-huu-co-tang-1-2.jpg"
                    className="w-[60px] h-8 flex-none object-cover"
                />
            }
            <span className="font-medium">{item.name} - {item.address}</span>
        </div>
        <div>
            <span>{t("have")} {0} {t("old_customer")} {t("and")} {0} {t("people_new")}</span>
        </div>
    </div>
})