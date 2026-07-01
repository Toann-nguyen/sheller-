import { CompanyContextType, useCreateCompanyContext } from 'core-modules';
import { observer } from 'mobx-react';
import { useContext } from 'react';
import { useTranslation } from 'react-i18next';
import { hideLoading, showLoading } from 'web-common';
import { ButtonBase, Toast } from 'web-components';

interface IProps {
    context: any;
}

export const FooterCreateCompany = observer((props: IProps) => {
    const [t, i18n, ready] = useTranslation('company', { keyPrefix: 'create' });
    // const { setCreate, filter } = useContext(props.context) as CompanyContextType;
    const {data, onCreate, onClear, onValidate } = useCreateCompanyContext();
    const { setCreate, filter, onRefresh } = useContext(props.context) as CompanyContextType;

    const onClose = () => {
        onClear()
        setCreate(false)
        // onRefresh()
    }
   
    const onCompleteCompany = async () => {
        try {
            let isValid = await onValidate();
            if (isValid) {
                showLoading()
                const rs = await onCreate();
                if (rs.status) {
                    Toast(rs.message || "", "success")
                    onRefresh();                                
                    onClose()
                } else {
                    Toast(rs.message || "", "error")
                }
                hideLoading()
            }
            
        } catch (error) {
            console.log(error)
        }
     }

    return (
        <div className='w-full flex flex-row space-x-2 justify-end px-3 py-2 border-y border-gray-100 items-center '>
            <ButtonBase
                size='xs' label={t("cancel")!}
                template='ActionBgNone'
                onClick={onClose}
            />
            <ButtonBase
                iconLeft='save'
                size='xs' label={t("save")!}
                template='ActionBlue'
                onClick={() => onCompleteCompany()}
            />
        </div>
    );
});
