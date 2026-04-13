"use server";

import { createClient } from "@/lib/supabase/server";

export async function submitLead(formData: {
  name: string;
  phone: string;
  service: string;
}) {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("leads")
    .insert([
      {
        name: formData.name,
        phone: formData.phone,
        service: formData.service,
        status: "New",
      },
    ])
    .select();

  if (error) {
    console.error("Error submitting lead:", error);
    return { success: false, error: error.message };
  }

  return { success: true, data };
}
