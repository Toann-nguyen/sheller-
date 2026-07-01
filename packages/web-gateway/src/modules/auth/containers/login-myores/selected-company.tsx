import { LoadingOutlined } from '@ant-design/icons';
import { Spin } from "antd";
import { useTranslation } from "react-i18next";
import { IconBase } from "web-components";
import { useStores } from 'web-gateway-store';

export const CompanySelected = ({ selectedCompany }) => {
    const [t, i18n, ready] = useTranslation('login');
    const { sessionStore } = useStores();


    return <div className=" w-full pt-5 flex flex-col items-center">
        <div
            className=' cursor-pointer w-full hover:bg-gray-50 group2 justify-between flex flex-row rounded-md p-3 border ' >
            <div className=' w-full flex flex-col'>
                <span className=' md:text-lxl font-medium'>{selectedCompany.name} <span className=' text-lxl'> ({selectedCompany.tax_code})</span>  </span>
                <span>{selectedCompany.address}</span>
            </div>
            <button className=' self-center group2-hover:visible  invisible p-2 rounded-full hover:bg-gray-50  '>
                <IconBase icon="delete-outline" color={"#757575"} size={20} />
            </button>
        </div>
        <div className="  flex flex-row pt-5 space-x-5">
            <Spin indicator={<LoadingOutlined style={{ fontSize: 20 }} spin />} />
            <span>{t("you_switching_myore")}</span>
        </div>
    </div>
}