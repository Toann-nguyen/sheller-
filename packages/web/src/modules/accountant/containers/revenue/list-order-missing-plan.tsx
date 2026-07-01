import { Spin } from 'antd';
import { useOrderWithColectionPlanContext } from 'core-modules';
import { observer } from 'mobx-react';
import { useTranslation } from 'react-i18next';
import { ItemOrderMissingColectionPlan } from '../../components/income-planning/item-order-missing-collection-plan';
interface IProps {
}
export const ListOrderMissingPlan = observer(({ }: IProps) => {
    const { data, indexPage, pageSize, setPageSize, total, onNext, onPrev, loading } = useOrderWithColectionPlanContext()
    const [t] = useTranslation("accountant", { keyPrefix: "list" });
    return (
        <div className='flex flex-col w-full relative'>
            {data.length > 0 && data.map((el, index) => (
                <ItemOrderMissingColectionPlan item={el} key={index} index={index} />
            ))}
            {data.length == 0 &&
                <div className='flex flex-col items-center justify-center w-full p-4  bg-platinum-50 text-lmd'>
                    {t("emty_order")}
                </div>
            }
            {loading &&
                <div className="w-full h-full opacity-100 absolute left-0 right-0 bottom-0 top-0 z-[9999]
                  flex justify-center items-center flex-col"
                    style={{ backgroundColor: "rgba(255,255,255,0.5)" }}>
                    <Spin />
                </div>
            }
        </div>
    )
})