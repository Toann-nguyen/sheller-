import { Spin } from "antd";
import { ChatLoginParam } from "core-model";
import { observer } from "mobx-react";
import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { useChatLoginContext } from "src/context/chat/chat-login-context";
import { ButtonBase, ButtonIcon, Toast } from "web-components";
interface IProps {
    close: () => void
}
export const AddAccountModal = observer(({ close }: IProps) => {
    const [t] = useTranslation("chat", { keyPrefix: "setting_chat" });
    const { data, login, confirmTwoFactor } = useChatLoginContext();
    const [username, setUsername] = useState<string>();
    const [password, setPassword] = useState<string>();
    const [twoFactor, setTwoFactor] = useState<string>();
    const [errorTimeout, setErrorTimeout] = useState<string>();
    const timeoutRef = useRef<any>(null);

    const onLogin = async () => {
        let param: ChatLoginParam = {
            username,
            password,
            type: "facebook"
        }
        login(param)
        timeoutRef.current = setTimeout(() => {
            setErrorTimeout(t("not_connect_to_server")!);
        }, 200000)
    }

    useEffect(() => {
        clearInterval(timeoutRef.current);
    }, [data?.isTwoFactor])

    const onConfirmTwoFactor = () => {
        if (username && twoFactor)
            confirmTwoFactor(username, twoFactor)
    }

    useEffect(() => {
        if (data?.username) {
            Toast(t("connected_facebook"), "success")
            close();
        }
        if (data?.error) {
            Toast(t(data?.error), "error")
        }
    }, [data?.username, data?.error])

    useEffect(() => {
        // Function to handle key press events
        const handleKeyPress = (e) => {
            console.log('e.keyCode', e.keyCode)
            switch (e.keyCode) {
                case 13: // F1
                    e.preventDefault();
                    onLogin();
                    break;

                default:
                    break;
            }
        };

        // Add an event listener for keydown events
        document.addEventListener('keydown', handleKeyPress);

        // Clean up the event listener when the component unmounts
        return () => {
            document.removeEventListener('keydown', handleKeyPress);
        };
    }, [])

    return <div className="w-full h-full">
        <div className="h-[52px] flex items-center flex-row justify-between px-3 border-b">
            <span>{t("add_connect_account_facebook")}</span>
            <ButtonIcon icon="close-outline" onClick={close} />
        </div>
        <div className="p-3 h-[400px] flex flex-col items-start">
            <img src="/images/app/logo-facebook.png" className="h-[38px]" />
            {errorTimeout ?
                <div className="p-3 w-full flex justify-center items-center space-y-2 min-h-[300px]">
                    <span className="text-red-400 italic">{errorTimeout}</span>
                </div>
                :
                <>
                    <div className="border mt-10 px-4 py-[20px] space-y-10 w-2/3 self-center rounded">
                        <div>
                            <span>{t("username")}</span>
                            <input
                                placeholder={t("enter_username")!}
                                value={username}
                                onChange={(e) => {
                                    setUsername(e.target.value)
                                    e.stopPropagation()
                                }}
                                name="username"
                                autoComplete="off"
                                className={`focus:outline-none bg-transparent border-b border-gray-200 focus:ring-2 focus:ring-transparent w-full hover:none`}
                            />
                        </div>
                        <div>
                            <span>{t("password")}</span>
                            <input
                                placeholder={t("enter_password")!}
                                type="password"
                                name="password"
                                value={password}
                                onChange={(e) => {
                                    setPassword(e.target.value)
                                    e.stopPropagation()
                                }}
                                autoComplete="off"
                                className={`focus:outline-none bg-transparent border-b border-gray-200 focus:ring-2 focus:ring-transparent w-full hover:none`}
                            />
                        </div>
                        {data?.isTwoFactor &&
                            <div>
                                <span>{t("two_factor")}</span>
                                <input
                                    placeholder={t("enter_two_factor")!}
                                    value={twoFactor}
                                    onChange={(e) => {
                                        setTwoFactor(e.target.value)
                                        e.stopPropagation()
                                    }}
                                    name="twofactor"
                                    autoComplete="off"
                                    className={`focus:outline-none bg-transparent border-b border-gray-200 focus:ring-2 focus:ring-transparent w-full hover:none`}
                                />
                            </div>
                        }
                    </div>
                    {data?.isLoading &&
                        <div className="w-full h-full absolute bottom-0 top-0 left-0 right-0 flex flex-col bg-[rgba(255,255,255,0.5)] justify-center items-center">
                            <Spin />
                            <span>{t("connecting_to_facebook")}</span>
                        </div>
                    }
                </>
            }
        </div>
        <div className="flex flex-row items-center justify-end px-3 py-2 border-t space-x-2">
            <ButtonBase label={t("cancel")!} size="xs"
                onClick={close}
            />
            {!errorTimeout &&
                <>
                    {data?.isTwoFactor ?
                        <ButtonBase label={t("confirm")!}
                            onClick={onConfirmTwoFactor}
                            template="ActionBlue" size="xs" iconLeft="link-outline" />
                        :
                        <ButtonBase label={t("add_new")!}
                            onClick={onLogin}
                            template="ActionBlue" size="xs" iconLeft="link-outline" />
                    }
                </>
            }
        </div>
    </div>
})
