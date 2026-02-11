import React, { useEffect } from "react";
import { View } from "react-native";
import Animated, {
  Extrapolate,
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
} from "react-native-reanimated";

const DotItem = ({ index }: { index: number }) => {
  const animation = useSharedValue(0);

  useEffect(() => {
    animation.value = withRepeat(withTiming(1, { duration: 1400 }), -1, false);
  }, [animation]);

  const animatedBounceStyle = useAnimatedStyle(() => {
    const translateY = interpolate(
      animation.value,
      [0, 0.5, 1],
      [0, -40, 0],
      Extrapolate.CLAMP,
    );

    const scaleX = interpolate(
      animation.value,
      [0, 0.05, 0.15, 0.5, 0.85, 1],
      [1.4, 0.9, 1, 1, 0.9, 1.4],
      Extrapolate.CLAMP,
    );

    const scaleY = interpolate(
      animation.value,
      [0, 0.05, 0.15, 0.5, 0.85, 1],
      [0.6, 1.1, 1, 1, 1.1, 0.6],
      Extrapolate.CLAMP,
    );

    return {
      transform: [{ translateY }, { scaleX }, { scaleY }],
    };
  });

  const animatedShadowStyle = useAnimatedStyle(() => {
    const shadowScale = interpolate(
      animation.value,
      [0, 0.5, 1],
      [1.4, 0.5, 1.4],
      Extrapolate.CLAMP,
    );

    const shadowOpacity = interpolate(
      animation.value,
      [0, 0.5, 1],
      [0.6, 0.1, 0.6],
      Extrapolate.CLAMP,
    );

    return {
      transform: [{ scale: shadowScale }],
      opacity: shadowOpacity,
    };
  });

  return (
    <View
      style={{
        width: 24,
        height: 80,
        justifyContent: "flex-end",
        alignItems: "center",
      }}
    >
      {/* Bouncing dot */}
      <Animated.View
        style={[
          animatedBounceStyle,
          {
            width: 20,
            height: 20,
            borderRadius: 10,
            backgroundColor: "#06B6D4",
            zIndex: 10,
          },
        ]}
      />

      {/* Shadow */}
      <Animated.View
        style={[
          animatedShadowStyle,
          {
            position: "absolute",
            bottom: -4,
            width: 20,
            height: 6,
            borderRadius: 3,
            backgroundColor: "#06B6D4",
            opacity: 0.4,
          },
        ]}
      />
    </View>
  );
};

export default function KineticDotsLoader() {
  const dots = 4;

  return (
    <View
      style={{
        flexDirection: "row",
        gap: 20,
        alignItems: "center",
        justifyContent: "center",
        paddingVertical: 32,
      }}
    >
      {Array.from({ length: dots }).map((_, i) => (
        <DotItem key={i} index={i} />
      ))}
    </View>
  );
}
