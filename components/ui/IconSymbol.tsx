// This file is a fallback for using MaterialIcons on Android and web.

import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { SymbolWeight } from "expo-symbols";
import React from "react";
import { OpaqueColorValue, StyleProp, ViewStyle } from "react-native";
const MAPPING = {
  "house.fill": "home",
  "star.fill": "thumb-up",
  "clock.fill": "access-time",
  "briefcase.fill": "work",
  "person.fill": "person",
  settings: "settings",
} as const;

export type IconSymbolName = keyof typeof MAPPING;

export function IconSymbol({
  name,
  size = 24,
  color,
  style,
}: {
  name: IconSymbolName;
  size?: number;
  color: string | OpaqueColorValue;
  style?: StyleProp<ViewStyle>;
  weight?: SymbolWeight;
}) {
  const materialIconName = MAPPING[name];

  if (!materialIconName) {
    console.error(`IconSymbol: No mapping found for name "${name}"`);
    return null; // Return null if the mapping doesn't exist
  }

  return (
    <MaterialIcons
      color={color}
      size={size}
      name={materialIconName}
      // style={style}
    />
  );
}
