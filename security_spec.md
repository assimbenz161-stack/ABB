# Abyssal Legends Cloud Save Security Specification

## 1. Data Invariants
1. **Default-Deny Safety Net**: Every path in Firestore not explicitly matched is denied for both read and write (`match /{document=**} { allow read, write: if false; }`).
2. **Verified Identity & PII Isolation**: All reads and writes require `request.auth != null` AND `request.auth.token.email_verified == true`. `/users/{userId}` contains PII (`email`) and may never be listed or read by any user other than `userId == request.auth.uid`.
3. **Path ID Poisoning Prevention**: Every `{userId}` and `{slotId}` wildcard on single-document operations is checked with `isValidId(id)` (`^[a-zA-Z0-9_\-]+$`, max 128 chars), and `slotId` is strictly restricted to the allowlisted domain slots (`settings`, `decks`, `cards`, `presets`, `impacts`, `archive`).
4. **Master Gate Relational Sync**: Access to `/users/{userId}/saveSlots/{slotId}` requires the parent `/users/{userId}` document to exist with `data.uid == request.auth.uid` on single-document reads/writes, and `resource.data.uid == request.auth.uid` on scoped `list` queries.
5. **Anti-Update-Gap & Strict Schema Keys**: Both `create` and `update` call `isValidUserProfile(incoming())` / `isValidSaveSlot(incoming())`, enforcing `keys().hasAll(...)`, `keys().hasOnly(...)`, type validation, size limits, server-time monotonicity (`request.time`), and `affectedKeys().hasOnly(...)` on every `update` action.
6. **Immutability & Native Structures**: `uid`, `createdAt`, and `category` are immutable after creation; `payload` must be a native Firestore `map` (never an unbounded raw JSON string).

## 2. The "Dirty Dozen" Adversarial Payloads
1. **Unauthenticated Read/Write**: `auth == null` reading `/users/userA` or writing `/users/userA/saveSlots/settings` -> `PERMISSION_DENIED`.
2. **Unverified Email Spoof**: Signed in with `uid: "userA"` and `email_verified: false` creating `/users/userA` -> `PERMISSION_DENIED`.
3. **Cross-User Profile PII Read**: `userB` (`email_verified: true`) reading `/users/userA` -> `PERMISSION_DENIED`.
4. **Cross-User Save Slot Write**: `userB` writing `/users/userA/saveSlots/decks` even with `uid: "userB"` -> `PERMISSION_DENIED`.
5. **Owner UID Spoofing**: `userA` writing `/users/userA/saveSlots/decks` with `uid: "userB"` -> `PERMISSION_DENIED`.
6. **Shadow / Ghost Field Injection (UserProfile)**: `userA` creating `/users/userA` with extra `isAdmin: true` or `role: "admin"` -> `PERMISSION_DENIED`.
7. **Shadow / Ghost Field Injection (CloudSaveSlot)**: `userA` updating `/users/userA/saveSlots/settings` with extra `bypassLimit: true` -> `PERMISSION_DENIED`.
8. **Slot ID Poisoning / Arbitrary Subcollection Key**: `userA` writing `/users/userA/saveSlots/evil_payload_doc` -> `PERMISSION_DENIED`.
9. **Category Mismatch**: `userA` writing `/users/userA/saveSlots/settings` with `category: "decks"` -> `PERMISSION_DENIED`.
10. **Client Timestamp Tampering**: `userA` setting `updatedAt` or `createdAt` to a client timestamp instead of `request.time` -> `PERMISSION_DENIED`.
11. **Immutable Field Mutation**: `userA` updating `createdAt`, `uid`, or `category` on an existing save slot -> `PERMISSION_DENIED`.
12. **Type Poisoning (Non-Map Payload)**: `userA` writing `payload: "{json string}"` instead of a Firestore `map`, or oversized `displayName` (> 120 chars) -> `PERMISSION_DENIED`.
