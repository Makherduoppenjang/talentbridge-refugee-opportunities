# TalentBridge Firestore Security Specification

## 1. Data Invariants
- Candidate PII (`email`, CV metadata, work history, personal profile) is strictly isolated to the owning `userId` (`request.auth.uid == userId`) or verified Administrators (`isAdmin()`).
- Candidates can never self-assign `role: 'admin'` on creation or escalate privileges on update.
- Verification requests cannot be created directly in `'Verified'` or `'Under Assessment'` status by candidates; only verified Administrators can transition a request to `'Under Assessment'` or `'Verified'` and edit `reviewerNotes`. Once `'Verified'`, a verification record is terminal for candidates.
- Job applications must reference an existing `/opportunities/{opportunityId}` document via `exists()`, must be created by the owning candidate (`candidateId == request.auth.uid`), and start with `status == 'Submitted'`.
- Mentorship requests must reference an existing `/mentors/{mentorId}` document via `exists()`, must be created by the owning candidate (`candidateId == request.auth.uid`), and start with `status == 'Pending'`.
- All timestamps (`createdAt`, `updatedAt`) must equal `request.time`.
- All document IDs are validated against `^[a-zA-Z0-9_\-]+$` with length `<= 128`.

## 2. Adversarial Payloads Blocked (Dirty Dozen)
1. Unauthenticated read of `/candidates/{userId}` -> `PERMISSION_DENIED`
2. Cross-user `get` or `list` of `/candidates` without admin role -> `PERMISSION_DENIED`
3. Candidate self-promotion (`role: 'admin'`) during profile creation -> `PERMISSION_DENIED`
4. Shadow field injection (`isVerified: true`) on `/candidates/{userId}` -> `PERMISSION_DENIED`
5. Spoofed `candidateId` on `/verifications/{id}` creation -> `PERMISSION_DENIED`
6. Candidate creating `/verifications/{id}` directly with `status: 'Verified'` -> `PERMISSION_DENIED`
7. Candidate modifying `status` or `reviewerNotes` on existing `/verifications/{id}` -> `PERMISSION_DENIED`
8. Unverified email (`email_verified: false`) attempting admin actions -> `PERMISSION_DENIED`
9. Candidate mutating `createdAt` or `uid` during profile update -> `PERMISSION_DENIED`
10. Orphaned application pointing to non-existent `opportunityId` -> `PERMISSION_DENIED`
11. Unbounded 10KB string or oversized `skills` array (>30 items) -> `PERMISSION_DENIED`
12. Non-admin creating or modifying `/opportunities/{id}` or `/mentors/{id}` -> `PERMISSION_DENIED`
