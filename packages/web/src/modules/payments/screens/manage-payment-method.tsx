import { StatusSortPaymentMethod } from "core-assets"
import { PaymentMethodModel } from "core-model"
import { CreatePaymentMethodContextProvider, PaymentMethodContext, PaymentMethodContextType, PaymentMethodProvider } from "core-modules"
import { observer } from "mobx-react"
import { useTranslation } from "react-i18next"
import { BaseList2 } from "src/based/containers/base-list-2"
import { IItemSort } from "web-container"
import { ItemPaymentMethod } from "../components/payment-method/item-payment-method"
import { CreatePaymentMethod } from "../containers/payment-method/create-payment-method"
import { FilterDefaultPaymentMethod } from "../containers/payment-method/filter-default-payment-method"
import { HearderPaymentMethod } from "../containers/payment-method/header-payment-method"

export const ManagePaymentMethodScreen = observer(() => {
    const [t, i18n, ready] = useTranslation("payments", { keyPrefix: "payment_method" })
    const dataSort: IItemSort[] = [
        {
            key: '-' + StatusSortPaymentMethod.created_at,
            label: t('created_at_new') || ''
        },
        {
            key: '+' + StatusSortPaymentMethod.created_at,
            label: t('created_at_old') || ''
        }
    ]
    return (
        <div className="w-full">
            <PaymentMethodProvider>
                <CreatePaymentMethodContextProvider>
                    <BaseList2<PaymentMethodModel, PaymentMethodContextType>
                        filterDefault={<FilterDefaultPaymentMethod />}
                        header={<HearderPaymentMethod context={PaymentMethodContext} />}
                        create={
                            <CreatePaymentMethod context={PaymentMethodContext} />
                        }
                        renderItem={(item, index) => <ItemPaymentMethod key={index} item={item} context={PaymentMethodContext} />}
                        context={PaymentMethodContext}
                        label={t('payment_method').toLocaleLowerCase()}
                        dataSort={dataSort}
                    />
                </CreatePaymentMethodContextProvider>
            </PaymentMethodProvider>
        </div>
    )

})