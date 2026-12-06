const { onCall, HttpsError } = require("firebase-functions/v2/https");
const { defineSecret } = require("firebase-functions/params");

const GSTIN_API_KEY = defineSecret("GSTIN_API_KEY");

exports.lookupGstin = onCall(
  { region: "asia-south1", secrets: [GSTIN_API_KEY], timeoutSeconds: 20, memory: "256MiB" },
  async (request) => {
    if (!request.auth) {
      throw new HttpsError("unauthenticated", "Sign in to DigiCafe before using GSTIN lookup.");
    }

    const gstin = String(request.data?.gstin || "").trim().toUpperCase();
    if (!/^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z][1-9A-Z]Z[0-9A-Z]$/.test(gstin)) {
      throw new HttpsError("invalid-argument", "Enter a valid 15-character GSTIN.");
    }

    const apiKey = GSTIN_API_KEY.value();
    if (!apiKey) throw new HttpsError("failed-precondition", "GSTIN API key is not configured.");

    let response;
    try {
      response = await fetch(`https://www.gstinapi.in/v1/gstin/${encodeURIComponent(gstin)}`, {
        method: "GET",
        headers: { "x-api-key": apiKey, "Accept": "application/json" },
        signal: AbortSignal.timeout(15000)
      });
    } catch (error) {
      throw new HttpsError("unavailable", "GSTIN provider could not be reached. Please try again.");
    }

    const payload = await response.json().catch(() => ({}));
    if (!response.ok || payload.success !== true || !payload.data) {
      const status = response.status;
      if (status === 401 || status === 403) throw new HttpsError("failed-precondition", "GSTIN API key is invalid or not authorised.");
      if (status === 402) throw new HttpsError("resource-exhausted", "GSTIN API credits are exhausted.");
      if (status === 429) throw new HttpsError("resource-exhausted", "GSTIN API rate limit reached. Try again shortly.");
      if (status === 404) throw new HttpsError("not-found", "No GST registration record was found for this GSTIN.");
      throw new HttpsError("unavailable", "GSTIN lookup failed. Please retry later.");
    }

    const d = payload.data;
    return {
      gstin: d.gstin || gstin,
      legalName: d.legal_name || "",
      tradeName: d.trade_name || "",
      status: d.status || "",
      taxpayerType: d.taxpayer_type || "",
      registrationDate: d.registration_date || "",
      constitution: d.business_constitution || d.constitution_of_business || "",
      principalAddress: d.address || d.principal_place_of_business || "",
      state: d.state || "",
      jurisdiction: d.jurisdiction || "",
      natureOfBusiness: Array.isArray(d.nature_of_business) ? d.nature_of_business : [],
      creditsRemaining: Number.isFinite(payload.credits_remaining) ? payload.credits_remaining : null,
      responseMs: Number.isFinite(payload.response_ms) ? payload.response_ms : null
    };
  }
);
