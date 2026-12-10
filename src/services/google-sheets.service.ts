import "server-only";
import { google } from "googleapis";

export type EnquiryRecord = {
  fullName: string;
  email: string;
  phone: string;
  service: string;
  message: string;
};

function getPrivateKey(): string {
  const raw = process.env.GOOGLE_PRIVATE_KEY ?? "";
  if (!raw) {
    throw new Error("GOOGLE_PRIVATE_KEY is not configured");
  }

  let key = raw.trim();

  // Strip surrounding quotes if the value was pasted with them.
  if (
    (key.startsWith('"') && key.endsWith('"')) ||
    (key.startsWith("'") && key.endsWith("'"))
  ) {
    key = key.slice(1, -1);
  }

  // Handle both real newlines (.env expansion) and literal "\n" escapes
  // (common when the key is set in a hosting provider's dashboard).
  key = key.replace(/\\n/g, "\n").replace(/\r/g, "").trim();

  // The key may be stored as a bare base64 body; wrap it into valid PEM.
  if (!key.includes("-----BEGIN PRIVATE KEY-----")) {
    key = `-----BEGIN PRIVATE KEY-----\n${key}`;
  }
  if (!key.includes("-----END PRIVATE KEY-----")) {
    key = `${key}\n-----END PRIVATE KEY-----`;
  }

  return key.endsWith("\n") ? key : `${key}\n`;
}

function getSheetsClient() {
  const email = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL;
  if (!email) {
    throw new Error("GOOGLE_SERVICE_ACCOUNT_EMAIL is not configured");
  }

  const auth = new google.auth.JWT({
    email,
    key: getPrivateKey(),
    scopes: ["https://www.googleapis.com/auth/spreadsheets"],
  });

  return google.sheets({ version: "v4", auth });
}

// Prevents spreadsheet formula injection (=, +, -, @ at the start of a cell).
function sanitizeCell(value: string): string {
  return /^[=+\-@]/.test(value) ? `'${value}` : value;
}

export async function appendEnquiryToSheet(data: EnquiryRecord): Promise<void> {
  const sheetId = process.env.GOOGLE_SHEET_ID;
  if (!sheetId) {
    throw new Error("GOOGLE_SHEET_ID is not configured");
  }

  const sheetName = process.env.GOOGLE_SHEET_NAME?.trim() || "Sheet1";
  const sheets = getSheetsClient();

  const submittedAt = new Date().toLocaleString("sv-SE", {
  timeZone: "Asia/Kathmandu",
});

  await sheets.spreadsheets.values.append({
    spreadsheetId: sheetId,
    range: `${sheetName}!A:F`,
    valueInputOption: "USER_ENTERED",
    insertDataOption: "INSERT_ROWS",
    requestBody: {
      values: [
        [
          submittedAt,
          sanitizeCell(data.fullName),
          sanitizeCell(data.email),
          sanitizeCell(data.phone),
          sanitizeCell(data.service),
          sanitizeCell(data.message),
        ],
      ],
    },
  });
}
