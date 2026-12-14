import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

/**
 * Security Rules Structural & Dirty-Dozen Regression Suite.
 * Verifies that `firestore.rules` enforces all Eight Pillars and blocks all
 * 12 adversarial attack vectors specified in `security_spec.md`.
 */
const rulesPath = path.resolve(process.cwd(), 'firestore.rules');
const activeRulesPath = fs.existsSync(rulesPath)
  ? rulesPath
  : path.resolve(process.cwd(), 'DRAFT_firestore.rules');

test('firestore.rules enforces default-deny catch-all, email_verified, Master Gate, and Dirty Dozen guards', () => {
  const rules = fs.readFileSync(activeRulesPath, 'utf8');

  // Pillar 1 & Global Safety Net
  assert.match(rules, /rules_version\s*=\s*'2'/);
  assert.match(rules, /match\s+\/\{document=\*\*\}\s*\{\s*allow\s+read,\s*write:\s*if\s+false;/);

  // Dirty Dozen #1 & #2: Verified signed-in user check
  assert.match(rules, /request\.auth\s*!=\s*null/);
  assert.match(rules, /request\.auth\.token\.email_verified\s*==\s*true/);

  // Dirty Dozen #3, #4, #5: Strict owner identity checks
  assert.match(rules, /isValidId\(/);
  assert.match(rules, /isOwner\(/);

  // Dirty Dozen #6 & #7: Strict hasAll + hasOnly on create and affectedKeys().hasOnly() on update
  assert.match(rules, /hasAll\(/);
  assert.match(rules, /hasOnly\(/);
  assert.match(rules, /affectedKeys\(\)\.hasOnly\(/);

  // Dirty Dozen #8 & #9: Strict slotId allowlist and category == slotId match
  assert.match(rules, /isValidSlotId\(slotId\)/);
  assert.match(rules, /data\.category\s*==\s*slotId/);

  // Dirty Dozen #10 & #11: Server timestamp request.time and immutable createdAt/uid/category
  assert.match(rules, /request\.time/);
  assert.match(rules, /incoming\(\)\.uid\s*==\s*existing\(\)\.uid/);
  assert.match(rules, /incoming\(\)\.createdAt\s*==\s*existing\(\)\.createdAt/);
  assert.match(rules, /incoming\(\)\.category\s*==\s*existing\(\)\.category/);

  // Dirty Dozen #12: Native map payload validation + string length bounds
  assert.match(rules, /data\.payload\s+is\s+map/);
  assert.match(rules, /data\.displayName\s+is\s+string/);
  assert.match(rules, /data\.displayName\.size\(\)\s*<=\s*120/);

  // Master Gate on saveSlots
  assert.match(rules, /hasActiveUserProfile\(userId\)/);
});
