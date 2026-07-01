import { Dropdown } from "antd";
import { usePosManagementContext } from "core-modules";
import { observer } from 'mobx-react';
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { IconBase } from "web-components";
import { ModalInputPassCode } from "../modal-input-passcode/modal-input-passcode";
import { ModalAutoMachineSetting } from "../modal-setting-automachine/modal-setting-automachine";

export const AutoMode = observer(() => {
    const { t, i18n, ready } = useTranslation("pos")
    const { data, listDeviceRFID } = usePosManagementContext();
    const [isOpenModalPass, setOpenModalPass] = useState(false);
    const [isOpenModalSetting, setOpenModalSetting] = useState(false);
    const [isLock, setIsLock] = useState(true);

    let rfidReaderDetail = listDeviceRFID?.find((item) => item.id === data.rfid_reader_id)
    return (
        <div className="flex flex-row items-center gap-3 w-full">
            <Dropdown
                trigger={["click"]}
                menu={{
                    items: listDeviceRFID?.map((item, index) => {
                        return { key: item.id!, label: item.name }
                    }),
                    onClick: (e) => {
                        console.log('e', e)
                        data.rfid_reader_id = Number(e.key);
                    }
                }}
            >
                <button className="p-3 py-1 flex flex-row">
                    <IconBase icon="scanrfid-outline" size={20} color={Colors.white} />
                    {data.rfid_reader_id ?
                        <span className="font-medium">{rfidReaderDetail?.name}</span>
                        :
                        <span>{t('select_rfid_reader')}</span>
                    }

                </button>
            </Dropdown>
            <button
                onClick={(e) => {
                    if (isLock) return
                    setOpenModalSetting(true);
                }}
            >
                <IconBase icon="settings-outline" size={20} color={Colors.white} />
            </button>
            <button
                onClick={(e) => {
                    setOpenModalPass(true);
                }}
            >
                <IconBase icon={isLock ? "padlock-outline" : "unlock-outline"} size={20} color={Colors.white} />
            </button>

            <ModalInputPassCode
                passKey={"12345"}
                unLockAutoMachine={(value) => setIsLock(value)}
                isOpenModal={isOpenModalPass}
                onCloseModal={setOpenModalPass}
            />

            {!isLock && <ModalAutoMachineSetting
                isOpenModal={isOpenModalSetting}
                onCloseModal={setOpenModalSetting}
                onConfirm={(value) => data.settingScan = value}
                onCancel={() => setOpenModalSetting(false)}
            />}
        </div>
    )
})
