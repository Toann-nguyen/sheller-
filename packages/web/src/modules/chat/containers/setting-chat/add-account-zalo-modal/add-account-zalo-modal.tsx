import { Spin } from "antd";
import { observer } from "mobx-react";
import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { useChatLoginContext } from "src/context/chat/chat-login-context";
import { ButtonBase, ButtonIcon, Toast } from "web-components";
interface IProps {
    close: () => void
}
export const AddAccountZaloModal = observer(({ close }: IProps) => {
    const [t] = useTranslation("chat", { keyPrefix: "setting_chat" });
    const { data } = useChatLoginContext();
    const [errorTimeout, setErrorTimeout] = useState<string>();
    const timeoutRef = useRef<any>(null);

    useEffect(() => {
        if (data?.username) {
            Toast(t("connected_zalo"), "success")
            close();
        }
        if (data?.error) {
            Toast(data?.error, "error")
        }
    }, [data?.username, data?.error])

    useEffect(() => {
        timeoutRef.current = setTimeout(() => {
            setErrorTimeout(t("not_connect_to_server")!);
        }, 200000)
    }, [])

    useEffect(() => {
        if (data?.img)
            clearInterval(timeoutRef.current)
    }, [data?.img])

    return <div className="w-full h-full">
        <div className="h-[52px] flex items-center flex-row justify-between px-3 border-b">
            <span>{t("add_connect_account_zalo")}</span>
            <ButtonIcon icon="close-outline" onClick={close} />
        </div>
        {errorTimeout ?
            <div className="p-3 flex justify-center items-center space-y-2 min-h-[200px]">
                <span className="text-red-400 italic">{errorTimeout}</span>
            </div>
            :
            <div className="p-3 h-full space-y-2">
                {data?.isLoading &&
                    <div className="w-full h-[100px] flex flex-col justify-center items-center">
                        <Spin />
                        <span>{t("creating_qr_code")}</span>
                    </div>
                }
                {data?.img &&
                    <div className="w-full flex flex-col items-center ">
                        <img src={data.img} className="w-[399px] h-[399px] border-4" />
                        <span>{t("please_scan_qr_code_continue_login")}</span>
                    </div>
                }
            </div>
        }
        <div className="flex flex-row items-center justify-end px-3 py-2 border-t space-x-2">
            <ButtonBase label={t("cancel")!} size="xs"
                onClick={close}
            />
        </div>
    </div>
})
