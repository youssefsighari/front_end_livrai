// types.ts

export type MarkerType = {
    latitude: number;
    longitude: number;
  };
  
  export type GooglePlaceData = {
    place_id: string;
    description: string;
  };
  
  export type GooglePlaceDetail = {
    geometry: {
      location: {
        lat: number;
        lng: number;
      };
    };
  };
  