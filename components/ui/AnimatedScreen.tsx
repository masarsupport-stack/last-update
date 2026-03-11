import React, { useEffect } from 'react';
import { StyleSheet } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withDelay,
  Easing,
  interpolate,
} from 'react-native-reanimated';

interface AnimatedScreenProps {
  children: React.ReactNode;
  variant?: 'fade' | 'slideUp' | 'slideRight' | 'fadeSlideUp' | 'scaleIn';
  delay?: number;
  duration?: number;
}

export default function AnimatedScreen({
  children,
  variant = 'fadeSlideUp',
  delay = 0,
  duration = 280,
}: AnimatedScreenProps) {
  const progress = useSharedValue(0);

  useEffect(() => {
    progress.value = withDelay(
      delay,
      withTiming(1, {
        duration,
        easing: Easing.out(Easing.cubic),
      })
    );
  }, []);

  const animatedStyle = useAnimatedStyle(() => {
    switch (variant) {
      case 'fade':
        return { opacity: progress.value };

      case 'slideUp':
        return {
          transform: [
            { translateY: interpolate(progress.value, [0, 1], [30, 0]) },
          ],
          opacity: progress.value,
        };

      case 'slideRight':
        return {
          transform: [
            { translateX: interpolate(progress.value, [0, 1], [-30, 0]) },
          ],
          opacity: progress.value,
        };

      case 'scaleIn':
        return {
          transform: [
            { scale: interpolate(progress.value, [0, 1], [0.95, 1]) },
          ],
          opacity: progress.value,
        };

      case 'fadeSlideUp':
      default:
        return {
          transform: [
            { translateY: interpolate(progress.value, [0, 1], [20, 0]) },
          ],
          opacity: progress.value,
        };
    }
  });

  return (
    <Animated.View style={[styles.container, animatedStyle]}>
      {children}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
