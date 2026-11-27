import { processUserMessage, sanitizeInput, generateMailtoUrl } from './lib/chatbotEngine.js';
import { chatbotKnowledge } from './lib/chatbotKnowledge.js';

let testsPassed = 0;
let testsFailed = 0;

function assert(condition, message) {
  if (condition) {
    console.log(`  ✅ PASS: ${message}`);
    testsPassed++;
  } else {
    console.error(`  ❌ FAIL: ${message}`);
    testsFailed++;
  }
}

console.log('--- TEST SUITE: InfoTak Assistant Intent Engine ---');

// 1. Welcome Message
console.log('\n1. Verifying Welcome Message & Quick Replies:');
assert(
  chatbotKnowledge.welcomeMessage === "Hello! Welcome to InfoTak Solutions. How can we help your business today?",
  "Exact Welcome Message matches"
);
assert(
  chatbotKnowledge.quickReplies.length === 6 &&
  chatbotKnowledge.quickReplies.includes("Explore Our Services") &&
  chatbotKnowledge.quickReplies.includes("Find the Right Business Solution") &&
  chatbotKnowledge.quickReplies.includes("Request a Demo") &&
  chatbotKnowledge.quickReplies.includes("Get a Quote") &&
  chatbotKnowledge.quickReplies.includes("Customer Support") &&
  chatbotKnowledge.quickReplies.includes("Talk to Our Team"),
  "All 6 Quick Replies are present"
);

// 2. Quick Replies Execution
console.log('\n2. Testing All Quick Replies:');
const r1 = processUserMessage("Explore Our Services", {});
assert(r1.reply.includes("Hardware Integration") && r1.reply.includes("Software Development"), "Explore Our Services returns all 6 services");

const r2 = processUserMessage("Find the Right Business Solution", {});
assert(r2.reply.includes("primary operational focus") && r2.quickReplies.length > 0, "Find the Right Business Solution prompts for operational focus");

const r3 = processUserMessage("Request a Demo", {});
assert(r3.reply.includes("Get a Demo of Your Structure") && r3.reply.includes("May we collect your details so our team can follow up?"), "Request a Demo asks consent");

const r4 = processUserMessage("Get a Quote", {});
assert(r4.reply.includes("does not publish fixed prices") && r4.reply.includes("May we collect your details so our team can follow up?"), "Get a Quote asks consent and explains no fixed prices");

const r5 = processUserMessage("Customer Support", {});
assert(r5.reply.includes("customer support") && r5.actionButtons.some(b => b.href.startsWith("tel:")), "Customer Support returns direct phone/email");

const r6 = processUserMessage("Talk to Our Team", {});
assert(r6.reply.includes("Make an Appointment") && r6.reply.includes("May we collect your details so our team can follow up?"), "Talk to Our Team triggers appointment consent");

// 3. Recommendation Map
console.log('\n3. Testing Recommendation Map:');
const rec1 = processUserMessage("We need inventory and ERP workflow management", {});
assert(rec1.reply.includes("Software Development") && rec1.reply.includes("ERP Solutions"), "ERP recommendation matched");

const rec2 = processUserMessage("Looking for a CRM for our sales team", {});
assert(rec2.reply.includes("Software Development") && rec2.reply.includes("CRM Systems"), "CRM recommendation matched");

const rec3 = processUserMessage("Do you offer customer calls and call automation?", {});
assert(rec3.reply.includes("AI Building") && rec3.reply.includes("call automation"), "Call automation recommendation matched");

const rec4 = processUserMessage("We have building sensors, BMS and IoT hardware", {});
assert(rec4.reply.includes("Hardware Integration") && rec4.reply.includes("Smart Building Solutions"), "BMS/IoT recommendation matched");

const rec5 = processUserMessage("Need a mobile app for iOS and Android", {});
assert(rec5.reply.includes("App Development"), "Mobile App recommendation matched");

const rec6 = processUserMessage("Can you build an ecommerce website?", {});
assert(rec6.reply.includes("Web Development"), "Website recommendation matched");

const rec7 = processUserMessage("We need AI and machine learning predictions", {});
assert(rec7.reply.includes("AI Building"), "AI/ML recommendation matched");

const rec8 = processUserMessage("We need an IT strategy and security audit", {});
assert(rec8.reply.includes("IT Consultancy"), "IT Consultancy recommendation matched");

const recHospital = processUserMessage("Do you have a hospital or healthcare system?", {});
assert(
  recHospital.reply.includes("does not offer healthcare or hospital systems as an off-the-shelf product") &&
  recHospital.reply.includes("Please connect with us for personalised support."),
  "Healthcare/hospital handled strictly as out-of-scope custom inquiry with human support fallback"
);

