import classNames from "classnames";
import { CompanyContextType } from "core-modules";
import { observer } from "mobx-react";
import { useContext } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { ButtonBase, IconBase } from "web-components";
import { FilterSelectProvince } from "./filter-select-province";
interface IProps {
    context: any;
}

export const CompanyFilterDetaultContainer = observer(({ context }: IProps) => {
    const [t, i18n, ready] = useTranslation('company', { keyPrefix: 'list' });
    const { setCreate, filter, onRefresh,setShowFilter, isShowFilter } = useContext(context) as CompanyContextType;

    const onTriggerFilter = () => {
        onRefresh()
    }
    const onUnSortFilter = () => {
        filter.province = []
        filter.province_gso_id = undefined
        onRefresh()
        setShowFilter(false)
    }

    return <div className="flex flex-col w-full h-auto px-3 border-t border-gray-100 pt-2">
        <div className="flex gap-2 mb-2">
            <div className="flex flex-row space-x-1 items-center text-gray-500 mr-2">
                <IconBase icon="diamond-outline" size={"12px"} color={Colors.gray[500]} />
                <span>{t("status")}:</span>
            </div>
            <button
                className={classNames(
                    'flex items-center justify-center py-1 px-2.5 rounded-full',
                    { 'bg-gray-100 ': !filter?.is_active?.includes(1) },
                    { 'bg-blue-50 ': filter?.is_active?.includes(1) }
                )}
                onClick={() => {
                    if (filter?.is_active?.includes(1)) {
                        filter.is_active = filter.is_active.filter(x => x !== 1)
                    } else {
                        filter.is_active = [...filter.is_active, 1]
                    }
                    onRefresh()
                }}
            >
                <span
                    className={classNames(
                        'text-lmd text-blue-600',
                        { 'text-gray-500': !filter?.is_active?.includes(1) },
                        { 'text-blue-600': filter?.is_active?.includes(1) }
                    )}
                >
                    {t("active")}
                </span>
            </button>
            <button
                className={classNames(
                    'flex items-center justify-center py-1 px-[10px] rounded-full',
                    { 'bg-gray-100 ': !filter?.is_active?.includes(0) },
                    { 'bg-blue-50 ': filter?.is_active?.includes(0) }
                )}
                onClick={() => {
                    if (filter?.is_active?.includes(0)) {
                        filter.is_active = filter.is_active.filter(x => x !== 0)
                    } else {
                        filter.is_active = [...filter.is_active, 0]
                    }
                    onRefresh()
                }}
            >
                <span
                    className={classNames(
                        'text-lmd text-blue-600',
                        { 'text-gray-500': !filter?.is_active?.includes(0) },
                        { 'text-blue-600': filter?.is_active?.includes(0) }
                    )}
                >
                    {t("inactive")}
                </span>
            </button>
        </div>
        {/* {isShowFilter || filter?.province?.length! >= 0 && */}
            {isShowFilter && 
            <div className='flex flex-row items-center mb-4'>
                <IconBase icon='location-outline' size={12} color={Colors.gray[500]} />
                <span className='text-lmd text-gray-500 ml-0.5 mr-3'>{t('address_by')}:</span>
                <div className="flex flex-row space-x-1 items-center">
                    <FilterSelectProvince />
                </div>
            </div>
        }
        {isShowFilter && <div className='border-gray-100 border-t flex flex-row p-2 justify-end space-x-2'>
            <ButtonBase
                label={t('cancel_filter') || ''}
                size='xs'
                onClick={() => onUnSortFilter()}
                template='ActionBase'
            />
            <ButtonBase
                label={t("apply") || ""}
                size='xs'
                onClick={() => onTriggerFilter()}
                template={"ActionBlue"}
                iconLeft='complete'
            />
        </div>}
    </div>
})