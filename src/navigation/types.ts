export type RootStackParamList = {
  MainTabs: undefined;
  Details: { id: string; title?: string };
};

export type MainTabParamList = {
  Home: undefined;
  Search: undefined;
  Profile: undefined;
  Settings: undefined;
};

declare global {
  namespace ReactNavigation {
    interface RootParamList extends RootStackParamList {}
  }
}

