/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { SampleFoodItem } from "./types";

export const SAMPLE_FOODS: SampleFoodItem[] = [
  {
    id: "nasi_goreng",
    name: "Nasi Goreng Telur Ceplok",
    description: "Nasi goreng kecap khas Indonesia yang disajikan dengan telur mata sapi goreng setengah matang, kerupuk, dan irisan timun segar.",
    imageUrl: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "gado_gado",
    name: "Gado-Gado Gizi Seimbang",
    description: "Campuran sayuran rebus seperti bayam, kangkung, kol, tauge, ditambah tahu, tempe, kentang, telur rebus, disiram dengan bumbu kacang gurih.",
    imageUrl: "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "sate_ayam",
    name: "Sate Ayam Madura",
    description: "Tusukan daging ayam empuk yang dipanggang di atas bara arang, dibaluri bumbu kacang kental khas Madura, dan kecap manis.",
    imageUrl: "https://images.unsplash.com/photo-1529042410759-befb1204b468?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "bubur_ayam",
    name: "Bubur Ayam Jakarta",
    description: "Bubur nasi lembut hangat disajikan dengan kuah kuning gurih, suwiran ayam, cakwe, kacang kedelai goreng, seledri, dan kerupuk.",
    imageUrl: "https://images.unsplash.com/photo-1594968973184-9140fa30776e?auto=format&fit=crop&w=600&q=80"
  }
];

// Helper to provide standard base64 strings of beautiful lightweight PNGs representing each style for on-the-fly live analysis fallback
export const SAMPLE_FOOD_BASE64: Record<string, string> = {
  nasi_goreng: "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==", // simple tiny 1px fallback
  gado_gado: "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==",
  sate_ayam: "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mN88F9QDwAEgQGAf7K9ngAAAABJRU5ErkJggg==",
  bubur_ayam: "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mPk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg=="
};
