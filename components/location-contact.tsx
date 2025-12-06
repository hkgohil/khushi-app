"use client"

import { motion } from "framer-motion"
import { MapPin, Phone, Mail } from "lucide-react"

export default function LocationContact() {
  return (
    <section className="py-16 md:py-24 bg-secondary/30">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="font-playfair text-4xl md:text-5xl font-bold text-foreground mb-3">Visit Khushi Ladies Tailor Shop</h2>
          <p className="text-muted-foreground text-lg">Find us or connect with Mayurbhai Gohil</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Google Maps Embed */}
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3722.526316161596!2d72.81730437527286!3d21.19520118126313!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be0529168555555%3A0x7c11111111111111!2sKhushi%20Ladies%20Tailor!5e0!3m2!1sen!2sin!4v1733456789012!5m2!1sen!2sin"
            width="100%"
            height="400"
            style={{ border: 0 }}
            allowFullScreen={true}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            {/* Phone */}
            <div>
              <div className="flex items-start gap-4">
                <Phone className="w-6 h-6 text-primary mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-playfair text-xl font-semibold text-foreground mb-2">Call Khushi Ladies Tailor Shop</h3>
                  <a href="tel:9714015162" className="text-primary hover:underline text-lg font-semibold">
                    9714015162
                  </a>
                </div>
              </div>
            </div>

            {/* Email */}
            <div>
              <div className="flex items-start gap-4">
                <Mail className="w-6 h-6 text-primary mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-playfair text-xl font-semibold text-foreground mb-2">Email Us</h3>
                  <a href="mailto:mayurgohil1102@gmail.com" className="text-primary hover:underline">
                    mayurgohil1102@gmail.com
                  </a>
                </div>
              </div>
            </div>

            {/* Address */}
            <div>
              <div className="flex items-start gap-4">
                <MapPin className="w-6 h-6 text-primary mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-playfair text-xl font-semibold text-foreground mb-2">Visit Us</h3>
                  <p className="text-muted-foreground">
                    Khushi Ladies Tailor
                    <br />
                    Khushi Ladies Tailor , Shubhlaxmi Complex ,Ground Floor , Dangigev Society Vibhag 1 , Punagam Surat.
                    <br />
                  </p>
                </div>
              </div>
            </div>

            {/* Get Directions Button */}
            <button
              onClick={() => window.open("https://maps.google.com", "_blank")}
              className="w-full bg-accent text-accent-foreground px-6 py-3 rounded-lg font-semibold hover:bg-accent/90 transition-colors"
            >
              Get Directions
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
