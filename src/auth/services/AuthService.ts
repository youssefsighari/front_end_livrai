// src/services/AuthService.ts
export const login = async (phone: string, password: string) => {
  const resp = await fetch('http://192.168.1.25:3000/api/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ phone, password }),
  });
  const data = await resp.json();
  if (!resp.ok) throw new Error(data.message || 'Échec de connexion');
  return data as { token: string; user: { id: number; role: string; username: string; phone: string } };
};


export const register = async (
  username: string,
  phone: string,
  password: string,
  role: string
) => {
  const resp = await fetch('http://192.168.1.25:3000/api/auth/register', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, phone, password, role }),
  })
  const data = await resp.json()
  if (!resp.ok) throw new Error(data.message || 'Échec de l’enregistrement')
  return data as { token: string; userId: number }
}