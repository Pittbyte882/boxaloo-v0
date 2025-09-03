"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Mail } from "lucide-react"

export function EmailCapture() {
  return (
    <section id="email-capture" className="py-16 sm:py-24 bg-gray-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <div className="flex items-center justify-center w-16 h-16 bg-green-100 rounded-lg mx-auto mb-6">
            <Mail className="h-8 w-8 text-green-600" />
          </div>
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl mb-6">
            Get Early Access to Boxaloo
          </h2>
          <p className="text-lg text-gray-600 mb-8">
            Be among the first to experience the load board built specifically for box trucks and cargo vans.
          </p>

          <Card className="border-0 shadow-lg">
            <CardContent className="p-4 sm:p-8">
              <div
                className="w-full overflow-hidden rounded-lg"
                style={{
                  height: "600px",
                  minHeight: "500px",
                  maxHeight: "800px",
                }}
              >
                <iframe
                  src="https://api.leadconnectorhq.com/widget/form/qNvxVvGTJqCE0OoZAZoq"
                  className="w-full h-full"
                  style={{
                    border: "none",
                    borderRadius: "8px",
                    display: "block",
                    margin: "0 auto",
                  }}
                  id="inline-qNvxVvGTJqCE0OoZAZoq"
                  data-layout="{'id':'INLINE'}"
                  data-trigger-type="alwaysShow"
                  data-trigger-value=""
                  data-activation-type="alwaysActivated"
                  data-activation-value=""
                  data-deactivation-type="neverDeactivate"
                  data-deactivation-value=""
                  data-form-name="Boxaloo Early Access"
                  data-height="undefined"
                  data-layout-iframe-id="inline-qNvxVvGTJqCE0OoZAZoq"
                  data-form-id="qNvxVvGTJqCE0OoZAZoq"
                  title="Boxaloo Early Access"
                  scrolling="no"
                  frameBorder="0"
                  allowTransparency={true}
                />
              </div>
              <script src="https://link.msgsndr.com/js/form_embed.js" />
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
