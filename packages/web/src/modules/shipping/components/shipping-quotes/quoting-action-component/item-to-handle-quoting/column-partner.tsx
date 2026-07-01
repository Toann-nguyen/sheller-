import classNames from "classnames";
import { useManagementShippingQuotesContext } from "core-modules";
import { ShippingPartnerExtend } from "core-server";
import { observer } from "mobx-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { CheckBoxRadius, IconBase, ImageView } from "web-components";
import { InputSelectShippingPartner } from "web-container";
import { InputCell } from "./input-cell";

interface Iprops {
    partner: ShippingPartnerExtend
    index: number
}

export const ShipPartnerAutomaticItem = observer(({ partner, index }: Iprops) => {
    const [t, i18n, ready] = useTranslation('shipping', { keyPrefix: "shipping_process_and_quoting" });
    const { dataShippingQuotes } = useManagementShippingQuotesContext()
    const [isHovered, setIsHovered] = useState(false);

    const addPartnerToList = (item, uuid) => {
        let itemExit = dataShippingQuotes.shippingPartnerIntergrated.find(el => el.id == item.id)
        if (itemExit) return
        dataShippingQuotes.shippingPartnerIntergrated = dataShippingQuotes.shippingPartnerIntergrated.map(el => {
            if (el.uuid == uuid) {
                el = { ...el, ...item }
            }
            return el
        })
    }

    const handleMouseEnter = () => {
        setIsHovered(true);
    };

    const handleMouseLeave = () => {
        setIsHovered(false);
    };

    const handleChangeCheck = (shipPartner) => {
        if (dataShippingQuotes.partnerIdArray?.includes(partner.id!)) {
            dataShippingQuotes.partnerIdArray = dataShippingQuotes.partnerIdArray?.filter(el => el != shipPartner.id)
            dataShippingQuotes.dataPackage = dataShippingQuotes.dataPackage.map((el) => {
                el.shipping_partner_selected = el.shipping_partner_selected?.filter(partner => partner.id != shipPartner.id)
                return el
            })
        }
        else {
            dataShippingQuotes.partnerIdArray = [...dataShippingQuotes.partnerIdArray, shipPartner.id!]
            let pageAllreadyHasSelect = dataShippingQuotes.dataPackage.filter((el) => el.shipping_partner_selected?.some(partner => partner.id == shipPartner.id))
            dataShippingQuotes.dataPackage = dataShippingQuotes.dataPackage.map((el) => {
                if (pageAllreadyHasSelect.find(packageSelect => packageSelect.id == el.id)) {
                } else {
                    el.shipping_partner_selected = [...el.shipping_partner_selected || [], shipPartner]
                }
                return el
            })
        }
    }
    const removeShippingLabel = (shipPartner) => {
        if (!shipPartner.id) {
            dataShippingQuotes.shippingPartnerIntergrated = dataShippingQuotes.shippingPartnerIntergrated.filter(el => el.uuid != shipPartner.uuid)
        }
        if (shipPartner.id) {
            dataShippingQuotes.shippingPartnerIntergrated = dataShippingQuotes.shippingPartnerIntergrated.filter(el => el.id != shipPartner.id)
        }
    }

    console.log(dataShippingQuotes.dataOrderToQuoting, "dataShippingQuotes.dataOrderToQuoting")

    return (
        <div className="flex flex-col min-w-[162px] group2 ">
            {partner.id && <div
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
                className="h-[96px] w-full flex-none border-r border-b px-2 border-gray-100 hover:bg-blue-50 ">
                <div className={classNames("text-right  visible",)}>
                    {Number(partner.is_integrated) == 0 && <IconBase icon="integration-outline" size={15} color={Colors.green[600]} />}
                    {Number(partner.is_integrated) == 1 && <div className="invisible">1</div>}
                </div>
                <div className="w-full flex flex-row justify-center ">
                    {partner?.image_ids && partner?.image_ids.length > 0 ?
                        <ImageView id={partner.image_ids[0]} className="aspect-[3/1] h-[40px]" />
                        :
                        <img className="aspect-[3/1] h-[40px] border object-cover"
                            src="/images/logo.png"
                        />
                    }
                </div>
                <div className="flex flex-row justify-between items-center mt-1">
                    <span></span>
                    <CheckBoxRadius primary size="xs"
                        className="invisible group2-hover:visible"
                        checked={dataShippingQuotes.partnerIdArray?.includes(partner.id!)}
                        onChange={() => {
                            handleChangeCheck(partner)
                        }}
                        label={t("all") || ""} />
                    <button
                        onClick={() => removeShippingLabel(partner)}
                    >
                        <IconBase icon="delete-outline" size={15} color={Colors.gray[600]} />
                    </button>
                </div>
            </div>}
            {!partner.id && <div className="h-[96px] w-full px-3 flex flex-col justify-center items-center relative  flex-none border-r border-b border-gray-100">
                <div className=" flex-none">
                    <span className="invisible">1</span>
                </div>
                <div className="h-[40px]">
                    <InputSelectShippingPartner
                        Zindex={2}
                        excludeIds={dataShippingQuotes.shippingPartnerIntergrated.map(el => el.id) as number[]}
                        placeholder={t("enter_ship_partner_name") || ""}
                        onSelect={(item) => addPartnerToList(item, partner?.uuid)}
                    />
                </div>
                <div className="flex flex-row justify-end w-full items-center mt-1">
                    <button
                        onClick={() => removeShippingLabel(partner)}
                    >
                        <IconBase icon="delete-outline" size={15} color={Colors.gray[600]} />
                    </button>
                </div>
            </div>}
            <div className="flex flex-col w-full">
                {dataShippingQuotes.dataOrderToQuoting.map((el, index) =>
                    <div className="w-full h-full" key={index}>
                        <div className='bg-gray-50 h-[66px]'>
                        </div>
                        <div className={`w-full flex flex-col ${isHovered ? 'bg-blue-50 ' : ''}`}>
                            {el.packages?.map((pack, index) =>
                                <InputCell key={index} packageItem={pack} shippingPartner={partner} index={index} />
                            )}
                        </div>
                    </div>
                )}
            </div>
        </div>
    )
})