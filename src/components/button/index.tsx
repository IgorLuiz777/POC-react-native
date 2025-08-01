import { Text, TouchableOpacity, TouchableOpacityProps } from "react-native";

type ButtonProps = TouchableOpacityProps & {
  title: string;
  className?: string;
  textClassName?: string;
}

export function Button({ title, className, textClassName, ...rest }: ButtonProps) {

  return (
    <TouchableOpacity activeOpacity={0.5} className={className} {...rest} >
      <Text className={textClassName}>{title}</Text>
    </TouchableOpacity>
  )
}
