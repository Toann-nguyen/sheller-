import { useMiningApprosalContext } from "core-modules";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { ItemDetailProject } from "../../components/mining-approsal/common/item-detail-project";
import { TabsMiningApprosalDetailContent } from "./tabs-mining-approsal-detail-content";

export const ModalMiningApprosalDetailContent = observer(() => {
    const [t] = useTranslation("real_estate", { keyPrefix: "detail" });
    const { dataDetail } = useMiningApprosalContext()

    return <div className="w-full h-full flex flex-col">
        <ItemDetailProject approsalObject={dataDetail} project_id={dataDetail?.project_id} />
        <div className="w-full h-full flex flex-col">
            <TabsMiningApprosalDetailContent data={dataDetail} />
        </div>
    </div>
})