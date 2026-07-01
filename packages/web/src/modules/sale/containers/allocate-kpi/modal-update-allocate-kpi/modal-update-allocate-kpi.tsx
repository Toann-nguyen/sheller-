import { Modal } from 'antd';
import { AllocateKPIModel } from 'core-model';
import { AllocateKPIForSalesContext, AllocateKPIForSalesContextType } from 'core-modules';
import { KPI_API } from 'core-server';
import { observer } from 'mobx-react';
import moment, { Moment } from 'moment';
import { forwardRef, useContext, useImperativeHandle, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Colors } from 'web-assets';
import { hideLoading, showLoading } from 'web-common';
import { ButtonBase, IconBase, Toast } from 'web-components';
import { ItemViewEmployee } from '../../../components/allocate-kpi/item-view-employee';
import { ContentUpdateAllocateKPI } from './content-update-allocate-kpi';
import "./modal-update-allocate-kpi.css";

interface IProps {
    item: AllocateKPIModel;
}
export const ModalUpdateAllocateKPI = observer(forwardRef(({ item }: IProps, ref) => {
    const [t] = useTranslation("kpi", { keyPrefix: "allocate" });
    const [isOpen, setOpen] = useState(false);
    const { onRefresh, } = useContext(AllocateKPIForSalesContext) as AllocateKPIForSalesContextType;
    let [date, setDate] = useState<Moment>(moment());
    let [kpiId, setKpiId] = useState<string>()

    const close = () => {
        setOpen(false);
    }
    const open = () => {
        setOpen(true);
    }

    useImperativeHandle(ref, () => ({
        close,
        open
    }));

    const onSubmit = async () => {
        if (!date) {
            Toast(t('please_select_date'), "error");
            return;
        }
        if (!kpiId) {
            Toast(t('please_select_kpi'), "error");
            return;
        }
        let param = {
            user_ids: [item.id],
            kpi_sale_id: kpiId,
            start_date: date.format('YYYY-MM-DD'),
        }
        showLoading();
        let res = await KPI_API.updateAllocateKPIForSale(param);
        hideLoading();
        if (res.Status) {
            Toast(t('update_kpi_success'), "success");
            close();
            setDate(moment());
            setKpiId(undefined);
            onRefresh();
        } else {
            Toast(res.Message, "error");
        }
    }

    return (
        <Modal
            open={isOpen}
            footer={null}
            closable={false}
            className='ant-update-allocate-kpi'
        >
            <div className='flex flex-col relative w-[900px] h-[600px] rounded'>
                <div className='flex-none h-[52px] w-full'>
                    <div className='flex flex-row justify-between items-center h-[52px] w-full border-b-[1px] px-4 border-gray-100'>
                        <span className='text-llg text-black font-medium'>{t('update_kpi')}</span>
                        <button onClick={close}>
                            <IconBase icon='close-outline' size={20} color={Colors.black} />
                        </button>
                    </div>
                </div>
                <div className='w-full h-full flex flex-col p-4 pb-0 overflow-y-auto'>
                    <ItemViewEmployee item={item} />
                    {isOpen &&
                        <ContentUpdateAllocateKPI item={item}
                            date={date}
                            setDate={setDate}
                            kpiId={kpiId}
                            setKpiId={setKpiId}
                        />
                    }
                </div>
                <div className='flex-none h-[52px] w-full'>
                    <div className='flex flex-row justify-end items-center h-full w-full space-x-2 px-3  border-t-[1px] border-gray-100'>
                        <ButtonBase size='xs' label={t('button_cancel') || ''} onClick={() => close()} />
                        <ButtonBase
                            template='ActionBlue'
                            size='xs'
                            iconLeft='complete'
                            label={t('button_update') || ''}
                            onClick={onSubmit}
                        />
                    </div>
                </div>
            </div>
        </Modal>
    );
}));
