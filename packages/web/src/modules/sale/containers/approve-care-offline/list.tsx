import { StatusSortWarehouse } from "core-assets";
import { ApproveCareOfflineContactModel, ApproveCareOfflineType } from "core-model";
import { ApproveCareOfflineContactContext, ApproveCareOfflineContactContextType, ApproveCareOfflineContactsProvider } from "core-modules";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { BaseList2 } from "src/based/containers/base-list-2";
import { ItemApproveCareOffline } from "../../components/approve-care-offline/item";
import { FilterDefaulApproveCareOfflineContact } from "./filter-default";

interface IProps {
    type: ApproveCareOfflineType
}
export const ListApproveCareOfflineContact = observer(({ type }: IProps) => {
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
        <ApproveCareOfflineContactsProvider type={type} target_object="lead">
            <BaseList2<ApproveCareOfflineContactModel, ApproveCareOfflineContactContextType>
                filterDefault={<FilterDefaulApproveCareOfflineContact context={ApproveCareOfflineContactContext} />}
                renderItem={(item, index) => <ItemApproveCareOffline context={ApproveCareOfflineContactContext} item={item} key={index} />}
                context={ApproveCareOfflineContactContext}
                label={t("label")!}
                dataSort={dataSort}
            />
        </ApproveCareOfflineContactsProvider>
    )
})
