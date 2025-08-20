import React from "react";
import { Text, TouchableOpacity } from "react-native";
import { buttonStyles } from "./button_styles";

interface SaveType{
  onPress: () => void
}

const SaveButton = ({onPress} : SaveType) => {
  return (
      <TouchableOpacity style={[buttonStyles.base, buttonStyles.secondary]} onPress={onPress} activeOpacity={0.8}>
            <Text style={buttonStyles.icon}>✓</Text>
            <Text style={buttonStyles.text}>Salvar</Text>
     </TouchableOpacity>
  );
}

export default SaveButton;