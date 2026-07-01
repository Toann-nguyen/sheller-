import classNames from 'classnames';
import { useApproveProductQuoteContext } from "core-modules";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { ButtonBase, IconBase } from "web-components";
import { FilterSelectCustomer } from './filter-select-customer';

export const ProductQuoteFilterAdvance = observer(() => {
    const [t, i18n, ready] = useTranslation("product_price_quote")
    const { filter, onRefresh, isShowFilter } = useApproveProductQuoteContext()

    const dataFilter = [
        {
            id: "1",
            label: t('personal')
        },
        {
            id: "2",
            label: t('enterprise')
        },
    ];

    const hnadleSelectQuoteType = (id) => {
        if (filter.subject_type?.includes(id)) {
            filter.subject_type = filter.subject_type.substring(0, filter.subject_type.indexOf(id) - 1); + filter.subject_type.substring(filter.subject_type.indexOf(id) + 1);
        } else {
            filter.subject_type = filter.subject_type + ',' + id;
        }
    };

    const onReomveFilter = () => {
        filter.customer_id = undefined;
        filter.customers = []
        filter.users_created = []
        filter.subject_type = "1,2"
    }

    const onApplyFilter = () => {
        onRefresh()
    }

    return (
        <div className='flex flex-col w-full h-auto px-3 border-t-[1px] border-gray-100 pt-[10px]'>
            <div className='flex flex-row items-center mb-2'>
                <IconBase icon='collectmoney-outline' size={12} color={Colors.gray[500]} />
                <span className='text-lmd text-gray-500 ml-[2px] mr-3'>{t('Contact')}:</span>
                <div className="flex flex-row space-x-1 items-center w-full">
                    <FilterSelectCustomer />
                </div>
            </div>
            <div className='flex flex-row items-center mb-2'>
                <IconBase icon='collectmoney-outline' size={12} color={Colors.gray[500]} />
                <span className='text-lmd text-gray-500 ml-[2px] mr-3'>{t('subject_type')}:</span>
                <div className="flex flex-row space-x-1 items-center ">
                    {dataFilter.map((item, index) => (
                        <button
                            key={index}
                            className={classNames(
                                'flex items-center justify-center py-1 px-[10px] rounded-full',
                                { 'bg-gray-100 ': !filter.subject_type?.includes(item.id) },
                                { 'bg-blue-50 ': filter.subject_type?.includes(item.id) }
                            )}
                            onClick={() => {
                                hnadleSelectQuoteType(item.id);
                            }}
                        >
                            <span
                                className={classNames(
                                    'text-lmd text-blue-600',
                                    { 'text-gray-500': !filter.subject_type?.includes(item.id) },
                                    { 'text-blue-600 font-medium': filter.subject_type?.includes(item.id) }
                                )}
                            >
                                {item.label}
                            </span>
                        </button>
                    ))}
                </div>
            </div>
            {isShowFilter &&
                <div className='border-gray-100 border-t flex flex-row p-2 justify-end space-x-2'>
                    <ButtonBase
                        label={t('cancel_filter') || ''}
                        size='xs'
                        onClick={() => onReomveFilter()}
                        template='ActionBase'
                    />
                    <ButtonBase
                        label={t("apply") || ""}
                        size='xs'
                        onClick={() => onApplyFilter()}
                        template='ActionBlue'
                        iconLeft='complete'
                    />
                </div>
            }
        </div>
    );
});
