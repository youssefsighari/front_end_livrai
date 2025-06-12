// src/services/modifyOfferService.ts
import axios from 'axios';

export type CounterOfferParams = {
  armateur_id: number;
  offre_id: number;
  modified_price: number;
};

const API_URL = 'http://192.168.1.25:3000/api/contre-offres';

export function postCounterOffer(params: CounterOfferParams) {
  return axios.post(API_URL, params);
}
