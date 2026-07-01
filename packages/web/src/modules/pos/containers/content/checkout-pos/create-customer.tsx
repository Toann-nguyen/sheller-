import { Dropdown } from "antd";
import { observer } from "mobx-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { IconBase } from "web-components";
const dataCustomer = [
    {
        name: "Nguyễn Thị Phương Chi",
        phone: "091 212 5698"

    },
    {
        name: "Anh Mạc Anh Tuấn",
        phone: "091 212 5698"

    },
    {
        name: "Chị Hiền Gia Lai",
        phone: "091 212 5698"

    },
    {
        name: "Nguyễn Thị Phương Chi",
        phone: "091 212 5698"

    },


]
export const CreateCustomerPos = observer(() => {
    const [closeModal, onCloseModal] = useState(false);
    const [opnenDropdown, setOpenDropdown] = useState(false);
    const { t, } = useTranslation("pos");
    const renderCustomer = () => {
        return <div className="bg-white w-[400px] px-2  drop-shadow-md py-3">
            <button onClick={() => onCloseModal(true)} className="text-blue-400 border-b border-blue-300">
                <IconBase icon="add-outline" color={Colors.blue[400]} size={14} />
                {t("add_new_customer")}
            </button>
            <div className=" overflow-y-auto h-56">
                {dataCustomer.map(temp => (<div className="flex flex-col border-b px-3 py-2">
                    <span className="font-medium">{temp.name}</span>
                    <span>{temp.phone}</span>
                </div>))}
            </div>
        </div>

    }
    return <div className=" w-[500px] pl-3">
        <Dropdown
            dropdownRender={()=>renderCustomer()!}
            placement="bottomRight"
            trigger={['click']}
            open={opnenDropdown}
            onOpenChange={(value) => setOpenDropdown(value)} >
            <button className=' py-3 space-x-1 flex flex-row items-center'>
                <div className=" w-96 border-b-[1px] border-b-gray-200  flex flex-row items-center space-x-2">
                    <IconBase icon="search-outline" size={16} color={Colors.gray[500]} />
                    <input
                        placeholder={t("add_customer")!}
                        className={`focus:outline-none focus:ring-2 font-normal
                    focus:ring-transparent  text-md 
                     w-full hover:none`}
                    />
                </div>
            </button>
        </Dropdown>
    </div>


})