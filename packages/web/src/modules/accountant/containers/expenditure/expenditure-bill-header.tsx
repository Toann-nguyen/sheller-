import { POPUP_CREATE_EXPENDITURE_TYPE } from "core-model";
import { CreateExpenditureBillProvider, CreatePlanningExpenditureBillProvider, WarehosuePrintBillProvider, useManagementExpenditureBillsContext } from "core-modules";
import { observer } from "mobx-react";
import { useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";
import { ButtonAdd, CollapseExtend } from "web-components";
import { CreateExpenseBill } from "./planning-expenditure-tbill/create-expense-bill";
import { CreatePlanningExpenditureBill } from "./planning-expenditure-tbill/create-planning-expense-bill";

export const ExpenditureBillHeader = observer(() => {
    const [t, i18n, ready] = useTranslation('accountant', { keyPrefix: 'list' });
    const { filter, tabActive, isCreateOrUpdate, setCreateOrUpdate, activeOpenScreen, setActiveOpenScreen } = useManagementExpenditureBillsContext();

    const divRef = useRef<HTMLDivElement>(null)
    useEffect(() => {
        if (isCreateOrUpdate) {
            setTimeout(() => {
                divRef.current?.scrollIntoView({ block: 'center', behavior: 'smooth' });
            }, 200)
        }
    }, [isCreateOrUpdate])


    return (
        <div className="flex flex-col w-full">
            {!isCreateOrUpdate && <div className="w-full h-12 flex flex-row flex-none items-center justify-between px-3 border-b">
                <span className="text-lg font-medium">{t("expenditure")}</span>
                <div className="flex flex-row space-x-2 items-center">
                    {/* {tabActive !== ExpenditureScreenType.DEADLINE_OVERDUE &&
                        <div className="flex flex-row items-center space-x-3 justify-center bg-gray-50 px-3 py-1">
                            <button className="space-x-1">
                                <span className="text-lmd font-medium">{t('expense_deadline')}</span>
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
                    } */}
                    <ButtonAdd
                        menus={[
                            {
                                key: '1',
                                label: t('expense_plan'),
                                onClick: (e) => {
                                    setCreateOrUpdate(true)
                                    setActiveOpenScreen(POPUP_CREATE_EXPENDITURE_TYPE.PLANNING_BILL)

                                }
                            },
                        ]} onClick={() => {
                            setCreateOrUpdate(true)
                            setActiveOpenScreen(POPUP_CREATE_EXPENDITURE_TYPE.TEMP_BILL)
                        }}
                        label={t("add_expense_bill")!} template="ActionBlueOutline"
                        iconLeft="add-outline" size="xs"
                    />
                </div>
            </div>}
            <WarehosuePrintBillProvider>
                <CreatePlanningExpenditureBillProvider>
                    <CreateExpenditureBillProvider>
                        <CollapseExtend isOpen={!!isCreateOrUpdate}>
                            <div ref={divRef}>
                                {
                                    activeOpenScreen === POPUP_CREATE_EXPENDITURE_TYPE.PLANNING_BILL &&
                                    <CreatePlanningExpenditureBill />
                                }
                                {
                                    activeOpenScreen === POPUP_CREATE_EXPENDITURE_TYPE.TEMP_BILL &&
                                    <CreateExpenseBill />
                                }
                            </div>
                        </CollapseExtend>
                    </CreateExpenditureBillProvider>
                </CreatePlanningExpenditureBillProvider>
            </WarehosuePrintBillProvider>
        </div>
    );
})