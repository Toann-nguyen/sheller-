import { StatusSortAccountType } from "core-assets"
import { AccountTypeModel } from "core-model"
import { AccountTypeContext, AccountTypeContextType, AccountTypeProvider, CreateAccountTypeContextProvider } from "core-modules"
import { observer } from "mobx-react"
import { useTranslation } from "react-i18next"
import { BaseList2 } from "src/based/containers/base-list-2"
import { IItemSort } from "web-container"
import { ItemAccountType } from "../components/account-type/item-account-type"
import { CreateAccountType } from "../containers/account-type/create-account-type"
import { FilterDefaultAccountType } from "../containers/account-type/filter-default-account-type"
import { HeaderAccountType } from "../containers/account-type/header-account-type"

export const AccountTypeScreen = observer(() => {
    const [t, i18n, ready] = useTranslation("payments", { keyPrefix: "payment_method" })
    const dataSort: IItemSort[] = [
        {
            key: '-' + StatusSortAccountType.created_at,
            label: t('created_at_new') || ''
        },
        {
            key: '+' + StatusSortAccountType.created_at,
            label: t('created_at_old') || ''
        }
    ]
    return (
        <div className="w-full">
            <AccountTypeProvider>
                <CreateAccountTypeContextProvider>
                    <BaseList2<AccountTypeModel, AccountTypeContextType>
                        filterDefault={<FilterDefaultAccountType />}
                        header={<HeaderAccountType context={AccountTypeContext} />}
                        create={
                            <CreateAccountType context={AccountTypeContext} />
                        }
                        renderItem={(item, index) => <ItemAccountType key={index} item={item} context={AccountTypeContext} />}
                        context={AccountTypeContext}
                        label={t('account_type') || ''}
                        dataSort={dataSort}
                    />
                </CreateAccountTypeContextProvider>
            </AccountTypeProvider>
        </div>
    )

})