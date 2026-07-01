
import { StatusSortListAccount } from "core-assets"
import { ListAccountModel } from "core-model"
import { CreateListAccountContextProvider, ListAccountContext, ListAccountContextType, ListAccountProvider } from "core-modules"
import { observer } from "mobx-react"
import { useTranslation } from "react-i18next"
import { BaseList2 } from "src/based/containers/base-list-2"
import { IItemSort } from "web-container"
import { ItemListAccount } from "../components/list-account/item-account"
import { CreateListAccount } from "../containers/list-account/create-list-account"
import { FilterDefaultListAccount } from "../containers/list-account/filter-default-list-account"
import { HeaderListAccount } from "../containers/list-account/header-list-account"

export const ListAccountScreen = observer(() => {
    const [t, i18n, ready] = useTranslation("payments", { keyPrefix: "list_account" })
    const dataSort: IItemSort[] = [
        {
            key: '+' + StatusSortListAccount.created_at,
            label: t('created_at_old') || ''
        },
        {
            key: '-' + StatusSortListAccount.created_at,
            label: t('created_at_new') || ''
        }
        
    ]
    return (
        <div className="w-full">
            <ListAccountProvider>
                <CreateListAccountContextProvider>
                    <BaseList2<ListAccountModel, ListAccountContextType>
                        filterDefault={<FilterDefaultListAccount />}
                        header={<HeaderListAccount context={ListAccountContext} />}
                        create={
                            <CreateListAccount context={ListAccountContext} />
                        }
                        renderItem={(item, index) => <ItemListAccount key={index} item={item} context={ListAccountContext} />}
                        context={ListAccountContext}
                        label={t('account').toLocaleLowerCase()}
                        dataSort={dataSort}
                    />
                </CreateListAccountContextProvider>
            </ListAccountProvider>
        </div>
    )

})