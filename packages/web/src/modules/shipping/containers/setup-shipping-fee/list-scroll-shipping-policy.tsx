import { Spin } from "antd";
import { SetupShippingFeeContextType } from "core-modules";
import { observer } from "mobx-react";
import { useContext } from "react";
import { useTranslation } from "react-i18next";
import { ButtonIcon, CheckBox, IconBase } from "web-components";
import { ItemShippingFeeByRegion } from "../../components/setup-shipping-fee/item-shipping-policy";
interface Iprops {
    context: any
}

export const ListScrollShippingPolicy = observer(({ context }: Iprops) => {
    const [t, i18n, ready] = useTranslation("shipping", { keyPrefix: "setup_shipping_fee" });
    const { indexPage, pageSize, loading, onRefresh, filter, total, onNext, onPrev, data, dataSelect, setDataSelect, onDelete } = useContext(
        context
    ) as SetupShippingFeeContextType
    let pageSizeTemp = pageSize * indexPage;
    if (pageSize * indexPage >= total) {
        pageSizeTemp = total;
    }
    let showIndexTemp = 1;
    if (indexPage > 1) {
        showIndexTemp = indexPage * pageSize - pageSize;
    }

    return (
        <div className="w-full h-full flex flex-col">
            <div className='ư-full h-[44px] flex-none px-3 flex justify-between items-center bg-gray-50 border-b border-gray-100'>
                <div className='flex flex-row space-x-2 items-center'>
                    <CheckBox />
                    <button className="px-1"><IconBase icon="arrowdown" size={20} /></button>
                    <button className="px-1">  <IconBase icon="refresh-outline" size={20} /></button>
                </div>
                <div className='flex flex-row items-center'>
                    <span className='text-xs mr-2 text-gray-800'>
                        {showIndexTemp}-{pageSizeTemp} {t('of')} {total} {t("policy_shipping")}
                    </span>
                    <ButtonIcon icon='arrowleft' onClick={onPrev} size='xs' className='bg-gray-50'
                        disabled={indexPage === 1}
                    />
                    <ButtonIcon icon='arrowright' onClick={onNext} size='xs' className='bg-gray-50'
                        disabled={pageSize * indexPage >= total}
                    />
                </div>
            </div>
            <div className="w-full h-full">
                {!loading && data.map((item, index) =>
                    <ItemShippingFeeByRegion key={index} item={item} context={context} />
                )}

                {!loading && data.length === 0 &&
                    <div className='w-full h-full flex flex-col justify-center items-center'>
                        <img src='/images/app/not-found.jpg' className='w-40 h-40' />
                        <span className='text-gray-300'>{t("data_not_found")}</span>
                    </div>
                }
                {loading &&
                    <div className="min-w-[440px] w-full h-full flex flex-col items-center justify-center"
                        style={{ backgroundColor: "rgba(255,255,255,0.5)" }}>
                        <Spin />
                        <span>Loading...</span>
                    </div>
                }
            </div>
        </div>
    )
})