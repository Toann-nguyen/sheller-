import { mdiRadioboxBlank, mdiRadioboxMarked } from "@mdi/js";
import Icon from "@mdi/react";
import { TaxAddressModel } from "core-model";
import { useCretateOrderProductInPosContext } from "core-modules";
import { observer } from 'mobx-react';
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { ButtonBase, IconBase } from "web-components";
import { CreateTaxAddress } from "../address/add-new-tax-address";


export const OptionVat = observer(() => {
    const [t, i18n, ready] = useTranslation("order", { keyPrefix: 'create_order' });
    const { data, tax_address } = useCretateOrderProductInPosContext();
    const [tempTaxAddress, setTempTaxAddress] = useState<TaxAddressModel | undefined>()
    const [showAddressLayout, setShowAddressLayout] = useState<boolean>(false)

    const onCancel = () => {
        data!.active_select_vat = false
        if (!data?.tax_address) {
            data!.export_vat = false
        }
    }

    const onConfirmSelect = () => {
        data!.tax_address = tempTaxAddress
        data!.active_select_vat = false
    }

    useEffect(() => {
        setTempTaxAddress(data?.tax_address)
    }, [data?.tax_address])

    return (
        <div className=" border border-gray-100">
            <div className="w-full flex flex-col gap-2">
                <div className="flex flex-col w-full items-start max-h-[200px] overflow-y-auto gap-2">
                    {tax_address?.map((item, index) =>
                        <button key={index}
                            onClick={() => setTempTaxAddress(item)}
                            className="flex flex-row w-full py-3 px-2 justify-between items-center group2 border-b">
                            <div className="flex flex-row items-start w-full">
                                <Icon path={tempTaxAddress?.id === item.id ? mdiRadioboxMarked : mdiRadioboxBlank}
                                    size={"16px"}
                                    color={tempTaxAddress?.id === item.id ? Colors.blue[600] : Colors.gray[400]}
                                    style={{ marginRight: 8, marginTop: 6 }} />
                                <div className="flex flex-col w-2/3 items-start space-y-1">
                                    <div className="flex flex-row space-x-2 items-center text-lg font-medium text-gray-900">
                                        <span className="">{item.business_name}</span>
                                        <span>-</span>
                                        <span>{item.tax_code}</span>
                                    </div>
                                    <span>{item.address}, {item.ward}, {item.district}, {item.province}</span>
                                    {item.is_default as any === 1 &&
                                        <div className="flex flex-row space-x-1 items-center text-blue-600">
                                            <IconBase icon="flag-outline" size={"12px"} color={"currentColor"} />
                                            <span className="text-xs">{t("default_address")}</span>
                                        </div>
                                    }
                                </div>
                            </div>
                        </button>
                    )}
                </div>
                {showAddressLayout && <CreateTaxAddress
                    close={setShowAddressLayout}
                />}
                {!showAddressLayout &&
                    <button
                        onClick={() => {
                            setShowAddressLayout(true)
                        }}
                        className="text-blue-400 p-2 gap-1 items-center flex flex-row ">
                        <IconBase icon="add-outline" color={"currentColor"} size={"12px"} />
                        <span>{t('add_new_tax_address')!}</span>
                    </button>
                }
            </div>
            <div className="w-full justify-end flex flex-row border-t border-gray-100 p-2.5">
                <ButtonBase
                    template="ActionBase"
                    size="small"
                    onClick={() => {
                        onCancel()
                    }}
                    label={t("close") || ""}
                />
                <ButtonBase
                    size="small"
                    template="ActionBlue"
                    onClick={() => {
                        onConfirmSelect()
                    }}
                    label={t("confirm") || ""}
                />
            </div>
        </div>
    )
})
