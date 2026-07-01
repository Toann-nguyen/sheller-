import { Spin } from 'antd';
import { useTemporaryExpenseBillContext } from 'core-modules';
import { observer } from 'mobx-react';
import { ItemTempExpenseBill } from 'src/modules/accountant/components/temp-expense-bill/item-temp-bill';
interface IProps {
}
export const ListTempExpenseBill = observer(({ }: IProps) => {
    const { data, indexPage, pageSize, setPageSize, total, onNext, onPrev, loadingList } = useTemporaryExpenseBillContext()

    return (
        <div className='flex flex-col w-full relative'>
            {data.map((el, index) => (
                <ItemTempExpenseBill item={el} key={index} index={index} />
            ))}
            {loadingList &&
                <div className="w-full h-full opacity-100 absolute left-0 right-0 bottom-0 top-0 z-[9999]
                  flex justify-center items-center flex-col"
                    style={{ backgroundColor: "rgba(255,255,255,0.5)" }}>
                    <Spin />
                </div>
            }
        </div>
    )
})