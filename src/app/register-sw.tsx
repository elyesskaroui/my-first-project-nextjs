"use client";

import { useEffect } from "react";

export default function RegisterSW() {
  useEffect(() => {
    if ("serviceWorker" in navigator && process.env.NODE_ENV === "production") {
      navigator.serviceWorker
        .register("/sw.js")
        .then((registration) => {
          console.log("Service Worker enregistré avec succès:", registration.scope);
          
          // Vérifier les mises à jour du service worker
          registration.addEventListener("updatefound", () => {
            console.log("Nouvelle version du Service Worker détectée");
          });
        })
        .catch((error) => {
          console.error("Échec de l'enregistrement du Service Worker:", error);
        });
    }
  }, []);

  return null;
}