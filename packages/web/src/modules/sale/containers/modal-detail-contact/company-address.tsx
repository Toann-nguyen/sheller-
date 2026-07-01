import { ContactJobModel, TYPE_CONTACT_SELECT } from "core-model";
import { useContactDetailContext } from "core-modules";
import { ContactAPI, CustomerAPI } from "core-server";
import { observer } from "mobx-react";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { IconBase } from "web-components";
import { ItemJobContact } from "../../components/detail-contact/popup-detail/item-job-contact";
import { AddCompanyContact } from "./add-company-contact";
interface IProps {
    onSelected?: (value: any, type?: TYPE_CONTACT_SELECT) => void;
}

export const CompanyContact = observer(({ onSelected }: IProps) => {
    const [t, i18n, ready] = useTranslation('contact', { keyPrefix: 'detail_contact' });
    let [data, setData] = useState<ContactJobModel[]>([]);
    const { detail, type } = useContactDetailContext();
    const [isAddOrEdit, setIsAddOrEdit] = useState<boolean>(false);
    let getData = async () => {
        let res;
        if (type === "CONTACT")
            res = await ContactAPI.listJob(detail?.id!);
        else
            res = await CustomerAPI.listJob(detail?.id!);
        if (res.Status) {
            setData(res.Data.data);
            if (res.Data.data.length === 0) {
                setIsAddOrEdit(true);
            }
        }
    }

    useEffect(() => {
        if (detail?.id) {
            getData();
        }
    }, [detail?.id])

    return <div className="flex flex-col">
        {data.map((item, index) =>
            <ItemJobContact
                item={item}
                key={index}
                dataLength={data.length}
                refresh={getData}
                onSelected={onSelected}
            />
        )}
        {(isAddOrEdit || data.length === 0) &&
            <AddCompanyContact
                dataLength={data.length}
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
