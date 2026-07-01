import { mdiRadioboxBlank, mdiRadioboxMarked } from '@mdi/js';
import Icon from '@mdi/react';
import { Dropdown } from 'antd';
import { useCreateContactStatusLevelSetContext } from 'core-modules';
import { LevelStatusMetaData } from 'core-server';
import { observer } from 'mobx-react';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Colors } from 'web-assets';
import { SelectStatusLevel } from './select-status-level';
interface IProps {
    label?: string;
    className?: string;
    checked?: boolean;
    metaData?: LevelStatusMetaData;
    onChange?: (metaData: any, e?: Event) => void;
    primary?: boolean;
    disabled?: boolean;
    size?: "xs" | "medium";
}
export const CheckBoxCheckingAction = observer((props: IProps) => {
    const [isActiveDropdonw, setActiveDropdonw] = useState(false);
    const { data } = useCreateContactStatusLevelSetContext()
    const [t, i18n, ready] = useTranslation("contact-status-level");
    const [provider, setDatProvider] = useState(new LevelStatusMetaData())

    let sizeClass = "w-10 h-10";
    let iconSize = "20px";
    if (props.size === "xs") {
        sizeClass = "w-7 h-7";
        iconSize = "14px";
    }
    const checkChoseTextLevel = () => {
        let providerValueEmty = Object.values(provider).some(obj => obj != undefined)
        return providerValueEmty
    }

    const onChangeItem = () => {
        let data = {
            isFullFillMent: checkChoseTextLevel(),
            test_cancel_level: provider.test_cancel_level,
            test_success_level: provider.test_not_engaged_level,
            test_not_engaged_level: provider.test_success_level,
        }
        props.onChange && props.onChange(data)
    };

    useEffect(() => {
        setDatProvider({
            ...provider,
            test_cancel_level: props.metaData?.test_cancel_level,
            test_not_engaged_level: props.metaData?.test_not_engaged_level,
            test_success_level: props.metaData?.test_success_level,
        })
    }, [props.metaData])

    const renderDropdown = () => {
        return (
            <div className='w-[460px] h-[212px] bg-white z-99999 shadow-lg'>
                <div className='w-full flex flex-col justify-center items-center py-3 border-b border-gray-100'>
                    <span className='text-llg font-medium'>
                        {t("dropdonw_check_title")}
                    </span>
                    <span className='text-lmd text-gray-500'>
                        {t("instruct_note")}
                    </span>
                    <span className='text-lmd text-red-200'>
                        {t("warning_note")}
                    </span>
                </div>
                <div className='w-full px-3 py-2.5 flex flex-col space-y-2'>
                    <div className='w-full flex flex-row space-x-2'>
                        <div className='w-2/5 text-right'>
                            <span className='text-md'>{t("check_success")}</span>
                        </div>
                        <div className='w-3/5'>
                            <SelectStatusLevel
                                placeholder={t("select_status") || ""}
                                levels={data.flatLevel}
                                id={provider.test_success_level}
                                onSelect={(value) => {
                                    if (value) {
                                        setDatProvider({ ...provider, test_success_level: value.id })
                                    } else {
                                        setDatProvider({ ...provider, test_success_level: undefined })
                                    }
                                }
                                }
                            />

                        </div>
                    </div>
                    <div className='w-full flex flex-row space-x-2'>
                        <div className='w-2/5 flex flex-col text-right'>
                            <span className='text-md'>{t("check_fail")}</span>
                            <span className='text-md'>{t("cancel_check")}</span>
                        </div>
                        <div className='w-3/5'>
                            <SelectStatusLevel
                                placeholder={t("select_status") || ""}
                                levels={data.flatLevel}
                                id={provider.test_cancel_level}
                                onSelect={(value) => {
                                    if (value) {
                                        setDatProvider({ ...provider, test_cancel_level: value.id })
                                    } else {
                                        setDatProvider({ ...provider, test_cancel_level: undefined })
                                    }
                                }
                                }
                            />
                        </div>
                    </div>
                    <div className='w-full flex flex-row space-x-2'>
                        <div className='w-2/5 flex flex-col text-right'>
                            <span className='text-md'>{t("check_fail")}</span>
                            <span className='text-md'>{t("contact_unanticipate")}</span>
                        </div>
                        <div className='w-3/5'>
                            <SelectStatusLevel
                                placeholder={t("select_status") || ""}
                                levels={data.flatLevel}
                                id={provider.test_not_engaged_level}
                                onSelect={(value) => {
                                    if (value) {
                                        setDatProvider({ ...provider, test_not_engaged_level: value.id })
                                    } else {
                                        setDatProvider({ ...provider, test_not_engaged_level: undefined })
                                    }
                                }}
                            />
                        </div>
                    </div>
                </div>
            </div>
        )
    }

    return (
        <div className='w-full'
            onClick={(e) => e.stopPropagation()}
        >
            <Dropdown
                disabled={props.disabled}
                overlayStyle={{ zIndex: 99999 }}
                placement='bottomRight'
                trigger={['click']}
                dropdownRender={() => renderDropdown()}
                open={isActiveDropdonw}
                onOpenChange={(value) => {
                    setActiveDropdonw(value);
                    onChangeItem()
                }}
            >
                {
                    <button
                        disabled={props.disabled}
                        onClick={(e) => onChangeItem()}
                        className={' flex-none  flex flex-row text-md items-center space-x-1 ' + props.className}
                    >
                        <div className={'flex flex-none justify-center items-center hover:bg-gray-200 active:bg-gray-200 active:border-gray-300 active:border rounded-full ' + sizeClass}>
                            {props.checked ? (
                                <Icon path={mdiRadioboxMarked}
                                    size={iconSize} color={props.primary ? Colors.blue[600] : Colors.gray[800]}
                                />
                            ) : (
                                <Icon path={mdiRadioboxBlank}
                                    size={iconSize} color={Colors.gray[800]}
                                />
                            )}
                        </div>
                        {props.label && <span className='text-md text-gray-900'>{props.label}</span>}
                    </button>
                }
            </Dropdown>
        </div>
    );
});
