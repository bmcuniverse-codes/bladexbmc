import { NextResponse } from "next/server";
import crypto from "crypto";
import { adminClient } from "@/lib/supabase/admin";
import { createClient } from "@/lib/supabase/server";

async function caller() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return null;

  const { data: profile } = await supabase
    .from("profiles")
    .select("role,status")
    .eq("id", user.id)
    .single();

  return profile?.role === "admin" && profile.status === "active" ? user : null;
}

function tempPassword() {
  return crypto.randomBytes(12).toString("base64url") + "A9!";
}

export async function POST(req: Request) {
  if (!(await caller())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await req.json();
  const email = String(body.email || "").trim().toLowerCase();
  const full_name = String(body.full_name || "").trim();

  if (!email) {
    return NextResponse.json({ error: "Email is required." }, { status: 400 });
  }

  if (!full_name) {
    return NextResponse.json({ error: "Full name is required." }, { status: 400 });
  }

  const admin = adminClient();
  const password = tempPassword();

  // The database trigger creates the public.profiles row automatically.
  const { data, error } = await admin.auth.admin.createUser({
    email,
    password,
    email_confirm: true,
    user_metadata: { full_name },
  });

  if (error || !data.user) {
    return NextResponse.json(
      { error: error?.message || "Unable to create account." },
      { status: 400 }
    );
  }

  // The trigger has already created the profile, so update it rather than inserting again.
  const { error: profileError } = await admin
    .from("profiles")
    .update({
      email,
      full_name,
      role: "member",
      status: "active",
      must_change_password: true,
    })
    .eq("id", data.user.id);

  if (profileError) {
    await admin.auth.admin.deleteUser(data.user.id);
    return NextResponse.json(
      { error: profileError.message },
      { status: 500 }
    );
  }

  return NextResponse.json({
    success: true,
    message: "Account created successfully. Give the member the temporary credentials below.",
    user: {
      id: data.user.id,
      email,
      full_name,
    },
    temporary_password: password,
  });
}

export async function PATCH(req: Request) {
  if (!(await caller())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id, action } = await req.json();
  const admin = adminClient();

  if (!id) {
    return NextResponse.json({ error: "User ID is required." }, { status: 400 });
  }

  if (action === "remove") {
    const { error } = await admin
      .from("profiles")
      .update({ status: "removed" })
      .eq("id", id)
      .eq("role", "member");

    return error
      ? NextResponse.json({ error: error.message }, { status: 400 })
      : NextResponse.json({ message: "Account removed from active service." });
  }

  if (action === "suspend" || action === "activate") {
    const status = action === "suspend" ? "suspended" : "active";
    const { error } = await admin
      .from("profiles")
      .update({ status })
      .eq("id", id)
      .eq("role", "member");

    return error
      ? NextResponse.json({ error: error.message }, { status: 400 })
      : NextResponse.json({ message: `Account ${status}.` });
  }

  if (action === "reset") {
    const password = tempPassword();

    const { data: userData, error: userError } =
      await admin.auth.admin.getUserById(id);

    if (userError || !userData.user) {
      return NextResponse.json({ error: "User not found." }, { status: 404 });
    }

    const { error: passwordError } =
      await admin.auth.admin.updateUserById(id, { password });

    if (passwordError) {
      return NextResponse.json(
        { error: passwordError.message },
        { status: 400 }
      );
    }

    const { error: profileError } = await admin
      .from("profiles")
      .update({ must_change_password: true })
      .eq("id", id);

    if (profileError) {
      return NextResponse.json(
        { error: profileError.message },
        { status: 500 }
      );
    }

    return NextResponse.json({
      message: "Temporary password regenerated successfully.",
      temporary_password: password,
      email: userData.user.email || "",
    });
  }

  return NextResponse.json({ error: "Unknown action." }, { status: 400 });
}
