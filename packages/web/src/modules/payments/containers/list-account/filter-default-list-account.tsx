import classNames from "classnames";
import { ACCOUNT_TYPE, STATUS_LIST_ACCOUNT } from "core-model";
import { ListAccountContext, ListAccountContextType } from "core-modules";
import { observer } from "mobx-react";
import { useContext } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from 'web-assets';
import { IconBase } from "web-components";

export const FilterDefaultListAccount = observer(() => {
    const [t, i18n, ready] = useTranslation("payments", { keyPrefix: "payment_method" });
    const { filter, onRefresh, isShowFilter } = useContext(ListAccountContext) as ListAccountContextType;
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
                        { 'bg-gray-100 ': !filter?.is_active?.includes(STATUS_LIST_ACCOUNT.ACTIVE) },
                        { 'bg-blue-50 ': filter?.is_active?.includes(STATUS_LIST_ACCOUNT.ACTIVE) }
                    )}
                    onClick={() => {
                        if (filter?.is_active?.includes(STATUS_LIST_ACCOUNT.ACTIVE)) {
                            filter.is_active = filter?.is_active?.filter(x => x !== STATUS_LIST_ACCOUNT.ACTIVE)
                        } else {
                            filter.is_active = [...filter.is_active, STATUS_LIST_ACCOUNT.ACTIVE]
                        }
                        onRefresh();
                    }}
                >
                    <span
                        className={classNames(
                            'text-lmd ',
                            { 'text-gray-500': !filter?.is_active?.includes(STATUS_LIST_ACCOUNT.ACTIVE) },
                            { 'text-blue-600 font-medium ': filter?.is_active?.includes(STATUS_LIST_ACCOUNT.ACTIVE) }
                        )}
                    >
                        {t('active')}
                    </span>
                </button>
                <button
                    className={classNames(
                        'flex items-center justify-center py-1 px-2.5 rounded-full ',
                        { 'bg-gray-100 ': !filter?.is_active?.includes(STATUS_LIST_ACCOUNT.LOCK) },
                        { 'bg-blue-50 ': filter?.is_active?.includes(STATUS_LIST_ACCOUNT.LOCK) }
                    )}
                    onClick={() => {
                        if (filter?.is_active?.includes(STATUS_LIST_ACCOUNT.LOCK)) {
                            filter.is_active = filter?.is_active?.filter(x => x !== STATUS_LIST_ACCOUNT.LOCK)
                        } else {
                            filter.is_active = [...filter.is_active, STATUS_LIST_ACCOUNT.LOCK]
                        }
                        onRefresh();
                    }}
                >
                    <span
                        className={classNames(
                            'text-lmd',
                            { 'text-gray-500': !filter?.is_active?.includes(STATUS_LIST_ACCOUNT.LOCK) },
                            { 'text-blue-600 font-medium ': filter?.is_active?.includes(STATUS_LIST_ACCOUNT.LOCK) }
                        )}
                    >
                        {t('lock')}
                    </span>
                </button>
            </div>

            {isShowFilter && <div className='flex flex-row items-center mb-2 space-x-1'>
                <div>
                    <IconBase icon='diamond-outline' size={12} color={Colors.gray[500]} />
                    <span className='text-lmd text-gray-500 ml-0.5 mr-3'>{t('account_type')}:</span>
                </div>
                <button
                    className={classNames(
                        'flex items-center justify-center py-1 px-2.5 rounded-full mr-1.5',
                        { 'bg-gray-100 ': !filter?.account_type_id?.includes(ACCOUNT_TYPE.COMPANY) },
                        { 'bg-blue-50 ': filter?.account_type_id?.includes(ACCOUNT_TYPE.COMPANY) }
                    )}
                    onClick={() => {
                        if (filter?.account_type_id?.includes(ACCOUNT_TYPE.COMPANY)) {
                            filter.account_type_id = filter?.account_type_id?.filter(x => x !== ACCOUNT_TYPE.COMPANY);
                        } else {
                            filter.account_type_id = [...filter.account_type_id, ACCOUNT_TYPE.COMPANY];
                        }
                        onRefresh();
                    }}
                >
                    <span
                        className={classNames(
                            'text-lmd ',
                            { 'text-gray-500': !filter?.account_type_id?.includes(ACCOUNT_TYPE.COMPANY) },
                            { 'text-blue-600 font-medium ': filter?.account_type_id?.includes(ACCOUNT_TYPE.COMPANY) }
                        )}
                    >
                        {t('company')}
                    </span>
                </button>
                <button
                    className={classNames(
                        'flex items-center justify-center py-1 px-2.5 rounded-full ',
                        { 'bg-gray-100 ': !filter?.account_type_id?.includes(ACCOUNT_TYPE.PERSONAL) },
                        { 'bg-blue-50 ': filter?.account_type_id?.includes(ACCOUNT_TYPE.PERSONAL) }
                    )}
                    onClick={() => {
                        if (filter?.account_type_id?.includes(ACCOUNT_TYPE.PERSONAL)) {
                            filter.account_type_id = filter?.account_type_id?.filter(x => x !== ACCOUNT_TYPE.PERSONAL);
                        } else {
                            filter.account_type_id = [...filter.account_type_id, ACCOUNT_TYPE.PERSONAL];
                        }
                        onRefresh();
                    }}
                >
                    <span
                        className={classNames(
                            'text-lmd',
                            { 'text-gray-500': !filter?.account_type_id?.includes(ACCOUNT_TYPE.PERSONAL) },
                            { 'text-blue-600 font-medium ': filter?.account_type_id?.includes(ACCOUNT_TYPE.PERSONAL) }
                        )}
                    >
                        {t('personal')}
                    </span>
                </button>
            </div>
            }

        </div>
    )
})