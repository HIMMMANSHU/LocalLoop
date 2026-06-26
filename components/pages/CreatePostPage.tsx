"use client";

import { FormEvent, useState } from "react";
import { useLocalLoop } from "@/components/LocalLoopProvider";
import { postFilters } from "@/data/localData";
import { validatePostForm } from "@/lib/validation";
import { Card, FormInput, InlineError, PageHeader } from "@/components/ui/primitives";

export function CreatePostPage() {
  const { createPost } = useLocalLoop();
  const [error, setError] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    const validation = validatePostForm(new FormData(event.currentTarget));

    if (!validation.ok) {
      setError(validation.error);
      return;
    }

    createPost(validation.value);
  }

  return (
    <section className="max-w-3xl">
      <PageHeader title="Create Local Post" copy="Share a need, update, event, recommendation, or local discovery." />
      <Card>
        <form className="space-y-4" onSubmit={handleSubmit} noValidate>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="space-y-2 text-sm font-bold text-local-muted">
              Category
              <select name="category" className="min-h-12 w-full rounded-xl border border-local-line bg-white px-4 text-local-ink outline-none focus:border-brand-700">
                {postFilters.filter((item) => item !== "All").map((item) => <option key={item}>{item}</option>)}
              </select>
            </label>
            <FormInput name="landmark" label="Landmark" placeholder="Carter Road" />
          </div>
          <FormInput name="title" label="Title" placeholder="What should neighbors know?" />
          <label className="space-y-2 text-sm font-bold text-local-muted">
            Description
            <textarea name="body" rows={6} className="w-full rounded-xl border border-local-line bg-white px-4 py-3 text-local-ink outline-none focus:border-brand-700" placeholder="Add helpful details..." />
          </label>
          <InlineError message={error} />
          <button className="inline-flex min-h-12 w-full items-center justify-center rounded-xl bg-brand-700 px-5 font-bold text-white shadow-soft hover:bg-brand-800" type="submit">
            Post
          </button>
        </form>
      </Card>
    </section>
  );
}
