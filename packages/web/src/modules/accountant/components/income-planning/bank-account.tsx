import { CURRENCY_MONEY } from "core-assets"
import { currencyFormat } from "core-common"
import { ListAccountModel } from "core-model"
import { PaymentsAPI } from "core-server"
import { useCoreStores } from "core-store"
import { observer } from "mobx-react"
import { useMemo, useState } from "react"
import { useTranslation } from "react-i18next"
import { Colors } from "web-assets"
import { IconBase } from "web-components"

interface IProps {
    moneyAccountId?: number
    paymentMethodId?: number
    showAmmount?: boolean
    shade?: "light" | "medium" | "semiBold" | "bold"
}

export const BankAccountItem = observer(({ moneyAccountId, paymentMethodId, shade = "light", showAmmount = false }: IProps) => {
    const { cacheStore } = useCoreStores()
    const [t] = useTranslation("common")
    const paymentMethod = cacheStore.listPaymentMethods
    let shadeGrade = "50"
    if (shade == "light") shadeGrade = "50"
    if (shade == "medium") shadeGrade = "100"
    if (shade == "semiBold") shadeGrade = "200"
    if (shade == "bold") shadeGrade = "300"
    const [data, setData] = useState<ListAccountModel>()

    useMemo(async () => {
        if (moneyAccountId) {
            let res = await PaymentsAPI.detailAccount(moneyAccountId)
            if (res.Status) {
                let account = res.Data.data
                if (account) {
                    setData(account)
                }
            }
        }
    }, [moneyAccountId, paymentMethodId])

    return (
        <div className={(`flex flex-row space-x-2 w-full px-2 py-2 items-end justify-start relative  bg-gray-${shadeGrade}`)} >
            <img className="w-[82px] h-[32px] object-contain"
                src={data?.bank_logo ? data?.bank_logo : "/images/icons-new/icon-bank.png"} />
            <div className="flex flex-col items-start justify-start w-full">
                {data ? <div className="flex flex-col w-full">
                    <span className="font-medium">{data?.owner} <span className="text-xs">({data?.account_type?.text})</span></span>
                    <span className="text-left">{data?.number}</span>
                </div>
                    :
                    <span>{t("emty_account")}</span>
                }
            </div>
            {showAmmount && <div className="min-w-[120px]">
                <span className="font-medium text-lmd">{currencyFormat(data?.amount)} {CURRENCY_MONEY.VND}</span>
            </div>}
            <button className="absolute top-0 right-0">
                <IconBase icon={"bankaccountsystem-outline"} size={"42px"}
                    color={Colors.green[100]}
                />
            </button>
            <div className={`min-w-10 h-[25px] flex flex-row items-center space-x-2 pr-2 -translate-y-[25px] absolute top-0 right-0 bg-gray-${shadeGrade}`}>
                <div className={`w-0 h-0 absolute top-0 left-0 -translate-x-[50px]
                            border-t-[25px] border-t-transparent
                            border-r-[50px] border-gray-${shadeGrade}`}
                >
                </div>
                <IconBase icon="money" size={16} color={Colors.blue[600]} />
                <span className="text-blue-600 font-medium">{paymentMethod.find(el => el.id == paymentMethodId)?.name}</span>
            </div>
        </div>
    )
})
