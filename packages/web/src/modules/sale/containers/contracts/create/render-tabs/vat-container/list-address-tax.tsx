import { mdiRadioboxBlank, mdiRadioboxMarked } from "@mdi/js";
import { Icon } from "@mdi/react";
import { TaxAddressModel } from "core-model";
import { useCreateContractssContext } from "core-modules";
import { observer } from "mobx-react";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { ButtonBase, IconBase } from "web-components";
interface IProps {
    close: () => void;
    onCreate: () => void;
    setUpdateItem: (item: TaxAddressModel) => void;
}

export const ListAddressTax = observer(({ setUpdateItem, close, onCreate }: IProps) => {
    const [t] = useTranslation('tax-address')
    const { tax_address, data } = useCreateContractssContext();
    const [selected, setSelected] = useState<TaxAddressModel>()

    const onSelect = () => {
        if (!selected) return;
        data!.export_vat_adress = selected;
        onClose()
    }
    const onClose = () => {
        if (data?.export_vat_adress) {
            setSelected(JSON.parse(JSON.stringify(data?.export_vat_adress)))
        }
        // } else {
        //     data!.export_vat = false;
        // }
        close()
    }

    useEffect(() => {
        if (data?.export_vat_adress)
            setSelected(JSON.parse(JSON.stringify(data?.export_vat_adress)))
    }, [])


    return <div>
        <div className="flex flex-row justify-between border-b p-4">
            <span className="text-lg font-medium">{t("shipping_address")}</span>
            <button onClick={close}>
                <IconBase icon="close-outline" size={"16px"} />
            </button>
        </div>
        <div className="min-h-[300px]">
            {!tax_address || tax_address.length == 0 &&
                <div className="flex flex-col justify-center items-center py-11">
                    <span>{t("data_not_found")}</span>
                    <button className="text-blue-400 space-x-1 items-center flex flex-row"
                        onClick={onCreate}
                    >
                        <IconBase icon="add-outline" color={"currentColor"} size={"16px"} />
                        <span>{t('add_new')!}</span>
                    </button>
                </div>
            }
            <div className="flex flex-col max-h-[500px] overflow-y-auto">
                {tax_address?.map((item, index) =>
                    <button key={index}
                        onClick={() => setSelected(item)}
                        className="flex flex-row w-full py-3 px-2 justify-between items-center group2 border-b">
                        <div className="flex flex-row items-start w-full">
                            <Icon path={selected?.id === item.id ? mdiRadioboxMarked : mdiRadioboxBlank}
                                size={"14px"}
                                color={selected?.id === item.id ? Colors.blue[700] : Colors.gray[400]}
                                style={{ marginRight: 8, marginTop: 6 }} />
                            <div className="flex flex-col w-2/3 items-start space-y-1">
                                <div className="flex flex-row space-x-2">
                                    <span className="text-lg font-medium text-gray-900">{item.business_name}</span>
                                    <span>|</span>
                                    <span>{item.tax_code}</span>
                                </div>
                                <span>{item.address}</span>
                                {item.is_default as any === 1 &&
                                    <div className="flex flex-row space-x-1 items-center text-blue-400">
                                        <IconBase icon="flag-outline" size={"12px"} color={"currentColor"} />
                                        <span className="text-xs">{t("default")}</span>
                                    </div>
                                }
                            </div>

                        </div>
                        <button
                            onClick={() => {
                                setUpdateItem(item)
                                onCreate()
                            }}
                            className="invisible group2-hover:visible mr-6 flex-none ">
                            <span className="text-blue-400">{t("update")}</span>
                        </button>
                    </button>
                )}
                {tax_address && tax_address.length > 0 &&
                    <button
                        onClick={onCreate}
                        className="text-blue-400 space-x-1 items-center flex flex-row p-3">
                        <IconBase icon="add-outline" color={"currentColor"} size={"16px"} />
                        <span>{t('add_new')!}</span>
                    </button>
                }
            </div>
        </div>
        <div className="flex flex-row items-center justify-between py-2 px-4 border-t">
            <div />
            <div className="flex flex-row space-x-3">
                <ButtonBase label={t("cancel")!} size="xs" onClick={onClose} />
                <ButtonBase label={t("submit")!} size="xs" template="ActionBlueOutline" iconLeft="done-outline"
                    onClick={onSelect}
                />
            </div>
        </div>
    </div>
})

