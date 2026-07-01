import { ContactRelationModel, TYPE_CONTACT_SELECT } from "core-model";
import { useContactDetailContext } from "core-modules";
import { ContactAPI, CustomerAPI } from "core-server";
import { observer } from "mobx-react";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { IconBase } from "web-components";
import { ItemRelationContact } from "../../components/detail-contact/popup-detail/item-relation-contact";
import { AddRelationshipContact } from "./add-relationship-contact";
interface IProps {
    onSelected?: (value: any, type?: TYPE_CONTACT_SELECT) => void;
}

export const RelationshipContact = observer(({ onSelected }: IProps) => {
    const [t, i18n, ready] = useTranslation('contact', { keyPrefix: 'detail_contact' });
    let [data, setData] = useState<ContactRelationModel[]>([]);
    const [isAddOrEdit, setIsAddOrEdit] = useState<boolean>(false);
    const { detail, type } = useContactDetailContext();
    let getData = async () => {
        let res;
        if (type === "CONTACT") {
            res = await ContactAPI.listRelationship(detail?.id!);
        } else {
            res = await CustomerAPI.listRelationship(detail?.id!);
        }

        if (res.Status) {
            setData(res.Data.data);
            if (res.Data.data.length === 0) {
                setIsAddOrEdit(true);
            }
        }
    }

    useEffect(() => {
        getData();
    }, [detail?.id])
    return <div className="flex flex-col">
        {data.map((item, index) =>
            <ItemRelationContact
                item={item}
                key={index}
                refresh={getData}
                onSelected={onSelected}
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
            <AddRelationshipContact onRefresh={getData}
                close={() => setIsAddOrEdit(false)}
                isShowClose={data.length > 0}
            />
        }
    </div >
})