import styled from 'styled-components/native';
interface MyButtonProps {
  $variant: 'confirm' | 'back';
}

export const MyButton = styled.TouchableOpacity.attrs<MyButtonProps>({})`
  background-color: ${({$variant}) =>
    $variant === 'confirm' ? 'green' : 'red'};
  border-radius: 10px;
  padding: 4px;
  align-self: stretch;
  align-items: center;
`;
