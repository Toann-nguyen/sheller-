import { REASON_PACKING_REQUIREMENTS_TYPE } from "core-model";
import { DetailRequestPackingsWareHousesContextProvider, useDetailRequestPackingsgWarehousesContext } from "core-modules";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { useParams } from "react-router-dom";
import { Colors } from "web-assets";
import { IconBase } from "web-components";
import { Header } from "../containers/detail-request-packing-warehouse/header";
import { Info } from "../containers/detail-request-packing-warehouse/info";
import { ListNewProduct } from "../containers/detail-request-packing-warehouse/list-product/list-new-product";
import { ListRequestPacking } from "../containers/detail-request-packing-warehouse/list-product/list-request-packing";

export const DetailRequestPackingScreen = () => {
    const params = useParams();
    
    return (
        <DetailRequestPackingsWareHousesContextProvider id={params.id}>
            <ListData />
        </DetailRequestPackingsWareHousesContextProvider>
    )
}
interface IProps {
}

export const ListData = observer((props: IProps) => {
    const [t, i18n, ready] = useTranslation('warehouse-packing', { keyPrefix: 'create_packing' });
    const { detail } = useDetailRequestPackingsgWarehousesContext();

    return <div className="w-full bg-white overflow-y-auto flex flex-col">
        <Header />
        <Info />
        <div className="w-full flex items-center space-x-2 mt-2 px-3">
            <span className="text-lmd font-medium text-gray-900">{t("upload_packing_file")}</span>
            <div className="space-x-1">
                <IconBase icon="add-outline" size={"14px"} color={Colors.blue[400]} />
                <span className="text-lxs text-blue-400">{t("upload")}</span>
            </div>
        </div>
        {detail && detail.reason_type === REASON_PACKING_REQUIREMENTS_TYPE.REASON_TYPE_GROUP && <ListRequestPacking />}
        {detail && detail.reason_type === REASON_PACKING_REQUIREMENTS_TYPE.REASON_TYPE_BUNDLE && <ListNewProduct />}
    </div>
})