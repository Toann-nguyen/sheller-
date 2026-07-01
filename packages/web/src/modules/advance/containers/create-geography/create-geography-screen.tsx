import { ADD_GEOGRAPHY_OPTION } from "core-model";
import { useCreateGeographyContext } from "core-modules";
import { GeographyData } from "core-server";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { ButtonBase, RadioGroup } from "web-components";
import { AddDistrictOption } from "./add-district-option";
import { AddNationOption } from "./add-nation-option";
import { AddProvinceOption } from "./add-province-option";
import { AddWardOption } from "./add-ward-option";

interface Iprops {
    isCreate?: boolean
    setCreate: (value: boolean) => void
}

export const CreateGeographyScreen = observer(({ isCreate, setCreate }: Iprops) => {
    const [t, i18n, ready] = useTranslation('geography');
    const { data, clearData, setData, } = useCreateGeographyContext()

    const onClear = () => {
        clearData()
        setCreate(false)
    }

    const onChangeOption = (value) => {
        let newData = new GeographyData()
        newData.addOption = value
        setData(newData)
    }

    return (
        <div>
            <div className='w-full h-[48px] flex justify-between items-center px-3 py-2 border-b flex-none border-gray-100'>
                <span className='text-llg text-black font-medium'>{t('geography')} / {t("add_new")}</span>
            </div>
            <div className="flex flex-row space-x-2 items-center px-3 h-[48px] border-b border-gray-100">
                <span className="text-lmd">{t("grade")}</span>
                <RadioGroup
                    value={data.addOption}
                    onChange={(value) => {
                        onChangeOption(value)
                    }
                    }
                    primary
                    size="xs"
                    data={[
                        {
                            value: ADD_GEOGRAPHY_OPTION.NATION,
                            label: t("nation"),
                        },
                        {
                            value: ADD_GEOGRAPHY_OPTION.PROVINCE,
                            label: t("province"),
                        },
                        {
                            value: ADD_GEOGRAPHY_OPTION.DISTRICT,
                            label: t("district"),
                        },
                        {
                            value: ADD_GEOGRAPHY_OPTION.WARD,
                            label: t("ward"),
                        },
                    ]}
                />
            </div>
            {data.addOption == ADD_GEOGRAPHY_OPTION.NATION &&
                <AddNationOption />
            }
            {data.addOption == ADD_GEOGRAPHY_OPTION.PROVINCE &&
                <AddProvinceOption />
            }
            {data.addOption == ADD_GEOGRAPHY_OPTION.DISTRICT &&
                <AddDistrictOption />
            }
            {data.addOption == ADD_GEOGRAPHY_OPTION.WARD &&
                <AddWardOption />
            }

            <div className="flex flex-row space-x-2 justify-end items-center px-3 h-[48px] border-y border-gray-100">
                <ButtonBase
                    label={t('cancel') || ''}
                    size='xs'
                    onClick={() => {
                        onClear()
                    }}
                    template="ActionBase"
                />
                <ButtonBase
                    iconLeft='save-outline'
                    label={t('add_new') || ''}
                    size='xs'
                    onClick={() => setCreate(false)}
                    template="ActionBlue"
                />
            </div>
        </div>
    )
})