import classNames from "classnames";
import { STATUS_ACCOUNT_TYPE } from "core-model";
import { AccountTypeContext, AccountTypeContextType } from "core-modules";
import { observer } from "mobx-react";
import { useContext } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from 'web-assets';
import { IconBase } from "web-components";

export const FilterDefaultAccountType = observer(() => {
    const [t, i18n, ready] = useTranslation("payments", { keyPrefix: "payment_method" });
    const { filter, onRefresh } = useContext(AccountTypeContext) as AccountTypeContextType;
    return (
        <div className='flex flex-col w-full h-auto px-3 border-t border-gray-100 pt-2.5'>
            <div className='flex flex-row items-center mb-2 space-x-1'>
                <div>
                    <IconBase icon='diamond-outline' size={12} color={Colors.gray[500]} />
                    <span className='text-lmd text-gray-500 ml-0.5 mr-3'>{t('status')}:</span>
                </div>
                <button
                    className={classNames(
                        'flex items-center justify-center py-1 px-2.5 rounded-full mr-1.5',
                        { 'bg-gray-100 ': filter.is_active != STATUS_ACCOUNT_TYPE.ALL },
                        { 'bg-blue-50 ': filter.is_active == STATUS_ACCOUNT_TYPE.ALL  }
                    )}
                    onClick={() => {
                        filter.is_active = STATUS_ACCOUNT_TYPE.ALL;
                        onRefresh();
                    }}
                >
                    <span
                        className={classNames(
                            'text-lmd ',
                            { 'text-gray-500': filter.is_active != STATUS_ACCOUNT_TYPE.ALL },
                            { 'text-blue-600 font-medium ': filter.is_active == STATUS_ACCOUNT_TYPE.ALL }
                        )}
                    >
                     {t('all')}
                    </span>
                </button>
                <button
                    className={classNames(
                        'flex items-center justify-center py-1 px-2.5 rounded-full mr-1.5',
                        { 'bg-gray-100 ': filter.is_active != STATUS_ACCOUNT_TYPE.ACTIVE },
                        { 'bg-blue-50 ': filter.is_active ==STATUS_ACCOUNT_TYPE.ACTIVE  }
                    )}
                    onClick={() => {
                        filter.is_active = STATUS_ACCOUNT_TYPE.ACTIVE;
                        onRefresh();
                    }}
                >
                    <span
                        className={classNames(
                            'text-lmd ',
                            { 'text-gray-500': filter.is_active != STATUS_ACCOUNT_TYPE.ACTIVE },
                            { 'text-blue-600 font-medium ': filter.is_active == STATUS_ACCOUNT_TYPE.ACTIVE }
                        )}
                    >
                     {t('active')}
                    </span>
                </button>
                <button
                    className={classNames(
                        'flex items-center justify-center py-1 px-2.5 rounded-full ',
                        { 'bg-gray-100 ': filter.is_active != STATUS_ACCOUNT_TYPE.LOCK },
                        { 'bg-blue-50 ': filter.is_active == STATUS_ACCOUNT_TYPE.LOCK  }
                    )}
                    onClick={() => {
                        filter.is_active = STATUS_ACCOUNT_TYPE.LOCK;
                        onRefresh();
                    }}
                >
                    <span
                        className={classNames(
                            'text-lmd',
                            { 'text-gray-500': filter.is_active != STATUS_ACCOUNT_TYPE.LOCK },
                            { 'text-blue-600 font-medium ': filter.is_active ==STATUS_ACCOUNT_TYPE.LOCK }
                        )}
                    >
                         {t('lock')}
                    </span>
                </button>
            </div>

        </div>
    )
})