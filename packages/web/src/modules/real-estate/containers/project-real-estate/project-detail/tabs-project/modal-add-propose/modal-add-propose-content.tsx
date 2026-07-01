import { observer } from "mobx-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { ModalAddProposeContentTypeException } from "src/modules/real-estate/containers/project-real-estate/project-detail/tabs-project/modal-add-propose/modal-content-type-exception";
import { ModalAddProposeContentTypeOther } from "src/modules/real-estate/containers/project-real-estate/project-detail/tabs-project/modal-add-propose/modal-content-type-other";
import { ModalAddProposeContentTypePolicy } from "src/modules/real-estate/containers/project-real-estate/project-detail/tabs-project/modal-add-propose/modal-content-type-policy";
import { InputEditing, RadioGroup2 } from "web-components";

interface IProps {

}

export const ModalAddProposeContent = observer(() => {
  const [t] = useTranslation("real_estate", { keyPrefix: "detail" });
  const [type, setType] = useState(1)
  const dataTypePropose = [
    {
      value: 1,
      label: t('exception')
    },
    {
      value: 2,
      label: t('general_policy_update')
    },
    {
      value: 3,
      label: t('other')
    }
  ]

  const renderContentByType = (type) => {
    switch (type) {
      case 1:
        return <ModalAddProposeContentTypeException />
      case 2:
        return <ModalAddProposeContentTypePolicy />
      case 3:
        return <ModalAddProposeContentTypeOther />
      default:
        return undefined
    }
  }

  return <div className="flex flex-col gap-1 py-3 text-md text-gray-700">
    <div className="flex gap-2 items-center px-3">
      <span className="flex-none min-w-[60px] text-end">{t('propose')}:</span>
      <InputEditing
        placeholder={t('enter_propose')!}
        className="placeholder:text-gray-500 focus:border-blue-600"
      />
    </div>
    <div className="flex items-center px-3 ">
      <span className="flex-none min-w-[60px] text-end">{t('type')}:</span>
      <RadioGroup2
        value={type}
        onChange={value => setType(value)}
        data={dataTypePropose}
      />
    </div>
    {renderContentByType(type)}

  </div>
})
