import { Dropdown } from "antd";
import classNames from "classnames";
import { observer } from "mobx-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { SelectMultiDropdown } from "src/base/base-temp/select-multi-dropdown";
import { useCreateCameraContext } from "src/context/systerm/camera/create-camera-context";
import { GROUD_TYPE } from "src/model/camera-model";
import { Colors } from "web-assets";
import { ButtonBase, IconBase } from "web-components";

export const AddManuellyTabs1 = observer(() => {
    const [t, i18n] = useTranslation("camera");
    const { data, onStep1 } = useCreateCameraContext();
    const [openDropdown, setOpenDropdown] = useState<boolean>(false);;
    const dataGroup = [
        {
            id: GROUD_TYPE.SYSTEM,
            label: t("group1")
        },
        {
            id: GROUD_TYPE.SECURILITY,
            label: t("group2")
        },
        {
            id: GROUD_TYPE.INTERNAL_ONE,
            label: t("group3")
        },
        {
            id: GROUD_TYPE.INTERNAL_TWO,
            label: t("group4")
        },

    ]
    const dataTags = [
        {
            id: GROUD_TYPE.SYSTEM,
            label: t("Outdoor")
        },
        {
            id: GROUD_TYPE.SECURILITY,
            label: t("Test")
        },
        {
            id: GROUD_TYPE.INTERNAL_ONE,
            label: t("Station")
        },
        {
            id: GROUD_TYPE.INTERNAL_TWO,
            label: t("Airport")
        },

    ]
    const renderDropdownGroup = () => {
        return (
            <div className=' flex-none w-full bg-white h-[160px] border drop-shadow-lg rounded-md'>
                <div className='flex flex-col h-full w-full rounded overflow-y-auto'>
                    {dataGroup.map(item => (
                        <button
                            key={Math.random()}
                            className="w-full p-2 hover:bg-gray-50 text-start"
                            onClick={() => {
                                data.groud = item.id;
                                setOpenDropdown(false);
                            }}
                        >
                            {item.label}
                        </button>
                    ))}
                </div>
            </div>
        );
    };

    return <div className=" w-full">
        <div className=" space-y-4">
            <div className=" flex flex-col relative">
                <span className="">{t("name_camera")} </span>
                <input className={classNames(" w-full caret-green-300 focus:border-green-300 outline-none p-2  text-md border rounded")}
                    placeholder={t("enter_name_camera") || ""}
                    onChange={(e) => data.name = (e.target.value)}
                    value={data.name}
                />
                {data.errorName && <span className=" absolute left-0 top-[63px] text-lxs text-red-300">{t("errName")}</span>}
            </div>
            <div className=" relative flex flex-col">
                <span className="">{t("group")} </span>
                <Dropdown
                    overlay={() => renderDropdownGroup()}
                    open={openDropdown}
                    placement='bottomCenter'
                    trigger={['click']}
                    arrow={{ pointAtCenter: true }}
                    onOpenChange={(value) => {
                        setOpenDropdown(value);

                    }}
                >
                    <div className='flex flex-row w-full items-center justify-between space-x-1 border-gray-100'>
                        <div className="flex flex-col w-full">
                            <div className="flex justify-between items-center caret-green-300 focus-within:border-green-300 border rounded">
                                <input className={classNames(" w-full border-none  outline-none p-2 text-md ")}
                                    placeholder={t("choose_group") || ""}
                                    value={dataGroup.find(item => item.id == data.groud)?.label}
                                    readOnly
                                />
                                <IconBase className={"mr-2"} icon='arrowdown' size={16} color={Colors.gray[500]} />
                            </div>
                        </div>
                    </div>
                </Dropdown>
                {data.errorGroup && <span className=" absolute left-0 top-[63px] text-lxs text-red-300">{t("errGroup")}</span>}
            </div>
            <div className=" relative flex flex-col">
                <span className="">{t("tags")} </span>
                <SelectMultiDropdown
                    data={dataTags}
                    items={data.tags!}
                />
                {data.errorTags && <span className=" absolute left-0 top-[63px] text-lxs text-red-300">{t("errTags")}</span>}
            </div>
            <div className=" flex flex-col">
                <span className="">{t("stream_url")}* </span>
                <div className=" h-[36px] w-full border rounded items-center flex flex-row pl-3">
                    rtsp://10.0.0.44/
                </div>
            </div>
            <ButtonBase
                onClick={onStep1}
                size="xs"
                iconLeft="videocamera-outline"
                template="ActionOrange"
                label={t("create_camera")!}
                className=" w-full items-center flex justify-center" />
        </div>

    </div>
})