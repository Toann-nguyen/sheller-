import { Spin } from "antd";
import { ListHistoryAssignCustomerProvider } from "core-modules";
import { observer } from "mobx-react";
import moment from "moment";
import { useEffect, useMemo } from "react";
import { useTranslation } from "react-i18next";
interface IProps {
    id: number;
    assign_at: string
}
export const DropdownHistoryAssignCustomer = observer(({ id, assign_at }: IProps) => {
    const [t] = useTranslation("common")
    const [tC] = useTranslation("contact")
    let provider = useMemo(() => {
        let p = new ListHistoryAssignCustomerProvider(id!);
        return p;
    }, [])

    useEffect(() => {
        provider.refreshData();
    }, [assign_at])

    return <div className="w-60 h-40 bg-white border border-gray-50 shadow-lg flex flex-col overflow-y-auto">
        {!provider.isFetchData && provider.data.map((item, index) =>
            <div className="mx-3 py-3 flex flex-col border-b border-gray-100" key={index}>
                <span className="text-lmd font-medium text-gray-700">{tC("assign_at")} {provider.data.length - index}: {item.care_by_name}</span>
                <span className="text-sm text-gray-500">{moment(item.created_at).format("HH:mm DD/MM/YYYY")}</span>
            </div>
        )}
        {!provider.isFetchData && provider.data.length === 0 &&
            <div className="w-full h-full flex justify-center items-center">
                <span>{t('data_not_found')}</span>
            </div>
        }
        {provider.isFetchData &&
            <div className="w-full h-full flex justify-center items-center">
                <Spin />
            </div>
        }
    </div>
})