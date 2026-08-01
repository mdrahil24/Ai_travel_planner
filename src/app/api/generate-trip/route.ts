import { NextRequest, NextResponse } from "next/server";
import { generateAITrip, GenerateTripParams } from "@/services/openai";

export async function POST(req: NextRequest) {
  try {
    const body: GenerateTripParams = await req.json();

    if (!body.destination || !body.durationDays) {
      return NextResponse.json(
        { error: "Destination and duration are required fields." },
        { status: 400 }
      );
    }

    const tripPlan = await generateAITrip(body);
    return NextResponse.json({ success: true, trip: tripPlan });
  } catch (error: unknown) {
    console.error("API route generate-trip error:", error);
    const message = error instanceof Error ? error.message : "Failed to generate AI trip plan.";
    return NextResponse.json(
      { error: message },
      { status: 500 }
    );
  }
}
