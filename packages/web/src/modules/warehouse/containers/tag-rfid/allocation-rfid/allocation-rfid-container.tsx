import { Tabs } from "antd";
import classNames from "classnames";
import { useAllocationRFIDContext } from "core-modules";
import { ActionCheckRFIDType } from "core-server";
import { AllocationOption, AllocationRFIDStep } from "core/src/based/servers/params/allocation-rfid.param";
import { observer } from "mobx-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { AllocationCodeRFID } from "src/modules/warehouse/components/rfid/allocation-rfid/allocation-code-rfid";
import { AllocationConfigRFID } from "src/modules/warehouse/components/rfid/allocation-rfid/allocation-config";
import { AllocationFooterRFIDProduct } from "src/modules/warehouse/components/rfid/allocation-rfid/allocation-footer-rfid-product";
import { AllocationFooterRFIDTag } from "src/modules/warehouse/components/rfid/allocation-rfid/allocation-footer-rfid-tag";
import { AllocationHeaderRFID } from "src/modules/warehouse/components/rfid/allocation-rfid/allocation-header-rfid";
import { AllocationOptionRFID } from "src/modules/warehouse/components/rfid/allocation-rfid/allocation-option";
import { AllocationUploadFileRFID } from "src/modules/warehouse/components/rfid/allocation-rfid/allocation-upload-file";
import { AllocationInformationRFID } from "../../../components/rfid/allocation-rfid/allocation-information";
import { AllocationListProductRFIDStep1 } from "./allocation-list-product-rfid-step1";
import { AllocationListProductRFIDStep3 } from "./allocation-list-product-rfid-step3";
import { AllocationListTagRFIDScanCheck } from "./allocation-list-tag-rfid-scan-check";
import { AllocationListTagRFIDStep1 } from "./allocation-list-tag-rfid-step-1";
import { AllocationListTagRFIDStepDone } from "./allocation-list-tag-rfid-step-done";

export const AllocationRFIDContainer = observer(() => {
    const { data } = useAllocationRFIDContext();
    const [t] = useTranslation("tag-rfid", { keyPrefix: "allocation" });
    const [activeIndex, setActiveIndex] = useState<number>(0);
    const dataTab = [
        {
            id: 0,
            name: t("tag_id"),
        },
        {
            id: 1,
            name: t("document"),
        },
    ]
    console.log('data.step', data.step)

    return <div className="flex flex-col">
        <AllocationHeaderRFID />
        <AllocationCodeRFID />
        <div className="flex flex-row gap-x-10">
            <AllocationInformationRFID />
            <AllocationOptionRFID />
            <AllocationConfigRFID />
        </div>

        <Tabs
            hideAdd
            tabBarStyle={{ marginBottom: 0, paddingInline: 0, paddingBottom: 0, height: 28 }}
            onChange={(index) => setActiveIndex(Number(index))}
            tabBarGutter={0}
            renderTabBar={({ onTabClick }) =>
                <div className="flex flex-row items-start justify-between border-b">
                    <div className="flex flex-row">
                        {dataTab.map((item, index) =>
                            <button onClick={(e) => onTabClick(String(item.id), e)}
                                className={classNames('flex flex-row items-center space-x-1 px-3 border-b ',
                                    { " border-blue-600": activeIndex === index },
                                    { " border-transparent": activeIndex !== index }
                                )}>
                                <span className={classNames('font-normal', { "text-blue-600": activeIndex === item.id })}>{item.name}</span>
                            </button>
                        )}
                    </div>
                </div>
            }
        >
            <Tabs.TabPane
                tab={
                    <div className={classNames('flex flex-row items-center space-x-1 px-3 ', { "border-b-2 rounded border-blue-600": activeIndex === 0 })}>
                        <span className={classNames('font-normal', { "text-blue-600": activeIndex === 0 })}>{t("tag_id")}</span>
                    </div>
                }
                key={String(0)}
            >
                {data.type === AllocationOption.RFID &&
                    <>
                        {data.step !== AllocationRFIDStep.SUCCESS && data.actionCheck !== ActionCheckRFIDType.NEXT &&
                            <AllocationListTagRFIDScanCheck />
                        }
                        {data.step !== AllocationRFIDStep.SUCCESS && data.actionCheck === ActionCheckRFIDType.NEXT &&
                            <AllocationListTagRFIDStep1 />
                        }
                        {data.step === AllocationRFIDStep.SUCCESS &&
                            <AllocationListTagRFIDStepDone />
                        }

                    </>

                }
                {data.type === AllocationOption.PRODUCT &&
                    <>
                        {data.step == AllocationRFIDStep.ADD &&
                            <AllocationListProductRFIDStep1 />
                        }
                        {/* {data.step == 2 &&
                            <AllocationListProductRFIDStep2 />
                        } */}
                        {data.step == AllocationRFIDStep.SUCCESS &&
                            <AllocationListProductRFIDStep3 />
                        }
                    </>
                }
            </Tabs.TabPane>
            <Tabs.TabPane
                tab={
                    <div className={classNames('flex flex-row items-center space-x-1 px-3 ', { "border-b-2 rounded border-blue-600": activeIndex === 1 })}>
                        <span className={classNames('font-normal', { "text-blue-600": activeIndex === 1 })}>{t("document")}</span>
                    </div>
                }
                key={String(1)}
            >
                <AllocationUploadFileRFID />
            </Tabs.TabPane>
        </Tabs>

        {data.type === AllocationOption.RFID &&
            <AllocationFooterRFIDTag />
        }
        {data.type === AllocationOption.PRODUCT &&
            <AllocationFooterRFIDProduct />
        }
    </div>
})