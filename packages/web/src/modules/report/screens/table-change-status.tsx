import { Spin } from "antd";
import { TableTransitionStateProvider, useTableTransitionStateContext } from "core-modules";
import { observer } from "mobx-react";
import { ItemProduct } from "../components/table-change-status/item-product";
import { FilterTableChangeStatusContainer } from "../containers/table-change-status/filter-table-change-status";
import { HeaderTableChangeStatus } from "../containers/table-change-status/header";

export const TableChangeStatusScreen = observer(() => {

    return <TableTransitionStateProvider>
        <ListTableTransitionState />
    </TableTransitionStateProvider>
})

export const ListTableTransitionState = observer(() => {
    const { data } = useTableTransitionStateContext()
    console.log(data.isLoading)
    return (
        <div className="w-full h-full flex flex-col relative">
            <HeaderTableChangeStatus />
            <FilterTableChangeStatusContainer />
            <ItemProduct />
            {data.isLoading &&
                <div className="absolute z-10 bg-[rgba(0,0,0,0.1)] top-0 bottom-0 left-0 right-0 flex justify-center items-center">
                    <Spin size="large" />
                </div>
            }
        </div>
    )

})