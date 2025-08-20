import React from "react";
import { TouchableOpacity, Text } from "react-native";
import { buttonStyles } from "./button_styles";

interface Delete{
  onPress: () => void
}

const DeleteButton = ({onPress} : Delete) => {
  return (
      <TouchableOpacity style={[buttonStyles.base, buttonStyles.danger]} onPress={onPress}>
            <Text style={buttonStyles.text}>Remover</Text>
      </TouchableOpacity>
  );
}

export default DeleteButton;