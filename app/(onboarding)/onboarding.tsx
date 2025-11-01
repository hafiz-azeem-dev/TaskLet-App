import FontAwesome6 from "@expo/vector-icons/FontAwesome6";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import React, { useRef, useState } from "react";
import SwiperFlatList from "react-native-swiper-flatlist";
import { router } from "expo-router";
import { widthPercentage } from "@/utils/dimensions";
import { Image } from "expo-image";
import { OnboardingData } from "@/constants/constants";
import { Colors } from "@/constants/color";
import PrimaryButton from "@/components/primary-button";
import { useOnboarding } from "@/contexts/onboarding-context";

const Onboarding = () => {
  const { setOnboardingComplete } = useOnboarding();
  const swiperRef = useRef<SwiperFlatList>(null);
  const [currentSlide, setCurrentSlide] = useState(0);

  const handleCompleteOnboarding = async () => {
    await setOnboardingComplete(true);
    router.replace("/(main)/" as any);
  };

  const renderOnboardingItem = ({ item }: { item: OnboardingItemT }) => {
    return (
      <View
        style={[
          styles.onboardingItemContainer,
          { width: widthPercentage(100) },
        ]}
      >
        <Image
          source={item.image}
          contentFit="contain"
          style={[styles.onboardingItemImage]}
        />
        <Text
          style={[styles.onboardingItemTitle, { color: Colors.primaryText }]}
        >
          {item.title}
        </Text>
        <Text
          style={[
            styles.onboardingItemDescription,
            { color: Colors.secondaryText },
          ]}
        >
          {item.description}
        </Text>
      </View>
    );
  };

  return (
    <View
      style={[
        styles.mainContainer,
        { backgroundColor: Colors.primaryBackground },
      ]}
    >
      <TouchableOpacity
        style={styles.skipBtn}
        onPress={handleCompleteOnboarding}
      >
        <Text style={[styles.skipText, { color: Colors.primaryGText }]}>
          Skip
        </Text>
      </TouchableOpacity>
      <View style={{ flex: 1 }}>
        <SwiperFlatList
          ref={swiperRef}
          index={currentSlide}
          data={OnboardingData}
          renderItem={renderOnboardingItem}
          keyExtractor={(item, index) => index.toString()}
          paginationStyle={styles.pagination}
          paginationActiveColor={Colors.accentBackground}
          paginationStyleItem={{
            ...styles.paginationDot,
            backgroundColor: Colors.accentBackground,
          }}
          onChangeIndex={({ index }) => setCurrentSlide(index)}
        />
      </View>
      <View style={styles.bottomContainer}>
        {currentSlide === 2 ? (
          <PrimaryButton
            title="Get Started"
            onPress={handleCompleteOnboarding}
            style={{ width: "100%" }}
          />
        ) : (
          <>
            <View style={styles.pagination}>
              {OnboardingData.map((_, index) => (
                <View
                  key={index}
                  style={[
                    styles.paginationDot,
                    { backgroundColor: Colors.paginationDot },
                    index === currentSlide && {
                      backgroundColor: Colors.primaryGText,
                    },
                  ]}
                />
              ))}
            </View>
            <View style={styles.progressButton}>
              <TouchableOpacity
                onPress={() => {
                  const nextIndex = currentSlide + 1;
                  swiperRef.current?.scrollToIndex({
                    index: nextIndex,
                    animated: true,
                  });
                }}
                style={[
                  styles.progressRightButton,
                  { backgroundColor: Colors.gradientButtonGE },
                ]}
              >
                <FontAwesome6
                  name="angle-right"
                  size={24}
                  color={Colors.primaryBackground}
                />
              </TouchableOpacity>
            </View>
          </>
        )}
      </View>
    </View>
  );
};

export default Onboarding;

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    paddingVertical: 20,
  },
  skipBtn: {
    alignSelf: "flex-end",
    paddingVertical: 6,
    marginRight: 20,
  },
  skipText: {
    fontSize: 18,
    fontFamily: "UrbanistSemiBold600",
    textAlign: "center",
  },
  onboardingItemContainer: {
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
  },
  onboardingItemImage: {
    width: 320,
    height: 350,
    marginBottom: 20,
  },
  onboardingItemTitle: {
    fontSize: 26,
    textAlign: "center",
    fontFamily: "UrbanistBold700",
    marginTop: 20,
  },
  onboardingItemDescription: {
    fontSize: 18,
    textAlign: "center",
    fontFamily: "UrbanistMedium500",
    marginTop: 10,
  },
  pagination: {
    flexDirection: "row",
  },
  paginationDot: {
    width: 10,
    height: 10,
    borderRadius: 50,
    marginHorizontal: 5,
  },
  bottomContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
  },
  progressButton: {
    flexDirection: "row",
    alignItems: "center",
  },
  progressRightButton: {
    borderRadius: 55,
    height: 54,
    width: 55,
    justifyContent: "center",
    alignItems: "center",
  },
});