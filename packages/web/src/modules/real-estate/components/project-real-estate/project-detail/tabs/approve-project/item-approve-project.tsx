import { MiningApprosalModel, WrappingDataMiningApprosalModel } from 'core-model';
import { PROPS_MINING_APPROSAL_STATUS } from 'core-server';
import { observer } from 'mobx-react';
import moment from 'moment';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Colors } from 'web-assets';
import { ModalDetailApproval } from '../modal-detail-approval/modal-detail-approval';

interface IProps {
    item?: WrappingDataMiningApprosalModel
}

export const ItemApproveProject = observer(({ item }: IProps) => {
    const [t] = useTranslation('real_estate', { keyPrefix: 'detail' });
    const [isOpenModal, setOpenModal] = useState(false);
    const [itemSelect, setItemSelect] = useState<MiningApprosalModel>();

    const dataFilter = [
        {
            id: PROPS_MINING_APPROSAL_STATUS.STATUS_APPROVAL,
            name: t('wait_for_approval'),
            color: Colors.yellow[100],
            colorText: Colors.yellow[400],
        },
        {
            id: PROPS_MINING_APPROSAL_STATUS.STATUS_APPROVAL_APPROVED,
            name: t('agree'),
            color: Colors.green[100],
            colorText: Colors.green[400],
        },
        {
            id: PROPS_MINING_APPROSAL_STATUS.STATUS_APPROVAL_REJECTED,
            name: t('refuse'),
            color: Colors.red[100],
            colorText: Colors.red[400],
        },
    ]
    const renderIcon = (key) => {
        switch (key) {
            case 1:
                return <div className="w-4 h-3 flex items-center justify-center rounded-sm bg-green-100 text-green-500">
                    <span className="text-[8px] leading-[8px] font-semibold">C</span>
                </div>
            case 2:
                return <div className="w-4 h-3 flex items-center justify-center rounded-sm bg-red-100 text-red-300">
                    <span className="text-[8px] leading-[8px] font-semibold">R</span>
                </div>
            default:
                return undefined
        }
    }
    const getCurretnColor = (el: any) => {
        return dataFilter.find(x => x.id == el.status)
    }

    return (
        <div className='flex flex-col w-full'>
            <div className="h-9 flex items-center justify-between px-3 bg-gray-50 border-b border-gray-100">
                <span className="font-medium">{t('proposed_mining_date')} {moment(item?.date).format('DD/MM/YYYY')}</span>
                {/* {renderStatusLabel(1)} */}
            </div>
            {item?.list?.map((el, index) =>
                <div
                    key={index}
                    className="group2 hover:shadow-md flex flex-row justify-between px-3 py-2 border-b border-gray-100 items-center">
                    <div className="flex-[2] flex items-center gap-10 text-gray-700 text-lmd">
                        <button
                            onClick={() => {
                                setOpenModal(true)
                                setItemSelect(el)
                            }}
                            className="hover:text-blue-400">#{el.code}</button>
                        <div className='flex flex-row gap-4 items-center'>
                            {renderIcon(el?.policy_type)}
                            <span className="font-medium">{el.created_by_name}</span>
                        </div>
                    </div>
                    <div
                        style={{ color: getCurretnColor(el)?.colorText }}
                        className="flex-[0.5] flex justify-end">
                        {getCurretnColor(el)?.name}
                    </div>
                </div>
            )}
            <ModalDetailApproval
                item={itemSelect}
                isOpenModal={isOpenModal}
                setOpenModal={setOpenModal}
            />
        </div>
    )
})
