import classNames from 'classnames';
import { RecieptBillContext, RecieptBillContextType } from 'core-modules';
import { RECIEPT_BILL_COLLECTION_PURPOSE } from 'core-server';
import { observer } from 'mobx-react';
import { useContext } from 'react';
import { useTranslation } from 'react-i18next';
import { Colors } from 'web-assets';
import { IconBase } from 'web-components';

export const ReceiptBillBillFilterDefault = observer(() => {
    const [t] = useTranslation("accountant", { keyPrefix: "list" });
    const { filter, onRefresh, setFilter, isShowFilter } = useContext(RecieptBillContext) as RecieptBillContextType;
    const dataFilter = [
        {
            id: RECIEPT_BILL_COLLECTION_PURPOSE.ORDER,
            label: t('order'),
        },
        {
            id: RECIEPT_BILL_COLLECTION_PURPOSE.CONTACT,
            label: t('contract'),
        },
        {
            id: RECIEPT_BILL_COLLECTION_PURPOSE.OTHER,
            label: t('other'),
        },
    ];

    const onSelectpurpose = (key) => {
        if (filter?.income_type?.includes(key)) {
            filter!.income_type = filter?.income_type.filter(x => x !== key);
        } else {
            filter!.income_type = [...filter?.income_type || [], key];
        }
        onRefresh();
    }

    return (
        <div className='flex flex-col w-full h-auto px-3 border-t-[1px] border-gray-100 pt-[10px]'>
            <div className='flex flex-row items-center mb-2'>
                <IconBase icon='diamond-outline' size={12} color={Colors.gray[500]} />
                <span className='text-lmd text-gray-500 ml-[2px] mr-3'>{t('colection_purpose')}:</span>
                <div className='flex flex-row items-center space-x-2'>
                    {dataFilter.map((item, index) => (
                        <button
                            key={index}
                            className={classNames(
                                'flex items-center justify-center py-1 px-[10px] rounded-full',
                                { 'bg-gray-100 ': !filter!.income_type?.includes(item.id) },
                                { 'bg-blue-50 ': filter!.income_type?.includes(item.id) }
                            )}
                            onClick={() => {
                                onSelectpurpose(item.id)
                            }}
                        >
                            <span
                                className={classNames(
                                    'text-lmd text-blue-600',
                                    { 'text-gray-500': !filter!.income_type?.includes(item.id) },
                                    { 'text-blue-600 font-medium': filter!.income_type?.includes(item.id) }
                                )}
                            >
                                {item.label}
                            </span>
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
});
