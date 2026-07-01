import { Dropdown, Modal } from "antd";
import { CURRENCY_MONEY } from "core-assets";
import { currencyFormat, getColorFromId } from "core-common";
import { AllocateKPIModel } from "core-model";
import { AllocateKPIForSalesContextType } from "core-modules";
import { observer } from "mobx-react";
import moment from "moment";
import { useContext, useReducer, useRef } from "react";
import { useTranslation } from "react-i18next";
import { hideLoading, showLoading } from "web-common";
import { CheckBox, IconBase, Toast } from "web-components";
import { StaffUseCase } from "../../../../../../core/src/modules/employee/usecase";
import { ModalUpdateAllocateKPI } from "../../containers/allocate-kpi/modal-update-allocate-kpi/modal-update-allocate-kpi";
import { ModalUpdateLevelKPIForSale } from "../../containers/allocate-kpi/modal-update-level-kpi-for-sale/modal-update-level-kpi-for-sale";
const { confirm } = Modal;
interface IProps {
    item: AllocateKPIModel;
    context?: any;
}

export const ItemAllocateKPI = observer(({ item, context }: IProps) => {
    const [t] = useTranslation("kpi", { keyPrefix: "allocate" });
    const { dataSelect, setDataSelect } = useContext(context) as AllocateKPIForSalesContextType;
    const updateKPIref = useRef<any>(null);
    const updateLevelKPISaleref = useRef<any>(null);
    const [, forceUpdate] = useReducer(x => x + 1, 0);

    // const onCheckRoute = () => {
    //     if (!item.status) {
    //         navigate("/sale/meetup/" + item.id);
    //     } else {
    //         navigate(`/sale/meetup/${item.id}/detail`)
    //     }
    // }


    const onCallBlockAccount = async () => {
        showLoading();
        item.is_active = 0;
        const uc = new StaffUseCase()
        let res = await uc.updatelUser(item as any);
        hideLoading();
        if (res.Status) {
            Toast(t('update_block_account_success'), 'success');
            forceUpdate();
        } else {
            Toast(res.Message, 'error');
        }
    }

    const onBlockAccount = () => {
        confirm({
            title: t('block_account'),
            content: t('block_account_content'),
            onOk() {
                console.log('OK');
                onCallBlockAccount();
            },
            onCancel() {
                console.log('Cancel');
            },
        });
    }

    const onCallUnBlockAccount = async () => {
        showLoading();
        item.is_active = 1;
        const uc = new StaffUseCase()
        let res = await uc.updatelUser(item as any);
        hideLoading();
        if (res.Status) {
            Toast(t('update_unblock_account_success'), 'success');
            forceUpdate();
        } else {
            Toast(res.Message, 'error');
        }
    }

    const onUnBlockAccount = () => {
        confirm({
            title: t('unblock_account'),
            content: t('unblock_account_content'),
            onOk() {
                console.log('OK');
                onCallUnBlockAccount();
            },
            onCancel() {
                console.log('Cancel');
            },
        });
    }


    return <div className="relative flex flex-row w-full p-3 space-x-3 border-b hover:shadow-lg">
        <CheckBox size='xs'
            checked={!!dataSelect.find(x => x.id === item.id)}
            primary
            onChange={() => {
                if (dataSelect.find(x => x.id === item.id)) {
                    setDataSelect([...dataSelect.filter(x => x.id !== item.id)])
                } else {
                    setDataSelect([...dataSelect, item]);
                }
            }}
        />
        <div className={"w-[60px] h-[60px] justify-center items-center flex rounded-full text-white font-medium text-[36px] flex-none"}
            style={{ backgroundColor: getColorFromId(item.id!) }}
        >
            <span>{item.fullname?.charAt(0).toLocaleUpperCase()}</span>
        </div>
        <div className="flex flex-col space-y-1 w-1/2">
            <span className="font-medium">{item.fullname} ({item.username}) - {item.position}</span>
            <div className="flex flex-row space-x-2">
                <IconBase icon="clock-outline" size={16} color={"currentColor"} />
                <span className="text-lmd">{t("join_date")}: {moment(item.join_date).isValid() ? moment(item.join_date).format('DD/MM/YYYY') : item.join_date}</span>
            </div>
            <div className="flex flex-row space-x-2">
                <IconBase icon="clock-outline" size={16} color={"currentColor"} />
                <span className="text-lmd">{t("official_day")}: {moment(item.official_date).isValid() ? moment(item.official_date).format('DD/MM/YYYY') : item.official_date}</span>
            </div>
            <div className="flex flex-row space-x-2">
                <IconBase icon="id-outline" size={16} color={"currentColor"} />
                <span className="text-lmd">{t("staff_code")}: {item.user_code}</span>
            </div>
        </div>
        <div className="flex flex-col space-y-1 w-1/4">
            <span className="font-medium h-5">{" "}</span>
            <div className="flex flex-row space-x-2">
                <IconBase icon="target-outline" size={16} color={"currentColor"} />
                <span className="text-lmd">{t("revenue_target")}: {currencyFormat(item.kpi?.revenue_target || 0)} {CURRENCY_MONEY.VND}</span>
            </div>
            <div className="flex flex-row space-x-2">
                <IconBase icon="level-outline" size={16} color={"currentColor"} />
                <span className="text-lmd">{item.level?.level_name}</span>
            </div>
            <div className="flex flex-row space-x-2">
                <IconBase icon="KPI-outline" size={16} color={"currentColor"} />
                <span className="text-lmd">{item.kpi?.name}</span>
            </div>
        </div>
        <div className="flex flex-col justify-center items-center w-1/4">
            {item.is_active === 1 &&
                <div className="px-3 py-1 bg-blue-50 text-blue-600 rounded-full">
                    <span className="text-lmd font-medium">{t("active")}</span>
                </div>
            }
            {item.is_active === 0 &&
                <div className="px-3 py-1 bg-red-50 text-red-400 rounded-full">
                    <span className="text-lmd font-medium">{t("inactive")}</span>
                </div>
            }
            <Dropdown
                trigger={['click']}
                menu={{
                    items: [
                        {
                            key: "0",
                            label: t("update_kpi"),
                            onClick: () => updateKPIref.current?.open()
                        },
                        {
                            key: "1",
                            label: t("update_level"),
                            onClick: () => updateLevelKPISaleref.current?.open()
                        },
                        {
                            key: "2",
                            label: item.is_active === 1 ? t("block_account") : t('unblock_account'),
                            onClick: () => item.is_active === 1 ? onBlockAccount() : onUnBlockAccount()
                        },
                    ]
                }}
            >
                <button className="absolute right-3 top-3">
                    <IconBase icon="more-2" size={16} color={"currentColor"} />
                </button>
            </Dropdown>
        </div>
        <ModalUpdateAllocateKPI ref={updateKPIref} item={item} />
        <ModalUpdateLevelKPIForSale ref={updateLevelKPISaleref} item={item} />
    </div >
})