import { mdiRadioboxBlank, mdiRadioboxMarked } from "@mdi/js";
import Icon from "@mdi/react";
import { CURRENCY_MONEY } from "core-assets";
import { currencyFormat, currencyFormatToInt } from "core-common";
import { CONTRACT_EXPORT_INVOICE_TIMES, CONTRACT_EXPORT_VAT_INVOICE_OPTION, IS_EXPORT_VAT_INVOICE } from "core-model";
import { useCreateContractssContext } from "core-modules";
import { VATExportTimesDetail } from "core-server";
import { observer } from "mobx-react";
import moment from "moment";
import { useRef } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { ButtonIcon, DatePickerAnt, IconBase, RadioGroup } from "web-components";
import { SelectAddressTaxModal } from "./vat-container/select-address-tax-modal";

export const BillVATTab = observer(() => {
    const { data } = useCreateContractssContext()
    const taxModalRef = useRef<any>()
    const [t, i18n, ready] = useTranslation('contracts');

    const dataOptionExportInvoice = [
        {
            value: IS_EXPORT_VAT_INVOICE.YES,
            label: t("yes")
        },
        {
            value: IS_EXPORT_VAT_INVOICE.NO,
            label: t("no")
        },
    ]

    const dataExportTime = [
        {
            type: CONTRACT_EXPORT_INVOICE_TIMES.ONE,
            name: t("export_one"),
        },
        {
            type: CONTRACT_EXPORT_INVOICE_TIMES.MULTIPLE,
            name: t("export_more"),
        },
    ]

    const dataMutipleExportOption = [
        {
            type: CONTRACT_EXPORT_VAT_INVOICE_OPTION.BEFORE_PERIOD_CIRCLE,
            name: t("befoce_cycle"),
        },
        {
            type: CONTRACT_EXPORT_VAT_INVOICE_OPTION.AT_SPECIAL_DATE,
            name: t("in_detail"),
        },
    ]

    console.log(data.is_export_vat_invoince, "vat")

    return (
        <div className="w-full flex flex-col py-4 px-3 space-y-2.5">
            <div className="flex items-center flex-row space-x-2">
                <span className="font-medium">{t('export_vat')}:</span>
                <RadioGroup
                    primary
                    value={data.is_export_vat_invoince}
                    onChange={(values) => data.is_export_vat_invoince = values}
                    data={dataOptionExportInvoice}
                />
            </div>
            {
                data.is_export_vat_invoince == IS_EXPORT_VAT_INVOICE.YES &&

                <>
                    {data.export_vat_adress ?
                        <div className="flex flex-row bg-gray-50 p-3">
                            <div
                                onClick={() => taxModalRef.current.open()}
                                className="w-full flex flex-col">
                                <span className="font-medium">{data.export_vat_adress.phone_number} - {data.export_vat_adress.business_name}</span>
                                <span>{data.export_vat_adress.address}, {data.export_vat_adress.ward}, {data.export_vat_adress.district}, {data.export_vat_adress.province}</span>
                            </div>
                            <div className="flex-none items-center flex">
                                <button
                                    className="text-blue-300"
                                    onClick={() => taxModalRef.current.open()}
                                >{t("change")}</button>
                            </div>
                        </div>
                        :
                        <div
                            onClick={() => taxModalRef.current.open()}
                            className="w-full h-[62px] border-2 border-blue-600 border-dashed flex items-center justify-center cursor-pointer">
                            <span className="text-blue-600">{t("select_address_vat")}</span>
                        </div>
                    }

                </>
            }
            {
                data.is_export_vat_invoince == IS_EXPORT_VAT_INVOICE.YES &&
                <div className="flex flex-col space-y-1">
                    {dataExportTime.map((item, index) =>
                        <div key={index}>
                            <button
                                className="flex flex-row items-center"
                                onClick={() => {
                                    data!.vat_export_times_type = item.type
                                }}
                            >
                                <Icon path={data?.vat_export_times_type === item.type ? mdiRadioboxMarked : mdiRadioboxBlank}
                                    size={"14px"}
                                    color={data?.vat_export_times_type === item.type ? Colors.blue[700] : Colors.gray[400]}
                                    style={{ marginRight: 8 }}
                                />
                                <span>{item.name}</span>
                                {data?.vat_export_times_type == CONTRACT_EXPORT_INVOICE_TIMES.ONE && item.type == CONTRACT_EXPORT_INVOICE_TIMES.ONE &&
                                    <div className="flex flex-row">
                                        <div onClick={(e) => e.stopPropagation()}>
                                            <DatePickerAnt
                                                clearIcon={true}
                                                format="DD/MM/YYYY"
                                                placeholder={t("enter_date")!}
                                                minimumDate={moment().add('day', 1)}
                                                value={data?.once_period_export_date ? moment(data?.once_period_export_date) : undefined}
                                                onChange={(date) => {
                                                    data.once_period_export_date = date
                                                }}
                                            />
                                        </div>
                                    </div>
                                }
                            </button>
                        </div>
                    )}
                    {
                        data!.vat_export_times_type == CONTRACT_EXPORT_INVOICE_TIMES.MULTIPLE &&
                        <div className="flex flex-col pl-[14px] space-y-1">
                            {dataMutipleExportOption.map((item, index) =>
                                <div key={index}>
                                    <button
                                        className="flex flex-row items-center"
                                        onClick={() => {
                                            data!.vat_mutiple_export_options = item.type
                                        }}
                                    >
                                        <Icon path={data?.vat_mutiple_export_options === item.type ? mdiRadioboxMarked : mdiRadioboxBlank}
                                            size={"14px"}
                                            color={data?.vat_mutiple_export_options === item.type ? Colors.blue[700] : Colors.gray[400]}
                                            style={{ marginRight: 8 }}
                                        />
                                        {item.type == CONTRACT_EXPORT_VAT_INVOICE_OPTION.BEFORE_PERIOD_CIRCLE &&
                                            <div className="flex flex-row space-x-2">
                                                <span className="">{item.name}:</span>
                                                <input
                                                    value={((data.number_days_before_pay))}
                                                    className="outline-none w-10 font-medium border-b focus: focus:border-blue-300 border-gray-100 text-right"
                                                    onChange={(e) => {
                                                        data.number_days_before_pay = isNaN((e.target.value) as any) ? "0" : e.target.value
                                                    }}
                                                />
                                                <span>{t("day_unit")}</span>
                                            </div>
                                        }
                                        {item.type == CONTRACT_EXPORT_VAT_INVOICE_OPTION.AT_SPECIAL_DATE &&
                                            <div className="flex flex-row">
                                                <span className="mr-2">{item.name}:</span>
                                            </div>
                                        }
                                    </button>
                                </div>
                            )}
                            {data!.vat_mutiple_export_options == CONTRACT_EXPORT_VAT_INVOICE_OPTION.AT_SPECIAL_DATE &&
                                <div className="flex flex-col">
                                    {data.vat_export_times.map((vat, index) =>
                                        <div className="flex flex-row items-center space-x-2" key={index}>
                                            <span>{t("time_count")}{index + 1}:</span>
                                            <div>
                                                <DatePickerAnt
                                                    clearIcon={true}
                                                    format="DD/MM/YYYY"
                                                    placeholder={t("enter_date")!}
                                                    minimumDate={moment().add('day', 1)}
                                                    value={vat.date ? moment(vat.date) : undefined}
                                                    onChange={(date) => {
                                                        vat.date = date!
                                                    }}
                                                />
                                            </div>
                                            <input
                                                value={currencyFormat((vat.vat_total))}
                                                className="outline-none w-[100px] font-medium border-b focus: focus:border-blue-300 border-gray-100 text-right"
                                                onChange={(e) => {
                                                    vat.vat_total = isNaN(currencyFormatToInt(e.target.value) as any) ? "0" : e.target.value
                                                }}
                                            />
                                            <span>{CURRENCY_MONEY.VND}</span>
                                            <ButtonIcon
                                                size="xxs"
                                                icon="delete-outline"
                                                onClick={() => {
                                                    data.vat_export_times = data.vat_export_times.filter(el => el !== vat)
                                                }}
                                            />
                                        </div>
                                    )}
                                    <div
                                        className="cursor-pointer"
                                        onClick={() => {
                                            data.vat_export_times.push(new VATExportTimesDetail())
                                        }}
                                    >
                                        <IconBase
                                            size={14}
                                            color={Colors.blue[300]}
                                            icon="add-outline"
                                        />
                                        <span className="underline text-blue-300">{t("add")}</span>
                                    </div>
                                </div>
                            }
                        </div>
                    }
                </div>
            }
            <SelectAddressTaxModal ref={taxModalRef} />
        </div>
    )
})