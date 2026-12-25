import { App, Plugin } from "obsidian";
import { IPlaceExtensionSettings, IPlacesExtensionHostSettings } from "places-shared/settings";
import { IPlacePluginExtension, IPlacePluginExtensionExports, registerPlaceExtensionLifecycle, PLACES_EXTENSION_API_VERSION, type ExtensionSettingsGroup } from "places-shared/obsidian/services";
import { configureRequestLogging } from "places-shared/utils";
import { baseUrlSettingItem, countrySettingItem, languageSettingItem } from "places-shared/obsidian/ui";
import { PhotonApiService } from "./PhotonApiService";
import { PHOTON_BASE_URL } from "./PhotonClient";
import { PROVIDER_ICON } from "./provider-icon";

const DEFAULT_SETTINGS: IPlaceExtensionSettings = {
  baseUrl: PHOTON_BASE_URL,
  country: "us",
  language: "en"
};

export default class PhotonPlugin extends Plugin implements IPlacePluginExtension {
  readonly settingsDefaults = DEFAULT_SETTINGS;
  override onload() {
    registerPlaceExtensionLifecycle(this, PROVIDER_ICON);
  }

  getPlaceExports(_app: App, extensionSettings: IPlaceExtensionSettings, mainSettings: IPlacesExtensionHostSettings): IPlacePluginExtensionExports {
    configureRequestLogging(mainSettings.developerMode);

    return {
      apiVersion: PLACES_EXTENSION_API_VERSION,
      providers: [
        {
          name: "photon",
          geocoding: {
            service: new PhotonApiService(extensionSettings),
            icon: PROVIDER_ICON
          },
        }
      ],
      settingsGroup: this.settingsGroup(extensionSettings)
    };
  }

  private settingsGroup(settings: IPlaceExtensionSettings): ExtensionSettingsGroup {
    return {
      heading: "Photon",
      reloadOn: ["baseUrl", "country", "language"],
      displayValue: () => settings.baseUrl === PHOTON_BASE_URL ? "Public service" : "Custom service",
      items: [
        baseUrlSettingItem(PHOTON_BASE_URL),
        countrySettingItem({ desc: "Two-letter country codes, separated by commas." }),
        languageSettingItem("Two-letter language code for result names."),
      ],
    };
  }
}
