import { AccountBankingContactModel } from "core-model";
import { useContactDetailContext } from "core-modules";
import { BankAccountAPI } from "core-server";
import { observer } from "mobx-react";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { IconBase } from "web-components";
import { OBJECT_TYPE_BANK_ACCOUNT } from "../../../../../../core/src/models/bank-account-model";
import { ItemContactBankAccount } from "../../components/detail-contact/popup-detail/item-contact-bank-account";
import { AddAccountBankingContact } from "./add-account-contact";
interface IProps {
}

export const AccountOfContact = observer(({ }: IProps) => {
    const [t, i18n, ready] = useTranslation('contact', { keyPrefix: 'detail_contact' });
    let [data, setData] = useState<AccountBankingContactModel[]>([]);
    const [isAddOrEdit, setIsAddOrEdit] = useState<boolean>(false);
    const { detail, type } = useContactDetailContext();
    let getData = async () => {
        let param = {
            object_id: detail?.id,
            object_type: type === "CONTACT" ? OBJECT_TYPE_BANK_ACCOUNT.LEAD : OBJECT_TYPE_BANK_ACCOUNT.CUSTOMER,// contact
        }
        let res = await BankAccountAPI.listBankAccount(param);
        if (res.Status) {
            setData(res.Data.data);
            if (res.Data.data.length === 0) {
                setIsAddOrEdit(true);
            }
        }
    }

    useEffect(() => {
        getData();
    }, [])
    return <div className="flex flex-col">
        {data.map((item, index) =>
            <ItemContactBankAccount item={item} key={index}
                refresh={getData}
            />
        )}
        {!isAddOrEdit &&
            <button onClick={() => setIsAddOrEdit(true)}
                className="flex flex-row items-center text-blue-400 space-x-1 px-3 py-1 group">
                <IconBase icon="add-outline" size={16} color={Colors.blue[400]} />
                <span className="hover:underline">{t("add")}</span>
            </button>
        }
        {(isAddOrEdit || data.length == 0) &&
            <AddAccountBankingContact onRefresh={getData}
                close={() => setIsAddOrEdit(false)}
                isShowClose={data.length > 0}
            />
        }
    </div >
})