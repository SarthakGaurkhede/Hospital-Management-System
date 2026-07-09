const BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8083/hospital';

/**
 * Core request helper. Mirrors the exact routes exposed by
 * com.hospital.rest.controller.HospitalController.
 */
async function request(path, { method = 'GET', body } = {}) {
  let res;
  try {
    res = await fetch(`${BASE_URL}${path}`, {
      method,
      headers: body ? { 'Content-Type': 'application/json' } : undefined,
      body: body !== undefined ? JSON.stringify(body) : undefined,
    });
  } catch (networkErr) {
    throw new Error(
      `Could not reach the backend at ${BASE_URL}. Is the Spring Boot app running on port 8083? (${networkErr.message})`
    );
  }

  // 204 No Content — nothing to parse
  if (res.status === 204) return null;

  let payload = null;
  const text = await res.text();
  if (text) {
    try {
      payload = JSON.parse(text);
    } catch {
      payload = text;
    }
  }

  if (!res.ok) {
    const message =
      (payload && payload.error) ||
      (typeof payload === 'string' ? payload : null) ||
      `Request failed with status ${res.status}`;
    const err = new Error(message);
    err.status = res.status;
    err.payload = payload;
    throw err;
  }

  return payload;
}

const enc = encodeURIComponent;

export const hospitalApi = {
  baseUrl: BASE_URL,

  // ---- Create ----
  create: (hospital) => request('/savedetails', { method: 'POST', body: hospital }),
  createMany: (hospitals) => request('/savemulti', { method: 'POST', body: hospitals }),

  // ---- Read ----
  getAll: () => request('/getdetails'),
  getById: (id) => request(`/getbyid/${enc(id)}`),
  getByName: (name) => request(`/getbyname/${enc(name)}`),
  getByLocation: (location) => request(`/getlocation/${enc(location)}`),
  getByNameAndLocation: (name, location) => request(`/locationandname/${enc(name)}/${enc(location)}`),
  getByNameOrLocation: (name, location) => request(`/locationorname/${enc(name)}/${enc(location)}`),
  getRatingGreaterThan: (rating) => request(`/gethospitalgratervalue/rating/${enc(rating)}`),
  getRatingLessThan: (rating) => request(`/getlessthanvalue/rating/${enc(rating)}`),
  getRatingBetween: (min, max) => request(`/rating/${enc(min)}/${enc(max)}`),
  getInLocationAndRange: (location, min, max) =>
    request(`/inlocationandrange/${enc(location)}/${enc(min)}/${enc(max)}`),
  getSortedByRatingAsc: () => request('/hospitals/sort-by-rating'),

  // ---- Update ----
  update: (id, hospital) => request(`/uptate/${enc(id)}`, { method: 'PUT', body: hospital }),
  patch: (id, partialFields) => request(`/update/${enc(id)}`, { method: 'PATCH', body: partialFields }),

  // ---- Delete ----
  deleteById: (id) => request(`/deleteby/${enc(id)}`, { method: 'DELETE' }),
  deleteByEmail: (email) => request(`/delete/hospital/email/${enc(email)}`, { method: 'DELETE' }),
  deleteByRatingBetween: (min, max) => request(`/delete/rating/${enc(min)}/${enc(max)}`, { method: 'DELETE' }),
  deleteByRatingGreaterThan: (rating) =>
    request(`/delete/rating/graterrating/${enc(rating)}`, { method: 'DELETE' }),
  deleteByRatingGreaterThanAndLocation: (rating, location) =>
    request(`/delete-by-rating-and-location/${enc(rating)}/${enc(location)}`, { method: 'DELETE' }),
  deleteAll: () => request('/deleteAll', { method: 'DELETE' }),
};

/** Empty hospital shape used to seed the create/edit form. */
export function emptyHospital() {
  return {
    name: '',
    location: '',
    rating: 0,
    email: '',
    mobile: '',
    address: { dono: '', street: '', state: '' },
    doctors: [],
  };
}

export function emptyDoctor() {
  return { name: '', specialization: '', location: '' };
}

export function ratingTier(rating) {
  const r = Number(rating) || 0;
  if (r >= 4) return 'good';
  if (r >= 2) return 'mid';
  return 'low';
}
