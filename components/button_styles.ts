
import { StyleSheet } from 'react-native';
import { colors } from '../styles/colors';

export const buttonStyles = StyleSheet.create({
  base: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 50,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 4,
    gap: 6,
  },
  icon: {
    color: colors.text,
    fontSize: 20,
    fontWeight: 'bold',
    fontFamily: 'SpaceMono_400Regular',
  },
  text: {
    color: colors.text,
    fontSize: 14,
    fontWeight: '600',
    fontFamily: 'SpaceMono_400Regular',
  },
  primary: {
    backgroundColor: colors.primary,
    shadowColor: colors.primary,
  },
  secondary: {
    backgroundColor: colors.secondary,
    shadowColor: colors.secondary,
  },
  danger: {
    backgroundColor: colors.danger,
    shadowColor: colors.danger,
  },
});
