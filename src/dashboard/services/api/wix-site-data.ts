import { appInstances } from "@wix/app-management";
import { siteProperties } from "@wix/business-tools";
import { httpClient } from "@wix/essentials";
import { WixSiteData } from "../../../interfaces";

export const fetchWixSiteData = async (): Promise<WixSiteData> => {
  const DEFAULT_LOCALE = {
    country: "US",
    languageCode: "en",
  };

  const { instance, site } = await appInstances.getAppInstance();
  const properties = await getSiteProperties();
  const locale = properties?.locale || DEFAULT_LOCALE;
  const email = properties?.email || "";
  const {
    country = DEFAULT_LOCALE.country,
    languageCode = DEFAULT_LOCALE.languageCode,
  } = locale;

  const billing = instance?.billing;
  const plan = billing?.packageName ?? "Basic";

  return {
    instanceId: instance?.instanceId ?? "",
    currency: site?.paymentCurrency ?? "",
    locale: `${languageCode}-${country}`,
    email,
    siteDisplayName: site?.siteDisplayName ?? "",
    siteUrl: site?.url ?? "",
    subscriptionPlan: plan ?? "Basic",
    appVersion: instance?.appVersion ?? "unknown",
  };
};

const getSiteProperties = async (): Promise<
  siteProperties.Properties | undefined
> => {
  try {
    const { properties } = await siteProperties.getSiteProperties();
    return properties;
  } catch (error: any) {
    console.warn("Primary site properties API failed, trying backup:", error);
    try {
      const response = await httpClient.fetchWithAuth(
        "https://www.wixapis.com/site-properties/v4/properties",
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
        }
      );
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const backupProperties = await response.json();
      return backupProperties.properties as siteProperties.Properties;
    } catch (backupError: any) {
      console.error("Backup site properties API also failed:", backupError);
      throw new Error(
        "Failed to load site data from both primary and backup sources."
      );
    }
  }
};
