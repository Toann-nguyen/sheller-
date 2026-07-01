import { StatusSortWarehouse } from "core-assets";
import { DuplicationContactModel, STATUS_HISTORIES_CONTACT } from "core-model";
import { DuplicationContactContext, DuplicationContactContextType, DuplicationContactsProvider } from "core-modules";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { BaseList2 } from "src/based/containers/base-list-2";
import { ItemDuplicationContact } from "../../components/filter-contacts/item-duplication-contact";
import { FilterToolbarSortingDupplicateCustom } from "./filter-toolbar-custom";
import { SortDuplicationContact } from "./sort-duplication-contact";
interface IProps {
    type: STATUS_HISTORIES_CONTACT
}
export const ListDuplicationContact = observer(({ type }: IProps) => {
    const [t] = useTranslation('filter-contact');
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
        <DuplicationContactsProvider type={type}>
            <BaseList2<DuplicationContactModel, DuplicationContactContextType>
                filterDefault={<SortDuplicationContact context={DuplicationContactContext} />}
                renderItem={(item, index) => <ItemDuplicationContact context={DuplicationContactContext} item={item} key={index} />}
                filterToobarCustom={<FilterToolbarSortingDupplicateCustom
                    label={t("label")!}
                    context={DuplicationContactContext} />}
                context={DuplicationContactContext}
                dataSort={dataSort}
            />
        </DuplicationContactsProvider>
    )
})
