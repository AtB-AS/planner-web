import { Language } from '@atb/translations/commons';
import atb from '../../../orgs/atb.json';
import fram from '../../../orgs/fram.json';
import nfk from '../../../orgs/nfk.json';
import vkt from '../../../orgs/vkt.json';
import farte from '../../../orgs/farte.json';

export type WEBSHOP_ORGS = 'nfk' | 'atb' | 'fram' | 'vkt' | 'farte';
export type ENVIRONMENT = 'dev' | 'staging' | 'prod';
export type MAPBOX_DATA = {
  accessToken: string;
  style: string;
  styleAndId: string;
  mapboxUserName: string;
  mapboxNsrTilesetId: string;
  mapboxNsrSourceLayerId: string;
  defaultLat: number;
  defaultLng: number;
};

export type TranslatableUrl = { default: string } & Partial<{
  [isoCode in `${Language}`]: string;
}>;
export type AppLinks = {
  iosAppIds: string[];
  androidApps: { packageName: string; sha256CertFingerprints: string[] }[];
};
export type OrgData = {
  orgId: WEBSHOP_ORGS;
  authorityId: string;
  supportEmail: string;
  enabledLanguages?: Language[];

  fylkeskommune?: {
    name: string;
    logoSrc: string;
    logoSrcDark: string;
  };

  featureConfig: {
    replaceTitleWithLogoInHeader?: boolean;
    forceTheme?: 'light' | 'dark';
    enableShowTripPatternPrice: boolean;
    disableBoatComboPriceSearch?: boolean;
    disableMapInTripSearchResultsOnMobile?: boolean;
  };

  urls: {
    privacyDeclarationUrl: TranslatableUrl;
    accessibilityStatementUrl: TranslatableUrl;

    helpUrl?: TranslatableUrl;
    supportUrl?: TranslatableUrl;

    instagramLink?: string;
    facebookLink?: string;
    twitterLink?: string;
    homePageUrl: {
      name: string;
      href: string;
    };
    ticketInfoUrl?: TranslatableUrl;
    purchaseTicketUrl?: TranslatableUrl;
    androidAppUrl?: TranslatableUrl;
    iosAppUrl?: TranslatableUrl;

    sitemapUrls: {
      dev: string;
      staging: string;
      prod: string;
    };
  };
  journeyApiConfigurations: {
    waitReluctance?: number;
    walkingReluctance?: number;
    transferPenalty?: number;
    defaultTransferSlack?: number;
  };
  embed?: {
    // Origins allowed to embed /embed pages in an iframe (CSP frame-ancestors),
    // e.g. "https://atb.no" or "https://*.atb.no".
    allowedOrigins: string[];
  };
  appLinks?: Partial<Record<ENVIRONMENT, AppLinks>>;
};

const orgDataById: Record<WEBSHOP_ORGS, OrgData> = {
  atb: atb as OrgData,
  nfk: nfk as OrgData,
  fram: fram as OrgData,
  vkt: vkt as OrgData,
  farte: farte as OrgData,
};

export const allOrgs = Object.keys(orgDataById) as WEBSHOP_ORGS[];

export function getOrgDataFor(orgId: WEBSHOP_ORGS): OrgData {
  return orgDataById[orgId];
}

export function getOrgData(): OrgData {
  return getOrgDataFor(getCurrentOrg());
}

export const currentOrg = getCurrentOrg();
export const mapboxData = getMapboxData();

export function getAppLinks(): AppLinks | undefined {
  const environment = process.env.NEXT_PUBLIC_ENVIRONMENT as ENVIRONMENT;
  return getOrgData().appLinks?.[environment];
}

export function getConfigUrl(url: TranslatableUrl, lang: Language) {
  return url[lang] ?? url.default;
}

export function byOrg<T>(values: Record<WEBSHOP_ORGS, T>): T;
export function byOrg<T>(values: { [org in WEBSHOP_ORGS]?: T }): T | undefined;
export function byOrg<T>(values: {
  [org in WEBSHOP_ORGS]?: T;
}): T | undefined {
  return values[currentOrg];
}

function getCurrentOrg(): WEBSHOP_ORGS {
  const orgId = process.env.NEXT_PUBLIC_PLANNER_ORG_ID;
  switch (orgId) {
    case 'atb':
      return 'atb';
    case 'nfk':
      return 'nfk';
    case 'fram':
      return 'fram';
    case 'vkt':
      return 'vkt';
    case 'farte':
      return 'farte';
  }

  throw new Error('NEXT_PUBLIC_PLANNER_ORG_ID required but missing');
}

function getMapboxData(): MAPBOX_DATA {
  const accessToken = process.env.NEXT_PUBLIC_MAPBOX_API_TOKEN;
  const style = process.env.NEXT_PUBLIC_MAPBOX_STOP_PLACES_STYLE_URL;
  const mapboxUserName = process.env.NEXT_PUBLIC_MAPBOX_USER_NAME;
  const mapboxNsrTilesetId = process.env.NEXT_PUBLIC_MAPBOX_NSR_TILESET_ID;
  const mapboxNsrSourceLayerId =
    process.env.NEXT_PUBLIC_MAPBOX_NSR_SOURCE_LAYER_ID;
  const defaultLat = process.env.NEXT_PUBLIC_MAPBOX_DEFAULT_LAT;
  const defaultLng = process.env.NEXT_PUBLIC_MAPBOX_DEFAULT_LNG;

  if (
    !accessToken ||
    !style ||
    !mapboxUserName ||
    !mapboxNsrTilesetId ||
    !mapboxNsrSourceLayerId ||
    !defaultLat ||
    !defaultLng
  ) {
    throw new Error('Mapbox data required but missing');
  }

  const styleAndId = style.replace('mapbox://styles/', '');

  return {
    accessToken,
    style,
    styleAndId,
    mapboxUserName,
    mapboxNsrTilesetId,
    mapboxNsrSourceLayerId,
    defaultLat: parseFloat(parseFloat(defaultLat).toFixed(10)),
    defaultLng: parseFloat(parseFloat(defaultLng).toFixed(10)),
  };
}
