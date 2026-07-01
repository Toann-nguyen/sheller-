import { ContactRelationModel, CustomerModel } from "core-model";
import { CustomerAPI } from "core-server";
import { observer } from "mobx-react";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { IconBase } from "web-components";
import { ItemRelationContact } from "../../components/customers/detail-customer/popup-detail/item-relation-contact";
import { AddRelationshipCustomer } from "./add-relationship-customer";
interface IProps {
    customer?: CustomerModel;
}

export const RelationshipCustomer = observer(({ customer }: IProps) => {
    const [t, i18n, ready] = useTranslation('contact', { keyPrefix: 'detail_contact' });
    let [data, setData] = useState<ContactRelationModel[]>([]);
    const [isAddOrEdit, setIsAddOrEdit] = useState<boolean>(false);
    let getData = async () => {
        let res = await CustomerAPI.listRelationship(customer?.id!);
        if (res.Status) {
            setData(res.Data.data);
            if (res.Data.data.length === 0) {
                setIsAddOrEdit(true);
            }
        }
    }

    useEffect(() => {
        getData();
    }, [customer?.id])
    return <div className="flex flex-col">
        {data.map((item, index) =>
            <ItemRelationContact item={item} key={index} customer={customer}
                refresh={getData}
            />
        )}
        {!isAddOrEdit &&
            <button onClick={() => setIsAddOrEdit(true)}
                style={{ width: "fit-content" }}
                className="flex flex-row items-center text-blue-400 space-x-1 px-3 py-1 group">
                <IconBase icon="add-outline" size={16} color={Colors.blue[400]} />
                <span className="hover:underline">{t("add")}</span>
            </button>
        }
        {(isAddOrEdit || data.length == 0) &&
            <AddRelationshipCustomer customer={customer} onRefresh={getData}
                close={() => setIsAddOrEdit(false)}
                isShowClose={data.length > 0}
            />
        }
    </div >
})