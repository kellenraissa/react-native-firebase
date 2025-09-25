import {Text, TouchableOpacityProps} from 'react-native';
import {MyButton} from './styles';

interface MyButtonProps extends TouchableOpacityProps {
  title?: string;
  variant?: 'confirm' | 'back';
}

export default function Button({
  title = 'Nome do botão',
  variant = 'confirm',
  ...rest
}: MyButtonProps) {
  return (
    <MyButton {...rest}>
      <Text>{title}</Text>
    </MyButton>
  );
}
