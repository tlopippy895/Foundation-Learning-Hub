export function validateNigerianPhone(phone: string): boolean {
  // Check Nigerian phone formats (080..., 070..., 090..., 081..., +234...)
  const cleaned = phone.replace(/\s+/g, '').replace(/-/g, '');
  const regex = /^(\+?234|0)[789][01]\d{8}$/;
  return regex.test(cleaned);
}

export function validateEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}
