import React from 'react';

import TextBox, { Button as TextBoxButton } from 'devextreme-react/text-box';
import './form-text-box.css';

type TextboxProps = {
  value: string,
  label?: string,
  isEditing: boolean,
  onValueChange: (data) => void,
  mask?: string,
  icon?: string,
  isRequired?: boolean;

}

export const FormTextbox = ({ isRequired, value, label, isEditing, onValueChange, mask = '', icon, children }: React.PropsWithChildren<TextboxProps>) => {
  return (
    <TextBox
      label={label}
      value={value}
      mask={mask}
      readOnly={isEditing}
      elementAttr={{ class: 'form-editor' }}
      inputAttr={{ class: 'form-editor-input' }}
      stylingMode='filled'
      onValueChange={onValueChange}
    >
      {icon &&
        <TextBoxButton
          name='icon'
          location='before'
          options={{
            icon: icon,
            elementAttr: { class: 'form-editor-icon' }
          }} />
      }
      {children}
    </TextBox>
  );
};