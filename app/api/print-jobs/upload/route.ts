import { createClient } from "@/lib/supabase/server";
import { NextRequest, NextResponse } from "next/server";
import { generateJobNumber } from "@/lib/utils";

export async function POST(request: NextRequest) {
  try {
    const supabase = await createClient();
    const formData = await request.formData();

    const {
      data: { user },
    } = await supabase.auth.getUser();

    const files = formData.getAll("files") as File[];
    const materialType = formData.get("materialType") as string;
    const colorPreference = formData.get("colorPreference") as string;
    const quantity = parseInt(formData.get("quantity") as string) || 1;
    const notes = formData.get("notes") as string;

    if (!files || files.length === 0) {
      return NextResponse.json({ error: "No files uploaded" }, { status: 400 });
    }

    // Upload files to Supabase Storage
    const fileUrls: string[] = [];
    const fileNames: string[] = [];

    for (const file of files) {
      const fileName = `${Date.now()}-${file.name}`;
      const filePath = `print-jobs/${user?.id || "guest"}/${fileName}`;

      const { data: uploadData, error: uploadError } = await supabase.storage
        .from("print-files")
        .upload(filePath, file, {
          contentType: file.type,
          upsert: false,
        });

      if (uploadError) {
        console.error("Upload error:", uploadError);
        continue;
      }

      const {
        data: { publicUrl },
      } = supabase.storage.from("print-files").getPublicUrl(filePath);

      fileUrls.push(publicUrl);
      fileNames.push(file.name);
    }

    if (fileUrls.length === 0) {
      return NextResponse.json(
        { error: "Failed to upload files" },
        { status: 500 }
      );
    }

    // Create print job
    const { data: printJob, error: jobError } = await supabase
      .from("print_jobs")
      .insert({
        user_id: user?.id || null,
        file_urls: fileUrls,
        file_names: fileNames,
        material_type: materialType || null,
        color_preference: colorPreference || null,
        quantity,
        notes: notes || null,
        status: "pending",
      })
      .select()
      .single();

    if (jobError) {
      return NextResponse.json({ error: jobError.message }, { status: 500 });
    }

    return NextResponse.json({ success: true, printJob });
  } catch (error: any) {
    console.error("Error creating print job:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
