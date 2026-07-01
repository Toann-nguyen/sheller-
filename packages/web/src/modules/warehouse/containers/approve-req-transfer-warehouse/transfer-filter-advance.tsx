import { ApproveReqTransferWarehouseContext, ApproveReqTransferWarehouseContextType } from "core-modules";
import { observer } from "mobx-react";
import { useContext } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { IconBase } from "web-components";
import { FilterSelectUsersCreated } from "./filter/filter-select-users-created";
import { FilterSelectWarehouseTransfer } from "./filter/filter-select-warehouse-transfer";

export const TransferFilterAdvance = observer(() => {
    const [t, i18n, ready] = useTranslation('transfer');
    const { filter, onRefresh, setFilter, isShowFilter } = useContext(ApproveReqTransferWarehouseContext) as ApproveReqTransferWarehouseContextType;
    return (
        <div className='flex flex-col w-full h-auto px-3 border-t-[1px] border-gray-100 pt-[10px]'>
            <div className='flex flex-row items-center mb-2'>
                <IconBase icon='collectmoney-outline' size={12} color={Colors.gray[500]} />
                <span className='text-lmd text-gray-500 ml-[2px] mr-3'>{t('creator')}:</span>
                <div className="flex flex-row space-x-1 items-center">
                    <FilterSelectUsersCreated />
                </div>
            </div>
            <div className='flex flex-row items-center mb-2'>
                <IconBase icon='collectmoney-outline' size={12} color={Colors.gray[500]} />
                <span className='text-lmd text-gray-500 ml-[2px] mr-3'>{t('warehouse')}:</span>
                <div className="flex flex-row space-x-1 items-center">
                    <FilterSelectWarehouseTransfer />
                </div>
            </div>
            
        </div>
    );
});
