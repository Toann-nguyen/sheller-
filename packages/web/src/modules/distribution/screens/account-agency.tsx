import { ListAccountAgencyContext, ListAccountAgencyContextProvider, ListAccountAgencyContextType, useListAccountAgencyContext } from "core-modules";
import { observer } from "mobx-react";
import { AccountAgencyHeaderContainer } from "../containers/account-agency/header-account-agency";
import { AccountAgencyCreateContainer } from "../containers/account-agency/create-account-agency/create-account-agency";
import { useTranslation } from "react-i18next";
import { AccountAgencyFilterDefaultContainer } from "../containers/account-agency/list-account-agency/filter-default-account-agency";
import { StatusSortAccountAgency } from "core-assets";
import { AccountAgencyListModel } from "core-model";
import { BaseList2 } from "src/based/containers/base-list-2";
import { ItemAccountAgency } from "../components/account-agency/list-account-agency/item-account-agency";


export const AccountAgencyScreen = observer(() => {
    const [t] = useTranslation('distribution-account-agency');

    const dataSort = [
        {
            key: '-' + StatusSortAccountAgency.created_at,
            label: t('lastime_new_to_old') || ''
        },
        {
            key: '+' + StatusSortAccountAgency.created_at,
            label: t('lastime_old_to_new') || ''
        }
    ]
    console.log('AccountAgencyScreen')

    return (
        <ListAccountAgencyContextProvider>
            <BaseList2<AccountAgencyListModel, ListAccountAgencyContextType>
                filterDefault={<AccountAgencyFilterDefaultContainer context={ListAccountAgencyContext} />}
                header={<AccountAgencyHeaderContainer context={ListAccountAgencyContext} />}
                create={<AccountAgencyCreateContainer context={ListAccountAgencyContext} />}
                renderItem={(item, index) => <ItemAccountAgency item={item} key={index} context={ListAccountAgencyContext} />}
                context={ListAccountAgencyContext}
                label={t('account_agency').toLocaleLowerCase()}
                dataSort={dataSort}
            />
        </ListAccountAgencyContextProvider>
        
    )
});