import { makeObservable, observable } from 'mobx';
import * as React from 'react';
import { CARE_FOR_TYPE, CARE_TYPE, ContactAPI, ICare } from '../../../based/servers';
import { ResponseUseCase } from '../../../models';

export class EmailTemplateModel {
  @observable id?: number = undefined;
  @observable name?: string = undefined;
  @observable template_subject?: string = undefined;
  @observable template_text?: string = undefined;
  @observable used_for_entity?: string = undefined;
  constructor() {
    makeObservable(this);
  }
}

export class EmailContactContextType {
  emailTemplate?: EmailTemplateModel
  setEmailTemplate!: (value: EmailTemplateModel) => void
  purpose?: string
  setPurpose!: (value: string) => void
  emailSelect?: string
  setEmailSelect!: (value: string) => void
  onCareEmail!: (lead_id: number, error_purpose: string, success_mail: string) => Promise<ResponseUseCase<any>>
  onCancel!: () => void
}

export const EmailContactContext = React.createContext<EmailContactContextType>({
  emailTemplate: undefined,
  setEmailTemplate: (value: EmailTemplateModel) => {
    throw {}
  },
  purpose: undefined,
  setPurpose: (value: string) => {
    throw ''
  },
  emailSelect: undefined,
  setEmailSelect: (value: string) => {
    throw ''
  },
  onCareEmail: (lead_id: number) => new Promise<ResponseUseCase<any>>(() => { }),
  onCancel: () => {
    throw ''
  }
})

export function useProviderEmailContactContext(): EmailContactContextType {
  return React.useContext(EmailContactContext)
}

interface IProviderProps {
  children: React.ReactChild
}

export const EmailContactProvider = ({ children }: IProviderProps) => {
  const context = useProviderEmailContactContext()
  const [purpose, setPurpose] = React.useState<string>()
  const [emailTemplate, setEmailTemplate] = React.useState<EmailTemplateModel>()
  const [emailSelect, setEmailSelect] = React.useState<string>()

  async function onCareEmail(
    lead_id: number,
    error_purpose: string,
    success_mail: string
  ): Promise<ResponseUseCase<any>> {
    let resUC: ResponseUseCase<any> = {
      status: false,
      data: undefined,
      message: undefined
    }
    if (purpose === undefined || purpose === '') {
      resUC.message = error_purpose
      return resUC
    }
    let param: ICare = new ICare()

    param.care_type_id = CARE_TYPE.SEND_EMAIL
    param.care_data!.receivers = [emailSelect || '']
    param.care_for_type = CARE_FOR_TYPE.LEAD
    param.lead_id = lead_id
    param.care_data!.subject = emailTemplate?.template_subject
    param.care_data!.content = emailTemplate?.template_text
    param.purpose = purpose
    param.care_data!.template_email = emailTemplate?.id
    param.care_data!.template_emaill_full = emailTemplate?.name
    const res = await ContactAPI.care(param)
    if (res.Status) {
      resUC = {
        status: true,
        data: undefined,
        message: success_mail
      }

      onCancel()
      return resUC
    } else {
      resUC.message = res.Message
      return resUC
    }
  }

  const onCancel = () => {
    setEmailTemplate(undefined)
    setPurpose(undefined)
  }

  return (
    <EmailContactContext.Provider
      value={{
        ...context,
        purpose,
        setPurpose,
        emailTemplate,
        setEmailTemplate,
        emailSelect,
        setEmailSelect,
        onCareEmail,
        onCancel
      }}
    >
      {children}
    </EmailContactContext.Provider>
  )
}
