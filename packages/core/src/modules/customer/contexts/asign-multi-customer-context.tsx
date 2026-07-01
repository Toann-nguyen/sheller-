import { observer } from "mobx-react";
import React, { useContext, useState } from "react";
import { ASSIGN_ACTION, CreateAssignCustomerModel, CustomerAPI, UserSelectedInCustomer } from "../../../based/servers";
import { IUser, ResponseUseCase } from "../../../models";

export type AssignCustomerContextType = {
    data?: CreateAssignCustomerModel;
    setAssignCustomer: (value: CreateAssignCustomerModel) => void;
    onSubmitAssignBatch: () => Promise<ResponseUseCase<any>>;
    onTrialAssignBatch: () => Promise<any>;
    donChangeListSalesSelected?: (list: IUser[]) => void;
}
export const AssignCustomersContext = React.createContext<AssignCustomerContextType>({
    data: undefined,
    setAssignCustomer: (value: CreateAssignCustomerModel) => { throw "" },
    onSubmitAssignBatch: () => new Promise(() => { }),
    onTrialAssignBatch: () => new Promise(() => { }),
    donChangeListSalesSelected: (list: IUser[]) => { throw Error("Function is not implement!") },
});
export function useAssignCustomersContext(): AssignCustomerContextType {
    return useContext(AssignCustomersContext)
}

interface IProps {
    children: React.ReactNode;

}

export const AssignCustomerProvider = observer(({ children }: IProps) => {
    const zoomUsValue = useProviderAssignCustomerContext()
    return <AssignCustomersContext.Provider value={zoomUsValue}>{children}</AssignCustomersContext.Provider>
})

function useProviderAssignCustomerContext(): AssignCustomerContextType {
    const [data, setAssignCustomer] = useState<CreateAssignCustomerModel>(new CreateAssignCustomerModel())

    const initData = () => {
        data!.method = 'equally';
        data!.showResult = ASSIGN_ACTION.NOTHING;
    }

    React.useEffect(() => {
        initData()
    }, [])

    const donChangeListSalesSelected = (list: IUser[]) => {
        data!.sales = list.map((item) => {
            return Object.assign(new UserSelectedInCustomer(), item);
        });
        if (data!.showResult === ASSIGN_ACTION.TRIAL) {
            data!.showResult = ASSIGN_ACTION.TRIAL_AGAIN;
        }
    }

    const addContactSpecial = () => {
        // Tính tổng số contact hiện có và số lượng contact đã assign cho các sale
        let totalContact = data.customers!.length;

        // Sắp xếp sales theo số lượng count_contact_assign từ nhỏ đến lớn
        data.sales = data.sales!.sort((a, b) => (a.count_contact_assign || 0) - (b.count_contact_assign || 0));

        // Tính giá trị trung bình (medium) cần phân bổ
        let medium = Math.ceil(totalContact / data.sales!.length);
        let theMappingArray: UserSelectedInCustomer[] = [];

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

            let ratio = Math.floor(data.customers!.length / data.sales!.length);
            let customerBiThua = data.customers!.length % data.sales!.length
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
            addSoCustomer(ratio, customerBiThua);
            data!.showResult = ASSIGN_ACTION.TRIAL;
        }
        if (data?.method == "handle") {
            let total = data.sales?.map(x => Number(x?.qty_total || 0)).reduce((partialSum, a) => partialSum + a, 0);
            if (total! > data.customers?.length!) {
                res.message = "error_total_contact_for_sale";
                return res;
            }
            addSoCustomerHandle();
            data!.showResult = ASSIGN_ACTION.TRIAL;
        }
        if (data?.method == "special") {
            let totalContact = data.sales?.length;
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

    const addSoCustomer = (ratio: number, customerBiThua: number) => {
        let customerTemp = customerBiThua;

        data.sales?.forEach((item, index) => {
            item.qty_assign = Number(ratio);
        })

        data.sales?.forEach((item, index) => {
            if (customerTemp > 0) {
                let totalTemp = data.maximum! - item.qty_assign!;
                if (totalTemp < customerTemp) {
                    item.qty_assign = item.qty_assign! + Number(totalTemp);
                } else {
                    item.qty_assign = item.qty_assign! + customerTemp;
                }
                customerTemp = customerTemp - totalTemp;
            }
        })
        return;
    }

    const addSoCustomerHandle = () => {
        data.sales?.forEach((item, index) => {
            item.qty_assign = item.qty_total;
        })
        return;
    }

    const onSubmitAssignBatch = async (): Promise<ResponseUseCase<any>> => {
        let res: ResponseUseCase<any> = {
            status: false,
            data: undefined,
            message: "assign_batch_failed",
        }

        let arrCustomersIds: number[] = data.customers?.map(x => x.id!) || [];

        let param = {
            data: data.sales?.map((item) => {
                return {
                    employee_id: item.id,
                    customer_ids: arrCustomersIds.splice(0, item.qty_assign)
                }
            })
        }

        const resApi = await CustomerAPI.assignBatchCustomer(param);
        if (resApi.Status) {
            res.status = true;
            res.message = "assign_batch_success";
            return res;
        }
        return res;
    }

    return {
        data: data,
        setAssignCustomer: setAssignCustomer,
        onSubmitAssignBatch: onSubmitAssignBatch,
        onTrialAssignBatch: onTrialAssignBatch,
        donChangeListSalesSelected: donChangeListSalesSelected,
    }
}