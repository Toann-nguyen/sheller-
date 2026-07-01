import { ApprovePackingReqWarehouseModel } from "core-model";
import { observer } from "mobx-react";
import moment from "moment";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { IconBase } from "web-components";
interface IProps {
    item: ApprovePackingReqWarehouseModel
}

export const ItemMultiRefuse = observer(({ item }: IProps) => {
    const [t] = useTranslation("approve-packing-req");
    return <div className="w-full flex flex-row justify-between px-4 py-2.5 border-b">
        <div className="w-full flex flex-col space-y-1">
            <span className="font-medium text-lmd ">{item.code} <span className="font-medium text-lxs">({t("new_product")})</span></span>
            <div className="flex flex-row space-x-1 items-center text-lxs">
                <IconBase icon="clock-outline" size={12} />
                <span>{t('person_by')}: {item.request_by.fullname} </span>
            </div>
            <div className="flex flex-row space-x-1 items-center text-lxs">
                <IconBase icon="profile-outline" size={12} />
                <span>{t('packing_at')}:{moment(item.packing_due_date).format('DD/MM/YYYY')} </span>
            </div>
        </div>
        <div className="flex flex-row space-x-4 items-center justify-center">
            <IconBase icon="delete-outline" size={"14px"} color={Colors.gray[300]} />
        </div>
    </div>


})