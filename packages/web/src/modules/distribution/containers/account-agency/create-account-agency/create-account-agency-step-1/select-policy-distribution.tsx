import { Dropdown, Menu } from "antd";
import { useCreateAccountAgencyContext } from "core-modules";
import { observer } from "mobx-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { IconBase } from "web-components";


export const SelectPolicyDistribution = observer(() => {
  const [t] = useTranslation('distribution-account-agency');
  const [isActiveDropdown, setActiveDropdown] = useState(false);
  const {data} = useCreateAccountAgencyContext();

  const policies = [
    {
      key: '1',
      label: t('policy_CTV_retail') || '',
    },
    {
      key: '2',
      label: t('policy_CTV_brokerage') || '',
    },
    {
      key: '3',
      label: t('policy_broker_agent') || '',
    }
  ]
  const handleSelectPolicy = (policy: string) => {
    data.policy_distribution = policy;
  };
  const menu = (
    <Menu
      onClick={({ key }) => {
        const selectedPolicy = policies.find(item => item.key === key)?.label || '';
        handleSelectPolicy(selectedPolicy);
      }}
      items={policies}
    />
  );


  return (
    <Dropdown overlay={menu} trigger={['click']}>
      {!isActiveDropdown &&
        <div className="flex w-80 border-b border-gray-100 focus:border-blue-600">
          <input className="outline-none w-full placeholder:text-gray-500"
            placeholder={t('choose_policy') || ''}
            ref={null}
            value={data.policy_distribution || ''}
            onBeforeInput={() => {
              setActiveDropdown(true);
              
            }}
          />
          <button className="h-5 w-5 rounded-full hover:bg-gray-50 hover:text-green-500">
            <IconBase icon="arrowdown" size={16} color={"currentColor"} />
          </button>
        </div>
      }
    </Dropdown>
  )
});