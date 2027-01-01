import type { IPlaceExtensionSettings } from "places-shared/settings";
import { PhotonSearch } from "places-shared/services";
import { PHOTON_BASE_URL, photonRequest } from "./PhotonClient";

export class PhotonApiService extends PhotonSearch {
  constructor(settings: IPlaceExtensionSettings) {
    super(settings, "photon", "© OpenStreetMap contributors",
      (path, params) => photonRequest(settings.baseUrl?.trim() || PHOTON_BASE_URL, path, params));
  }
}
