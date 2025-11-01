declare module "*.png" {
  const value: string;
  export default value;
};

declare type OnboardingItemT = {
  id: number;
  image: ImageSourcePropType;
  title: string;
  description: string;
};