import classNames from "classnames";
import { ShippingPartnerContext, ShippingPartnerContextType } from "core-modules";
import { debounce } from "debounce";
import { observer } from "mobx-react";
import { useContext } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from 'web-assets';
import { IconBase } from "web-components";

export const FilterToolBar = observer(() => {
    const [t, i18n, ready] = useTranslation("shipping", { keyPrefix: "_shipping_partner" });
    const { filter, onRefresh } = useContext(ShippingPartnerContext) as ShippingPartnerContextType;

    return (
        <div className='flex flex-col w-full flex-none px-4 py-2.5 space-y-2'>
            <div className={
                'border border-gray-100 h-9 flex group-focus-within:border-blue-600 items-center rounded '
            }
            >
                <IconBase icon='search-outline' size={'16px'} />
                <input
                    className='w-full text-md ml-2 bg-transparent outline-none border-0'
                    placeholder={'Tìm kiếm'}
                    onChange={debounce((value) => {
                        if (value.target.value.length > 2) {
                            filter.query = value.target.value;
                            onRefresh()
                        }
                        if (!value.target.value) {
                            filter.query = undefined
                            onRefresh()
                        }
                    }, 1000)}
                />
            </div>
            <div className='flex flex-row items-center mb-2 space-x-1'>
                <div>
                    <IconBase icon='diamond-outline' size={12} color={Colors.gray[500]} />
                    <span className='text-lmd text-gray-500 ml-0.5 mr-3'>{t('status')}:</span>
                </div>
                <button
                    className={classNames(
                        'flex items-center justify-center py-1 px-2.5 rounded-full mr-1.5',
                        { 'bg-gray-100 ': filter.is_integrated != "0" },
                        { 'bg-blue-50 ': filter.is_integrated == "0" }
                    )}
                    onClick={() => {
                        filter.is_integrated = "0";
                        onRefresh();
                    }}
                >
                    <span
                        className={classNames(
                            'text-lmd ',
                            { 'text-gray-500': filter.is_integrated != "0" },
                            { 'text-blue-600 font-medium ': filter.is_integrated == "0" }
                        )}
                    >
                        {t('integrated')}
                    </span>
                </button>
                <button
                    className={classNames(
                        'flex items-center justify-center py-1 px-2.5 rounded-full ',
                        { 'bg-gray-100 ': filter.is_integrated != "1" },
                        { 'bg-blue-50 ': filter.is_integrated == "1" }
                    )}
                    onClick={() => {
                        filter.is_integrated = "1";
                        onRefresh();
                    }}
                >
                    <span
                        className={classNames(
                            'text-lmd',
                            { 'text-gray-500': filter.is_integrated != "1" },
                            { 'text-blue-600 font-medium ': filter.is_integrated == "1" }
                        )}
                    >
                        {t('not_integrated_yet')}
                    </span>
                </button>
            </div>
        </div>
    )
})
