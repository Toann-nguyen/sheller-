import { ROLE } from "core-assets";
import { checkPermissionRole } from "core-common";
import { AccountantScreentType, POPUP_CREATE_SCREEN_TYPE } from "core-model";
import { CreatePlanningReceiptBillProvider, CreateReceiptBillProvider, WarehosuePrintBillProvider, useManagementAccountantBillsContext } from "core-modules";
import { observer } from "mobx-react";
import moment from "moment";
import { useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";
import { ButtonAdd, ButtonBase, CollapseExtend, DatePickerCustom, IconBase } from "web-components";
import { CreatePlanningReceiptBill } from "./planning-receip-tbill/create-planning-receipt-bill";
import { CreateReceiptBill } from "./planning-receip-tbill/create-receipt-bill";

export const AccountantBillHeader = observer(() => {
    const [t, i18n, ready] = useTranslation('accountant', { keyPrefix: 'list' });
    const { filter, tabActive, isCreateOrUpdate, setCreateOrUpdate, activeOpenScreen, setActiveOpenScreen } = useManagementAccountantBillsContext();
    const isAccountant = checkPermissionRole(ROLE.ROLE_TYPE_OWS_ACCOUNTANT)
    const divRef = useRef<HTMLDivElement>(null)
    useEffect(() => {
        if (isCreateOrUpdate) {
            setTimeout(() => {
                divRef.current?.scrollIntoView({ block: 'center', behavior: 'smooth' });
            }, 200)
        }
    }, [isCreateOrUpdate])

    const returnDateString = () => {
        if (tabActive == AccountantScreentType.REJECT) return t("deadline")
        else {
            return t('pay_date')
        }
    }

    return (
        <div className="flex flex-col w-full">
            {!isCreateOrUpdate && <div className="w-full h-12 flex flex-row flex-none items-center justify-between px-3 border-b">
                <span className="text-lg font-medium">{t("collect_money")}</span>
                <div className="flex flex-row space-x-2 items-center">
                    {tabActive !== AccountantScreentType.DEADLINE_OVERDUE &&
                        <div className="flex flex-row items-center space-x-3 justify-center bg-gray-50 px-3 py-1">
                            <button className="space-x-1">
                                <IconBase icon="manufacturingday-outline" size={14} />
                                <span className="text-lmd font-medium">{returnDateString()}</span>
                            </button>
                            <DatePickerCustom
                                onChange={(start, end) => {
                                    filter!.start = start.format('DD-MM-YYYY');
                                    filter!.end = end.format('DD-MM-YYYY');
                                }}
                                startDate={moment(filter!.start, 'DD-MM-YYYY')}
                                endDate={moment(filter!.end, 'DD-MM-YYYY')}
                            />
                        </div>
                    }
                    {!isAccountant && <ButtonBase
                        onClick={() => {
                            setCreateOrUpdate(true)
                            setActiveOpenScreen(POPUP_CREATE_SCREEN_TYPE.PLANNING_BILL)
                        }
                        }
                        label={t("add_planning") || ""}
                        template="ActionBlueOutline"
                        iconLeft="print-outline" size="xs"
                    />}
                    {isAccountant && <ButtonAdd
                        menus={[
                            {
                                key: '1',
                                label: t('add_planning'),
                                onClick: (e) => {
                                    setCreateOrUpdate(true)
                                    setActiveOpenScreen(POPUP_CREATE_SCREEN_TYPE.PLANNING_BILL)
                                }
                            },
                        ]} onClick={() => {
                            setCreateOrUpdate(true)
                            setActiveOpenScreen(POPUP_CREATE_SCREEN_TYPE.TEMP_BILL)
                        }}
                        label={t("add_bills")!} template="ActionBlueOutline"
                        iconLeft="add-outline" size="xs"
                    />}
                </div>
            </div>}
            <WarehosuePrintBillProvider>
                <CreatePlanningReceiptBillProvider>
                    <CreateReceiptBillProvider>
                        <CollapseExtend isOpen={!!isCreateOrUpdate}>
                            <div ref={divRef}>
                                {
                                    activeOpenScreen === POPUP_CREATE_SCREEN_TYPE.PLANNING_BILL &&
                                    <CreatePlanningReceiptBill />
                                }
                                {
                                    activeOpenScreen === POPUP_CREATE_SCREEN_TYPE.TEMP_BILL &&
                                    <CreateReceiptBill />
                                }
                            </div>
                        </CollapseExtend>
                    </CreateReceiptBillProvider>
                </CreatePlanningReceiptBillProvider>
            </WarehosuePrintBillProvider>
        </div>
    );
})