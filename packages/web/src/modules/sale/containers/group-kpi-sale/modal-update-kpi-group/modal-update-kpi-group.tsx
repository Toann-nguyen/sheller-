import { Dropdown, Modal } from 'antd';
import { CURRENCY_MONEY } from 'core-assets';
import { currencyFormat } from 'core-common';
import { GroupKPISaleModel, OptionKPIModel } from 'core-model';
import { GroupKPISalesContext, GroupKPISalesContextType } from 'core-modules';
import { KPI_API } from 'core-server';
import { observer } from 'mobx-react';
import moment, { Moment } from 'moment';
import { forwardRef, useContext, useEffect, useImperativeHandle, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Colors } from 'web-assets';
import { hideLoading, showLoading } from 'web-common';
import { ButtonBase, DatePickerAnt, IconBase, Toast } from 'web-components';
import { ItemViewGroup } from './item-view-group';
import "./modal-update-kpi-group.css";

interface IProps {
    group: GroupKPISaleModel;
}
export const ModalUpdateKPIGroup = observer(forwardRef(({ group }: IProps, ref) => {
    const [t] = useTranslation("kpi", { keyPrefix: "allocate" });
    const [isOpen, setOpen] = useState(false);
    const { onRefresh } = useContext(GroupKPISalesContext) as GroupKPISalesContextType;
    let [date, setDate] = useState<Moment>(moment());
    let [kpiId, setKpiId] = useState<string>();

    // let [detailKPI, setDetailKPI] = useState<OptionKPIModel>();
    let [listKPI, setListKPI] = useState<OptionKPIModel[]>([]);


    useEffect(() => {
        if (isOpen)
            KPI_API.getKPIs({ page: 1, page_size: 1000, type: 2, status: 1 }).then((res) => {
                if (res.Status) {
                    setListKPI(res.Data.data);
                }
            })
    }, [isOpen])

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
            kpi_sale_id: kpiId,
            start_date: date.format('YYYY-MM-DD'),
        }
        showLoading();
        let res = await KPI_API.updateGroupKPI(group.id, param);
        hideLoading();
        if (res.Status) {
            Toast(t('update_kpi_success'), "success");
            close();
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
                        <span className='text-llg text-black font-medium'>{t('update_kpi_group')}</span>
                        <button onClick={close}>
                            <IconBase icon='close-outline' size={20} color={Colors.black} />
                        </button>
                    </div>
                </div>
                <div className='w-full h-full flex flex-col p-4 pb-0 overflow-y-auto'>
                    <ItemViewGroup group={group} />
                    <div className='flex flex-row'>
                        <div className="w-1/2  flex flex-col border-r p-3 pl-0 space-y-5">
                            <div className="flex flex-col space-y-2">
                                <span className="font-medium text-llg">{t("kpi_now")}</span>
                                <span className="font-medium text-lmd">{group?.kpi_sale?.name}</span>
                                {group?.kpi_sale?.criterias?.map((criteria, index) =>
                                    <div key={index} className="text-gray-700 text-lmd flex flex-row items-center justify-between">
                                        <span>{criteria.criteria_name}: {currencyFormat(criteria.target_mark)} {index === 0 ? CURRENCY_MONEY.VND : ""}</span>
                                        <span>{criteria.proportion}%</span>
                                    </div>
                                )}
                            </div>
                        </div>
                        <div className="w-1/2 flex flex-col space-y-2 p-3 pr-0">
                            <span className="font-medium text-llg">{t("kpi_new")}</span>
                            <div className="flex flex-row space-x-2 text-gray-900">
                                <span>{t("apply_date")}:</span>
                                <div className="border-b">
                                    <DatePickerAnt format="DD/MM/YYYY"
                                        minimumDate={moment()}
                                        value={date}
                                        onChange={(value) => setDate(moment(value))}
                                    />
                                </div>
                            </div>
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
                                <div className="border-b">
                                    {kpiId ?
                                        <span>{listKPI.find(x => String(x.id) === kpiId)?.name}</span>
                                        :
                                        <span className="text-gray-400">{t("select_kpi")}</span>
                                    }
                                </div>
                            </Dropdown>
                        </div>
                    </div>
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
