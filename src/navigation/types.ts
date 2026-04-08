export type HomeStackParamList = {
  Home: undefined;
  PlaceDetail: { placeId: string; placeName: string };
};

export type ExploreStackParamList = {
  Explore: undefined;
  PlaceDetail: { placeId: string; placeName: string };
};

export type BookingStackParamList = {
  Booking: undefined;
};

export type ProfileStackParamList = {
  Profile: undefined;
};

export type RootTabParamList = {
  HomeTab: undefined;
  ExploreTab: undefined;
  BookingTab: undefined;
  ProfileTab: undefined;
};
