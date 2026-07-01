import { Dropdown, Modal } from 'antd';
import { OptionKPIModel } from 'core-model';
import { AllocateKPIForSalesContextType } from 'core-modules';
import { KPI_API } from 'core-server';
import { observer } from 'mobx-react';
import moment, { Moment } from 'moment';
import { forwardRef, useContext, useEffect, useImperativeHandle, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Colors } from 'web-assets';
import { hideLoading, showLoading } from 'web-common';
import { ButtonBase, DatePickerAnt, IconBase, Toast } from 'web-components';
import "./modal-assign-multi-kpi.css";

interface IProps {
    context?: any;
}
export const ModalAssignMultiKPI = observer(forwardRef(({ context }: IProps, ref) => {
    const [t] = useTranslation("kpi", { keyPrefix: "allocate" });
    const { dataSelect, setDataSelect, onRefresh } = useContext(context) as AllocateKPIForSalesContextType;
    const [isOpen, setOpen] = useState(false);
    let [listKPI, setListKPI] = useState<OptionKPIModel[]>([]);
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

    useEffect(() => {
        KPI_API.getKPIs({ page: 1, page_size: 1000, type: 1, status: 1 }).then((res) => {
            if (res.Status) {
                setListKPI(res.Data.data);
            }
        })
    }, [])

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
            user_ids: dataSelect.map(x => x.id),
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
            className='modal-assign-multi-kpi'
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
                <div className='w-full h-full flex flex-col overflow-y-auto'>
                    <div className="flex flex-col w-full h-full py-4">
                        <div className="flex flex-row items-center px-4 mb-10  space-x-10">
                            <Dropdown
                                trigger={['click']}
                                menu={{
                                    items: listKPI.map((x => {
                                        return {
                                            key: x.id!,
                                            label: x.name,
                                        }
                                    })),
                                    onClick: (e) => {
                                        setKpiId(e.key);
                                    }
                                }}
                            >
                                <div className="border-b w-[300px]">
                                    {kpiId ?
                                        <span>{listKPI.find(x => String(x.id) === kpiId)?.name}</span>
                                        :
                                        <span className="text-gray-400">{t("select_kpi")}</span>
                                    }
                                </div>
                            </Dropdown>
                            <div className="flex flex-row w-1/2 space-x-2 text-gray-900">
                                <span>{t("apply_date")}:</span>
                                <div className="border-b">
                                    <DatePickerAnt format="DD/MM/YYYY"
                                        minimumDate={moment()}
                                        value={date}
                                        onChange={(value) => setDate(moment(value))}
                                    />
                                </div>
                            </div>
                        </div>
                        <span className="font-medium px-4 text-llg">{t("target_for_sale")}</span>
                        <div className="flex flex-col text-gray-700 mt-4">
                            <div className="w-full flex flex-row h-8 bg-gray-50 items-center px-4">
                                <span className='w-2/5'>{t("sale_select")}({dataSelect.length})</span>
                                <span className='w-2/5'>{t("kpi_now")}</span>
                                <span className='w-1/5'>Level</span>
                            </div>
                            {dataSelect.map((item, index) =>
                                <div key={index} className="w-full flex hover:shadow-lg flex-row h-8 items-center px-4">
                                    <span className='w-2/5'>{item.fullname}({item.username}) - {item.position}</span>
                                    <span className='w-2/5'>{item.kpi?.name}</span>
                                    <div className='flex flex-row w-1/5 justify-between items-center'>
                                        <span>{item.level?.level_name}</span>
                                        <button
                                            onClick={() => {
                                                setDataSelect(dataSelect.filter(x => x.id !== item.id));
                                            }}
                                        >
                                            <IconBase icon='delete-outline' size={16} color={Colors.gray[500]} />
                                        </button>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
                <div className='flex-none h-[52px] w-full'>
                    <div className='flex flex-row justify-end items-center h-full w-full space-x-2 px-3  border-t-[1px] border-gray-100'>
                        <ButtonBase size='xs' label={t('button_cancel') || ''} onClick={() => close()} />
                        <ButtonBase
                            onClick={onSubmit}
                            template='ActionBlue'
                            size='xs'
                            iconLeft='complete'
                            label={t('button_update') || ''}
                        />
                    </div>
                </div>
            </div>
        </Modal>
    );
}));
