export interface Provider {
  providerBusinessName: string;
  addressLine1: string;
  city: string;
  province: string;
  postalCode: string;
  phoneNo: string;
  lat: number | null;
  lng: number | null;
}