// 4. FAQ Checks
console.log('\n4. Testing FAQ Queries:');
const faqCustom = processUserMessage("Can you build custom software for us?", {});
assert(faqCustom.reply.includes("Custom Solutions") && faqCustom.reply.includes("match your exact specifications"), "Custom software answered accurately");

const faqFounder = processUserMessage("Who is the founder of InfoTak?", {});
assert(faqFounder.reply.includes("Harshini S") && faqFounder.reply.includes("Founder & Chief Executive Officer"), "Founder information verified");

const faqLoc = processUserMessage("Where is your office located?", {});
assert(faqLoc.reply.includes("does not publish a physical street address") && faqLoc.reply.includes("Chennai"), "Location note verified");

const faqTerms = processUserMessage("What are your terms and conditions?", {});
assert(faqTerms.actionButtons.some(b => b.href === "/terms-and-conditions"), "Terms link returned");

const faqPrivacy = processUserMessage("What is your privacy policy?", {});
assert(faqPrivacy.actionButtons.some(b => b.href === "/privacy-policy"), "Privacy link returned");

// 5. Lead Flow Execution
console.log('\n5. Testing Lead Flow (Demo/Quote/Consultation):');
// Flow A: Consent No
let flowA = { leadFlow: { step: 'consent', data: {} } };
const resDecline = processUserMessage("No", flowA);
assert(resDecline.reply.includes("No problem at all") && resDecline.leadFlow === null, "Declining consent gracefully exits lead flow with direct contact options");

// Flow B: Full Flow with Consent Yes
let flowB = { leadFlow: { step: 'consent', data: {} } };
let step1 = processUserMessage("Yes, Proceed", flowB);
assert(step1.leadFlow.step === 'full_name', "Lead step: full_name");

let step2 = processUserMessage("John Doe", { leadFlow: step1.leadFlow });
assert(step2.leadFlow.step === 'company_name' && step2.leadFlow.data.fullName === "John Doe", "Lead step: company_name");

let step3 = processUserMessage("Acme Corp", { leadFlow: step2.leadFlow });
assert(step3.leadFlow.step === 'email' && step3.leadFlow.data.companyName === "Acme Corp", "Lead step: email");

// Invalid email check
let step4Invalid = processUserMessage("not-an-email", { leadFlow: step3.leadFlow });
assert(step4Invalid.reply.includes("Please enter a valid email address"), "Invalid email caught and prompted again");

let step4Valid = processUserMessage("john@acme.com", { leadFlow: step3.leadFlow });
assert(step4Valid.leadFlow.step === 'phone' && step4Valid.leadFlow.data.email === "john@acme.com", "Valid email accepted, moved to phone");

let step5 = processUserMessage("+1 555-0199", { leadFlow: step4Valid.leadFlow });
assert(step5.leadFlow.step === 'service', "Phone recorded, moved to service");

let step6 = processUserMessage("Software Development", { leadFlow: step5.leadFlow });
assert(step6.leadFlow.step === 'requirements', "Service recorded, moved to requirements");

let step7 = processUserMessage("Need custom inventory automation", { leadFlow: step6.leadFlow });
assert(
  step7.reply.includes("Please send this through our contact form") &&
  step7.actionButtons.some(b => b.href === "/#contact") &&
  step7.actionButtons.some(b => b.action === "copy_summary") &&
  step7.actionButtons.some(b => b.href && b.href.startsWith("mailto:")),
  "No backend rule respected: Summary presented with redirect to /#contact, Copy summary, and prefilled mailto"
);

// 6. Security & Sanitization
console.log('\n6. Security, Injection & Truncation:');
const injectionInput = "<img src=x onerror=alert(1)>";
const sanitized = sanitizeInput(injectionInput);
assert(sanitized === "<img src=x onerror=alert(1)>", "Input treated strictly as string literal without HTML evaluation");

const longText = "a".repeat(600);
assert(sanitizeInput(longText).length === 500, "Input strictly truncated to 500 characters");

// 7. Unknown Input & Fallback (Two Failed Attempts)
console.log('\n7. Unknown Input & Fallback Threshold:');
const unk1 = processUserMessage("flabbergasted random query xyz", { failedAttempts: 0 });
assert(unk1.failedAttempts === 1 && unk1.reply.includes("I couldn't quite find that"), "First unknown attempt increments counter");

const unk2 = processUserMessage("second random incomprehensible text", { failedAttempts: 1 });
assert(
  unk2.reply === chatbotKnowledge.fallbackMessage &&
  unk2.actionButtons.length === 3 &&
  unk2.failedAttempts === 0,
  "Second unknown attempt triggers exact fallback message with direct contact buttons"
);

console.log(`\n========================================`);
console.log(`Tests Completed: ${testsPassed} Passed, ${testsFailed} Failed`);
console.log(`========================================\n`);

if (testsFailed > 0) {
  process.exit(1);
}
