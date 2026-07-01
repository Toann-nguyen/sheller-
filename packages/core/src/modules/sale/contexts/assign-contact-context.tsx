import { observer } from "mobx-react";
import React, { useContext, useState } from "react";
import { ASSIGN_ACTION, ContactAPI, CreateAssignModel, UserSelect } from "../../../based/servers";
import { IUser, ResponseUseCase } from "../../../models";

export type AssignContactContextType = {
    data?: CreateAssignModel;
    setAssignContact: (value: CreateAssignModel) => void;
    onSubmitAssignBatch: () => Promise<ResponseUseCase<any>>;
    onTrialAssignBatch: () => Promise<any>;
    onChangeListSalesSelected?: (list: IUser[]) => void;
}
export const AssignContactsContext = React.createContext<AssignContactContextType>({
    data: undefined,
    setAssignContact: (value: CreateAssignModel) => { throw "" },
    onSubmitAssignBatch: () => new Promise(() => { }),
    onTrialAssignBatch: () => new Promise(() => { }),
    onChangeListSalesSelected: (list: IUser[]) => { throw Error("Function is not implement!") },
});
export function useAssignContactsContext(): AssignContactContextType {
    return useContext(AssignContactsContext)
}

interface IProps {
    children: React.ReactNode;

}

export const AssignContactProvider = observer(({ children }: IProps) => {
    const zoomUsValue = useProviderAssignContactContext()
    return <AssignContactsContext.Provider value={zoomUsValue}>{children}</AssignContactsContext.Provider>
})

