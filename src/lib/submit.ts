/** Sends a form to Netlify Forms. Throws if it was not accepted. Uses multipart only when a file is attached. */
export async function submitNetlifyForm(form: HTMLFormElement) {
  const data = new FormData(form);
  const hasFile = Array.from(form.elements).some((el) => el instanceof HTMLInputElement && el.type === "file" && (el.files?.length ?? 0) > 0);
  const res = hasFile
    ? await fetch("/__forms.html", { method: "POST", body: data })
    : await fetch("/__forms.html", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams(data as unknown as Record<string, string>).toString(),
      });
  if (!res.ok) throw new Error(String(res.status));
}
