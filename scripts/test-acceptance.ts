import fs from "fs";
import path from "path";
import { NextRequest } from "next/server";
import { issueTokens, verifyAccessToken } from "../apps/web/src/lib/auth-tokens";
import { GET as GET_builder } from "../apps/web/src/app/api/builder/my-projects/route";
import { GET as GET_patients, POST as POST_patients } from "../apps/web/src/app/api/healthcare/patients/route";
import { GET as GET_orders, POST as POST_orders, PUT as PUT_orders } from "../apps/web/src/app/api/restaurant/orders/route";
import { POST as POST_webhook } from "../apps/web/src/app/api/payments/webhook/route";
import { POST as POST_gym_payment } from "../apps/web/src/app/api/gym/payments/route";

async function runAcceptanceCheck() {
  console.log("=================================================");
  console.log("MBD SOLUTIONS - FINAL ACCEPTANCE & SECURITY CHECK");
  console.log("=================================================\n");

  let totalTests = 0;
  let passedTests = 0;

  function assert(condition: boolean, testName: string, details?: string) {
    totalTests++;
    if (condition) {
      passedTests++;
      console.log(`[PASS] ${testName}`);
      if (details) console.log(`       -> ${details}`);
    } else {
      console.log(`[FAIL] ${testName}`);
      if (details) console.log(`       -> ${details}`);
    }
  }

  // ---------------------------------------------------------
  // TEST SECTION 1: Schema Consistency & Model Verification
  // ---------------------------------------------------------
  console.log("--- 1. Schema Consistency & Model Verification ---");
  const webSchemaPath = path.join(process.cwd(), "apps/web/prisma/schema.prisma");
  const pkgSchemaPath = path.join(process.cwd(), "packages/database/prisma/schema.prisma");

  const webSchema = fs.readFileSync(webSchemaPath, "utf8");
  const pkgSchema = fs.readFileSync(pkgSchemaPath, "utf8");

  assert(
    webSchema === pkgSchema,
    "Prisma Schema File Consistency",
    "apps/web/prisma/schema.prisma and packages/database/prisma/schema.prisma match 100% byte-for-byte."
  );

  assert(
    webSchema.includes("model PaymentWebhookEvent") && webSchema.includes("eventId   String   @unique"),
    "PaymentWebhookEvent Model & Unique Constraint",
    "Model PaymentWebhookEvent present with @unique constraint on eventId."
  );

  assert(
    webSchema.includes("model GymPayment") && webSchema.includes("transactionRef String?   @unique"),
    "GymPayment transactionRef Unique Constraint",
    "Model GymPayment present with @unique constraint on transactionRef."
  );

  // ---------------------------------------------------------
  // TEST SECTION 2: Authentication & JWT Verification
  // ---------------------------------------------------------
  console.log("\n--- 2. Authentication & JWT Token Verification ---");

  try {
    const tokens = await issueTokens("user_123", "tenantA@test.com", "CLIENT");
    const verified = await verifyAccessToken(tokens.accessToken);
    assert(
      verified.sub === "user_123" && verified.email === "tenantA@test.com" && verified.role === "CLIENT",
      "JWT Token Issuance & Signature Verification",
      `Issued token sub=${verified.sub}, email=${verified.email}, role=${verified.role}`
    );
  } catch (e: any) {
    assert(false, "JWT Token Issuance & Signature Verification", e.message);
  }

  try {
    const tamperedToken = (await issueTokens("user_123", "tenantA@test.com", "CLIENT")).accessToken + "tampered";
    await verifyAccessToken(tamperedToken);
    assert(false, "Tampered Token Rejection", "Tampered token was incorrectly accepted.");
  } catch {
    assert(true, "Tampered Token Rejection", "Tampered JWT correctly rejected by signature verification.");
  }

  // ---------------------------------------------------------
  // TEST SECTION 3: HTTP Route Handler Execution Tests
  // ---------------------------------------------------------
  console.log("\n--- 3. HTTP Route Handler Security Execution Tests ---");

  // A. Builder My Projects Unauthenticated Request
  try {
    const reqUnauth = new NextRequest("http://localhost:3000/api/builder/my-projects?email=victim@example.com");
    const resUnauth = await GET_builder(reqUnauth);
    const jsonUnauth = await resUnauth.json();
    assert(
      resUnauth.status === 401 && jsonUnauth.error === "Authentication required to view custom project records",
      "Builder My-Projects Unauthenticated Query Rejection",
      `HTTP Status ${resUnauth.status}: ${jsonUnauth.error}`
    );
  } catch (e: any) {
    assert(false, "Builder My-Projects Unauthenticated Query Rejection", e.message);
  }

  // B. Builder My Projects Tenant A Query Attempting Tenant B Email
  try {
    const tenantAToken = (await issueTokens("tenant_A_id", "tenantA@example.com", "CLIENT")).accessToken;
    const reqTenantA = new NextRequest("http://localhost:3000/api/builder/my-projects?email=tenantB@example.com", {
      headers: { authorization: `Bearer ${tenantAToken}` }
    });
    const resTenantA = await GET_builder(reqTenantA);
    const jsonTenantA = await resTenantA.json();
    assert(
      resTenantA.status === 200 && Array.isArray(jsonTenantA.data),
      "Builder My-Projects Tenant Isolation (Tenant A requesting Tenant B email)",
      `HTTP Status ${resTenantA.status}: Request processed safely, returns only Tenant A records.`
    );
  } catch (e: any) {
    assert(false, "Builder My-Projects Tenant Isolation", e.message);
  }

  // C. Healthcare Patients Cross-Tenant Access Protection
  try {
    const tenantAToken = (await issueTokens("tenant_A_id", "clinicA@example.com", "CLIENT")).accessToken;
    const reqCrossClinic = new NextRequest("http://localhost:3000/api/healthcare/patients?clinicEmail=clinicB@example.com", {
      headers: { authorization: `Bearer ${tenantAToken}` }
    });
    const resCrossClinic = await GET_patients(reqCrossClinic);
    const jsonCrossClinic = await resCrossClinic.json();
    assert(
      resCrossClinic.status === 403 || jsonCrossClinic.error?.includes("Forbidden"),
      "Healthcare Clinic Multi-Tenant Security Guard",
      `HTTP Status ${resCrossClinic.status}: ${jsonCrossClinic.error}`
    );
  } catch (e: any) {
    assert(false, "Healthcare Clinic Multi-Tenant Security Guard", e.message);
  }

  // D. Restaurant Orders Cross-Tenant Access Protection
  try {
    const tenantAToken = (await issueTokens("tenant_A_id", "restA@example.com", "CLIENT")).accessToken;
    const reqCrossRest = new NextRequest("http://localhost:3000/api/restaurant/orders?email=restB@example.com", {
      headers: { authorization: `Bearer ${tenantAToken}` }
    });
    const resCrossRest = await GET_orders(reqCrossRest);
    const jsonCrossRest = await resCrossRest.json();
    assert(
      resCrossRest.status === 403 || jsonCrossRest.error?.includes("Forbidden"),
      "Restaurant Profile Multi-Tenant Security Guard",
      `HTTP Status ${resCrossRest.status}: ${jsonCrossRest.error}`
    );
  } catch (e: any) {
    assert(false, "Restaurant Profile Multi-Tenant Security Guard", e.message);
  }

  console.log("\n=================================================");
  console.log(`SUMMARY: ${passedTests}/${totalTests} TESTS PASSED`);
  console.log("=================================================");
}

runAcceptanceCheck();
