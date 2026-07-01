import { mdiRadioboxBlank, mdiRadioboxMarked } from "@mdi/js";
import { Icon } from "@mdi/react";
import { AddressModel } from "core-model";
import { useDetailOrderContext } from "core-modules";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { ButtonBase, IconBase, Toast } from "web-components";
interface IProps {
    close: () => void;
    onCreate: () => void;
    setUpdateItem: (item: AddressModel) => void;
}

export const ListAddress = observer(({ close, onCreate, setUpdateItem }: IProps) => {
    const [t] = useTranslation('address')
    const { data, onUpdateShippingAddress } = useDetailOrderContext();

    const onSelect = async () => {
        if (!data?.selected_address_shipping) return;
        data!.order!.shipping_address = data.selected_address_shipping;
        let res = await onUpdateShippingAddress();
        if (res.Status) {
            onClose();
            Toast(res.Message, "success");
        } else {
            Toast(res.Message, "error")
        }
        onClose()
    }

    const onClose = () => {
        if (data?.order!.shipping_address) {
            data!.order!.shipping_address = (JSON.parse(JSON.stringify(data?.order.shipping_address)))
        }
        close()
    }


    return <div>
        <div className="flex flex-row justify-between border-b p-4">
            <span className="text-lg font-medium">{t("shipping_address")}</span>
            <button onClick={close}>
                <IconBase icon="close-outline" size={"16px"} />
            </button>
        </div>
        <div className="min-h-[300px]">
            {!data!.shipping_address || data!.shipping_address.length == 0 &&
                <div className="flex flex-col justify-center items-center py-11">
                    <span>{t("data_not_found")}</span>
                    <button onClick={onCreate}
                        className="text-blue-400 space-x-1 items-center flex flex-row">
                        <IconBase icon="add-outline" color={"currentColor"} size={"16px"} />
                        <span>{t('add_new')!}</span>
                    </button>
                </div>
            }
            <div className="flex flex-col max-h-[500px] overflow-y-auto">
                {data!.shipping_address?.map((item, index) =>
                    <button key={index}
                        onClick={() => data!.selected_address_shipping = (item)}
                        className="flex flex-row w-full py-3 px-2 justify-between items-center group2 border-b">
                        <div className="flex flex-row items-start w-full">
                            <Icon path={data!.selected_address_shipping?.id === item.id ? mdiRadioboxMarked : mdiRadioboxBlank}
                                size={"14px"}
                                color={data!.selected_address_shipping?.id === item.id ? Colors.blue[700] : Colors.gray[400]}
                                style={{ marginRight: 8, marginTop: 6 }} />
                            <div className="flex flex-col w-2/3 items-start space-y-1">
                                <div className="flex flex-row space-x-2">
                                    <span className="text-lg font-medium text-gray-900">{item.name}</span>
                                    <span>|</span>
                                    <span>{item.phone_number}</span>
                                </div>
                                <span>{item.address}, {item.ward}, {item.district}, {item.province}</span>
                                {item.is_default as any === 1 &&
                                    <div className="flex flex-row space-x-1 items-center text-blue-400">
                                        <IconBase icon="flag-outline" size={"12px"} color={"currentColor"} />
                                        <span className="text-xs">{t("default")}</span>
                                    </div>
                                }
                            </div>
                        </div>
                        <button onClick={() => {
                            setUpdateItem(item)
                            onCreate()
                        }}
                            className="invisible group2-hover:visible mr-6 flex-none ">
                            <span className="text-blue-400">{t("update")}</span>
                        </button>
                    </button>
                )}
                {data!.shipping_address && data!.shipping_address.length > 0 &&
                    <button className="text-blue-400 space-x-1 items-center flex flex-row p-3"
                        onClick={onCreate}
                    >
                        <IconBase icon="add-outline" color={"currentColor"} size={"16px"} />
                        <span>{t('add_new')!}</span>
                    </button>
                }
            </div>
        </div>
        <div className="flex flex-row items-center justify-between py-2 px-4 border-t">
            <div />
            <div className="flex flex-row space-x-3">
                <ButtonBase label={t("cancel")!} size="xs" onClick={close} />
                <ButtonBase label={t("submit")!} size="xs" template="ActionBlueOutline" iconLeft="done-outline"
                    onClick={onSelect}
                />
            </div>
        </div>
    </div>
})

