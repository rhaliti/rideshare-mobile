"use server";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { identity, validTime } from "@/lib/http";
import { validText } from "@/lib/errors";
import { getStore } from "@/lib/store";
export async function updateTimeAction(form: FormData) {
  const user = await identity();
  await getStore().updateTime(user.id,validText(form.get("id")),validTime(form.get("ora")));
  revalidatePath("/"); revalidatePath("/panel");
  redirect("/panel?ruajtur=1");
}
