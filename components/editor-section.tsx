"use client"

import type React from "react"

import { useState, useCallback } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { Upload, ImageIcon, Sparkles, X, Copy, Loader2, Download } from "lucide-react"

interface GeneratedImage {
  url: string
  timestamp: number
}

export function EditorSection() {
  const [uploadedImage, setUploadedImage] = useState<string | null>(null)
  const [prompt, setPrompt] = useState("")
  const [isDragging, setIsDragging] = useState(false)
  const [isGenerating, setIsGenerating] = useState(false)
  const [generatedImages, setGeneratedImages] = useState<GeneratedImage[]>([])
  const [error, setError] = useState<string | null>(null)

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)

    const file = e.dataTransfer.files[0]
    if (file && file.type.startsWith("image/")) {
      const reader = new FileReader()
      reader.onload = (event) => {
        setUploadedImage(event.target?.result as string)
      }
      reader.readAsDataURL(file)
    }
  }, [])

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (event) => {
        setUploadedImage(event.target?.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  const removeImage = () => {
    setUploadedImage(null)
  }

  const handleGenerate = async () => {
    if (!prompt.trim()) {
      setError("Please enter a prompt")
      return
    }

    setIsGenerating(true)
    setError(null)

    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          image: uploadedImage,
          prompt: prompt.trim(),
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.details || data.error || "Failed to generate image")
      }

      // Parse the response to extract image URLs
      console.log("API Response:", data)
      const imageData = data.image
      const imagesArray = data.images || []
      const rawMessage = data.rawMessage

      // Extract the actual URL from the response
      let imageUrl: string | null = null

      // Format 1: image is an object with image_url.url
      if (imageData?.image_url?.url) {
        imageUrl = imageData.image_url.url
      }
      // Format 2: images array with objects containing image_url.url
      else if (imagesArray.length > 0 && imagesArray[0]?.image_url?.url) {
        imageUrl = imagesArray[0].image_url.url
      }
      // Format 3: image is a direct base64 string
      else if (typeof imageData === "string" && imageData.includes("data:image")) {
        imageUrl = imageData
      }
      // Format 4: image is a direct URL string
      else if (typeof imageData === "string" && (imageData.startsWith("https://") || imageData.startsWith("http://"))) {
        imageUrl = imageData
      }

      // If we found an image URL, display it
      if (imageUrl) {
        setGeneratedImages((prev) => [
          {
            url: imageUrl,
            timestamp: Date.now(),
          },
          ...prev,
        ])
        return
      }

      // If image is text, the model refused or returned a message instead of an image
      if (typeof imageData === "string" && imageData) {
        setError(`AI: ${imageData}`)
        return
      }

      // No image data returned
      if (rawMessage?.content && typeof rawMessage.content === "string") {
        setError(`AI: ${rawMessage.content}`)
      } else {
        setError("No image was generated. Please try a different prompt.")
      }
    } catch (err: any) {
      setError(err.message || "Failed to generate image")
    } finally {
      setIsGenerating(false)
    }
  }

  const downloadImage = (url: string, timestamp: number) => {
    const link = document.createElement("a")
    link.href = url
    link.download = `banana-editor-${timestamp}.png`
    link.click()
  }

  return (
    <section id="editor" className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-sm font-semibold text-primary uppercase tracking-wide mb-2">Get Started</h2>
          <h3 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Try The AI Editor</h3>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Experience the power of natural language image editing. Transform any photo with simple text commands.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {/* Prompt Engine Card */}
          <Card className="border-border/50 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Sparkles size={20} className="text-primary" />
                Prompt Engine
              </CardTitle>
              <p className="text-sm text-muted-foreground">Transform your image with AI-powered editing</p>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Image Upload Area */}
              <div>
                <label className="text-sm font-medium text-foreground mb-2 block">Reference Image</label>

                {uploadedImage ? (
                  <div className="relative rounded-lg overflow-hidden border border-border">
                    <img
                      src={uploadedImage || "/placeholder.svg"}
                      alt="Uploaded"
                      className="w-full h-48 object-cover"
                    />
                    <button
                      onClick={removeImage}
                      className="absolute top-2 right-2 p-1 bg-background/80 rounded-full hover:bg-background transition-colors"
                    >
                      <X size={16} />
                    </button>
                  </div>
                ) : (
                  <div
                    onDragOver={(e) => {
                      e.preventDefault()
                      setIsDragging(true)
                    }}
                    onDragLeave={() => setIsDragging(false)}
                    onDrop={handleDrop}
                    className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors cursor-pointer
                      ${isDragging ? "border-primary bg-primary/5" : "border-border hover:border-primary/50"}`}
                  >
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleFileSelect}
                      className="hidden"
                      id="image-upload"
                    />
                    <label htmlFor="image-upload" className="cursor-pointer">
                      <Upload size={32} className="mx-auto mb-3 text-muted-foreground" />
                      <p className="text-sm font-medium text-foreground mb-1">
                        Drop your image here or click to browse
                      </p>
                      <p className="text-xs text-muted-foreground">Max 10MB • PNG, JPG, WebP</p>
                    </label>
                  </div>
                )}
              </div>

              {/* Prompt Input */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="text-sm font-medium text-foreground">Main Prompt</label>
                  <button className="text-muted-foreground hover:text-foreground">
                    <Copy size={14} />
                  </button>
                </div>
                <Textarea
                  placeholder="Describe how you want to transform the image... e.g., 'Place the subject in a snowy mountain scene'"
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  className="min-h-24 resize-none"
                />
              </div>

              {/* Generate Button */}
              <Button
                onClick={handleGenerate}
                disabled={isGenerating || !prompt.trim()}
                className="w-full bg-primary text-primary-foreground hover:bg-primary/90 gap-2"
              >
                {isGenerating ? (
                  <>
                    <Loader2 size={16} className="animate-spin" />
                    Generating...
                  </>
                ) : (
                  <>
                    <Sparkles size={16} />
                    Generate Now
                  </>
                )}
              </Button>

              {/* Error Message */}
              {error && (
                <div className="text-sm text-destructive bg-destructive/10 p-3 rounded-md">
                  {error}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Output Gallery Card */}
          <Card className="border-border/50 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <ImageIcon size={20} className="text-primary" />
                Output Gallery
              </CardTitle>
              <p className="text-sm text-muted-foreground">
                {generatedImages.length > 0
                  ? `${generatedImages.length} image${generatedImages.length > 1 ? "s" : ""} generated`
                  : "Your AI creations appear here instantly"}
              </p>
            </CardHeader>
            <CardContent>
              {isGenerating ? (
                <div className="h-80 flex flex-col items-center justify-center rounded-lg border border-dashed border-border bg-muted/30">
                  <Loader2 size={48} className="animate-spin text-primary mb-4" />
                  <p className="text-sm font-medium text-foreground mb-1">Generating your image...</p>
                  <p className="text-xs text-muted-foreground text-center max-w-xs">
                    This may take a few moments
                  </p>
                </div>
              ) : generatedImages.length > 0 ? (
                <div className="space-y-4 max-h-96 overflow-y-auto">
                  {generatedImages.map((img, index) => (
                    <div key={img.timestamp} className="relative group rounded-lg overflow-hidden border border-border">
                      <img
                        src={img.url}
                        alt={`Generated ${index + 1}`}
                        className="w-full object-cover"
                      />
                      <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                        <Button
                          size="sm"
                          variant="secondary"
                          onClick={() => downloadImage(img.url, img.timestamp)}
                          className="gap-2"
                        >
                          <Download size={14} />
                          Download
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="h-80 flex flex-col items-center justify-center rounded-lg border border-dashed border-border bg-muted/30">
                  <div className="text-6xl mb-4">🍌</div>
                  <p className="text-sm font-medium text-foreground mb-1">Ready for instant generation</p>
                  <p className="text-xs text-muted-foreground text-center max-w-xs">
                    Upload an image and enter your prompt to unleash the power of AI
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
