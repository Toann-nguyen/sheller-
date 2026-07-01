import { StatusSortWarehouse } from "core-assets";
import { ApproveCareOfflineType, CareOfflineModel } from "core-model";
import { CareOfflineContextProvider, CareOfflineContextType, CareOfflineMeetupProvider } from "core-modules";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { BaseList2 } from "src/based/containers/base-list-2";
import { ItemCareOffline } from "../../components/care-offline/item";
import { FilterDefaultCareOffline } from "./filter-default";
interface IProps {
    type: ApproveCareOfflineType
}
export const ListCareOffline = observer(({ type }: IProps) => {
    const [t] = useTranslation('approve-care-offline');
    const dataSort = [
        {
            key: '-' + StatusSortWarehouse.created_at,
            label: t('created_at_new') || ''
        },
        {
            key: '+' + StatusSortWarehouse.created_at,
            label: t('created_at_old') || ''
        }
    ];

    return (
        <CareOfflineMeetupProvider type={type}>
            <BaseList2<CareOfflineModel, CareOfflineContextType>
                filterDefault={<FilterDefaultCareOffline context={CareOfflineContextProvider} />}
                renderItem={(item, index) => <ItemCareOffline context={CareOfflineContextProvider} item={item} key={index} />}
                context={CareOfflineContextProvider}
                label={t("label")!}
                dataSort={dataSort}
            />
        </CareOfflineMeetupProvider>
    )
})
