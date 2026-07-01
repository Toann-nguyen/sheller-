import classNames from "classnames";
import { useCreatePackingWarehousesContext } from "core-modules";
import { ConfigPackageModel, PackingPackageModel } from "core-server";
import { observer } from "mobx-react";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { ButtonBase, RadioGroup } from "web-components";


interface IAddPackListProps {
    onClose: () => void;
    packConfig: PackingPackageModel;
}

export const SetupConfigPack = observer(({ packConfig, onClose }: IAddPackListProps) => {
    const [t, i18n, ready] = useTranslation('warehouse-packing', { keyPrefix: 'create_packing' });
    const { configPackage, templateData } = useCreatePackingWarehousesContext();
    const [selectSample, setSelectSample] = useState<boolean>(false)
    const [activeSpec, setActiveSpec] = useState<any>();
    const [material, setMaterial] = useState<any>();
    const [width, setWidth] = useState<number>();
    const [height, setHeight] = useState<number>();
    const [long, setLong] = useState<number>();
    const [note, setNote] = useState<string>();
    const [template, setTemplate] = useState<any>();

    const onSubmit = () => {
        let config = new ConfigPackageModel();
        config.id_template = template?.id;
        config.name = template?.name;
        config.specifications = activeSpec;
        config.material = material;
        config.width = width;
        config.height = height;
        config.long = long;
        config.note = note
        packConfig.config = config
        console.log('packConfig', packConfig)
        onClose();
    }

    useEffect(() => {
        if (packConfig.config && packConfig.config?.id_template) {
            let spec = configPackage.find(x => x.id === packConfig.config?.specifications?.id);
            let template = templateData.find((x) => x.id === packConfig.config?.id_template);
            setTemplate(template);
            setActiveSpec(spec)
            setMaterial(packConfig.config?.material)
            setWidth(packConfig.config?.width)
            setLong(packConfig.config?.long)
            setHeight(packConfig.config?.height)
        }
        else
            setActiveSpec(configPackage[0])
    }, [configPackage, packConfig, packConfig.config])

    const onSelectTemplate = (item) => {
        let spec = configPackage.find(x => x.id === item.specification?.id);
        setTemplate(item);
        setActiveSpec(spec)
        setMaterial(item.material)
        setWidth(item.width)
        setLong(item.long)
        setHeight(item.height)
    }

    return <div className="w-full h-full flex flex-col" onClick={() => { setSelectSample(false) }}>
        <div className="flex flex-row py-2 items-center justify-between px-3 border-b">
            <span className="font-medium">{t("setting_config_pack")}</span>
        </div>
        <div className="flex flex-row px-3  space-x-4 items-center py-4">
            <div className="w-1/2 space-y-2">
                <div className="flex flex-row items-center justify-between">
                    <span className="font-medium">{t("sample_pack")}:</span>
                    <div className="relative">
                        <button onClick={(e) => {
                            setSelectSample(!selectSample)
                            e.stopPropagation()
                        }}>
                            <span className="text-blue-400 underline text-xs">{t("select_sample_pack")}</span>
                        </button>
                        {selectSample &&
                            <div className="absolute top-6 right-0 w-[400px] h-48 bg-white shadow-lg border overflow-y-auto">
                                {templateData.map((item, index) =>
                                    <button key={index}
                                        onClick={() => onSelectTemplate(item)}
                                        className="w-full flex flex-row items-center px-3 border-b py-1 justify-between">
                                        <span className="w-1/2 text-left line-clamp-1">{item.name}</span>
                                        <span className="w-1/2 line-clamp-1 text-right text-gray-700 text-xs">{item.specification.name}, {item.material.name}, {item.long}x{item.width}x{item.height} (mm)</span>
                                    </button>
                                )}
                            </div>
                        }
                    </div>
                </div>
                {template &&
                    <div className="flex justify-between">
                        <div></div>
                        <span className="text-xs">{template?.name}</span>
                    </div>
                }
                <div>
                    <span className="font-medium">{t("specifications")}</span>
                    <RadioGroup
                        primary
                        value={activeSpec?.id}
                        onChange={(value) => {
                            setActiveSpec(configPackage.find((x) => x.id === value))
                            setMaterial(undefined);
                        }}
                        data={configPackage.map((item) => {
                            return {
                                value: item.id,
                                label: item.name
                            }
                        }
                        )}
                    />
                </div>
                <div>
                    <span className="font-medium">{t("material")}</span>
                    {activeSpec &&
                        <RadioGroup
                            primary
                            value={material?.id}
                            onChange={(value) => {
                                setMaterial(activeSpec.package_materials.find((x) => x.id === value))
                            }}
                            data={activeSpec?.package_materials?.map((item) => {
                                return {
                                    value: item.id,
                                    label: item.name
                                }
                            }
                            )}
                        />
                    }
                </div>
                <div>
                    <span className="font-medium">{t("size")}</span>
                    <div className="flex flex-row space-x-4 items-center">
                        <div className="flex flex-row items-center">
                            <span>{t("long")} (mm)</span>
                            <input
                                value={long}
                                onChange={(e) => {
                                    if (!isNaN(Number(e.target.value)))
                                        setLong(Number(e.target.value))
                                    else
                                        setLong(0)
                                }}
                                className={classNames(`focus:outline-none bg-transparent focus:ring-2 
                                focus:ring-transparent 
                                w-10 hover:none border-b text-center`,
                                )} />
                        </div>
                        <div className="flex flex-row items-center">
                            <span>{t("width")} (mm)</span>
                            <input
                                value={width}
                                onChange={(e) => {
                                    if (!isNaN(Number(e.target.value)))
                                        setWidth(Number(e.target.value))
                                    else
                                        setWidth(0)
                                }}
                                className={classNames(`focus:outline-none bg-transparent focus:ring-2 
                                focus:ring-transparent 
                                w-10 hover:none border-b text-center`,
                                )} />
                        </div>
                        <div className="flex flex-row items-center">
                            <span>{t("height")} (mm)</span>
                            <input
                                value={height}
                                onChange={(e) => {
                                    if (!isNaN(Number(e.target.value)))
                                        setHeight(Number(e.target.value))
                                    else
                                        setHeight(0)
                                }}
                                className={classNames(`focus:outline-none bg-transparent focus:ring-2 
                                focus:ring-transparent 
                                w-10 hover:none border-b text-center`,
                                )} />
                        </div>
                    </div>
                </div>
            </div>
            <div className="w-1/2">
                <div className="flex flex-col space-y-1">
                    <span className="font-medium">{t("note")}</span>
                    <textarea className="border focus:outline-none"
                        value={note}
                        onChange={(e) => setNote(e.target.value)}
                    />
                </div>
            </div>
        </div>

        <div className="border-y flex py-2 px-3 flex-row items-center justify-between">
            <div></div>
            <div className="flex flex-row">
                <ButtonBase size="xs"
                    onClick={onSubmit}
                    label={t("close")!}
                    template="ActionBase"
                />
                <ButtonBase size="xs"
                    onClick={onSubmit}
                    label={t("save")!}
                    template="ActionBlue"
                    iconLeft="complete"
                />
            </div>

        </div>
    </div>
})
