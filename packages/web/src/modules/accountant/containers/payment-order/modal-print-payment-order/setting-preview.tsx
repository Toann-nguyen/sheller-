import { useWarehosuePrintBillContext } from "core-modules"
import { observer } from 'mobx-react'
import { useState } from "react"
import { useTranslation } from "react-i18next"
import { ButtonBase, CheckBox, IconBase } from "web-components"

interface IProps {
}

export const SettingPreview = observer((props: IProps) => {
    const [t, i18n, ready] = useTranslation("accountant", { keyPrefix: "receipt_bill" });
    const [toogleView, setToogleView] = useState(false)
    const { dataPrint } = useWarehosuePrintBillContext();
    const dataSettingView = [
        {
            title: t("signature"),
            list: [
                {
                    title: t("cashier"),
                    key: "is_cashier"
                },
                {
                    title: t("accountant"),
                    key: "is_accountant"
                },
            ]
        },
        {
            title: t("footer_and_marker"),
            list: [
                {
                    title: t("professional"),
                    key: "is_profresinal"
                },
                {
                    title: t("display_footer"),
                    key: "is_display_footer"
                },
            ]
        }
    ]

    return (
        <div className='w-full flex flex-col'>
            <div
                onClick={() => setToogleView(!toogleView)}
                className="bg-gray-50 flex flex-row justify-between cursor-pointer hover:bg-blue-50 p-3 text-md font-medium">
                <span>{t("view_setting")}</span>
                {!toogleView ?
                    <IconBase icon='arrowup' size={16} />
                    :
                    <IconBase icon='arrowdown' size={16} />
                }
            </div>
            <div className="flex flex-col space-y-3 border-b p-3">
                {dataSettingView?.map((itemChcek, index) => (
                    <div key={index}>
                        <span className="font-medium">{(itemChcek.title)}</span>
                        {itemChcek.list.map((item, index) => (
                            <CheckBox primary label={(item.title)! || ""}
                                key={index}
                                size="xs"
                                onChange={() => dataPrint[item.key] = !dataPrint[item.key]}
                                checked={dataPrint[item.key]}
                            />
                        ))}
                    </div>
                ))}
            </div>
            <div className="flex flex-row p-3 justify-end space-x-2 border-t border-gray-100">
                <ButtonBase
                    template="ActionBase"
                    label={t("close")!}
                    onClick={() => { }}
                    size="xs"
                />
            </div>
        </div>
    )
})
