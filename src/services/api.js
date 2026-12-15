const API_URL = (import.meta.env.VITE_API_URL || 'http://localhost:3000').replace(/\/$/, '');
const BASE_URL = `${API_URL}/api`;

export class ApiError extends Error {
  constructor(message, status = 0) {
    super(message);
    this.status = status;
  }
}

async function request(path, { method = 'GET', body, token } = {}) {
  const headers = { 'Content-Type': 'application/json' };
  if (token) headers.Authorization = `Bearer ${token}`;

  let response;
  try {
    response = await fetch(`${BASE_URL}${path}`, {
      method,
      headers,
      body: body === undefined ? undefined : JSON.stringify(body),
    });
  } catch {
    throw new ApiError(`Tidak bisa terhubung ke API (${API_URL}). Pastikan API sudah berjalan.`);
  }

  const payload = await response.json().catch(() => null);
  if (!response.ok) {
    throw new ApiError(payload?.pesan || `Permintaan gagal (${response.status})`, response.status);
  }
  return payload?.data;
}

<<<<<<< HEAD
export async function loginStudent({
  code = import.meta.env.VITE_STUDENT_CLASS_CODE || 'KLS-7Q2',
  nis = import.meta.env.VITE_STUDENT_NIS || '20261040',
} = {}) {
  const saved = localStorage.getItem('dolan_student_token');
=======
const TOKEN_STORAGE_KEY = 'dolan_student_token';
const CREDENTIALS_STORAGE_KEY = 'dolan_student_credentials';

export function getSavedStudentCredentials() {
  try {
    const raw = localStorage.getItem(CREDENTIALS_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed?.code && parsed?.nis) {
        return {
          code: String(parsed.code).trim(),
          nis: String(parsed.nis).trim(),
        };
      }
    }
  } catch {
    // Abaikan storage yang tidak valid.
  }
  return {
    code: import.meta.env.VITE_STUDENT_CLASS_CODE || 'KLS-7Q2',
    nis: import.meta.env.VITE_STUDENT_NIS || '20261040',
  };
}

export function clearStudentSession() {
  localStorage.removeItem(TOKEN_STORAGE_KEY);
}

export async function loginStudent({
  code,
  nis,
  forceRefresh = false,
} = {}) {
  const defaults = getSavedStudentCredentials();
  const targetCode = (code || defaults.code).trim();
  const targetNis = (nis || defaults.nis).trim();

  const saved = forceRefresh ? null : localStorage.getItem(TOKEN_STORAGE_KEY);
  if (forceRefresh) {
    localStorage.removeItem(TOKEN_STORAGE_KEY);
  }
>>>>>>> branch-lokal
  if (saved) {
    try {
      await getStudentHome(saved);
      return { token: saved };
    } catch (error) {
      if (error.status !== 401) throw error;
<<<<<<< HEAD
      localStorage.removeItem('dolan_student_token');
=======
      localStorage.removeItem(TOKEN_STORAGE_KEY);
>>>>>>> branch-lokal
    }
  }

  const data = await request('/mobile/masuk', {
    method: 'POST',
<<<<<<< HEAD
    body: { kodeKelas: code, nis },
  });
  localStorage.setItem('dolan_student_token', data.token);
=======
    body: { kodeKelas: targetCode, nis: targetNis },
  });
  localStorage.setItem(TOKEN_STORAGE_KEY, data.token);
  localStorage.setItem(
    CREDENTIALS_STORAGE_KEY,
    JSON.stringify({ code: targetCode, nis: targetNis })
  );
  return data;
}

export async function switchStudentAccount({ code, nis }) {
  const targetCode = String(code || '').trim();
  const targetNis = String(nis || '').trim();
  if (!targetCode || !targetNis) {
    throw new ApiError('Kode kelas dan NIS wajib diisi.', 400);
  }

  let data;
  try {
    data = await request('/mobile/masuk', {
      method: 'POST',
      body: { kodeKelas: targetCode, nis: targetNis },
    });
  } catch (error) {
    if (error.status === 401 || error.status === 404) {
      throw new ApiError(
        error.message && !error.message.startsWith('Permintaan gagal')
          ? error.message
          : 'Kode kelas atau NIS tidak cocok. Kamu tidak bisa masuk ke kelas yang bukan kelasmu.',
        error.status
      );
    }
    throw error;
  }

  localStorage.setItem(TOKEN_STORAGE_KEY, data.token);
  localStorage.setItem(
    CREDENTIALS_STORAGE_KEY,
    JSON.stringify({ code: targetCode, nis: targetNis })
  );
>>>>>>> branch-lokal
  return data;
}

export function getStudentHome(token) {
  return request('/mobile/beranda', { token });
}

export function getStudentRanking(token, period = 'minggu') {
  return request(`/mobile/peringkat?periode=${encodeURIComponent(period)}`, { token });
}

export async function joinArenaSession(token, roomCode) {
  const requestStartedAt = Date.now();
  const data = await request('/mobile/sesi/gabung', {
    method: 'POST',
    body: { kodeRoom: roomCode },
    token,
  });
  const serverNowMs = Number(data.serverNowMs);
  const serverOffsetMs = Number.isFinite(serverNowMs)
    ? serverNowMs - (requestStartedAt + Date.now()) / 2
    : 0;
  return {
    ...data,
    progres: data.progres
      ? { ...data.progres, serverOffsetMs }
      : data.progres,
  };
}

export function submitArenaSessionAnswer(token, sessionId, data) {
  return request(`/mobile/sesi/${encodeURIComponent(sessionId)}/jawab`, {
    method: 'POST',
    body: data,
    token,
  });
}

export async function getArenaSessionProgress(token, sessionId) {
  const requestStartedAt = Date.now();
  const data = await request(`/mobile/sesi/${encodeURIComponent(sessionId)}/progres`, { token });
  const serverNowMs = Number(data.serverNowMs);
  return {
    ...data,
    serverOffsetMs: Number.isFinite(serverNowMs)
      ? serverNowMs - (requestStartedAt + Date.now()) / 2
      : 0,
  };
}

export function listExercises(token) {
  return request('/mobile/latihan', { token });
}

export function startExercise(token, exerciseId) {
  return request(`/mobile/latihan/${exerciseId}/mulai`, { method: 'POST', token });
}

export function submitExerciseAnswer(token, attemptId, data) {
  return request(`/mobile/latihan/percobaan/${attemptId}/jawab`, {
    method: 'POST',
    body: data,
    token,
  });
}

export function getExerciseResult(token, attemptId) {
  return request(`/mobile/latihan/percobaan/${attemptId}/hasil`, { token });
}
