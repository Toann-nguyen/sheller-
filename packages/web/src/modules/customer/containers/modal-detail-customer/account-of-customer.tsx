import { AccountBankingContactModel, CustomerModel } from "core-model";
import { BankAccountAPI } from "core-server";
import { observer } from "mobx-react";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { IconBase } from "web-components";
import { ItemContactBankAccount } from "../../components/customers/detail-customer/popup-detail/item-contact-bank-account";
import { AddAccountBankingCustomer } from "./add-account-customer";
interface IProps {
    customer?: CustomerModel;
}

export const AccountOfCustomer = observer(({ customer }: IProps) => {
    const [t, i18n, ready] = useTranslation('contact', { keyPrefix: 'detail_contact' });
    let [data, setData] = useState<AccountBankingContactModel[]>([]);
    const [isAddOrEdit, setIsAddOrEdit] = useState<boolean>(false);
    let getData = async () => {
        let param = {
            object_id: customer?.id,
            object_type: 3 // customer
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
            <ItemContactBankAccount item={item} key={index} customer={customer}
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
            <AddAccountBankingCustomer customer={customer} onRefresh={getData}
                close={() => setIsAddOrEdit(false)}
                isShowClose={data.length > 0}
            />
        }
    </div >
})