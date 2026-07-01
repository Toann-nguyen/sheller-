import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { ButtonBase, IconBase } from "web-components";

interface IProps {
    onCloseModal: (value: boolean) => void;
}

export const ModalEvictionHistory = observer(({ onCloseModal }: IProps) => {
    const [t] = useTranslation("warehouse-process-order", { keyPrefix: "modal_eviction_history" })
    const data = [{ id: 1 }, { id: 2 }, { id: 3 }];

    return (
        <div className='flex flex-col justify-between' onClick={(e) => e.stopPropagation()}>
            <div className='flex-none h-[52px] w-full'>
                <div className='flex flex-row justify-between items-center h-full w-full border-b-[1px] px-4 border-gray-100'>
                    <span className='text-llg text-black font-medium'>{t('title')}</span>
                    <button onClick={() => {
                        onCloseModal(false)
                    }}
                    >
                        <IconBase icon='close-outline' size={20} color={Colors.black} />
                    </button>
                </div>
            </div>
            <div className="w-full px-4 py-3 border-b-[1px] border-gray-100">
                <input className="w-[280px] flex-none focus:outline-none border border-gray-100 rounded p-2 text-lxs placeholder:text-gray-500"
                    placeholder={t('search') || ''}
                    value={''}
                    onChange={(e) => { }}
                />
            </div>
            <div className='w-full h-[400px] flex flex-col flex-none overflow-y-auto'>
                {data.map((x, i) =>
                    <div key={i} className="flex flex-row space-x-3 px-4 py-[10px] border-b-[1px] border-gray-100">
                        <div className="w-[120px] flex-none flex flex-col justify-center items-center">
                            <IconBase icon="clock-outline" size={'28px'} />
                            <span className="text-lmd text-gray-900">21/04/2023</span>
                        </div>
                        <div className="flex flex-col">
                            <span className="text-lxs text-gray-500">{t('process')}:</span>
                            <span className="font-medium text-lxs text-gray-900">Kho Trương Định</span>
                            <span className="text-lxs">67A Trương Định, HBT, HN</span>
                            <div className="flex flex-row space-x-[40px] items-center">
                                <span className="font-medium text-lxs text-gray-900">{t('check')}: <span className="font-normal">{t('processing')}</span></span>
                                <span className="font-medium text-lxs text-gray-900">{t('packing')}: <span className="font-normal">{t('processing')}</span></span>
                            </div>
                        </div>
                        <div className="flex flex-col pl-[50px]">
                            <span className="text-lxs text-gray-500">{t('reason')}:</span>
                            <span className="font-medium text-lxs text-gray-900">Hết hàng trong kho</span>
                        </div>
                    </div>
                )}
            </div>
            <div className='flex-none h-[52px] w-full flex items-center justify-end space-x-2 px-4 border-t-[1px] border-gray-100'>
                <ButtonBase
                    template='ActionBlue'
                    size='xs'
                    label={t('done') || ''}
                    iconLeft="done-outline"
                    onClick={() => {
                        onCloseModal(false)
                    }}
                />
            </div>
        </div>
    )
})