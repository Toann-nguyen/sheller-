import { Tabs } from "antd"
import classNames from "classnames"
import { SwitchboardContextType, useCreateSwitchboardContext } from "core-modules"
import { observer } from "mobx-react"
import { useContext } from "react"
import { useTranslation } from "react-i18next"
import { SelectVendorImage } from "src/based/containers/select-vendor-image"
import { Colors } from "web-assets"
import { ButtonBase, CheckBox, IconBase, InputEditing } from "web-components"
import { AddAccountContainer } from "./add-account"
interface IProps {
    context: any
}
export const CreateSwitchboard = observer(({ context }: IProps) => {
    const [t,] = useTranslation("switchboard")
    const { data } = useCreateSwitchboardContext()
    const { setCreate } = useContext(context) as SwitchboardContextType;
    const handleAddInput = () => {
        const newInputFields = [...data.fist_number!];
        const newId = data.fist_number!.length + 1;
        newInputFields.push({ id: newId, value: '' });
        data.fist_number = newInputFields
    };
    const handleRemoveInput = (id) => {
        const updatedInputFields = data.fist_number!.filter((field) => field.id !== id);
        data.fist_number = updatedInputFields
    };
    const handleInputChange = (id, value) => {
        const updatedInputFields = data.fist_number!.map((field) =>
            field.id === id ? { ...field, value } : field
        );
        data.fist_number = updatedInputFields
    };

    return <div className="w-full flex flex-col">
        <span className="p-4 font-medium text-llg border-b">{t("add_switchboard")}</span>
        <div className="w-3/4 p-4">
            <div className="w-full flex justify-between ">
                <span className="font-medium">{t("supplier")}</span>
                <CheckBox label={t("use_default")!} size="xs" />
            </div>
            <SelectVendorImage />
            <div className=" pt-4 w-1/2 flex flex-col justify-start space-y-3">
                <div className="w-full flex">
                    <div className="w-1/2 flex space-x-2">
                        <span className="w-14 text-end">{t("server")}: </span>
                        <InputEditing
                            placeholder={t("enter_server")!}
                            className='placeholder:text-md placeholder:text-gray-500'
                            onChange={(e) => data.server = e}
                            value={data.server}
                        />
                    </div>
                    <div className="w-1/2 flex space-x-2">
                        <span className="w-14 text-end">{t("port")}: </span>
                        <InputEditing
                            placeholder={t("enter_port")!}
                            className='placeholder:text-md placeholder:text-gray-500'
                            onChange={(value) => data.port = (value)}
                            value={data.port}
                        />
                    </div>
                </div>
                <div className="w-full flex space-x-2">
                    <span className="w-14 text-end">{t("token")}: </span>
                    <InputEditing
                        placeholder={t("enter_token")!}
                        className='placeholder:text-md placeholder:text-gray-500'
                        onChange={(value) => data.token = (value)}
                        value={data.token}
                    />
                </div>

                <div className="w-full flex space-x-2">
                    <span className="w-14 text-end">{t("fist_number")}: </span>
                    <div className="flex flex-col">
                        {data.fist_number!.map((field) => (
                            <div key={field.id} className="w-32 flex justify-center items-center group2">
                                <InputEditing
                                    placeholder={t("enter_fist_number")!}
                                    className='w-20 placeholder:text-md placeholder:text-gray-500'
                                    value={field.value}
                                    onChange={(e) => handleInputChange(field.id, e)}
                                />
                                {data.fist_number!.length > 1 &&
                                    <button onClick={() => handleRemoveInput(field.id)}
                                        className="group2-hover:visible invisible">
                                        <IconBase icon="delete-outline" size={"14px"} color={Colors.gray[500]} />
                                    </button>
                                }
                            </div>
                        ))}
                    </div>
                    <button className=" items-end flex justify-end text-blue-400 border-b border-blue-200" onClick={handleAddInput}>+{t("add")}</button>
                </div>
            </div>
            <div className="pt-4">
                <Tabs
                    hideAdd
                    style={{ minHeight: 0 }}
                    tabBarStyle={{ marginBottom: 0, paddingInline: 8, paddingBottom: 0, height: 32 }}
                    moreIcon={false}
                    tabBarGutter={0}
                >
                    <Tabs.TabPane
                        tab={
                            <div className='flex flex-row items-center justify-center w-[200px]'>
                                <span className={classNames('', "text-blue-600")}>{t("account")}</span>
                            </div>
                        }>
                        <AddAccountContainer />
                    </Tabs.TabPane>
                </Tabs>
            </div>
        </div>
        <div className="w-full flex flex-row justify-end items-center space-x-2 p-4">
            <ButtonBase onClick={() => setCreate(false)} label={t("cancel")!} size="xs" />
            <ButtonBase onClick={() => setCreate(false)} label={t("add_new")!} template="ActionBlue" size="xs" />
        </div>
    </div>
})