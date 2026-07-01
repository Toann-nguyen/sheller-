import { dataAreaActivityAgency } from "core-assets";
import { TYPE_LEVEL_AGENCY } from "core-model";
import { useCreateAccountAgencyContext } from "core-modules";
import { observer } from "mobx-react";
import moment from "moment";
import { useTranslation } from "react-i18next";
import { FooterCreateAccountAgencyStep1 } from "src/modules/distribution/components/account-agency/create-account-agency/footer-create-account-agency-step-1";
import { CheckBox, DatePickerAnt, RadioGroup } from "web-components";
import { DropdownPickContractSubject } from "./drop-down-pick-contract/dropdown-pick-contract-subject";
import { SelectPolicyDistribution } from "./select-policy-distribution";



interface IProps {
    step: number;
    setStep: (step: number) => void;
    context: any;
}

export const CreateAccountAgencyStep1 = observer(({
    step,
    setStep,
    context
}: IProps) => {
    const [t] = useTranslation('distribution-account-agency')

    const { data } = useCreateAccountAgencyContext();
    console.log('data acc', data.account)
    return (
        <div>
            <div className="">
                <div className="flex p-3 w-full gap-4">
                    <div className="flex flex-col flex-1 min-h-[234px]">
                        <DropdownPickContractSubject />
                        {data.err_user_type && !data.user_type && (
                            <span className="text-llg text-gray-500 m-auto">{t(`${data.err_user_type}`)}</span>
                        )}

                    </div>
                    <div className="w-[355px] min-h-[234px] bg-gray-50 p-3">
                        <span className="block font-medium text-llg">{t('create_account_agency')}</span>
                        <div className="w-[297px] mt-4 flex items-center justify-center py-4 mx-auto font-medium text-2xl text-gray-900 bg-orange-100">
                            <span className="">{t('id')} 2024130512345</span>
                        </div>
                        <div className="flex gap-2 mt-5">
                            <span className="">{t('account')}</span>
                            <div className="flex flex-col flex-1">
                                <input type="text"
                                    placeholder={t('placeholder_account') || ''}
                                    className="flex-1 bg-transparent outline-none border-b text-gray-500"
                                    value={data.account ?? ''}
                                    onChange={(e) => data.account = e.target.value}
                                />
                                {data.err_account && !data.account && (<span className="text-red-300">{t(`${data.err_account}`)}</span>)}
                            </div>
                        </div>
                        <div className="flex gap-2 mt-1">
                            <span className="flex">{t('password')}</span>
                            <div className="flex flex-col flex-1">
                                <input className="flex-1 bg-transparent outline-none border-b text-gray-500"
                                    type="password"
                                    placeholder={t('placeholder_password') || ''}
                                    value={data.password ?? ''}
                                    onChange={(e) => data.password = e.target.value} />
                                {data.err_password && !data.password && <span className="text-red-300">{t(`${data.err_password}`)}</span>}
                            </div>
                        </div>
                    </div>
                </div>

                <div className="px-3 pb-4">
                    <div className="flex gap-1">
                        <span>{t('level_agency')}</span>
                        <div className="flex flex-col">
                            <RadioGroup
                                className=""
                                size="xs"
                                value={Array.isArray(data.level_agency) ? data.level_agency[0] : data.level_agency}
                                data={[{ value: TYPE_LEVEL_AGENCY.CTV_BROKERAGE, label: t("level_ctv_brokerage") },
                                { value: TYPE_LEVEL_AGENCY.CTV_RETAIL, label: t("level_ctv_retail") },
                                { value: TYPE_LEVEL_AGENCY.BROKER_AGENT, label: t("level_broker_agent") },
                                { value: TYPE_LEVEL_AGENCY.DISTRIBUTION_AGENT, label: t("level_distribution_agent") },
                                ]}
                                onChange={(value) => data.level_agency = value}
                            />
                            <div className="flex gap-4">
                                <RadioGroup
                                    size="xs"
                                    value={Array.isArray(data.level_agency) ? data.level_agency[0] : data.level_agency}
                                    data={[{ value: TYPE_LEVEL_AGENCY.BROKER_AND_DISTRIBUTION, label: t("level_broker_and_distribution") },
                                    { value: TYPE_LEVEL_AGENCY.DISTRIBUTOR, label: t("level_distributor") },
                                    { value: TYPE_LEVEL_AGENCY.AGENCY_ONE, label: t("level_agency_one") },
                                    ]}
                                    onChange={(value) => data.level_agency = value}
                                />
                                <button>
                                    <span className="text-blue-400">{t('other')}</span>
                                </button>
                            </div>
                            {data.err_level_agent && !data.level_agency && <span className=" ml-2 text-red-300">{t(`${data.err_level_agent}`)}</span>}
                        </div>
                    </div>
                    <div className="flex mt-2 ml-10">
                        <span className="">{t('area_activity')}</span>
                        <div className="flex flex-col">
                            <div className="flex gap-4">
                                {
                                    dataAreaActivityAgency.map((item, index) => {
                                        return (
                                            <CheckBox
                                                key={index}
                                                size="md"
                                                checked={data?.area_activity?.includes(item.id)}
                                                label={t(item?.label)}
                                                onChange={() => {
                                                    if (data?.area_activity?.includes(item.id)) {
                                                        data!.area_activity = data?.area_activity?.filter(it => it !== item.id)
                                                    } else {
                                                        data!.area_activity = [...data?.area_activity || [], item.id]
                                                    }
                                                }}
                                                primary={true}
                                            />
                                        )
                                    })
                                }
                                <button>
                                    <span className="text-blue-400">{t('other')}</span>
                                </button>

                            </div>
                            {data.err_area_activity && (data.area_activity?.length == 0) && <span className="ml-2 text-red-300">{t(`${data.err_area_activity}`)}</span>}

                        </div>
                    </div>

                    <div className="flex ml-6 gap-5">
                        <div className="flex gap-2">
                            <span>{t('policy_distribution')}</span>
                            <div className="flex flex-col">
                                <SelectPolicyDistribution />
                                {data.err_policy_agent && !data.policy_distribution  && <span className="text-red-300">{t(`${data.err_policy_agent}`)}</span>}
                            </div>
                        </div>
                        <div className="flex">
                            <span>{t('apply')}</span>

                            <DatePickerAnt
                                onChange={(value?: moment.Moment | undefined) => {
                                    data.apply_start_date = String(value);
                                }}
                                format={"DD/MM/YYYY"}
                                placeholder={''}
                                value={data?.apply_start_date ? moment(data?.apply_start_date) : undefined}
                                className=""
                            />
                            <span>-</span>
                            <div className="flex flex-col">
                                <div className="flex">
                                    <DatePickerAnt
                                        onChange={(value?: moment.Moment | undefined) => { 
                                            data.apply_end_date = value?.toISOString()
                                            if (data?.apply_end_date) {
                                                data!.is_apply_date_undefined = false;
                                            }
                                        }}
                                        format={"DD/MM/YYYY"}
                                        placeholder={'dd/mm/yyyy'}
                                        value={data?.apply_end_date ? moment(data?.apply_end_date) : undefined}
                                        className=""
                                    />
                                    <CheckBox
                                        size="md"
                                        label={t('undetermined')}
                                        primary={true}
                                        checked={data?.is_apply_date_undefined}
                                        onChange={() => {
                                            data!.is_apply_date_undefined = !data?.is_apply_date_undefined
                                            if (data?.is_apply_date_undefined) {
                                                data!.apply_end_date = '';
                                            }
                                        }}
                                    />
                                </div>
                                {data.err_apply_date && (!data.apply_end_date && !data.is_apply_date_undefined) && <span className="text-red-300">{t(`${data.err_apply_date}`)}</span>}
                            </div>
                        </div>



                    </div>

                </div>
            </div>
            <FooterCreateAccountAgencyStep1 context={context} />
        </div>

    )
})