function useProviderAssignContactContext(): AssignContactContextType {
    const [data, setAssignContact] = useState<CreateAssignModel>(new CreateAssignModel())

    const initData = () => {
        data!.method = 'equally';
        data!.showResult = ASSIGN_ACTION.NOTHING;
    }

    React.useEffect(() => {
        initData()
    }, [])

    const onChangeListSalesSelected = (list: IUser[]) => {
        data!.sales = list.map((item) => {
            return Object.assign(new UserSelect(), item);
        });
        if (data!.showResult === ASSIGN_ACTION.TRIAL) {
            data!.showResult = ASSIGN_ACTION.TRIAL_AGAIN;
        }
    }
    const addContactSpecial = () => {
        // Tính tổng số contact hiện có và số lượng contact đã assign cho các sale
        let totalContact = data.contacts!.length;

        // Sắp xếp sales theo số lượng count_contact_assign từ nhỏ đến lớn
        data.sales = data.sales!.sort((a, b) => (a.count_contact_assign || 0) - (b.count_contact_assign || 0));

        // Tính giá trị trung bình (medium) cần phân bổ
        let medium = Math.ceil(totalContact / data.sales!.length);
        let theMappingArray: UserSelect[] = [];

        // Phân bổ contact cho từng sale theo thứ tự tăng dần số contact đã assign
        for (let i = 0; i < data.sales!.length; i++) {
            if (totalContact <= 0) {
                break;
            }

            let sale = data.sales![i];
            let currentAssigned = sale.count_contact_assign || 0;
            let contactToAssign = medium - currentAssigned;

            if (contactToAssign > 0) {
                // Nếu sale cần thêm contact để đạt đến mức trung bình
                let assignAmount = Math.min(contactToAssign, totalContact);
                sale.qty_assign! += assignAmount;
                totalContact -= assignAmount;
                theMappingArray.push(sale);
            } else {
                // Nếu sale đã đủ contact, thêm vào danh sách phân bổ nhưng không gán thêm
                theMappingArray.push(sale);
            }
        }

        // Nếu còn dư contact sau khi đã phân bổ đều theo mức trung bình, phân bổ nốt cho các sale từ trước đến sau
        while (totalContact > 0) {
            for (let i = 0; i < theMappingArray.length && totalContact > 0; i++) {
                let sale = theMappingArray[i];
                sale.qty_assign! += 1;
                totalContact -= 1;
            }
        }

        // Cập nhật lại mảng sales với số lượng contact mới đã phân bổ
        data.sales = theMappingArray.filter(x => x.qty_assign! > 0);
    };

    const onTrialAssignBatch = async (): Promise<any> => {
        let res = {
            status: false,
            data: undefined,
            message: "",
        }
        if (data.sales?.length == 0) {
            res.message = "error_enter_assign_sale";
            return res;
        }
        if (data?.method == "equally") {
            if (!data?.minimum) {
                res.message = "error_enter_minimum";
                data!.errMinimum = true;
                return res;
            }
            if (!data?.maximum) {
                res.message = "error_enter_maximum";
                data!.errMaximum = true;
                return res;
            }
            if (data?.minimum > data?.maximum) {
                data!.errMaximum = true;
                res.message = "error_enter_balance_maximum";
                return res;
            }

            let ratio = Math.floor(data.contacts!.length / data.sales!.length);
            let contactBiThua = data.contacts!.length % data.sales!.length
            if (ratio < data.minimum!) {
                data!.errMinimum = true;
                res.message = "error_ratio_minimum_sale";
                return res;
            }
            if (ratio > data.maximum!) {
                ratio = data.maximum!;
            }
            data!.errMinimum = false;
            data!.errMaximum = false;
            addSoContact(ratio, contactBiThua);
            data!.showResult = ASSIGN_ACTION.TRIAL;
        }
        if (data?.method == "handle") {
            let total = data.sales?.map(x => Number(x?.qty_total || 0)).reduce((partialSum, a) => partialSum + a, 0);
            if (total! > data.contacts?.length!) {
                res.message = "error_total_contact_for_sale";
                return res;
            }
            addSoContactHandle();
            data!.showResult = ASSIGN_ACTION.TRIAL;
        }
        if (data?.method == "special") {
            let totalContact = data.contacts?.length;
            let totalSale = data.sales?.length;
            if (!!totalSale == false) {
                console.log(totalContact, totalSale, "error_ratio_minimum_sale1")

                res.message = "error_ratio_minimum_sale";
                return res;
            }
            if (totalSale! == 1) {
                console.log(totalContact, totalSale, "error_ratio_minimum_sale2")

                data.sales?.map(el => {
                    el.qty_assign = totalContact
                    return el;
                })
            }
            if (totalSale! > 1) {
                console.log(totalContact, totalSale, "error_ratio_minimum_sale3")

                addContactSpecial();
            }
            data!.showResult = ASSIGN_ACTION.TRIAL;
        }
        res.status = true;
        return res;
    }

    const addSoContact = (ratio: number, contactBiThua: number) => {
        let contactTemp = contactBiThua;

        data.sales?.forEach((item, index) => {
            item.qty_assign = Number(ratio);
        })

        data.sales?.forEach((item, index) => {
            if (contactTemp > 0) {
                let totalTemp = data.maximum! - item.qty_assign!;
                if (totalTemp < contactTemp) {
                    item.qty_assign = item.qty_assign! + Number(totalTemp);
                } else {
                    item.qty_assign = item.qty_assign! + contactTemp;
                }
                contactTemp = contactTemp - totalTemp;
            }
        })
        return;
    }

    const addSoContactHandle = () => {
        data.sales?.forEach((item, index) => {
            item.qty_assign = item.qty_total;
        })
        return;
    }

    const onSubmitAssignBatch = async (): Promise<ResponseUseCase<any>> => {
        let res: ResponseUseCase<any> = {
            status: false,
            data: undefined,
            message: "",
        }

        let arrLeadIds: number[] = data.contacts?.map(x => x.id!) || [];

        let param = {
            data: data.sales?.map((item) => {
                return {
                    employee_id: item.id,
                    lead_ids: arrLeadIds.splice(0, item.qty_assign)
                }
            })
        }

        const resApi = await ContactAPI.assignBatchContact(param);
        if (resApi.Status) {
            res.status = true;
            res.message = resApi.Message;
            return res;
        }
        res.message = resApi.Message;
        return res;
    }

    return {
        data: data,
        setAssignContact: setAssignContact,
        onSubmitAssignBatch: onSubmitAssignBatch,
        onTrialAssignBatch: onTrialAssignBatch,
        onChangeListSalesSelected: onChangeListSalesSelected,
    }
}