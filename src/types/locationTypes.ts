export interface IPLocation {
  ip: string;
  isp: string;
  location: {
    city: string,
    country: string,
    geonameID: number,
    lat: number,
    lng: number,
    postalCode: string,
    region: string,
    timezone: string,

  };
}
