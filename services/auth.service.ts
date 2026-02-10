import { getApiUrl } from "../constants/api";

export async function driverLogin(
  email: string,
  password: string,
  recaptchaToken: string,
) {
  const url = getApiUrl("/api/login");
  const headers = {
    "Content-Type": "application/json",
    "X-Client-Type": "mobile",
  };
  const body = JSON.stringify({ email, password, recaptchaToken });

  const response = await fetch(url, {
    method: "POST",
    headers,
    body,
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.message || "Error de autenticación");
  }

  const data = await response.json();

  if (!data.permissions || !data.permissions.includes("ACCESS_APP")) {
    throw new Error(
      "Acceso denegado: No tiene permiso para acceder desde la app móvil.",
    );
  }

  return {
    token: data.token,
    email: data.email,
    name: data.name,
    role: data.role,
    companyId: data.companyId,
    permissions: data.permissions,
  };
}
