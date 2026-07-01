import { CustomerJobModel, CustomerModel } from "core-model";
import { CustomerAPI } from "core-server";
import { observer } from "mobx-react";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { IconBase } from "web-components";
import { ItemJobContact } from "../../components/customers/detail-customer/popup-detail/item-job-contact";
import { AddCompanyCustomer } from "./add-company-customer";
interface IProps {
    customer?: CustomerModel;
}

export const CompanyCustomer = observer(({ customer }: IProps) => {
    const [t, i18n, ready] = useTranslation('contact', { keyPrefix: 'detail_contact' });
    let [data, setData] = useState<CustomerJobModel[]>([]);
    const [isAddOrEdit, setIsAddOrEdit] = useState<boolean>(false);
    let getData = async () => {
        let res = await CustomerAPI.listJob(customer?.id!);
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
            <ItemJobContact
                item={item}
                key={index}
                customer={customer}
                dataLength={data.length}
                refresh={getData} />
        )}
        {(isAddOrEdit || data.length === 0) &&
            <AddCompanyCustomer
                dataLength={data.length}
                customer={customer}
                onRefresh={getData}
                close={() => setIsAddOrEdit(false)}
            />
        }
        {!isAddOrEdit &&
            <button onClick={() => setIsAddOrEdit(true)}
                style={{ width: "fit-content" }}
                className="flex flex-row items-center justify-start text-blue-400 space-x-1 px-3 py-1 group">
                <IconBase icon="add-outline" size={16} color={Colors.blue[400]} />
                <span className="hover:underline">{t("add")}</span>
            </button>
        }
    </div>
})
