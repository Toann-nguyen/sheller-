import classNames from "classnames";
import { ACTION_HANDLE_DATA, DuplicationContactModel } from "core-model";
import { DuplicationContactContextType, DuplicationContactUseCase } from "core-modules";
import { observer } from "mobx-react";
import moment from "moment";
import { useContext, useState } from "react";
import { useTranslation } from "react-i18next";
import { ButtonAdd, ButtonBase, CollapseExtend, IconBase, RadioGroup, Toast } from "web-components";
import './modal-handle-data.css';
interface IProps {
    setOpenModal: (value: boolean) => void
    context: any
    item: DuplicationContactModel

}

export const ModalHandleErrorData = observer(({ setOpenModal, context, item }: IProps) => {
    const { t, i18n, ready } = useTranslation("filter-contact");
    const [isDetail, setIsdetail] = useState<boolean>(false);
    const [radioValues, setRadioValues] = useState(Array(item.duplication_leads?.length).fill(null));
    const { onRefresh, data } = useContext(context) as DuplicationContactContextType
    const [errAction, setErrAction] = useState(false)
    const [expandStates, setExpandStates] = useState(Array(item.duplication_leads?.length).fill(false));


    const onSubmitData = async () => {
        if (selectItem.length < item.duplication_leads!.length) {
            setErrAction(true)
        } else {
            let p = new DuplicationContactUseCase();
            let res = await p.postHandleData(item.id, selectItem)
            if (res.status) {
                Toast(t("handle_success"), 'success')
                onRefresh()
                setOpenModal(false)
            } else {
                Toast(t("handle_error"), 'error')
            }
        }
    }
    const selectedItemsArray = item.duplication_leads!.map((lead, index) => ({
        handle_duplication_option: radioValues[index],
        old: lead.old,
        new: lead.new
    }))
    const selectItem = selectedItemsArray.filter(item => item.handle_duplication_option !== null);

    const handleSetAllRadioValuesToOne = () => {
        const updatedRadioValues = radioValues.map(() => 1);
        setRadioValues(updatedRadioValues);
    }
    const handleSetAllRadioValuesTo2 = () => {
        const updatedRadioValues = radioValues.map(() => 2);
        setRadioValues(updatedRadioValues);
    }
    const handleSetAllRadioValuesTo3 = () => {
        const updatedRadioValues = radioValues.map(() => 3);
        setRadioValues(updatedRadioValues);
    }
    const handleSetAllRadioValuesTo4 = () => {
        const updatedRadioValues = radioValues.map(() => 4);
        setRadioValues(updatedRadioValues);
    }
    const toggleCollapse = (index) => {
        const updatedExpandStates = [...expandStates];
        updatedExpandStates[index] = !updatedExpandStates[index];
        setExpandStates(updatedExpandStates);
    };

    return <div className="w-full p-3">
        <div className="flex flex-row justify-between p-2  border-b">
            <span className="font-medium text-llg">{t("handle_data")}</span>
            <button onClick={() => setOpenModal(false)}>
                <IconBase icon="close-outline" size="23px" />
            </button>
        </div>
        <div className="flex flex-row justify-between py-4 px-1 ">
            <span className="text-lxs">Có  <span className="font-medium"> {item.duplication_leads?.length}</span>  {t("label")}</span>
            <ButtonAdd label={t("overwrite_all_add")!} className=""
                onClick={() => { handleSetAllRadioValuesToOne() }}
                size="xs" template="ActionBlueOutline"
                menus={[
                    {
                        key: ACTION_HANDLE_DATA.HANDLE_DUPLICATION_OPTION_OVERRIDE,
                        label: t('overwrite_all'),
                        onClick: () => {
                            handleSetAllRadioValuesTo2()
                        }
                    },
                    {
                        key: ACTION_HANDLE_DATA.HANDLE_DUPLICATION_OPTION_IGNORE,
                        label: t('next_contact'),
                        onClick: () => {
                            handleSetAllRadioValuesTo3()
                        }
                    },
                    {
                        key: ACTION_HANDLE_DATA.HANDLE_DUPLICATION_OPTION_ADD_AS_NEW,
                        label: t('add_new_all'),
                        onClick: () => {
                            handleSetAllRadioValuesTo4()
                        }
                    },
                ]}
            />
        </div>
        <div className="w-full flex flex-row bg-gray-50 font-medium ">
            <div className="w-2/3 flex  ">
                <span className="w-1/2 border-r p-2 font-medium  ">{t("data_system")} </span>
                <div className="w-1/2 border-r p-2 flex flex-col">
                    <span className=" ">{t("data_enter_this_time")}</span>
                    <span className="text-lxs text-gray-500">(nhập vào: ...)</span>
                </div>
            </div>
            <div className={classNames("w-[390px] border-r p-2",
                { "w-[390px]": data.length > 2 && !isDetail || !isDetail == false },)}>
                {t("action")}
                <div>{errAction && <span className=" text-red-300 text-lxs"> Vui lòng không chọn thiếu </span>}</div>
            </div>
        </div>
        <div className="w-full overflow-y-auto max-h-[400px]">
            {item.duplication_leads && item.duplication_leads?.map((temp, index) =>
                <div key={index} className="w-full flex flex-row bg-gray-50 font-medium ">
                    <div className="w-2/3 flex">
                        <div className="w-1/2 flex flex-col border-b">
                            {temp.old?.length! > 0 ? temp.old?.map(p => <div className="w-full flex flex-col text-gray-700">
                                <div className="w-full  p-2 flex flex-col text-gray-700">
                                    <div className="w-full flex flex-row justify-between">
                                        <div className="flex flex-col">
                                            <span className="font-medium text-black">{p.fullname}</span>
                                            <span className="text-lsm">(lần cuối: {moment(p.lastest_update_at).format("HH:mm:ss DD/MM/YYYY")})</span>
                                        </div>
                                        <button onClick={() => toggleCollapse(index)}>
                                            {!expandStates[index] ? (
                                                <IconBase icon="arrowright" size={"16px"} color={"currentColor"} />
                                            ) : (
                                                <IconBase icon="arrowdown" size={"16px"} color={"currentColor"} />
                                            )}
                                        </button>
                                    </div>
                                    {p.phone_number && <div className={classNames(" space-x-1 flex items-center ", { "text-red-300 ": p.phone_number == temp.new?.phone_number })}>
                                        <IconBase icon="call-outline" size={"16px"} color={"currentColor"} />
                                        <span>{p.phone_number} </span>
                                    </div>}
                                    {p.phone_number2 &&
                                        <div className={classNames(" space-x-1 flex items-center ", { "text-red-300 ": p.phone_number2 == temp.new?.phone_number2 })}>
                                            <IconBase icon="call-outline" size={"16px"} color={"currentColor"} />
                                            <span>{p.phone_number2} </span>
                                        </div>}
                                    {p.phone_number3 &&
                                        <div className={classNames(" space-x-1 flex items-center ", { "text-red-300 ": p.phone_number3 == temp.new?.phone_number3 })}>
                                            <IconBase icon="call-outline" size={"16px"} color={"currentColor"} />
                                            <span>{p.phone_number3} </span>
                                        </div>}
                                    {p.email &&
                                        <div className={classNames(" space-x-1 flex items-center ", { "text-red-300 ": p.email == temp.new?.email })}>
                                            <IconBase icon="mail-outline" size={"16px"} color={"currentColor"} />
                                            <span>{p.email} </span>
                                        </div>}
                                    <CollapseExtend isOpen={expandStates[index]}>
                                        <div className="w-full flex flex-col">
                                            <div className="space-x-1 flex items-center">
                                                <IconBase icon="source-outline" size={"16px"} color={"currentColor"} />
                                                <span>{t("source")}: {p.source}</span>
                                            </div>
                                            <div className="space-x-1 flex items-center">
                                                <IconBase icon="channel-outline" size={"16px"} color={"currentColor"} />
                                                <span>{t("channel")}: { }</span>
                                            </div>
                                            <div className="space-x-1 flex items-center">
                                                <IconBase icon="database" size={"16px"} color={"currentColor"} />
                                                <span>{p.owarehouse?.name}</span>
                                            </div>
                                        </div>
                                    </CollapseExtend>

                                </div>
                            </div>) : <div className="w-1/2" />}
                        </div>


                        <div className="w-1/2  flex flex-col text-gray-700 border-b border-x">
                            <div className="w-full p-2 flex flex-col text-gray-700">
                                <div className="w-full flex flex-row justify-between">
                                    <div className="flex flex-col">
                                        <span className="font-medium text-black">{temp.new?.fullname}</span>
                                        <span className="text-lsm">(lần cuối: {moment(temp.new?.lastest_update_at).format('HH:mm:ss DD/MM/YYYY')})</span>
                                    </div>
                                    <button onClick={() => toggleCollapse(index)}>
                                        {!expandStates[index] ? (
                                            <IconBase icon="arrowright" size={"16px"} color={"currentColor"} />
                                        ) : (
                                            <IconBase icon="arrowdown" size={"16px"} color={"currentColor"} />
                                        )}
                                    </button>
                                </div>
                                {temp.new?.phone_number && <div className={classNames("space-x-1 flex items-center ", { "text-red-300": temp.old?.find(x => x.phone_number === temp.new?.phone_number) })} >
                                    <IconBase icon="call-outline" size={"16px"} color={"currentColor"} />
                                    <span>{temp.new?.phone_number} </span>
                                </div>}

                                {temp.new?.phone_number2 && <div className={classNames("space-x-1 flex items-center ", { "text-red-300": temp.old?.find(x => x.phone_number2 == temp.new?.phone_number2) })} >
                                    <IconBase icon="call-outline" size={"16px"} color={"currentColor"} />
                                    <span>{temp.new?.phone_number2} </span>
                                </div>}

                                {temp.new?.phone_number3 && <div className={classNames("space-x-1 flex items-center ", { "text-red-300": temp.old?.find(x => x.phone_number3 == temp.new?.phone_number3) })} >
                                    <IconBase icon="call-outline" size={"16px"} color={"currentColor"} />
                                    <span>{temp.new?.phone_number3} </span>
                                </div>}
                                {temp.new?.phone_number3 && <div className={classNames("space-x-1 flex items-center ", { "text-red-300": temp.old?.find(x => x.phone_number3 == temp.new?.phone_number3) })} >
                                    <IconBase icon="call-outline" size={"16px"} color={"currentColor"} />
                                    <span>{temp.new?.phone_number3} </span>
                                </div>}
                                {temp.new?.email && <div className={classNames("space-x-1 flex items-center ", { "text-red-300": temp.old?.find(x => x.email == temp.new?.email) })} >
                                    <IconBase icon="mail-outline" size={"16px"} color={"currentColor"} />
                                    <span>{temp.new?.email}</span>
                                </div>}
                                <CollapseExtend isOpen={expandStates[index]}>
                                    <div className="w-full flex flex-col">
                                        <div className="space-x-1 flex items-center">
                                            <IconBase icon="source-outline" size={"16px"} color={"currentColor"} />
                                            <span>{t("source")}: {temp.new?.source}</span>
                                        </div>
                                        <div className="space-x-1 flex items-center">
                                            <IconBase icon="channel-outline" size={"16px"} color={"currentColor"} />
                                            <span>{t("channel")}: </span>
                                        </div>
                                        <div className="space-x-1 flex items-center">
                                            <IconBase icon="database" size={"16px"} color={"currentColor"} />
                                            <span>{temp.new?.owarehouse?.name}</span>
                                        </div>
                                    </div>
                                </CollapseExtend>
                            </div>

                        </div>
                    </div>
                    <div className="w-[390px]  p-2 border-b">
                        <RadioGroup vertical primary
                            value={radioValues[index]}
                            data={[
                                { label: t("radio_1"), value: ACTION_HANDLE_DATA.HANDLE_DUPLICATION_OPTION_OVERRIDE_AND_UPDATE },
                                { label: t("radio2"), value: ACTION_HANDLE_DATA.HANDLE_DUPLICATION_OPTION_OVERRIDE },
                                { label: t("radio3"), value: ACTION_HANDLE_DATA.HANDLE_DUPLICATION_OPTION_IGNORE },
                                { label: t("radio4"), value: ACTION_HANDLE_DATA.HANDLE_DUPLICATION_OPTION_ADD_AS_NEW },
                            ]}
                            onChange={(value) => {
                                const updatedRadioValues = [...radioValues];
                                updatedRadioValues[index] = value;
                                setRadioValues(updatedRadioValues);
                            }}
                        />
                    </div>
                </div>
            )}
        </div>
        <div className="w-full  flex justify-end items-center pt-2 space-x-2 border-t">
            <ButtonBase label={t("cancel")!} template="ActionBaseBorder" size="xs" onClick={() => setOpenModal(false)} />
            <ButtonBase label={t("handle_data")!} template="ActionBlue" size="xs" iconLeft="upload-outline" onClick={() => onSubmitData()} />
        </div>

    </div>
})
