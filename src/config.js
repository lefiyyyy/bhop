// Build-time configuration.
export const CONFIG = {
  title: 'AIRSTRAFE',
  version: '1.0.0',
  saveKey: 'airstrafe_save_v1',
  // CrazyGames Basic Launch: ads are disabled by the platform. Rewarded-ad buttons
  // are hidden while this is false so no button is shown without an effect.
  // Switch to true for Full Launch.
  rewardedAds: false,
  // Midgame ads are requested at natural breaks (between maps). During Basic
  // Launch the SDK answers with 'adsDisabled' and the game simply continues.
  midgameAds: true,
  // Save progress through the CrazyGames Data module (select "Yes, using the
  // Data Module" in the submission flow). Falls back to localStorage.
  useDataModule: true,
  physicsHz: 100,
};
