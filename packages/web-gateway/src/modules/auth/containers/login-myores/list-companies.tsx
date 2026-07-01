import { Modal } from 'antd';
import { observer } from 'mobx-react';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useListCompanyContext } from 'src/context/company/list-company-context';
import { IconBase } from 'web-components';
import { useStores } from 'web-gateway-store';
import { AddCompanyModal } from './add-company/add-company';

export const ListCompaniesContainer = observer(({ setSelectedCompany }) => {
    const [t, i18n, ready] = useTranslation('login');
    const [closeModalAddCompany, onCloseModalAddCOmpany] = useState<boolean>(false);
    const { listCompany } = useListCompanyContext();
    const { sessionStore } = useStores();

    return (
        <div className=' pt-5 flex flex-col space-y-4 h-full max-h-[572px] overflow-y-auto'>
            {listCompany && listCompany.map((item, index) => (
                <div onClick={ async() => {
                     setSelectedCompany(item); sessionStore.profile!.company = item; 
                    }
                    }
                    className=' cursor-pointer w-full hover:bg-gray-50 group2 justify-between flex flex-row rounded-md p-3 border ' key={index}>
                    <div className=' w-full flex flex-col'>
                        <span className=' md:text-lxl font-medium'>{item.name} <span className=' text-lxl'> ({item.tax_code})</span>  </span>
                        <span>{item.address}</span>
                    </div>
                    <button className=' self-center group2-hover:visible  invisible p-2 rounded-full hover:bg-gray-50  '>
                        <IconBase icon="delete-outline" color={"#757575"} size={20} />
                    </button>
                </div>))}
            {listCompany && listCompany.length === 0 &&
                <div className=' h-[300px]  w-full flex flex-col items-center justify-center'>
                    <img src='/images/no-data.png' alt='' className=' ' />
                    <span className=' pt-5 text-gray-500 '>  {t("no_data")}</span>
                </div>}
            <div onClick={() => { onCloseModalAddCOmpany(true); }}
                className='   self-start text-blue-500  md:text-llg cursor-pointer space-x-1'>
                <IconBase icon='add-outline' color={"#1E54B7"} size={14} />
                <button> {t("add")}</button>
            </div>
            <Modal
                closable={false}
                open={closeModalAddCompany}
                footer={null}
                style={{ zIndex: 99999 }}
                onCancel={() => {
                    onCloseModalAddCOmpany(false);
                }}
                className='ant-create-company'
            >
                <AddCompanyModal onCloseModal={onCloseModalAddCOmpany} />
            </Modal>
        </div>
    )
})
