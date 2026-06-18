import { MaterialIcons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useVideoPlayer, VideoView } from 'expo-video';
import React, { useEffect } from 'react';
import { Pressable, Image as RNImage, Text, View } from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withSequence,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import { styles } from './index.styles';

const BG_IMAGE_URL = 'https://lh3.googleusercontent.com/aida-public/AB6AXuCWG_D7XulHdIKW3hoSKu6fircSDeiqSEYJTKmm4ua1znm6TS3ItNhsz-SgReufAm6IUd88f5Tz6izKMnWjraz4Yb7v9EQ6K2cQw-UE-zF_gW8ho-RFxDw0G_DKLIQ2v-Yf2g9huJUJDcYpRb5DrTCg_VbgW3DatyjAQ6SCzzwl_cBtR267jU1Q1a47mU9Ik_JxMSxV8aW2oF9ZtA9pu98snOvt6A-yYt707VRbuRyAO9iF9l0gtvFyW1oQqWv5YCWGe2QO4VuEuKQ';
const PATTERN_URL = 'https://www.transparenttextures.com/patterns/cubes.png';
const videoSource = require('../assets/videos/intro.vd.mp4');

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export default function OnboardingScreen() {
  const router = useRouter();

  const floatAnim = useSharedValue(0);
  const scaleAnim = useSharedValue(1);

  const player = useVideoPlayer(videoSource, player => {
    player.loop = false;
    player.play();
  });

  useEffect(() => {
    // Floating magical book element animation
    floatAnim.value = withRepeat(
      withSequence(
        withTiming(-12, { duration: 2500, easing: Easing.inOut(Easing.ease) }),
        withTiming(0, { duration: 2500, easing: Easing.inOut(Easing.ease) })
      ),
      -1,
      true
    );
  }, []);

  const handlePressIn = () => {
    scaleAnim.value = withSpring(0.9);
  };

  const handlePressOut = () => {
    scaleAnim.value = withSpring(1);
  };

  const handleEnter = () => {
    router.replace('/home');
  };

  const floatAnimatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ translateY: floatAnim.value }],
    };
  });

  const buttonAnimatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ scale: scaleAnim.value }],
    };
  });

  return (
    <View style={styles.container}>
      <StatusBar style="light" />

      {/* Cinematic Background */}
      <View style={styles.backgroundLayer}>
        <Image
          source={BG_IMAGE_URL}
          style={styles.bgImage}
          contentFit="cover"
        />
        <View style={styles.gradientOverlay} />
        <RNImage
          source={{ uri: PATTERN_URL }}
          style={styles.patternOverlay}
          resizeMode="repeat"
        />
      </View>

      {/* Main Content Layer */}
      <View style={styles.mainContent}>

        {/* Top Branding (Exactly from Stitch HTML) */}
        <View style={styles.header}>
          <Text style={styles.subtitle}>The Digital Sanctuary for Arabic Literature</Text>
        </View>

        {/* Floating Video representing the magical book */}
        <Animated.View style={[styles.videoWrapper, floatAnimatedStyle]}>
          <VideoView
            player={player}
            style={styles.video}
            contentFit="cover"
            nativeControls={false}
          />
        </Animated.View>

        {/* Bottom Interaction */}
        <View style={styles.footer}>
          <AnimatedPressable
            style={[styles.arrowButton, buttonAnimatedStyle]}
            onPressIn={handlePressIn}
            onPressOut={handlePressOut}
            onPress={handleEnter}
          >
            <MaterialIcons name="keyboard-arrow-down" size={32} color="#ffffff" />
          </AnimatedPressable>
        </View>

      </View>
    </View>
  );
}