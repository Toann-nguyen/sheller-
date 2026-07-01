import { AddressModel, TYPE_CONTACT_SELECT } from "core-model";
import { useContactDetailContext } from "core-modules";
import { ContactAPI, CustomerAPI } from "core-server";
import { observer } from "mobx-react";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { AddAddress } from "src/modules/sale/containers/modal-detail-contact/add-address-contact";
import { Colors } from "web-assets";
import { IconBase } from "web-components";
import { ItemAddressContact } from "./item-address";
interface IProps {
    onSelected?: (value: any, type?: TYPE_CONTACT_SELECT) => void;
}
export const ListAddressPopupDetail = observer(({ onSelected }: IProps) => {
    const [t, i18n, ready] = useTranslation('contact', { keyPrefix: 'detail_contact' });
    const [isAddingAddress, setAddingAddress] = useState<boolean>(false);
    let [data, setData] = useState<AddressModel[]>([]);
    const { detail, type } = useContactDetailContext();
    let getData = async () => {
        let res;
        if (type === "CONTACT") {
            res = await ContactAPI.listAddress({
                lead_id: detail?.id,
            });
        } else {
            res = await CustomerAPI.listAddress({
                customer_id: detail?.id,
            });
        }
        if (res.Status) {
            setData(res.Data.data);
            if (res.Data.data.length === 0) {
                setAddingAddress(true);
            }
        }
    }

    useEffect(() => {
        if (detail?.id) {
            getData();
        }
    }, [detail])

    return <div className="min-h-[100px] ">
        {data.map((item, index) =>
            <ItemAddressContact key={index} item={item} refresh={getData} onSelected={onSelected} />
        )}
        {!isAddingAddress && data.length === 0 &&
            <div className="w-full h-[100px] flex flex-row justify-center items-center space-x-1">
                <span className="text-gray-700 font-medium">{t('not_address')},</span>
                <button onClick={() => setAddingAddress(true)}>
                    <span className="text-blue-400">{t("add_new")}</span>
                </button>
            </div>
        }

        {!isAddingAddress &&
            <button onClick={() => setAddingAddress(true)}
                className="flex flex-row items-center justify-start text-blue-400 space-x-1 px-3 py-1 group">
                <IconBase icon="add-outline" size={16} color={Colors.blue[400]} />
                <span className="hover:underline">{t("add")}</span>
            </button>
        }

        {isAddingAddress &&
            <AddAddress close={() => setAddingAddress(false)}
                onRefresh={getData}
            />
        }
    </div >
})
