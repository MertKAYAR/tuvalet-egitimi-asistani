export type RootStackParamList = {
  RoleSelection: undefined;
  MainApp: undefined;

  // Education stack
  EducationList: undefined;
  EducationDetail: { title: string; content?: string };

  // Games stack
  GamesList: undefined;
  GamePlaceholder: { title: string };

  // Tracking stack
  TrackingList: undefined;
  AddTrackingEntry: undefined;
};

export type TabParamList = {
  Eğitim: undefined;
  Oyun: undefined;
  Hesap: undefined;
};