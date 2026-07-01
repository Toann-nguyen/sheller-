import { DetailPackingWareHousesContextProvider } from "core-modules";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { useParams } from "react-router-dom";
import { DetailHeader } from "../components/detail-warehouse-packing/header/detail-header";
import { DetailHeaderAction } from "../components/detail-warehouse-packing/header/detail-header-action";
import { DetailInfo } from "../components/detail-warehouse-packing/info/detail-info";
import { TabList } from "../components/detail-warehouse-packing/tab-list/tab-list";

export const DetailWarehousePackingScreen = () => {
    const params = useParams();

    return (
        <DetailPackingWareHousesContextProvider id={params.id}>
            <ListData />
        </DetailPackingWareHousesContextProvider>
    )
}
interface IProps {
}

export const ListData = observer((props: IProps) => {
    const [t, i18n, ready] = useTranslation('warehouse-packing', { keyPrefix: 'create_packing' });

    return <div className="w-full bg-white overflow-y-auto flex flex-col ">
        <DetailHeaderAction />
        <DetailHeader />
        <DetailInfo />
        <TabList />
    </div>
})