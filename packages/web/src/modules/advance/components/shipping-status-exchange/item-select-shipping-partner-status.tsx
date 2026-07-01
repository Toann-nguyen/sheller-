import { StatusExChangeOfShippingPartner } from "core-model"
import { useCreateShippingStatusExchangeContext } from "core-modules"
import { SystemShippingStatus } from "core-server"
import { observer } from "mobx-react"
import { useState } from "react"
import { useTranslation } from "react-i18next"
import { Colors } from 'web-assets'
import { IconBase } from 'web-components'
import { DropDownSeleShippingPartnerStatus } from "./drop-down-select-shipping-partner-status"


interface Iprops {
    item: SystemShippingStatus
}

export const ItemSelectShippingPartnerStatus = observer(({ item }: Iprops) => {
    const [isOpentModal, onOpentModal] = useState(false)
    const [t, i18n, ready] = useTranslation('shipping_status_exchange');
    const { data } = useCreateShippingStatusExchangeContext()
    const onRemoveStatus = (value) => {
        item.newSatus = item.newSatus.filter(el => el.tracking_code != value.tracking_code)
    }
    const onSelectTackingCode = (value: StatusExChangeOfShippingPartner) => {
        item.newSatus.push(value)
    }

    const findStatusAlreadySelect = () => {
        let dataStatus: StatusExChangeOfShippingPartner[] = []
        if (data.shipping_partner.status && data.shipping_partner.status?.length > 0) {
            data.listSystemShippingStatus?.forEach(el => {
                let stastusNotchose = data.shipping_partner.status?.filter(status => el.newSatus.some(obj => obj.tracking_code == status.tracking_code))
                dataStatus = [...dataStatus, ...stastusNotchose || []]
            })
        }
        return dataStatus.map(el => el.tracking_code)
    }

    return (
        <div className="flex-[2]">
            <div className="flex flex-row items-center min-h-[40px] space-x-2 flex-wrap gap-2 p-2">
                {item.newSatus && item.newSatus.length > 0 && item.newSatus?.map((item, index) =>
                    <div key={index} className=" h-[25px] min-w-[100px] flex flex-row pl-3 space-x-4 items-center rounded-full bg-blue-50">
                        <span className="text-lmd flex-none text-blue-600">{item?.name}</span>
                        <div className="flex flex-col flex-none cursor-pointer hover:bg-blue-100 h-full items-center justify-center rounded-r-lg w-7" onClick={() => { onRemoveStatus(item) }}>
                            <IconBase icon="close-outline" size={"16px"} color={Colors.gray[600]} />
                        </div>
                    </div>
                )}
                <div className="">
                    <DropDownSeleShippingPartnerStatus
                        // activeSearch={item.newSatus.length == 0 ? true : false}
                        excludeIds={findStatusAlreadySelect()}
                        placeholder={t("select_status") || ""}
                        data={data.shipping_partner.status}
                        onSelect={(item) => {
                            onSelectTackingCode(item)
                        }}
                    />
                </div>
            </div>
        </div>
    )
})