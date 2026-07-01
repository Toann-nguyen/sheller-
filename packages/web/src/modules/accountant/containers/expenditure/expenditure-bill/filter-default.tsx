import classNames from 'classnames';
import { ExpenditureType, EXPENSE_BILL_PAY_PURPOSE } from 'core-model';
import { ExpenseBillContext, ExpenseBillContextType } from 'core-modules';
import { observer } from 'mobx-react';
import { useContext } from 'react';
import { useTranslation } from 'react-i18next';
import { Colors } from 'web-assets';
import { IconBase } from 'web-components';

export const ExpenseBillFilterDefault = observer(() => {
    const [t] = useTranslation("accountant", { keyPrefix: "list" });
    const { filter, onRefresh, setFilter, isShowFilter } = useContext(ExpenseBillContext) as ExpenseBillContextType;
    const dataFilter = [
        {
            id: EXPENSE_BILL_PAY_PURPOSE.ORDER,
            label: t('order'),
        },
        {
            id: EXPENSE_BILL_PAY_PURPOSE.CONTACT,
            label: t('contract'),
        },
        {
            id: EXPENSE_BILL_PAY_PURPOSE.OTHER,
            label: t('other'),
        },
    ];

    const LIST_STATUS = [
        {
            key: ExpenditureType.EXPENSE_SHEET_WATTING_HANDLE,
            label: 'watting_transfer',
            textColor: 'text-orange-400',
            bgColor: 'bg-orange-50'
        },
        {
            key: ExpenditureType.DONE,
            label: 'done',
            textColor: 'text-green-500',
            bgColor: 'bg-green-50'
        }

    ]

    const onSelectpurpose = (key) => {
        if (filter?.expense_type?.includes(key)) {
            filter!.expense_type = filter?.expense_type.filter(x => x !== key);
        } else {
            filter!.expense_type = [...filter?.expense_type || [], key];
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
                                { 'bg-gray-100 ': !filter!.expense_type?.includes(item.id) },
                                { 'bg-blue-50 ': filter!.expense_type?.includes(item.id) }
                            )}
                            onClick={() => {
                                onSelectpurpose(item.id)
                            }}
                        >
                            <span
                                className={classNames(
                                    'text-lmd text-blue-600',
                                    { 'text-gray-500': !filter!.expense_type?.includes(item.id) },
                                    { 'text-blue-600 font-medium': filter!.expense_type?.includes(item.id) }
                                )}
                            >
                                {item.label}
                            </span>
                        </button>
                    ))}
                </div>
            </div>
            <div className="flex gap-2 mb-2">
                <div className="flex flex-row space-x-1 items-center text-gray-500 mr-2">
                    <IconBase icon="diamond-outline" size={"12px"} color={Colors.gray[500]} />
                    <span>{t("status")}:</span>
                </div>
                {
                    LIST_STATUS?.map(item => (
                        <button
                            key={item.key}
                            className={`flex items-center justify-center py-1 px-2.5 rounded-full ${filter?.status?.includes(item.key) ? item.bgColor : 'bg-gray-100'} `}
                            onClick={() => {
                                if (filter?.status?.includes(item.key)) {
                                    filter.status = filter.status.filter(x => x !== item.key)
                                } else {
                                    filter.status = [...filter.status, item.key]
                                }
                                onRefresh()
                            }}
                        >
                            {/*    */}
                            <span
                                className={`text-lmd  ${filter?.status?.includes(item.key) ? item.textColor : 'text-gray-500'}`}
                            >
                                {t(item.label)}
                            </span>
                        </button>
                    ))
                }
            </div>
        </div>
    );
});
