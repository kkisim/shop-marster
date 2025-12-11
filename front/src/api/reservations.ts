import api from './client';

export type ReservationStatus = 'REQUESTED' | 'CONFIRMED' | 'CANCELED';

export interface ReservationSummary {
  id: number;
  itemNm: string;
  pickupAt: string;
  status: ReservationStatus;
}

export interface ReservationDetail extends ReservationSummary {
  memberEmail: string;
  memo?: string;
}

export interface ReservationFormPayload {
  itemId: number;
  pickupDateTime: string;
  memo?: string;
  status?: ReservationStatus;
}

export const listReservations = async (page = 0, size = 10) =>
  (await api.get('/reservations', { params: { page, size } })).data as { content: ReservationSummary[] };

export const getReservation = async (id: number) =>
  (await api.get(`/reservations/${id}`)).data as ReservationDetail;

export const createReservation = async (payload: ReservationFormPayload) =>
  (await api.post('/reservations', payload)).data;

export const updateReservation = async (id: number, payload: ReservationFormPayload) =>
  (await api.put(`/reservations/${id}`, payload)).data;

export const cancelReservation = async (id: number) =>
  api.post(`/reservations/${id}/cancel`);
