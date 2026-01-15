import { NextRequest, NextResponse } from "next/server"
import OpenAI from "openai"

const openai = new OpenAI({
  baseURL: process.env.OPENROUTER_BASE_URL || "https://openrouter.ai/api/v1",
  apiKey: process.env.OPENROUTER_API_KEY,
  defaultHeaders: {
    "HTTP-Referer": process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
    "X-Title": "Banana Editor",
  },
})

export async function POST(req: NextRequest) {
  try {
    const { image, prompt } = await req.json()

    if (!prompt) {
      return NextResponse.json(
        { error: "Prompt is required" },
        { status: 400 }
      )
    }

    // Build messages array
    const messages: OpenAI.Chat.Completions.ChatCompletionMessageParam[] = [
      {
        role: "user",
        content: [
          { type: "text", text: prompt },
        ],
      },
    ]

    // Add image if provided (base64 format)
    if (image) {
      const imageContent = {
        type: "image_url" as const,
        image_url: {
          url: image,
        },
      }
      ;(messages[0].content as Array<{ type: string; text?: string; image_url?: { url: string } }>).unshift(imageContent)
    }

    const completion = await openai.chat.completions.create({
      model: process.env.OPENROUTER_MODEL || "google/gemini-2.5-flash-image",
      messages,
      modalities: ["text", "image"],
      max_tokens: 4096, // Reduce to fit within credit limits
    })

    // Log the full response for debugging
    console.log("Completion:", JSON.stringify(completion, null, 2))

    // Extract the generated image from response
    // OpenRouter image generation models return images in the `images` field
    const message = completion.choices[0]?.message
    const images = (message as any)?.images || []

    // images is an array of base64 data URLs like ["data:image/png;base64,..."]
    const imageData = images.length > 0 ? images[0] : null

    return NextResponse.json({
      success: true,
      image: imageData,
      images: images,
      usage: completion.usage,
    })
  } catch (error: any) {
    console.error("Error generating image:", error)
    return NextResponse.json(
      {
        error: "Failed to generate image",
        details: error?.message || "Unknown error",
      },
      { status: 500 }
    )
  }
}

export const runtime = "edge"
