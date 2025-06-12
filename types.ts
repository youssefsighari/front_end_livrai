  // types.ts
  export type Coord = { latitude: number; longitude: number };
  export type RootStackParamList = {
    Steps: undefined;
    Step1: undefined;
    Step2: {
      departure: string;
      departureCoord: { latitude: number; longitude: number };
    };
    Step3: {
      departure: string;
      departureCoord: { latitude: number; longitude: number };
      arrival: string;
      arrivalCoord: { latitude: number; longitude: number };
    };
    Step4: {
      departure: string;
      departureCoord: Coord;
      arrival: string;
      arrivalCoord: Coord;
      title: string;
      category: string;
      products: string;    // JSON.stringify(products)
      distance: string;
      deliveryDate: string;
    };
     ArmateurActivities: undefined;
  ModifyOfferScreen: {
    id: number;
    price: number;
    from: string;
  };

    Confirmation1: {
      departure: string;
      departureCoord: Coord;
      arrival: string;
      arrivalCoord: Coord;
      title: string;
      category: string;
      products: { label: string; quantity: number }[];
      distance: string;
      deliveryDate: string;
    };

    Confirmation2: {
      departure: string;
      departureCoord: Coord;
      arrival: string;
      arrivalCoord: Coord;
      title: string;
      category: string;
      products: { label: string; quantity: number }[];
      distance: string;
      deliveryDate: string;
    };

    Confirmation3: undefined;
    Profile: undefined;

    Welcome: undefined;
    RegisterScreen: { role: string };
    Login: undefined;
    ChooseRoleScreen: undefined;


    Chat: {
      conversationId: number;
      senderId:       number;
    };
  };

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
