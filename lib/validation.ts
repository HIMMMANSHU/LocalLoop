import type { CreatePostInput, PostCategory, SignupDetails } from "@/types/localLoop";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type ValidationResult<T> = { ok: true; value: T } | { ok: false; error: string };

export function validateLoginForm(form: FormData): ValidationResult<{ email: string; password: string }> {
  const email = getFormValue(form, "email").toLowerCase();
  const password = getFormValue(form, "password");

  if (!emailPattern.test(email)) return { ok: false, error: "Enter a valid email address." };
  if (!password) return { ok: false, error: "Password is required." };

  return { ok: true, value: { email, password } };
}

export function validateSignupForm(form: FormData): ValidationResult<SignupDetails> {
  const name = getFormValue(form, "name");
  const locality = getFormValue(form, "locality");
  const email = getFormValue(form, "email").toLowerCase();
  const password = getFormValue(form, "password");

  if (!name) return { ok: false, error: "Full name is required." };
  if (!emailPattern.test(email)) return { ok: false, error: "Enter a valid email address." };
  if (password.length < 6) return { ok: false, error: "Password needs at least 6 characters." };
  if (!locality) return { ok: false, error: "Locality is required." };

  return { ok: true, value: { name, email, password, locality } };
}

export function validatePostForm(form: FormData): ValidationResult<CreatePostInput> {
  const title = getFormValue(form, "title");
  const body = getFormValue(form, "body");
  const category = getFormValue(form, "category") as PostCategory;
  const landmark = getFormValue(form, "landmark");

  if (!title) return { ok: false, error: "Please add a title before posting." };
  if (!body) return { ok: false, error: "Please add a description before posting." };

  return { ok: true, value: { title, body, category, landmark } };
}

function getFormValue(form: FormData, key: string): string {
  return String(form.get(key) || "").trim();
}
