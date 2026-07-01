import { classValidatorResolver } from "@hookform/resolvers/class-validator";
import { IsNotEmpty, IsString, Length } from "class-validator";
import classNames from "classnames";
import { Controller, useForm } from "core-common";
import { useCreateTagContext } from "core-modules";
import { useCoreStores } from "core-store";
import { observer } from "mobx-react";
import { useReducer } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { ButtonBase, ButtonIcon, IconBase, InputEditing } from "web-components";

class CreateUpdateTag {
    @IsString()
    @Length(1, 10, { message: "error_length_short_name" })
    short_name?: string

    @IsString()
    @Length(2, 36, { message: "error_length_name" })
    name?: string;

    @IsString()
    @IsNotEmpty({ message: "error_color" })
    color?: string;
}

const resolver = classValidatorResolver(CreateUpdateTag)

interface IModalProps {
    onClose: () => void;
    isOpen: boolean;
}
export const ModalAddUpdateTag = observer(({ onClose, isOpen }: IModalProps) => {
    const [t] = useTranslation("tag");
    const { data, clearData, onSubmit } = useCreateTagContext()
    const { cacheStore } = useCoreStores();
    const [, forceUpdate] = useReducer(x => x + 1, 0);
    const { control, handleSubmit, check, reset, formState: { errors } } = useForm<CreateUpdateTag>({
        defaultData: data,
        resolver,
    });

    let dataColor = [
        Colors.gray[200],
        Colors.platinum[300],
        Colors.blue[200],
        Colors.teal[200],
        Colors.magenta[200],
        Colors.orange[200],
        Colors.red[200],
        Colors.gray[500],
        Colors.blue[400],
        Colors.teal[400],
        Colors.purple[400],
        Colors.yellow[400],
        Colors.orange[400],
        Colors.red[400],
        Colors.brown[400],
        Colors.platinum[500],
        Colors.lime[400],
        Colors.cobalt[400],
        Colors.magenta[400],
        Colors.brown[200],
        Colors.yellow[200],
        Colors.blue[600],
        Colors.purple[600],
        Colors.lime[600],
    ]

    const onCloseModal = () => {
        onClose()
        clearData();
        reset(undefined);
    }

    const onSave = async () => {
        let isCheck = await check();
        if (!isCheck) {
            return;
        }
        let res = await onSubmit(data);
        cacheStore.getTagChat();
        onCloseModal();
    }

    return <div className="w-full h-full">
        <div className="w-full justify-between items-center flex flex-row px-3 py-2 border-b">
            <span>{t("add_new")}</span>
            <ButtonIcon icon="close-outline" size="xxs" onClick={onCloseModal} />
        </div>
        <div className="space-y-3 px-10 py-3">
            <div className="flex flex-row space-x-3">
                <span className="w-[86px] flex-none font-medium text-right">{t("short_name")}:</span>
                <div className="w-full">
                    <Controller
                        name="short_name"
                        control={control}
                        render={({ field: { onChange, onBlur, value } }) =>
                            <div className="flex flex-row">
                                <InputEditing placeholder={t("enter_short_name")!}
                                    onChange={(value) => onChange(value)}
                                    active
                                    value={value}
                                />
                                <div className={classNames("text-gray-700", { "text-red-400": value?.length > 10 })}>
                                    <span>{value?.length || 0}/10</span>
                                </div>
                            </div>
                        }
                    />
                    {errors.short_name?.message &&
                        <span className="text-red-400 text-xs">{t(errors.short_name?.message)}</span>
                    }
                </div>
            </div>

            <div className="flex flex-row space-x-3">
                <span className="w-[86px] flex-none font-medium text-right">{t("full_name")}:</span>
                <div className="w-full">
                    <Controller
                        name="name"
                        control={control}

                        render={({ field: { onChange, onBlur, value } }) =>
                            <div className="flex flex-row">
                                <InputEditing placeholder={t("enter_short_name")!}
                                    onChange={(value) => onChange(value)}
                                    active
                                    value={value}
                                />
                                <div className={classNames("text-gray-700", { "text-red-400": value?.length > 36 })}>
                                    <span>{value?.length || 0}/36</span>
                                </div>
                            </div>
                        }
                    />
                    {errors.name?.message &&
                        <span className="text-red-400 text-xs">{t(errors.name?.message)}</span>
                    }
                </div>
            </div>

            <div className="flex flex-row items-start space-x-3">
                <span className="w-[86px] flex-none font-medium text-right">{t("color_tag")}:</span>
                <div>
                    <Controller
                        name="color"
                        control={control}
                        render={({ field: { onChange, onBlur, value } }) =>
                            <div className="gap-1 grid grid-cols-12">
                                {dataColor.map((item, index) =>
                                    <button key={index} className="w-5 h-5 justify-center items-center flex hover:border"
                                        style={{ backgroundColor: item }}
                                        onClick={() => onChange(item)}
                                    >
                                        {value === item &&
                                            <IconBase icon="done-outline" color={Colors.white} size={16} />
                                        }
                                    </button>
                                )}
                            </div>
                        }
                    />
                    {errors.color?.message &&
                        <span className="text-red-400 text-xs">{t(errors.color?.message)}</span>
                    }
                </div>
            </div>

        </div>
        <div className="h-12 flex-none border-t flex flex-row justify-end items-center px-3 space-x-3">
            <ButtonBase type="button" label={t("cancel")!} size="xs" onClick={onCloseModal} />
            <ButtonBase type="submit" label={t("save")!} template="ActionBlue" size="xs"
                onClick={onSave}
            />
        </div>
    </div>
})