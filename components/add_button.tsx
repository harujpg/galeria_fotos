import React from "react";
import { Text, TouchableOpacity } from "react-native";
import { buttonStyles } from "./button_styles";

interface AddType {
  onPress: () => void
}

const AddButton = ({onPress} : AddType) => {
  return (
      <TouchableOpacity style={[buttonStyles.base, buttonStyles.primary]} onPress={onPress} activeOpacity={0.8}>
            <Text style={buttonStyles.icon}>+</Text>
            <Text style={buttonStyles.text}>Adicionar</Text>
     </TouchableOpacity>
  );
}

export default AddButton;