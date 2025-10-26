import { NextResponse } from "next/server";

type ContactPayload = {
  name?: string;
  email?: string;
  message?: string;
};

export async function POST(request: Request) {
  const data = (await request.json()) as ContactPayload;

  if (!data.name || !data.email || !data.message) {
    return NextResponse.json({ success: false, message: "Missing required fields" }, { status: 400 });
  }

  if (!/^\S+@\S+\.\S+$/.test(data.email)) {
    return NextResponse.json({ success: false, message: "Invalid email" }, { status: 400 });
  }

  console.info("Contact message received", {
    name: data.name,
    email: data.email,
    characters: data.message.length,
  });

  return NextResponse.json({ success: true, message: "Message received" });
}
