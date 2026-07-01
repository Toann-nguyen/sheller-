import React from 'react';
import type { IconMoonProps } from 'react-native-icomoon';
import Icomoon from "react-native-icomoon";
import iconSet from "../../based/assets/font-icon/selection.json";
type IconProps = Omit<IconMoonProps, "iconSet">
 
export function IconBase({ name, ...restProps }: IconProps) {
  return <Icomoon iconSet={iconSet} name={name} {...restProps} />
}