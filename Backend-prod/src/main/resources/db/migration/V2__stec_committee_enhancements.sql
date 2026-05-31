-- ============================================================
-- Migration: STEC Committee Enhancements (Amount-Slab Update)
-- Aligns with updated Tender Evaluation Committee policy:
--   Below ₹10 Lakhs          → Indentor (no change)
--   ₹10L – ₹50L              → STEC-I
--   ₹50L – ₹1 Crore          → STEC-II
--   Above ₹1 Crore           → Ad Hoc committee by Director
-- Director has overriding authority for all above-₹10L tenders.
-- ============================================================

-- 1. Add committee_type column to techno_financial_committee
--    Values: STEC_I | STEC_II  (null = legacy row, migrate manually)
ALTER TABLE `techno_financial_committee`
    ADD COLUMN `committee_type` VARCHAR(10) NULL
        COMMENT 'STEC_I or STEC_II – which standing committee this member belongs to'
    AFTER `role`;

-- 2. Expand amount_category column in tender_evaluation to 30 chars
--    (new values are longer: ABOVE_10_LAKH_UPTO_50_LAKH, ABOVE_50_LAKH_UPTO_1_CRORE, ABOVE_1_CRORE)
ALTER TABLE `tender_evaluation`
    MODIFY COLUMN `amount_category` VARCHAR(30) NULL;

-- 3. Migrate existing ABOVE_10_LAKH rows:
--    Determine new tier from total_tender_value
UPDATE `tender_evaluation`
SET `amount_category` = CASE
    WHEN `total_tender_value` IS NULL                              THEN `amount_category`   -- leave unchanged
    WHEN `total_tender_value` < 1000000                           THEN 'UNDER_10_LAKH'
    WHEN `total_tender_value` < 5000000                           THEN 'ABOVE_10_LAKH_UPTO_50_LAKH'
    WHEN `total_tender_value` < 10000000                          THEN 'ABOVE_50_LAKH_UPTO_1_CRORE'
    ELSE                                                               'ABOVE_1_CRORE'
END
WHERE `amount_category` = 'ABOVE_10_LAKH'
   OR `amount_category` IS NOT NULL;

-- 4. Assign existing committee members to STEC_I as a sensible default
--    (Admin should review and reassign STEC_II members via the UI)
UPDATE `techno_financial_committee`
SET `committee_type` = 'STEC_I'
WHERE `committee_type` IS NULL AND `is_active` = 1;
