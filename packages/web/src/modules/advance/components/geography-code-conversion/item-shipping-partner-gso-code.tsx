import { ShippingPartnerModel } from "core-model"
import { useGeographyCodeOcnvertionContext } from "core-modules"
import { observer } from "mobx-react"
import { useState } from "react"
import { useTranslation } from "react-i18next"
import { Colors } from "web-assets"
import { IconBase, ImageView } from "web-components"
import { ModalUploadAdminstrativeCode } from "../../containers/geography-code-conversion/modal-upload-geography-code-convert/upload-administrative-code"

interface Iprops {
    item: ShippingPartnerModel
}

export const ItemShippingPartnerGsoCode = observer(({ item }: Iprops) => {
    const [isOpentModal, onOpentModal] = useState(false)
    const [t, i18n, ready] = useTranslation('geography-code-conversion');
    const { data } = useGeographyCodeOcnvertionContext()
    return (
        <div className="w-1/2 border-r border-gray-100">
            <div className="w-full h-[88px] border-b border-gray-100 relative flex flex-col space-y-1 items-center justify-center">
                {item?.image_ids && item?.image_ids.length > 0 ?
                    <ImageView id={item.image_ids[0]} className="w-[120px] h-[40px] object-contain" />
                    :
                    <img className="w-[120px] h-[40px] border object-cover"
                        src="/images/logo.png"
                    />
                }
                <div className="flex flex-row space-x-1 cursor-pointer">
                    <IconBase icon="cloud-upload-outline" size={"16px"} color={Colors.blue[400]} />
                    <span
                        onClick={() => { onOpentModal(true) }}
                        className="text-lmd text-blue-400">{t("upload")}
                    </span>
                </div>
            </div>
            {data.dataImportExcellPerpage?.map((element, index) => (
                <div key={index} className="w-full h-[40px] px-3 flex flex-row items-center  justify-center border-b border-gray-100">
                    <span>{element?.shipping_vendor_gso_id}</span>
                </div>
            ))}
            <ModalUploadAdminstrativeCode
                item={item}
                onCloseModal={onOpentModal}
                isOpenModal={isOpentModal}
            />
        </div>
    )
})